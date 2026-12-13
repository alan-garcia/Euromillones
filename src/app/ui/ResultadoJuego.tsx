import { formatearCombinacion, type ResultadoJugada } from '../domain/euromillones';
import { TablaPremios } from './TablaPremios';

interface ResultadoJuegoProps {
  numerosSeleccionados: readonly number[];
  estrellasSeleccionadas: readonly number[];
  numerosGanadores: readonly number[];
  estrellasGanadoras: readonly number[];
  resultado: ResultadoJugada;
  onReiniciar: () => void;
}

export const ResultadoJuego = ({
  numerosSeleccionados,
  estrellasSeleccionadas,
  numerosGanadores,
  estrellasGanadoras,
  resultado,
  onReiniciar,
}: ResultadoJuegoProps) => {
  const aciertos = `${resultado.numerosAcertados} + ${resultado.estrellasAcertadas}`;

  return (
    <div className="acordeon">
      <div className="euromillones-resultado-numeros">
        <div>
          <div className="euromillones-resultado-mis-numeros">
            <div>Mis números 📝</div>
            <span>
              {formatearCombinacion(numerosSeleccionados)} ⭐{' '}
              {formatearCombinacion(estrellasSeleccionadas)}
            </span>
          </div>

          <div className="euromillones-resultado-combinacion-ganadora">
            <div>Combinación ganadora 👑</div>
            <span>
              {formatearCombinacion(numerosGanadores)} ⭐{' '}
              {formatearCombinacion(estrellasGanadoras)}
            </span>
          </div>
        </div>

        <div className="euromillones-resultado-aciertos">
          <span className="euromillones-resultado-aciertos" role="status">
            Has acertado {aciertos}
          </span>
        </div>

        <div className="euromillones-jugar-suerte">
          <button
            type="button"
            className="euromillones-acciones-btn euromillones-reintentar-btn"
            onClick={onReiniciar}
          >
            JUGAR OTRA VEZ
          </button>
        </div>
      </div>

      <TablaPremios categoriaAcertada={resultado.premio?.categoria ?? null} />
    </div>
  );
};
