/**
 * ============================================================
 *  GLOW NATURO — FICHIER DE CONFIGURATION CENTRAL
 * ============================================================
 *  Modifiez CE FICHIER UNIQUEMENT pour mettre à jour :
 *  - Les textes du site
 *  - Les couleurs et polices
 *  - Les informations de contact
 *  - Les services et tarifs
 *  - Les témoignages
 *  - Les articles de blog
 *  - Les liens de prise de RDV
 * ============================================================
 */

const SITE_CONFIG = {

  /* ──────────────────────────────────────────────
   * 1. INFORMATIONS GÉNÉRALES
   * ────────────────────────────────────────────── */
  site: {
    name:        "Glow Naturo",
    tagline:     "Bien-être holistique",
    description: "Accompagnement naturel et personnalisé pour rayonner aussi bien de l'intérieur que de l'extérieur.",
    url:         "https://www.glownaturo.com",
    locale:      "fr_FR",
    copyright:   "Glow Naturo — Elisenda Philippe",
  },

  /* ──────────────────────────────────────────────
   * 2. PRATICIENNE
   * ────────────────────────────────────────────── */
  practitioner: {
    name:       "Elisenda Philippe",
    title:      "Naturopathe, Sophrologue & Thérapeute EMDR",
    shortBio:   "Businesswoman dans l'âme, j'ai toujours été attirée par le bien-être et une alimentation saine. Cette passion m'a été transmise par ma mère dès mon plus jeune âge.",
    longBio:    "Après avoir consacré plus de 16 ans à la finance, la naissance de mon fils a été le déclencheur pour me consacrer à ce qui me tenait vraiment à coeur : notre capital santé. Aujourd'hui, je vous accompagne avec la rigueur du monde professionnel et la douceur de l'approche naturelle.",
    yearsExperience: "16+",
    clientsCount:    "500+",
    certifications: [
      "Certifiée en Sophrologie (Caycédienne)",
      "Certifiée en Naturopathie",
      "Thérapeute EMDR certifiée",
      "Coach professionnelle certifiée",
      "Ancienne cadre Finance — 16 ans d'expérience",
    ],
    // ↓ Remplacez par le chemin de la vraie photo
    photo:       "images/image.png",
    photoHero:   "https://images.unsplash.com/photo-1506634064465-7dab4de896ed?w=900&q=85&auto=format&fit=crop",
  },

  /* ──────────────────────────────────────────────
   * 3. CONTACT & LOCALISATION
   * ────────────────────────────────────────────── */
  contact: {
    phone:        "+33 6 84 63 57 64",
    phoneTel:     "+33684635764",        // Format international sans espaces
    email:        "contact@glownaturo.com",
    address:      "106 rue Louis Rouquier",
    city:         "Levallois-Perret",
    postalCode:   "92300",
    country:      "France",
    hours:        "Lundi–Vendredi : 9h00–19h00",
    hoursSchema:  "Mo-Fr 09:00-19:00",
    mapEmbedUrl:  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2622.9!2d2.288!3d48.895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDjCsDUzJzQyLjAiTiAywrAxNyczNi44IkU!5e0!3m2!1sfr!2sfr!4v1",
  },

  /* ──────────────────────────────────────────────
   * 4. LIENS DE RÉSERVATION
   * ────────────────────────────────────────────── */
  booking: {
    // ↓ Remplacez par votre lien Calendly ou Doctolib si vous changez de plateforme
    url:   "https://www.crenolibre.fr/prendre-rdv/15888_elisenda-philippe-sophrologue-naturopathe-a-levallois-perret",
    label: "Prendre Rendez-vous",
    // Pour intégrer un widget Calendly à la place, coller l'URL ici :
    calendlyUrl: "", // ex: "https://calendly.com/glownaturo/seance-decouverte"
  },

  /* ──────────────────────────────────────────────
   * 5. RÉSEAUX SOCIAUX
   * ────────────────────────────────────────────── */
  social: {
    instagram: "https://www.instagram.com/glownaturo/",
    facebook:  "https://www.facebook.com/glownaturo",
    linkedin:  "https://www.linkedin.com/in/elisenda-philippe-01844b43/",
    // youtube: "",  // Décommentez si vous avez une chaîne YouTube
  },

  /* ──────────────────────────────────────────────
   * 6. DESIGN — COULEURS & POLICES
   *    (Modifiez aussi les variables CSS dans styles.css)
   * ────────────────────────────────────────────── */
  design: {
    colors: {
      green:      "#4A7C59",   // Vert principal
      greenDark:  "#35604A",   // Vert foncé (hover)
      greenLight: "#E8F2EC",   // Vert très clair (fonds)
      gold:       "#B5934A",   // Or accent
      goldLight:  "#F7F0E3",   // Or très clair (fonds)
      cream:      "#F7F3EE",   // Fond beige général
      dark:       "#1e2e24",   // Footer dark
      text:       "#2C2C2C",   // Texte principal
    },
    fonts: {
      title: "Cormorant Garamond",   // Titres élégants
      body:  "Lato",                  // Corps de texte
    },
  },

  /* ──────────────────────────────────────────────
   * 7. CHIFFRES CLÉS (Hero & À Propos)
   * ────────────────────────────────────────────── */
  stats: [
    { value: "16+",  label: "Années d'expertise" },
    { value: "4",    label: "Spécialités" },
    { value: "500+", label: "Clients accompagnés" },
    { value: "98%",  label: "Clients satisfaits" },
  ],

  /* ──────────────────────────────────────────────
   * 8. SERVICES
   * ────────────────────────────────────────────── */
  services: [
    {
      id:       "naturopathie",
      emoji:    "🌿",
      title:    "Naturopathie",
      tagline:  "Retrouvez votre énergie naturelle",
      shortDesc:"Une approche naturelle de la santé basée sur l'éducation, la prévention et l'utilisation de cures naturelles pour soutenir votre énergie vitale.",
      longDesc: "La naturopathie est une médecine douce qui considère la personne dans sa globalité — physique, émotionnelle et mentale. Elle repose sur trois piliers : l'éducation (apprendre les règles de la santé), la prévention (adopter une hygiène de vie saine) et la guérison (utiliser des cures naturelles). La naturopathie ne remplace pas la médecine traditionnelle mais l'accompagne.",
      benefits: [
        "Bilan naturopathique complet",
        "Programme alimentaire personnalisé",
        "Conseils en micronutrition",
        "Phytothérapie & aromathérapie",
        "Hygiène de vie globale",
        "Gestion du poids naturelle",
      ],
      indications: ["Fatigue chronique", "Troubles digestifs", "Prise de poids", "Problèmes de peau", "Défenses immunitaires", "Équilibre hormonal"],
      price:    "À partir de 80€ / séance (1h)",
      duration: "1h – 1h30 pour le bilan initial",
      image:    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80&auto=format&fit=crop",
    },
    {
      id:       "sophrologie",
      emoji:    "🧘",
      title:    "Sophrologie",
      tagline:  "L'harmonie corps et esprit",
      shortDesc:"Des techniques de relaxation et d'activation corps-esprit pour promouvoir la sérénité, la confiance en soi et une transformation durable.",
      longDesc: "La sophrologie caycédienne est une science qui s'intéresse à la conscience humaine pour atteindre l'harmonie intérieure. Elle combine des exercices de relaxation dynamique, de visualisation positive et de respiration. Formidable outil de développement personnel, elle permet une véritable transformation de l'individu.",
      benefits: [
        "Gestion du stress et de l'anxiété",
        "Amélioration du sommeil",
        "Préparation mentale (examens, entretiens)",
        "Confiance en soi",
        "Gestion de la douleur",
        "Accompagnement des changements de vie",
      ],
      indications: ["Stress professionnel", "Insomnies", "Anxiété", "Phobies", "Préparation sportive", "Maternité"],
      price:    "À partir de 75€ / séance (1h)",
      duration: "1h par séance",
      image:    "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&q=80&auto=format&fit=crop",
    },
    {
      id:       "emdr",
      emoji:    "👁️",
      title:    "Thérapie EMDR",
      tagline:  "Libérez-vous de vos traumatismes",
      shortDesc:"Une approche thérapeutique innovante pour traiter les traumatismes émotionnels et réduire durablement leur impact sur votre bien-être.",
      longDesc: "L'EMDR (Eye Movement Desensitization and Reprocessing) est une thérapie validée scientifiquement et reconnue par l'OMS. Elle repose sur la stimulation bilatérale alternée (mouvements oculaires, tapotements) pour retraiter les souvenirs traumatiques bloqués. En quelques séances, les émotions négatives associées aux traumatismes peuvent être considérablement réduites.",
      benefits: [
        "Traitement des traumatismes (PTSD)",
        "Désensibilisation des phobies",
        "Traitement du deuil compliqué",
        "Estime de soi et croyances limitantes",
        "Anxiété chronique",
        "Troubles dissociatifs légers",
      ],
      indications: ["Traumatismes passés", "Accidents", "Deuil", "Violences", "Phobies sévères", "PTSD"],
      price:    "À partir de 90€ / séance (1h30)",
      duration: "1h30 par séance",
      image:    "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80&auto=format&fit=crop",
    },
    {
      id:       "coaching",
      emoji:    "🎯",
      title:    "Coaching",
      tagline:  "Révélez tout votre potentiel",
      shortDesc:"Préparation aux grandes écoles, entretiens d'embauche, évolution de carrière. Je vous aide à prendre confiance et à réaliser vos projets.",
      longDesc: "Le coaching est un accompagnement personnalisé visant à améliorer vos compétences, performances et confiance en vous. Que ce soit pour préparer un oral de grande école, un entretien d'embauche ou une prise de poste, je vous apporte les outils pour vous découvrir, vous épanouir et réussir.",
      benefits: [
        "Préparation aux oraux de grandes écoles",
        "Coaching d'entretien d'embauche",
        "Prise de parole en public",
        "Leadership et management",
        "Reconversion professionnelle",
        "Bilan de compétences",
      ],
      indications: ["Étudiants grandes écoles", "Cadres en évolution", "Entrepreneurs", "Personnes en reconversion", "Managers", "Dirigeants"],
      price:    "À partir de 80€ / séance (1h)",
      duration: "1h par séance",
      image:    "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80&auto=format&fit=crop",
    },
  ],

  /* ──────────────────────────────────────────────
   * 9. MOTIFS DE CONSULTATION
   * ────────────────────────────────────────────── */
  motifs: [
    "Stress chronique & burn-out",
    "Troubles du sommeil",
    "Anxiété & angoisses",
    "Phobies & peurs",
    "Troubles alimentaires & poids",
    "Traumatismes émotionnels",
    "Problèmes digestifs & détox",
    "Préparation mentale (concours, examens)",
    "Confiance en soi & épanouissement",
    "Douleurs chroniques",
    "Équilibre hormonal",
    "Maternité & périnatalité",
  ],

  /* ──────────────────────────────────────────────
   * 10. OFFRE ENTREPRISE
   * ────────────────────────────────────────────── */
  enterprise: {
    title:    "Le bien-être au cœur de votre performance",
    subtitle: "Interventions en entreprise pour des équipes plus sereines, plus créatives, plus performantes.",
    description: "Spécialisée dans l'accompagnement des professionnels depuis plus de 16 ans dans le monde corporate, je comprends les enjeux et les pressions du monde de l'entreprise. J'interviens auprès de vos équipes avec des programmes sur-mesure.",
    services: [
      { icon: "🎤", title: "Conférences bien-être", desc: "Sensibilisation sur la gestion du stress, la respiration, l'alimentation saine au travail. Format 1h à 2h." },
      { icon: "🧘", title: "Workshops collectifs", desc: "Ateliers pratiques sophrologie et techniques anti-stress pour groupes de 5 à 20 personnes." },
      { icon: "📋", title: "Programmes sur-mesure", desc: "Accompagnement de longue durée pour la prévention du burn-out et le renforcement de la cohésion." },
      { icon: "🤝", title: "Séances individuelles", desc: "Sessions de coaching ou sophrologie individuelles proposées aux collaborateurs dans vos locaux." },
    ],
    clients: ["PME & Start-ups", "Grands groupes", "Cabinets RH", "Comités d'entreprise"],
    ctaEmail: "contact@glownaturo.com?subject=Demande%20entreprise",
  },

  /* ──────────────────────────────────────────────
   * 11. TÉMOIGNAGES
   * ────────────────────────────────────────────── */
  testimonials: [
    {
      name:    "Marie-Claire D.",
      role:    "Cadre dirigeante",
      initial: "M",
      stars:   5,
      text:    "Elisenda m'a aidée à sortir d'un burn-out sévère. Son approche combinée naturopathie + sophrologie a vraiment fait la différence. Je recommande à 100%.",
    },
    {
      name:    "Thomas R.",
      role:    "Entrepreneur",
      initial: "T",
      stars:   5,
      text:    "Après 3 séances d'EMDR, j'ai enfin pu tourner la page sur un traumatisme qui me hantait depuis des années. Professionnalisme et bienveillance au rendez-vous.",
    },
    {
      name:    "Antoine M.",
      role:    "Étudiant — admis HEC Paris",
      initial: "A",
      stars:   5,
      text:    "Le coaching pour mon oral de grande école a été décisif. Elisenda m'a donné les outils pour prendre confiance et performer le jour J. Admis !",
    },
    {
      name:    "Sophie L.",
      role:    "Professeure",
      initial: "S",
      stars:   5,
      text:    "Mes troubles digestifs chroniques ont disparu en 2 mois grâce au programme naturopathie. Une approche vraiment globale et personnalisée.",
    },
    {
      name:    "Laurent P.",
      role:    "Directeur commercial",
      initial: "L",
      stars:   5,
      text:    "Je dormais à peine 4h par nuit. Après le programme sophrologie, je retrouve enfin un sommeil profond et réparateur. Merci Elisenda !",
    },
    {
      name:    "Céline B.",
      role:    "Infirmière",
      initial: "C",
      stars:   5,
      text:    "En tant que soignante, je pensais connaître les techniques de gestion du stress. Elisenda m'a fait découvrir une dimension que j'ignorais totalement.",
    },
  ],

  /* ──────────────────────────────────────────────
   * 12. PARTENAIRES
   * ────────────────────────────────────────────── */
  partners: [
    // { name: "Nom partenaire", logo: "chemin/vers/logo.png", url: "https://..." },
    // Ajoutez vos partenaires ici
  ],

  /* ──────────────────────────────────────────────
   * 13. ARTICLES DE BLOG
   *     (Ajoutez/modifiez vos articles ici)
   * ────────────────────────────────────────────── */
  blog: [
    {
      slug:     "gestion-stress-quotidien",
      title:    "Le stress et les tensions au quotidien",
      excerpt:  "Le stress est devenu une épidémie silencieuse. Découvrez les mécanismes du stress chronique et les outils naturels pour le désamorcer durablement.",
      date:     "2024-03-15",
      category: "Sophrologie",
      image:    "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80&auto=format&fit=crop",
      readTime: "5 min",
    },
    {
      slug:     "journee-internationale-sommeil",
      title:    "Journée Internationale du Sommeil",
      excerpt:  "33% des Français souffrent de troubles du sommeil. Découvrez comment la sophrologie et la naturopathie peuvent transformer vos nuits.",
      date:     "2024-03-22",
      category: "Naturopathie",
      image:    "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&q=80&auto=format&fit=crop",
      readTime: "4 min",
    },
    {
      slug:     "respiration-source-bien-etre",
      title:    "La respiration : une source de bien-être",
      excerpt:  "Respirer semble anodin — pourtant c'est l'un des outils les plus puissants pour transformer notre état intérieur en quelques secondes.",
      date:     "2024-02-10",
      category: "Sophrologie",
      image:    "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80&auto=format&fit=crop",
      readTime: "6 min",
    },
    {
      slug:     "aider-enfants-emotions",
      title:    "Aider nos enfants et leurs émotions",
      excerpt:  "Les enfants sont des éponges émotionnelles. Comment les accompagner pour qu'ils apprennent à reconnaître et gérer leurs émotions dès le plus jeune âge.",
      date:     "2024-01-20",
      category: "Bien-être",
      image:    "https://images.unsplash.com/photo-1536640712-4d4c36ff0e4e?w=600&q=80&auto=format&fit=crop",
      readTime: "7 min",
    },
    {
      slug:     "flore-intestinale",
      title:    "La flore intestinale : votre second cerveau",
      excerpt:  "80% de notre sérotonine est produite dans l'intestin. Comprendre et chouchouter sa flore intestinale est la base de tout équilibre global.",
      date:     "2023-12-08",
      category: "Naturopathie",
      image:    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80&auto=format&fit=crop",
      readTime: "8 min",
    },
    {
      slug:     "equilibre-acido-basique",
      title:    "L'équilibre acido-basique",
      excerpt:  "Un corps trop acide est un terrain favorable aux maladies. Découvrez comment retrouver un équilibre acido-basique grâce à l'alimentation.",
      date:     "2023-11-15",
      category: "Naturopathie",
      image:    "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80&auto=format&fit=crop",
      readTime: "6 min",
    },
  ],

  /* ──────────────────────────────────────────────
   * 14. FAQ
   * ────────────────────────────────────────────── */
  faq: [
    {
      q: "Comment se déroule une première séance ?",
      a: "La première séance est un bilan approfondi d'1h30. Nous abordons votre histoire, vos habitudes de vie, vos objectifs. À l'issue, je vous propose un programme personnalisé adapté à vos besoins.",
    },
    {
      q: "Les séances sont-elles remboursées ?",
      a: "La naturopathie et la sophrologie ne sont pas remboursées par la Sécurité sociale. Cependant, de nombreuses mutuelles couvrent partiellement ces soins. Renseignez-vous auprès de votre mutuelle.",
    },
    {
      q: "Proposez-vous des séances en visioconférence ?",
      a: "Oui, je propose des séances à distance via Zoom ou Teams pour la sophrologie, l'EMDR et le coaching. La naturopathie nécessite idéalement une première consultation en présentiel.",
    },
    {
      q: "Combien de séances sont nécessaires ?",
      a: "Cela dépend de chaque personne et de l'objectif. En sophrologie, 6 à 8 séances sont généralement suffisantes pour ancrer les techniques. En naturopathie, un suivi sur 3 mois est recommandé.",
    },
    {
      q: "Intervenez-vous pour les enfants et adolescents ?",
      a: "Oui, je prends en charge les enfants à partir de 8 ans et les adolescents pour la sophrologie (gestion des émotions, stress scolaire, phobies). Les parents sont impliqués dans le processus.",
    },
  ],

  /* ──────────────────────────────────────────────
   * 15. SEO — META PAR PAGE
   * ────────────────────────────────────────────── */
  seo: {
    home: {
      title:       "Glow Naturo | Elisenda Philippe — Sophrologue & Naturopathe à Levallois-Perret",
      description: "Elisenda Philippe, sophrologue et naturopathe certifiée à Levallois-Perret (92). Sophrologie, naturopathie, EMDR et coaching. Prenez RDV en ligne.",
    },
    about: {
      title:       "À Propos | Elisenda Philippe — Sophrologue Naturopathe Levallois",
      description: "Découvrez le parcours d'Elisenda Philippe, ex-cadre finance reconvertie en naturopathe et sophrologue certifiée à Levallois-Perret.",
    },
    services: {
      title:       "Mes Services | Sophrologie, Naturopathie, EMDR, Coaching — Glow Naturo",
      description: "4 approches complémentaires pour votre bien-être : naturopathie, sophrologie caycédienne, thérapie EMDR et coaching à Levallois-Perret.",
    },
    contact: {
      title:       "Contact & Rendez-vous | Glow Naturo Levallois-Perret",
      description: "Prenez rendez-vous avec Elisenda Philippe, sophrologue et naturopathe à Levallois-Perret (92300). Consultation en présentiel ou en visio.",
    },
    blog: {
      title:       "Blog Bien-être | Sophrologie, Naturopathie, Gestion du Stress — Glow Naturo",
      description: "Conseils bien-être, techniques de gestion du stress, nutrition naturelle. Le blog d'Elisenda Philippe, naturopathe et sophrologue.",
    },
    enterprise: {
      title:       "Bien-être en Entreprise | Workshops & Sophrologie — Glow Naturo",
      description: "Conférences, workshops et programmes bien-être en entreprise. Prévention du burn-out et gestion du stress pour vos équipes.",
    },
  },

}; // ← Fin de SITE_CONFIG

// Export pour utilisation dans les pages
if (typeof module !== 'undefined') module.exports = SITE_CONFIG;
