import styles from "./navidad.module.css";

/**
 * Capa decorativa de Navidad para el <Header>. Va como primer hijo del header, que ya es
 * `relative`; el contenido del header va en `relative z-10` para quedar encima.
 *
 * Orden de abajo arriba: nieve lejana → nieve cercana → guirnalda de luces.
 *
 * **Es un server component y no lleva `"use client"`, a propósito.** No tiene estado ni efectos:
 * todo lo que se mueve lo mueve el CSS. Por eso el registro la importa directa, sin
 * `next/dynamic` ni `import()` — no hay JavaScript que diferir, y al navegador solo le llega
 * HTML y una hoja de estilos.
 */
export function DecoracionNavidad() {
  return (
    <div aria-hidden className={styles.capa}>
      <div className={styles.nieveLejana} />
      <div className={styles.nieve} />

      {/* 20 tramos = 2.400 px: cubre un escritorio ancho, y en el teléfono el sobrante lo corta
          el `overflow: hidden` de la capa. */}
      <div className={styles.guirnalda}>
        {Array.from({ length: TRAMOS }, (_, i) => (
          <Tramo key={i} />
        ))}
      </div>
    </div>
  );
}

const TRAMOS = 20;

/**
 * Las cuatro bombillas de cada tramo. Los colores son claros a propósito: sobre el rojo del
 * fondo una bombilla roja oscura no se vería, así que el rojo va en coral. La primera no lleva
 * desfase; las otras tres arrancan a un cuarto de ciclo cada una (ver `.b2`…`.b4`).
 */
const BOMBILLAS = [
  { x: 15, color: "#ff7a7f", desfase: "" },
  { x: 45, color: "#ffd45a", desfase: styles.b2 },
  { x: 75, color: "#5fd68a", desfase: styles.b3 },
  { x: 105, color: "#fff1c9", desfase: styles.b4 },
];

function Tramo() {
  return (
    <svg className={styles.tramo} viewBox="0 0 120 24">
      {/* El cable cae en dos arcos por tramo; las bombillas cuelgan a un cuarto de cada arco,
          donde la curva pasa por y ≈ 7,75. */}
      <path d="M0 4 Q30 14 60 4 Q90 14 120 4" fill="none" stroke="#1c3b24" strokeWidth="1.5" />
      {BOMBILLAS.map((b) => (
        <g key={b.x}>
          <rect x={b.x - 1.5} y={7} width={3} height={3} rx={0.6} fill="#c9a227" />
          <ellipse
            className={`${styles.bombilla} ${b.desfase}`}
            cx={b.x}
            cy={14.5}
            rx={3}
            ry={4.5}
            fill={b.color}
          />
        </g>
      ))}
    </svg>
  );
}
