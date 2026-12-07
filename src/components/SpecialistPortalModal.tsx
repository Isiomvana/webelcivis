import React, { useEffect, useState } from 'react';
import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
} from 'firebase/firestore';
import {
  X,
  LogOut,
  MessageCircle,
  Trash2,
  Check,
  AlertCircle,
  Lock,
  Loader2,
  Inbox,
} from 'lucide-react';
import { useFirebase } from '../context/FirebaseContext';
import {
  db,
  deleteInquiryRecord,
  handleFirestoreError,
  OperationType,
  updateInquiryWorkflow,
  BLUEPRINT_LIMITS,
  type InquiryStatus,
  type StoredConsultationInquiry,
} from '../firebase';
import { ElcivisLogo } from './ElcivisLogo';
import { PRACTICE_INFO } from '../data/elcivisData';

interface SpecialistPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const STATUS_FILTERS: Array<{ id: 'all' | InquiryStatus; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'new', label: 'New' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'scheduled', label: 'Scheduled' },
  { id: 'archived', label: 'Archived' },
];

const STATUS_LABELS: Record<InquiryStatus, string> = {
  new: 'New Inquiry',
  contacted: 'Contacted',
  scheduled: 'Scheduled',
  archived: 'Archived',
};

function formatInquiryDate(
  ts: StoredConsultationInquiry['createdAt']
): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Just now';
  return ts.toDate().toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function buildAdminReplyWhatsAppUrl(item: StoredConsultationInquiry): string {
  const digits = item.phone.replace(/\D/g, '');
  let normalized = digits;
  if (digits.startsWith('0') && digits.length === 11) {
    normalized = `234${digits.slice(1)}`;
  }
  const msg = `Hello ${item.parentName}, thank you for contacting ELCIVIS Child Development & Learning Support regarding ${item.areaOfInterest}. We would be glad to discuss next steps for your child.`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(msg)}`;
}

export const SpecialistPortalModal: React.FC<SpecialistPortalModalProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    user,
    authReady,
    isAdmin,
    authLoading,
    authError,
    signInWithGoogle,
    signOutUser,
  } = useFirebase();

  const [inquiries, setInquiries] = useState<StoredConsultationInquiry[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);
  const [portalError, setPortalError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | InquiryStatus>('all');
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});
  const [draftStatuses, setDraftStatuses] = useState<
    Record<string, InquiryStatus>
  >({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  // Attach real-time listener ONLY when portal is open, auth is ready, and verified admin is signed in
  const uid = user?.uid;
  useEffect(() => {
    if (!isOpen || !authReady || !uid || !isAdmin) {
      setInquiries([]);
      setLoadingInquiries(false);
      return;
    }

    setLoadingInquiries(true);
    setPortalError(null);

    const path = 'inquiries';
    const inquiriesQuery = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      inquiriesQuery,
      (snapshot) => {
        const items: StoredConsultationInquiry[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            parentName: String(data.parentName ?? ''),
            phone: String(data.phone ?? ''),
            childAge: String(data.childAge ?? ''),
            areaOfInterest: data.areaOfInterest ?? 'General Assessment',
            message: String(data.message ?? ''),
            status: (data.status as InquiryStatus) ?? 'new',
            staffNotes: String(data.staffNotes ?? ''),
            createdAt: data.createdAt ?? null,
            updatedAt: data.updatedAt ?? null,
          };
        });
        setInquiries(items);
        setLoadingInquiries(false);
      },
      (error) => {
        setLoadingInquiries(false);
        setPortalError('Unable to load consultation inquiries.');
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return unsubscribe;
  }, [isOpen, authReady, uid, isAdmin]);

  if (!isOpen) return null;

  const filteredInquiries =
    statusFilter === 'all'
      ? inquiries
      : inquiries.filter((item) => item.status === statusFilter);

  const countByStatus = (status: 'all' | InquiryStatus) =>
    status === 'all'
      ? inquiries.length
      : inquiries.filter((i) => i.status === status).length;

  const handleSaveInquiry = async (item: StoredConsultationInquiry) => {
    const nextStatus = draftStatuses[item.id] ?? item.status;
    const nextNotes =
      draftNotes[item.id] !== undefined ? draftNotes[item.id] : item.staffNotes;

    // Skip no-op writes to conserve Firestore quota
    if (nextStatus === item.status && nextNotes.trim() === item.staffNotes.trim()) {
      return;
    }

    setSavingId(item.id);
    setPortalError(null);
    try {
      await updateInquiryWorkflow(item.id, nextStatus, nextNotes);
      setSavedId(item.id);
      window.setTimeout(() => {
        setSavedId((curr) => (curr === item.id ? null : curr));
      }, 2000);
    } catch {
      setPortalError('Could not save changes. Please try again.');
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteInquiry = async (inquiryId: string) => {
    setSavingId(inquiryId);
    setPortalError(null);
    try {
      await deleteInquiryRecord(inquiryId);
      setConfirmDeleteId(null);
    } catch {
      setPortalError('Could not delete inquiry. Please try again.');
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="specialist-portal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#183F43]/50 backdrop-blur-[2px]"
      />

      <div className="relative z-10 w-full max-w-4xl max-h-[88vh] flex flex-col rounded-[24px] bg-[#FBF8F3] border border-[#183F43]/12 shadow-xl overflow-hidden">
        {/* Header */}
        <div className="px-6 sm:px-8 py-5 bg-[#F3EDE2] border-b border-[#183F43]/10 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <ElcivisLogo className="w-9 h-9 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-[#3B7360]">
                {PRACTICE_INFO.brandName} Practice Administration
              </p>
              <h2
                id="specialist-portal-title"
                className="font-serif font-semibold text-xl sm:text-2xl text-[#183F43] leading-snug"
              >
                Specialist Consultation Inbox
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {user && (
              <button
                type="button"
                onClick={signOutUser}
                disabled={authLoading}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#183F43]/15 text-xs font-semibold text-[#183F43] hover:bg-[#FBF8F3] transition-colors cursor-pointer whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Specialist Portal"
              className="w-10 h-10 rounded-xl border border-[#183F43]/15 text-[#183F43] hover:bg-[#FBF8F3] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          {!authReady ? (
            <div className="py-16 flex flex-col items-center justify-center text-[#3A5E62]">
              <Loader2 className="w-6 h-6 animate-spin mb-3" aria-hidden="true" />
              <p className="text-sm">Checking practice session...</p>
            </div>
          ) : !user ? (
            <div className="max-w-md mx-auto py-8 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#F3EDE2] text-[#183F43] flex items-center justify-center mx-auto mb-4">
                <Lock className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#183F43]">
                Clinician Sign-In Required
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3A5E62]">
                Consultation inquiries contain confidential family details. Sign in with your authorized ELCIVIS Google account to view and manage incoming requests.
              </p>

              {authError && (
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#9E4F39]">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{authError}</span>
                </p>
              )}

              <div className="mt-6">
                <button
                  type="button"
                  onClick={signInWithGoogle}
                  disabled={authLoading}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#183F43] hover:bg-[#123033] text-[#FBF8F3] text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
                >
                  {authLoading && (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  )}
                  <span>Sign in with Google</span>
                </button>
              </div>
            </div>
          ) : !isAdmin ? (
            <div className="max-w-md mx-auto py-8 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#CF816A]/18 text-[#9E4F39] flex items-center justify-center mx-auto mb-4">
                <Lock className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#183F43]">
                Authorized Specialists Only
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3A5E62]">
                Signed in as <strong className="text-[#183F43]">{user.email}</strong>. To protect family privacy, only verified ELCIVIS clinicians can view submitted consultation inquiries.
              </p>
              <button
                type="button"
                onClick={signOutUser}
                className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl border border-[#183F43] text-sm font-semibold text-[#183F43] hover:bg-[#183F43] hover:text-[#FBF8F3] transition-colors cursor-pointer"
              >
                Switch Account
              </button>
            </div>
          ) : (
            <div>
              {/* Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#183F43]/10">
                <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-[#F3EDE2] border border-[#183F43]/10">
                  {STATUS_FILTERS.map((filter) => {
                    const active = statusFilter === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        onClick={() => setStatusFilter(filter.id)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                          active
                            ? 'bg-[#183F43] text-[#FBF8F3]'
                            : 'text-[#183F43]/80 hover:text-[#183F43]'
                        }`}
                      >
                        {filter.label} ({countByStatus(filter.id)})
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-[#3A5E62]">
                  Signed in as <span className="font-semibold text-[#183F43]">{user.email}</span>
                </p>
              </div>

              {portalError && (
                <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#9E4F39]">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{portalError}</span>
                </div>
              )}

              {loadingInquiries ? (
                <div className="py-16 flex flex-col items-center justify-center text-[#3A5E62]">
                  <Loader2 className="w-6 h-6 animate-spin mb-3" aria-hidden="true" />
                  <p className="text-sm">Loading consultation inquiries...</p>
                </div>
              ) : filteredInquiries.length === 0 ? (
                <div className="py-16 text-center text-[#3A5E62]">
                  <Inbox className="w-8 h-8 mx-auto mb-3 text-[#6FA995]" aria-hidden="true" />
                  <p className="font-serif text-lg font-medium text-[#183F43]">
                    No inquiries in this view yet
                  </p>
                  <p className="mt-1 text-sm">
                    New parent submissions from the website contact form will appear here automatically.
                  </p>
                </div>
              ) : (
                <div className="mt-6 space-y-5">
                  {filteredInquiries.map((item) => {
                    const currentStatus = draftStatuses[item.id] ?? item.status;
                    const currentNotes =
                      draftNotes[item.id] !== undefined
                        ? draftNotes[item.id]
                        : item.staffNotes;
                    const isDirty =
                      currentStatus !== item.status ||
                      currentNotes.trim() !== item.staffNotes.trim();
                    const isSaving = savingId === item.id;
                    const isSaved = savedId === item.id;

                    return (
                      <article
                        key={item.id}
                        className="rounded-[20px] bg-[#F3EDE2]/65 border border-[#183F43]/12 p-5 sm:p-6"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#183F43]/10">
                          <div>
                            <h3 className="font-serif text-xl font-semibold text-[#183F43]">
                              {item.parentName}
                            </h3>
                            <p className="mt-1 text-xs text-[#3A5E62] flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
                              <span>{item.areaOfInterest}</span>
                              <span aria-hidden="true">·</span>
                              <span>Child Age: {item.childAge}</span>
                              <span aria-hidden="true">·</span>
                              <span>{item.phone}</span>
                              <span aria-hidden="true">·</span>
                              <span>{formatInquiryDate(item.createdAt)}</span>
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <a
                              href={buildAdminReplyWhatsAppUrl(item)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2E6B57] hover:bg-[#245645] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                            >
                              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Reply on WhatsApp</span>
                            </a>
                          </div>
                        </div>

                        {item.message && (
                          <p className="mt-4 text-sm leading-relaxed text-[#183F43]">
                            {item.message}
                          </p>
                        )}

                        <div className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                          <div className="sm:col-span-4">
                            <label
                              htmlFor={`status-${item.id}`}
                              className="block text-xs font-semibold text-[#3A5E62] mb-1.5"
                            >
                              Workflow Status
                            </label>
                            <select
                              id={`status-${item.id}`}
                              value={currentStatus}
                              onChange={(e) =>
                                setDraftStatuses((prev) => ({
                                  ...prev,
                                  [item.id]: e.target.value as InquiryStatus,
                                }))
                              }
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF8F3] border border-[#183F43]/15 text-sm text-[#183F43]"
                            >
                              {(['new', 'contacted', 'scheduled', 'archived'] as InquiryStatus[]).map(
                                (st) => (
                                  <option key={st} value={st}>
                                    {STATUS_LABELS[st]}
                                  </option>
                                )
                              )}
                            </select>
                          </div>

                          <div className="sm:col-span-8">
                            <label
                              htmlFor={`notes-${item.id}`}
                              className="block text-xs font-semibold text-[#3A5E62] mb-1.5"
                            >
                              Internal Specialist Notes
                            </label>
                            <input
                              id={`notes-${item.id}`}
                              type="text"
                              maxLength={BLUEPRINT_LIMITS.staffNotesMax}
                              value={currentNotes}
                              onChange={(e) =>
                                setDraftNotes((prev) => ({
                                  ...prev,
                                  [item.id]: e.target.value,
                                }))
                              }
                              placeholder="Add consultation date, follow-up reminder, or assessment notes..."
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF8F3] border border-[#183F43]/15 text-sm text-[#183F43] placeholder:text-[#3A5E62]/55"
                            />
                          </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-[#183F43]/8 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => handleSaveInquiry(item)}
                              disabled={!isDirty || isSaving}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#CF816A] hover:bg-[#BA6D56] disabled:opacity-45 text-white text-xs font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
                            >
                              {isSaving ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                              ) : isSaved ? (
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              ) : null}
                              <span>{isSaved ? 'Saved' : 'Save Update'}</span>
                            </button>
                          </div>

                          {confirmDeleteId === item.id ? (
                            <div className="flex items-center gap-2 text-xs">
                              <span className="text-[#9E4F39] font-medium">
                                Delete permanently?
                              </span>
                              <button
                                type="button"
                                onClick={() => handleDeleteInquiry(item.id)}
                                disabled={isSaving}
                                className="px-3 py-1.5 rounded-lg bg-[#9E4F39] text-white font-semibold cursor-pointer"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-2.5 py-1.5 text-[#3A5E62] hover:text-[#183F43] font-medium cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(item.id)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#3A5E62] hover:text-[#9E4F39] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Remove</span>
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
