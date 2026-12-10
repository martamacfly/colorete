![Colorete](img/banner.png)

# Colorete

Dibujos para colorear, pensado para tablets. Funciona en el navegador y se puede instalar en la pantalla de inicio.

**Pruébalo:** https://martamacfly.github.io/colorete/

- 30 dibujos en tres niveles: Fácil, Medio y Difícil
- Subir una foto y convertirla en un dibujo para colorear
- Cubo de pintura, pincel y goma, con tres grosores
- Zoom con dos dedos para las zonas pequeñas
- Deshacer y rehacer
- Guarda los dibujos en el dispositivo («Mis dibujos») y los descarga o comparte como PNG
- Ajustes: decir el nombre del color en voz alta, mostrar el nombre del color y paletas adaptadas a daltonismo (rojo-verde y azul-amarillo)

Es HTML, CSS y JavaScript sin dependencias. Para probarlo en local:

```
python -m http.server 5173
```

El icono y el banner se generan con `bash tools/render-art.sh` (necesita Node y Edge o Chrome).
