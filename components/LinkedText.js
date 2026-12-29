// Turns one phrase inside a text into a link: link = [phrase, address]
export default function LinkedText({ text, link }) {
  if (!link) return text;
  const [before, after] = text.split(link[0]);
  return <>{before}<a className="in" href={link[1]}>{link[0]}</a>{after}</>;
}
