import { useState, type FormEvent } from 'react';
import { setName } from '../lib/progress';
import { sound } from '../lib/sound';
import cover from '../assets/cover.jpg';

export default function Cover() {
  const [value, setValue] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const n = value.trim();
    if (!n) return;
    sound.ok();
    setName(n);
  };

  return (
    <div className="cover">
      <div className="cover-grid wrap">
        <div className="cover-copy">
          <div className="kicker">Démonstration · Ministère de l'Éducation</div>
          <h1 className="cover-title">
            <span className="rt">Rihla</span>
            <span className="rt-ar" lang="ar" dir="rtl">
              رحلة
            </span>
          </h1>
          <p className="cover-pitch">
            Un carnet de voyage à travers la 1<sup>ère</sup> année secondaire. On comprend, on s'entraîne, on garde
            un cachet.
          </p>
          <ul className="cover-points">
            <li>
              <span className="pt-n">01</span>
              <span>
                <b>Un épisode court par leçon.</b> Quatre à six minutes, avec des manipulations à l'écran, pas des
                vidéos à regarder.
              </span>
            </li>
            <li>
              <span className="pt-n">02</span>
              <span>
                <b>Un rappel express, puis une vraie question d'examen.</b> Corrigée, avec les mots que l'examinateur
                attend.
              </span>
            </li>
            <li>
              <span className="pt-n">03</span>
              <span>
                <b>Le Bibliothécaire.</b> Il répond avec le manuel officiel, page à l'appui. S'il ne trouve rien, il
                le dit.
              </span>
            </li>
          </ul>
          <form className="cover-form" onSubmit={submit}>
            <div className="field">
              <label htmlFor="prenom">Écris ton prénom pour ouvrir ton carnet</label>
              <input
                id="prenom"
                className="input"
                placeholder="Ex. : Yasmine"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                maxLength={24}
                autoComplete="off"
                autoFocus
              />
            </div>
            <button className="btn" type="submit" disabled={!value.trim()}>
              Commencer le voyage <span className="arrow">→</span>
            </button>
          </form>
          <p className="cover-note">
            Démo : quatre leçons complètes et le programme des treize matières de la 1<sup>ère</sup> année. Tout
            reste dans ton navigateur.
          </p>
        </div>

        <div className="cover-art">
          <span className="tape" aria-hidden="true" />
          <img src={cover} alt="Un bureau d'élève : cahiers, compas, thé à la menthe et plante verte" />
          <span className="stamp" style={{ ['--stamp-color' as string]: 'var(--terra)', ['--stamp-rot' as string]: '7deg' }}>
            <span>Rihla · 1ʳᵉ année</span>
            <b>Démo 2026</b>
          </span>
          <div className="cap">
            <p>« Le carnet de route d'une année scolaire. »</p>
          </div>
        </div>
      </div>
      <div className="cover-foot wrap">
        <span>Programme officiel · Centre national pédagogique</span>
        <span>13 matières · 4 leçons d'essai · 1 bibliothécaire</span>
      </div>
    </div>
  );
}
