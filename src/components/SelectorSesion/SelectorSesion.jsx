import styles from "./SelectorSesion.module.css";

export function SelectorSesion({ sesiones }) {
  return (
    <div className={styles.selector}>
      <h2>1. Elige la sesión</h2>

      <select name="" id="selector">
        <option value="">-- Selecciona una hora --</option>

        {sesiones.map((sesion) => (
          <option key={sesion.id} value={sesion.id}>
            {sesion.hora} - {sesion.sala}
          </option>
        ))}
      </select>
    </div>
  );
}
