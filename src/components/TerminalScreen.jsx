import Arena from '../games/Arena';
import { useLayoutEffect, useState } from 'react';
import { commands } from '../data/commands';
import projects from '../data/projects';
import experience from '../data/experience';
import { Icon, ProjectIcon } from './Icons';
import Panel from './Panel';
import { playTypeSound } from '../utils/audio';

const titles = {
  projects: 'Projects', project: 'Project info', experience: 'Experience', exp: 'Role info',
  about: 'About me', resume: 'Résumé', skills: 'Skills', arena: 'Game arena', battle: 'Bolt Battle', pairs: 'Pixel Pairs', caught: 'Collection',
  help: 'Commands', clear: 'Terminal', contact: 'Contact', error: 'Terminal',
};

function Entries({ entries, isWork, selection, select, onCommand }) {
  return (
    <div className={isWork ? 'entries work' : 'entries'}>
      {entries.map((entry, i) => (
        <button key={entry.id ?? entry.company}
          className="entry" aria-current={selection === i}
          onPointerMove={e => { if (e.pointerType === 'mouse') select(i); }}
          onFocus={() => select(i)}
          onClick={() => onCommand(isWork ? '-exp ' + i : '-project ' + entry.id)}>
          <span className="number">{isWork ? entry.period.match(/\d{4}/)?.[0] ?? 'Now' : '#' + entry.number}</span>
          {!isWork && <ProjectIcon id={entry.id}/>}
          <span className="summary">
            <b>{entry.shortName ?
              <><span className="full-name">{entry.name}</span><span className="short-name">{entry.shortName}</span></> :
              entry.company || entry.name}</b>
            <span>{entry.role || entry.oneLiner}</span>
          </span>
          <Icon name="next"/>
        </button>
      ))}
    </div>
  );
}

export default function TerminalScreen({ view, onCommand, selection, select, open, screen, prompt, caught, pad, collect }) {
  const [input, setInput] = useState('');
  const { name } = view;
  const entries = name === 'projects' ? projects : name === 'experience' ? experience : null;
  const arcade = ['arena', 'battle', 'pairs'].includes(name);
  const back = name === 'exp' ? '-experience' : ['battle', 'pairs'].includes(name) ? '-arena' : '-projects';

  useLayoutEffect(() => {
    screen.current.scrollTo(0, 0);
  }, [view, screen]);

  useLayoutEffect(() => {
    const panel = screen.current;
    const row = panel.querySelector('.entry[aria-current=true]');
    if (!row) return;
    const bottom = row.offsetTop + row.offsetHeight;
    if (row.offsetTop < panel.scrollTop) panel.scrollTo(0, row.offsetTop);
    else if (bottom > panel.scrollTop + panel.clientHeight) panel.scrollTo(0, bottom - panel.clientHeight);
  }, [selection, name, screen]);

  function submit(event) {
    event.preventDefault();
    const cmd = input.trim();
    if (cmd) {
      onCommand(cmd);
      setInput('');
    } else if (entries) open();
    else onCommand('-help');
  }

  return (
    <section className="terminal display" aria-label="Portfolio terminal">
      <header className="terminal-head">
        {entries || name === 'about' ? <span aria-hidden="true" className="prompt-icon">&gt;_</span> :
          <button className="back" onClick={() => onCommand(back)} aria-label="Back"><Icon name="back"/></button>}
        <h2 aria-live="polite">{titles[name]}</h2>
        {name === 'project' && <span className="total">#{projects[view.index].number}</span>}
        {entries && <span className="total">{String(entries.length).padStart(2, '0')} entries</span>}
      </header>
      <div key={name} className="viewport" ref={screen} tabIndex={entries ? -1 : 0}>
        {arcade ? <Arena mode={name} run={onCommand} pad={pad} collect={collect}/> : entries ?
          <Entries entries={entries} isWork={name === 'experience'} selection={selection}
            select={select} onCommand={onCommand} /> :
          <Panel view={view} onCommand={onCommand} caught={caught} />}
      </div>
      {arcade && name !== 'battle' && <div className="game-hint">
        {name === 'arena' ? 'Win either game to catch a Pokémon.' :
          'Tap cards or use the D-pad and Flip.'}
      </div>}
      <form className="command" hidden={arcade} onSubmit={submit}>
        <span aria-hidden="true">&gt;</span>
        <input ref={prompt} aria-label="Enter command" value={input}
          onChange={e => { setInput(e.target.value); playTypeSound(); }}
          autoCorrect="off" autoComplete="off" autoCapitalize="off" spellCheck="false"
          enterKeyHint="go"
          placeholder="Enter command…" />
        {input ?
          <button type="submit" aria-label="Submit"><Icon name="enter"/></button> :
          <button type="button" title={commands.help} onClick={() => onCommand('-help')}>-help</button>}
      </form>
    </section>
  );
}
