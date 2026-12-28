// Lista quem pediu para ser avisado: npm run emails > emails.csv
import { get, list } from '@vercel/blob';

let cursor;
console.log('email,interesse,quando');
do {
  const pagina = await list({ prefix: 'avisos/', cursor });
  for (const b of pagina.blobs) {
    const arquivo = await get(b.pathname, { access: 'private', useCache: false });
    const d = await new Response(arquivo.stream).json();
    console.log(`${d.email},${d.interesse},${d.quando}`);
  }
  cursor = pagina.cursor;
} while (cursor);
