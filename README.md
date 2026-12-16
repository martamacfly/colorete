![Colorete](img/banner.png)

# Colorete

Dibujos para colorear, pensado para tablets. Funciona en el navegador y se puede instalar en la pantalla de inicio.

**Pruébalo:** https://colorete.piconeratech.com/

- 78 dibujos en tres niveles: Fácil, Medio y Difícil
- Subir una foto y convertirla en un dibujo para colorear
- Cubo de pintura, pincel y goma, con tres grosores
- Zoom con dos dedos para las zonas pequeñas
- Deshacer y rehacer
- Guarda los dibujos en el dispositivo («Mis dibujos») y los descarga o comparte como PNG
- Al abrir un dibujo, su nombre aparece en grande y se dice en voz alta
- Laboratorio para mezclar colores: rojo, amarillo, azul, naranja, verde, morado, blanco y negro de dos en dos («amarillo y azul hacen verde»)
- Colorear por números en los 52 dibujos fáciles y medios (marcados con «123»): cada zona solo admite su color y la voz ayuda si se equivoca
- Ficha para imprimir (A4): el dibujo en blanco y su nombre para copiarlo, repasarlo y escribirlo, en mayúsculas o minúsculas
- Las palabras (colores y dibujos) en español, en inglés o en los dos, para aprender vocabulario
- Ajustes: decir el nombre del color en voz alta, mostrar el nombre del color y paletas adaptadas a daltonismo (rojo-verde y azul-amarillo)

Estadísticas de uso anónimas y sin cookies con PostHog (`js/stats.js`), como en Bingame y piconeratech.com: no se envían fotos, dibujos ni nombres, y en local no se mide (salvo con `localStorage` `ph-dev=1`).

Es HTML, CSS y JavaScript sin dependencias. Para probarlo en local:

```
python -m http.server 5173
```

El icono y el banner se generan con `bash tools/render-art.sh` (necesita Node y Edge o Chrome).
