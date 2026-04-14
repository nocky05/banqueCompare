import type { Bank, PlatformStats, FAQItem } from '@/types';

export const banks: Bank[] = [
  {
    id: 'bni',
    name: 'BNI',
    fullName: 'Banque Nationale d\'Investissement',
    logo: '/logos/bni.png',
    score: 8.8,
    monthlyCost: 4000,
    yearlyCost: 48000,
    features: [
      'Package Salarié (incluant Carte, App, SMS)',
      'Plafond de retrait jusqu\'à 500.000 FCFA / jour',
      'Épargne rémunérée à 3,5%',
      'Comptes professionnels (SARL, SA, EI)'
    ],
    advantages: [
      'Offre packagée transparente (Carte + Application + SMS inclus)',
      'Épargne accessible dès 25.000 FCFA avec un taux attractif de 3,5%',
      'Plafonds de retrait généreux selon revenus (jusqu\'à 500k/jour)',
      'Offres structurées et complètes pour les entreprises (Frais SARL à 9.500 FCFA/mois)'
    ],
    disadvantages: [
      'Gros formalisme KYC pour les sociétés (20 documents requis)',
      'Versement initial obligatoire (50.000 FCFA pour non-salarié)'
    ],
    appRating: 4.2,
    cardTypes: [
      { name: 'Carte BNI Standard', monthlyFee: 0, type: 'visa', level: 'classic' }
    ],
    fees: {
      accountMaintenance: 4000,
      cardFee: 0,
      withdrawalSameNetwork: 0,
      withdrawalOtherNetwork: 500,
      transferNational: 0,
      transferInternational: 5000,
      cardPayment: 0
    },
    services: {
      freeWithdrawalsPerMonth: 4,
      customerServiceHours: '8h-16h du lundi au vendredi',
      hasMobileApp: true,
      hasOnlineBanking: true,
      hasSavingsAccount: true,
      hasLoanProducts: true
    },
    reviews: []
  },
  {
    id: 'bicici',
    name: 'BICICI',
    fullName: 'Banque Internationale pour le Commerce et l\'Industrie (BICICI)',
    logo: '/logos/bicici.png',
    score: 8.8,
    monthlyCost: 1500,
    yearlyCost: 18000,
    features: [
      'Forfaits Particuliers attractifs (1.500 à 3.000 FCFA/mois)',
      'Épargne à 3,5% HT sans frais de gestion (jusqu\'à 10M FCFA)',
      'Accompagnement Corporate/PME très poussé (Trade Finance)',
      'Conditions d\'ouverture souples (CIE < 6 mois)'
    ],
    advantages: [
      'Dépôt initial très bas pour les SA/SARL (250.000 FCFA contre 1M ou 2M ailleurs)',
      'Souplesse administrative : justificatif de domicile accepté jusqu\'à 6 mois',
      'Forfaits particuliers abaissés à partir de 1.500 FCFA/mois',
      'Forte expertise "Trade Finance" idéale pour un side business évolutif'
    ],
    disadvantages: [
      'Taux d\'épargne annoncé Hors Taxes (HT)',
      'Application moins centrée "startup" que les néobanques'
    ],
    appRating: 4.0,
    cardTypes: [
      { name: 'Carte Bleue Internationale', monthlyFee: 0, type: 'visa', level: 'classic' }
    ],
    fees: {
      accountMaintenance: 1500,
      cardFee: 0,
      withdrawalSameNetwork: 0,
      withdrawalOtherNetwork: 500,
      transferNational: 0,
      transferInternational: 5500,
      cardPayment: 0
    },
    services: {
      freeWithdrawalsPerMonth: 4,
      customerServiceHours: '8h-16h du lundi au vendredi',
      hasMobileApp: true,
      hasOnlineBanking: true,
      hasSavingsAccount: true,
      hasLoanProducts: true
    },
    reviews: [
      {
        id: '1',
        author: 'Marc D.',
        rating: 5,
        comment: 'Idéal pour créer sa SARL rapidement. Le dépôt initial de 250k est un gros soulagement pour démarrer.',
        date: '2024-02-15',
        memberSince: '2023'
      }
    ],
    isRecommended: true
  },
  {
    id: 'nsia',
    name: 'NSIA Banque',
    fullName: 'NSIA Banque Côte d\'Ivoire',
    logo: '/logos/nsia.png',
    score: 9.0,
    monthlyCost: 1500,
    yearlyCost: 18000,
    features: [
      'Packs salariés abordables (dès 1.500 FCFA/mois)',
      'Plan Épargne Crédit (PEC) rémunéré à 3,5% HT (36-60 mois)',
      'Accompagnement PME / transition "Side Business"',
      'Possibilité d\'avance sur épargne à taux préférentiel'
    ],
    advantages: [
      'Frais d\'entrée très bas pour les particuliers (Packs dès 1.500 FCFA)',
      'Frais de tenue sur livrets d\'épargne gratuits',
      'Idéal pour pivoter d\'employé vers side business avec l\'accompagnement PEC',
      'Cartes prépayées "My Crystal" avec application biométrique'
    ],
    disadvantages: [
      'Dépôt initial très élevé pour les Sociétés (SARL: 500k, SA/SNC: 2 Millions)',
      'Assurance moyen de paiement obligatoire sur le compte épargne standard',
      'Lourdeur documentaire pour l\'ouverture de compte professionnel'
    ],
    appRating: 4.4,
    cardTypes: [
      { name: 'Carte Saphir (VISA)', monthlyFee: 0, type: 'visa', level: 'classic' },
      { name: 'Carte Crystal (Prépayée)', monthlyFee: 500, type: 'visa', level: 'classic' }
    ],
    fees: {
      accountMaintenance: 1500,
      cardFee: 0,
      withdrawalSameNetwork: 0,
      withdrawalOtherNetwork: 500,
      transferNational: 0,
      transferInternational: 5500,
      cardPayment: 0
    },
    services: {
      freeWithdrawalsPerMonth: 6,
      customerServiceHours: 'Support Client: 80 200 800',
      hasMobileApp: true,
      hasOnlineBanking: true,
      hasSavingsAccount: true,
      hasLoanProducts: true
    },
    reviews: [
      {
        id: '3',
        author: 'Jean-Paul M.',
        rating: 5,
        comment: 'Le service Bank To Wallet vers Orange Money est hyper pratique. L\'application My Crystal est propre.',
        date: '2024-03-01',
        memberSince: '2020'
      }
    ]
  },
  {
    id: 'sgci',
    name: 'SGCI',
    fullName: 'Société Générale Côte d\'Ivoire',
    logo: '/logos/sgci.png',
    score: 9.2,
    monthlyCost: 900,
    yearlyCost: 10800,
    features: [
      'Compte Eco imbattable à 900 FCFA HT/mois',
      'Packs chèques standards (2.350 - 4.950 FCFA/mois)',
      'Épargne très performante (DAT jusqu\'à ~5,10%)',
      'Livrets d\'épargne 100% sans frais de tenue'
    ],
    advantages: [
      'Point d\'entrée exceptionnel avec le Compte Eco (900 FCFA), extrêmement compétitif',
      'Rendement des DAT (Dépôt à Terme) jusqu\'à 5,10% (très rare)',
      'Packs complets avec paliers clairs selon le salaire moyen',
      'Excellente pour la constitution d\'une épargne projet (PEL)'
    ],
    disadvantages: [
      'Compte Eco assujetti à une commission de mouvement (5‰ au-delà de 200k FCFA)',
      'Exigences strictes : Cachet d\'entrée de moins de 3 mois pour les étrangers',
      'Versement initial obligatoire de 50.000 FCFA pour ouvrir un compte épargne classique'
    ],
    appRating: 4.1,
    cardTypes: [
      { name: 'VISA Eco / Horizon', monthlyFee: 0, type: 'visa', level: 'classic' },
      { name: 'VISA Classic', monthlyFee: 0, type: 'visa', level: 'classic' },
      { name: 'VISA Premier', monthlyFee: 0, type: 'visa', level: 'gold' },
      { name: 'VISA Platinum / Infinite', monthlyFee: 14583, type: 'visa', level: 'platinum' }
    ],
    fees: {
      accountMaintenance: 900,
      cardFee: 0,
      withdrawalSameNetwork: 0,
      withdrawalOtherNetwork: 600,
      transferNational: 0,
      transferInternational: 6000,
      cardPayment: 0
    },
    services: {
      freeWithdrawalsPerMonth: 4,
      customerServiceHours: '05 86 10 28 27 - 27 22 52 67 43',
      hasMobileApp: true,
      hasOnlineBanking: true,
      hasSavingsAccount: true,
      hasLoanProducts: true
    },
    reviews: [
      {
        id: '4',
        author: 'Marie L.',
        rating: 4,
        comment: 'Banque très solide avec d\'excellentes cartes Premium. Par contre, les frais des Packs Classic piquent un peu chaque mois.',
        date: '2024-02-10',
        memberSince: '2019'
      }
    ]
  },
  {
    id: 'bdu',
    name: 'BDU-CI',
    fullName: 'Banque de l\'Union - Côte d\'Ivoire',
    logo: '/logos/bdu.png',
    score: 8.7,
    monthlyCost: 3300,
    yearlyCost: 39600,
    features: [
      'Tarif Fonctionnaire imbattable (1.100 FCFA/mois)',
      'Tarif privé et commerçants à 3.300 FCFA/mois',
      'Forfait Pro Unique (EI, SARL, SA) à 11.000 FCFA/mois',
      'Services experts Ambassades et Organisations'
    ],
    advantages: [
      'L\'offre la moins chère du marché pour les Fonctionnaires / Corps habillés (1.100 F)',
      'Tarification claire pour les sociétés et professions libérales (11.000 F tout compris)',
      'Accompagnement VIP dédié aux Ambassades et ONG Internationales',
      'Application BDU Mobile complète (Mails intégrés, virements, devises)'
    ],
    disadvantages: [
      'Le forfait entreprise (11.000 F) s\'applique même aux petites Entreprises Individuelles (EI)',
      'Dossier très strict et complexe pour les Associations et Mutuelles'
    ],
    appRating: 4.2,
    cardTypes: [
      { name: 'Carte Classique', monthlyFee: 0, type: 'visa', level: 'classic' }
    ],
    fees: {
      accountMaintenance: 3300,
      cardFee: 0,
      withdrawalSameNetwork: 0,
      withdrawalOtherNetwork: 500,
      transferNational: 0,
      transferInternational: 5000,
      cardPayment: 0
    },
    services: {
      freeWithdrawalsPerMonth: 4,
      customerServiceHours: 'Lundi au Vendredi',
      hasMobileApp: true,
      hasOnlineBanking: true,
      hasSavingsAccount: true,
      hasLoanProducts: true
    },
    reviews: [
      {
        id: '5',
        author: 'Kouassi P.',
        rating: 5,
        comment: 'En tant que fonctionnaire, je ne paie que 1100 F par mois. Absolument imbattable !',
        date: '2024-03-12',
        memberSince: '2022'
      }
    ]
  },
  {
    id: 'coris',
    name: 'Coris Bank',
    fullName: 'Coris Bank International',
    logo: '/logos/coris.png',
    score: 8.8,
    monthlyCost: 3500,
    yearlyCost: 42000,
    features: [
      'Compte Salarié attractif (3.500 FCFA HT)',
      'Épargne Prestige à taux exceptionnel (5%)',
      'Épargne "Taloklama" à destination des femmes (3,75%)',
      'Gestion Professionnelle et Associative'
    ],
    advantages: [
      'Des rendements d\'épargne parmi les meilleurs du marché (5% Prestige, 3.75% Taloklama)',
      'Valorisation de l\'entreprenariat féminin avec des produits dédiés',
      'Tarification préférentielle pour la domiciliation de salaire (3.500 FCFA HT)',
      'Souplesse administrative (récépissé ONECI accepté en attente de CNI)'
    ],
    disadvantages: [
      'Tous les frais de tenue de compte sont annoncés en Hors Taxes (HT)',
      'Coût mensuel punitif pour les Entreprises Individuelles (12.000 F) et les SARL/SA et Associations (15.000 F)'
    ],
    appRating: 4.1,
    cardTypes: [
      { name: 'Carte Bancaire Standard', monthlyFee: 0, type: 'visa', level: 'classic' }
    ],
    fees: {
      accountMaintenance: 3500,
      cardFee: 0,
      withdrawalSameNetwork: 0,
      withdrawalOtherNetwork: 500,
      transferNational: 0,
      transferInternational: 5500,
      cardPayment: 0
    },
    services: {
      freeWithdrawalsPerMonth: 4,
      customerServiceHours: 'Lundi au Vendredi',
      hasMobileApp: true,
      hasOnlineBanking: true,
      hasSavingsAccount: true,
      hasLoanProducts: true
    },
    reviews: [
      {
        id: '6',
        author: 'Aïcha T.',
        rating: 5,
        comment: 'J\'ai ouvert une épargne Taloklama réservée aux femmes, le taux à 3,75% est imbattable. Très satisfaite.',
        date: '2024-03-25',
        memberSince: '2022'
      }
    ]
  },
  {
    id: 'orabanka',
    name: 'Orange Bank',
    fullName: 'Orange Bank Africa',
    logo: '/logos/orange.png',
    score: 9.5,
    monthlyCost: 0,
    yearlyCost: 0,
    features: [
      'Banque 100% Digitale via Orange Money',
      'Épargne Tik Tak dès 1 FCFA (3,5% HT rémunéré mensuellement)',
      'Prêt Tik Tak INSTANTANÉ de 5.000 F à 1.000.000 F',
      'Frais de tenue de compte extrêmement bas (O à 2.400 F)'
    ],
    advantages: [
      'C\'est la meilleure option pour un profil digital, e-commerçant ou salarié avec un "Side Business"',
      'Décaissement de micro-crédits (Tik Tak) instantané, parfait pour du fond de roulement',
      'Les intérêts de l\'épargne sont crédités chaque mois, pas chaque semestre',
      'Aucun déplacement en agence, zéro file d\'attente'
    ],
    disadvantages: [
      'Gamme de services restreinte (Pas de gros investissements en bourse, pas de trade finance lourd)',
      'Limité par l\'écosystème Orange (nécessite une puce Orange)',
      'Les prêts au-delà d\'un million de FCFA ne sont pas possibles via ce dispositif'
    ],
    appRating: 4.8,
    cardTypes: [
      { name: 'Carte Virtuelle', monthlyFee: 0, type: 'visa', level: 'classic' }
    ],
    fees: {
      accountMaintenance: 0,
      cardFee: 0,
      withdrawalSameNetwork: 0,
      withdrawalOtherNetwork: 500,
      transferNational: 0,
      transferInternational: 5000,
      cardPayment: 0
    },
    services: {
      freeWithdrawalsPerMonth: 0,
      customerServiceHours: 'Digital 24h/7',
      hasMobileApp: true,
      hasOnlineBanking: true,
      hasSavingsAccount: true,
      hasLoanProducts: true
    },
    reviews: [
      {
        id: '7',
        author: 'Fabrice D.',
        rating: 5,
        comment: 'J\'ai un petit business de livraison. Pouvoir emprunter 250.000 F instantanément c\'est magique !',
        date: '2024-03-30',
        memberSince: '2023'
      }
    ]
  },
  {
    id: 'ecobank',
    name: 'Ecobank',
    fullName: 'Ecobank Côte d\'Ivoire',
    logo: '/logos/ecobank.png',
    score: 7.8,
    monthlyCost: 4500,
    yearlyCost: 54000,
    features: [
      'Présence dans 33 pays africains',
      'Réseau le plus étendu d\'Afrique',
      'Services transfrontaliers',
      'Application mobile moderne'
    ],
    advantages: [
      'Présence dans 33 pays africains',
      'Réseau le plus étendu du continent',
      'Services transfrontaliers facilités',
      'Application mobile moderne et intuitive',
      'Carte Xpress pour les jeunes'
    ],
    disadvantages: [
      'Frais de tenue de compte moyens',
      'Service client parfois lent',
      'Attente en agence'
    ],
    appRating: 4.1,
    cardTypes: [
      { name: 'Visa Classic', monthlyFee: 1700, type: 'visa', level: 'classic' },
      { name: 'Visa Gold', monthlyFee: 4200, type: 'visa', level: 'gold' },
      { name: 'Xpress Card', monthlyFee: 800, type: 'verve', level: 'classic' }
    ],
    fees: {
      accountMaintenance: 2000,
      cardFee: 1700,
      withdrawalSameNetwork: 0,
      withdrawalOtherNetwork: 550,
      transferNational: 0,
      transferInternational: 5500,
      cardPayment: 0
    },
    services: {
      freeWithdrawalsPerMonth: 5,
      customerServiceHours: '8h-17h du lundi au vendredi',
      hasMobileApp: true,
      hasOnlineBanking: true,
      hasSavingsAccount: true,
      hasLoanProducts: true
    },
    reviews: [
      {
        id: '8',
        author: 'Yves K.',
        rating: 4,
        comment: 'Excellente couverture africaine. L\'appli est vraiment bien faite.',
        date: '2024-02-20',
        memberSince: '2021'
      }
    ]
  },
  {
    id: 'sib',
    name: 'SIB',
    fullName: 'Société Ivoirienne de Banque',
    logo: '/logos/sib.png',
    score: 8.6,
    monthlyCost: 4000,
    yearlyCost: 48000,
    features: [
      'Packs Salariés gradueux (4.000 ou 6.000 FCFA)',
      'Pack CLUB VIP à 10.000 FCFA avec assurances',
      'Pack TPME très complet (Assurances Multirisques 1.8M)',
      'Épargne retraite et Plan Éducation performants (jusqu\'à ~4.38%)'
    ],
    advantages: [
      'Superbe flexibilité pour les particuliers : Dépôt minimum de 15.000 F seulement',
      'Excellents produits d\'épargne ciblée (Plan Éducation, Age d\'Or Retraite) avec forte revalorisation',
      'Pack CLUB ultra complet (découvert optionnel de 30%, assurance décès, remplacement de carte sans frais)',
      'Dépôt initial intéressant pour les EI, SCI et Associations (300.000 FCFA)'
    ],
    disadvantages: [
      'Le rendement de l\'épargne de base est annoncé en Hors Taxes (3.5% HT)',
      'Un versement initial extrêmement lourd pour une SARL ou SA (1.000.000 F obligatoires dont 500k bloqués)'
    ],
    appRating: 4.1,
    cardTypes: [
      { name: 'Carte CIEA (Standard)', monthlyFee: 0, type: 'visa', level: 'classic' },
      { name: 'Visa Gold', monthlyFee: 0, type: 'visa', level: 'gold' },
      { name: 'Visa Elite Corporate', monthlyFee: 0, type: 'visa', level: 'platinum' }
    ],
    fees: {
      accountMaintenance: 4000,
      cardFee: 0,
      withdrawalSameNetwork: 0,
      withdrawalOtherNetwork: 500,
      transferNational: 0,
      transferInternational: 5500,
      cardPayment: 0
    },
    services: {
      freeWithdrawalsPerMonth: 4,
      customerServiceHours: 'Lundi au Vendredi',
      hasMobileApp: true,
      hasOnlineBanking: true,
      hasSavingsAccount: true,
      hasLoanProducts: true
    },
    reviews: [
      {
        id: '9',
        author: 'Ange K.',
        rating: 5,
        comment: 'Le Plan Education est fantastique avec un vrai historique de rendement. Et pour un particulier, ouvrir un compte avec juste 15.000 F c\'est très humain.',
        date: '2024-03-22',
        memberSince: '2021'
      }
    ]
  }
];

export const platformStats: PlatformStats = {
  banksCount: 15,
  usersCount: '50K+',
  savingsTotal: '25M+',
  averageRating: 4.8
};

export const faqItems: FAQItem[] = [
  {
    question: 'Comment sont calculés les scores ?',
    answer: 'Les scores sont calculés sur la base de plus de 50 critères objectifs incluant les frais bancaires, la qualité des services, les avis des utilisateurs, la disponibilité du service client, et les fonctionnalités de l\'application mobile. Chaque critère est pondéré selon son importance pour votre profil spécifique.'
  },
  {
    question: 'Mes données sont-elles sécurisées ?',
    answer: 'Absolument. Nous ne stockons aucune donnée bancaire sensible. Seules les informations de profil générales (type d\'utilisateur, revenus approximatifs) sont utilisées pour personnaliser les recommandations. Vos données ne sont jamais vendues à des tiers.'
  },
  {
    question: 'Puis-je ouvrir un compte directement depuis l\'app ?',
    answer: 'Non, BanqueCompare n\'est pas une banque. Nous vous redirigeons vers le site officiel de la banque recommandée où vous pourrez ouvrir votre compte en toute sécurité. Nous pouvons recevoir une commission si vous ouvrez un compte via notre lien, sans aucun impact sur votre tarif.'
  },
  {
    question: 'Les tarifs sont-ils à jour ?',
    answer: 'Nous mettons à jour nos grilles tarifaires mensuellement. Cependant, les banques peuvent modifier leurs tarifs sans préavis. Nous vous recommandons de toujours vérifier les tarifs en vigueur directement auprès de la banque avant d\'ouvrir un compte.'
  },
  {
    question: 'Pourquoi utiliser BanqueCompare plutôt que de comparer moi-même ?',
    answer: 'Comparer les banques manuellement prend des heures et les tarifs sont souvent difficiles à trouver ou à comparer. Notre algorithme analyse automatiquement tous les critères importants pour votre profil et vous donne une recommandation personnalisée en 2 minutes.'
  },
  {
    question: 'Le service est-il vraiment gratuit ?',
    answer: 'Oui, 100% gratuit pour les utilisateurs. Notre modèle économique repose sur les partenariats avec les banques : nous recevons une commission lorsqu\'un utilisateur ouvre un compte via notre plateforme, sans aucun coût supplémentaire pour vous.'
  }
];

export const testimonials = [
  {
    id: '1',
    name: 'Koffi A.',
    role: 'Salarié à Abidjan',
    content: 'J\'ai économisé 18 000 FCFA la première année ! L\'application m\'a recommandé BCI alors que j\'étais chez SGBC depuis 5 ans. Je ne regrette pas le changement.',
    rating: 5,
    savings: '18 000 FCFA/an'
  },
  {
    id: '2',
    name: 'Aïcha M.',
    role: 'Étudiante à Bouaké',
    content: 'En tant qu\'étudiante, chaque franc compte. BanqueCompare m\'a aidée à trouver un compte gratuit avec des retraits gratuits. Merci !',
    rating: 5,
    savings: '12 000 FCFA/an'
  },
  {
    id: '3',
    name: 'Marc D.',
    role: 'Entrepreneur, PME',
    content: 'J\'ai pu comparer les offres pro et choisir la banque la plus adaptée à ma structure. Le comparateur m\'a fait gagner beaucoup de temps.',
    rating: 4,
    savings: '45 000 FCFA/an'
  }
];

export const howItWorksSteps = [
  {
    id: 1,
    icon: 'FileText',
    title: 'Décrivez votre profil',
    description: 'Répondez à quelques questions sur votre situation et vos besoins bancaires (2 minutes)',
    duration: '2 min'
  },
  {
    id: 2,
    icon: 'Calculator',
    title: 'Notre algorithme analyse',
    description: 'Nous comparons automatiquement toutes les banques selon vos critères personnels',
    duration: 'Instantané'
  },
  {
    id: 3,
    icon: 'Target',
    title: 'Recevez votre recommandation',
    description: 'Obtenez la banque la mieux adaptée à votre profil avec une explication détaillée',
    duration: 'Immédiat'
  },
  {
    id: 4,
    icon: 'Rocket',
    title: 'Ouvrez votre compte',
    description: 'Redirection sécurisée vers la banque recommandée pour ouvrir votre compte',
    duration: '10 min'
  }
];

export const usageOptions = [
  { id: 'retraits', label: 'Retraits d\'espèces fréquents', description: 'Plus de 4 fois par mois' },
  { id: 'virements', label: 'Virements réguliers', description: 'Salaire, factures...' },
  { id: 'international', label: 'Paiements internationaux', description: 'Achats en ligne à l\'étranger' },
  { id: 'epargne', label: 'Épargne', description: 'Mise de côté régulière' },
  { id: 'credit', label: 'Crédit / Prêt', description: 'Projet à financer' },
  { id: 'business', label: 'Opérations professionnelles', description: 'Pour entrepreneurs' }
];

export const objectifOptions = [
  { id: 'reduire-frais', label: 'Réduire mes frais bancaires' },
  { id: 'meilleure-app', label: 'Avoir une meilleure application mobile' },
  { id: 'service-client', label: 'Bénéficier d\'un meilleur service client' },
  { id: 'services-premium', label: 'Services premium (conseiller, assurances...)' },
  { id: 'projet-credit', label: 'Préparer un projet (crédit, épargne...)' },
  { id: 'international', label: 'Faciliter les opérations internationales' }
];
