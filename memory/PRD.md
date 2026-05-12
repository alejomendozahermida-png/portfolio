# PRD — Portfolio Alejandro Mendoza Hermida

**Date de création :** 12 mai 2026  
**Statut :** MVP Livré ✅

---

## Énoncé du problème original

Créer un portfolio web premium pour Alejandro Mendoza Hermida, étudiant en M1 Marketing & Technologies Digitales à Paris-Panthéon-Assas. Site dark premium editorial, bilingue FR/EN, responsive, avec présentation des projets Ali, Wander, Adicción Tequila et Automa.

---

## Choix utilisateur

- **Style** : Dark premium editorial (navy, noir bleuté, violet profond, orange/coral)
- **Langue** : Bilingue FR/EN avec sélecteur
- **Contact** : Simple mailto (pas de formulaire)
- **CV** : Section timeline avec données placeholder (CV à fournir ultérieurement)
- **Analytics** : Non
- **Téléchargement CV** : Non

---

## Architecture technique

```
Frontend: React 19 + Tailwind CSS + Framer Motion + Lenis (smooth scroll)
Backend: FastAPI (non utilisé pour le portfolio - statique)
Assets: /app/frontend/public/assets/ (profile, ali, wander, adiccion, automa)
```

---

## Personas

- **Recruteurs** et DRH cherchant un profil marketing/product/IA
- **Directeurs marketing** de startups et scaleups
- **Fondateurs** cherchant alternance marketing digital / growth

---

## Ce qui a été implémenté

### v1.1 — CV Intégration (12 mai 2026)

**Section Parcours mise à jour avec données réelles du CV :**
- [x] M1 Marketing & Technologies Digitales (Assas/Efrei) — badge "À VENIR" cyan
- [x] Co-fondateur Automa (2025-présent) — badge "EN COURS" vert
- [x] Conseiller de vente Castorama (Sept. 2025-présent) — badge "EN COURS"
- [x] Erasmus Castilla-La Mancha (2025) — badge "1er Prix" doré avec étoile
- [x] Vendeur sport Décathlon (2024-2025)
- [x] Licence Administration & Échanges Internationaux (2022-2025)
- [x] Dots timeline codés par couleur : bleu=upcoming, orange=current, blanc=passé

**Sections :**
- [x] **Hero** : Photo réelle, nom (Outfit font 6rem), badge alternance, chips info, CTAs, floating badges animés
- [x] **À propos** : Texte complet + 5 étapes de process (01-05)
- [x] **Projets** (5 cartes) :
  - Ali : 2 iPhone mockups CSS avec 5 screenshots en carousel rotatif
  - Wander : 2 iPhone mockups avec 4 screenshots
  - Adicción Tequila DdM : Editorial avec vraies photos bouteilles
  - Adicción Tequila Été : Editorial avec photos plage/rivage
  - Automa : Laptop mockup avec iframe landing page réelle
- [x] **Compétences** : Bento grid 2×2, 4 catégories + langues (FR/ES/EN)
- [x] **Parcours** : Timeline verticale (4 items)
- [x] **Contact** : "Parlons-en" large, cards contact, CTAs mailto + LinkedIn

**Features techniques :**
- [x] Bilingue FR/EN avec LanguageContext React
- [x] Lenis smooth scrolling
- [x] Framer Motion scroll reveals + float animations
- [x] Navigation sticky avec glassmorphism sur scroll
- [x] Menu hamburger mobile
- [x] Background blobs animés (purple/navy)
- [x] Glassmorphism cards
- [x] Fonts: Outfit (headings) + Manrope (body) — Google Fonts
- [x] Responsive desktop/tablette/mobile
- [x] Toutes images réelles (no placeholder)

---

## Assets utilisés

- `/assets/profile/alejandro-profile-photo.jpeg`
- `/assets/ali/` — 5 screenshots app
- `/assets/wander/` — 4 screenshots app
- `/assets/adiccion/` — 4 photos produit
- `/assets/automa/automa-logo.png` + `automa-landing-v2.html`

---

## Backlog prioritaire

### P0 (Bloquant — à faire avant publication)
- [ ] Intégrer le vrai CV d'Alejandro dans la section Parcours

### P1 (Important)
- [ ] Ajouter bouton "Télécharger CV" si CV PDF disponible
- [ ] Tester sur iOS Safari et Android Chrome
- [ ] Vérifier accessibilité (contraste, aria-labels)

### P2 (Nice to have)
- [ ] Ajouter une vraie photo pour la section Adiccion DdM header (visible sans scroll)
- [ ] Optimiser les images (WebP, lazy loading)
- [ ] Ajouter Google Analytics si souhaité ultérieurement
- [ ] Animation d'entrée plus élaborée sur le logo

---

## Prochaines étapes

1. Alejandro fournit son CV → intégration dans la section Parcours
2. Test sur mobile physique (iOS + Android)
3. Déploiement sur Vercel via connexion repo GitHub
