// Guarda o e-mail de quem quer ser avisado, um arquivo por endereço, em um Blob privado.
import { put } from '@vercel/blob';
import { createHash } from 'node:crypto';

const resposta = (ok, status) => Response.json({ ok }, { status });

export async function POST(request) {
  let dados;
  try { dados = await request.json(); } catch { return resposta(false, 400); }
  // "site" é um campo invisível: só robôs preenchem.
  if (dados?.site) return resposta(true, 200);
  const email = String(dados?.email ?? '').trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@,;"<>]+@[^\s@,;"<>]+\.[^\s@,;"<>]{2,}$/.test(email)) return resposta(false, 400);
  const interesse = String(dados?.interesse ?? '').replace(/[^\p{L}\p{N} ]/gu, '').slice(0, 40);

  const chave = createHash('sha256').update(email).digest('hex');
  await put(`avisos/${chave}.json`, JSON.stringify({ email, interesse, quando: new Date().toISOString() }), {
    access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json',
  });
  return resposta(true, 200);
}
