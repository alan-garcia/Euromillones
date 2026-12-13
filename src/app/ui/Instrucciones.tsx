import { EuromillonesConfig, tablaPremios } from '../config/euromillonesConfig';

interface InstruccionesProps {
  abierta: boolean;
}

const pluralizar = (cantidad: number, singular: string, plural: string): string =>
  `${cantidad} ${cantidad === 1 ? singular : plural}`;

export const Instrucciones = ({ abierta }: InstruccionesProps) => (
  <section
    id="euromillones-instrucciones"
    className={abierta ? 'instrucciones' : undefined}
    aria-hidden={!abierta}
  >
    <header className="acordeon">
      <article id="euromillones-instrucciones-como-jugar">
        <h2>¿Cómo se juega a Euromillones?</h2>
        <p>
          Cada apuesta de Euromillones consiste en <strong>seleccionar {EuromillonesConfig.numerosValidos} números de una tabla de {EuromillonesConfig.totalNumeros}
          </strong>(números del 1 al {EuromillonesConfig.totalNumeros})<strong> y {EuromillonesConfig.estrellasValidas} estrellas de una tabla de {EuromillonesConfig.totalEstrellas} números</strong>(del 1 al {EuromillonesConfig.totalEstrellas}).
        </p>
      </article>

      <article id="euromillones-instrucciones-premios">
        <h2>¿Cuáles son los premios?</h2>
        <p>Los premios se distribuyen entre las siguientes categorías:</p>
        <ul>
          {tablaPremios.map((premio) => (
            <li key={premio.categoria}>
              <strong>{premio.categoria}ª Categoría:</strong> Si aciertas{' '}
              <u>{pluralizar(premio.numeros, 'número', 'números')}</u>
              {premio.estrellas > 0 && (
                <>
                  y <u>{pluralizar(premio.estrellas, 'estrella', 'estrellas')}</u>
                </>
              )}
              ({premio.numeros} + {premio.estrellas}).
            </li>
          ))}
        </ul>

        <p className="aviso">
          * Si aciertas 1 número, o 1 número y 1 estrella, tienes <i>nada</i>.
        </p>
      </article>
    </header>
  </section>
);
