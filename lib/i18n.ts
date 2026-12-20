export type Lang = 'en' | 'fr'

export const TR: Record<string, { en: string; fr: string }> = {
  tagline: { en: 'Dodge the FUD. Keep the faith.', fr: 'Esquive le FUD. Garde la foi.' },
  start: { en: 'Play', fr: 'Jouer' },
  help: { en: 'How to play', fr: 'Comment jouer' },
  daily: { en: 'Daily challenge', fr: 'Défi du jour' },
  best: { en: 'Best', fr: 'Record' },
  dodge: { en: 'Dodge', fr: 'Esquiver' },
  jump: { en: 'Jump', fr: 'Sauter' },
  space: { en: 'Space', fr: 'Espace' },
  swipe: { en: 'Swipe to dodge', fr: 'Glisse pour esquiver' },
  tap: { en: 'Tap to jump', fr: 'Touchez pour sauter' },
  again: { en: 'Restart', fr: 'Recommencer' },
  menu: { en: 'Menu', fr: 'Menu' },
  saveCard: { en: 'Save card', fr: 'Enregistrer la carte' },
  distance: { en: 'Distance', fr: 'Distance' },
  trader: { en: 'Player', fr: 'Joueur' },
  net: { en: 'Net score', fr: 'Score net' },
  name: { en: 'Handle', fr: 'Pseudo' },
  format: {
    en: 'One course for everyone. Up to 3 cycles. Best net score wins, then distance breaks ties.',
    fr: 'Même tracé pour tous. Jusqu’à 3 cycles. Le meilleur score net compte, puis la distance en cas d’égalité.',
  },
  optin: {
    en: 'Your handle and best in-game score today will be public. Guest records are tied to this browser.',
    fr: 'Ton pseudo et ton meilleur score fictif du jour seront publics. En invité, ton record est lié à ce navigateur.',
  },
  skip: { en: 'Skip', fr: 'Passer' },
  tipGas: { en: 'Tip ETH', fr: 'Don ETH' },
  gasTitle: { en: 'Spare some gas?', fr: 'Un peu de gas ?' },
  gasText: { en: 'Send a tip in ETH.', fr: 'Laisse un pourboire en ETH.' },
  copyGas: { en: 'Copy address', fr: 'Copier l’adresse' },
  tip1: {
    en: 'Dodge red posts. Use the left and right arrow keys.',
    fr: 'Évitez les tweets rouges. Utilisez les flèches gauche et droite.',
  },
  tip2: {
    en: 'Jump over orange barriers. Press Space or the up arrow.',
    fr: 'Sautez les barrières orange. Appuyez sur Espace ou la flèche haut.',
  },
  tip3: {
    en: 'Finish the first 2D section to unlock your power. In 3D, press E or tap the button for 5.5 seconds of automatic dodges. Once per cycle.',
    fr: 'Terminez la première section 2D pour débloquer votre pouvoir. En 3D, appuyez sur E ou sur le bouton pour 5,5 s d’esquive automatique. Une seule utilisation par cycle.',
  },
  tip4: {
    en: 'Every 1,600 m, cash out or risk half your stack for a faster cycle and a multiplier. Recover a life at 800 m.',
    fr: 'Tous les 1 600 m, encaissez ou risquez la moitié de votre stack pour un cycle plus rapide avec un multiplicateur. Récupérez une vie à 800 m.',
  },
  tip5: {
    en: 'In 2D jump over tweets. Double jump to clear high walls or reach the -3 route.',
    fr: 'En 2D, sautez par-dessus les tweets. Double saut pour les grands murs et le niveau supérieur à -3.',
  },
  tip6: {
    en: 'Dodge the beams and red lanes. Market Maker orders move. Jump the whale’s waves.',
    fr: 'Évitez les lasers et les voies rouges. Les faux ordres du Market Maker se déplacent. Sautez les vagues de la baleine.',
  },
}

export function tr(key: string, lang: Lang): string {
  return TR[key]?.[lang] ?? key
}
