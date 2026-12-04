# El 4 Square

Un 4 Square son cuatro verticales iguales en las esquinas de un cuadrado, alimentadas con corrientes de la misma intensidad y distinta fase. Cambiando qué vertical recibe qué fase, el haz apunta a otro lado sin mover nada: lo único que se mueve son relés.

## La geometría

El lado del cuadrado es un cuarto de onda en el aire, sin acortamiento.

!!! example "Ejemplo: 7,050 MHz"
    Lado = 299,8 / 7,05 / 4 = **10,63 m**

    Diagonal = 10,63 × 1,414 = **15,03 m**

    Del centro a cada vertical = 15,03 / 2 = **7,52 m**

    Esa última medida define el largo mínimo de las líneas de coaxial que van de cada vertical a la caja enfasadora, en el centro.

Para comprobar que el cuadrado quedó a escuadra se miden las dos diagonales: tienen que dar lo mismo.

## Las fases

<figure markdown>
  ![Fases de las cuatro verticales para apuntar por la diagonal y por un lado](../assets/fases-4-square_es.svg)
  <figcaption>Las dos formas de alimentar el cuadrado. El signo menos indica atraso.</figcaption>
</figure>

**Por la diagonal**, el modo clásico: la vertical de atrás va con fase 0°, las dos del medio atrasan 90° y la de adelante atrasa 180°. El haz sale por la esquina de la vertical más atrasada.

**Por un lado**, el modo que describió K3LC: las dos de atrás con 0° y las dos de adelante con −90°. El haz sale perpendicular a un lado del cuadrado.

Con cuatro diagonales y cuatro lados se obtienen **ocho direcciones separadas 45°**.

## Por qué se forma el haz

Cada vertical irradia igual hacia todos lados. Lo que cambia según la dirección es cómo llegan las cuatro ondas a un punto lejano: si llegan «al mismo tiempo» se suman, y si llegan a contramano se cancelan.

Dos cosas atrasan una onda: la fase con la que se alimenta la vertical y la distancia que recorre. Recorrer la diagonal completa, 0,354 λ, equivale a 127° de atraso.

Tomando el modo por la diagonal:

- **Hacia adelante.** La onda de la vertical trasera sale primero pero tiene que cruzar todo el cuadrado, y llega con 127° de atraso. La delantera no recorre nada pero se alimentó con 180° de atraso. Las del medio quedan en 154°. Las cuatro llegan con atrasos parecidos, entre 127° y 180°, y se suman casi por completo.
- **Hacia atrás.** Ahora los dos atrasos se acumulan en lugar de compensarse. La delantera llega con 180° + 127° = 307°, las del medio con 154° y la trasera con 0°. Quedan repartidas alrededor del círculo y se anulan entre sí.

Haciendo la suma con esos ángulos, el resultado es **3,8 hacia adelante contra 0,2 hacia atrás**, sobre un máximo posible de 4. Esa relación de 18 veces en tensión es de donde sale un frente/espalda de más de 20 dB.

## Los números

<figure markdown>
  ![Diagramas de azimut calculados de una vertical, un 4 Square en sus dos modos y dos 4 Square enfasados](../assets/diagramas-calculados_es.svg)
  <figcaption>Todos girados para que el haz apunte al norte. Calculado con el modelo del Designer a 20° de elevación.</figcaption>
</figure>

Con corrientes ideales, es decir exactamente iguales y con la fase exacta:

| Modo | Ganancia sobre una vertical | Frente/espalda | Ancho de haz |
|---|---|---|---|
| Por la diagonal | 5,4 dB | 23 dB | 100° |
| Por un lado | 4,5 dB | 26 dB | 128° |

Con un híbrido en cuadratura real, que es lo que tiene adentro la mayoría de las cajas enfasadoras:

| Modo | Ganancia sobre una vertical | Frente/espalda | Ancho de haz |
|---|---|---|---|
| Por la diagonal | 5,3 dB | 15 dB | 102° |
| Por un lado | 4,8 dB | 10 dB | 112° |

La ganancia casi no cambia. Lo que se resiente es el frente/espalda, porque cancelar exige una precisión que sumar no necesita. Por qué pasa esto y qué se puede hacer se ve en [Sistemas de enfase](sistemas-de-enfase.md).

!!! info "Cómo leer estos valores"
    La ganancia está referida a **una sola de las cuatro verticales, con los mismos radiales y sobre el mismo suelo**. No es dBi ni dBd. Responde a la pregunta práctica: cuánto mejora la señal respecto de usar una vertical sola en ese lugar.

### Cuánto es 5,4 dB

Es multiplicar la potencia por 3,5 en la dirección elegida. Una estación de 1000 W con un 4 Square se escucha como una de 3500 W con una vertical sola.

En recepción el beneficio suele ser mayor que en transmisión. En bandas bajas el límite es el ruido y las señales que llegan de otras direcciones, y atenuar 15 a 20 dB lo que viene de atrás y de los costados mejora la relación señal/ruido bastante más de lo que sugieren los 5 dB de ganancia.

### Lo que un 4 Square no hace

- **No baja el ángulo de salida.** Sigue siendo el de una vertical sobre ese terreno. El array concentra la energía en azimut.
- **No arregla verticales con pérdida.** Si cada vertical pierde 3 dB en el suelo, el array completo también.
- **No perdona diferencias.** El enfase supone cuatro verticales idénticas. Una distinta arruina el frente/espalda antes que la ganancia.

## Ocho direcciones con haces anchos

El haz mide entre 100° y 128° de ancho y las direcciones están cada 45°, así que los haces vecinos se solapan con margen. En el peor caso, a mitad de camino entre dos direcciones, se pierde menos de 1 dB. No quedan huecos.

## Dos 4 Square

Dos arrays iguales separados entre media y una longitud de onda, alimentados con el retardo que corresponde a cada dirección, suman otros 3 dB y angostan el haz a menos de la mitad:

| Sistema | Ganancia sobre una vertical | Ancho de haz |
|---|---|---|
| Un 4 Square | 5,3 dB | 102° |
| Dos 4 Square a 0,65 λ | 8,5 dB | 44° |

El haz angosto tiene un costo: con 44° de ancho y direcciones cada 45°, entre dos direcciones vecinas sí aparece una caída apreciable. Por eso conviene poder volver a un solo array cuando hace falta cubrir más ancho. De eso se ocupa el [Master Phaser](../construccion/master-phaser.md).

<div class="resumen" markdown>

**Para llevarse**

- Cuatro verticales iguales, lado de λ/4, corrientes iguales y fases de 0°, −90° y −180°.
- El haz se forma porque fase y distancia se compensan hacia adelante y se acumulan hacia atrás.
- Unos 5 dB sobre una vertical y 15 a 23 dB de frente/espalda, según el sistema de enfase.
- Ocho direcciones sin huecos.
- La calidad del array depende de que las cuatro verticales sean idénticas.

</div>

Todos los valores de esta página se pueden recalcular para otra banda, otros radiales y otro coaxial en el [Designer](../herramienta.md).
