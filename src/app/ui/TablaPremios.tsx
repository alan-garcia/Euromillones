import { tablaPremios } from '../config/euromillonesConfig';

interface TablaPremiosProps {
  categoriaAcertada: number | null;
}

export const TablaPremios = ({ categoriaAcertada }: TablaPremiosProps) => (
  <div className="euromillones-resultado-tabla-premios">
    <h3 id="euromillones-tabla-premios-titulo">Tabla de premios</h3>
    <table aria-labelledby="euromillones-tabla-premios-titulo">
      <thead>
        <tr>
          <th scope="col">Categoría</th>
          <th scope="col">Aciertos (Números + Estrellas)</th>
          <th scope="col">Importe del premio</th>
        </tr>
      </thead>
      <tbody>
        {tablaPremios.map((premio) => (
          <tr
            key={premio.categoria}
            className={premio.categoria === categoriaAcertada ? 'acierto' : undefined}
          >
            <td>{premio.categoria}</td>
            <td>
              {premio.numeros} + {premio.estrellas}
            </td>
            <td className="importe">{premio.importe}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
