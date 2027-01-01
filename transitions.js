// Transition entre deux pages : la nouvelle s'ouvre depuis le point cliqué, et le titre voyage de l'une à l'autre.
// Chargé avant l'affichage. Un navigateur sans View Transitions change de page normalement.
(() => {
  const CLE = 'clic';
  const racine = document.documentElement;

  addEventListener(
    'click',
    (e) => {
      // Au clavier, le clic n'a pas de position : on part du lien.
      const lien = e.target instanceof Element && e.target.closest('a');
      if (!lien) return;
      const r = lien.getBoundingClientRect();
      const x = e.detail ? e.clientX : r.left + r.width / 2;
      const y = e.detail ? e.clientY : r.top + r.height / 2;
      try {
        sessionStorage.setItem(CLE, JSON.stringify([x / innerWidth, y / innerHeight]));
      } catch {
        /* stockage indisponible : ouverture depuis le centre */
      }
    },
    true,
  );

  const placer = () => {
    let point = [0.5, 0.4];
    try {
      const lu = JSON.parse(sessionStorage.getItem(CLE));
      if (Array.isArray(lu) && lu.length === 2 && lu.every((n) => n >= 0 && n <= 1)) point = lu;
    } catch {
      /* valeur absente ou modifiée */
    }
    racine.style.setProperty('--x', `${point[0] * 100}%`);
    racine.style.setProperty('--y', `${point[1] * 100}%`);
  };

  /** Le titre visible qui mène à une page, dans l'accueil ou dans une liste. */
  const titreVers = (adresse) => {
    const chemin = new URL(adresse).pathname;
    for (const lien of document.querySelectorAll('main a[href]')) {
      if (lien.getAttribute('href') !== chemin || !lien.checkVisibility()) continue;
      const titre = lien.querySelector('b, h3') ?? lien.closest('.etage, .st, .feat')?.querySelector('h3, h2');
      const r = titre?.getBoundingClientRect();
      if (r && r.bottom > 0 && r.top < innerHeight) return titre;
    }
    return null;
  };

  const nommer = (e, adresse) => {
    if (document.querySelector('#page h1')) return;
    const titre = titreVers(adresse);
    if (!titre) return;
    titre.style.viewTransitionName = 'titre';
    const effacer = () => (titre.style.viewTransitionName = '');
    e.viewTransition.finished.then(effacer, effacer);
  };

  // Une transition abandonnée (navigation rapide, onglet caché) n'est pas une erreur : la page s'affiche quand même.
  const tolerer = ({ viewTransition: v }) => [v?.ready, v?.finished, v?.updateCallbackDone].forEach((p) => p?.catch(() => {}));

  addEventListener('pageswap', (e) => {
    tolerer(e);
    if (e.viewTransition && e.activation?.entry?.url) nommer(e, e.activation.entry.url);
  });

  addEventListener('pagereveal', (e) => {
    tolerer(e);
    if (!e.viewTransition) return;
    placer();
    const depart = globalThis.navigation?.activation?.from?.url;
    if (!depart) return;
    const retour = location.pathname === '/' && new URL(depart).pathname !== '/';
    if (retour) e.viewTransition.types?.add('retour');
    nommer(e, depart);
    racine.classList.add('deja-vu');
  });
})();
