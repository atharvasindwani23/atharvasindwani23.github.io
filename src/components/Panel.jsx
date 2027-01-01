import { commands, contacts } from '../data/commands';
import projects from '../data/projects';
import experience, { currentQuest, currentRole } from '../data/experience';
import skills from '../data/skills';
import { ProjectIcon } from './Icons';

function EntryDetail({ project, job }) {
  const entry = job || project;
  return (
    <article>
      <div className="detail-title">
        {project && <ProjectIcon id={project.id}/>}
        <h3>{entry.name || entry.company}</h3>
      </div>
      <div className="entry-links">
        <span>{job ? job.role : project.type.join(' / ')}</span>
        {entry.github && <a href={entry.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
        {entry.live && <a href={entry.live} target="_blank" rel="noreferrer">Live demo ↗</a>}
      </div>
      {job && <p>{[job.period, job.location].filter(Boolean).join(' · ')}</p>}
      {entry.description && <p>{entry.description}</p>}
      {project ? <>
        <h4>My role</h4><p>{project.contribution}</p>
        <h4>Impact</h4><p>{project.impact}</p>
        <h4>Problem</h4><p>{project.problem}</p>
      </> : job.bullets && <ul>{job.bullets.map(b => <li key={b}>{b}</li>)}</ul>}
      {entry.tech && <><h4>Tech</h4><p>{entry.tech.join(' · ')}</p></>}
    </article>
  );
}

function Contents({ view, onCommand, caught }) {
  const { name, index } = view;
  const link = (command, title) => <button key={command} onClick={() => onCommand(command)}>{title}</button>;
  switch (name) {
    case 'project': return <EntryDetail project={projects[index]}/>;
    case 'exp': return <>
      <EntryDetail job={experience[index]}/>
      {experience[index] === currentRole && <div className="actions">
        {link('-contact', 'Get in touch')}{link('-projects', 'View projects')}
      </div>}
    </>;
    case 'about': return <>
      <h3>Hey, I’m Atharva!</h3>
      <p>I’m an {currentRole.role} at {currentRole.company} and a CS + Advertising student at UIUC. I build AI systems, backend infrastructure, and products people use.</p>
      <h4>Core type</h4><p>AI / Systems / Product</p>
      <h4>Current quest</h4><p>{currentQuest}</p>
      <div className="actions">
        {link('-resume', 'Résumé')}{link('-contact', 'Contact')}
        <a href="https://atharvasindwani23.github.io/blogs/" target="_blank" rel="noreferrer">Blogs ↗</a>
      </div>
    </>;
    case 'skills': return skills.map(skill =>
      <div className="skill" key={skill.name}>
        <span>{skill.name}</span><span>{skill.level}</span>
        <div><i style={{ width: skill.level + '%', background: skill.color }}/></div>
      </div>
    );
    case 'resume': return <>
      <h3>Atharva Sindwani</h3><p>BS in CS + Advertising, UIUC · James Scholar · Dean’s List 4x</p>
      <h4>Experience</h4>
      {experience.map((e, i) => link('-exp ' + i, e.company + ' · ' + e.role))}
      <h4>Projects</h4>
      {projects.map(p => link('-project ' + p.id, p.name + ' · ' + p.oneLiner))}
      <h4>Languages</h4><p>C++, Python, JavaScript, Rust, Go, Swift, Bash</p>
      <h4>Frameworks and tools</h4><p>React, TensorFlow, AWS, PyTorch, Node.js</p>
    </>;
    case 'contact': return <>
      <h3>Get in touch</h3><p>Urbana, Illinois</p>
      {contacts.map(c => <a key={c.name} href={c.url} target="_blank" rel="noreferrer">{c.name === 'email' ? c.url.slice(7) : c.label} ↗</a>)}
      <a href="tel:+12174804938">(217) 480-4938</a>
    </>;
    case 'caught': return <>
      <h3>{caught.length ? 'Caught · ' + caught.length : 'No Pokémon caught yet'}</h3>
      {caught.map((p, i) => <p key={i}>{i + 1}. {p.name} · {p.rarity}</p>)}
      {link('-arena', 'Play to catch a Pokémon')}
    </>;
    case 'help': return <>
      <div className="help">
        {Object.entries(commands).map(([cmd, label]) =>
          link('-' + cmd, <><strong>-{cmd}</strong> {label}</>)
        )}
      </div>
      <p>Use ↑ ↓ to choose an entry, → to open and ← to go back.</p>
    </>;
    case 'error': return <p role="alert">{view.message}</p>;
    default: return null;
  }
}

export default function Panel(props) {
  return <div className="panel"><Contents {...props}/></div>;
}
