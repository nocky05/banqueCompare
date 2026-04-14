export interface MobileMoneyProvider {
  id: string;
  name: string;
  logo: string;
  transferFee: string;
  withdrawalFee: string;
  cashInFee: string;
  paliers?: { min: number; max: number; fee: number }[];
  advantages: string[];
}

export const mobileMoneyProviders: MobileMoneyProvider[] = [
  {
    id: 'wave',
    name: 'Wave',
    logo: '/mobile-money/wave.png',
    transferFee: '1%',
    withdrawalFee: '0%',
    cashInFee: '0%',
    advantages: [
        'Frais de transfert fixes de 1%',
        'Retraits gratuits',
        'Application ultra-rapide et fiable',
        'Paiement de factures sans frais'
    ]
  },
  {
    id: 'orange-money',
    name: 'Orange Money (OM)',
    logo: '/mobile-money/orange.png',
    transferFee: 'Paliers',
    withdrawalFee: 'Paliers',
    cashInFee: '0%',
    paliers: [
        { min: 0, max: 500, fee: 0 },
        { min: 501, max: 2000, fee: 20 },
        { min: 2001, max: 5000, fee: 50 },
        { min: 5001, max: 10000, fee: 100 },
        { min: 10001, max: 20000, fee: 200 },
        { min: 20001, max: 50000, fee: 500 },
        { min: 50001, max: 100000, fee: 1000 },
        { min: 100001, max: 500000, fee: 2500 }
    ],
    advantages: [
        'Réseau d\'agents le plus vaste (partout en CI)',
        'Intégration parfaite avec Orange Bank',
        'Paiement marchand très répandu',
        'Passes data et crédit mobile'
    ]
  },
  {
    id: 'mtn-momo',
    name: 'MTN MoMo',
    logo: '/mobile-money/mtn.png',
    transferFee: 'Paliers',
    withdrawalFee: 'Paliers',
    cashInFee: '0%',
    paliers: [
        { min: 0, max: 500, fee: 0 },
        { min: 501, max: 2000, fee: 25 },
        { min: 2001, max: 5000, fee: 60 },
        { min: 5001, max: 10000, fee: 120 },
        { min: 10001, max: 20000, fee: 240 },
        { min: 20001, max: 50000, fee: 600 },
        { min: 50001, max: 100000, fee: 1200 },
        { min: 100001, max: 500000, fee: 3000 }
    ],
    advantages: [
        'Commissions d\'agents attractives',
        'Services financiers poussés (MoMo Advance)',
        'Bonne intégration e-commerce',
        'Bonus crédit réguliers'
    ]
  }
];
