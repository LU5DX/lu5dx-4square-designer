# Caja enfasadora y controlador

Un 4 Square tiene dos cajas, y conviene llamarlas siempre igual.

<figure markdown>
  ![Diagrama en bloques del sistema: shack y campo](../assets/sistema-bloques_es.svg)
  <figcaption>Entre el shack y el campo van un coaxial y un cable de control.</figcaption>
</figure>

**Caja enfasadora.** Va en el campo, en el centro del cuadrado. Maneja RF: adentro están el híbrido, el inversor de 180°, los relés y los conectores para las cuatro líneas, la entrada y la carga.

**Controlador.** Va en el shack. No maneja RF: tiene la perilla de dirección, las luces y la fuente que alimenta los relés. Hay **un controlador por array**.

## La referencia: RemoteQTH

Jan Šustr, OK2ZAW, publica en remoteqth.com los diseños abiertos de una caja enfasadora y de un controlador para 4 Square, con esquemas, placas y lista de materiales. Esta guía los toma como referencia de construcción en lugar de proponer placas propias, por tres razones: están probados, se consiguen armados o en kit, y la documentación es completa.

Los archivos originales están en su sitio, con licencia Creative Commons. No se copian acá.

## Qué hace la caja al cambiar de dirección

El híbrido entrega siempre lo mismo: una salida a 0° y otra a −90°. Los relés deciden **qué vertical se conecta a qué salida**, y cuál pasa además por el inversor.

| Modo | A la salida de 0° | A la salida de −90° | Por el inversor |
|---|---|---|---|
| Diagonal | Trasera y frontal | Las dos laterales | La frontal |
| Lado | Las dos traseras | Las dos frontales | Ninguna |

Girar la perilla es reasignar esos papeles entre las cuatro verticales.

## El cable de control

Un cable de red de ocho hilos alcanza:

| Hilos | Función |
|---|---|
| 6 | Líneas de relés |
| 1 | Retorno común |
| 1 | Tensión continua del detector de potencia en la carga |

Para tendidos largos conviene verificar la caída de tensión: los relés de 12 V necesitan llegar con más de 10 V. Si no llegan, se alimenta con 13,8 V o se duplican hilos.

## El detector de la carga

Un diodo y un divisor resistivo sobre la carga fantasma producen una tensión continua proporcional a la potencia que llega ahí. Esa tensión viaja por el octavo hilo hasta un instrumento o un LED en el controlador.

Sirve para dos cosas: ajustar el array buscando el mínimo, y enterarse de una falla sin salir del shack. Los valores para cada potencia los da el Designer.

## Reglas de montaje

!!! warning "Nunca cambiar de dirección transmitiendo"
    Los relés están dimensionados para **conducir** la corriente de RF, no para cortarla. Conmutar con potencia quema los contactos. El controlador debe bloquearse con el PTT o, como mínimo, hay que tener la disciplina de soltar antes de girar.

- **Caja estanca** con respiradero abajo. La condensación hace más daño que la lluvia.
- **Conectores hacia abajo** o hacia los costados, sellados con cinta autovulcanizante.
- **Cables adentro cortos y simétricos.** Dentro de la caja, cada centímetro de diferencia entre ramas es fase.
- **La carga fantasma, afuera o con buena disipación.** En una falla recibe una fracción grande de la potencia.
- **Puesta a tierra** de la caja con una jabalina propia, y descargadores en el cable de control en el extremo del shack. El array es el punto más alto del campo.
- **Las mallas de las cuatro líneas se unen en la caja.** En las bases, la malla va a los radiales de esa vertical y a nada más.

## Dos arrays

Con dos 4 Square, todo esto se duplica: dos cajas enfasadoras y dos controladores, cada array completo y capaz de funcionar solo. Lo que los combina es una tercera caja, el [Master Phaser](master-phaser.md).

<div class="resumen" markdown>

**Para llevarse**

- Caja enfasadora en el campo, con RF. Controlador en el shack, con continua.
- Un coaxial y un cable de ocho hilos entre ambos.
- Hardware abierto de RemoteQTH como referencia.
- No se conmuta con potencia.

</div>
