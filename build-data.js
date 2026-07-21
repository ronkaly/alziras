// Build script: reads the source .txt files and emits data.js with the full
// women array (metadata + faithfully-transcribed body paragraphs).
const fs = require('fs');
const path = require('path');

const ASSETS = path.join(__dirname, 'assets');

// Reading order = a chronological arc across the pioneers.
const META = [
  { file: '3-Clara Camarão',  name: 'Clara Camarão',                 area: 'Guerreira e guardiã do seu povo',        years: 'Século XVII',
    quote: 'Coragem não tem época, não tem tamanho e não pede permissão para nascer.' },
  { file: '1-Nisia Floresta', name: 'Nísia Floresta',                area: 'Educadora e escritora',                  years: '1810 – 1885',
    quote: 'Onde o mundo via limite, ela via porta.' },
  { file: '2-Auta de Souza',  name: 'Auta de Souza',                 area: 'Poeta',                                  years: '1876 – 1901',
    quote: 'Uma menina que fez da alma um jardim, e da saudade, uma flor que nunca morreu.' },
  { file: 'Celina Viana',     name: 'Celina Guimarães Viana',        area: 'Primeira eleitora do Brasil',            years: '1898 · voto em 1927',
    quote: 'Eu também escolho.' },
  { file: 'Joana Bessa',      name: 'Joana Cacilda Bessa',           area: 'Primeira vereadora do Brasil',           years: '1896 · eleita em 1928',
    quote: 'Colocou seu nome onde não esperavam encontrá-lo.' },
  { file: 'Alzira Soriano',   name: 'Alzira Soriano',                area: 'Primeira prefeita eleita do Brasil',     years: '1896 · prefeita em 1929',
    quote: 'Ela abre a porta e deixa o futuro passar.' },
  { file: 'Maria do Ceu',     name: 'Maria do Céu Pereira Fernandes',area: 'Primeira deputada estadual do RN',       years: '1910 · eleita em 1934',
    quote: 'Precisavam de voz. Precisavam de voto. Precisavam de lugar.' },
  { file: '4-Noilde Ramalho', name: 'Noilde Ramalho',               area: 'Educadora',                              years: '1920 – 2010',
    quote: 'Quando uma mulher educa com coragem, ela muda o destino de uma geração inteira.' },
  { file: 'Wilma de Faria',   name: 'Wilma de Faria',               area: 'Primeira Deputada Federal e primeira Governadora do Estado do Rio Grande do Norte', years: '1945 · a Guerreira',
    quote: 'Nenhum lugar é grande demais para uma mulher que decidiu chegar.' },
  { file: '5-Maria Gomes',    name: 'Maria Gomes de Oliveira',      area: 'Primeira reitora do Brasil e da América Latina', years: 'Reitora em 1973',
    quote: 'Toda vez que uma mulher assume seu lugar, ela puxa consigo uma escada inteira.' },
  { file: '11-Maria Maciel',  name: 'Maria Lúcia Maciel Gomes Neto', area: 'Primeira presidente da OAB-RN',          years: '1946 · presidente em 1982',
    quote: 'A competência não tem gênero.' },
  { file: '8-Judite Nunes',   name: 'Judite de Miranda Monte Nunes', area: 'Primeira presidente do TJRN',           years: '1946 · presidente em 2011',
    quote: 'Depois que uma mulher ocupa um lugar pela primeira vez, aquele lugar nunca mais consegue fingir que não pertence às mulheres.' },
  { file: '10-Maria Castro',  name: 'Maria do Perpétuo Socorro Wanderley de Castro', area: 'Primeira mulher a integrar a Corte do TRE/RN como Juíza e primeira mulher a presidir o TRT-21', years: 'Nascida em Assú, 1950',
    quote: 'Justiça não é favor. É respeito transformado em caminho.' },
  { file: '9-Claudia Queiroz',name: 'Cláudia Carvalho Queiroz',     area: 'Primeira mulher a ocupar o cargo de defensora pública geral', years: 'Defensoria Pública do RN',
    quote: 'A lei pode ter rosto humano.' },
  { file: '6-Angela Cruz',    name: 'Ângela Maria Paiva Cruz',      area: 'Primeira reitora da UFRN',               years: 'Reitora em 2011',
    quote: 'Algumas mulheres não apenas ocupam espaços — elas alargam os espaços para que outras possam entrar.' },
];

function readParagraphs(file) {
  const raw = fs.readFileSync(path.join(ASSETS, file + '.txt'), 'utf8');
  let lines = raw.split(/\r?\n/).map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
  // Drop the first line (the NAME header inside the txt).
  lines.shift();
  return lines;
}

const women = META.map((m, i) => ({
  id: i + 1,
  name: m.name,
  area: m.area,
  years: m.years,
  quote: m.quote,
  img: 'assets/' + m.file + '.png',
  paragraphs: readParagraphs(m.file),
}));

const out = 'window.WOMEN = ' + JSON.stringify(women, null, 2) + ';\n';
fs.writeFileSync(path.join(__dirname, 'data.js'), out, 'utf8');
console.log('Wrote data.js with ' + women.length + ' entries.');
women.forEach(w => console.log('  ' + String(w.id).padStart(2, '0') + '  ' + w.name + '  (' + w.paragraphs.length + ' parágrafos)'));
