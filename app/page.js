import './home.css';
import Loader from '../components/Loader';
import Header from '../components/Header';
import Services from '../components/Services';
import Strategy from '../components/Strategy';
import Projects from '../components/Projects';
import Faq from '../components/Faq';
import Contact from '../components/Contact';
import PlayBar from '../components/PlayBar';
import Film from '../components/Film';
import Chapter from '../components/Chapter';
import JsonLd from '../components/JsonLd';
import { pageMeta } from '../lib/metadata';
import { SITE_URL } from '../data/config';
import { HOME_TITLE, HOME_DESCRIPTION, ORGANIZATION } from '../data/seo';

export const metadata = pageMeta({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: '/' });

export default function Home() {
  return (
    <>
      <noscript><style>{`#load{display:none!important}main>section{background:var(--c)!important}`}</style></noscript>
      <canvas id="stage" aria-hidden="true" />
      <div id="scrim" />
      <Loader />
      <div id="cut" />
      <Header home />
      <main>
        <Chapter id="home" scene="hero" color="#7c1128">
          <h1>We build your software and bring it customers.</h1>
          <p>A software and digital marketing company for websites, CRM, AI, SEO, ads, video and logos.</p>
          <div className="acts"><a className="btn" href="#contact">Start a project</a><button className="btn line" id="play1" type="button">Play the tour</button></div>
        </Chapter>
        <Services />
        <Strategy />
        <Projects />
        <Faq />
        <Contact />
      </main>
      <PlayBar />
      <JsonLd data={{ ...ORGANIZATION, logo: `${SITE_URL}/logo.png`, ...(SITE_URL && { url: `${SITE_URL}/` }) }} />
      <Film />
    </>
  );
}
