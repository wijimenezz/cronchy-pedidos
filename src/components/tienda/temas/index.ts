import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { TemaTienda } from "@/config/temaTienda";
import estilosHalloween from "./halloween/halloween.module.css";
import { DecoracionNavidad } from "./navidad/DecoracionNavidad";
import estilosNavidad from "./navidad/navidad.module.css";

/**
 * Un tema es una CAPA encima del mismo <Header>, nunca otro header.
 * - `Decoracion`: se pinta como primer hijo del <header>, debajo del contenido (que va en
 *   `relative z-10`). Va con `next/dynamic`, pero OJO: desde un server component eso no evita
 *   que sus client components entren en el bundle de la carta. Lo pesado de un tema (un motor
 *   de canvas) se carga con `import()` dentro de un efecto — ver halloween/CapaHalloween.tsx.
 * - `claseLogo`: clase extra para el contenedor del logo.
 * - `claseFondo`: sustituye el color y la textura del <header>. Tiene que ser un CSS module (sin
 *   capa), que es lo que le gana a las utilidades de Tailwind sin `!important`.
 * - `personaje`: el dibujo junto a Abierto/Cerrado. `ancho` y `alto` son la RELACIÓN EXACTA del
 *   PNG —sus píxeles reales divididos por su MCD—, no el tamaño en pantalla: ver EstadoTienda.
 * - `personajeSelector`: el dibujo del modal «¿Cómo quieres tu pedido?». Mismas reglas de
 *   `ancho`/`alto`. Sin él sale el churro musical de siempre (ver SelectorTipoPedido).
 */
export type Tema = {
  Decoracion?: ComponentType;
  claseLogo?: string;
  claseFondo?: string;
  personaje?: PersonajeTema;
  personajeSelector?: PersonajeTema;
};

export type PersonajeTema = { src: string; ancho: number; alto: number };

/** Exhaustivo a propósito: añadir un valor a `TemaTienda` obliga a registrarlo aquí. */
export const TEMAS: Record<TemaTienda, Tema> = {
  default: {},
  halloween: {
    Decoracion: dynamic(() =>
      import("./halloween/DecoracionHalloween").then((m) => m.DecoracionHalloween),
    ),
    claseLogo: estilosHalloween.logoEmbrujado,
    claseFondo: estilosHalloween.fondo,
    // El helado vampiro, RECORTADO a su contorno: el original (public/personajes/helado-vampiro.png)
    // mide 1674×940 con 381 px de aire transparente a cada lado, y con `h-10` eso lo encogía y
    // ensanchaba la caja. Mismo problema que tuvo el logo. 893 y 935 no tienen divisor común, así
    // que la relación exacta son los píxeles tal cual.
    personaje: { src: "/temas/halloween/personaje.png", ancho: 893, alto: 935 },
    // Casi sin aire transparente (bbox 16,0–860,930), así que va sin recortar. 869 y 949 no
    // tienen divisor común.
    personajeSelector: { src: "/personajes/churro-rock.png", ancho: 869, alto: 949 },
  },
  navidad: {
    // Importada directa, SIN `next/dynamic`, al revés que Halloween: es un server component sin
    // JavaScript (la nieve y las luces son CSS), así que no hay chunk que diferir. Ver
    // navidad/DecoracionNavidad.tsx.
    Decoracion: DecoracionNavidad,
    claseLogo: estilosNavidad.logoNavideno,
    claseFondo: estilosNavidad.fondo,
    // El vaso con gorro, recortado a su contorno desde public/personajes/Cup_churro_navideño.png
    // (traía 21–28 px de aire). 1015 y 1399 no tienen divisor común.
    personaje: { src: "/temas/navidad/personaje.png", ancho: 1015, alto: 1399 },
    // El churro Papá Noel, desde public/personajes/churro musical navideño.png. El original traía
    // pegado al borde izquierdo, encima del dedo, un trozo de otra imagen: aquí ya va sin él
    // (con alfa y color a cero) y recortado. 705×1000 = 141:200.
    personajeSelector: { src: "/temas/navidad/personaje-selector.png", ancho: 141, alto: 200 },
  },
};
