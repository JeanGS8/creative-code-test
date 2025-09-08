export const Etnia = {
  BRANCA: 'Branca',
  NEGRA: 'Negra',
  PARDA: 'Parda',
  INDIGENA: 'Indígena',
  AMARELA: 'Amarela',
  OUTRA: 'Outra'
} as const;

export type Etnia = typeof Etnia[keyof typeof Etnia];