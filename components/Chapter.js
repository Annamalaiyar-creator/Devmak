// One full-screen stop in the film. film.js finds it by data-st.
export default function Chapter({ id, scene, chapter, className, color, children }) {
  return (
    <section className={className || undefined} id={id} data-st={scene} data-ch={chapter || undefined} style={{ '--c': color }}>
      <div className="pin"><div className="txt">{children}</div></div>
    </section>
  );
}
