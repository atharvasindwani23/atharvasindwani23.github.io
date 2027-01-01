import { useRef, useState } from 'react';
import { photoStories } from '../data/photoStories';
import { playButtonClick, playEnterSound } from '../utils/audio';
import { Icon } from './Icons';
import './photoBadge.css';

const album = Object.keys(photoStories);
const number = value => String(value).padStart(2, '0');

function Photo({ story }) {
  return <img src={'/assets/photos/' + story.file} alt={story.alt}/>;
}

function CaptionLink({ link }) {
  if (!link) return null;
  return link.href ? (
    <a className="caption-link" href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>
  ) : (
    <span className="caption-link" role="link" aria-disabled="true">{link.label} <small>(soon)</small></span>
  );
}

function PhotoCaption({ story }) {
  return (
    <div className="story-caption">
      <h2>{story.title}</h2>
      {story.lines.map((line, i) => <p key={i}>{line}</p>)}
      <CaptionLink link={story.link}/>
    </div>
  );
}

export default function PhotoBadge({ photo, showCaption }) {
  const viewer = useRef(null);
  const page = useRef(null);
  const start = album.indexOf(photo);
  const [index, setIndex] = useState(null);
  const story = index === null ? null : photoStories[album[index]];

  function openStory() {
    setIndex(start);
    viewer.current.showModal();
    playEnterSound();
  }

  function step(delta) {
    page.current.scrollTop = 0;
    setIndex(current => (current + delta + album.length) % album.length);
    playButtonClick();
  }

  function handleKey(event) {
    event.stopPropagation();
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  }

  return (
    <>
      <button className="portrait" aria-label={'Enlarge photo of ' + photoStories[photo].alt}
        aria-haspopup="dialog" onClick={openStory}>
        <Photo story={photoStories[photo]}/>
      </button>
      {showCaption && <PhotoCaption story={photoStories[photo]}/>}

      <dialog className="photo-viewer" ref={viewer} aria-label="Photo gallery"
        onClose={() => setIndex(null)} onKeyDown={handleKey}
        onClick={event => { if (event.target === event.currentTarget) viewer.current.close(); }}>
        <header>
          <span>{number((index ?? start) + 1)} / {number(album.length)}</span>
          <button aria-label="Close photo" onClick={() => viewer.current.close()}>×</button>
        </header>
        <article className="story-page" ref={page} tabIndex={0} aria-live="polite" aria-atomic="true">
          {story && (
            <>
              <Photo story={story}/>
              <PhotoCaption story={story}/>
            </>
          )}
        </article>
        <footer>
          <button aria-label="Previous photo" onClick={() => step(-1)}><Icon name="next"/> Previous</button>
          <button aria-label="Next photo" onClick={() => step(1)}>Next <Icon name="next"/></button>
        </footer>
      </dialog>
    </>
  );
}
