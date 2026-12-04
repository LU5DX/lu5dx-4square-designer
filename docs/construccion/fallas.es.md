# Fallas y diagnóstico

Un 4 Square que funcionaba y dejó de funcionar casi siempre tiene una falla simple: un cable, un conector, un relé o un radial. La simetría del array y el registro de mediciones del ajuste permiten encontrarla sin desarmar todo.

## Primero, comparar con el registro

Repetir las lecturas de ROE y de potencia en la carga en las ocho direcciones y compararlas con las anotadas en el [ajuste](ajuste.md). Hay tres resultados posibles:

| Qué cambió | Dónde buscar |
|---|---|
| Todas las direcciones, por igual | Algo común: coaxial principal, híbrido, carga, alimentación de relés |
| Algunas direcciones sí y otras no | Una vertical, una línea o un relé |
| Nada cambió, pero «anda peor» | Propagación, ruido local o el receptor. El array probablemente esté bien |

## Síntomas y causas

| Síntoma | Causa probable |
|---|---|
| ROE alta en todas las direcciones | Coaxial principal, conector de entrada, capacitor del híbrido en corto o abierto |
| Mucha potencia en la carga en todas las direcciones | Híbrido fuera de frecuencia, las cuatro líneas mal, verticales desintonizadas por un cambio del entorno |
| Mucha potencia en la carga en algunas direcciones | Una vertical o una línea con problemas |
| No cambia nada al girar la perilla | Sin tensión de relés: fuente, fusible, cable de control, retorno |
| Una dirección no responde y las demás sí | Un relé o un hilo del cable de control |
| El máximo está en la dirección equivocada | Líneas cruzadas en la caja tras un mantenimiento |
| Buen frente/espalda en seco, malo con lluvia | Agua en un conector o en la caja |
| Empeora de a poco durante meses | Corrosión en uniones de radiales o en las bases |
| Potencia en la carga que sube mientras se transmite | Un componente que se calienta: capacitor, toroide, contacto de relé |

## Encontrar la vertical mala

Cada vertical cumple un papel distinto en cada dirección. Anotando en qué direcciones aparece el problema se identifica cuál es.

En modo diagonal las dos verticales laterales comparten una salida del híbrido, y la trasera y la frontal comparten la otra. Una vertical con problemas desbalancea el par en el que está. Al girar la perilla esa vertical cambia de par y de papel, y las lecturas cambian con ella: las direcciones donde el problema se ve igual son las que la tienen en el mismo papel.

Con la sospecha armada, se va al campo:

1. Desconectar las cuatro líneas en las bases.
2. Medir cada vertical sola, como en el ajuste original. Comparar con la planilla.
3. La que cambió es la que hay que revisar.

Si las cuatro verticales miden bien, se miden las cuatro líneas: desconectadas en ambos extremos, con el lado lejano abierto, buscando la frecuencia de λ/4.

## Radiales

Un radial elevado cortado desplaza la resonancia de su vertical y cambia su resistencia. Se detecta en la medición de la vertical sola.

En radiales sobre el suelo, perder uno entre treinta no se nota. Lo que sí falla con el tiempo es la **unión** de todos ellos en la base: es el punto con más corriente del sistema y está a la intemperie.

## Conectores y agua

El agua dentro de un coaxial cambia su factor de velocidad y sus pérdidas, y una línea de λ/4 deja de serlo. Un conector con agua suele mostrar una resistencia de aislación baja, medible con un tester entre el vivo y la malla con el cable desconectado en ambas puntas: tiene que dar circuito abierto.

Si un cable tomó agua, se reemplaza. No se seca.

## Relés

- **No cierra:** medir la tensión que llega a la bobina con el relé activado.
- **Contacto quemado:** resistencia alta e inestable. Suele ser consecuencia de haber conmutado con potencia.
- **Pegado:** la dirección no cambia aunque la tensión esté. Golpear suavemente la caja a veces lo confirma.

Los relés de la caja son piezas de desgaste. Conviene tener repuestos del mismo modelo.

## Revisión anual

1. Medir las cuatro verticales solas y comparar con la planilla.
2. Revisar todas las uniones de radiales en las bases. Limpiar y proteger.
3. Abrir la caja: buscar humedad, insectos, componentes decolorados.
4. Revisar el sellado de todos los conectores.
5. Repetir las lecturas de ROE y carga en las ocho direcciones y agregarlas al registro.
6. Verificar riendas y tensores: una vertical que se inclinó cambió su relación con las otras tres.

<div class="resumen" markdown>

**Para llevarse**

- Comparar siempre contra el registro del ajuste.
- Falla en todas las direcciones: algo común. Falla en algunas: una rama.
- La potencia en la carga es el primer instrumento.
- Las fallas más frecuentes son agua, corrosión y relés.

</div>
