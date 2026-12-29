import { HashRouter, Link, Route, Routes } from 'react-router-dom';
import { LibrarianProvider, useLibrarian } from './components/Librarian';
import { useMuted, toggleMute, sound } from './lib/sound';
import { useProgress } from './lib/progress';
import Home from './pages/Home';
import SubjectPage from './pages/SubjectPage';
import ChapterPage from './pages/ChapterPage';
import LessonPage from './pages/LessonPage';

function Masthead() {
  const { openLibrarian } = useLibrarian();
  const { name } = useProgress();
  const muted = useMuted();
  return (
    <header className="masthead">
      <div className="wrap masthead-in">
        <Link to="/" className="brand" aria-label="Rihla, accueil">
          <span className="brand-latin">Rihla</span>
          <span className="brand-ar" lang="ar" dir="rtl">
            رحلة
          </span>
          <span className="brand-sub">Carnet de voyage · 1ʳᵉ année secondaire</span>
        </Link>
        <nav className="mast-nav" aria-label="Navigation">
          <Link className="mast-link" to="/">
            Matières
          </Link>
          {name && (
            <Link className="mast-link" to="/#matieres">
              Mon carnet
            </Link>
          )}
          <button
            className="mute-btn"
            onClick={() => toggleMute()}
            aria-label={muted ? 'Activer les sons' : 'Couper les sons'}
            title={muted ? 'Sons coupés' : 'Sons activés'}
          >
            {muted ? '♪̸' : '♪'}
          </button>
          <button
            className="mast-btn"
            onClick={() => {
              sound.tick();
              openLibrarian();
            }}
          >
            <span className="lib-mark" aria-hidden="true" />
            Le Bibliothécaire
          </button>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div className="foot-mark">
          Rihla<span lang="ar">رحلة</span>
        </div>
        <p>
          Démonstration pour la 1ʳᵉ année secondaire. Les chapitres suivent les manuels officiels du Centre national
          pédagogique. Le Bibliothécaire ne répond qu'avec ces manuels et cite toujours sa page.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <HashRouter>
      <LibrarianProvider>
        <div className="app">
          <Masthead />
          <main className="main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/matiere/:id" element={<SubjectPage />} />
              <Route path="/matiere/:id/chapitre/:n" element={<ChapterPage />} />
              <Route path="/lecon/:id" element={<LessonPage />} />
              <Route
                path="*"
                element={
                  <div className="wrap" style={{ paddingTop: 60 }}>
                    <div className="kicker">Page introuvable</div>
                    <h1 style={{ fontSize: 44, margin: '14px 0 20px' }}>On s'est égaré en route.</h1>
                    <Link className="btn" to="/">
                      Retour à l'accueil <span className="arrow">→</span>
                    </Link>
                  </div>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
        <svg className="svg-defs" aria-hidden="true" focusable="false">
          <defs>
            <filter id="ink-rough" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.06 0.09" numOctaves="2" seed="7" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>
      </LibrarianProvider>
    </HashRouter>
  );
}
