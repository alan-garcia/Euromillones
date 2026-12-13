export const EuromillonesConfig = {
  totalNumeros: 50,
  totalEstrellas: 12,
  numerosValidos: 5,
  estrellasValidas: 2,
} as const;

export interface Premio {
  categoria: number;
  numeros: number;
  estrellas: number;
  importe: string;
}

export const tablaPremios: readonly Premio[] = [
  { categoria: 1, numeros: 5, estrellas: 2, importe: 'To the moon 🚀' },
  { categoria: 2, numeros: 5, estrellas: 1, importe: '461.186,22 €' },
  { categoria: 3, numeros: 5, estrellas: 0, importe: '21.557,46 €' },
  { categoria: 4, numeros: 4, estrellas: 2, importe: '1.017,37 €' },
  { categoria: 5, numeros: 4, estrellas: 1, importe: '138,36 €' },
  { categoria: 6, numeros: 4, estrellas: 0, importe: '51,72 €' },
  { categoria: 7, numeros: 3, estrellas: 2, importe: '49,99 €' },
  { categoria: 8, numeros: 2, estrellas: 2, importe: '11,35 €' },
  { categoria: 9, numeros: 3, estrellas: 1, importe: '11,15 €' },
  { categoria: 10, numeros: 3, estrellas: 0, importe: '10,38 €' },
  { categoria: 11, numeros: 1, estrellas: 2, importe: '5,27 €' },
  { categoria: 12, numeros: 2, estrellas: 1, importe: '5,03 €' },
  { categoria: 13, numeros: 2, estrellas: 0, importe: '4,14 €' },
];
