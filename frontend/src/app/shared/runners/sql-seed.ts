/**
 * Construit le script de préparation SQL (CREATE TABLE + INSERT) à partir des
 * tableaux de données affichés dans l'énoncé d'un exercice MySQL
 * (<table class="sqltable"><caption>nom</caption>…</table>).
 *
 * Évite de dupliquer les données : la table montrée à l'élève EST la base
 * sur laquelle sa requête s'exécute. Le type d'une colonne est INTEGER si
 * toutes ses valeurs sont des entiers, sinon TEXT.
 */
export function seedFromHtmlTables(html: string): string {
  if (!html || typeof DOMParser === 'undefined') {
    return '';
  }
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
  const stmts: string[] = [];

  doc.querySelectorAll('table.sqltable').forEach((table) => {
    // « panier (avant) » → « panier »
    const name = (table.querySelector('caption')?.textContent || '')
      .replace(/\(.*\)/, '')
      .trim();
    if (!name) {
      return;
    }
    const rows = Array.from(table.querySelectorAll('tr'));
    const headers = rows[0]
      ? Array.from(rows[0].querySelectorAll('th')).map((th) => (th.textContent || '').trim())
      : [];
    if (headers.length === 0) {
      return;
    }
    const dataRows = rows
      .slice(1)
      .map((tr) => Array.from(tr.querySelectorAll('td')).map((td) => (td.textContent || '').trim()))
      .filter((r) => r.length === headers.length);

    const isInt = headers.map(
      (_, ci) => dataRows.length > 0 && dataRows.every((r) => /^-?\d+$/.test(r[ci])),
    );
    const cols = headers.map((h, ci) => `${h} ${isInt[ci] ? 'INTEGER' : 'TEXT'}`).join(', ');
    stmts.push(`CREATE TABLE ${name} (${cols});`);

    if (dataRows.length > 0) {
      const values = dataRows
        .map(
          (r) =>
            '(' +
            r.map((v, ci) => (isInt[ci] ? v : `'${v.replace(/'/g, "''")}'`)).join(', ') +
            ')',
        )
        .join(', ');
      stmts.push(`INSERT INTO ${name} VALUES ${values};`);
    }
  });

  return stmts.join('\n');
}
