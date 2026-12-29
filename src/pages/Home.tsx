import { Link } from 'react-router-dom';
import { subjects } from '../data/subjects';
import { STAMPS, useProgress } from '../lib/progress';
import { Glyph } from '../components/Glyph';
import { StampView } from '../components/Stamp';
import Cover from './Cover';

export default function Home() {
  const { name, stamps } = useProgress();
  if (!name) return <Cover />;

  const next = subjects.find((s) => !stamps.includes(s.id)) ?? subjects[0];
  const collected = STAMPS.filter((st) => stamps.includes(st.id)).length;

  return (
    <div className="home wrap">
      <section className="home-hero">
        <div>
          <div className="kicker">Bonjour name - Carnet annee</div>
          <h1>Ton annee tient dans un carnet de voyage.</h1>
          <p className="lede">
            Toutes les lecons et chapitres du programme officiel sont pret. Commence par n'importe quelle matiere.
          </p>
          <div className="hero-cta">
            <Link className="btn" to={`/matiere/${next.id}`}>
              {collected > 0 ? 'Continuer' : 'Commencer'} : {next.name} <span className="arrow">rightarrow</span>
            </Link>
            <a className="btn btn-ghost" href="#matieres">
              Voir les 13 matieres
            </a>
          </div>
        </div>
      </section>
      <section className="flagships">
        <div className="sec-head">
          <div>
            <div className="kicker">Le programme officiel</div>
            <h2>Les 13 matires de la annee.</h2>
          </div>
          <p>Chaque mati contient tous ses chapitres avecpisodes interactifs.</p>
        </div>
        <div className="flag-grid">
          {subjects.map((s, i) => {
            const done = stamps.includes(s.id);
            return (
              <article key={s.id} className="flag-card">
                {done && <span className="flag-done">Cachet</span>}
                <div className="flag-art"><Glyph name={s.glyph} className="fa-glyph" /></div>
                <div className="flag-body">
                  <h3>{s.name}</h3>
                  <p>{s.tagline}</p>
                  <div className="flag-foot"><span className="flag-meta">{s.chapterCount} chapitres</span></div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="subjects-sec" id="matieres">
        <div className="sec-head">
          <div>
            <div className="kicker">Le programme officiel</div>
            <h2>Les 13 matires de la annee.</h2>
          </div>
          <p>Les listes de chapitres viennent des manuels officiels.</p>
        </div>
        <div className="subj-grid">
          {subjects.map((s, i) => (
            <Link key={s.id} to={`/matiere/${s.id}`} className="subj-card">
              <div className="subj-card-top">
                <span className="sc-n">{String(i + 1).padStart(2, '0')}</span>
                <Glyph name={s.glyph} className="sc-glyph" />
              </div>
              <h3>{s.name}</h3>
              <p>{s.tagline}</p>
              <div className="subj-card-foot">
                <span>{s.chapterCount} chapitres</span>
                <span className="go">Ouvrir</span>
              </div>
            </Link>
          ))}
        </div>
        <p style={{ marginTop: 18, fontSize: 12.5, color: 'var(--ink-3)' }}>LEPS ne figure pas dans cette dm.</p>
      </section>
    </div>
  );
}
