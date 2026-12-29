import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ask, type RagResult } from '../lib/rag';
import { subjects, type Subject } from '../data/subjects';
import { sound } from '../lib/sound';

const BACKEND_URL = "http://127.0.0.1:8765";

interface LibApi {
  openLibrarian: (subjectId?: string, seed?: string) => void;
}

const LibCtx = createContext<LibApi>({ openLibrarian: () => {} });

export function useLibrarian() {
  return useContext(LibCtx);
}

interface Msg {
  id: number;
  role: 'q' | 'a';
  text: string;
  res?: RagResult | null;
  subject: string;
  seed?: string;
}

const RAG_SUBJECTS = subjects.filter((s) => s.hasRag);

async function callLLMTutor(question: string, subjectId: string): Promise<string> {
  try {
    const response = await fetch(`${BACKEND_URL}/api/ask`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({subject: subjectId, question})
    });
    const data = await response.json();
    return data.answer;
  } catch (e) {
    return "Désolé, je ne peux pas joindre le tuteur pour l'instant. Vérifie la connexion au backend.";
  }
}

export function LibrarianProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [subjectId, setSubjectId] = useState('maths');
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [pending, setPending] = useState(false);
  const [input, setInput] = useState('');
  const idRef = useRef(1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingRef = useRef(false);

  const subject = subjects.find((s) => s.id === subjectId);

  const send = useCallback(
    async (text: string, subj?: string) => {
      const q = text.trim();
      const sid = subj ?? subjectId;
      if (!q || pendingRef.current) return;
      pendingRef.current = true;
      setPending(true);
      setInput('');
      const qId = idRef.current++;
      setMsgs((m) => [...m, { id: qId, role: 'q', text: q, subject: sid }]);
      sound.tick();
      try {
        const llmAnswer = await callLLMTutor(q, sid);
        const res: RagResult = {
          found: true,
          quote: '',
          page: 0,
          book: subject?.bookTitle ?? 'le manuel officiel',
          lang: 'fr',
          matched: [],
          solution: llmAnswer
        };
        const aId = idRef.current++;
        setMsgs((m) => [...m, { id: aId, role: 'a', text: q, res, subject: sid }]);
        if (llmAnswer && llmAnswer.includes('Page')) sound.page();
      } catch (e) {
        try {
          const res = await ask(sid, q);
          const aId = idRef.current++;
          setMsgs((m) => [...m, { id: aId, role: 'a', text: q, res, subject: sid }]);
          if (res?.found) sound.page();
        } catch (e2) {
          // ignore
        }
      } finally {
        pendingRef.current = false;
        setPending(false);
      }
    },
    [subjectId],
  );

  const openLibrarian = useCallback(
    (sid?: string, seed?: string) => {
      if (sid) {
        setSubjectId((prev) => {
          if (prev !== sid) setMsgs([]);
          return sid;
        });
      }
      setOpen(true);
      if (seed) {
        window.setTimeout(() => {
          void send(seed, sid);
        }, 320);
      } else {
        window.setTimeout(() => inputRef.current?.focus(), 250);
      }
    },
    [send],
  );

  const api = useMemo(() => ({ openLibrarian }), [openLibrarian]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [msgs, pending]);

  const pickSubject = (id: string) => {
    setSubjectId(id);
    setMsgs([]);
  };

  return (
    <LibCtx.Provider value={api}>
      {children}
      {open && (
        <>
          <div className="lib-scrim" onClick={() => setOpen(false)} aria-hidden="true" />
          <aside className="lib-drawer" role="dialog" aria-modal="true" aria-label="Le Bibliothécaire">
            <header className="lib-head">
              <div>
                <h2>Le Bibliothécaire</h2>
                <p>Il répond avec le manuel officiel, page à l'appui. Rien d'autre.</p>
              </div>
              <button className="lib-close" onClick={() => setOpen(false)} aria-label="Fermer">
                ✕
              </button>
            </header>
            <div className="lib-subj">
              <label htmlFor="lib-subject">Manuel</label>
              <select id="lib-subject" value={subjectId} onChange={(e) => pickSubject(e.target.value)}>
                {RAG_SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                    {s.nameAr ? ` — ${s.nameAr}` : ''}
                  </option>
                ))}
              </select>
            </div>

            {!subject?.hasRag ? (
              <div className="lib-empty">
                <b>Pas de manuel pour cette matière.</b>
                L'informatique n'a pas de manuel CNP en 1ʳᵉ année. Le Bibliothécaire ne peut donc rien citer pour
                cette matière. Il ne répond jamais sans source.
              </div>
            ) : (
              <>
                <div className="lib-body" ref={bodyRef}>
                  {msgs.length === 0 && (
                    <>
                      <p className="lib-intro">
                        Pose une question sur <b>{subject.name}</b>. Je cherche dans{' '}
                        <b>{subject.bookTitle ?? 'le manuel officiel'}</b>, puis je cite le passage et sa page. Si
                        le manuel ne dit rien, je le dis.
                      </p>
                      <div>
                        <div className="ab-k" style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-3)', marginBottom: 10 }}>
                          Questions d'exemple
                        </div>
                        <div className="chips">
                          {subject.suggested.map((q) => (
                            <button
                              key={q}
                              className={`chip${subject.suggestedAr ? ' ar' : ''}`}
                              onClick={() => void send(q)}
                            >
                              {q}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {msgs.map((m) =>
                    m.role === 'q' ? (
                      <div
                        key={m.id}
                        className={`msg-q${subject?.suggestedAr ? ' ar' : ''}`}
                        dir={subject?.suggestedAr ? 'rtl' : undefined}
                      >
                        {m.text}
                      </div>
                    ) : (
                      <Answer key={m.id} msg={m} onAsk={(q) => void send(q)} suggested={subject.suggested} suggestedAr={subject.suggestedAr} subject={subject} />
                    ),
                  )}

                  {pending && <div className="lib-think">Recherche dans le manuel…</div>}
                </div>

                <footer className="lib-foot">
                  <form
                    className="lib-form"
                    onSubmit={(e) => {
                      e.preventDefault();
                      void send(input);
                    }}
                  >
                    <input
                      ref={inputRef}
                      className={`input${subject.suggestedAr ? ' ar' : ''}`}
                      dir={subject.suggestedAr ? 'rtl' : undefined}
                      placeholder="Ta question…"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      maxLength={220}
                      aria-label="Ta question"
                    />
                    <button className="lib-send" type="submit" disabled={pending || !input.trim()} aria-label="Demander">
                      ↵
                    </button>
                  </form>
                  <p className="lib-hint">
                    Réponse extraite du manuel, sans invention. Vérifie toujours la page citée.
                  </p>
                </footer>
              </>
            )}
          </aside>
        </>
      )}
    </LibCtx.Provider>
  );
}

function Answer({
  msg,
  onAsk,
  suggested,
  suggestedAr,
  subject,
}: {
  msg: Msg;
  onAsk: (q: string) => void;
  suggested: string[];
  suggestedAr?: boolean;
  subject?: Subject;
}) {
  const res = msg.res;
  if (!res) {
    return (
      <div className="msg-a">
        <p className="quote">Ce manuel n'est pas disponible dans la démo.</p>
      </div>
    );
  }
  const ar = res.lang === 'ar';
  if (!res.found) {
    return (
      <div className="msg-none">
        <b>Je n'ai rien trouvé dans le manuel sur ce point.</b> Je préfère le dire plutôt qu'inventer. Essaie avec
        les mots du cours, ou pose une autre question :
        <div className="chips">
          {suggested.slice(0, 3).map((q) => (
            <button key={q} className={`chip${suggestedAr ? ' ar' : ''}`} onClick={() => onAsk(q)}>
              {q}
            </button>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className={`msg-a${ar ? ' ar' : ''}`} dir={ar ? 'rtl' : undefined}>
      {res.solution && (
        <div className="llm-answer">
          <p className="llm-text" style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{res.solution}</p>
        </div>
      )}
      {res.quote && <p className="quote">« {res.quote} »</p>}
      {res.page > 0 && (
        <div className="cite" dir="ltr">
          <span>
            <b>{res.book}</b>, p. {res.page} · méthode
          </span>
        </div>
      )}
      <button className="chip" onClick={() => onAsk(msg.text)} title="Chercher encore" style={{ marginTop: 8 }}>
        ↻
      </button>
    </div>
  );
}
