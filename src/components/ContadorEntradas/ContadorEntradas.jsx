import styles from "./ContadorEntradas.module.css";

export function ContadorEntradas({ entrada, onCambiar }) {
  return (
    <section className={styles.contador}>
      <h2>2. Entradas</h2>
      <button>-</button>
      <span>0</span>
      <button>+</button>
    </section>
  );
}
