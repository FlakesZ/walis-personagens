// Roda na Vercel: monta site/contato.js com as variáveis do projeto (o contato não fica no repositório)
// e põe o endereço completo na imagem de compartilhamento.
import { readFileSync, writeFileSync } from 'node:fs';
const { CONTATO_WHATSAPP = '', CONTATO_EMAIL = '', CONTATO_INSTAGRAM = '' } = process.env;
writeFileSync('site/contato.js', `window.CONTATO = ${JSON.stringify({ whatsapp: CONTATO_WHATSAPP, email: CONTATO_EMAIL, instagram: CONTATO_INSTAGRAM })};\n`);
console.log('contato.js:', [CONTATO_WHATSAPP && 'whatsapp', CONTATO_EMAIL && 'email', CONTATO_INSTAGRAM && 'instagram'].filter(Boolean).join(', ') || 'vazio');

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
if (host) {
  const html = readFileSync('site/index.html', 'utf8');
  writeFileSync('site/index.html', html.replace('property="og:image" content="m/', `property="og:image" content="https://${host}/m/`));
}
