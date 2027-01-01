import CaughtCollection from './CaughtCollection';
import { Icon } from './Icons';

const sections = ['About', 'Projects', 'Experience', 'Skills'];

export default function Controls({ section, onCommand, onDirection, caught, onPlay }) {
  const action = { battle: 'Menu', pairs: 'Flip', arena: 'Play' }[section] || 'Arena';
  return (
    <footer className="controls">
      <div className="d-pad" role="group" aria-label="Navigation">
        {['up', 'left', 'right', 'down'].map(direction =>
          <button key={direction} className={direction} aria-label={direction}
            title={{ up: 'Previous', down: 'Next', left: 'Back', right: 'Open' }[direction]}
            onClick={() => onDirection(direction)} />
        )}
        <i/>
      </div>
      <nav className="keys" aria-label="Portfolio">
        {sections.map(label => {
          const id = label.toLowerCase();
          return (
            <button key={id} aria-pressed={section === id} onClick={() => onCommand('-' + id)}>
              <Icon name={id}/>{label}
            </button>
          );
        })}
      </nav>
      <div className="ball-controls">
        <CaughtCollection caught={caught} onShowCaught={() => onCommand('-caught')} />
        <button className="play-ball" title={section === 'battle' ? 'Pause or resume battle' : action} onClick={onPlay}>
          <span className="ball"/>{action}
        </button>
      </div>
    </footer>
  );
}
