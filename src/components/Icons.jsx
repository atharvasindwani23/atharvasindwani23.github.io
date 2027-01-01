const symbols = {
  projects: 'M1 3h6v1h2v1h6v2H3v5h10V8h2v6H1z M3 5h4V4H3z',
  about: 'M6 1h4v1h1v5h-1v1H6V7H5V2h1zM4 9h8v1h2v5H2v-5h2z',
  experience: 'M5 2h6v3h4v9H1V5h4zM7 5h2V4H7zM2 8v1h5v1h2V9h5V8z',
  skills: 'M1 9h3v5H1zM6 6h3v8H6zM11 2h3v12h-3z',
  mute: 'M1 6h3V5h1V4h1V3h2v10H6v-1H5v-1H4v-1H1zM10 6h1V5h1v1h1v1h1V6h1V5h1v2h-1v2h1v2h-1v-1h-1V9h-1v1h-1v1h-1v-1h-1V9h1V7h-1z',
  sound: 'M1 6h3V5h1V4h1V3h2v10H6v-1H5v-1H4v-1H1zM10 5h1v1h1v4h-1v1h-1zM12 3h2v2h1v6h-1v2h-2v-2h1V5h-1z',
  enter: 'M13 3h2v8H5v1h1v1h1v1H4v-1H3v-1H2v-1H1V9h1V8h1V7h1V6h3v1H6v1H5v1h8z',
  next: 'M5 2h2v1h1v1h1v1h1v1h1v1h1v2h-1v1h-1v1H9v1H8v1H7v1H5v-3h1v-1h1V9h1V7H7V6H6V5H5z',
  back: 'M7 2h2v2H8v1H7v1H6v1h9v2H6v1h1v1h1v1h1v2H7v-1H6v-1H5v-1H4v-1H3V9H2V7h1V6h1V5h1V4h1V3h1z',
  email: 'M1 2h14v12H1zM2 4v1l6 5 6-5V4L8 8z',
  linkedin: 'M1 1h14v14H1zM3 3v2h2V3zM3 6v7h2V6zM7 6v7h2V9h1V8h1v5h2V8h-1V7h-1V6H9v1H8V6z',
  x: 'M1 1h4.4l3.6 5L13.2 1H15L9.8 7.1 15.5 15H11L7.1 9.5 2.4 15H.6l5.7-6.6zM3.5 2.3l8.2 11.4H13L4.8 2.3z',
  github: 'M8 0a8 8 0 00-2.53 15.59c.4.07.55-.17.55-.38v-1.48c-2.23.48-2.69-.94-2.69-.94-.37-.93-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.05 1.22.83 1.22.83.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.66 7.66 0 014 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.18c0 .21.15.46.55.38A8 8 0 008 0z',
};

export function Icon({ name }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor" fillRule="evenodd">
      {name === 'star' ? <>
        <path fill="#ed932c" d="M7 1h2v2h1v2h5v3h-2v2h-1v2h1v3h-3v-1H9v-1H7v1H6v1H3v-3h1v-2H3V8H1V5h5V3h1z"/>
        <path fill="#ffdd53" d="M7 1h2v2h1v2h5v2h-2v1h-1v1h-1v2h1v2h-2v-1H9v-1H7v1H6v1H4v-2h1V9H4V8H3V7H1V5h5V3h1z"/>
        <path fill="#fff7a8" d="M7 3h1v2H7zM3 6h4v1H3z"/>
      </> : name === 'bag' ? <>
        <path fill="#ffc460" d="M5 2h6v3h3v1h1v7h-1v1H2v-1H1V6h1V5h3zM7 5h2V3H7z"/>
        <path fill="#d77832" d="M1 9h14v4H1z"/>
        <path fill="#ffe39b" d="M1 8h14v1H1zm6 1h2v2H7z"/>
      </> : <path d={symbols[name]} />}
    </svg>
  );
}

// Each icon is drawn on the same 20-pixel grid as the project cursor.
const art = {
  abode: <>
    <path fill="#fdcfa0" d="M3 9h14v9H3z"/>
    <path fill="#fff4d0" d="M4 10h10v7H4zM6 8h8v2H6zM8 6h4v2H8z"/>
    <path fill="#ab5049" d="M14 3h2v5h-2zM1 9h2V7h2V5h2V3h2V2h2v1h2v2h2v2h2v2h2v2h-4V9h-2V7h-2V6H9v1H7v2H5v2H1z"/>
    <path fill="#ff6954" d="M1 8h2V6h2V5h2V3h2V2h2v1h2v2h2v1h2v2h2v2h-3V9h-2V7h-2V6H8v1H6v2H4v1H1z"/>
    <path fill="#ffb56d" d="M3 7h2V6h2V4h2V3h2v1h-1v1H8v1H6v2H3z"/>
    <path fill="#94463b" d="M8 12h4v6H8zM2 17h6v1H2zm10 0h6v1h-6z"/>
    <path fill="#3e97cb" d="M5 11h2v3H5zm8 0h2v3h-2z"/><path fill="#ffe477" d="M10 15h1v1h-1z"/>
  </>,
  devangarai: <>
    <path fill="#7943ca" d="M3 3h14v2h2v10h-2v1H9v1H7v1H5v1H3v-3H1V5h2z"/>
    <path fill="#b48aff" d="M3 2h14v1h1v1h1v9h-2v1H8v1H6v1H5v1H3v-3H2v-1H1V4h1V3h1z"/>
    <path fill="#e0c8ff" d="M3 2h14v1H3zM2 3h1v2H2zm-1 2h1v6H1z"/>
    <path fill="#45237b" d="M5 7h2v3H5zm4 0h2v3H9zm4 0h2v3h-2z"/>
    <path fill="#fff8ff" d="M5 7h2v2H5zm4 0h2v2H9zm4 0h2v2h-2z"/>
  </>,
  matrix: <>
    <path fill="#85ffd2" d="M9 1h2v1h2v1h2v1h2v1h1v10h-2v1h-2v1h-2v1H8v-1H6v-1H4v-1H2V5h1V4h2V3h2V2h2z"/>
    <path fill="#24bc97" d="M2 6h2v1h2v1h2v1h2v9H8v-1H6v-1H4v-1H2z"/>
    <path fill="#0e856e" d="M18 6h-2v1h-2v1h-2v1h-2v9h2v-1h2v-1h2v-1h2z"/>
    <path fill="#115e5a" d="M5 4h2v1h2v1h2V5h2V4h2v1h-2v1h-2v1h2v1h1v8h-1V9h-2V8H9v1H7v7H6V8h1V7h2V6H7V5H5zM2 10h2v1h2v1h2v1h4v-1h2v-1h2v-1h2v1h-2v1h-2v1h-2v1H8v-1H6v-1H4v-1H2z"/>
  </>,
  voider: <>
    <path fill="#f07925" d="M8 1h4v1h2v9h-2v1H8v-1H6V2h2z"/>
    <path fill="#ffbc36" d="M8 1h4v1h1v8h-1v1H8v-1H6V2h2z"/>
    <path fill="#fff7ac" d="M8 1h3v1H8v2H7V2h1zM6 5h3v1H6zm0 2h3v1H6z"/>
    <path fill="#ffdc78" d="M3 8h2v4h2v1h6v-1h2V8h2v4h-1v1h-1v1h-2v1h-2v2h3v2H6v-2h3v-2H7v-1H5v-1H4v-1H3z"/>
  </>,
  classly: <>
    <path fill="#3867ce" d="M2 3h16v14H2zM4 17h12v1H4z"/>
    <path fill="#92e3ff" d="M3 2h5v1h4V2h5v13h-5v1H8v-1H3z"/>
    <path fill="#e5faff" d="M4 2h4v1h1v11H8v-1H4zM11 3h1V2h4v11h-4v1h-1z"/>
    <path fill="#559ccd" d="M9 4h2v11H9zM5 5h3v1H5zm0 3h3v1H5zm7-3h3v1h-3zm0 3h3v1h-3z"/>
    <path fill="#ff7173" d="M12 10h2v6h-1v-1h-1z"/>
  </>,
  'chatbot-research': <>
    <path fill="#ff8cb3" d="M9 1h2v4h5v1h2v3h2v5h-2v2h-2v1H4v-1H2v-2H0V9h2V6h2V5h5z"/>
    <path fill="#cb517e" d="M2 14h2v2h12v-2h2v2h-2v2H4v-2H2zM0 10h2v4H0zm18 0h2v4h-2z"/>
    <path fill="#ffe2ec" d="M4 5h12v1H4zM8 1h4v2H8zM8 14h4v1H8z"/>
    <path fill="#381c46" d="M5 8h10v1h1v3h-1v1H5v-1H4V9h1z"/>
    <path fill="#ffb9e6" d="M6 9h2v3H6zm6 0h2v3h-2z"/>
  </>,
};

export function ProjectIcon({ id }) {
  return (
    <svg className="project-icon" viewBox="0 0 20 20" width="40" height="40" shapeRendering="crispEdges" aria-hidden="true">
      {art[id]}
    </svg>
  );
}
