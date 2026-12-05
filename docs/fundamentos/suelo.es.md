# Suelo, ángulo de salida y terreno

El suelo actúa sobre una vertical de dos maneras distintas, a dos distancias distintas. Confundirlas lleva a gastar esfuerzo donde no rinde.

## Dos suelos

| | Suelo cercano | Suelo lejano |
|---|---|---|
| Distancia | Hasta media longitud de onda | De una a decenas de longitudes de onda |
| Efecto | Pérdida: potencia convertida en calor | Forma el diagrama vertical |
| Se corrige con | Radiales | Elección del lugar |

En 40 m, «lejos» empieza a unos 40 m de la antena y llega a varios cientos de metros. En 160 m son kilómetros.

## Por qué la señal no sale rasante

La onda que sale hacia el horizonte se combina con su reflejo en el suelo lejano. Sobre un conductor perfecto se suman. Sobre tierra real, a ángulos muy bajos el reflejo llega casi en contrafase y se restan. El ángulo por debajo del cual la señal cae rápido se llama ángulo pseudo-Brewster, y depende de la calidad del suelo y de la frecuencia.

<figure markdown>
  ![Diagramas de elevación de una vertical sobre cuatro tipos de suelo](../assets/elevacion-suelos_es.svg)
  <figcaption>Vertical de λ/4 en 7,05 MHz calculada con NEC-2.</figcaption>
</figure>

| Suelo | Ejemplo | Permitividad | Conductividad | Máximo | Ángulo del máximo | Ganancia a 10° |
|---|---|---|---|---|---|---|
| Agua salada | Mar | 81 | 5 S/m | 5,2 dBi | 8° | 5,1 dBi |
| Muy bueno | Llanura fértil, tierra negra y húmeda | 20 | 30 mS/m | 1,9 dBi | 18° | 1,1 dBi |
| Bueno | Campo ondulado con suelo rico | 14 | 10 mS/m | 0,5 dBi | 20° | −1,0 dBi |
| Promedio | Campo con lomas, suelo arcilloso | 13 | 5 mS/m | 0,1 dBi | 22° | −1,8 dBi |
| Pobre | Suelo rocoso, sierras; arena seca | 13 | 2 mS/m | 0,4 dBi | 22° | −1,8 dBi |
| Muy pobre | Ciudad, zona industrial | 5 | 1 mS/m | −0,6 dBi | 26° | −3,5 dBi |

Las categorías y sus valores son los de la tabla de *The ARRL Antenna Book*, que usan casi todos los programas de modelado. La fila «Bueno» figura ahí sin nombre de categoría. Son valores típicos, no rangos medidos: el suelo real cambia con la humedad, la profundidad y la frecuencia.

Tres cosas que muestra la tabla:

- Entre el suelo muy pobre y el muy bueno hay 2,5 dB en el máximo y **4,6 dB a 10°**, que es donde se hace el DX en 40 m.
- Entre promedio y pobre no hay diferencia práctica. La conductividad sola importa poco en HF.
- El agua salada está en otra categoría: 4 dB por encima del mejor suelo a 10°, y unos 10 dB por encima de la tierra común a 5°.

### Qué son permitividad y conductividad

Son los dos números con los que se describe un suelo desde el punto de vista eléctrico.

**Conductividad.** Qué tan bien conduce corriente el suelo. Depende de la humedad y, sobre todo, de las sales disueltas. Se mide en siemens por metro (S/m) o en su milésima parte (mS/m). El mar conduce mil veces mejor que un campo promedio.

**Permitividad**, o constante dieléctrica. Qué tanto «retiene» el suelo el campo eléctrico, igual que el material aislante de un capacitor. Es un número sin unidades, relativo al aire, que vale 1. La arena seca tiene de 3 a 5, la tierra húmeda de 13 a 20 y el agua 80. En la práctica es una medida de **cuánta agua tiene el suelo**.

En 160 y 80 m manda la conductividad. A medida que sube la frecuencia la permitividad pesa cada vez más, y en 40 m ya importan las dos.

No hace falta medirlas. Alcanza con elegir en la tabla la descripción que más se parece al lugar. En caso de duda, «promedio» es la elección habitual, y el Designer permite cambiarla para ver cuánto se mueve el resultado.

## Qué ángulos sirven

Klaus Solbach, DF6QV, resume así los ángulos de salida típicos para DX en sus documentos sobre 4 Square:

| Banda | Ángulos útiles para DX |
|---|---|
| 40 m | 10° a 15° |
| 80 m | 15° a 20° |
| 160 m | 20° a 40° |

Una vertical sobre tierra tiene su máximo entre 18° y 26°, de modo que en 80 y 160 m trabaja cerca de su mejor ángulo. En 40 m queda algo alta, y ahí es donde más se nota un buen terreno.

## El mar

El agua salada ayuda cuando está **en la dirección de interés y a pocas longitudes de onda**. Una playa al norte no mejora nada hacia el sur. Estar a 50 m de la orilla es muy distinto de estar a 2 km.

El agua dulce no es agua salada. Un lago o un río conducen poco más que la tierra húmeda.

Cuánto se pierde a cada distancia de la orilla, banda por banda, y qué pasa sobre una barranca, está en [El mar y el terreno: análisis avanzado](mar.md).

## Pendientes y obstáculos

- **Terreno que baja hacia el destino:** el diagrama se inclina hacia abajo. Una pendiente suave de pocos grados ya ayuda a ángulos bajos.
- **Terreno que sube hacia el destino:** levanta el ángulo y tapa los ángulos bajos.
- **Árboles:** en bandas bajas el efecto es chico, salvo que estén mojados y muy cerca de las puntas de los elementos.
- **Estructuras metálicas, alambrados y torres** a menos de media onda: pueden resonar y deformar el diagrama. En un array importan además porque afectan a unas verticales y a otras no.

## Qué se puede hacer

1. Elegir el lugar, si hay opción: lo más cerca posible del agua salada o sobre terreno que baje hacia las direcciones importantes.
2. Aceptar el suelo lejano que tocó. No tiene arreglo.
3. Poner el esfuerzo en lo que sí se controla: radiales para el suelo cercano y cuatro verticales idénticas.

Un 4 Square no cambia el ángulo de salida. Lo que hace es concentrar en azimut la energía que ya salía a ese ángulo.

<div class="resumen" markdown>

**Para llevarse**

- Suelo cercano es eficiencia y se arregla con radiales.
- Suelo lejano es ángulo de salida y no se arregla.
- Sobre tierra el máximo está entre 18° y 26°, según la calidad del suelo.
- El mar ayuda si está cerca y en la dirección que interesa.

</div>
