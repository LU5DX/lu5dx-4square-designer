# El mar y el terreno: análisis avanzado

Este capítulo va un paso más allá de [Suelo, ángulo de salida y terreno](suelo.md). Responde tres preguntas concretas: hasta dónde llega la zona del suelo que forma la señal, cuánto se pierde al alejarse de la orilla, y qué cambia si el terreno baja hacia el mar. Al final hay un método para analizar un lugar real.

!!! warning "Qué tan firmes son estos números"
    Las tablas de este capítulo son **estimaciones** hechas con un modelo simplificado: terreno plano o de pendiente uniforme, orilla recta, sin difracción ni rugosidad. Sirven para comparar lugares y ordenar prioridades. No reemplazan una medición, y no fueron verificadas en el campo. El programa que las calcula está en la carpeta `tools` del repositorio (`sea_tables.py`).

## La zona donde se arma el reflejo

La señal que sale hacia el horizonte es la suma de la onda directa y de su reflejo en el suelo. Ese reflejo no se produce en un punto: se arma a lo largo de una franja de terreno que empieza en la antena y se aleja de ella. Es lo que se llama zona de Fresnel.

<figure markdown>
  ![Geometría del reflejo sobre terreno plano y sobre una barranca hacia el mar](../assets/mar-geometria_es.svg)
  <figcaption>Arriba, terreno plano con el mar a una distancia D. Abajo, la antena sobre una barranca.</figcaption>
</figure>

Lo importante es que **el largo de esa franja depende del ángulo de salida**. Para ángulos altos es corta. Para ángulos bajos es larguísima.

Una medida práctica es la distancia dentro de la cual se forma **la mitad del efecto**:

\[
D_{1/2} \approx \frac{\lambda}{8\,(1 - \cos\psi)}
\]

donde ψ es el ángulo de salida.

!!! example "Ejemplo: 40 m, ángulo de 10°"
    1 − cos 10° = 0,0152

    D = 42,5 / (8 × 0,0152) = **350 m**

    El terreno hasta unos 350 m de la antena decide la mitad de lo que pasa a 10°. El resto se decide más lejos.

| Ángulo | λ | 160 m | 80 m | 40 m | 20 m | 15 m | 10 m |
|---|---|---|---|---|---|---|---|
| 30° | 0,9 λ | 155 m | 80 m | 40 m | 20 m | 13 m | 10 m |
| 20° | 2,1 λ | 340 m | 175 m | 90 m | 45 m | 30 m | 20 m |
| 15° | 3,7 λ | 600 m | 310 m | 155 m | 80 m | 50 m | 40 m |
| 10° | 8,2 λ | 1,3 km | 695 m | 350 m | 175 m | 115 m | 85 m |
| 5° | 33 λ | 5,4 km | 2,8 km | 1,4 km | 700 m | 465 m | 345 m |

Dos lecturas de esta tabla:

- **Los ángulos bajos «miran» lejos.** Para 5° en 80 m importa el terreno hasta varios kilómetros.
- **En metros, las bandas bajas miran más lejos.** La misma playa a 500 m ayuda más en 160 m que en 40 m.

Los radiales cubren una fracción mínima de estas distancias. Por eso no cambian el ángulo de salida.

## Terreno plano: cuánto se pierde al alejarse del mar

Con la antena sobre tierra promedio y el mar a una distancia D, la franja del reflejo queda repartida: la parte cercana cae en tierra y el resto en agua. Cuanto más bajo el ángulo, más parte cae en el agua.

Las tablas muestran **cuántos dB se ganan respecto de la misma antena tierra adentro**, sobre suelo promedio.

Elegí la banda. La selección se mantiene en todas las tablas de la página.

=== "160 m"

    | Ángulo | En la orilla | A 50 m | A 100 m | A 200 m | A 500 m | A 1 km |
    |---|---|---|---|---|---|---|
    | 5° | 7,6 dB | 7,3 dB | 7,2 dB | 7,1 dB | 6,8 dB | 6,5 dB |
    | 10° | 4,5 dB | 4,2 dB | 4,1 dB | 3,9 dB | 3,5 dB | 2,9 dB |
    | 15° | 3,2 dB | 2,9 dB | 2,8 dB | 2,6 dB | 2,0 dB | 0,8 dB |
    | 20° | 2,5 dB | 2,2 dB | 2,1 dB | 1,8 dB | 0,8 dB | ≈ 0 |
    | 30° | 1,8 dB | 1,4 dB | 1,2 dB | 0,7 dB | ≈ 0 | ≈ 0 |


=== "80 m"

    | Ángulo | En la orilla | A 50 m | A 100 m | A 200 m | A 500 m | A 1 km |
    |---|---|---|---|---|---|---|
    | 5° | 9,2 dB | 8,8 dB | 8,6 dB | 8,3 dB | 7,8 dB | 7,2 dB |
    | 10° | 5,8 dB | 5,2 dB | 5,0 dB | 4,6 dB | 3,7 dB | 2,0 dB |
    | 15° | 4,3 dB | 3,6 dB | 3,3 dB | 2,7 dB | 1,0 dB | ≈ 0 |
    | 20° | 3,4 dB | 2,7 dB | 2,3 dB | 1,4 dB | ≈ 0 | ≈ 0 |
    | 30° | 2,4 dB | 1,5 dB | 0,9 dB | ≈ 0 | ≈ 0 | ≈ 0 |


=== "40 m"

    | Ángulo | En la orilla | A 50 m | A 100 m | A 200 m | A 500 m | A 1 km |
    |---|---|---|---|---|---|---|
    | 5° | 10,5 dB | 9,7 dB | 9,4 dB | 9,0 dB | 8,1 dB | 6,8 dB |
    | 10° | 6,9 dB | 5,8 dB | 5,3 dB | 4,5 dB | 2,0 dB | ≈ 0 |
    | 15° | 5,2 dB | 3,8 dB | 3,1 dB | 1,6 dB | ≈ 0 | ≈ 0 |
    | 20° | 4,2 dB | 2,6 dB | 1,5 dB | ≈ 0 | ≈ 0 | ≈ 0 |
    | 30° | 3,1 dB | 0,8 dB | ≈ 0 | ≈ 0 | ≈ 0 | ≈ 0 |


=== "20 m"

    | Ángulo | En la orilla | A 50 m | A 100 m | A 200 m | A 500 m | A 1 km |
    |---|---|---|---|---|---|---|
    | 5° | 10,9 dB | 9,8 dB | 9,3 dB | 8,6 dB | 6,8 dB | 3,8 dB |
    | 10° | 7,4 dB | 5,5 dB | 4,5 dB | 2,7 dB | ≈ 0 | ≈ 0 |
    | 15° | 5,6 dB | 3,1 dB | 1,4 dB | ≈ 0 | ≈ 0 | ≈ 0 |
    | 20° | 4,6 dB | 1,3 dB | ≈ 0 | ≈ 0 | ≈ 0 | ≈ 0 |
    | 30° | 3,4 dB | ≈ 0 | ≈ 0 | ≈ 0 | ≈ 0 | ≈ 0 |


=== "15 m"

    | Ángulo | En la orilla | A 50 m | A 100 m | A 200 m | A 500 m | A 1 km |
    |---|---|---|---|---|---|---|
    | 5° | 10,9 dB | 9,5 dB | 8,8 dB | 7,8 dB | 5,1 dB | ≈ 0 |
    | 10° | 7,4 dB | 4,9 dB | 3,4 dB | ≈ 0 | ≈ 0 | ≈ 0 |
    | 15° | 5,7 dB | 2,1 dB | ≈ 0 | ≈ 0 | ≈ 0 | ≈ 0 |
    | 20° | 4,6 dB | ≈ 0 | ≈ 0 | ≈ 0 | ≈ 0 | ≈ 0 |
    | 30° | 3,5 dB | ≈ 0 | ≈ 0 | ≈ 0 | ≈ 0 | ≈ 0 |


=== "10 m"

    | Ángulo | En la orilla | A 50 m | A 100 m | A 200 m | A 500 m | A 1 km |
    |---|---|---|---|---|---|---|
    | 5° | 10,8 dB | 9,1 dB | 8,3 dB | 7,0 dB | 2,9 dB | ≈ 0 |
    | 10° | 7,4 dB | 4,3 dB | 2,2 dB | ≈ 0 | ≈ 0 | ≈ 0 |
    | 15° | 5,7 dB | 1,0 dB | ≈ 0 | ≈ 0 | ≈ 0 | ≈ 0 |
    | 20° | 4,6 dB | ≈ 0 | ≈ 0 | ≈ 0 | ≈ 0 | ≈ 0 |
    | 30° | 3,5 dB | ≈ 0 | ≈ 0 | ≈ 0 | ≈ 0 | ≈ 0 |

Donde dice «≈ 0», el modelo oscila uno o dos dB hacia arriba y hacia abajo. En la práctica hay que leerlo como «sin ventaja».

Qué dicen las tablas:

- **En 40 m, para DX a 10° a 15°,** estar a 100 m de la orilla conserva la mayor parte de la ventaja. A 500 m queda poco.
- **En 80 m, para 15° a 20°,** hasta 200 m se conserva más de la mitad.
- **En 160 m, donde se trabaja a 20° o más,** la ventaja del mar es menor de entrada, de 2 a 3 dB, y a 500 m casi desapareció.
- **En 20, 15 y 10 m** la franja es más corta en metros, y a 10° la ventaja se pierde entre 100 y 200 m. A cambio, en esas bandas el DX llega más bajo, entre 3° y 10°, y a 5° la ventaja se mantiene a varios cientos de metros.
- **Los ángulos muy bajos,** de 5°, conservan la ventaja a 500 m o más en todas las bandas.

Estas tablas hablan solo del ángulo de salida. Aparte está la **eficiencia**: Rudy Severns, N6LF, señala que la mayor parte de la pérdida en el suelo se concentra dentro de media onda de la base, mientras que el diagrama lejano lo define el suelo hasta muchas longitudes de onda. Poner las bases en el agua o en la marisma arregla lo primero. Lo segundo depende solo del lugar.

Y vale solo para la dirección en que está el mar. Una vertical con el mar al norte no gana nada hacia el sur.

## Terreno que baja hacia el mar

Una barranca o una ladera cambian dos cosas distintas.

### Efecto 1: la pendiente inclina el diagrama

Sobre un terreno que baja con una pendiente α, el diagrama completo se inclina hacia abajo ese mismo ángulo. Lo que sobre terreno plano salía a 15° ahora sale a 15° − α.

Una pendiente suave ya da varios dB a ángulos bajos, **sin mar**. Para que funcione, la pendiente tiene que mantenerse a lo largo de la franja del reflejo, calculada con el ángulo ψ + α. Con 10° reales y 5° de pendiente se entra con 15°: en 40 m hacen falta unos 155 m de ladera.

### Efecto 2: la altura deja ver el mar desde más lejos

Esta es la respuesta a si la zona se puede extender. Sí: cuando la antena está a una altura H sobre el nivel del mar, el reflejo sobre el agua cae a una distancia

\[
d = \frac{H}{\tan\psi}
\]

Si la orilla está **más cerca** que esa distancia y no hay nada que tape, el reflejo de ese ángulo ocurre sobre el mar aunque la antena esté tierra adentro. Una antena a 60 m de altura y a 300 m de la orilla aprovecha el mar para 10° casi como si estuviera en la playa.

### El costo de la altura: nulos

La altura no es gratis. La onda directa y la reflejada en el mar recorren caminos distintos, y a ciertos ángulos llegan en contrafase. El primer nulo aparece en

\[
\sin\psi = \frac{\lambda}{4H}
\]

Por debajo de λ/4 de altura no hay nulo. Más arriba, el nulo va bajando y puede caer justo donde se trabaja: una vertical de 40 m al borde de un acantilado de 60 m tiene un nulo cerca de 10°.

Esto vale para una antena **en el borde**, con el mar directamente abajo. Si la antena está retirada del borde, el reflejo de los ángulos medios ocurre en tierra y el nulo se llena. Es el caso más favorable: los ángulos bajos se reflejan en el mar y los medios en la ladera.

### Tablas de barranca por banda

Cada pestaña tiene dos tablas. La primera da, para cada combinación de ángulo real y pendiente, los dB que se ganan respecto del terreno plano y el largo de ladera que hace falta para lograrlos. La segunda da, para cada altura sobre el mar, el ángulo del primer nulo y la distancia a la que cae el reflejo en el agua.

=== "160 m"

    **Pendiente: dB ganados y largo de ladera necesario** (λ = 163,8 m)

    | Ángulo real | Pendiente de 3° | Pendiente de 5° | Pendiente de 10° |
    |---|---|---|---|
    | 5° | +2,3 dB · 2,1 km | +3,2 dB · 1,3 km | +4,5 dB · 600 m |
    | 10° | +0,9 dB · 800 m | +1,3 dB · 600 m | +2,1 dB · 340 m |
    | 15° | +0,5 dB · 420 m | +0,7 dB · 340 m | +1,2 dB · 220 m |

    **Altura: primer nulo y alcance del reflejo en el mar**

    | Altura sobre el mar | Primer nulo | Reflejo a 5° | Reflejo a 10° | Reflejo a 15° |
    |---|---|---|---|---|
    | 10 m | sin nulo | 115 m | 55 m | 35 m |
    | 30 m | sin nulo | 345 m | 170 m | 110 m |
    | 60 m | 43° | 685 m | 340 m | 225 m |
    | 100 m | 24° | 1,1 km | 565 m | 375 m |


=== "80 m"

    **Pendiente: dB ganados y largo de ladera necesario** (λ = 84,4 m)

    | Ángulo real | Pendiente de 3° | Pendiente de 5° | Pendiente de 10° |
    |---|---|---|---|
    | 5° | +2,6 dB · 1,1 km | +3,6 dB · 695 m | +5,3 dB · 310 m |
    | 10° | +1,1 dB · 410 m | +1,6 dB · 310 m | +2,5 dB · 175 m |
    | 15° | +0,6 dB · 215 m | +0,9 dB · 175 m | +1,5 dB · 115 m |

    **Altura: primer nulo y alcance del reflejo en el mar**

    | Altura sobre el mar | Primer nulo | Reflejo a 5° | Reflejo a 10° | Reflejo a 15° |
    |---|---|---|---|---|
    | 10 m | sin nulo | 115 m | 55 m | 35 m |
    | 30 m | 45° | 345 m | 170 m | 110 m |
    | 60 m | 21° | 685 m | 340 m | 225 m |
    | 100 m | 12° | 1,1 km | 565 m | 375 m |


=== "40 m"

    **Pendiente: dB ganados y largo de ladera necesario** (λ = 42,5 m)

    | Ángulo real | Pendiente de 3° | Pendiente de 5° | Pendiente de 10° |
    |---|---|---|---|
    | 5° | +2,8 dB · 545 m | +3,9 dB · 350 m | +5,7 dB · 155 m |
    | 10° | +1,2 dB · 205 m | +1,8 dB · 155 m | +2,9 dB · 90 m |
    | 15° | +0,7 dB · 110 m | +1,0 dB · 90 m | +1,7 dB · 55 m |

    **Altura: primer nulo y alcance del reflejo en el mar**

    | Altura sobre el mar | Primer nulo | Reflejo a 5° | Reflejo a 10° | Reflejo a 15° |
    |---|---|---|---|---|
    | 10 m | sin nulo | 115 m | 55 m | 35 m |
    | 30 m | 21° | 345 m | 170 m | 110 m |
    | 60 m | 10° | 685 m | 340 m | 225 m |
    | 100 m | 6° | 1,1 km | 565 m | 375 m |


=== "20 m"

    **Pendiente: dB ganados y largo de ladera necesario** (λ = 21,3 m)

    | Ángulo real | Pendiente de 3° | Pendiente de 5° | Pendiente de 10° |
    |---|---|---|---|
    | 5° | +2,8 dB · 275 m | +4,0 dB · 175 m | +5,9 dB · 80 m |
    | 10° | +1,3 dB · 105 m | +1,9 dB · 80 m | +3,0 dB · 45 m |
    | 15° | +0,7 dB · 55 m | +1,1 dB · 45 m | +1,8 dB · 30 m |

    **Altura: primer nulo y alcance del reflejo en el mar**

    | Altura sobre el mar | Primer nulo | Reflejo a 5° | Reflejo a 10° | Reflejo a 15° |
    |---|---|---|---|---|
    | 10 m | 32° | 115 m | 55 m | 35 m |
    | 30 m | 10° | 345 m | 170 m | 110 m |
    | 60 m | 5° | 685 m | 340 m | 225 m |
    | 100 m | 3° | 1,1 km | 565 m | 375 m |


=== "15 m"

    **Pendiente: dB ganados y largo de ladera necesario** (λ = 14,1 m)

    | Ángulo real | Pendiente de 3° | Pendiente de 5° | Pendiente de 10° |
    |---|---|---|---|
    | 5° | +2,9 dB · 180 m | +4,1 dB · 115 m | +6,0 dB · 50 m |
    | 10° | +1,3 dB · 70 m | +1,9 dB · 50 m | +3,0 dB · 30 m |
    | 15° | +0,7 dB · 35 m | +1,1 dB · 30 m | +1,9 dB · 19 m |

    **Altura: primer nulo y alcance del reflejo en el mar**

    | Altura sobre el mar | Primer nulo | Reflejo a 5° | Reflejo a 10° | Reflejo a 15° |
    |---|---|---|---|---|
    | 10 m | 21° | 115 m | 55 m | 35 m |
    | 30 m | 7° | 345 m | 170 m | 110 m |
    | 60 m | 3° | 685 m | 340 m | 225 m |
    | 100 m | 2° | 1,1 km | 565 m | 375 m |


=== "10 m"

    **Pendiente: dB ganados y largo de ladera necesario** (λ = 10,6 m)

    | Ángulo real | Pendiente de 3° | Pendiente de 5° | Pendiente de 10° |
    |---|---|---|---|
    | 5° | +2,9 dB · 135 m | +4,1 dB · 85 m | +6,0 dB · 40 m |
    | 10° | +1,3 dB · 50 m | +1,9 dB · 40 m | +3,0 dB · 20 m |
    | 15° | +0,7 dB · 25 m | +1,1 dB · 20 m | +1,9 dB · 14 m |

    **Altura: primer nulo y alcance del reflejo en el mar**

    | Altura sobre el mar | Primer nulo | Reflejo a 5° | Reflejo a 10° | Reflejo a 15° |
    |---|---|---|---|---|
    | 10 m | 15° | 115 m | 55 m | 35 m |
    | 30 m | 5° | 345 m | 170 m | 110 m |
    | 60 m | 3° | 685 m | 340 m | 225 m |
    | 100 m | 2° | 1,1 km | 565 m | 375 m |

Cómo leerlas, con un ejemplo en 40 m: antena a 30 m de altura sobre una ladera de 5° que llega al mar a 300 m. Para 10° reales, la pendiente suma 1,8 dB si la ladera mide al menos 155 m, cosa que se cumple. El reflejo en el mar a 10° cae a 170 m, que todavía es ladera, así que a 10° manda la pendiente. A 5° cae a 345 m, ya en el agua: ahí manda el mar. El primer nulo está en 21°, por encima de los ángulos de trabajo.

### En resumen, por tipo de lugar

| Lugar | Qué esperar |
|---|---|
| En la playa, a nivel del mar | El mejor caso. Toda la ventaja en todos los ángulos |
| Plano, a 100 a 200 m de la orilla | Se conserva la mayor parte en 80 y 160 m, y más de la mitad en 40 m |
| Plano, a 1 km o más | Solo quedan los ángulos muy bajos |
| Ladera suave que baja al mar, antena arriba | Muy bueno: la pendiente suma y el mar se ve desde lejos |
| Borde de acantilado alto | Excelente a ángulos muy bajos, con riesgo de nulos a ángulos medios en 40 m |
| Terreno que sube hacia el destino | Malo, con mar o sin él |

## Cómo analizar un lugar real

### Qué hace HFTA y qué no

HFTA, de Dean Straw N6BV, es el programa de referencia para analizar el efecto del terreno, y viene con *The ARRL Antenna Book*. Calcula el diagrama vertical sobre el perfil real del terreno, con reflexiones y difracción.

Tiene un límite que importa acá: **HFTA trabaja solo con polarización horizontal**. Sirve para Yagis y dipolos. No calcula verticales.

Así que para un 4 Square no hay un programa equivalente al alcance del aficionado. Lo que sí se puede hacer es usar las mismas herramientas para obtener el **perfil del terreno** y leerlo con las tablas de este capítulo. Y si en el lugar hay además antenas horizontales, HFTA las analiza con esos mismos perfiles.

### Paso 1: obtener el perfil

Los datos de altura del terreno de casi todo el mundo son públicos. Vienen de la misión SRTM, un radar que voló en el transbordador espacial en el año 2000, de la NASA y la agencia geoespacial de defensa de Estados Unidos. La resolución es de unos 30 m.

Hay tres formas de usarlos, de la más simple a la más completa:

1. **Google Earth Pro**, gratuito. Con la herramienta de ruta se traza una línea desde la antena en la dirección de interés, de unos 5 km, y con el botón derecho se elige «Mostrar perfil de elevación».
2. **El servicio de K6TU** (k6tu.net), que genera automáticamente los perfiles en el formato de HFTA para todas las direcciones a partir de las coordenadas.
3. **Los archivos SRTM directos**, para quien quiera procesarlos por su cuenta.

Conviene sacar un perfil para cada dirección importante. Para un 4 Square, las ocho direcciones.

### Paso 2: leer tres datos de cada perfil

| Dato | Cómo se obtiene |
|---|---|
| **D**: distancia a la orilla | Donde el perfil llega a altura cero y se queda ahí |
| **H**: altura de la antena sobre el mar | La altura del primer punto del perfil |
| **α**: pendiente media | Diferencia de altura dividida por la distancia, en el tramo que indica la primera tabla para el ángulo de interés |

Para pasar de pendiente a grados: una caída de 9 m cada 100 m son 5°, y de 18 m cada 100 m son 10°.

Además hay que mirar si hay **algo que tape**: una loma entre la antena y el destino. Un obstáculo que subtiende 5° visto desde la antena bloquea todo lo que sale por debajo de 5°.

### Paso 3: aplicar las tablas

1. Elegir el ángulo de trabajo de la banda. Como orientación: 20° o más en 160 m, 15° a 20° en 80 m, 10° a 15° en 40 m, 5° a 12° en 20 m y 3° a 10° en 15 y 10 m.
2. Si el terreno es plano hasta el mar: tabla de distancia a la orilla.
3. Si hay pendiente o altura: tablas de barranca de esa banda.
4. Repetir para cada dirección y comparar.

### Paso 4: comparar lugares, no predecir valores

El resultado sirve para decidir **dónde** poner el array dentro de un terreno, o para elegir entre dos lugares. Diferencias de 3 dB o más entre dos opciones son confiables como tendencia. Diferencias de 1 dB no significan nada con este método.

<div class="resumen" markdown>

**Para llevarse**

- El reflejo se arma en una franja que para ángulos bajos mide decenas de longitudes de onda.
- Sobre terreno plano, la ventaja del mar a 10° a 15° se conserva hasta unos 100 a 300 m de la orilla, según la banda.
- Una pendiente hacia el destino suma varios dB a ángulos bajos, con mar o sin él.
- La altura sobre el mar deja aprovecharlo desde más lejos, y si es mucha puede meter nulos.
- HFTA no calcula verticales. El perfil del terreno más estas tablas permiten comparar lugares.

</div>
