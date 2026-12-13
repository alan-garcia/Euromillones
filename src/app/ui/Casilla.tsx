interface CasillaProps {
  items: readonly number[];
  seleccionados: readonly number[];
  onToggle: (valor: number) => void;
  ariaLabel: string;
  disabled?: boolean;
}

export const Casilla = ({
  items,
  seleccionados,
  onToggle,
  ariaLabel,
  disabled = false,
}: CasillaProps) => (
  <div className="euromillones-jugar-numeros" role="group" aria-label={ariaLabel}>
    {items.map((valor) => {
      const seleccionado = seleccionados.includes(valor);

      return (
        <button
          key={valor}
          type="button"
          className={`numero${seleccionado ? ' numero-selected' : ''}${disabled ? ' numero-disabled' : ''}`}
          aria-pressed={seleccionado}
          disabled={disabled}
          onClick={() => onToggle(valor)}
        >
          {valor}
        </button>
      );
    })}
  </div>
);
