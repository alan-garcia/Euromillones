import logoEuromillones from '../../img/logo-euromillones.png';

interface BienvenidaProps {
  jugarAbierto: boolean;
  instruccionesAbiertas: boolean;
  onJugar: () => void;
  onVerInstrucciones: () => void;
}

export const Bienvenida = ({
  jugarAbierto,
  instruccionesAbiertas,
  onJugar,
  onVerInstrucciones,
}: BienvenidaProps) => (
  <section id="euromillones-bienvenida">
    <header id="euromillones-bienvenida-container">
      <img src={logoEuromillones} alt="Logo de Euromillones" />
      <p className="euromillones-descripcion">
        Bienvenido al juego del sorteo del <strong>Euromillones</strong> de la Lotería del Estado.
        Pulse en cualquiera de los 2 botones de abajo para comenzar a interactuar con la aplicación.
      </p>
      <h2>¿Acepta el reto?</h2>
      <div className="euromillones-acciones">
        <button
          type="button"
          className="euromillones-acciones-btn euromillones-jugar-btn"
          aria-expanded={jugarAbierto}
          aria-controls="euromillones-jugar"
          onClick={onJugar}
        >
          JUGAR
        </button>
        <button
          type="button"
          className="euromillones-acciones-btn euromillones-instrucciones-btn"
          aria-expanded={instruccionesAbiertas}
          aria-controls="euromillones-instrucciones"
          onClick={onVerInstrucciones}
        >
          INSTRUCCIONES
        </button>
      </div>
    </header>
  </section>
);
