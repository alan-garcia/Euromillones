import { ESTRELLAS_DISPONIBLES, NUMEROS_DISPONIBLES } from '../domain/euromillones';
import type { AccionesJuego, Juego } from '../hooks/useEuromillonesGame';
import { Casilla } from './Casilla';
import { ResultadoJuego } from './ResultadoJuego';

interface SeccionJuegoProps {
  abierta: boolean;
  juego: Juego;
  acciones: AccionesJuego;
}

export const SeccionJuego = ({ abierta, juego, acciones }: SeccionJuegoProps) => (
  <section
    id="euromillones-jugar"
    className={abierta ? 'jugar' : undefined}
    aria-hidden={!abierta}
    inert={!abierta}
  >
    <header className="acordeon">
      <div className="euromillones-jugar-container">
        <h3>Números</h3>
        <Casilla
          items={NUMEROS_DISPONIBLES}
          seleccionados={juego.numerosSeleccionados}
          onToggle={acciones.alternarNumero}
          disabled={juego.juegoIniciado}
          ariaLabel="Selecciona 5 números"
        />
      </div>

      <div className="euromillones-jugar-estrellas">
        <h3>Estrellas ⭐</h3>
        <Casilla
          items={ESTRELLAS_DISPONIBLES}
          seleccionados={juego.estrellasSeleccionadas}
          onToggle={acciones.alternarEstrella}
          disabled={juego.juegoIniciado}
          ariaLabel="Selecciona 2 estrellas"
        />
      </div>

      {!juego.juegoIniciado && (
        <div className="euromillones-jugar-suerte">
          <button
            type="button"
            className="euromillones-acciones-btn euromillones-suerte-btn"
            onClick={acciones.jugar}
          >
            ¡PROBAR SUERTE!
          </button>
        </div>
      )}

      <div
        id="euromillones-resultado-suerte"
        className={juego.juegoIniciado ? 'suerte' : undefined}
        aria-hidden={!juego.juegoIniciado}
      >
        {juego.resultado && (
          <ResultadoJuego
            numerosSeleccionados={juego.numerosSeleccionados}
            estrellasSeleccionadas={juego.estrellasSeleccionadas}
            numerosGanadores={juego.numerosGanadores}
            estrellasGanadoras={juego.estrellasGanadoras}
            resultado={juego.resultado}
            onReiniciar={acciones.reiniciar}
          />
        )}
      </div>
    </header>
  </section>
);
