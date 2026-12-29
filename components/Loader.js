import { LoaderLogo } from './Logo';

export default function Loader() {
  return (
    <div id="load" role="status">
      <svg aria-hidden="true">
        <path id="lp" fill="none" stroke="#e3b563" strokeWidth="4" />
        <path id="lp2" fill="none" stroke="#e3b563" strokeWidth="2" opacity=".5" />
        <g id="lb"><circle r="22" fill="#fff6ea"/><path d="M-22 0A22 8 0 0 0 22 0" fill="none" stroke="#e3b563" strokeWidth="5"/></g>
      </svg>
      <LoaderLogo />
      <span id="ln">Setting the stage, 0%</span>
    </div>
  );
}
