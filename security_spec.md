# ELCIVIS Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants & Relationship Mapping
- **Master Source of Truth for Roles**: Verified admin email (`isiomvana@gmail.com` with `email_verified == true`) or membership in `/admins/{uid}` with `email_verified == true`.
- **PII Protection**: Consultation inquiries (`/inquiries/{inquiryId}`) contain sensitive parent/guardian PII (`parentName`, `phone`, `message`, `childAge`). Public visitors or non-admin signed-in users MUST NEVER be able to `get`, `list`, `update`, or `delete` any inquiry document.
- **Controlled Intake**: New inquiries MUST enter with `status == 'new'`, `staffNotes == ''`, exact server timestamps (`createdAt == request.time`, `updatedAt == request.time`), strict schema keys (`hasAll` + `hasOnly`), and strict field length/regex constraints matching `firebase-blueprint.json`.
- **Immutability**: Once created, `createdAt`, `parentName`, `phone`, `childAge`, `areaOfInterest`, and `message` cannot be altered. Admins may only update `status`, `staffNotes`, and `updatedAt` (with `updatedAt == request.time`).

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Unauthenticated PII Read (`get`)**: Public caller attempts `get(/inquiries/inq_001)` -> DENIED.
2. **Non-Admin Signed-In PII List (`list`)**: Non-admin Google user attempts `list(/inquiries)` -> DENIED.
3. **Email Spoofing Attack**: Unverified account (`email_verified: false`) with email `isiomvana@gmail.com` attempts `list(/inquiries)` -> DENIED.
4. **Shadow Field Injection on Create**: Payload adds ghost field `isAdmin: true` to `/inquiries/inq_002` -> DENIED by `hasOnly`.
5. **Pre-Populated Status Shortcutting**: Public create attempts `status: 'scheduled'` instead of `'new'` -> DENIED.
6. **Staff Notes Spoofing on Create**: Public create attempts `staffNotes: 'Approved free assessment'` -> DENIED.
7. **Forged Client Timestamp**: Create passes backdated `createdAt` instead of `request.time` -> DENIED.
8. **ID Poisoning Attack**: Create targets `/inquiries/bad$id/../../../x` or a 200-char ID -> DENIED by `isValidId`.
9. **Resource Exhaustion / Denial-of-Wallet String**: Create passes a 5,000-char `message` or 500-char `parentName` -> DENIED by `.size()` limits.
10. **Invalid Phone Pattern Injection**: Create passes `phone: "DROP TABLE; <script>"` -> DENIED by `matches('^[+0-9()\\s\\-]{7,25}$')`.
11. **Value Poisoning on Admin Update**: Admin attempts to set `status: 12345` or `staffNotes: true` -> DENIED by `isValidInquiry(incoming())`.
12. **Self-Assigned Admin Escalation**: Regular authenticated user attempts `create(/admins/{ownUid})` -> DENIED because caller is not already `isAdmin()`.
