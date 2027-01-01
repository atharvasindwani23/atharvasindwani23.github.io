import { contacts } from '../data/commands';
import { currentRole, currentQuest } from '../data/experience';
import { Icon } from './Icons';
import PhotoBadge from './PhotoBadge';

export default function TrainerCard({ photo, about }) {
  return (
    <aside className="trainer display" aria-label={about ? 'Trainer card' : 'Photo and contact links'}>
      <PhotoBadge photo={photo} showCaption={!about}/>
      {about && <>
        <div className="identity">
          <h1>Atharva <span>Sindwani</span></h1>
          <p>CS + Advertising @ UIUC</p>
        </div>
        <div className="trainer-stats">
          <div><Icon name="bag"/><p><span>Role</span>{currentRole.role} @ {currentRole.company}</p></div>
          <div><Icon name="star"/><p><span>Current quest</span>{currentQuest}</p></div>
        </div>
      </>}
      <nav className="socials" aria-label="Contact Atharva">
        {contacts.map(({ name, url, label }) => (
          <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={label} title={label}>
            <Icon name={name}/>
          </a>
        ))}
      </nav>
    </aside>
  );
}
