import { useCallback, useEffect, useMemo, useReducer } from 'react';
import { EuromillonesConfig } from '../config/euromillonesConfig';
import {
  alternarSeleccion,
  evaluarJugada,
  generarCombinacion,
  type ResultadoJugada,
} from '../domain/euromillones';
import { notificacion } from '../infra/notifications';

interface Aviso {
  titulo: string;
  mensaje: string;
}

interface EstadoJuego {
  numerosSeleccionados: number[];
  estrellasSeleccionadas: number[];
  numerosGanadores: number[];
  estrellasGanadoras: number[];
  aviso: Aviso | null;
}

type AccionJuego =
  | { tipo: 'alternarNumero'; numero: number }
  | { tipo: 'alternarEstrella'; estrella: number }
  | { tipo: 'iniciar'; numeros: number[]; estrellas: number[] }
  | { tipo: 'reiniciar' }
  | { tipo: 'avisar'; aviso: Aviso };

export interface Juego {
  numerosSeleccionados: readonly number[];
  estrellasSeleccionadas: readonly number[];
  numerosGanadores: readonly number[];
  estrellasGanadoras: readonly number[];
  juegoIniciado: boolean;
  resultado: ResultadoJugada | null;
}

export interface AccionesJuego {
  alternarNumero: (numero: number) => void;
  alternarEstrella: (estrella: number) => void;
  jugar: () => void;
  reiniciar: () => void;
}

const estadoInicial: EstadoJuego = {
  numerosSeleccionados: [],
  estrellasSeleccionadas: [],
  numerosGanadores: [],
  estrellasGanadoras: [],
  aviso: null,
};

const avisoLimiteNumeros: Aviso = {
  titulo: '¡Cuidado!',
  mensaje: `Solo puedes seleccionar ${EuromillonesConfig.numerosValidos} números. Para rectificar, haz clic en un número ya seleccionado.`,
};

const avisoLimiteEstrellas: Aviso = {
  titulo: '¡Cuidado!',
  mensaje: `Solo puedes seleccionar ${EuromillonesConfig.estrellasValidas} estrellas. Para rectificar, haz clic en una estrella ya seleccionada.`,
};

const avisoSeleccionIncompleta: Aviso = {
  titulo: '¡Cuidado!',
  mensaje: `Tienes que seleccionar obligatoriamente ${EuromillonesConfig.numerosValidos} números y ${EuromillonesConfig.estrellasValidas} estrellas.`,
};

const reducer = (estado: EstadoJuego, accion: AccionJuego): EstadoJuego => {
  switch (accion.tipo) {
    case 'alternarNumero': {
      const seleccion = alternarSeleccion(
        estado.numerosSeleccionados,
        accion.numero,
        EuromillonesConfig.numerosValidos,
      );

      if (seleccion === null) {
        return { ...estado, aviso: { ...avisoLimiteNumeros } };
      }

      return { ...estado, numerosSeleccionados: seleccion };
    }

    case 'alternarEstrella': {
      const seleccion = alternarSeleccion(
        estado.estrellasSeleccionadas,
        accion.estrella,
        EuromillonesConfig.estrellasValidas,
      );

      if (seleccion === null) {
        return { ...estado, aviso: { ...avisoLimiteEstrellas } };
      }

      return { ...estado, estrellasSeleccionadas: seleccion };
    }

    case 'iniciar':
      return {
        ...estado,
        numerosGanadores: accion.numeros,
        estrellasGanadoras: accion.estrellas,
        aviso: null,
      };

    case 'reiniciar':
      return estadoInicial;

    case 'avisar':
      return { ...estado, aviso: { ...accion.aviso } };
  }
};

export const useEuromillonesGame = (): { juego: Juego; acciones: AccionesJuego } => {
  const [estado, dispatch] = useReducer(reducer, estadoInicial);

  useEffect(() => {
    if (estado.aviso) {
      notificacion.warn(estado.aviso.titulo, estado.aviso.mensaje);
    }
  }, [estado.aviso]);

  const juegoIniciado = estado.numerosGanadores.length > 0;

  const resultado = useMemo<ResultadoJugada | null>(() => {
    if (!juegoIniciado) {
      return null;
    }

    return evaluarJugada(
      estado.numerosSeleccionados,
      estado.estrellasSeleccionadas,
      estado.numerosGanadores,
      estado.estrellasGanadoras,
    );
  }, [
    estado.estrellasGanadoras,
    estado.estrellasSeleccionadas,
    estado.numerosGanadores,
    estado.numerosSeleccionados,
    juegoIniciado,
  ]);

  const alternarNumero = useCallback((numero: number) => {
    dispatch({ tipo: 'alternarNumero', numero });
  }, []);

  const alternarEstrella = useCallback((estrella: number) => {
    dispatch({ tipo: 'alternarEstrella', estrella });
  }, []);

  const jugar = useCallback(() => {
    const seleccionCompleta =
      estado.numerosSeleccionados.length === EuromillonesConfig.numerosValidos &&
      estado.estrellasSeleccionadas.length === EuromillonesConfig.estrellasValidas;

    if (!seleccionCompleta) {
      dispatch({ tipo: 'avisar', aviso: avisoSeleccionIncompleta });
      return;
    }

    dispatch({
      tipo: 'iniciar',
      numeros: generarCombinacion(
        EuromillonesConfig.totalNumeros,
        EuromillonesConfig.numerosValidos,
      ),
      estrellas: generarCombinacion(
        EuromillonesConfig.totalEstrellas,
        EuromillonesConfig.estrellasValidas,
      ),
    });
  }, [estado.estrellasSeleccionadas.length, estado.numerosSeleccionados.length]);

  const reiniciar = useCallback(() => {
    dispatch({ tipo: 'reiniciar' });
  }, []);

  return {
    juego: {
      numerosSeleccionados: estado.numerosSeleccionados,
      estrellasSeleccionadas: estado.estrellasSeleccionadas,
      numerosGanadores: estado.numerosGanadores,
      estrellasGanadoras: estado.estrellasGanadoras,
      juegoIniciado,
      resultado,
    },
    acciones: {
      alternarNumero,
      alternarEstrella,
      jugar,
      reiniciar,
    },
  };
};
