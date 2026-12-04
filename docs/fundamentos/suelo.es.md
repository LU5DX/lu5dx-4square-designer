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

| Suelo | Permitividad | Conductividad | Máximo | Ángulo del máximo |
|---|---|---|---|---|
| Agua salada | 81 | 5 S/m | 5,2 dBi | 8° |
| Promedio | 13 | 5 mS/m | 0,1 dBi | 22° |
| Pobre (arena, roca, ciudad) | 5 | 1 mS/m | −0,6 dBi | 26° |

Entre suelo promedio y pobre la diferencia es de menos de 1 dB. Entre cualquiera de ellos y el agua salada es de 5 dB en el máximo y de bastante más a ángulos bajos: a 5° de elevación el mar le saca unos 10 dB a la tierra.

## Qué ángulos sirven

Klaus Solbach, DF6QV, resume así los ángulos de salida típicos para DX en sus documentos sobre 4 Square:

| Banda | Ángulos útiles para DX |
|---|---|
| 40 m | 10° a 15° |
| 80 m | 15° a 20° |
| 160 m | 20° a 40° |

Una vertical sobre suelo común tiene su máximo cerca de 22° a 26°, de modo que en 80 y 160 m trabaja cerca de su mejor ángulo. En 40 m queda algo alta, y ahí es donde más se nota un buen terreno.

## El mar

El agua salada ayuda cuando está **en la dirección de interés y a pocas longitudes de onda**. Una playa al norte no mejora nada hacia el sur. Estar a 50 m de la orilla es muy distinto de estar a 2 km.

El agua dulce no es agua salada. Un lago o un río conducen poco más que la tierra húmeda.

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
- Sobre tierra común el máximo está entre 22° y 26°.
- El mar ayuda si está cerca y en la dirección que interesa.

</div>
