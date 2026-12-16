#!/usr/bin/env bash
# Rastrea las 28 páginas de EmprendeLab y cuenta enlaces/menciones a facuadministrativas.local (ELAB-10).
# Uso: bash scripts/rastreo_dominio_viejo.sh https://emprendelab.co   (o http://localhost:8088)
# Salida: tabla en pantalla y TSV en evidencia/ELAB-10/<fecha>_rastreo_<host>.tsv
set -u
BASE="${1:-https://emprendelab.co}"; BASE="${BASE%/}"
HOST=$(printf "%s" "$BASE" | sed -E 's#https?://##; s#[:/]#_#g')
OUT="evidencia/ELAB-10/$(date +%F_%H%M%S)_rastreo_${HOST}.tsv"; mkdir -p evidencia/ELAB-10
PAGES=("" cursos mi-perfil conexion-empresarial contacto inspirate nosotros ruta-de-emprendimiento academia-empresarial alianzas-empresariales blog tienda-humboldt labs-proyectos observatorio-regional-de-estudios-empresariales iniciativas formacion-a-la-medida consultorias talento-en-practica historias-blog historias-de-impacto voces-que-inspiran comunidad preguntas-frecuentes recursos-y-plantillas pqrsf pqrsf-2 terminos-y-condiciones politica-de-privacidad)
printf "pagina\thttp\tenlaces_local\tmenciones_local_html\n" > "$OUT"; TOT=0
for p in "${PAGES[@]}"; do
  html=$(curl -s -A "Mozilla/5.0" -w "\n__HTTP__%{http_code}" "$BASE/$p${p:+/}")
  code=${html##*__HTTP__}
  links=$(printf "%s" "$html" | grep -oE 'href="[^"]*facuadministrativas\.local[^"]*"' | wc -l)
  any=$(printf "%s" "$html" | grep -o 'facuadministrativas\.local' | wc -l)
  TOT=$((TOT+links)); printf "/%s\t%s\t%s\t%s\n" "$p" "$code" "$links" "$any" >> "$OUT"
done
column -t -s $'\t' "$OUT"; echo "TOTAL enlaces .local: $TOT  ->  $OUT"
