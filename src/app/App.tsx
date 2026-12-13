import { useCallback, useState } from 'react';
import './App.css';
import { useEuromillonesGame } from './hooks/useEuromillonesGame';
import { Bienvenida } from './ui/Bienvenida';
import { Instrucciones } from './ui/Instrucciones';
import { SeccionJuego } from './ui/SeccionJuego';

const App = () => {
  const { juego, acciones } = useEuromillonesGame();
  const [jugarAbierto, setJugarAbierto] = useState(false);
  const [instruccionesAbiertas, setInstruccionesAbiertas] = useState(false);

  const alternarJugar = useCallback(() => {
    setJugarAbierto((abierto) => !abierto);
  }, []);

  const alternarInstrucciones = useCallback(() => {
    setInstruccionesAbiertas((abierto) => !abierto);
  }, []);

  return (
    <main id="euromillones">
      <Bienvenida
        jugarAbierto={jugarAbierto}
        instruccionesAbiertas={instruccionesAbiertas}
        onJugar={alternarJugar}
        onVerInstrucciones={alternarInstrucciones}
      />
      <Instrucciones abierta={instruccionesAbiertas} />
      <SeccionJuego abierta={jugarAbierto} juego={juego} acciones={acciones} />
    </main>
  );
};

export default App;
