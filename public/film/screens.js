/* The Businz screens, drawn as shapes and live text so they stay sharp at any size.
   Each one uses the pixel grid of the original screen: app and hrms 738 x 1600, crm 1917 x 972. */
{
const I = {
  calendar: 'M20 3h-1V1h-2v2H7V1H5v2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 18H4V10h16v11zm0-13H4V5h16v3z',
  clock: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
  leave: 'm21 19.57-1.427 1.428-6.442-6.442 1.43-1.428zM13.12 3c-2.58 0-5.16.98-7.14 2.95l-.01.01c-3.95 3.95-3.95 10.36 0 14.31l14.3-14.31A10.086 10.086 0 0 0 13.12 3zM6.14 17.27a8.063 8.063 0 0 1-.68-6.82c.19 1.91.89 3.79 2.07 5.44l-1.39 1.38zm2.84-2.84C7.63 12.38 7.12 9.93 7.6 7.6c.58-.12 1.16-.18 1.75-.18 1.8 0 3.55.55 5.08 1.56l-5.45 5.45zm1.47-8.97a8.063 8.063 0 0 1 6.82.68l-1.39 1.39a11.25 11.25 0 0 0-5.43-2.07z',
  tasks: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM17.99 9l-1.41-1.42-6.59 6.59-2.58-2.57-1.42 1.41 4 3.99z',
  payslip: 'M8 16h8v2H8zm0-4h8v2H8zm6-10H6c-1.1 0-2 .9-2 2v16c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z',
  claims: 'M19.5 3.5 18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2v14H3v3c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V2l-1.5 1.5zM15 20H6c-.55 0-1-.45-1-1v-1h10v2zm4-1c0 .55-.45 1-1 1s-1-.45-1-1v-3H8V5h11v14zM9 7h6v2H9zm7 0h2v2h-2zm-7 3h6v2H9zm7 0h2v2h-2z',
  overtime: 'M10 8v6l4.7 2.9.8-1.2-4-2.4V8zM17.92 12A6.957 6.957 0 0 1 11 20c-3.9 0-7-3.1-7-7s3.1-7 7-7c.7 0 1.37.1 2 .29V4.23c-.64-.15-1.31-.23-2-.23-5 0-9 4-9 9s4 9 9 9a8.963 8.963 0 0 0 8.94-10h-2.02zM20 5V2h-2v3h-3v2h3v3h2V7h3V5z',
  history: 'M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.25 2.52.77-1.28-3.52-2.09V8z',
  person: 'M12 6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2m0 10c2.7 0 5.8 1.29 6 2H6c.23-.72 3.31-2 6-2m0-12C9.79 4 8 5.79 8 8s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 10c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
  bell: 'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z',
  more: 'M3 3v8h8V3H3zm6 6H5V5h4v4zm-6 4v8h8v-8H3zm6 6H5v-4h4v4zm4-16v8h8V3h-8zm6 6h-4V5h4v4zm-6 4v8h8v-8h-8zm6 6h-4v-4h4v4z',
  lock: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z',
  eye: 'M12 6a9.77 9.77 0 0 1 8.82 5.5C19.17 14.87 15.79 17 12 17s-7.17-2.13-8.82-5.5A9.77 9.77 0 0 1 12 6m0-2C7 4 2.73 7.11 1 11.5 2.73 15.89 7 19 12 19s9.27-3.11 11-7.5C21.27 7.11 17 4 12 4zm0 5a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 1 0-5m0-2c-2.48 0-4.5 2.02-4.5 4.5S9.52 16 12 16s4.5-2.02 4.5-4.5S14.48 7 12 7z',
  arrow: 'm12 4-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8-8-8z', chevron: 'M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6-6-6z', home: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
  B: 'M201 150H432C480 150 503 180 503 216 503 272 478 318 447 349 478 380 503 424 503 474 503 514 480 543 432 543H201C192 543 187 538 187 529V164C187 155 192 150 201 150Z',
  glass: 'M266 215H414C424 215 428 222 427 232 420 300 352 316 352 350 352 384 420 400 421 470 421 480 417 485 408 485H264C254 485 250 480 250 470 254 400 322 384 322 350 322 316 258 300 252 232 251 222 256 215 266 215Z'
};
const teal = '#10728b', ink = '#161d30', grey = '#5b6a82';
/* text is nudged to the width it has in the real screen, so everything lines up */
const kit = (c, fam) => {
  const k = {
    t(s, x, y, size, wt, col, w, al = 'left') { c.font = `${wt} ${size}px ${fam}`; c.fillStyle = col; c.textAlign = 'left'; if ('letterSpacing' in c) c.letterSpacing = '0px'; let m = c.measureText(s).width; if (w && 'letterSpacing' in c && s.length > 1) { c.letterSpacing = ((w - m) / (s.length - 1)).toFixed(3) + 'px'; m = w; } c.fillText(s, al == 'center' ? x - m / 2 : al == 'right' ? x - m : x, y); if ('letterSpacing' in c) c.letterSpacing = '0px'; },
    box(x, y, w, h, r, fill, sh, line) { c.save(); if (sh) { const z = c.getTransform().a; c.shadowColor = sh[0]; c.shadowBlur = sh[1] * z; c.shadowOffsetY = sh[2] * z; } c.fillStyle = fill; c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); c.fill(); c.restore(); if (line) { c.strokeStyle = line; c.lineWidth = 2; c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); c.stroke(); } },
    ic(n, cx, cy, s, col) { c.save(); c.translate(cx - s / 2, cy - s / 2); c.scale(s / 24, s / 24); c.fillStyle = col; c.fill(new Path2D(I[n]), 'evenodd'); c.restore(); },
    logo(x, y, h, col = teal, hole = '#f3eedf') { c.save(); c.translate(x, y); c.scale(h / 393, h / 393); c.translate(-187, -150); c.fillStyle = col; c.fill(new Path2D(I.B)); if (hole) { c.fillStyle = hole; c.fill(new Path2D(I.glass)); } c.restore(); },
    lin(x0, y0, x1, y1, ...s) { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q, i) => g.addColorStop(i / (s.length - 1), q)); return g; },
    blob(x, y, r, col) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); c.fillStyle = g; c.fillRect(0, 0, 738, 1600); }
  }; return k;
};
const wash = (c, k) => { c.fillStyle = '#e9f2f9'; c.fillRect(0, 0, 738, 1600); k.blob(738, 120, 700, 'rgba(196,241,238,1)'); k.blob(0, 520, 520, 'rgba(199,227,250,1)'); k.blob(738, 700, 420, 'rgba(241,243,251,.9)'); k.blob(700, 1150, 460, 'rgba(208,243,238,.95)'); k.blob(60, 1500, 420, 'rgba(206,226,247,.9)'); };
const soft = ['rgba(70,120,150,.2)', 26, 10], lift = ['rgba(70,120,150,.24)', 16, 6];

const app = c => {
  const k = kit(c, '"Plus Jakarta Sans","Segoe UI",sans-serif'); wash(c, k);
  k.logo(46, 106, 47); k.t('BUSINZ', 113, 144, 37, 700, ink, 124); k.t('HRMS', 244, 144, 37, 700, teal, 99);
  k.box(612, 85, 88, 88, 44, k.lin(612, 85, 700, 173, '#ffffff', '#e2f4f4'), soft, '#ffffff'); k.ic('bell', 656, 129, 42, ink);
  k.t('Hello', 37, 265, 55, 800, ink, 131);
  /* shift */
  k.box(37, 308, 663, 278, 48, k.lin(37, 308, 700, 586, '#ffffff', '#eefafa', '#d6efec'), soft); c.save(); c.beginPath(); c.roundRect ? c.roundRect(37, 308, 663, 278, 48) : c.rect(37, 308, 663, 278); c.clip(); c.beginPath(); c.moveTo(338, 586); c.bezierCurveTo(430, 486, 560, 404, 700, 374); c.lineTo(700, 586); c.fillStyle = k.lin(338, 586, 700, 400, 'rgba(176,223,216,.42)', 'rgba(170,220,213,.75)'); c.fill(); c.restore();
  k.box(74, 344, 94, 94, 28, k.lin(74, 344, 168, 438, '#f6fdfd', '#d3edef'), lift); k.ic('calendar', 121, 391, 44, teal);
  k.t("Today's Shift", 195, 385, 37, 700, '#2f3548', 221); k.t('09:30 AM – 06:30 PM', 196, 430, 29, 500, grey, 292);
  k.box(74, 469, 588, 79, 36, k.lin(74, 469, 662, 548, '#ffffff', '#f3fbfb'), lift); k.ic('clock', 119, 508, 37, teal); k.t('In 10:04 ·', 155, 518, 27, 600, ink, 116); k.t('Tap to Punch Out', 277, 518, 27, 700, teal, 219); k.ic('chevron', 620, 508, 36, '#4a566b');
  /* figures */
  [[37, 616, 'calendar', '#d7eef1', '17', 45, '/ 17', 224, 36, 'Present Days', 162], [380, 616, 'clock', '#d8eaf5', '0.0', 64, 'h', 578, 14, 'Overtime Hrs', 162], [37, 804, 'leave', '#ece4d6', '1', 0, 'Days', 197, 56, 'Leave Balance', 162], [380, 804, 'tasks', '#dfe3f2', '0', 0, 'Pending', 540, 93, 'My Tasks', 110]].forEach(([x, y, i, tone, n, nw, u, ux, uw, l, lw]) => {
    k.box(x, y, 320, 166, 42, k.lin(x, y, x + 320, y + 166, '#ffffff', '#eef5f9'), soft); k.box(x + 27, y + 42, 82, 82, 24, k.lin(x, y + 42, x + 109, y + 124, '#f8fcfd', tone), lift); k.ic(i, x + 68, y + 83, 40, teal);
    const tx = x == 37 ? 171 : 511; k.t(n, tx, y + 78, i == 'clock' ? 41 : 45, 700, ink, nw); k.t(u, ux, y + 77, 24, 600, grey, uw); k.t(l, tx - (x == 37 ? 2 : 0), y + 119, 24, 600, grey, lw); });
  k.t('Quick Actions', 37, 1057, 35, 700, ink, 225); k.t('+ Add', 604, 1054, 26, 700, teal, 76);
  [['leave', 'Leave', 71], ['tasks', 'Tasks', 66], ['payslip', 'Payslip', 87], ['claims', 'Claims', 82], ['clock', 'My Shift', 99], ['overtime', 'Overtime', 115], ['history', 'History', 88], ['person', 'Profile', 80]].forEach(([i, l, w], n) => { const x = 37 + n % 4 * 171, y = n < 4 ? 1100 : 1276; k.box(x, y, 148, 153, 38, k.lin(x, y, x + 148, y + 153, '#ffffff', '#f0f8f9'), soft); k.ic(i, x + 74, y + 53, 45, n ? ink : teal); k.t(l, x + 74, y + 116, 24, 600, ink, w, 'center'); });
  k.box(29, 1418, 678, 138, 69, k.lin(29, 1418, 707, 1556, '#ffffff', '#f2f8fb'), ['rgba(60,110,140,.3)', 30, 8]); k.box(47, 1428, 122, 118, 42, k.lin(47, 1428, 169, 1546, '#ffffff', '#dcf3f3'), lift);
  [['home', 'Home', 108, 64, 1], ['tasks', 'Tasks', 238, 59], ['clock', 'Attendance', 369, 116, 1], ['leave', 'Leave', 499, 63], ['more', 'More', 629, 54]].forEach(([i, l, x, w, on]) => { k.ic(i, x, 1472, 43, on ? teal : '#3f4b60'); k.t(l, x, 1520, 21, on ? 700 : 500, on ? teal : grey, w, 'center'); });
  k.box(240, 1581, 258, 8, 4, '#8d99a6');
};

const hrms = c => {
  const k = kit(c, '"Plus Jakarta Sans","Segoe UI",sans-serif'); wash(c, k);
  c.fillStyle = 'rgba(176,236,230,.8)'; c.beginPath(); c.moveTo(0, 1408); c.bezierCurveTo(140, 1350, 300, 1330, 420, 1418); c.bezierCurveTo(520, 1490, 640, 1500, 738, 1366); c.lineTo(738, 1600); c.lineTo(0, 1600); c.fill(); c.fillStyle = 'rgba(199,228,252,.85)'; c.beginPath(); c.moveTo(300, 1600); c.bezierCurveTo(460, 1480, 640, 1520, 738, 1366); c.lineTo(738, 1600); c.fill();
  k.box(291, 222, 154, 155, 44, k.lin(291, 222, 445, 377, '#ffffff', '#eaf8f9'), soft, '#ffffff'); k.logo(329, 251, 99);
  k.t('BUSINZ', 368, 458, 58, 800, ink, 214, 'center'); k.t('HRMS', 366, 501, 25, 600, grey, 178, 'center');
  k.box(41, 559, 655, 858, 62, k.lin(41, 559, 696, 1417, '#ffffff', '#f2f7fb', '#e4f2f3'), soft); k.t('Welcome Back', 83, 652, 47, 700, '#32384b', 333); k.t('Sign in to your account', 83, 704, 29, 400, grey, 316);
  k.box(83, 750, 572, 97, 36, '#e4edf4', 0, '#ffffff'); k.box(92, 759, 277, 79, 28, '#ffffff', lift); k.t('Password', 230, 808, 26, 700, teal, 128, 'center'); k.t('Email OTP', 507, 808, 26, 600, grey, 126, 'center');
  k.box(83, 886, 572, 99, 32, '#f9fbfd', lift, '#cfe3ec'); k.ic('person', 131, 936, 38, grey); k.t('Email or Employee ID', 189, 948, 29, 400, grey, 302);
  k.box(83, 1018, 572, 98, 32, '#f9fbfd', lift, '#cfe3ec'); k.ic('lock', 131, 1067, 36, grey); k.t('Password', 189, 1079, 29, 400, grey, 139); k.ic('eye', 607, 1067, 38, grey);
  k.box(83, 1163, 573, 107, 28, k.lin(0, 1163, 0, 1270, '#4fb3c3', '#168099', '#0d6d86', '#0a5063'), ['rgba(10,80,100,.45)', 22, 10]); k.t('Sign In', 293, 1230, 31, 700, '#ffffff', 97); k.ic('arrow', 426, 1217, 38, '#ffffff'); k.t('Forgot Password?', 369, 1351, 28, 700, teal, 247, 'center');
  k.box(240, 1581, 258, 8, 4, '#8d99a6');
};

const crm = c => {
  const k = kit(c, '"DM Sans","Segoe UI",sans-serif'), pale = '#d3e5ec'; c.fillStyle = '#f7f9fb'; c.fillRect(0, 0, 1917, 972); c.fillStyle = k.lin(120, 0, 840, 972, '#063f51', '#09566b', '#0d7693'); c.fillRect(0, 0, 960, 972);
  c.save(); c.translate(554, 388); c.scale(371 / 316, 473 / 393); c.translate(-187, -150); c.fillStyle = 'rgba(255,255,255,.1)'; c.fill(new Path2D(I.B)); c.restore();
  k.box(65, 50, 48, 48, 12, '#ffffff'); k.logo(76, 57, 33); k.t('Businz', 128, 81, 22, 700, '#ffffff', 69);
  k.t('Your whole business,', 65, 333, 45, 700, '#ffffff', 416); k.t('one sign-in.', 65, 386, 45, 700, '#ffffff', 239); k.t('Each person sees only the screens their role allows — configured', 65, 434, 18, 400, pale, 543); k.t('centrally by your Technical Administrator.', 65, 463, 18, 400, pale, 346);
  [['Sales & CRM', 103, 'Leads, deals, calls and WhatsApp in one place', 332], ['Books & inventory', 150, 'Invoicing, purchases, stock and manufacturing', 334], ['People & approvals', 159, 'Departments, roles, workflows and permissions', 341]].forEach(([a, w, b, v], i) => { const y = 528 + i * 70.5; c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 1; c.fillStyle = 'rgba(255,255,255,.14)'; c.beginPath(); c.arc(79, y, 13.5, 0, 7); c.fill(); c.stroke(); c.strokeStyle = '#ffffff'; c.lineWidth = 1.5; c.beginPath(); c.arc(79, y, 7, 0, 7); c.moveTo(76, y); c.lineTo(78.3, y + 2.3); c.lineTo(82.2, y - 2); c.stroke(); k.t(a, 107, y, 16.5, 700, '#ffffff', w); k.t(b, 107, y + 25, 15, 400, pale, v); });
  k.t('© Businz · Made for Indian businesses', 65, 912, 15, 400, pale, 261);
  k.t('Sign in to Businz', 1190, 245, 32, 700, '#101828', 245); k.t('Use your Employee ID or work e-mail and password from your', 1190, 287, 16, 400, '#48586d', 481); k.t('company.', 1190, 312, 16, 400, '#48586d', 75);
  k.t('Employee ID or Work e-mail', 1190, 368, 15, 700, '#101828', 211); k.box(1190, 383, 500, 53, 9, '#ffffff', 0, '#cbd5e1'); k.t('you@company.com or TA-001', 1208, 415, 16, 500, '#a9b5c4', 241);
  k.t('Password', 1190, 472, 15, 700, '#101828', 73); k.t('Forgot password?', 1690, 472, 15, 700, teal, 129, 'right'); k.box(1190, 487, 500, 52, 9, '#ffffff', 0, '#cbd5e1'); k.t('Enter your password', 1208, 519, 16, 500, '#a9b5c4', 163); k.ic('eye', 1663, 513, 21, '#334155');
  k.box(1190, 561, 19, 19, 4, teal); c.strokeStyle = '#ffffff'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(1194, 571); c.lineTo(1198, 575); c.lineTo(1205, 566); c.stroke(); k.t('Keep me signed in for 30 days', 1218, 575, 16, 500, '#1e293b', 219);
  k.box(1190, 608, 500, 52, 9, '#0f7490', ['rgba(15,116,144,.35)', 8, 3]); k.t('Sign in', 1440, 640, 17, 700, '#ffffff', 56, 'center'); c.fillStyle = '#dbe2ea'; c.fillRect(1190, 695, 500, 1.2); k.ic('lock', 1199, 726, 18, '#8495a8'); k.t('Passwords are stored securely hashed (salted scrypt) and never', 1217, 731, 14, 400, '#56677c', 429); k.t('shown to HR or admins.', 1217, 752, 14, 400, '#56677c', 157);
};
window.SCREENS = { app, hrms, crm };
}
