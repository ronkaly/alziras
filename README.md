# Alziras — Mulheres Potiguares Pioneiras

Um livro ilustrado on-line sobre quinze mulheres do Rio Grande do Norte que
ousaram ser as primeiras — educadoras, poetas, juristas, políticas e guerreiras
que abriram portas onde havia apenas parede.

🔗 **Site:** https://ronkaly.github.io/alziras/

## Sobre

No **computador**, o livro se abre como um livro de verdade: de um lado a história
da mulher, do outro a sua ilustração, com animação de virar de página.

No **celular**, toque em uma ilustração para abrir e ler a história daquela mulher.

## As pioneiras

1. Clara Camarão — Guerreira e guardiã do seu povo (século XVII)
2. Nísia Floresta — Educadora e escritora (1810–1885)
3. Auta de Souza — Poeta (1876–1901)
4. Celina Guimarães Viana — Primeira eleitora do Brasil (1927)
5. Joana Cacilda Bessa — Primeira vereadora do Brasil (1928)
6. Alzira Soriano — Primeira prefeita eleita do Brasil (1929)
7. Maria do Céu Pereira Fernandes — Primeira deputada estadual do RN (1934)
8. Noilde Ramalho — Educadora (1920–2010)
9. Wilma de Faria — Primeira Deputada Federal e primeira Governadora do Estado do Rio Grande do Norte
10. Maria Gomes de Oliveira — Primeira reitora do Brasil e da América Latina (1973)
11. Maria Lúcia Maciel Gomes Neto — Primeira presidente da OAB-RN (1982)
12. Judite de Miranda Monte Nunes — Primeira presidente do TJRN (2011)
13. Maria do Perpétuo Socorro Wanderley de Castro — Primeira mulher a integrar a Corte do TRE/RN como Juíza e primeira mulher a presidir o TRT-21
14. Cláudia Carvalho Queiroz — Primeira mulher a ocupar o cargo de defensora pública geral
15. Ângela Maria Paiva Cruz — Primeira reitora da UFRN (2011)

## Como funciona

Site estático, sem dependências externas — funciona até offline.

- `index.html` — a experiência completa (HTML, CSS e JS em um arquivo)
- `data.js` — as histórias, geradas a partir dos textos em `assets/` por `build-data.js`
- `assets/` — as ilustrações (`.png`) e os textos-fonte (`.txt`)
- `fonts/` + `fonts.css` — tipografia embutida (Fraunces + Spectral)

Para regenerar `data.js` depois de editar os textos:

```bash
node build-data.js
```

## Rodando localmente

Basta abrir `index.html` no navegador. Para servir por HTTP:

```bash
npx serve .
```
