import { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ExternalLink,
  FilePlus2,
  FolderOpen,
  LogOut,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { getAccessToken, googleSignIn, initAuth, logout } from '../lib/googleAuth';
import {
  addQuestionToGoogleForm,
  createHefajstosHolidayForm,
  deleteDriveForm,
  DriveFormFile,
  getGoogleForm,
  getGoogleFormResponses,
  GoogleFormData,
  GoogleFormResponseItem,
  listDriveForms,
} from '../lib/googleFormsApi';

type PendingMutation =
  | { type: 'create' }
  | { type: 'addQuestion'; formId: string; formTitle: string; questionTitle: string }
  | { type: 'delete'; formId: string; formTitle: string };

export function GoogleFormsSection() {
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [driveForms, setDriveForms] = useState<DriveFormFile[]>([]);
  const [loadingList, setLoadingList] = useState(false);

  const [manualFormId, setManualFormId] = useState('');
  const [selectedForm, setSelectedForm] = useState<GoogleFormData | null>(null);
  const [responses, setResponses] = useState<GoogleFormResponseItem[]>([]);
  const [loadingForm, setLoadingForm] = useState(false);

  const [newQuestionTitle, setNewQuestionTitle] = useState('');
  const [pendingMutation, setPendingMutation] = useState<PendingMutation | null>(null);
  const [mutating, setMutating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = initAuth(
      async (authedUser, activeToken) => {
        setUser(authedUser);
        setToken(activeToken);
        setNeedsAuth(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
        setDriveForms([]);
        setSelectedForm(null);
        setResponses([]);
      }
    );
    return unsubscribe;
  }, []);

  const loadFormsFromDrive = async (activeToken: string) => {
    setLoadingList(true);
    setErrorMsg(null);
    try {
      const files = await listDriveForms(activeToken);
      setDriveForms(files);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Nie udało się pobrać listy formularzy z Google Drive.'
      );
    } finally {
      setLoadingList(false);
    }
  };

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const result = await googleSignIn();
      setToken(result.accessToken);
      setUser(result.user);
      setNeedsAuth(false);
      await loadFormsFromDrive(result.accessToken);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Logowanie przez Google nie powiodło się.'
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setToken(null);
    setUser(null);
    setNeedsAuth(true);
    setDriveForms([]);
    setSelectedForm(null);
    setResponses([]);
    setStatusMsg(null);
    setErrorMsg(null);
  };

  const handleOpenForm = async (formId: string) => {
    const cleanId = formId.trim();
    if (!cleanId) return;

    const currentToken = token ?? (await getAccessToken());
    if (!currentToken) {
      setNeedsAuth(true);
      return;
    }

    setLoadingForm(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const [formDetails, formResponses] = await Promise.all([
        getGoogleForm(currentToken, cleanId),
        getGoogleFormResponses(currentToken, cleanId),
      ]);
      setSelectedForm(formDetails);
      setResponses(formResponses);
      setManualFormId(cleanId);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Nie udało się wczytać formularza ani odpowiedzi.'
      );
    } finally {
      setLoadingForm(false);
    }
  };

  const executeConfirmedMutation = async () => {
    if (!pendingMutation) return;
    const currentToken = token ?? (await getAccessToken());
    if (!currentToken) {
      setPendingMutation(null);
      setNeedsAuth(true);
      return;
    }

    setMutating(true);
    setErrorMsg(null);
    setStatusMsg(null);

    try {
      if (pendingMutation.type === 'create') {
        const created = await createHefajstosHolidayForm(currentToken);
        setSelectedForm(created);
        setResponses([]);
        setManualFormId(created.formId);
        await loadFormsFromDrive(currentToken);
        setStatusMsg('Utworzono nowy formularz świąteczny Hefajstos na Twoim Dysku Google.');
      } else if (pendingMutation.type === 'addQuestion') {
        const insertIdx = selectedForm?.items?.length ?? 0;
        const updated = await addQuestionToGoogleForm(
          currentToken,
          pendingMutation.formId,
          pendingMutation.questionTitle,
          insertIdx
        );
        setSelectedForm(updated);
        setNewQuestionTitle('');
        setStatusMsg('Dodano nowe pytanie do wybranego formularza Google Forms.');
      } else if (pendingMutation.type === 'delete') {
        await deleteDriveForm(currentToken, pendingMutation.formId);
        if (selectedForm?.formId === pendingMutation.formId) {
          setSelectedForm(null);
          setResponses([]);
          setManualFormId('');
        }
        await loadFormsFromDrive(currentToken);
        setStatusMsg(`Usunięto formularz „${pendingMutation.formTitle}” z Dysku Google.`);
      }
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Operacja w Google Forms nie powiodła się.'
      );
    } finally {
      setMutating(false);
      setPendingMutation(null);
    }
  };

  const questionTitleById = new Map<string, string>();
  for (const item of selectedForm?.items ?? []) {
    const qId = item.questionItem?.question?.questionId;
    if (qId && item.title) {
      questionTitleById.set(qId, item.title);
    }
  }

  return (
    <section
      id="formularz"
      className="mx-auto max-w-[1200px] px-6 py-20 lg:py-24 border-t border-white/10 no-print"
    >
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-medium text-[#A3A8B2]">
            03. Świąteczne formularze Google Forms
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[#F2F2F2] text-balance">
            Zbieraj życzenia i zgłoszenia od partnerów przez Google Forms
          </h2>
          <p className="text-sm sm:text-base text-[#A3A8B2] leading-relaxed">
            Połącz konto Google, aby przeglądać formularze na Dysku, odczytywać odpowiedzi oraz
            utworzyć gotową ankietę świąteczną zespołu Hefajstos.
          </p>
        </div>

        {!needsAuth && user && (
          <div className="flex items-center gap-4 text-xs text-[#A3A8B2] shrink-0">
            <span className="truncate max-w-[220px] text-[#F2F2F2] font-medium">
              {user.email ?? user.displayName ?? 'Połączone konto Google'}
            </span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-[#A3A8B2] hover:text-[#F2F2F2] transition-colors cursor-pointer whitespace-nowrap"
            >
              <LogOut className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Wyloguj</span>
            </button>
          </div>
        )}
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-[#E3000F]/50 bg-[#E3000F]/10 px-5 py-3.5 text-sm text-[#F2F2F2]"
        >
          {errorMsg}
        </div>
      )}

      {statusMsg && (
        <div
          role="status"
          className="mb-6 rounded-xl border border-white/15 bg-[#1A1C21] px-5 py-3.5 text-sm text-[#D4D7DD]"
        >
          {statusMsg}
        </div>
      )}

      {needsAuth || !token ? (
        <div className="bg-[#1A1C21] border border-white/12 rounded-xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-lg font-semibold text-[#F2F2F2]">
              Połącz konto Google, aby korzystać z Google Forms
            </h3>
            <p className="text-sm text-[#A3A8B2] leading-relaxed">
              Po zalogowaniu aplikacja uzyska dostęp za Twoją zgodą do odczytu listy formularzy z
              Dysku Google, tworzenia ankiet świątecznych oraz podglądu przesłanych odpowiedzi.
            </p>
          </div>

          <button
            type="button"
            disabled={isLoggingIn}
            onClick={handleLogin}
            className="gsi-material-button shrink-0"
          >
            <div className="gsi-material-button-content-wrapper">
              <div className="gsi-material-button-icon" aria-hidden="true">
                <svg
                  version="1.1"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 48 48"
                  className="block h-full w-full"
                >
                  <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                  />
                  <path
                    fill="#34A853"
                    d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                  />
                  <path fill="none" d="M0 0h48v48H0z" />
                </svg>
              </div>
              <span className="gsi-material-button-contents">
                {isLoggingIn ? 'Logowanie...' : 'Sign in with Google'}
              </span>
            </div>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: Drive Forms List + Quick Create + Open by ID */}
          <div className="lg:col-span-5 space-y-6 bg-[#1A1C21] border border-white/12 rounded-xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <h3 className="text-base font-semibold text-[#F2F2F2]">Twoje formularze</h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={loadingList}
                  onClick={() => loadFormsFromDrive(token)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#22252C] hover:bg-[#2B2F38] border border-white/10 px-3 py-1.5 text-xs font-medium text-[#F2F2F2] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${loadingList ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>Odśwież</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPendingMutation({ type: 'create' })}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#E3000F] hover:bg-[#C4000D] px-3 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FilePlus2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Nowa ankieta</span>
                </button>
              </div>
            </div>

            {/* Open Form by ID */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleOpenForm(manualFormId);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={manualFormId}
                onChange={(e) => setManualFormId(e.target.value)}
                placeholder="Wklej ID formularza Google Forms"
                aria-label="ID formularza Google Forms"
                className="flex-1 min-w-0 rounded-lg bg-[#121316] border border-white/12 px-3 py-2 text-xs font-mono text-[#F2F2F2] placeholder:text-[#666C78] focus:border-[#E3000F] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!manualFormId.trim() || loadingForm}
                className="rounded-lg bg-[#22252C] hover:bg-[#2B2F38] disabled:opacity-50 border border-white/10 px-3.5 py-2 text-xs font-medium text-[#F2F2F2] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Otwórz
              </button>
            </form>

            {/* Forms List from Drive */}
            <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
              {loadingList ? (
                <p className="text-xs text-[#A3A8B2] py-6 text-center">
                  Wczytywanie formularzy z Dysku Google...
                </p>
              ) : driveForms.length === 0 ? (
                <div className="py-8 text-center space-y-2">
                  <FolderOpen
                    className="h-6 w-6 text-[#6D7380] mx-auto"
                    aria-hidden="true"
                  />
                  <p className="text-xs text-[#A3A8B2]">
                    Nie znaleziono formularzy na Dysku. Utwórz pierwszą ankietę świąteczną albo
                    wklej ID istniejącego formularza.
                  </p>
                </div>
              ) : (
                driveForms.map((file) => {
                  const isSelected = selectedForm?.formId === file.id;
                  return (
                    <div
                      key={file.id}
                      className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 transition-colors ${
                        isSelected
                          ? 'bg-[#22252C] border-[#E3000F]'
                          : 'bg-[#121316]/60 border-white/8 hover:border-white/20'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleOpenForm(file.id)}
                        className="flex-1 min-w-0 text-left cursor-pointer"
                      >
                        <p className="text-sm font-medium text-[#F2F2F2] truncate">
                          {file.name}
                        </p>
                        <p className="text-xs font-mono text-[#8D939E] truncate tabular-nums">
                          {file.modifiedTime
                            ? new Date(file.modifiedTime).toLocaleDateString('pl-PL')
                            : file.id}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setPendingMutation({
                            type: 'delete',
                            formId: file.id,
                            formTitle: file.name,
                          })
                        }
                        aria-label={`Usuń formularz ${file.name}`}
                        className="p-1.5 rounded text-[#8D939E] hover:text-[#E3000F] hover:bg-white/5 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Panel: Form Structure, Add Question & Live Responses */}
          <div className="lg:col-span-7 bg-[#1A1C21] border border-white/12 rounded-xl p-6 sm:p-8">
            {loadingForm ? (
              <p className="text-sm text-[#A3A8B2] py-16 text-center">
                Pobieranie pytań i odpowiedzi z Google Forms...
              </p>
            ) : !selectedForm ? (
              <div className="py-14 text-center space-y-3 max-w-md mx-auto">
                <p className="text-base font-medium text-[#F2F2F2]">
                  Wybierz formularz z listy albo utwórz świąteczną ankietę Hefajstos
                </p>
                <p className="text-sm text-[#A3A8B2]">
                  Zobaczysz tutaj listę pytań, link do wypełnienia dla klientów oraz odpowiedzi
                  zapisane w Google Forms.
                </p>
              </div>
            ) : (
              <div className="space-y-8">
                {/* Selected Form Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-white/10">
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-semibold text-[#F2F2F2]">
                      {selectedForm.info?.title ?? 'Formularz bez tytułu'}
                    </h3>
                    {selectedForm.info?.description && (
                      <p className="text-sm text-[#A3A8B2]">
                        {selectedForm.info.description}
                      </p>
                    )}
                    <p className="text-xs font-mono text-[#8D939E] tabular-nums">
                      Pytania: {selectedForm.items?.length ?? 0} · Odpowiedzi: {responses.length}
                    </p>
                  </div>

                  {selectedForm.responderUri && (
                    <a
                      href={selectedForm.responderUri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#22252C] hover:bg-[#2B2F38] border border-white/10 px-3.5 py-2 text-xs font-medium text-[#F2F2F2] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Otwórz formularz</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {/* Questions List */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-[#F2F2F2]">Pytania w formularzu</h4>
                  {(selectedForm.items?.length ?? 0) === 0 ? (
                    <p className="text-xs text-[#A3A8B2]">
                      Ten formularz nie ma jeszcze żadnych pytań.
                    </p>
                  ) : (
                    <ol className="space-y-2">
                      {selectedForm.items?.map((item, idx) => (
                        <li
                          key={item.itemId ?? idx}
                          className="rounded-lg bg-[#121316]/60 border border-white/8 px-4 py-3 text-sm text-[#D4D7DD]"
                        >
                          <span className="font-mono text-xs text-[#8D939E] mr-2 tabular-nums">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <span>{item.title ?? 'Pytanie bez tytułu'}</span>
                        </li>
                      ))}
                    </ol>
                  )}

                  {/* Add Question Form (triggers confirmation dialog before mutation) */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newQuestionTitle.trim()) return;
                      setPendingMutation({
                        type: 'addQuestion',
                        formId: selectedForm.formId,
                        formTitle: selectedForm.info?.title ?? selectedForm.formId,
                        questionTitle: newQuestionTitle.trim(),
                      });
                    }}
                    className="flex flex-col sm:flex-row gap-2 pt-2"
                  >
                    <input
                      type="text"
                      value={newQuestionTitle}
                      onChange={(e) => setNewQuestionTitle(e.target.value)}
                      placeholder="Dodaj nowe pytanie (np. Jaka brama marzy Ci się w Nowym Roku?)"
                      className="flex-1 min-w-0 rounded-lg bg-[#121316] border border-white/12 px-3.5 py-2 text-sm text-[#F2F2F2] placeholder:text-[#666C78] focus:border-[#E3000F] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={!newQuestionTitle.trim() || mutating}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#22252C] hover:bg-[#2B2F38] disabled:opacity-50 border border-white/10 px-4 py-2 text-xs font-medium text-[#F2F2F2] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Dodaj pytanie</span>
                    </button>
                  </form>
                </div>

                {/* Responses List */}
                <div className="space-y-3 pt-4 border-t border-white/10">
                  <h4 className="text-sm font-semibold text-[#F2F2F2]">
                    Przesłane odpowiedzi ({responses.length})
                  </h4>
                  {responses.length === 0 ? (
                    <p className="text-xs text-[#A3A8B2]">
                      Brak odpowiedzi dla tego formularza. Wyślij link odbiorcom i odśwież po
                      wypełnieniu.
                    </p>
                  ) : (
                    <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                      {responses.map((resp, rIdx) => {
                        const answerEntries = Object.entries(resp.answers ?? {});
                        return (
                          <div
                            key={resp.responseId ?? rIdx}
                            className="rounded-lg bg-[#121316]/60 border border-white/8 p-4 space-y-2"
                          >
                            <div className="flex items-center justify-between gap-2 text-xs text-[#8D939E]">
                              <span>
                                {resp.respondentEmail ?? `Odpowiedź #${rIdx + 1}`}
                              </span>
                              {resp.lastSubmittedTime && (
                                <span className="font-mono tabular-nums">
                                  {new Date(resp.lastSubmittedTime).toLocaleString('pl-PL')}
                                </span>
                              )}
                            </div>
                            <dl className="space-y-1.5 text-xs">
                              {answerEntries.map(([qId, answerObj]) => {
                                const vals = (answerObj.textAnswers?.answers ?? [])
                                  .map((a) => a.value)
                                  .filter(Boolean)
                                  .join(', ');
                                return (
                                  <div key={qId} className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                                    <dt className="sm:col-span-5 text-[#A3A8B2]">
                                      {questionTitleById.get(qId) ?? qId}
                                    </dt>
                                    <dd className="sm:col-span-7 text-[#F2F2F2] font-medium">
                                      {vals || '—'}
                                    </dd>
                                  </div>
                                );
                              })}
                            </dl>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mandatory Confirmation Modal for Mutating / Destructive Workspace API Calls */}
      {pendingMutation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div className="w-full max-w-md rounded-xl bg-[#1A1C21] border border-white/15 p-6 space-y-5">
            <div className="space-y-2">
              <h3 id="confirm-dialog-title" className="text-lg font-semibold text-[#F2F2F2]">
                {pendingMutation.type === 'create' && 'Utworzyć nowy formularz Google Forms?'}
                {pendingMutation.type === 'addQuestion' && 'Dodać pytanie do formularza?'}
                {pendingMutation.type === 'delete' && 'Trwale usunąć formularz z Dysku Google?'}
              </h3>
              <p className="text-sm text-[#B6BAC4] leading-relaxed">
                {pendingMutation.type === 'create' &&
                  'Na Twoim Dysku Google zostanie utworzony nowy formularz „Świąteczna Ankieta Zespołu Hefajstos” z 3 gotowymi pytaniami.'}
                {pendingMutation.type === 'addQuestion' &&
                  `Formularz „${pendingMutation.formTitle}” zostanie zaktualizowany o nowe pytanie: „${pendingMutation.questionTitle}”.`}
                {pendingMutation.type === 'delete' &&
                  `Formularz „${pendingMutation.formTitle}” zostanie usunięty z Twojego Dysku Google. Tej operacji nie można cofnąć.`}
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={mutating}
                onClick={() => setPendingMutation(null)}
                className="rounded-lg bg-[#22252C] hover:bg-[#2B2F38] border border-white/10 px-4 py-2 text-sm font-medium text-[#F2F2F2] transition-colors cursor-pointer"
              >
                Anuluj
              </button>
              <button
                type="button"
                disabled={mutating}
                onClick={executeConfirmedMutation}
                className="rounded-lg bg-[#E3000F] hover:bg-[#C4000D] disabled:opacity-60 px-4 py-2 text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                {mutating
                  ? 'Wykonywanie...'
                  : pendingMutation.type === 'delete'
                    ? 'Potwierdź usunięcie'
                    : 'Potwierdź'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
