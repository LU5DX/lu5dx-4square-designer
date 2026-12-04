# Sistemas de enfase

El objetivo está claro desde [El 4 Square](four-square.md): cuatro corrientes de la misma intensidad con fases de 0°, −90° y −180°. La dificultad está en [Impedancias mutuas](impedancias-mutuas.md): las cuatro cargas son distintas entre sí y cambian con la dirección. Un sistema de enfase es la forma de lograr lo primero a pesar de lo segundo.

## La herramienta base: la línea de λ/4

Una línea de un cuarto de onda tiene una propiedad poco intuitiva y muy útil:

\[
I_{\text{salida}} = \frac{V_{\text{entrada}}}{Z_0}
\]

La corriente a la salida depende solo de la tensión a la entrada y de la impedancia característica del cable. **No depende de la carga.** Si varias líneas de λ/4 iguales se alimentan desde el mismo punto, todas entregan la misma corriente a sus antenas, presenten la impedancia que presenten.

Roy Lewallen, W7EL, llamó a esto forzado de corriente. Es la base de casi todos los sistemas actuales, y por eso las líneas de cada vertical a la caja miden λ/4, o 3λ/4 que se comporta igual.

Con las líneas resolviendo el problema de las cargas distintas, lo que queda es producir en el centro **tensiones** con las fases correctas.

## Híbrido en cuadratura

Es lo que traen casi todas las cajas comerciales y la de RemoteQTH. Un híbrido es un circuito de dos bobinados acoplados sobre un toroide y dos capacitores. Recibe la potencia por un puerto y la entrega repartida en dos puertos, con 90° de diferencia. El cuarto puerto va a una carga de 50 Ω.

Para 7,05 MHz los valores son:

| Componente | Valor | Regla |
|---|---|---|
| Inductancia de cada bobinado | 1,13 µH | Reactancia de 50 Ω |
| Cada capacitor | 226 pF | Reactancia de 100 Ω |

Los 180° de la vertical frontal se obtienen con un transformador inversor o con media onda adicional de línea.

**A favor:** un solo ajuste, el mismo circuito sirve para las ocho direcciones, ancho de banda amplio y un indicador de salud incorporado.

**En contra:** el híbrido reparte bien solo cuando sus dos salidas ven la misma impedancia, y en un 4 Square no la ven. El resultado son corrientes que se apartan del ideal. En el ejemplo de 40 m, las verticales laterales quedan con 86 % de la corriente y −70° en lugar de −90°.

Eso alcanza para conservar la ganancia y se paga en frente/espalda:

| | Ideal | Híbrido |
|---|---|---|
| Ganancia, diagonal | 5,4 dB | 5,3 dB |
| Frente/espalda, diagonal | 23 dB | 15 dB |
| Frente/espalda, lado | 26 dB | 10 dB |

### La carga fantasma como indicador

La potencia que el array no acepta va al cuarto puerto. Con todo en orden es muy poca:

| Líneas a los elementos | Diagonal | Lado |
|---|---|---|
| 75 Ω | 0,2 % | 1,4 % |
| 50 Ω | 14 % | 24 % |

Con líneas de 50 Ω, de 1500 W se van más de 200 W a la carga. Esta tabla es la razón por la que el híbrido se usa con [líneas de 75 Ω](lineas.md).

Un detector de esa potencia, llevado al shack, avisa cuando algo cambió en el campo.

## Red L de Lewallen

En vez de un híbrido, una bobina y un capacitor calculados para producir exactamente la tensión y la fase que hacen falta. Para 7,05 MHz por la diagonal el Designer da 1,09 µH en serie y 619 pF en paralelo.

**A favor:** corrientes exactas en la frecuencia de diseño, y con ellas el frente/espalda de los cálculos ideales. Sin carga fantasma: toda la potencia va a las antenas.

**En contra:** los valores dependen de las impedancias de excitación, que hay que conocer bien. Sirven para un modo; apuntar por los lados necesita otra red. El ajuste es más fino y la banda útil más angosta. Sin carga fantasma tampoco hay indicador.

## Comparación

| | Híbrido | Red L |
|---|---|---|
| Frente/espalda típico | 10 a 15 dB | 20 dB o más |
| Ganancia | Igual | Igual |
| Ocho direcciones con un solo circuito | Sí | No |
| Ancho de banda | Amplio | Angosto |
| Dificultad de ajuste | Baja | Media a alta |
| Indicador de fallas | Sí | No |
| Hardware abierto disponible | Sí | No |

!!! tip "Recomendación"
    Para un primer 4 Square, híbrido con líneas de 75 Ω. Funciona de entrada, cubre las ocho direcciones y avisa cuando algo falla. La red L es el paso siguiente para quien quiere el último decibel de frente/espalda en una dirección o una porción de banda.

<div class="resumen" markdown>

**Para llevarse**

- Las líneas de λ/4 hacen que la corriente en cada vertical no dependa de su impedancia.
- El híbrido es simple y robusto, y pierde frente/espalda.
- La red L es exacta y exigente.
- La potencia en la carga fantasma del híbrido es el mejor instrumento de diagnóstico.

</div>
