'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { generateStory, getTownMoment, STORY_FILES } from '@/content/story-engine';
import { TOFFEETOWNS } from '@/content/toffeetowns';

const SECTION_LABELS = {
  gossip: 'Entertainment & gossip',
  politics: 'Politics & council',
  trade: 'Business & trade',
  transport: 'Travel & routes',
  'festival-invention': 'Food & festivals',
};

const RIDDLES = [
  { question: 'I begin in a pod, then become a sweet treat. What am I?', options: ['Chocolate', 'Peppermint', 'Flour'], answer: 'Chocolate' },
  { question: 'I am milled from golden grains and help bread rise. What am I?', options: ['Flour', 'Syrup', 'Mint'], answer: 'Flour' },
  { question: 'I melt into caramel and can come from cane or beets. What am I?', options: ['Sugar', 'Snow', 'Hazelnut'], answer: 'Sugar' },
  { question: 'I am tapped from maple bark and drizzle over pancakes. What am I?', options: ['Syrup', 'Coffee', 'Vanilla'], answer: 'Syrup' },
  { question: 'I am a nut often ground into a chocolate spread. What am I?', options: ['Hazelnut', 'Cocoa bean', 'Oat'], answer: 'Hazelnut' },
  { question: 'I am a fragrant yellow bean used in cakes and cookies. What am I?', options: ['Vanilla', 'Mint', 'Honeyberry'], answer: 'Vanilla' },
  { question: 'I am a small red berry loved by Pipkin. What am I?', options: ['Honeyberry', 'Blueberry', 'Cranberry'], answer: 'Honeyberry' },
  { question: 'I fall from winter clouds and help chill a summer treat. What am I?', options: ['Snow', 'Flour', 'Sugar'], answer: 'Snow' },
  { question: 'I am a cool green leaf that makes a refreshing tea. What am I?', options: ['Mint', 'Vanilla', 'Cocoa'], answer: 'Mint' },
  { question: 'I am brewed from roasted beans and help start the morning. What am I?', options: ['Coffee', 'Syrup', 'Cream'], answer: 'Coffee' },
];

const NEWS_SECTIONS = [
  { id: 'front', label: 'Front page', icon: '📰' },
  ...STORY_FILES.map((file) => ({
    id: file.id,
    label: SECTION_LABELS[file.id] || file.label,
    icon: file.id === 'politics' ? '🏛️' : file.id === 'trade' ? '🧺' : file.id === 'transport' ? '🚂' : file.id === 'festival-invention' ? '🎭' : '🔎',
  })),
  { id: 'games', label: 'Games & riddles', icon: '🧩' },
];

export default function TownNewspaper() {
  const [townId, setTownId] = useState(TOFFEETOWNS[0].id);
  const [sectionId, setSectionId] = useState('front');
  const [editionHour, setEditionHour] = useState(0);
  const [editionDay, setEditionDay] = useState(1);
  const [answer, setAnswer] = useState('');
  const [answerChecked, setAnswerChecked] = useState(false);

  const town = TOFFEETOWNS.find((item) => item.id === townId) || TOFFEETOWNS[0];
  const riddle = RIDDLES[(editionDay - 1) % RIDDLES.length];
  const dailyWire = useMemo(() => Array.from({ length: 24 }, (_, hour) => getTownMoment(hour)), []);
  const townMoments = dailyWire.filter((moment) => moment.townId === town.id);
  const featuredMoment = townMoments.find((moment) => moment.hour >= editionHour) || townMoments[0];
  const otherHeadlines = dailyWire.filter((moment) => moment.id !== featuredMoment.id).slice(0, 5);
  const file = STORY_FILES.find((item) => item.id === sectionId);
  const story = useMemo(() => (file ? generateStory(town.id, file.id) : null), [file, town.id]);

  useEffect(() => {
    const updateClock = () => setEditionHour(new Date().getHours());
    updateClock();
    setEditionDay(((new Date().getDate() - 1) % RIDDLES.length) + 1);
    const timer = window.setInterval(updateClock, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const selectTown = (nextTownId) => {
    setTownId(nextTownId);
    setAnswer('');
    setAnswerChecked(false);
  };

  return (
    <section className="tt-newspaper" aria-label="The Chocolate Daily newspaper">
      <div className="tt-newspaper-paper">
        <header className="tt-news-kiosk">
          <div className="tt-news-brand">
            <span className="tt-news-brand-mark" aria-hidden="true">📰</span>
            <div>
              <span className="tt-news-edition-tag">THE CHOCOLATE DAILY · PROVINCIAL BUREAU</span>
              <h2>The Official Gazette of ChocoBrook</h2>
              <p>Neighbourly news, curious clues and good things happening across ToffeeTowns.</p>
            </div>
          </div>
          <div className="tt-news-kiosk-actions">
            <label className="tt-news-town-picker">
              <span>Town edition</span>
              <select value={townId} onChange={(event) => selectTown(event.target.value)} aria-label="Choose a town newspaper edition">
                {TOFFEETOWNS.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </label>
            <Link className="tt-news-action" href="/town-playhouse">Playhouse <span aria-hidden="true">↗</span></Link>
            <Link className="tt-news-action" href="/town-center">Town Center <span aria-hidden="true">↗</span></Link>
          </div>
        </header>

        <div className="tt-news-masthead">
          <div className="tt-news-dateline">
            <span>VOL. 104</span><i>✦</i><span>CONFECTION YEAR 801</span><i>✦</i>
            <span>{town.name.toUpperCase()} EDITION</span><i>✦</i><span>LOCAL HOUR {String(editionHour).padStart(2, '0')}:00</span>
          </div>
          <nav className="tt-news-tabs" aria-label="Newspaper sections">
            {NEWS_SECTIONS.map((section) => (
              <button
                type="button"
                key={section.id}
                className={sectionId === section.id ? 'is-active' : ''}
                aria-pressed={sectionId === section.id}
                onClick={() => { setSectionId(section.id); setAnswer(''); setAnswerChecked(false); }}
              >
                <span aria-hidden="true">{section.icon}</span>{section.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="tt-news-content">
          {sectionId === 'front' && featuredMoment ? (
            <div className="tt-news-front">
              <article className="tt-news-lead">
                <div className="tt-news-lead-image">
                  <img src={featuredMoment.image} alt={featuredMoment.imageAlt} />
                  <span>{town.name} · {featuredMoment.place}</span>
                </div>
                <div className="tt-news-lead-copy">
                  <span className="tt-news-byline">THE {town.name.toUpperCase()} DESK · {String(featuredMoment.hour).padStart(2, '0')}:00 EDITION</span>
                  <h3>{featuredMoment.title}</h3>
                  <p>{featuredMoment.story}</p>
                  <blockquote>{featuredMoment.dialogue}</blockquote>
                  <p className="tt-news-punchline">{featuredMoment.punchline}</p>
                  <Link className="tt-news-read-link" href="/town-center">Read the full Town Moment <span aria-hidden="true">↗</span></Link>
                </div>
              </article>

              <aside className="tt-news-rail" aria-label="News from around the Commonwealth">
                <span className="tt-news-rail-title">AROUND THE COMMONWEALTH</span>
                {otherHeadlines.map((moment) => (
                  <button type="button" className="tt-news-headline" key={moment.id} onClick={() => { selectTown(moment.townId); setEditionHour(moment.hour); setSectionId('front'); }}>
                    <span>{String(moment.hour).padStart(2, '0')}:00 · {moment.townName}</span>
                    <strong>{moment.title}</strong>
                    <small>{moment.place}</small>
                  </button>
                ))}
                <div className="tt-news-riddle">
                  <span className="tt-news-rail-title">TODAY’S LITTLE RIDDLE</span>
                  <p>{riddle.question}</p>
                  <div className="tt-news-riddle-options">
                    {riddle.options.map((option) => (
                      <button
                        type="button"
                        key={option}
                        className={answerChecked && option === riddle.answer ? 'is-correct' : answerChecked && option === answer ? 'is-incorrect' : ''}
                        onClick={() => { setAnswer(option); setAnswerChecked(true); }}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {answerChecked ? <p className="tt-news-answer" role="status">{answer === riddle.answer ? 'That’s right — splendid reporting!' : `Not quite. The answer is ${riddle.answer}. Try again tomorrow!`}</p> : null}
                </div>
              </aside>
            </div>
          ) : story ? (
            <article className="tt-news-story">
              <div className="tt-news-story-heading">
                <div>
                  <span className="tt-news-byline">{story.categoryLabel.toUpperCase()} · {town.name.toUpperCase()} BUREAU</span>
                  <h3>{story.title}</h3>
                  <p>{story.synopsis}</p>
                </div>
                <img src={story.image} alt={`${town.name} illustrated story`} />
              </div>
              <div className="tt-news-scene-grid">
                {story.scenes.slice(0, 3).map((scene) => (
                  <section className="tt-news-scene" key={scene.number}>
                    <span>SCENE {String(scene.number).padStart(2, '0')} · {scene.title}</span>
                    <p>{scene.text}</p>
                    <div className="tt-news-dialogue">
                      {scene.dialogue.map((line) => <p key={`${scene.number}-${line.speaker}`}><b>{line.speaker}:</b> “{line.text}”</p>)}
                    </div>
                  </section>
                ))}
              </div>
              <div className="tt-news-story-footer">
                <span>Preview freely · complete episode ticket: 100 Cocoa Coins · replay after unlock at no extra cost</span>
                <Link className="tt-news-read-link" href="/town-playhouse">Continue in the Town Playhouse <span aria-hidden="true">↗</span></Link>
              </div>
              {sectionId === 'festival-invention' ? (
                <div className="tt-news-riddle tt-news-riddle-wide">
                  <span className="tt-news-rail-title">A QUICK EDITION CHALLENGE</span>
                  <p>{riddle.question}</p>
                  <div className="tt-news-riddle-options">
                    {riddle.options.map((option) => (
                      <button
                        type="button"
                        key={option}
                        className={answerChecked && option === riddle.answer ? 'is-correct' : answerChecked && option === answer ? 'is-incorrect' : ''}
                        onClick={() => { setAnswer(option); setAnswerChecked(true); }}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {answerChecked ? <p className="tt-news-answer" role="status">{answer === riddle.answer ? 'Correct! You have a reporter’s eye.' : `The answer is ${riddle.answer}. Give it another go!`}</p> : null}
                </div>
              ) : null}
            </article>
          ) : sectionId === 'games' ? (
            <article className="tt-news-story">
              <div className="tt-news-story-heading">
                <div>
                  <span className="tt-news-byline">THE CHILDREN’S CORNER · EDITION {editionDay}</span>
                  <h3>A little puzzle for curious reporters.</h3>
                  <p>Take a short break from the headlines and solve today’s Cocoa Country riddle. No coins needed—just a keen eye and a bit of imagination.</p>
                </div>
                <img src={town.image} alt={`${town.name} illustrated town`} />
              </div>
              <div className="tt-news-riddle tt-news-riddle-wide">
                <span className="tt-news-rail-title">TODAY’S LITTLE RIDDLE</span>
                <p>{riddle.question}</p>
                <div className="tt-news-riddle-options">
                  {riddle.options.map((option) => (
                    <button
                      type="button"
                      key={option}
                      className={answerChecked && option === riddle.answer ? 'is-correct' : answerChecked && option === answer ? 'is-incorrect' : ''}
                      onClick={() => { setAnswer(option); setAnswerChecked(true); }}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                {answerChecked ? <p className="tt-news-answer" role="status">{answer === riddle.answer ? 'Correct! You have a reporter’s eye.' : `The answer is ${riddle.answer}. Give it another go!`}</p> : null}
              </div>
            </article>
          ) : null}
        </div>
      </div>
    </section>
  );
}
