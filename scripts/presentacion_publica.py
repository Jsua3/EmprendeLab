"""Crea la versión pública de la presentación (para el repositorio).

Igual a presentacion/EmprendeLab_antes_y_despues.html, pero la ventana de «Actualizaciones»
muestra solo cuántas hay de cada tipo, sin nombres de complementos ni versiones: publicar qué
complementos están desactualizados en un sitio en producción le facilita el trabajo a un atacante.

Uso: python scripts/presentacion_publica.py
"""
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ORIGEN = RAIZ / 'presentacion' / 'EmprendeLab_antes_y_despues.html'
DESTINO = RAIZ / 'presentacion_publica' / 'EmprendeLab_antes_y_despues.html'

RESUMEN = '''<div id="upd" class="modal" aria-hidden="true">
  <div class="m-panel" role="dialog" aria-label="Actualizaciones pendientes">
    <div class="m-hd">
      <div><h2>Las 27 actualizaciones pendientes</h2><p>Primero las que protegen el acceso, los pagos y los datos personales; después, las de estabilidad.</p></div>
      <button class="m-cerrar" type="button">Cerrar ✕</button>
    </div>
    <div class="m-cols">
      <div class="m-col urg"><h3>Urgentes <span class="m-n">9</span></h3><div class="sub">Protegen el acceso, cobran o guardan datos de personas.</div></div>
      <div class="m-col est"><h3>Estabilidad y mejoras <span class="m-n">15</span></h3><div class="sub">Diseño, velocidad y funciones del sitio. Se prueban, pero no exponen datos.</div></div>
      <div class="m-col ina"><h3>Apagados <span class="m-n">3</span></h3><div class="sub">No se usan: actualizarlos o retirarlos.</div></div>
    </div>
    <p class="m-pie">Versión pública: la lista con cada complemento y su versión se entregó a la universidad y no se publica.</p>
  </div>
</div>

'''


def main():
    html = ORIGEN.read_text(encoding='utf-8')
    inicio = html.index('<div id="upd"')
    fin = html.index('<div id="prog">')
    publica = html[:inicio] + RESUMEN + html[fin:]
    DESTINO.parent.mkdir(exist_ok=True)
    DESTINO.write_text(publica, encoding='utf-8')
    print(f'{DESTINO.relative_to(RAIZ)}: {DESTINO.stat().st_size / 1e6:.2f} MB')


if __name__ == '__main__':
    main()
