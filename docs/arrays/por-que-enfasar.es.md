# Por qué enfasar

Una vertical reparte la potencia en todas las direcciones. Si el corresponsal está al norte, lo que sale hacia el sur, el este y el oeste se desperdicia, y en recepción entra ruido de todos lados. Enfasar es usar varias verticales para llevar esa energía hacia un solo lado.

## Dos verticales

El caso más simple muestra toda la idea. Dos verticales iguales, con la misma corriente. Lo único que se puede elegir es **a qué distancia** ponerlas y **con qué diferencia de fase** alimentarlas.

<figure markdown>
  ![Diagramas de dos verticales con tres combinaciones de separación y fase](../assets/dos-verticales_es.svg)
  <figcaption>El punto naranja es la vertical que se alimenta con atraso.</figcaption>
</figure>

- **A λ/2 y en fase.** Hacia los costados las dos ondas recorren la misma distancia y llegan juntas: se suman. A lo largo de la línea que une las antenas, una recorre media onda más y llega al revés: se cancelan.
- **A λ/2 y a 180°.** Lo contrario. El atraso de alimentación compensa la media onda de recorrido, y la suma ocurre a lo largo de la línea.
- **A λ/4 y a 90°.** Hacia un lado, el cuarto de onda de recorrido y los 90° de atraso se compensan y las ondas se suman. Hacia el otro se acumulan, dan 180° y se cancelan. Queda un solo lóbulo.

Ese tercer caso es el que importa. Invirtiendo cuál de las dos lleva el atraso, el lóbulo apunta al otro lado. Eso se hace con un relé.

## Tres palabras

**Ganancia.** Cuánto más fuerte es la señal en la dirección favorecida, comparada con una referencia. En esta guía la referencia es siempre una sola de las verticales del array.

**Frente/espalda.** Cuánto más débil es la señal hacia atrás que hacia adelante.

**Ancho de haz.** El ángulo dentro del cual la señal se mantiene a menos de 3 dB del máximo.

Las tres están atadas. Más ganancia implica un haz más angosto, porque la energía es la misma y solo se redistribuye.

## Sumar es fácil, cancelar es difícil

Dos ondas iguales en fase dan el doble. Si una tiene 10 % menos de amplitud, la suma da 1,9 en vez de 2: una diferencia de 0,4 dB que nadie nota.

Para cancelar, las dos ondas tienen que ser iguales y exactamente opuestas. Con ese mismo 10 % de diferencia, la resta da 0,1 en vez de 0: la cancelación queda en 26 dB en lugar de ser total. Con 10° de error de fase queda en unos 21 dB.

De ahí sale una regla que vale para todo lo que sigue: **la ganancia de un array perdona errores y el frente/espalda no**.

## Por qué en bandas bajas rinde más en recepción

En 160, 80 y 40 m el ruido atmosférico y el ruido de origen humano superan largamente al ruido propio del receptor. Lo que limita la recepción es la relación entre la señal y ese ruido externo, que llega de todas las direcciones.

Un array que atenúa 15 dB lo que viene de atrás y de los costados reduce el ruido total recibido sin tocar la señal que interesa. Por eso estaciones con un 4 Square escuchan señales que con una vertical sola quedan tapadas, aunque la ganancia sea de solo 5 dB.

## Cuándo conviene y cuándo no

| Conviene | No conviene |
|---|---|
| Hay lugar para un cuadrado de λ/4 de lado más los radiales | El terreno no permite cuatro verticales iguales |
| Se trabaja DX en varias direcciones | Interesa una sola dirección: alcanzan dos o tres elementos fijos |
| Ya hay una vertical que funciona bien | La vertical sola todavía tiene pérdida sin resolver |
| Hay paciencia para medir y ajustar | Se busca algo para instalar y olvidar |

Cuatro verticales mediocres enfasadas dan un array mediocre con buen frente/espalda. El orden correcto es primero una vertical eficiente y después multiplicarla por cuatro.

<div class="resumen" markdown>

**Para llevarse**

- Enfasar es jugar con distancia y fase para que las ondas se sumen hacia un lado y se cancelen hacia el otro.
- Dos verticales a λ/4 con 90° ya dan un haz que se invierte con un relé.
- La ganancia tolera errores. El frente/espalda exige precisión.
- En bandas bajas el beneficio mayor suele estar en recepción.

</div>

Sigue: [El 4 Square](four-square.md).
