# Material para as redes sociais

Carrosséis da Velsa, escritos em HTML e exportados como imagens. O texto sai do
conteúdo do site, em `lib/content/pt.ts`, para que as redes e o site digam o mesmo.
As legendas a publicar estão em `LEGENDAS.md`; as imagens prontas, em `out/`.

Nada disto é servido pelo site: o Next.js só publica `public/`.

Regra dos slides: um slide, uma frase. Listas longas passam a itens numerados,
um por slide, com o número em grande. O texto é neutro, sem primeira pessoa, e
trata o leitor por «você», como o site. Os projetos não entram nestes carrosséis:
cada projeto dá um post próprio, a partir do estudo de caso do site.

## Regerar

Edita o HTML em `src/` e corre:

```sh
python scripts/build.py
```

O script abre cada ficheiro no Chrome em modo headless, fotografa a página inteira e
corta-a em imagens de 1080x1350. Precisa do Chrome instalado e de `pillow`
(`python -m pip install pillow`). O caminho do Chrome pode ser indicado em
`CHROME_PATH`.

As fontes (Fraunces e Archivo) vêm do Google Fonts, por isso a exportação precisa de
ligação à internet. As cores estão em `src/base.css`, copiadas de `app/globals.css`.

## Formato

1080x1350 é o 4:5, o formato que ocupa mais área no feed do Instagram, do Facebook e
do LinkedIn. Para stories, muda `.slide` em `src/base.css` para 1080x1920 e regera.
