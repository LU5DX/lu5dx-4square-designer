# Radiales

Los radiales son la mitad de la antena que no se ve. Su trabajo es darle a la corriente de la base un camino de retorno por cobre, para que no tenga que volver por la tierra, que es mala conductora y convierte potencia en calor.

Hay tres formas de ponerlos, y cada una tiene reglas distintas.

<figure markdown>
  ![Radiales en el suelo, elevados horizontales y elevados con pendiente](../assets/tipos-de-radiales_es.svg)
  <figcaption>Los valores de resistencia son de NEC-2 con cuatro radiales en 7,05 MHz.</figcaption>
</figure>

## Radiales en el suelo

Apoyados sobre el pasto o enterrados unos centímetros. El suelo los desintoniza por completo, así que **no son resonantes y su largo no es crítico**. Lo que cuenta es la cantidad.

| Cantidad | Qué esperar |
|---|---|
| 4 a 8 | Funciona, con pérdida apreciable. Aceptable solo como punto de partida |
| 16 | Mínimo razonable |
| 30 a 60 | Buen sistema. De acá en más cada radial agrega poco |
| 120 | Norma de radiodifusión. No es un requisito para un radioaficionado |

Dos criterios para repartir el alambre:

- **Muchos y cortos rinden más que pocos y largos.** Con una cantidad fija de alambre conviene hacer más radiales. Con 16 radiales no tiene sentido pasar de λ/8 cada uno, y recién con 60 o más se aprovecha el λ/4 completo.
- **El alambre puede ser fino.** La corriente de la base se reparte entre todos. Con 30 radiales, cada uno lleva la treintava parte.

## Radiales elevados

Tendidos en el aire, aislados del suelo. Acá las reglas se invierten: **son pocos, son resonantes y su largo importa**.

- **Cantidad:** cuatro alcanzan, y ocho son más tolerantes.
- **Largo:** el punto de partida es el largo del elemento irradiante más 5 %.
- **Altura:** cuanto más alto, menos pérdida. Con 2 a 3 m en 40 m y 3 a 5 m en 80 m ya se está bien.
- **Simetría:** todos iguales y repartidos parejo alrededor de la base.

!!! example "Ejemplo: 7,050 MHz"
    Elemento irradiante: 10,10 m

    Radiales: 10,10 × 1,05 = **10,60 m** cada uno

    El ajuste fino se hace cortando todos por igual, nunca uno solo.

Rudy Severns, N6LF, midió sistemas reales durante años y publicó los resultados en QEX. Dos de sus conclusiones importan acá. La primera es que cuatro radiales elevados a poco más de un metro rindieron en sus pruebas como unos 64 radiales en el suelo. La segunda es la contracara: con solo cuatro, el sistema es sensible a diferencias pequeñas entre un radial y otro, y un radial distinto de los demás desbalancea las corrientes y deforma el diagrama. Con más radiales esa sensibilidad baja.

!!! warning "Radiales elevados muy bajos"
    Por debajo de un metro, parte de la corriente vuelve a circular por la tierra y la pérdida sube. NEC-2 subestima ese efecto, así que para radiales muy bajos conviene creerle más al analizador que al modelo. Ver [Modelado con NEC-2](../referencia/nec.md).

## Ohms buenos y ohms malos

Una vertical con radiales elevados horizontales tiene una resistencia baja en la base. Esta tabla sale de NEC-2 con cuatro radiales horizontales sobre suelo promedio:

| Altura de los radiales | R en la base | Ganancia a 22° |
|---|---|---|
| 6,0 m | 22 Ω | 0,10 dBi |
| 3,0 m | 27 Ω | 0,09 dBi |
| 1,5 m | 31 Ω | −0,07 dBi |
| 0,7 m | 34 Ω | −0,25 dBi |

Al bajar los radiales la resistencia sube y la ganancia baja. Esos ohms que se agregan son **ohms malos**: pérdida en el suelo.

Ahora la misma antena con la base a 6 m y los radiales bajando en pendiente desde la base:

| Pendiente | R en la base | Ganancia a 22° |
|---|---|---|
| 0° (horizontales) | 22 Ω | 0,10 dBi |
| 10° | 32 Ω | 0,15 dBi |
| 20° | 44 Ω | 0,16 dBi |
| 30° | 58 Ω | 0,14 dBi |

La resistencia sube unos 5 Ω por cada 5° de pendiente y la ganancia no se mueve. Son **ohms buenos**: resistencia de radiación. La antena empieza a parecerse a un dipolo vertical, que tiene una resistencia más alta sin perder nada.

De acá sale la regla práctica de esta guía:

!!! tip "Cómo llegar a 50 Ω"
    Primero se baja la pérdida todo lo posible: radiales altos, simétricos y en cantidad suficiente. Después, si la resistencia quedó por debajo de 50 Ω, se sube con pendiente. Una pendiente de 20° a 25° lleva una vertical con radiales altos a la zona de 50 Ω.

    Llegar a 50 Ω con pérdida también da ROE 1:1, pero se paga en señal.

El analizador no puede decir cuántos de los ohms medidos son buenos y cuántos malos. Como ejemplo real, una vertical de 80 m de LU5DX con cuatro radiales bajos mide 49 Ω, mientras que NEC-2 predice bastante menos para esa geometría. La diferencia es, en buena parte, pérdida que el modelo no ve. Para separar una cosa de la otra hay que comparar con una geometría conocida o medir intensidad de campo.

## En un 4 Square: radiales que se cruzan

Las cuatro verticales están a λ/4 entre sí y los radiales miden algo más que eso, de modo que los de una vertical invaden el terreno de la vecina. Dos radiales resonantes que se cruzan casi tocándose se acoplan, y el diagrama se deforma de maneras difíciles de diagnosticar.

- Separar los cruces **50 cm o más** en vertical, poniendo las bases a alturas alternadas o dando pendientes distintas.
- No unir eléctricamente radiales de verticales distintas.
- Mantener la misma disposición en las cuatro verticales: lo que importa en un array es que las cuatro sean iguales.

<div class="resumen" markdown>

**Para llevarse**

- En el suelo: muchos, sin medida crítica. Dieciséis como mínimo, 30 a 60 bien.
- Elevados: pocos, resonantes, iguales y lo más altos que se pueda.
- La resistencia sola no dice si la antena es eficiente.
- La pendiente sube la resistencia sin agregar pérdida.
- En un array, los cruces de radiales van separados medio metro o más.

</div>

Sigue: [Medir y ajustar una vertical](medir.md).
