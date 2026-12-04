# Medir y ajustar una vertical

Antes de pensar en un array hay que dejar **una** vertical bien medida. El procedimiento es siempre el mismo y después se repite idéntico en las otras tres.

## Qué hace falta

- Un analizador de antena o un NanoVNA que muestre **R y X por separado**. Un medidor de ROE solo no alcanza.
- Un chicote corto de coaxial, de 30 cm o menos, para conectar el analizador directamente en la base.
- Cinta métrica, y una planilla para anotar.

!!! warning "Medir en la base"
    Un coaxial largo entre la antena y el analizador transforma la impedancia, y lo que se lee ya no es lo que hay en la base. Si no queda otra que medir desde lejos, se usa una línea de media onda eléctrica exacta, que repite la impedancia sin cambiarla.

## Paso 1: aislar la vertical

En un array, las otras tres verticales tienen que estar **desconectadas en la base, con el vivo al aire**. Una vertical vecina conectada a su línea se comporta como un elemento parásito y falsea la medición.

## Paso 2: buscar la resonancia

Se barre la banda y se busca la frecuencia donde **X = 0**. Esa es la resonancia, coincida o no con el mínimo de ROE.

| Dónde resuena | Qué significa | Qué hacer |
|---|---|---|
| Por debajo de la frecuencia de diseño | El elemento es largo | Acortar |
| Por encima | El elemento es corto | Alargar |

La corrección sale de una proporción:

\[
\Delta L = L \cdot \frac{\Delta f}{f}
\]

!!! example "Ejemplo"
    Elemento de 10,10 m, diseño en 7,050 MHz, resonancia medida en 6,950 MHz.

    ΔL = 10,10 × (0,100 / 7,05) = **0,14 m**

    Hay que acortar 14 cm. Conviene cortar la mitad, volver a medir y terminar de a poco.

Con radiales elevados la resonancia depende del elemento **y** de los radiales. El orden es: radiales a su medida calculada y todos iguales, después se ajusta el elemento. Si hay que retocar los radiales, se retocan todos por igual.

## Paso 3: leer la resistencia

Con X = 0, se anota R.

| R medida | Lectura |
|---|---|
| 45 a 55 Ω | Listo para el array, sin adaptación |
| 30 a 45 Ω | Funciona. Con radiales elevados se puede subir con pendiente |
| Menos de 30 Ω | Radiales elevados horizontales y altos. Agregar pendiente |
| Más de 60 Ω | Sospechar pérdida: pocos radiales, radiales muy bajos, malas conexiones |

Cómo interpretar esos ohms está en [Radiales](radiales.md).

## Paso 4: decidir si hay que adaptar

Para una vertical sola alimentada con coaxial de 50 Ω:

| Situación | Solución | Comentario |
|---|---|---|
| R entre 35 y 70 Ω | Nada | ROE menor a 1,5:1 |
| R baja, radiales elevados | Pendiente en los radiales | No agrega componentes ni pérdida |
| R de 20 a 30 Ω | Unun 2:1 o 1,5:1 | Banda ancha, un solo componente |
| Cualquier otro caso | Red L de bobina y capacitor | Ajuste exacto, banda más angosta |

En un 4 Square el criterio cambia: **no se adapta cada vertical por separado**. Lo que importa es que las cuatro midan lo mismo, y el sistema de enfase se calcula para ese valor. El Designer tiene un campo para cargar la resistencia medida.

## Paso 5: repetir en las otras tres

Las cuatro verticales tienen que quedar iguales. Como valores de trabajo:

- Resonancia dentro de **20 kHz** entre la más alta y la más baja en 40 m, y proporcionalmente menos en 80 y 160 m.
- Resistencia dentro de **2 a 3 Ω**.

Si una se aparta, se busca la causa antes de seguir: un radial más corto, una conexión, un objeto metálico cerca.

## Planilla

| Vertical | Largo del elemento | Largo de radiales | f de resonancia | R | Observaciones |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |

Esta planilla es además la referencia para el mantenimiento: cuando algo ande raro dentro de un año, se vuelve a medir y se compara.

<div class="resumen" markdown>

**Para llevarse**

- Medir en la base, con R y X por separado.
- Las otras verticales, desconectadas y con el vivo al aire.
- Primero resonancia (X = 0), después resistencia.
- En un array importa más que las cuatro sean iguales que el valor exacto.
- Anotar todo.

</div>
