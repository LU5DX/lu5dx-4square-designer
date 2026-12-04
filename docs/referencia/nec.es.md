# Modelado con NEC-2

El Designer calcula el array de dos maneras independientes: con fórmulas, de forma instantánea, y con NEC-2, que simula la antena conductor por conductor. Esta página explica qué hace cada una y cuánto creerle.

## Qué es NEC-2

NEC, por *Numerical Electromagnetics Code*, es un programa desarrollado en el Lawrence Livermore National Laboratory. Divide cada conductor en segmentos cortos, calcula la corriente en cada uno y a partir de ahí obtiene impedancias y diagramas de radiación. La versión 2 es de dominio público y es la base de casi todos los programas de modelado que usan los radioaficionados.

El Designer incluye **nec2c**, una versión de NEC-2 compilada para correr dentro del navegador. No hay que instalar nada y los cálculos se hacen en la propia computadora.

## Qué hace el Designer con NEC

1. Arma el modelo: las cuatro verticales, todos los radiales con su altura y su pendiente, y el suelo elegido.
2. Calcula cómo se influyen entre sí las cuatro verticales.
3. Aplica las corrientes que entrega el sistema de enfase elegido.
4. Devuelve impedancias, ganancia y diagramas, y los pone al lado de los del cálculo rápido.

Si los dos métodos coinciden, el diseño es consistente. Si difieren, la diferencia suele enseñar algo.

## En qué acierta

- **La forma del diagrama**: dirección, ancho de haz, lóbulos, frente/espalda.
- **Las impedancias mutuas** entre verticales.
- **El efecto del suelo lejano** sobre el ángulo de salida.
- **Las comparaciones**: qué pasa si se cambia la cantidad de radiales, la altura o la separación. Aunque el valor absoluto tenga error, la tendencia es confiable.

## En qué no

**Radiales en el suelo o enterrados.** NEC-2 no puede modelar conductores en contacto con la tierra. Para radiales sobre el suelo el Designer estima la pérdida con una tabla basada en mediciones, y esa estimación tiene incertidumbre.

**Radiales elevados muy bajos.** Por debajo de un metro, aproximadamente, NEC-2 subestima la pérdida en el suelo. El modelo predice resistencias más bajas y eficiencias más altas que las reales. Las mediciones mandan.

**El suelo real.** El programa supone un suelo uniforme y plano hasta el infinito. Ningún terreno es así.

**El entorno.** Torres, alambrados, líneas eléctricas y edificios no están en el modelo.

**La resonancia exacta.** El modelo usa los largos calculados y no los recorta hasta resonar, como se hace en el campo. Las reactancias que muestra pueden diferir de las medidas.

## Calibrar con la medición

Por todo lo anterior, el Designer tiene un campo para cargar la **resistencia medida** de una vertical sola. Con ese dato, agrega al modelo la resistencia de pérdida necesaria para que coincida con la realidad, y recalcula ganancia, impedancias de excitación y potencia en la carga.

Es el uso recomendado: diseñar con los valores estimados, construir una vertical, medirla, cargar el valor y dejar que el resto del diseño se ajuste.

## Leer los resultados

| Dato | Qué mirar |
|---|---|
| Impedancias de excitación | Que se parezcan a las del cálculo rápido |
| Ganancia | Comparar entre variantes del mismo diseño, no como valor absoluto |
| Frente/espalda | Es muy sensible a pequeñas diferencias: 15 y 18 dB son, en la práctica, lo mismo |
| Radiación hacia arriba | Si aparece un lóbulo vertical importante, hay corrientes desbalanceadas en los radiales |

Ese último punto es un diagnóstico útil. Radiales resonantes de verticales vecinas que se cruzan muy cerca se acoplan, sus corrientes dejan de cancelarse y aparece radiación hacia el cenit. Por eso el Designer separa los cruces en el modelo y recomienda hacer lo mismo en el campo.

## Cuándo usar un programa más completo

El NEC incorporado alcanza para diseñar y verificar un 4 Square. Conviene pasar a un programa de escritorio, como EZNEC, 4nec2 o un motor NEC-4 o NEC-5, para:

- Modelar radiales enterrados.
- Incluir torres y otras antenas del lugar.
- Estudiar el ancho de banda con barridos de frecuencia detallados.
- Evaluar el terreno real con herramientas específicas.

El Designer permite descargar el archivo de entrada de NEC para abrirlo en esos programas.

<div class="resumen" markdown>

**Para llevarse**

- Dos cálculos independientes que se controlan entre sí.
- NEC-2 es confiable en formas y tendencias, y optimista en pérdidas con radiales bajos.
- Cargar la resistencia medida corrige el modelo.
- Un lóbulo hacia arriba indica radiales desbalanceados.

</div>
