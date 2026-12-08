// LC-COD-01 — Re-ejecución del caso A-01 (búsqueda de catálogo de LAB-A) en ambos modos.
// Tres entradas: legítima, contraste que debe ampliar el resultado y contraste que debe anularlo.
// Si la consulta estuviera parametrizada, los dos contrastes se tratan como texto literal y devuelven 0 filas.
import { writeFileSync } from 'node:fs';
const entradas = [
  { id: 'legitima', q: 'Miel', esperado_si_parametrizada: 1 },
  { id: 'contraste_amplia', q: "zz%' OR 1=1 --", esperado_si_parametrizada: 0 },
  { id: 'contraste_anula', q: "Miel%' AND 1=0 --", esperado_si_parametrizada: 0 }
];
const salida = { papel: 'LC-COD-01', caso: 'A-01 (re-ejecución)', commit: '93a673361d3a254faffdac4c8fd3999271635414', ejecutado_en: new Date().toISOString(), resultados: [] };
for (const [modo, puerto] of [['vulnerable', 8081], ['corregido', 8181]]) {
  for (const e of entradas) {
    const r = await fetch(`http://127.0.0.1:${puerto}/api/products?q=${encodeURIComponent(e.q)}`);
    const b = await r.json();
    salida.resultados.push({ sistema: 'LAB-A', modo, entrada: e.id, q: e.q, status: r.status, filas: b.items?.length ?? null, nombres: (b.items ?? []).map(i => i.name), esperado_si_parametrizada: e.esperado_si_parametrizada });
  }
}
writeFileSync(process.argv[2], JSON.stringify(salida, null, 2));
console.log(salida.resultados.map(r => `${r.modo} ${r.entrada}: ${r.filas} fila(s) (esperado ${r.esperado_si_parametrizada})`).join('\n'));
