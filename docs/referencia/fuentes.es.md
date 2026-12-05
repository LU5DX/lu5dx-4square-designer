# Fuentes y lecturas

Esta guía resume y ordena el trabajo de muchos autores. Lo que sigue es de dónde salen las ideas principales y dónde profundizar.

## Libros

- **John Devoldere, ON4UN, *ON4UN's Low-Band DXing*** (ARRL, 5.ª edición). La referencia sobre antenas para bandas bajas. Los capítulos sobre verticales y arrays enfasados son la base de buena parte de esta guía.
- ***The ARRL Antenna Book***. Capítulos sobre efectos del suelo y arrays de múltiples elementos.

## Artículos y sitios

- **Rudy Severns, N6LF**, «Experimental Determination of Ground System Performance for HF Verticals», serie de siete partes en QEX. Mediciones de radiales en el suelo y elevados.
- **Rudy Severns, N6LF**, «Some Thoughts on Vertical Ground Systems Over Saltwater», material suplementario de *The ARRL Antenna Book*.
- **Dean Straw, N6BV**. El programa HFTA de análisis de terreno (solo polarización horizontal) y sus presentaciones sobre el tema.
- **Stu, K6TU** (k6tu.net). Generación automática de perfiles de terreno a partir de datos SRTM.
- **Roy Lewallen, W7EL**. Forzado de corriente con líneas de λ/4 y red L para arrays, y el programa EZNEC.
- **Al Christman, K3LC**. Alimentación del 4 Square por los lados para obtener ocho direcciones, publicado en *National Contest Journal*.
- **Tom Rauch, W8JI** (w8ji.com). Artículos sobre radiales, sistemas de tierra y enfase.
- **L. B. Cebik, W4RNL**. Artículos sobre modelado de verticales y sus sistemas de radiales.
- **Klaus Solbach, DF6QV**. Documentos sobre diseño de 4 Square con híbrido y líneas de 75 Ω.
- **Jan Šustr, OK2ZAW / RemoteQTH** (remoteqth.com). Hardware abierto de caja enfasadora y controlador, tomado como referencia de construcción.

## Programas

- **NEC-2**, del Lawrence Livermore National Laboratory. El Designer usa **nec2c**, la versión en C de Neoklis Kyriazis 5B4AZ, que es de dominio público.

## Cómo se calcularon los valores

Los valores marcados como calculados salen del modelo del Designer, que usa impedancias mutuas por el método de la FEM inducida, o de NEC-2 sobre suelo promedio (permitividad 13, conductividad 5 mS/m). Los programas que generan las figuras están en la carpeta `tools` del repositorio.

## Licencias

El texto y las figuras de esta guía tienen licencia Creative Commons BY-SA 4.0. El Designer tiene licencia GNU GPL v3. Los diseños de RemoteQTH tienen sus propias licencias Creative Commons y no forman parte de este trabajo.
