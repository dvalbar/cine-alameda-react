import { useState } from "react";
import { pelicula, sesiones } from "./datos";
import { SelectorSesion } from "./components/SelectorSesion/SelectorSesion";
import { ContadorEntradas } from "./components/ContadorEntradas/ContadorEntradas";
import { ResumenCompra } from "./components/ResumenCompra/ResumenCompra";

import styles from "./App.module.css";

function App() {
  const [sesion, setSesion] = useState("");
  const [entrada, setEntrada] = useState("");

  function cambiarCantidad(idEntrada, cambio) {}

  return (
    <main className={styles.app}>
      <h1>{pelicula}</h1>
      <SelectorSesion sesiones={sesiones} />
      <ContadorEntradas sesion={sesion} onCambiar={cambiarCantidad} />
      <ResumenCompra sesion={sesion} />
    </main>
  );
}

export default App;
