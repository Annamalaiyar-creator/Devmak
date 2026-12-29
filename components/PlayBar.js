export default function PlayBar() {
  return (
    <div id="bar">
      <button id="play" type="button" aria-label="Play the tour">
        <svg className="a" viewBox="0 0 22 22" aria-hidden="true"><path d="M5 2.5v17l14-8.5z" fill="currentColor" /></svg>
        <svg className="b" viewBox="0 0 22 22" aria-hidden="true"><path d="M5 3h4.5v16H5zM12.5 3H17v16h-4.5z" fill="currentColor" /></svg>
      </button>
      <span id="now">Start</span>
      <div id="tr"><i /></div>
    </div>
  );
}
