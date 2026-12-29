'use client';
/* ============================================================
   TOFFEETOWNS · components/games/RiddleBox.jsx
   Standard reusable, data-driven Riddle component!
   - Works for 1 riddle (Anecdotes) OR N riddles (Newspaper 6-tab)
   - Optional `dailyLock` (1 attempt per day, persisted locally)
   - Optional `showClue` & `onResult({ riddleId, won, choice })`
   ============================================================ */
import { useEffect, useState } from 'react';

export default function RiddleBox({
  riddles = [],
  storageKey = 'toffeetowns-riddle-attempts',
  dailyLock = true,
  showClue = true,
  readerName = 'Traveller',
  kicker = 'MORNING GAZETTE PUZZLES',
  onResult,
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [pickedId, setPickedId] = useState('');
  const [attempts, setAttempts] = useState({});
  const [checkedNow, setCheckedNow] = useState(false);

  const today = new Date();
  const todayKey = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;

  useEffect(() => {
    if (!storageKey) return;
    try {
      const saved = JSON.parse(window.localStorage.getItem(storageKey) || '{}');
      if (saved && typeof saved === 'object') setAttempts(saved);
    } catch {
      /* ignore corrupt storage */
    }
  }, [storageKey]);

  if (!riddles.length) return null;

  const riddle = riddles[activeIdx] || riddles[0];
  const saved = attempts[riddle.id];
  const locked = dailyLock && saved?.dateKey === todayKey ? saved : null;
  const displayChoice = locked ? locked.choiceId : pickedId;

  const handleCheck = () => {
    if (!pickedId || locked) return;
    const chosen = riddle.options.find((o) => o.id === pickedId);
    const won = Boolean(chosen?.correct);
    const next = {
      ...attempts,
      [riddle.id]: {
        dateKey: todayKey,
        choiceId: pickedId,
        won,
        reply: chosen?.reply || '',
      },
    };
    setAttempts(next);
    setCheckedNow(true);
    try {
      if (storageKey) window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* ignore storage errors */
    }
    onResult?.({ riddleId: riddle.id, won, choiceId: pickedId });
  };

  const result = locked || (checkedNow ? attempts[riddle.id] : null);

  return (
    <div className="cd-riddle-box">
      <span className="cd-prod-tag is-anecdotes">
        {kicker} {dailyLock ? '· 1 TRY PER DAY' : ''}
      </span>

      {riddles.length > 1 && (
        <div className="cd-riddle-picker" role="tablist" aria-label="Choose a riddle">
          {riddles.map((r, i) => {
            const done = dailyLock && attempts[r.id]?.dateKey === todayKey;
            const won = done && attempts[r.id]?.won;
            return (
              <button
                key={r.id}
                type="button"
                role="tab"
                aria-selected={activeIdx === i}
                className={`cd-riddle-tab${activeIdx === i ? ' is-active' : ''}${done ? ' is-done' : ''}`}
                onClick={() => {
                  setActiveIdx(i);
                  setPickedId('');
                  setCheckedNow(false);
                }}
              >
                Riddle {i + 1} {done ? (won ? '✓' : '•') : ''}
              </button>
            );
          })}
        </div>
      )}

      <h3>{riddle.question}</h3>

      {showClue && riddle.clue && (
        <p className="tt-an-clue">
          💡 <strong>Clue:</strong> {riddle.clue}
        </p>
      )}

      <div className="cd-riddle-options">
        {riddle.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            disabled={Boolean(locked)}
            className={displayChoice === opt.id ? 'is-selected' : ''}
            onClick={() => {
              if (locked) return;
              setPickedId(opt.id);
              setCheckedNow(false);
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="cd-cta is-airwaves"
        disabled={!pickedId || Boolean(locked)}
        onClick={handleCheck}
      >
        {locked ? 'Locked for Today · Come Back Tomorrow' : dailyLock ? 'Check Answer (1 Try Only)' : 'Check Answer'}
      </button>

      {result && (
        <p className={`cd-riddle-result${result.won ? ' is-win' : ''}`}>
          {result.won
            ? `✦ Spot on, ${readerName}! ${result.reply} ${dailyLock ? 'Come back tomorrow for a fresh challenge!' : ''}`
            : `Good try, ${readerName}! ${dailyLock ? 'You used your one attempt on this riddle today — please come again tomorrow!' : result.reply}`}
        </p>
      )}
    </div>
  );
}

