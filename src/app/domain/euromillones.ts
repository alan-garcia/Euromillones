import { EuromillonesConfig, tablaPremios, type Premio } from '../config/euromillonesConfig';

export const crearRango = (total: number): number[] =>
  Array.from({ length: total }, (_, indice) => indice + 1);

export const NUMEROS_DISPONIBLES = crearRango(EuromillonesConfig.totalNumeros);
export const ESTRELLAS_DISPONIBLES = crearRango(EuromillonesConfig.totalEstrellas);

const ordenarAscendente = (a: number, b: number): number => a - b;

/**
 * Alterna un valor dentro de una selección.
 * Devuelve "null" cuando se intenta añadir un valor y ya se alcanzó el máximo.
 */
export const alternarSeleccion = (
  seleccion: readonly number[],
  valor: number,
  maximo: number,
): number[] | null => {
  if (seleccion.includes(valor)) {
    return seleccion.filter((item) => item !== valor);
  }

  if (seleccion.length >= maximo) {
    return null;
  }

  return [...seleccion, valor].sort(ordenarAscendente);
};

/** Genera una combinación de valores únicos, ordenados de menor a mayor. */
export const generarCombinacion = (total: number, cantidad: number): number[] => {
  const valores = crearRango(total);

  for (let indice = valores.length - 1; indice > 0; indice -= 1) {
    const aleatorio = Math.floor(Math.random() * (indice + 1));
    [valores[indice], valores[aleatorio]] = [valores[aleatorio], valores[indice]];
  }

  return valores.slice(0, cantidad).sort(ordenarAscendente);
};

const contarAciertos = (seleccion: readonly number[], ganadores: readonly number[]): number => {
  const ganadoresSet = new Set(ganadores);
  return seleccion.filter((valor) => ganadoresSet.has(valor)).length;
};

export interface ResultadoJugada {
  numerosAcertados: number;
  estrellasAcertadas: number;
  premio: Premio | null;
}

export const buscarPremio = (numerosAcertados: number, estrellasAcertadas: number): Premio | null =>
  tablaPremios.find(
    (premio) =>
      premio.numeros === numerosAcertados && premio.estrellas === estrellasAcertadas,
  ) ?? null;

export const evaluarJugada = (
  numeros: readonly number[],
  estrellas: readonly number[],
  numerosGanadores: readonly number[],
  estrellasGanadoras: readonly number[],
): ResultadoJugada => {
  const numerosAcertados = contarAciertos(numeros, numerosGanadores);
  const estrellasAcertadas = contarAciertos(estrellas, estrellasGanadoras);

  return {
    numerosAcertados,
    estrellasAcertadas,
    premio: buscarPremio(numerosAcertados, estrellasAcertadas),
  };
};

export const formatearCombinacion = (valores: readonly number[]): string => valores.join(' - ');
