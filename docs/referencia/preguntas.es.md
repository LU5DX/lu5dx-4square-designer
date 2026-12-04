# Preguntas frecuentes

??? question "Mi vertical da ROE 1:1. ¿Quiere decir que anda bien?"
    No necesariamente. La ROE dice que la carga está adaptada a la línea. La resistencia que produce esa ROE puede ser de radiación o de pérdida. Ver [Cómo funciona una vertical](../fundamentos/vertical.md).

??? question "¿Cuántos radiales necesito?"
    En el suelo, 16 como mínimo y 30 a 60 para un buen sistema. Elevados, cuatro alcanzan y ocho son más tolerantes a diferencias. Ver [Radiales](../fundamentos/radiales.md).

??? question "¿Radiales elevados o en el suelo?"
    Los elevados necesitan mucho menos alambre para la misma eficiencia, pero exigen altura, simetría y ajuste. Los del suelo no tienen ajuste y molestan menos, pero hacen falta muchos.

??? question "¿Por qué coaxial de 75 Ω si mi equipo es de 50 Ω?"
    Cada salida del híbrido es de 50 Ω y alimenta dos verticales en paralelo, así que cada rama tiene que presentar unos 100 Ω. Una línea de λ/4 de 75 Ω transforma los 50 Ω de cada vertical en 112 Ω, y dos en paralelo dan 56 Ω. Con líneas de 50 Ω una parte importante de la potencia termina en la carga fantasma.

??? question "¿Qué frente/espalda puedo esperar de verdad?"
    Con una caja de híbrido bien armada, entre 10 y 15 dB según la dirección. Los 20 dB o más de los cálculos ideales requieren corrientes exactas, que se consiguen con redes ajustadas para cada dirección. Ver [El 4 Square](../arrays/four-square.md).

??? question "¿Para qué sirve mirar la potencia en la carga fantasma?"
    Es el indicador más simple de la salud del array. Si sube respecto de lo habitual, algo cambió: un radial cortado, un conector con agua o un relé que no cierra.

??? question "¿Sirve un 4 Square para recibir?"
    Sí, y suele ser donde más se nota, porque atenúa el ruido y las señales que llegan de atrás y de los costados.

??? question "¿Puedo usar el Designer sin internet?"
    Sí. Es un único archivo que se guarda desde el navegador y funciona sin conexión.
