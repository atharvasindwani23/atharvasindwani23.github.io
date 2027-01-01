import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { matchesSymbol, symbols } from './symbols';
import { playButtonClick, playDamage, playStrike } from '../utils/audio';
import './battle.css';

const opponents = [
  { name: 'Charmander', sprite: 'charmander.webp', moves: ['line', 'valley'], seconds: 6 },
  { name: 'Pidgeot', sprite: 'pidgeot.gif', moves: ['bolt', 'vertical', 'peak'], seconds: 5 },
  { name: 'Dragonite', sprite: 'dragonite.gif', moves: ['valley', 'bolt', 'peak', 'bolt'], seconds: 4 },
];
const health = 4;
const arrows = { right: '→', down: '↓', up: '↑' };

function Health({ name, remaining, total }) {
  return (
    <div className="fighter">
      <span>{name}</span>
      <div role="meter" aria-label={name + ' HP'} aria-valuemin={0} aria-valuenow={remaining} aria-valuemax={total}>
        {Array.from({ length: total }, (_, i) => <i key={i} className={i < remaining ? 'filled' : ''}/>)}
      </div>
    </div>
  );
}

function Battlefield({ round, hp, move, impact }) {
  const rival = opponents[round];
  const left = hp - Number(impact === 'hurt');
  const right = rival.moves.length - move - Number(impact === 'strike');
  return (
    <div className={'battle-scene ' + impact}>
      <div className="battle-hud">
        <Health name="Pikachu" remaining={left} total={health}/>
        <span>Round {round + 1}/{opponents.length}</span>
        <Health name={rival.name} remaining={right} total={rival.moves.length}/>
      </div>
      <div className="combatant hero"><img src="/assets/sprites/pikachu.gif" alt=""/></div>
      <div className="combatant rival"><img key={rival.name} src={'/assets/sprites/' + rival.sprite} alt=""/></div>
      {impact && <svg className="arc" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M6 60 74 37 58 63 167 29 145 56 294 39" stroke="currentColor" strokeWidth="10"/>
        <path d="M6 60 74 37 58 63 167 29 145 56 294 39" stroke="white" strokeWidth="4"/>
        <path d="M98 51 133 76 173 68 196 89 M204 48 224 20 270 9" stroke="currentColor" strokeWidth="4"/>
      </svg>}
    </div>
  );
}

function StrokePad({ symbol, locked, onStroke }) {
  const active = useRef(null);
  const ink = useRef(null);

  function record(event) {
    const path = active.current;
    if (path?.id !== event.pointerId) return;
    const point = [event.clientX - path.left, event.clientY - path.top];
    const last = path.points.at(-1);
    if (last && Math.hypot(point[0] - last[0], point[1] - last[1]) < 2) return;
    path.points.push(point);
    ink.current.setAttribute('points', path.points.join(' '));
  }

  function start(event) {
    if (locked || !event.isPrimary || event.button !== 0) return;
    const { left, top } = event.currentTarget.getBoundingClientRect();
    event.currentTarget.setPointerCapture(event.pointerId);
    active.current = { id: event.pointerId, left, top, points: [] };
    record(event);
  }

  function clear() {
    active.current = null;
    ink.current.removeAttribute('points');
  }

  function end(event) {
    if (active.current?.id !== event.pointerId) return;
    record(event);
    const points = active.current.points;
    clear();
    if (!locked) onStroke(matchesSymbol(points, symbol));
  }

  const points = symbol.points.join(' ');
  return (
    <div className="stroke-pad" role="img" aria-label={'Draw ' + symbol.name + ' in one stroke'}
      onPointerDown={start} onPointerMove={record} onPointerUp={end}
      onPointerCancel={clear} onLostPointerCapture={clear} onContextMenu={event => event.preventDefault()}>
      <svg className="guide" viewBox="0 0 100 100" aria-hidden="true">
        <polyline points={points} strokeWidth="9" opacity=".22"/>
        <polyline points={points} strokeWidth="3" strokeDasharray="4 6"/>
        <polyline className="guide-pulse" points={points} pathLength="100" strokeWidth="5" strokeDasharray="100"/>
        <circle cx={symbol.points[0][0]} cy={symbol.points[0][1]} r="4.5" fill="currentColor"/>
      </svg>
      <svg className="ink" aria-hidden="true"><polyline ref={ink} strokeWidth="6"/></svg>
    </div>
  );
}

// Remount for each turn so no stroke, key sequence or elapsed time carries over.
function Turn({ pad, symbol, seconds, impact, attack, back }) {
  const [paused, setPaused] = useState(false);
  const [miss, setMiss] = useState(false);
  const [keyIndex, setKeyIndex] = useState(0);
  const elapsed = useRef(0);
  const meter = useRef(null);
  const locked = Boolean(impact);

  useEffect(() => {
    if (!seconds || locked || paused) return;
    let frame;
    let last = performance.now();
    function tick(now) {
      if (!document.hidden && !document.querySelector('dialog[open]')) {
        elapsed.current += Math.min(100, now - last);
      }
      last = now;
      const remaining = 1 - elapsed.current / (seconds * 1000);
      if (remaining <= 0) {
        attack('hurt');
        return;
      }
      meter.current.style.transform = 'scaleX(' + remaining + ')';
      meter.current.classList.toggle('urgent', remaining < .3);
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seconds, locked, paused, attack]);

  function pause() {
    if (locked) return;
    playButtonClick();
    setPaused(value => !value);
  }

  function check(matched) {
    if (matched) attack('strike');
    else {
      setKeyIndex(0);
      setMiss(true);
      playButtonClick();
    }
  }

  useImperativeHandle(pad, () => direction => {
    if (direction === 'left') return back();
    if (direction === 'action') return pause();
    if (locked || paused) return;
    if (direction !== symbol.keys[keyIndex]) return check(false);
    if (keyIndex + 1 === symbol.keys.length) return check(true);
    playButtonClick();
    setMiss(false);
    setKeyIndex(keyIndex + 1);
  });

  const status = impact === 'strike' ? 'Direct hit!' : impact === 'hurt' ? 'Time’s up!' :
    miss ? 'Try again' : 'Draw';
  return (
    <div className="battle-turn" style={{ '--spark': symbol.color }}>
      <div className="battle-time"><i ref={meter}/></div>
      <div className="move-prompt">
        <span role="status">{status} {!locked && <b>{symbol.name}</b>}</span>
        <span className="key-sequence">or
          {symbol.keys.map((key, i) => <kbd key={i} aria-label={key} className={i < keyIndex ? 'done' : ''}>{arrows[key]}</kbd>)}
        </span>
      </div>
      {!paused && <StrokePad symbol={symbol} locked={locked} onStroke={check}/>}
      <div className="battle-tip">
        <span>{seconds ? 'Draw before time runs out!' : 'Trace in one stroke to start.'}</span>
        <button aria-label="Pause battle" disabled={paused || locked} onClick={pause}>Ⅱ</button>
      </div>
      {paused && <div className="battle-pause">
        <strong>Paused</strong>
        <button onClick={pause}>Resume</button><button onClick={back}>Arena</button>
      </div>}
    </div>
  );
}

export default function BoltBattle({ pad, finish, back }) {
  const [round, setRound] = useState(0);
  const [move, setMove] = useState(0);
  const [hp, setHp] = useState(health);
  const [impact, setImpact] = useState('');
  const rival = opponents[round];

  useEffect(() => {
    if (!impact) return;
    const hit = impact === 'strike';
    const cleared = hit && move + 1 === rival.moves.length;
    if (hit) playStrike();
    else playDamage();
    const id = setTimeout(() => {
      if (hit) {
        if (cleared && round + 1 === opponents.length) {
          finish(true, 'All three rivals defeated!');
          return;
        }
        if (cleared) setRound(round + 1);
        setMove(cleared ? 0 : move + 1);
      } else {
        if (hp === 1) {
          finish(false, rival.name + ' won round ' + (round + 1) + '.');
          return;
        }
        setHp(hp - 1);
      }
      setImpact('');
    }, cleared ? 850 : 500);
    return () => clearTimeout(id);
  }, [impact, round, move, hp, rival, finish]);

  return (
    <div className="bolt-battle">
      <Battlefield round={round} hp={hp} move={move} impact={impact}/>
      <Turn key={[round, move, hp].join('-')} pad={pad} back={back}
        seconds={round === 0 && move === 0 ? 0 : rival.seconds}
        symbol={symbols[rival.moves[move]]} impact={impact} attack={setImpact}/>
    </div>
  );
}
