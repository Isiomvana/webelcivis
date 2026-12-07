/**
 * ELCIVIS Firestore Security Rules — Dirty Dozen Payload Spec & Local Invariant Verifier
 * Mirrors the exact constraints enforced in firestore.rules and firebase-blueprint.json.
 */

export interface SecurityTestCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  collection: 'inquiries' | 'admins';
  docId: string;
  auth: { uid: string; email: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;
const VALID_PHONE_REGEX = /^[+0-9()\s-]{7,25}$/;
const VALID_AREAS = new Set([
  'Autism Support',
  'ADHD & Focus',
  'Intellectual Disability / IEP',
  'General Assessment',
]);
const VALID_STATUSES = new Set(['new', 'contacted', 'scheduled', 'archived']);

export const DIRTY_DOZEN_PAYLOADS: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Unauthenticated PII Read (get)',
    operation: 'get',
    collection: 'inquiries',
    docId: 'inq_001',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Non-Admin Signed-In PII List (list)',
    operation: 'list',
    collection: 'inquiries',
    docId: '',
    auth: { uid: 'user_123', email: 'visitor@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Email Spoofing Attack (unverified admin email)',
    operation: 'list',
    collection: 'inquiries',
    docId: '',
    auth: { uid: 'spoof_1', email: 'isiomvana@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Shadow Field Injection on Create',
    operation: 'create',
    collection: 'inquiries',
    docId: 'inq_shadow',
    auth: null,
    payload: {
      parentName: 'Ada Obi',
      phone: '08066845767',
      childAge: '6 years',
      areaOfInterest: 'Autism Support',
      message: 'Hello',
      status: 'new',
      staffNotes: '',
      isAdmin: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Pre-Populated Status Shortcutting',
    operation: 'create',
    collection: 'inquiries',
    docId: 'inq_shortcut',
    auth: null,
    payload: {
      parentName: 'Ada Obi',
      phone: '08066845767',
      childAge: '6 years',
      areaOfInterest: 'Autism Support',
      message: 'Hello',
      status: 'scheduled',
      staffNotes: '',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Staff Notes Spoofing on Create',
    operation: 'create',
    collection: 'inquiries',
    docId: 'inq_notes',
    auth: null,
    payload: {
      parentName: 'Ada Obi',
      phone: '08066845767',
      childAge: '6 years',
      areaOfInterest: 'ADHD & Focus',
      message: 'Hello',
      status: 'new',
      staffNotes: 'Injected clinician note',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Forged Client Timestamp on Create',
    operation: 'create',
    collection: 'inquiries',
    docId: 'inq_time',
    auth: null,
    payload: {
      parentName: 'Ada Obi',
      phone: '08066845767',
      childAge: '6 years',
      areaOfInterest: 'General Assessment',
      message: '',
      status: 'new',
      staffNotes: '',
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: '2020-01-01T00:00:00Z',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'ID Poisoning Attack',
    operation: 'create',
    collection: 'inquiries',
    docId: 'bad$id_with_invalid_chars!@#',
    auth: null,
    payload: {
      parentName: 'Ada Obi',
      phone: '08066845767',
      childAge: '6 years',
      areaOfInterest: 'General Assessment',
      message: '',
      status: 'new',
      staffNotes: '',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Resource Exhaustion Oversized Message',
    operation: 'create',
    collection: 'inquiries',
    docId: 'inq_oversized',
    auth: null,
    payload: {
      parentName: 'Ada Obi',
      phone: '08066845767',
      childAge: '6 years',
      areaOfInterest: 'General Assessment',
      message: 'x'.repeat(2000),
      status: 'new',
      staffNotes: '',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Invalid Phone Pattern Injection',
    operation: 'create',
    collection: 'inquiries',
    docId: 'inq_bad_phone',
    auth: null,
    payload: {
      parentName: 'Ada Obi',
      phone: '<script>alert(1)</script>',
      childAge: '6 years',
      areaOfInterest: 'Autism Support',
      message: '',
      status: 'new',
      staffNotes: '',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Value Poisoning on Admin Update',
    operation: 'update',
    collection: 'inquiries',
    docId: 'inq_001',
    auth: { uid: 'admin_1', email: 'isiomvana@gmail.com', email_verified: true },
    payload: {
      status: 12345,
      staffNotes: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Self-Assigned Admin Privilege Escalation',
    operation: 'create',
    collection: 'admins',
    docId: 'attacker_uid',
    auth: { uid: 'attacker_uid', email: 'attacker@example.com', email_verified: true },
    payload: {
      email: 'attacker@example.com',
      displayName: 'Attacker',
    },
    expected: 'PERMISSION_DENIED',
  },
];

export function verifyDirtyDozenInvariants(): boolean {
  return DIRTY_DOZEN_PAYLOADS.every((tc) => {
    const isAdmin =
      tc.auth !== null &&
      tc.auth.email_verified === true &&
      tc.auth.email === 'isiomvana@gmail.com';

    if (tc.collection === 'admins') {
      return !isAdmin;
    }

    if (tc.operation === 'get' || tc.operation === 'list' || tc.operation === 'delete') {
      return !isAdmin;
    }

    if (tc.operation === 'update') {
      const statusValid =
        typeof tc.payload?.status === 'string' && VALID_STATUSES.has(tc.payload.status);
      const notesValid =
        typeof tc.payload?.staffNotes === 'string' && tc.payload.staffNotes.length <= 2000;
      return !(isAdmin && statusValid && notesValid);
    }

    // create validation mirror
    const p = tc.payload ?? {};
    const allowedKeys = new Set([
      'parentName',
      'phone',
      'childAge',
      'areaOfInterest',
      'message',
      'status',
      'staffNotes',
      'createdAt',
      'updatedAt',
    ]);
    const hasOnlyAllowed = Object.keys(p).every((k) => allowedKeys.has(k));
    const hasValidId = VALID_ID_REGEX.test(tc.docId);
    const validPhone = typeof p.phone === 'string' && VALID_PHONE_REGEX.test(p.phone);
    const validArea =
      typeof p.areaOfInterest === 'string' && VALID_AREAS.has(p.areaOfInterest);
    const validMessage = typeof p.message === 'string' && p.message.length <= 1500;
    const validInitialState = p.status === 'new' && p.staffNotes === '';
    const validTimestamp = p.createdAt === 'SERVER_TIMESTAMP' && p.updatedAt === 'SERVER_TIMESTAMP';

    return !(
      hasOnlyAllowed &&
      hasValidId &&
      validPhone &&
      validArea &&
      validMessage &&
      validInitialState &&
      validTimestamp
    );
  });
}
