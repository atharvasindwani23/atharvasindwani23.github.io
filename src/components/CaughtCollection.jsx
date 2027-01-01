export default function CaughtCollection({ caught, onShowCaught }) {
  return (
    <button className="counter" onClick={onShowCaught} title="View caught Pokémon (-caught)">
      Caught <b>{String(caught.length).padStart(2, '0')}</b>
    </button>
  );
}
