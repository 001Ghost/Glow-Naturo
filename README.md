# 🌿 Glow Naturo — Site Web Complet
> Site multi-pages, mobile-first, prêt pour Vercel

---

## 📂 Structure des fichiers

```
glownaturo/
│
├── 📄 index.html              ← Page d'accueil
├── 📄 a-propos.html           ← À Propos / Parcours d'Elisenda
├── 📄 services.html           ← Vue d'ensemble des 4 services
├── 📄 naturopathie.html       ← Page service Naturopathie
├── 📄 sophrologie.html        ← Page service Sophrologie
├── 📄 emdr.html               ← Page service EMDR
├── 📄 coaching.html           ← Page service Coaching
├── 📄 entreprise.html         ← Offre B2B en entreprise
├── 📄 blog.html               ← Liste articles de blog
├── 📄 contact.html            ← Formulaire de contact + carte
│
├── css/
│   └── styles.css             ← Design system complet (couleurs, composants, responsive)
│
├── js/
│   ├── config.js              ← ⭐ FICHIER PRINCIPAL DE CONFIGURATION (MODIFIEZ ICI)
│   └── components.js          ← Navbar, footer, carousel, FAQ (automatique)
│
└── vercel.json                ← Configuration déploiement Vercel
```

---

## ⭐ Comment modifier le site

**TOUT est centralisé dans `js/config.js`.**  
Vous n'avez besoin de toucher à aucun autre fichier pour les mises à jour courantes.

### Changer les informations de contact

```javascript
// Dans js/config.js → section "3. CONTACT & LOCALISATION"
contact: {
  phone:      "+33 6 84 63 57 64",   // ← Modifiez ici
  email:      "contact@glownaturo.com",
  address:    "106 rue Louis Rouquier",
  city:       "Levallois-Perret",
  postalCode: "92300",
  hours:      "Lundi–Vendredi : 9h00–19h00",
},
```

### Changer le lien de prise de RDV

```javascript
// Dans js/config.js → section "4. LIENS DE RÉSERVATION"
booking: {
  url: "https://www.crenolibre.fr/prendre-rdv/..."  // ← Remplacez par Calendly, Doctolib, etc.
},
```

### Ajouter un témoignage

```javascript
// Dans js/config.js → section "11. TÉMOIGNAGES"
// Ajoutez un objet dans le tableau :
{
  name:    "Prénom N.",
  role:    "Profession",
  initial: "P",     // ← 1 lettre pour l'avatar
  stars:   5,
  text:    "Votre témoignage ici...",
},
```

### Ajouter un article de blog

```javascript
// Dans js/config.js → section "13. ARTICLES DE BLOG"
{
  slug:     "mon-nouvel-article",          // ← URL de l'article (sans accents, sans espaces)
  title:    "Titre de l'article",
  excerpt:  "Résumé en 1-2 phrases...",
  date:     "2025-04-15",                  // Format AAAA-MM-JJ
  category: "Sophrologie",                 // Naturopathie / Sophrologie / Bien-être
  image:    "https://...",                 // URL de l'image de couverture
  readTime: "5 min",
},
```

### Changer les couleurs

```javascript
// Dans js/config.js → section "6. DESIGN"
colors: {
  green:     "#4A7C59",   // ← Vert principal
  gold:      "#B5934A",   // ← Or accent
  cream:     "#F7F3EE",   // ← Fond beige
}
// IMPORTANT : Modifiez aussi les variables dans css/styles.css :root
```

### Remplacer les photos

```javascript
// Dans js/config.js → section "2. PRATICIENNE"
practitioner: {
  photo:     "/images/elisenda-portrait.jpg",   // ← Photo About
  photoHero: "/images/elisenda-hero.jpg",       // ← Grande photo hero
}
// Placez vos images dans un dossier /images/ à la racine
```

---

## 🚀 Déploiement sur Vercel

### Option 1 — Vercel CLI (2 minutes)
```bash
npm install -g vercel
cd glownaturo
vercel --prod
```

### Option 2 — Via GitHub (recommandé pour la production)
```bash
# 1. Initialiser Git
git init
git add .
git commit -m "🌿 Initial commit — Glow Naturo"

# 2. Créer un repo sur github.com, puis :
git remote add origin https://github.com/VOTRE_USER/glownaturo.git
git push -u origin main

# 3. Sur vercel.com → "Add New Project" → Importer le repo GitHub
# → Déploiement automatique à chaque git push
```

### Option 3 — Drag & Drop
Glissez le dossier `glownaturo/` sur https://vercel.com/new ✓

---

## 📱 Pages et leurs URLs sur Vercel

| Page              | Fichier              | URL                         |
|-------------------|----------------------|-----------------------------|
| Accueil           | `index.html`         | `/`                         |
| À Propos          | `a-propos.html`      | `/a-propos`                 |
| Services          | `services.html`      | `/services`                 |
| Naturopathie      | `naturopathie.html`  | `/naturopathie`             |
| Sophrologie       | `sophrologie.html`   | `/sophrologie`              |
| EMDR              | `emdr.html`          | `/emdr`                     |
| Coaching          | `coaching.html`      | `/coaching`                 |
| En Entreprise     | `entreprise.html`    | `/entreprise`               |
| Blog              | `blog.html`          | `/blog`                     |
| Contact           | `contact.html`       | `/contact`                  |

---

## 📧 Activer le formulaire de contact

Le formulaire simule l'envoi pour l'instant. Pour l'activer réellement :

### Option A — Formspree (gratuit, 50 messages/mois)
1. Créez un compte sur [formspree.io](https://formspree.io)
2. Créez un nouveau formulaire → copiez l'ID (ex: `xpwzelqb`)
3. Dans `js/components.js`, trouvez `initContactForm()` et remplacez :
```javascript
// Remplacez la ligne "await new Promise..." par :
await fetch('https://formspree.io/f/VOTRE_ID', {
  method: 'POST', body: new FormData(form),
  headers: { 'Accept': 'application/json' }
});
```

### Option B — EmailJS (gratuit, 200 emails/mois)
Suivez la doc sur [emailjs.com](https://emailjs.com)

---

## 🌐 Domaine personnalisé sur Vercel

1. Dashboard Vercel → votre projet → "Settings" → "Domains"
2. Ajoutez `glownaturo.com` et `www.glownaturo.com`
3. Mettez à jour vos DNS chez votre registrar :
   - Enregistrement A : `76.76.21.21`
   - CNAME `www` → `cname.vercel-dns.com`

---

## 🔍 SEO — Checklist post-déploiement

- [ ] Vérifier toutes les meta descriptions dans `config.js → section seo`
- [ ] Soumettre le sitemap sur [Google Search Console](https://search.google.com/search-console)
- [ ] Créer le fichier `sitemap.xml` (voir modèle ci-dessous)
- [ ] Optimiser et téléverser les vraies photos d'Elisenda
- [ ] Compléter la fiche Google Business Profile
- [ ] Créer `robots.txt` à la racine

### Contenu de `robots.txt` :
```
User-agent: *
Allow: /
Sitemap: https://www.glownaturo.com/sitemap.xml
```

---

## ⚡ Performance — Objectifs

| Métrique              | Cible          |
|-----------------------|----------------|
| PageSpeed Desktop     | > 95 / 100     |
| PageSpeed Mobile      | > 88 / 100     |
| First Contentful Paint| < 1.2s         |
| Largest Content Paint | < 2.5s         |
| Cumulative Layout Shift| < 0.05        |

**Pour maximiser les performances :**
- Compressez les images en WebP (outil gratuit : [squoosh.app](https://squoosh.app))
- Hébergez les images sur Cloudinary ou Vercel Images
- Les fonts Google sont déjà optimisées avec `preconnect`

---

## 🎨 Design System

### Couleurs
| Variable          | Hex       | Usage               |
|-------------------|-----------|---------------------|
| `--green`         | `#4A7C59` | Principal, CTAs     |
| `--green-dark`    | `#35604A` | Hover states        |
| `--green-light`   | `#E8F2EC` | Fonds légers        |
| `--gold`          | `#B5934A` | Accent, tags        |
| `--cream`         | `#F7F3EE` | Fond général        |
| `--dark`          | `#1e2e24` | Footer              |

### Typographie
- **Titres :** Cormorant Garamond (Google Fonts)
- **Corps :** Lato (Google Fonts)

### Composants disponibles (dans styles.css)
- `.btn` + variants : `--primary`, `--outline`, `--gold`, `--white`, `--white-outline`
- `.card` — carte avec hover animé
- `.tag` — badge catégorie
- `.reveal`, `.reveal-left`, `.reveal-right` — animations au scroll
- `.delay-1` à `.delay-5` — délais d'animation
- `.carousel-track` + `.carousel-nav` — carrousel responsive
- `.faq-item` + `.faq-question` + `.faq-answer` — accordéon FAQ
- `.blog-card` — carte article de blog
- `.form-input`, `.form-textarea` — champs de formulaire
- `.testimonial-card` — carte témoignage

---

*Dernière mise à jour : Avril 2025*
