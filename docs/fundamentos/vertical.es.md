# Cómo funciona una vertical

Una vertical de cuarto de onda es la antena más simple que existe para las bandas bajas: un conductor vertical y algo debajo que haga de «otra mitad». Todo lo que sigue en esta guía se apoya en entender bien esta pieza, porque un 4 Square no es más que cuatro de estas trabajando en equipo.

## La antena y su imagen

Un dipolo tiene dos mitades. Una vertical de λ/4 tiene una sola, y la otra la aporta lo que hay debajo: el suelo y los radiales. Eléctricamente, la vertical se comporta como si tuviera una copia de sí misma espejada bajo tierra.

<figure markdown>
  ![Vertical de cuarto de onda con su imagen, corriente y tensión](../assets/vertical-imagen_es.svg)
  <figcaption>La corriente es máxima en la base y cero en la punta. La tensión hace lo contrario.</figcaption>
</figure>

De la figura salen dos consecuencias prácticas:

- **La base es donde se juega el partido.** Ahí la corriente es máxima, así que una mala conexión, un radial flojo o un suelo que absorbe energía cuestan caro justo en ese punto.
- **La punta tiene tensión alta.** Con potencia hay miles de voltios en el extremo: los aisladores de arriba y la separación a ramas y riendas importan.

## Cuánto mide

La longitud de onda sale de la frecuencia:

\[
\lambda\,[\text{m}] = \frac{299{,}8}{f\,[\text{MHz}]}
\]

Un cuarto de onda es la cuarta parte, y el elemento real resulta algo más corto porque el conductor tiene grosor y la punta tiene «efecto de borde». Ese acortamiento ronda entre 3 % y 5 %.

!!! example "Ejemplo: 7,050 MHz"
    λ = 299,8 / 7,05 = **42,52 m**

    λ/4 = 42,52 / 4 = **10,63 m**

    Elemento real con 5 % de acortamiento: 10,63 × 0,95 = **10,10 m**

    Ese número es para cortar el material con margen. El largo final se ajusta midiendo, como se explica en [Medir y ajustar una vertical](medir.md).

## Lo que mide el analizador en la base

Cuando la vertical está en resonancia, el analizador muestra una resistencia pura. Esa resistencia es la suma de dos cosas muy distintas:

- **Resistencia de radiación.** Representa la energía que sale al aire. En una vertical de λ/4 ideal vale unos 36 Ω.
- **Resistencia de pérdida.** Representa la energía que se convierte en calor, casi toda en el suelo cercano a la base.

El analizador no distingue una de la otra: muestra el total. La eficiencia es la parte útil dividida por el total:

\[
\text{eficiencia} = \frac{R_{\text{radiación}}}{R_{\text{radiación}} + R_{\text{pérdida}}}
\]

<figure markdown>
  ![Barras que muestran resistencia de radiación y de pérdida en tres casos](../assets/resistencia-eficiencia_es.svg)
  <figcaption>Tres verticales con la misma resistencia de radiación y distinta pérdida.</figcaption>
</figure>

!!! warning "ROE baja no es lo mismo que antena buena"
    El caso del medio de la figura da 50 Ω y ROE 1:1 con el coaxial, y sin embargo pierde 1,4 dB. El de abajo también tiene una ROE aceptable y tira la mitad de la potencia al suelo. Una carga fantasma tiene ROE perfecta y no irradia nada.

    Lo contrario también ocurre: hay formas de llegar a 50 Ω sin agregar pérdida, y se ven en el capítulo de [Radiales](radiales.md).

Para pasar la eficiencia a decibeles:

\[
\text{pérdida}\,[\text{dB}] = 10 \cdot \log_{10}(\text{eficiencia})
\]

Con 36 Ω de radiación y 14 Ω de pérdida: 36 / 50 = 0,72, y 10 · log(0,72) = **−1,4 dB**.

## Hacia dónde irradia

Vista desde arriba, una vertical irradia igual en todas las direcciones. Vista de costado, la forma depende del suelo.

<figure markdown>
  ![Diagramas de elevación de una vertical sobre cuatro tipos de suelo](../assets/elevacion-suelos_es.svg)
  <figcaption>La misma antena, con los mismos radiales elevados, sobre cuatro suelos. Calculado con NEC-2 en 7,05 MHz.</figcaption>
</figure>

Sobre un suelo perfecto, que no existe, la radiación máxima sale rasante al horizonte. Sobre agua salada se le parece mucho. Sobre tierra el máximo sube a entre 18° y 26°, según la calidad del suelo, y la señal a ángulos muy bajos se debilita.

Acá conviene separar dos «suelos» que se confunden seguido:

| | Suelo cercano | Suelo lejano |
|---|---|---|
| Dónde está | Bajo la antena, hasta media onda | De una a muchas longitudes de onda |
| Qué define | La eficiencia: cuánta potencia se pierde en calor | El ángulo de salida: a qué altura sale la señal |
| Se puede mejorar | Sí, con radiales | No, salvo mudando la antena |

Los radiales arreglan el suelo cercano. Ningún sistema de radiales cambia el suelo que está a 200 metros, y por eso una vertical al borde del mar le gana a la misma vertical tierra adentro aunque las dos estén igual de bien hechas.

<div class="resumen" markdown>

**Para llevarse**

- La vertical necesita una «otra mitad»: el suelo y los radiales.
- La corriente es máxima en la base, y ahí se gana o se pierde la eficiencia.
- La resistencia medida es radiación más pérdida, y el analizador no las separa.
- ROE baja no garantiza eficiencia.
- Los radiales mejoran la eficiencia. El ángulo de salida lo pone el terreno lejano.

</div>

Sigue: [Radiales](radiales.md), donde se ve cómo bajar la pérdida y cómo llegar a 50 Ω con «ohms buenos».
