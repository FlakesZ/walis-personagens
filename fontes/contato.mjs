// Na Vercel, monta site/contato.js com as variáveis do projeto. O contato não fica no repositório.
import { writeFileSync } from 'node:fs';
const { CONTATO_WHATSAPP = '', CONTATO_EMAIL = '', CONTATO_INSTAGRAM = '' } = process.env;
writeFileSync('site/contato.js', `window.CONTATO = ${JSON.stringify({ whatsapp: CONTATO_WHATSAPP, email: CONTATO_EMAIL, instagram: CONTATO_INSTAGRAM })};\n`);
console.log('contato.js:', [CONTATO_WHATSAPP && 'whatsapp', CONTATO_EMAIL && 'email', CONTATO_INSTAGRAM && 'instagram'].filter(Boolean).join(', ') || 'vazio');
