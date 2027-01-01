import { useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import projects from '../data/projects';
import { catchPool } from '../data/pokemon';
import { playButtonClick, playEnterSound, playVictory, playDefeat } from '../utils/audio';
import { ProjectIcon, Icon } from '../components/Icons';
import BoltBattle from './BoltBattle';
import './arena.css';

const games = [
  ['battle', 'Bolt Battle', 'Draw symbols to attack with Pikachu.'],
  ['pairs', 'Pixel Pairs', 'Find four matching pairs.'],
];

function Menu({ run, pad }) {
  const [selected, setSelected] = useState(0);
  function choose(i) {
    if (i !== selected) playButtonClick();
    setSelected(i);
  }
  useImperativeHandle(pad, () => direction => {
    if (direction === 'right' || direction === 'action') run('-' + games[selected][0]);
    else if (direction === 'left') run('-projects');
    else choose((selected + (direction === 'up' ? -1 : 1) + games.length) % games.length);
  });
  return (
    <div className="game-list">
      {games.map(([id, title, description], i) =>
        <button className="game-card" key={id} aria-current={i === selected}
          onPointerEnter={e => { if (e.pointerType === 'mouse') choose(i); }}
          onFocus={() => choose(i)} onClick={() => run('-' + id)}>
          <span className={'game-cover ' + id} aria-hidden="true">
            {id === 'battle' ? <img src="/assets/sprites/pikachu.gif" alt=""/> :
              <><ProjectIcon id="matrix"/><ProjectIcon id="matrix"/></>}
          </span>
          <span><strong>{title}</strong>{description}</span>
          <Icon name="next"/>
        </button>
      )}
    </div>
  );
}

function deal() {
  const deck = projects.slice(0, 4).map(p => p.id);
  deck.push(...deck);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function Pairs({ pad, finish }) {
  const [deck] = useState(deal);
  const [open, setOpen] = useState([]);
  const [matched, setMatched] = useState([]);
  const [cursor, setCursor] = useState(0);
  const [turns, setTurns] = useState(0);

  function flip(i) {
    if (open.length > 1 || open.includes(i) || matched.includes(i)) return;
    setCursor(i);
    playButtonClick();
    if (!open.length) return setOpen([i]);
    setTurns(t => t + 1);
    if (deck[i] === deck[open[0]]) {
      playEnterSound();
      setMatched([...matched, open[0], i]);
      setOpen([]);
    } else setOpen([...open, i]);
  }
  useEffect(() => {
    if (open.length < 2) return;
    const id = setTimeout(() => setOpen([]), 820);
    return () => clearTimeout(id);
  }, [open]);
  useEffect(() => {
    if (matched.length !== deck.length) return;
    const id = setTimeout(() => finish(true, 'Four pairs in ' + turns + ' turns!'), 520);
    return () => clearTimeout(id);
  }, [deck, finish, matched, turns]);

  useImperativeHandle(pad, () => direction => {
    if (direction === 'action') return flip(cursor);
    playButtonClick();
    const delta = { left: -1, right: 1, up: -4, down: 4 }[direction];
    setCursor(i => (i + delta + deck.length) % deck.length);
  });
  return (
    <div className="pair-game">
      <div className="pair-score"><span>{matched.length / 2} / 4 pairs</span><span>Turns {turns}</span></div>
      <div className="deck">
        {deck.map((id, i) => {
          const visible = open.includes(i) || matched.includes(i);
          return <button key={i} aria-label={'Card ' + (i + 1) + (visible ? ' ' + id : '')}
            aria-current={cursor === i} className={matched.includes(i) ? 'matched' : visible ? 'flipped' : ''}
            onClick={() => flip(i)} onFocus={() => setCursor(i)}>
            {visible ? <ProjectIcon id={id}/> : '?'}
          </button>;
        })}
      </div>
    </div>
  );
}

export default function Arena({ mode, run, pad, collect }) {
  const [result, setResult] = useState(null);
  const playPad = useRef(null);
  const playAgain = () => { playEnterSound(); setResult(null); };
  const back = () => run('-arena');
  useImperativeHandle(pad, () => direction => {
    if (!result) playPad.current?.(direction);
    else if (direction === 'left') back();
    else playAgain();
  });

  // A single reward per completed round, using the existing collection.
  const finishRound = useCallback((won, score) => {
    let prize;
    if (won) {
      playVictory();
      prize = catchPool[Math.floor(Math.random() * catchPool.length)];
      collect(prize);
    } else playDefeat();
    setResult({ score, prize });
  }, [collect]);

  if (result) return (
    <div className="game-result">
      <Icon name="star"/>
      <h3>{result.prize ? 'You win!' : 'Ouch!'}</h3>
      <p>{result.score}</p>
      {result.prize && <p role="status">Caught {result.prize.name}!</p>}
      <div className="actions">
        <button onClick={playAgain}>Replay</button>
        <button onClick={() => run(result.prize ? '-caught' : '-arena')}>
          {result.prize ? 'Collection' : 'Arena'}
        </button>
      </div>
    </div>
  );
  if (mode === 'battle') return <BoltBattle pad={playPad} finish={finishRound} back={back}/>;
  if (mode === 'pairs') return <Pairs pad={playPad} finish={finishRound}/>;
  return <Menu pad={playPad} run={run}/>;
}
