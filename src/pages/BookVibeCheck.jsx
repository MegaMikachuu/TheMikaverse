// ============================================================
// BOOK VIBE CHECK — "LIT VIBES"
// Mikachu's Sekai book ritual, rebuilt inside the Mikaverse:
// in-world at the Grudge Library's Vibe Check desk, and
// shareable at /apps/book-vibe-check. Pick vibes, answer
// five questions, get a mood + a ranked list of books by
// Black authors. Favorites + last result persist on-device
// (same own-save pattern as The Check Out game); finishing
// the ritual also records a discovery in the profile save.
//
// Data + copy live in src/data/bookVibeCheck.js.
// ============================================================
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import PixelIcon from "../components/PixelIcon.jsx";
import { useSave } from "../save/SaveContext.jsx";
import { uiClick, iconBlip, discoveryChime } from "../audio/sound.js";
import {
  VIBES,
  QUESTIONS,
  BOOKS,
  vibeById,
  socialProofFor,
  retailerLinks,
  scoreRitual,
} from "../data/bookVibeCheck.js";
import "./BookVibeCheck.css";

const APP_SAVE_KEY = "mikaverse-book-vibe-check-v1";
const RITUAL_DISCOVERY_ID = "scene:book-vibe-check:ritual";

function loadAppSave() {
  try {
    const raw = window.localStorage.getItem(APP_SAVE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (!parsed || typeof parsed !== "object") return { favorites: [], lastResult: null };
    return {
      favorites: Array.isArray(parsed.favorites)
        ? parsed.favorites.filter((id) => BOOKS.some((b) => b.id === id))
        : [],
      lastResult:
        parsed.lastResult && typeof parsed.lastResult === "object"
          ? parsed.lastResult
          : null,
    };
  } catch {
    return { favorites: [], lastResult: null };
  }
}

function writeAppSave(next) {
  try {
    window.localStorage.setItem(APP_SAVE_KEY, JSON.stringify(next));
  } catch {
    /* private mode — favorites just won't persist */
  }
}

function PixelHeart({ filled }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="18"
      height="18"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <path
        d="M3 2h4v2h2V2h4v4h-2v2H9v2H7v-2H5V6H3z"
        fill={filled ? "#ff4fd8" : "none"}
        stroke="#ff4fd8"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function VibeTag({ id }) {
  const vibe = vibeById(id);
  return (
    <span className="bvc-tag" style={{ "--tag-color": vibe.color }}>
      {vibe.label}
    </span>
  );
}

export default function BookVibeCheck() {
  const { profile, recordWorldDiscovery } = useSave();
  const [phase, setPhase] = useState("start"); // start | quiz | calibrating | results
  const [selectedVibes, setSelectedVibes] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [result, setResult] = useState(null);
  const [favorites, setFavorites] = useState(() => loadAppSave().favorites);
  const [lastResult, setLastResult] = useState(() => loadAppSave().lastResult);
  const [openBookId, setOpenBookId] = useState(null);
  const [shareNote, setShareNote] = useState("");
  const calibrateTimer = useRef(null);

  const openBook = useMemo(
    () => BOOKS.find((b) => b.id === openBookId) || null,
    [openBookId]
  );
  const favoriteBooks = useMemo(
    () => BOOKS.filter((b) => favorites.includes(b.id)),
    [favorites]
  );

  useEffect(() => {
    writeAppSave({ favorites, lastResult });
  }, [favorites, lastResult]);

  useEffect(
    () => () => {
      if (calibrateTimer.current) window.clearTimeout(calibrateTimer.current);
    },
    []
  );

  useEffect(() => {
    if (!openBook) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpenBookId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openBook]);

  const toggleVibe = useCallback((id) => {
    uiClick();
    setSelectedVibes((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  }, []);

  const toggleFavorite = useCallback((id) => {
    iconBlip();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  }, []);

  const beginRitual = useCallback(() => {
    uiClick();
    setAnswers([]);
    setQuestionIndex(0);
    setResult(null);
    setShareNote("");
    setPhase("quiz");
  }, []);

  const finishRitual = useCallback(
    (finalAnswers) => {
      setPhase("calibrating");
      calibrateTimer.current = window.setTimeout(() => {
        const scored = scoreRitual(selectedVibes, finalAnswers);
        setResult(scored);
        setLastResult({
          moodName: scored.mood.name,
          topPickId: scored.books[0]?.id || null,
          at: new Date().toISOString(),
        });
        setPhase("results");
        discoveryChime();
        recordWorldDiscovery(RITUAL_DISCOVERY_ID);
      }, 1600);
    },
    [selectedVibes, recordWorldDiscovery]
  );

  const chooseAnswer = useCallback(
    (answer) => {
      uiClick();
      const next = [...answers];
      next[questionIndex] = answer;
      setAnswers(next);
      if (questionIndex + 1 < QUESTIONS.length) {
        setQuestionIndex(questionIndex + 1);
      } else {
        finishRitual(next);
      }
    },
    [answers, questionIndex, finishRitual]
  );

  const goBack = useCallback(() => {
    uiClick();
    if (questionIndex > 0) setQuestionIndex(questionIndex - 1);
    else setPhase("start");
  }, [questionIndex]);

  const restart = useCallback(() => {
    uiClick();
    setSelectedVibes([]);
    setAnswers([]);
    setQuestionIndex(0);
    setResult(null);
    setShareNote("");
    setPhase("start");
  }, []);

  const shareText = useMemo(() => {
    if (!result) return "";
    const topPick = result.books[0];
    const who = profile ? `${profile.sigil} ${profile.name}` : "a Glitch";
    return `VIBE CHECK ✦ ${who} is ${result.mood.name}. top pick: ${topPick.title} by ${topPick.author}. READ BLACK AUTHORS — get your own vibe checked at themikaverse.space/apps/book-vibe-check`;
  }, [result, profile]);

  const shareResult = useCallback(async () => {
    uiClick();
    const url = "https://themikaverse.space/apps/book-vibe-check";
    if (navigator.share) {
      try {
        await navigator.share({ title: "LIT VIBES — Book Vibe Check", text: shareText, url });
        setShareNote("shared ✦ go spread the vibes");
        return;
      } catch {
        /* user closed the share sheet — fall through to copy */
      }
    }
    try {
      await navigator.clipboard.writeText(`${shareText}\n${url}`);
      setShareNote("copied ✦ paste it anywhere");
    } catch {
      setShareNote("copy didn't work here — screenshot the card, Glitch");
    }
  }, [shareText]);

  const question = QUESTIONS[questionIndex];

  return (
    <div className="bvc-page">
      <header className="bvc-hero">
        <p className="bvc-kicker">the Grudge Library presents</p>
        <h1 className="bvc-title">LIT VIBES</h1>
        <p className="bvc-badge">100% BLACK AUTHORS ONLY</p>
        <p className="bvc-tagline">finding your next obsession…</p>
        <p className="bvc-sub">
          pick your vibes, answer five questions, and the library will read
          you like a book. then hand you one.
        </p>
      </header>

      {phase === "start" && (
        <section className="bvc-panel" aria-label="Pick your vibes">
          <h2 className="bvc-panel-title">what's the vibe, Glitch?</h2>
          <p className="bvc-panel-note">tap as many as apply — or none. the ritual knows.</p>
          <div className="bvc-chips">
            {VIBES.map((vibe) => {
              const active = selectedVibes.includes(vibe.id);
              return (
                <button
                  key={vibe.id}
                  type="button"
                  className={`bvc-chip${active ? " is-active" : ""}`}
                  style={{ "--tag-color": vibe.color }}
                  aria-pressed={active}
                  onClick={() => toggleVibe(vibe.id)}
                >
                  {vibe.label}
                </button>
              );
            })}
          </div>
          <button type="button" className="bvc-begin" onClick={beginRitual}>
            BEGIN THE RITUAL ✦
          </button>
          {lastResult && (
            <p className="bvc-last">
              last vibe check: <strong>{lastResult.moodName}</strong>
              {lastResult.topPickId &&
                ` — top pick was ${BOOKS.find((b) => b.id === lastResult.topPickId)?.title}`}
            </p>
          )}
        </section>
      )}

      {phase === "quiz" && question && (
        <section className="bvc-panel" aria-label={`Question ${questionIndex + 1} of ${QUESTIONS.length}`}>
          <div className="bvc-progress" aria-hidden="true">
            {QUESTIONS.map((q, i) => (
              <span
                key={q.id}
                className={`bvc-dot${i < questionIndex ? " is-done" : ""}${i === questionIndex ? " is-current" : ""}`}
              />
            ))}
          </div>
          <p className="bvc-q-count">
            question {questionIndex + 1} of {QUESTIONS.length}
          </p>
          <h2 className="bvc-question">{question.prompt}</h2>
          <div className="bvc-answers">
            {question.answers.map((answer) => (
              <button
                key={answer.text}
                type="button"
                className={`bvc-answer${answers[questionIndex] === answer ? " is-picked" : ""}`}
                onClick={() => chooseAnswer(answer)}
              >
                {answer.text}
              </button>
            ))}
          </div>
          <div className="bvc-quiz-nav">
            <button type="button" className="bvc-ghost-btn" onClick={goBack}>
              ← back
            </button>
            <button type="button" className="bvc-ghost-btn" onClick={restart}>
              restart ritual
            </button>
          </div>
        </section>
      )}

      {phase === "calibrating" && (
        <section className="bvc-panel bvc-calibrating" aria-live="polite">
          <span className="bvc-bouncing-book" aria-hidden="true">
            <PixelIcon glyph="book" size={56} />
          </span>
          <h2 className="bvc-panel-title">calibrating…</h2>
          <p className="bvc-panel-note">the library is reading your aura. shhh.</p>
        </section>
      )}

      {phase === "results" && result && (
        <>
          <section className="bvc-mood-card" aria-label="Your mood">
            <p className="bvc-mood-kicker">your mood is</p>
            <h2 className="bvc-mood-name">{result.mood.name}</h2>
            <p className="bvc-mood-line">{result.mood.line}</p>
            <div className="bvc-mood-vibes">
              {VIBES.filter((v) => result.scores[v.id] > 0)
                .sort((a, b) => result.scores[b.id] - result.scores[a.id])
                .slice(0, 3)
                .map((v) => (
                  <VibeTag key={v.id} id={v.id} />
                ))}
            </div>
          </section>

          <section className="bvc-results" aria-label="Your ranked reads">
            <h2 className="bvc-panel-title">your next obsessions, ranked</h2>
            <ol className="bvc-book-list">
              {result.books.map((book, i) => {
                const isFav = favorites.includes(book.id);
                return (
                  <li key={book.id} className={`bvc-book${i === 0 ? " is-top" : ""}`}>
                    <span className="bvc-book-rank" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="bvc-book-glyph" aria-hidden="true">
                      <PixelIcon glyph="book" size={34} />
                    </span>
                    <div className="bvc-book-main">
                      <button
                        type="button"
                        className="bvc-book-title"
                        onClick={() => {
                          iconBlip();
                          setOpenBookId(book.id);
                        }}
                      >
                        {book.title}
                      </button>
                      <p className="bvc-book-author">{book.author}</p>
                      <div className="bvc-book-tags">
                        {book.vibes.map((id) => (
                          <VibeTag key={id} id={id} />
                        ))}
                      </div>
                      <div className="bvc-book-actions">
                        <button
                          type="button"
                          className="bvc-mini-btn"
                          onClick={() => {
                            iconBlip();
                            setOpenBookId(book.id);
                          }}
                        >
                          AUDIO
                        </button>
                        <button
                          type="button"
                          className="bvc-mini-btn"
                          onClick={() => {
                            iconBlip();
                            setOpenBookId(book.id);
                          }}
                        >
                          EBOOK
                        </button>
                        <button
                          type="button"
                          className="bvc-mini-btn"
                          onClick={() => {
                            iconBlip();
                            setOpenBookId(book.id);
                          }}
                        >
                          details
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="bvc-fav-btn"
                      aria-pressed={isFav}
                      aria-label={isFav ? `Remove ${book.title} from favorites` : `Save ${book.title} to favorites`}
                      onClick={() => toggleFavorite(book.id)}
                    >
                      <PixelHeart filled={isFav} />
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>

          <section className="bvc-share-card" aria-label="Your vibe check card">
            <p className="bvc-share-kicker">✦ VIBE CHECK ✦</p>
            <p className="bvc-share-mood">{result.mood.name}</p>
            <p className="bvc-share-top">
              top pick: <strong>{result.books[0].title}</strong> by{" "}
              {result.books[0].author}
            </p>
            <p className="bvc-share-banner">READ BLACK AUTHORS</p>
            <button type="button" className="bvc-begin" onClick={shareResult}>
              share my vibe check
            </button>
            {shareNote && <p className="bvc-share-note">{shareNote}</p>}
          </section>

          <div className="bvc-results-nav">
            <button type="button" className="bvc-ghost-btn" onClick={restart}>
              ↺ run the ritual again
            </button>
          </div>
        </>
      )}

      {favoriteBooks.length > 0 && (
        <section className="bvc-panel bvc-shelf" aria-label="Your favorites shelf">
          <h2 className="bvc-panel-title">your favorites shelf ✦</h2>
          <ul className="bvc-shelf-list">
            {favoriteBooks.map((book) => (
              <li key={book.id} className="bvc-shelf-item">
                <PixelIcon glyph="book" size={22} />
                <button
                  type="button"
                  className="bvc-shelf-title"
                  onClick={() => {
                    iconBlip();
                    setOpenBookId(book.id);
                  }}
                >
                  {book.title}
                </button>
                <span className="bvc-shelf-author">{book.author}</span>
                <button
                  type="button"
                  className="bvc-fav-btn"
                  aria-label={`Remove ${book.title} from favorites`}
                  onClick={() => toggleFavorite(book.id)}
                >
                  <PixelHeart filled />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="bvc-footer">
        <Link to="/grudge-library" className="bvc-ghost-btn" onClick={uiClick}>
          ← back to the Grudge Library
        </Link>
        <Link to="/" className="bvc-ghost-btn" onClick={uiClick}>
          Spawn Point
        </Link>
        <p className="bvc-footer-note">
          every book here is by a Black author. the library insists.
        </p>
      </footer>

      {openBook && (
        <div
          className="bvc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${openBook.title} details`}
          onPointerDown={(e) => {
            if (e.target === e.currentTarget) setOpenBookId(null);
          }}
        >
          <article className="bvc-modal">
            <button
              type="button"
              className="bvc-modal-close"
              onClick={() => setOpenBookId(null)}
              aria-label="Close book details"
            >
              ✕
            </button>
            <span className="bvc-modal-glyph" aria-hidden="true">
              <PixelIcon glyph="book" size={52} />
            </span>
            <h2 className="bvc-modal-title">{openBook.title}</h2>
            <p className="bvc-modal-author">{openBook.author}</p>
            <div className="bvc-book-tags">
              {openBook.vibes.map((id) => (
                <VibeTag key={id} id={id} />
              ))}
            </div>
            <p className="bvc-modal-blurb">{openBook.blurb}</p>
            <p className="bvc-modal-proof">✦ {socialProofFor(openBook.id)}</p>
            <p className="bvc-modal-formats">
              available as: {openBook.formats.join(" · ")}
            </p>
            <div className="bvc-retailers">
              {retailerLinks(openBook).map((link) => (
                <a
                  key={link.name}
                  className="bvc-retailer-btn"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={uiClick}
                >
                  {link.name} ↗
                </a>
              ))}
            </div>
            <div className="bvc-modal-actions">
              <button
                type="button"
                className="bvc-ghost-btn"
                aria-pressed={favorites.includes(openBook.id)}
                onClick={() => toggleFavorite(openBook.id)}
              >
                <PixelHeart filled={favorites.includes(openBook.id)} />{" "}
                {favorites.includes(openBook.id) ? "on your shelf" : "shelve it"}
              </button>
              <button
                type="button"
                className="bvc-ghost-btn"
                onClick={async () => {
                  uiClick();
                  const text = `${openBook.title} by ${openBook.author} — ${openBook.blurb} READ BLACK AUTHORS ✦ themikaverse.space/apps/book-vibe-check`;
                  if (navigator.share) {
                    try {
                      await navigator.share({ title: openBook.title, text });
                      return;
                    } catch {
                      /* fall through to copy */
                    }
                  }
                  try {
                    await navigator.clipboard.writeText(text);
                    setShareNote("copied ✦");
                  } catch {
                    setShareNote("copy didn't work here, Glitch");
                  }
                }}
              >
                share this book
              </button>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
