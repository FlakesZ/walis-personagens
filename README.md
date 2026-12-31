# Personagens que já nascem prontos para se mexer

Portfólio de personagens em 2D e 3D, com dois jogos de navegador e um boneco 3D que segue o cursor. HTML, CSS e JavaScript, sem framework.

**Site no ar:** https://walis-personagens.vercel.app (cada envio para a `main` publica uma versão nova)

![Dragão de Papel](site/voo/capa.jpg)

## O que tem aqui

| Pasta | Conteúdo |
|---|---|
| `site/` | o site pronto, é só servir a pasta |
| `site/jogo/` | A Festa do Coreto, RPG de turnos em pixel art |
| `site/voo/` | Dragão de Papel, voo em 3D (compilado) |
| `fontes/dragao-de-papel/` | código do jogo 3D e o script que modela o dragão no Blender |

## Rodar

```
cd site
python -m http.server 8000
```

Abra `http://localhost:8000`. Para aparecer o contato, copie `contato.exemplo.js` para `contato.js` e preencha. Na Vercel, ele vem das variáveis `CONTATO_WHATSAPP`, `CONTATO_EMAIL` e `CONTATO_INSTAGRAM`.

## Compilar o Dragão de Papel

```
cd fontes/dragao-de-papel
npm install
npm run build
```

O dragão é gerado por código: malha, cores e pesos do esqueleto saem de `modelo/`, e o movimento é calculado em tempo real, sem animação gravada.

```
pip install bpy numpy scikit-image fast-simplification
cd modelo && python monta.py && python exporta.py
```

## Licença

Código sob licença MIT. Personagens, desenhos, logo, capas, vídeos e quadrinhos têm todos os direitos reservados: veja `LICENCA-ARTE.md`.

