# Líneas de coaxial

Las cuatro líneas que van de la caja enfasadora a las verticales no son cables de conexión. Son componentes del circuito, tan importantes como el híbrido. De su largo eléctrico depende que las corrientes sean iguales.

## Cuánto mide un cuarto de onda de cable

La señal viaja por el coaxial más despacio que por el aire. Cuánto más despacio lo dice el factor de velocidad, VF.

\[
L_{\lambda/4}\,[\text{m}] = \frac{74{,}95 \cdot VF}{f\,[\text{MHz}]}
\]

!!! example "Ejemplo: RG-11 foam en 7,050 MHz"
    VF de catálogo: 0,82

    λ/4 = 74,95 × 0,82 / 7,05 = **8,72 m**

    3λ/4 = 3 × 8,72 = **26,15 m**

## Cuando λ/4 no alcanza

La distancia del centro del cuadrado a cada vertical, en 40 m, es de 7,52 m. Sumando la bajada a la caja y la subida a la base de una vertical con radiales elevados a 3 m, el cable tiene que cubrir unos 10,5 m. Los 8,72 m no llegan.

La solución es usar **3λ/4**. Una línea de tres cuartos de onda fuerza la corriente igual que una de un cuarto, con la fase invertida. Como la inversión es la misma en las cuatro, no cambia nada.

| Dieléctrico | VF típico | λ/4 en 7,05 MHz | ¿Llega? |
|---|---|---|---|
| Polietileno sólido | 0,66 | 7,02 m | No. Usar 3λ/4 (21,05 m) |
| Foam | 0,82 | 8,72 m | No con radiales elevados. Usar 3λ/4 (26,15 m) |

El sobrante se enrolla sin apretar, lejos de las bases. El Designer avisa cuál hace falta según la geometría.

## Por qué 75 Ω

Cada salida del híbrido es un puerto de 50 Ω que alimenta dos verticales en paralelo. Para que el híbrido trabaje bien, cada una de esas dos ramas tiene que presentar unos 100 Ω.

Una línea de λ/4 transforma impedancias:

\[
Z_{\text{entrada}} = \frac{Z_0^{\,2}}{Z_{\text{carga}}}
\]

| Línea | Vertical de 50 Ω vista desde la caja | Dos en paralelo | Para un puerto de 50 Ω |
|---|---|---|---|
| 50 Ω | 50 Ω | 25 Ω | Mal |
| 75 Ω | 112 Ω | 56 Ω | Bien |

El valor ideal sería 70,7 Ω, y 75 Ω es el cable comercial más cercano. El efecto medido en potencia desperdiciada está en [Sistemas de enfase](sistemas-de-enfase.md): de 14 % a 24 % con 50 Ω contra 0,2 % a 1,4 % con 75 Ω.

Si las verticales no miden 50 Ω, la cuenta cambia. El Designer la rehace con la resistencia medida.

## No creerle a la tabla

El factor de velocidad de catálogo es nominal. Entre partidas del mismo cable varía, y en cables con foam puede diferir varios puntos. Un error de 3 % en VF son 26 cm en la línea del ejemplo, unos 3° eléctricos.

**Las líneas se cortan midiendo, no con la cinta.**

## Cómo cortar una línea de λ/4

Una línea de λ/4 con el extremo lejano **abierto** se ve desde el otro extremo como un cortocircuito. El analizador muestra R cercana a cero y X = 0.

1. Cortar el cable 5 % más largo que lo calculado.
2. Poner el conector en un extremo y dejar el otro abierto, con la malla y el vivo separados.
3. Conectar al analizador y buscar la frecuencia más baja donde X = 0 con R mínima. Va a estar por debajo de la de diseño.
4. Cortar de a poco en el extremo abierto y volver a medir, hasta que esa frecuencia sea la de diseño.
5. Poner el conector definitivo, que agrega un poco de largo. Descontarlo en el último corte.

Para 3λ/4 el procedimiento es idéntico, buscando el **segundo** punto de X = 0 con R mínima, que aparece al triple de la frecuencia del primero. Conviene confirmar con el primero, que tiene que caer en un tercio de la frecuencia de diseño.

## Las cuatro iguales

Más importante que acertar la frecuencia exacta es que las cuatro líneas resuenen **en la misma**. Como valor de trabajo, dentro de 10 a 20 kHz entre sí en 40 m.

- Cortar las cuatro del mismo rollo.
- Usar los mismos conectores, armados de la misma forma.
- Rotular cada una y anotar su frecuencia.

## Tensión y potencia

Las líneas trabajan con ROE, así que la tensión es mayor que la de una línea adaptada. En el ejemplo de 1500 W el Designer calcula 237 V eficaces como máximo, muy dentro de lo que soporta un RG-11. Para potencias altas el Designer verifica el margen del cable elegido.

<div class="resumen" markdown>

**Para llevarse**

- Las líneas a los elementos miden λ/4 o 3λ/4 eléctricos.
- Con híbrido y verticales de 50 Ω, líneas de 75 Ω.
- Se cortan con el analizador, con el extremo abierto.
- Las cuatro idénticas, del mismo rollo.

</div>
