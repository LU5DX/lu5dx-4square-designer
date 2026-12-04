# Impedancias mutuas

Este es el concepto que separa un 4 Square de «cuatro verticales conectadas con cables». Explica por qué las impedancias cambian al cambiar de dirección, por qué las cuatro verticales no toman la misma potencia y por qué el enfase no es tan simple como cortar cables de 90°.

## Cada vertical ve a las otras tres

Una vertical sola tiene su impedancia propia: los 50 Ω, o lo que se haya medido, del capítulo [Medir y ajustar una vertical](../fundamentos/medir.md).

Cuando hay otra vertical cerca con corriente, su campo induce una tensión en la primera. Desde el punto de alimentación, esa tensión adicional es indistinguible de un cambio de impedancia. A una distancia de λ/4, el efecto es del mismo orden que la impedancia propia: no es un detalle.

La impedancia que presenta cada vertical **funcionando dentro del array** se llama impedancia de excitación, y es:

\[
Z_{\text{excitación}} = Z_{\text{propia}} + \text{lo que inducen las otras tres}
\]

Lo que inducen las otras depende de la distancia a cada una y de la **fase de sus corrientes**. Como al cambiar de dirección se cambian las fases, la impedancia de cada vertical también cambia.

## Los números

Para un 4 Square en 7,05 MHz con verticales de 50 Ω propios, apuntando por la diagonal con 1500 W y alimentado con híbrido:

<figure markdown>
  ![Potencia que toma cada vertical](../assets/potencia-por-elemento_es.svg)
  <figcaption>Las cuatro llevan casi la misma corriente y sin embargo toman potencias distintas.</figcaption>
</figure>

| Vertical | Impedancia de excitación | Potencia |
|---|---|---|
| Trasera | 31 − j23 Ω | 270 W |
| Laterales (cada una) | 58 − j19 Ω | 383 W |
| Frontal | 53 + j60 Ω | 462 W |

Ninguna presenta 50 Ω, aunque las cuatro miden 50 Ω por separado. Y al apuntar por un lado los valores son otros: 43 − j20 Ω las traseras y 92 + j49 Ω las frontales.

## Qué consecuencias tiene

**No se puede adaptar cada vertical a 50 Ω y después enfasar.** La adaptación hecha con la vertical sola deja de valer en cuanto las otras tienen corriente.

**Un cable de 90° no da 90° de fase.** Una línea solo atrasa la corriente tantos grados como mide cuando está terminada en su impedancia característica. Con cargas como 31 − j23 Ω, el atraso real es otro y la amplitud también cambia. Este es el error clásico de los primeros arrays.

**La ROE en la línea de cada elemento no es 1:1, y está bien.** En el ejemplo las líneas individuales trabajan con ROE de entre 1,5 y 2,7. Lo que importa es la ROE que ve el transmisor a la entrada de la caja, y que las líneas soporten la tensión.

**Medir una vertical con las otras conectadas da cualquier cosa.** Por eso se desconectan para medir.

## Resistencias muy bajas

En el 4 Square la vertical trasera queda con una resistencia de excitación menor que la propia. En arrays con otras separaciones y fases puede bajar a pocos ohms, e incluso hacerse negativa: en ese caso el elemento, en vez de tomar potencia del transmisor, la devuelve hacia la red de enfase. No hay nada roto cuando eso pasa, pero el sistema de alimentación tiene que estar pensado para manejarlo.

Una resistencia de excitación baja tiene otro costo: la misma corriente sobre menos ohms útiles hace que la resistencia de pérdida pese más. Un array pierde algo más en el suelo que una vertical sola con los mismos radiales.

## Cómo se calcula

El Designer calcula las impedancias mutuas con el método de la FEM inducida, que da buenos resultados para elementos rectos de λ/4, y con eso resuelve las cuatro impedancias de excitación para cada dirección. La pestaña de NEC-2 hace el mismo cálculo por otro camino, con la geometría completa incluyendo los radiales, y permite comparar.

<div class="resumen" markdown>

**Para llevarse**

- Dentro del array, ninguna vertical presenta su impedancia propia.
- La impedancia de cada una depende de las corrientes de las otras, y cambia con la dirección.
- Con corrientes iguales, las potencias son distintas.
- Una línea de 90° eléctricos no garantiza 90° de fase en la corriente.

</div>

Sigue: [Sistemas de enfase](sistemas-de-enfase.md), que es cómo se resuelve este problema.
