# Dos 4 Square y el Master Phaser

Un segundo 4 Square, ubicado al lado del primero y alimentado en la fase correcta, convierte ocho verticales en un solo array más grande.

!!! warning "Diseño sin construir"
    El Master Phaser que se describe acá es un diseño propio de este proyecto, calculado y simulado, que **todavía no fue construido ni medido**. Las cajas enfasadoras y los controladores de cada array sí se basan en hardware probado. Quien lo arme es el primero en probarlo.

## Qué se gana

| Sistema | Ganancia sobre una vertical | Ancho de haz |
|---|---|---|
| Un 4 Square | 5,3 dB | 102° |
| Dos 4 Square a 0,65 λ | 8,5 dB | 44° |

Son 3 dB más: lo mismo que duplicar la potencia, y en recepción un haz de menos de la mitad de ancho.

## A qué distancia

La separación entre centros que mejor rinde está entre **0,5 y 0,7 λ**. Más cerca, los dos arrays se acoplan demasiado y la ganancia cae. Más lejos, aparecen lóbulos laterales grandes. El Designer grafica la ganancia en función de la separación y marca el punto elegido.

En 40 m, 0,65 λ son 27,6 m entre centros. Sumando los radiales, el terreno necesario es grande.

## El principio: cada array es independiente

Cada 4 Square tiene **su propia caja enfasadora y su propio controlador**, y funciona completo sin el otro. El Master Phaser se agrega encima y hace tres cosas:

1. Reparte la potencia en dos mitades iguales.
2. Atrasa una de las dos mitades lo que corresponda a la dirección elegida.
3. Permite dejar afuera cualquiera de los dos arrays.

## Los tres modos

| Modo | Qué hace | Cuándo usarlo |
|---|---|---|
| **A + B** | Los dos arrays enfasados | Máxima ganancia, haz angosto |
| **Solo A** | Toda la potencia al array A | Haz ancho, o falla en B |
| **Solo B** | Toda la potencia al array B | Haz ancho, o falla en A |

Con 44° de ancho y direcciones cada 45°, entre dos direcciones vecinas la señal cae de forma apreciable. Cuando no se sabe bien de dónde viene una estación, o cuando hay que cubrir un sector amplio, se pasa a un solo array y se recupera el haz de 100°.

## Los retardos

Qué array hay que atrasar, y cuánto, depende de hacia dónde se apunta respecto de la línea que une los dos centros.

Para dos arrays a 0,65 λ, uno al lado del otro en dirección este-oeste:

| Dirección del haz | Situación | Retardo | Línea de RG-213 en 7,05 MHz |
|---|---|---|---|
| Norte o sur | Perpendicular a la línea de centros | 0° | Ninguna |
| NE, SE, SO, NO | Oblicua | 165° | 12,90 m |
| Este u oeste | A lo largo de la línea de centros | 234° | 18,24 m |

Se atrasa siempre el array que está **más adelante** en la dirección del haz, para compensar que su onda sale con ventaja.

Son dos líneas de retardo, más relés que eligen cuál se inserta y en cuál de las dos ramas. Las direcciones perpendiculares no llevan ninguna.

## Cómo sabe el Master Phaser hacia dónde apuntar

No tiene perilla propia de dirección. Lee las líneas de dirección de los dos controladores y elige el retardo solo. La única perilla es la de **modo**.

Si las dos perillas de dirección no coinciden, se enciende un LED de aviso. En ese caso el Master Phaser usa la dirección que le llega, pero los arrays apuntan a lugares distintos y el resultado no es el esperado.

## Reparto de potencia

Las dos cajas enfasadoras son cargas de 50 Ω. Dos en paralelo dan 25 Ω. Un autotransformador 2:1 sobre un toroide de ferrita de material 61 los lleva de vuelta a 50 Ω para el transmisor. En los modos de un solo array, un relé saltea el transformador.

## Ante una falla

En reposo, sin tensión en ningún relé, el Master Phaser queda en **Solo A**. Si se corta la alimentación o el cable de control, el transmisor sigue viendo un 4 Square completo.

Si falla un controlador, se pasa al modo del otro array y se sigue operando.

Como cualquiera de los dos arrays puede recibir toda la potencia, cada caja enfasadora se dimensiona para la potencia total.

## El circuito

El circuito de RF, la tabla de relés por dirección y el circuito de control están dibujados en el Designer, en la sección del Master Phaser, y cambian en pantalla al elegir modo y dirección.

<div class="resumen" markdown>

**Para llevarse**

- Dos 4 Square bien separados dan 3 dB más y la mitad de ancho de haz.
- Cada array es completo e independiente.
- El Master Phaser reparte, atrasa y permite elegir A + B, solo A o solo B.
- En reposo queda en un solo array.
- Es un diseño todavía sin probar.

</div>
