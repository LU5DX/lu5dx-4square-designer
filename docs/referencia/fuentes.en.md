# Sources and reading

This guide condenses and organises the work of many authors. Below is where the main ideas come from and where to dig deeper.

## Books

- **John Devoldere, ON4UN, *ON4UN's Low-Band DXing*** (ARRL, 5th edition). The reference on low-band antennas. Its chapters on verticals and phased arrays underlie much of this guide.
- ***The ARRL Antenna Book***. Chapters on ground effects and multi-element arrays.

## Articles and sites

- **Rudy Severns, N6LF**, "Experimental Determination of Ground System Performance for HF Verticals", a seven-part series in QEX. Measurements of ground and elevated radials.
- **Rudy Severns, N6LF**, "Some Thoughts on Vertical Ground Systems Over Saltwater", supplemental material to *The ARRL Antenna Book*.
- **Dean Straw, N6BV**. The HFTA terrain analysis program (horizontal polarization only) and his presentations on the subject.
- **Stu, K6TU** (k6tu.net). Automatic generation of terrain profiles from SRTM data.
- **Roy Lewallen, W7EL**. Current forcing with λ/4 lines and the L network for arrays, and the EZNEC program.
- **Al Christman, K3LC**. Side-firing feed for the 4 Square to get eight directions, published in *National Contest Journal*.
- **Tom Rauch, W8JI** (w8ji.com). Articles on radials, ground systems and phasing.
- **L. B. Cebik, W4RNL**. Articles on modelling verticals and their radial systems.
- **Klaus Solbach, DF6QV**. Papers on 4 Square design with a hybrid and 75 Ω lines.
- **Jan Šustr, OK2ZAW / RemoteQTH** (remoteqth.com). Open-hardware phasing box and controller, used as the building reference.

## Software

- **NEC-2**, from Lawrence Livermore National Laboratory. The Designer uses **nec2c**, the C version by Neoklis Kyriazis 5B4AZ, which is in the public domain.

## How the values were computed

Values marked as calculated come from the Designer's model, which uses mutual impedances by the induced-EMF method, or from NEC-2 over average ground (permittivity 13, conductivity 5 mS/m). The scripts that generate the figures are in the repository's `tools` folder.

## Licences

The text and figures of this guide are licensed under Creative Commons BY-SA 4.0. The Designer is licensed under the GNU GPL v3. RemoteQTH designs carry their own Creative Commons licences and are not part of this work.
