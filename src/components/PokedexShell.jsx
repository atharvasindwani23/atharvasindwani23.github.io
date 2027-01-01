import { useCallback, useState, useRef, useEffect } from 'react';
import TrainerCard from './TrainerCard';
import TerminalScreen from './TerminalScreen';
import Controls from './Controls';
import { Icon } from './Icons';
import projects from '../data/projects';
import experience from '../data/experience';
import { executeCommand } from '../data/commands';
import { setEffects, playEnterSound, playButtonClick } from '../utils/audio';

const lists = { projects, experience };

const sectionPhotos = {
  about: 'cat',
  projects: 'sam-altman',
  experience: 'golden-gate',
  skills: 'whiteboard',
  arena: 'fortnite', battle: 'fortnite', pairs: 'fortnite',
};

const screenPhotos = {
  resume: 'bridge', contact: 'smile', caught: 'cat', help: 'bridge',
  clear: 'quad', error: 'smile',
};

// The main sections always have the same photo, regardless of the previous screen.
function withPhoto(next, previous) {
  const { name, index } = next;
  if (sectionPhotos[name]) return { ...next, photo: sectionPhotos[name] };
  if (previous?.name === name && previous.index === index) {
    return { ...next, photo: previous.photo };
  }
  let photo = screenPhotos[name];
  if (name === 'project') photo = ['bridge', 'smile', 'cat'][index % 3];
  if (name === 'exp') photo = ['quad', 'cat', 'smile'][index % 3];
  if (photo === previous?.photo) {
    photo = { quad: 'smile', smile: 'cat', cat: 'bridge', bridge: 'quad' }[photo];
  }
  return { ...next, photo };
}

function loadCollection() {
  try {
    const caught = JSON.parse(localStorage.getItem('caughtPokemon'));
    return Array.isArray(caught) ? caught : [];
  } catch {
    return [];
  }
}

export default function PokedexShell() {
  const [sound, setSound] = useState(false);
  const [caught, setCaught] = useState(loadCollection);
  const [view, setView] = useState(() => withPhoto({ name: 'about' }));
  const [selection, setSelection] = useState(0);
  const screen = useRef(null);
  const pad = useRef(null);
  const prompt = useRef(null);
  const list = lists[view.name];
  const section = { project: 'projects', exp: 'experience' }[view.name] || view.name;

  const music = useRef(null);

  function syncSound() {
    const enabled = !music.current.paused;
    setSound(enabled);
    setEffects(enabled);
  }

  function toggleSound() {
    const audio = music.current;
    if (audio.paused) {
      audio.volume = .3;
      audio.play().catch(() => {
        if (audio === music.current && audio.paused) syncSound();
      });
    } else audio.pause();
    syncSound();
  }

  useEffect(() => () => setEffects(false), []);

  function select(index) {
    if (selection !== index) playButtonClick();
    setSelection(index);
  }

  const collect = useCallback(pokemon => {
    const updated = [...caught, pokemon];
    setCaught(updated);
    try {
      localStorage.setItem('caughtPokemon', JSON.stringify(updated));
    } catch { /* Keep the collection in memory when storage is unavailable. */ }
  }, [caught]);

  function run(cmd) {
    const next = executeCommand(cmd);
    if (next.name === 'sound') return toggleSound();
    playEnterSound();
    if (lists[next.name] && next.name !== section) setSelection(0);
    if (next.index != null) setSelection(next.index);
    setView(withPhoto(next, view));
  }

  function navigate(direction) {
    if (pad.current) return pad.current(direction);
    if (direction === 'left') {
      return run(view.name === 'exp' ? '-experience' : '-projects');
    }
    if (direction === 'right') {
      if (list) run(view.name === 'projects' ? '-project ' + projects[selection].id : '-exp ' + selection);
      else prompt.current?.focus();
      return;
    }
    playButtonClick();
    const delta = direction === 'up' ? -1 : 1;
    if (!list) {
      screen.current.scrollBy({ top: delta * 120 });
      return;
    }
    setSelection(current => (current + delta + list.length) % list.length);
  }

  useEffect(() => {
    function onKey(event) {
      const { key, target } = event;
      if (event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
      if (target === prompt.current && target.value) {
        if (key !== 'Escape') return;
        prompt.current.blur();
      }
      if (key === 'Escape') {
        if (pad.current) run(view.name === 'arena' ? '-projects' : '-arena');
        else navigate('left');
      } else if (pad.current && (key === ' ' || key === 'Enter') &&
          (target === document.body || target === screen.current || target.closest('.deck, .d-pad'))) {
        event.preventDefault();
        if (!event.repeat) navigate('action');
      }
      else if (key.startsWith('Arrow')) {
        event.preventDefault();
        if ((list || pad.current) && target !== prompt.current) target.blur();
        navigate(key.slice(5).toLowerCase());
      } else if (target === document.body && key === 'Enter') {
        event.preventDefault();
        navigate('right');
      } else if (!pad.current && target !== prompt.current && /^[a-zA-Z0-9-]$/.test(key)) {
        prompt.current.focus({ preventScroll: true });
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <main className="stage">
      <audio ref={music} loop preload="none" src="/bgm.mp3" onPlay={syncSound} onPause={syncSound} />
      <div className="dex">
        <header className="housing">
          <div className="logo" aria-label="Pokédex">POK<span>E</span>DEX</div>
          <button className="sound" aria-label="Sound" aria-pressed={sound}
            title={sound ? 'Mute all sound' : 'Enable music and sound effects'} onClick={toggleSound}>
            <Icon name={sound ? 'sound' : 'mute'}/>
          </button>
          <div className="speaker" aria-hidden="true"><i/><i/><i/><i/><i/></div>
        </header>
        <div className="bezel">
          <TrainerCard photo={view.photo} about={view.name === 'about'}/>
          <TerminalScreen
            view={view} onCommand={run} selection={selection}
            select={select} open={() => navigate('right')}
            screen={screen} prompt={prompt} caught={caught} pad={pad} collect={collect} />
        </div>
        <Controls onPlay={() => pad.current ? navigate('action') : run('-arena')} section={section} onCommand={run} onDirection={navigate} caught={caught} />
      </div>
    </main>
  );
}
