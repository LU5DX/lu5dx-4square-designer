# Componentes para potencia

Con 100 W casi cualquier componente sirve. A partir de 1 kW cada pieza de la caja enfasadora tiene que elegirse por la tensión y la corriente que va a soportar, y con margen para el día en que algo falle.

Todos los valores de esta página corresponden al ejemplo de 7,05 MHz. El Designer los recalcula para otra banda y otra potencia.

## El toroide del híbrido

Se usa polvo de hierro, **material 2 (rojo)**, que tiene pocas pérdidas en HF baja y no se satura fácilmente. Las ferritas no sirven para esta función.

| Potencia | Núcleo | Alambre |
|---|---|---|
| Hasta 500 W | T157-2 | AWG 16 con aislación de PTFE |
| Hasta 1500 W | T200-2 o T225-2 | AWG 14 con PTFE |
| Hasta 3000 W | T300-2, o dos T200-2 apilados | AWG 12 con PTFE |
| Más de 3000 W | T400-2, o tres T200-2 apilados | AWG 10 a 12 con PTFE |

Los dos bobinados se hacen **bifilares**: los dos alambres juntos y paralelos, bobinados a la vez, para que el acoplamiento entre ambos sea lo más alto posible.

!!! example "Ejemplo: 1,13 µH sobre T200-2"
    El Designer da unas 10 vueltas bifilares. El número exacto se ajusta midiendo la inductancia de un bobinado con el otro abierto, y separando o juntando vueltas.

## Capacitores

Los capacitores del híbrido trabajan con tensión de RF y, sobre todo, con **corriente** de RF. Los cerámicos comunes de disco se calientan y derivan. Sirven mica plateada, cerámicos de RF clase 1 (C0G/NP0) de alta tensión, o capacitores de transmisión.

Para 1500 W el cálculo da unos 190 V de pico y cerca de 2 A sobre cada capacitor de 226 pF. La regla de la guía es elegir una tensión nominal de **al menos tres veces el pico calculado**.

### Bancos con redundancia

En lugar de un capacitor grande conviene un banco de varios chicos, por dos razones: la corriente se reparte, y si uno falla el array sigue funcionando.

El arreglo por defecto del Designer es de **3 ramas en paralelo, cada una con 2 capacitores en serie**:

| | Valor |
|---|---|
| Capacidad total buscada | 226 pF |
| Cada capacitor | 150 pF |
| Corriente por rama | 0,65 A |
| Tensión nominal recomendada | 500 V |

Dos de 150 pF en serie dan 75 pF, y tres ramas en paralelo dan 225 pF.

Si un capacitor se pone en corto, su rama queda con el otro capacitor solo y la capacidad total sube. El híbrido se desajusta un poco: la ROE pasa a 1,6:1 y el frente/espalda baja apenas, pero el array sigue en el aire y el concurso no se pierde.

## Relés

Lo que define un relé para RF es la corriente que soportan los contactos cerrados y la aislación entre contactos abiertos.

| Potencia | Tipo | Ejemplos |
|---|---|---|
| Hasta 800 W | Relé de placa de 16 A | Omron G2R-1-E, Schrack RT314 |
| Hasta 2000 W | Relé de potencia de 30 A | TE/Potter & Brumfield T92, Omron G8P |
| Más de 2000 W | Relé de vacío | Jennings RJ1A, Kilovac HC-1, Gigavac G2 |

En el ejemplo de 1500 W, cada vertical lleva unos 3 A y la tensión en las líneas es de unos 240 V eficaces. Un T92 lo maneja con margen.

Siempre con **conmutación en frío**: sin RF en el momento del cambio.

## Carga fantasma

En funcionamiento normal disipa poco: con líneas de 75 Ω, de 3 a 20 W sobre 1500 W. Pero tiene que sobrevivir a una falla. Si una vertical se abre o un relé no cierra, a la carga puede ir una fracción grande de la potencia hasta que el operador lo note.

El Designer la dimensiona en **10 % de la potencia del transmisor** como mínimo: 150 W para 1500 W. Una resistencia no inductiva sobre disipador, fuera de la caja o con ventilación.

## Qué pasa con ROE alta

Todos los cálculos suponen el array funcionando bien. Con una falla, las tensiones dentro de la caja pueden duplicarse. De ahí salen los márgenes: tres veces en capacitores, relés holgados y una carga que aguante.

La protección real es el **detector de la carga** más la protección de ROE del amplificador. Si la potencia en la carga sube, se deja de transmitir y se va a mirar.

## Dos arrays

Con dos 4 Square y un Master Phaser, cualquiera de los dos puede quedar funcionando solo y recibir toda la potencia. Cada caja enfasadora se dimensiona entonces para la **potencia total**, no para la mitad.

<div class="resumen" markdown>

**Para llevarse**

- Toroides de polvo de hierro, material 2, bobinado bifilar.
- Capacitores de RF, en banco serie-paralelo, con tensión nominal de tres veces el pico.
- Relés según la corriente, siempre conmutados en frío.
- Carga fantasma para el 10 % de la potencia.

</div>
