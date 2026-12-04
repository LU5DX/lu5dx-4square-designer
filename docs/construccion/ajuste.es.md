# Ajuste paso a paso

El orden importa. Cada paso supone que el anterior quedó bien, y saltear uno lleva a perseguir problemas que en realidad están más atrás.

## Qué se calcula y qué se ajusta

| Se calcula antes, en el Designer | Se ajusta en el campo |
|---|---|
| Lado del cuadrado y ubicación de las bases | Largo final de cada elemento |
| Largo aproximado de elementos y radiales | Largo final de los radiales elevados |
| Valores del híbrido: inductancia y capacidad | Vueltas del toroide, midiendo |
| Largo aproximado de las líneas | Largo final de las líneas, con el analizador |
| Componentes según potencia | Mínimo de potencia en la carga |

Regla general: la **geometría** se calcula y se respeta. Los **largos eléctricos** se calculan como punto de partida y se terminan midiendo.

## Paso 1: marcar el terreno

1. Clavar una estaca en el centro.
2. Marcar las cuatro esquinas a la distancia «centro a cada vertical» que da el Designer.
3. Verificar los cuatro lados y las dos diagonales. Los lados iguales entre sí, las diagonales iguales entre sí.
4. Anotar hacia dónde apunta cada diagonal con una brújula, corrigiendo la declinación magnética.

Una tolerancia de 5 cm en 40 m es suficiente.

## Paso 2: una vertical

Armar una sola vertical con sus radiales y dejarla resonante y medida, como se explica en [Medir y ajustar una vertical](../fundamentos/medir.md). No seguir hasta que esta quede bien.

## Paso 3: las otras tres

Copiar la primera con las mismas medidas. Medir cada una **con las otras tres desconectadas y con el vivo al aire**. Retocar hasta que las cuatro coincidan en resonancia y en resistencia.

Si una no se deja igualar, hay algo distinto en su entorno. Encontrarlo ahora.

## Paso 4: las líneas

Cortar las cuatro líneas con el analizador según [Líneas de coaxial](../arrays/lineas.md). Las cuatro a la misma frecuencia.

## Paso 5: la caja en el banco

Antes de llevarla al campo:

1. Medir la inductancia de cada bobinado del híbrido.
2. Poner cargas de 50 Ω en las dos salidas y en el puerto de la carga. La entrada tiene que mostrar ROE cercana a 1:1 en la frecuencia de diseño.
3. Con poca potencia, verificar que las dos salidas tengan la misma tensión.
4. Probar cada posición del controlador y verificar con un tester qué relés cierran.

## Paso 6: todo conectado, con poca potencia

Con 10 a 50 W:

1. Medir la ROE a la entrada de la caja en cada dirección. Tiene que ser baja y parecida en las cuatro diagonales, y parecida entre sí en los cuatro lados.
2. Leer la potencia en la carga en cada dirección.

!!! tip "Lo que hay que mirar"
    Las cuatro direcciones diagonales tienen que dar **lo mismo entre sí**, y las cuatro de lado también. El array es simétrico, y si una dirección da distinto, la asimetría señala cuál vertical o cuál línea tiene el problema.

## Paso 7: buscar el mínimo en la carga

Si la potencia en la carga es mayor que la esperada en todas las direcciones por igual, el problema es común: la frecuencia central del híbrido o el largo de las cuatro líneas.

Barrer la frecuencia y ver dónde está el mínimo:

- Mínimo **por debajo** de la frecuencia de diseño: el híbrido o las líneas están largos.
- Mínimo **por encima**: están cortos.

## Paso 8: comprobar que el haz existe

1. Sintonizar una señal estable de dirección conocida: una baliza, una estación de radiodifusión, un colega a algunos kilómetros.
2. Girar la perilla por las ocho posiciones y anotar el nivel en cada una.
3. El máximo tiene que estar en la dirección correcta y el mínimo en la opuesta.

Si el máximo aparece a 90° o a 180° de donde debería, dos líneas están cruzadas en la caja o la orientación quedó mal anotada.

Las señales locales llegan por onda de superficie con ángulo cero, y dan frentes/espalda distintos de los que se ven con señales de DX. Sirven para verificar la dirección, no para medir el array.

## Paso 9: con potencia

Subir de a poco, mirando la carga. La proporción entre potencia en la carga y potencia directa tiene que mantenerse. Si sube más rápido que la potencia, algo se está calentando o hay un arco.

## Paso 10: dejar registro

Anotar, para cada dirección, ROE y potencia en la carga, con la fecha. Es la línea de base para el mantenimiento y el punto de partida de [Fallas y diagnóstico](fallas.md).

<div class="resumen" markdown>

**Para llevarse**

- Una vertical bien, después cuatro iguales, después las líneas, después la caja.
- La simetría es la herramienta: direcciones equivalentes dan lecturas equivalentes.
- El mínimo de potencia en la carga es el indicador del ajuste.
- Anotar todo al terminar.

</div>
