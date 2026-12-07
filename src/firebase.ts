import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import type { AreaOfInterest, InquiryFormData } from './data/elcivisData';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const BOOTSTRAPPED_ADMIN_EMAIL = 'isiomvana@gmail.com';

// Synchronized verbatim with firebase-blueprint.json & firestore.rules
export const BLUEPRINT_LIMITS = {
  parentNameMin: 2,
  parentNameMax: 100,
  phoneMin: 7,
  phoneMax: 25,
  phonePattern: /^[+0-9()\s-]{7,25}$/,
  childAgeMin: 1,
  childAgeMax: 40,
  messageMax: 1500,
  staffNotesMax: 2000,
} as const;

export type InquiryStatus = 'new' | 'contacted' | 'scheduled' | 'archived';

export interface StoredConsultationInquiry {
  id: string;
  parentName: string;
  phone: string;
  childAge: string;
  areaOfInterest: AreaOfInterest;
  message: string;
  status: InquiryStatus;
  staffNotes: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Startup connectivity verification
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export async function submitConsultationInquiry(
  data: InquiryFormData
): Promise<string> {
  const inquiryRef = doc(collection(db, 'inquiries'));
  const path = `inquiries/${inquiryRef.id}`;

  // Programmatically enforce blueprint boundaries prior to write
  const sanitizedPayload = {
    parentName: data.parentName.trim().slice(0, BLUEPRINT_LIMITS.parentNameMax),
    phone: data.phone.trim().slice(0, BLUEPRINT_LIMITS.phoneMax),
    childAge: data.childAge.trim().slice(0, BLUEPRINT_LIMITS.childAgeMax),
    areaOfInterest: data.areaOfInterest,
    message: data.message.trim().slice(0, BLUEPRINT_LIMITS.messageMax),
    status: 'new' as const,
    staffNotes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(inquiryRef, sanitizedPayload);
    return inquiryRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateInquiryWorkflow(
  inquiryId: string,
  status: InquiryStatus,
  staffNotes: string
): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  const sanitizedNotes = staffNotes.trim().slice(0, BLUEPRINT_LIMITS.staffNotesMax);

  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status,
      staffNotes: sanitizedNotes,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInquiryRecord(inquiryId: string): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await deleteDoc(doc(db, 'inquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function verifyAdminRegistryRecord(uid: string): Promise<boolean> {
  const path = `admins/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}
