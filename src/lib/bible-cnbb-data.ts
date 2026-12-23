export interface BibleVerse {
  number: number;
  text: string;
}

export interface BiblePassage {
  id: string;
  reference: string;
  book: string;
  chapter: number;
  versesRange: string;
  title: string;
  source: 'CNBB';
  verses: BibleVerse[];
}

export const BIBLE_PASSAGES: Record<string, BiblePassage> = {
  'rm-5-1-11': {
    id: 'rm-5-1-11',
    reference: 'Rm 5,1-11',
    book: 'Carta aos Romanos',
    chapter: 5,
    versesRange: '1-11',
    title: 'A reconciliação com Deus por Jesus Cristo',
    source: 'CNBB',
    verses: [
      { number: 1, text: 'Justificados, pois, pela fé, temos paz com Deus, por nosso Senhor Jesus Cristo,' },
      { number: 2, text: 'por quem obtivemos também acesso, pela fé, a esta graça na qual estamos firmes, e nos gloriamos na esperança da glória de Deus.' },
      { number: 3, text: 'E não somente isso, mas também nos gloriamos nas tribulações, sabendo que a tribulação produz a paciência,' },
      { number: 4, text: 'a paciência, a virtude comprovada, e a virtude comprovada, a esperança.' },
      { number: 5, text: 'E a esperança não decepciona, porque o amor de Deus foi derramado em nossos corações pelo Espírito Santo que nos foi dado.' },
      { number: 6, text: 'Com efeito, quando ainda éramos fracos, Cristo morreu pelos ímpios, no tempo marcado.' },
      { number: 7, text: 'Dificilmente alguém morrerá por um justo; talvez alguém se atreva a morrer por uma pessoa boa.' },
      { number: 8, text: 'Mas Deus demonstra o seu amor para conosco: Cristo morreu por nós quando ainda éramos pecadores.' },
      { number: 9, text: 'Muito mais agora, que já estamos justificados pelo seu sangue, seremos salvos da ira por meio dele.' },
      { number: 10, text: 'Porque, se quando éramos inimigos fomos reconciliados com Deus pela morte do seu Filho, muito mais, estando já reconciliados, seremos salvos pela sua vida.' },
      { number: 11, text: 'E não somente isso, mas também nos gloriamos em Deus por nosso Senhor Jesus Cristo, por quem agora recebemos a reconciliação.' },
    ],
  },
  'jo-8-31-36': {
    id: 'jo-8-31-36',
    reference: 'Jo 8,32',
    book: 'Evangelho segundo São João',
    chapter: 8,
    versesRange: '31-36',
    title: 'A verdade vos libertará',
    source: 'CNBB',
    verses: [
      { number: 31, text: 'Disse então Jesus aos judeus que haviam crido nele: "Se permanecerdes na minha palavra, sereis verdadeiramente meus discípulos;' },
      { number: 32, text: 'conhecereis a verdade, e a verdade vos libertará."' },
      { number: 33, text: 'Responderam-lhe: "Somos descendência de Abraão e nunca fomos escravos de ninguém; como dizes tu: Sereis livres?"' },
      { number: 34, text: 'Replicou-lhes Jesus: "Em verdade, em verdade vos digo: todo aquele que comete o pecado é escravo do pecado.' },
      { number: 35, text: 'Ora, o escravo não permanece sempre na casa; o filho, sim, permanece para sempre.' },
      { number: 36, text: 'Se, pois, o Filho vos libertar, sereis verdadeiramente livres."' },
    ],
  },
  '1cor-13-1-13': {
    id: '1cor-13-1-13',
    reference: '1Cor 13,7',
    book: '1ª Carta aos Coríntios',
    chapter: 13,
    versesRange: '1-13',
    title: 'Hino à Caridade',
    source: 'CNBB',
    verses: [
      { number: 1, text: 'Ainda que eu falasse as línguas dos homens e dos anjos, se não tiver caridade, sou como o bronze que soa ou o címbalo que retine.' },
      { number: 4, text: 'A caridade é paciente, a caridade é bondosa; não é invejosa, não é arrogante, não se ensoberbece;' },
      { number: 5, text: 'não é inconveniente, não busca os próprios interesses, não se irrita, não guarda rancor;' },
      { number: 6, text: 'não se alegra com a injustiça, mas regozija-se com a verdade.' },
      { number: 7, text: 'Tudo desculpa, tudo crê, tudo espera, tudo suporta.' },
      { number: 13, text: 'Agora permanecem a fé, a esperança e a caridade, estas três coisas; porém, a maior delas é a caridade.' },
    ],
  },
  'lc-1-57-66': {
    id: 'lc-1-57-66',
    reference: 'Lc 1,57-66',
    book: 'Evangelho segundo São Lucas',
    chapter: 1,
    versesRange: '57-66',
    title: 'Nascimento de João Batista (23 de Dezembro)',
    source: 'CNBB',
    verses: [
      { number: 57, text: 'Completou-se o tempo da gravidez de Isabel, e ela deu à luz um filho.' },
      { number: 58, text: 'Os vizinhos e parentes ouviram dizer como o Senhor tinha sido misericordioso para com ela, e alegravam-se com ela.' },
      { number: 59, text: 'No oitavo dia, foram circuncidar o menino, e queriam dar-lhe o nome de seu pai, Zacarias.' },
      { number: 60, text: 'A mãe, porém, disse: "Não! Ele vai chamar-se João".' },
      { number: 61, text: 'Eles lhe disseram: "Não há ninguém na tua parentela que tenha esse nome".' },
      { number: 62, text: 'Então perguntaram por acenos ao pai como queria que o menino se chamasse.' },
      { number: 63, text: 'Ele pediu uma tabuinha e escreveu: "João é o seu nome". E todos ficaram admirados.' },
      { number: 64, text: 'No mesmo instante, a boca de Zacarias se abriu, sua língua se soltou, e ele começou a louvar a Deus.' },
      { number: 65, text: 'Todos os vizinhos ficaram com medo, e a notícia espalhou-se por toda a região montanhosa da Judeia.' },
      { number: 66, text: 'E todos os que ouviam essas coisas guardavam-nas no coração, dizendo: "Que virá a ser este menino?" De fato, a mão do Senhor estava com ele.' },
    ],
  },
  'lc-1-67-79': {
    id: 'lc-1-67-79',
    reference: 'Lc 1,67-79',
    book: 'Evangelho segundo São Lucas',
    chapter: 1,
    versesRange: '67-79',
    title: 'Cântico de Zacarias — Benedictus (24 de Dezembro)',
    source: 'CNBB',
    verses: [
      { number: 67, text: 'Zacarias, seu pai, ficou cheio do Espírito Santo e profetizou, dizendo:' },
      { number: 68, text: '"Bendito seja o Senhor, Deus de Israel, porque visitou e redimiu o seu povo,' },
      { number: 69, text: 'e suscitou-nos uma força de salvação na casa de Davi, seu servo,' },
      { number: 70, text: 'como havia prometido desde os tempos antigos, pela boca dos seus santos profetas,' },
      { number: 71, text: 'para nos salvar dos nossos inimigos e da mão de todos os que nos odeiam.' },
      { number: 76, text: 'E tu, menino, serás chamado profeta do Altíssimo, pois irás à frente do Senhor para preparar os seus caminhos,' },
      { number: 77, text: 'para dar ao seu povo o conhecimento da salvação, pelo perdão dos seus pecados,' },
      { number: 78, text: 'graças à misericórdia entranhável do nosso Deus, pela qual nos visitará o sol nascente do alto,' },
      { number: 79, text: 'para iluminar os que jazem nas trevas e na sombra da morte, e dirigir nossos passos no caminho da paz."' },
    ],
  },
  'jo-1-1-18': {
    id: 'jo-1-1-18',
    reference: 'Jo 1,1-18',
    book: 'Evangelho segundo São João',
    chapter: 1,
    versesRange: '1-18',
    title: 'O Verbo se fez carne e habitou entre nós (Natal do Senhor)',
    source: 'CNBB',
    verses: [
      { number: 1, text: 'No princípio era o Verbo, e o Verbo estava junto de Deus, e o Verbo era Deus.' },
      { number: 2, text: 'Ele estava no princípio junto de Deus.' },
      { number: 3, text: 'Tudo foi feito por ele, e sem ele nada foi feito de tudo o que existe.' },
      { number: 4, text: 'Nele estava a vida, e a vida era a luz dos homens.' },
      { number: 5, text: 'E a luz brilha nas trevas, e as trevas não conseguiram dominá-la.' },
      { number: 9, text: 'Ele era a luz verdadeira que, vindo ao mundo, ilumina todo homem.' },
      { number: 14, text: 'E o Verbo se fez carne e habitou entre nós, e nós vimos a sua glória, glória que lhe vem do Pai como Filho único, cheio de graça e de verdade.' },
      { number: 16, text: 'De sua plenitude todos nós recebemos, graça sobre graça.' },
      { number: 17, text: 'Pois a Lei foi dada por meio de Moisés; a graça e a verdade vieram por meio de Jesus Cristo.' },
      { number: 18, text: 'A Deus, ninguém jamais viu. O Filho único, que está voltado para o seio do Pai, este o deu a conhecer.' },
    ],
  },
  'mt-10-17-22': {
    id: 'mt-10-17-22',
    reference: 'Mt 10,17-22',
    book: 'Evangelho segundo São Mateus',
    chapter: 10,
    versesRange: '17-22',
    title: 'Santo Estêvão, primeiro mártir (26 de Dezembro)',
    source: 'CNBB',
    verses: [
      { number: 17, text: 'Naquele tempo, disse Jesus aos seus discípulos: "Cuidado com os homens! Eles vos entregarão aos tribunais e vos açoitarão nas suas sinagogas.' },
      { number: 18, text: 'Sereis levados diante de governadores e reis, por minha causa, para dar testemunho diante deles e das nações.' },
      { number: 19, text: 'Quando vos entregarem, não fiqueis preocupados em saber como ou o que falar. Naquela hora vos será dado o que deveis falar.' },
      { number: 20, text: 'Pois não sereis vós que falareis, mas o Espírito do vosso Pai é que falará em vós.' },
      { number: 22, text: 'Sereis odiados por todos por causa do meu nome. Mas quem perseverar até o fim, esse será salvo."' },
    ],
  },
  'mt-2-13-15-19-23': {
    id: 'mt-2-13-15-19-23',
    reference: 'Mt 2,13-15.19-23',
    book: 'Evangelho segundo São Mateus',
    chapter: 2,
    versesRange: '13-15.19-23',
    title: 'A Sagrada Família: Fuga para o Egito e retorno a Nazaré (27 de Dezembro)',
    source: 'CNBB',
    verses: [
      { number: 13, text: 'Depois que os magos partiram, o anjo do Senhor apareceu em sonho a José e disse: "Levanta-te, pega o menino e sua mãe, e foge para o Egito! Fica lá até que eu te avise, porque Herodes vai procurar o menino para matá-lo."' },
      { number: 14, text: 'José levantou-se de noite, pegou o menino e sua mãe, e partiu para o Egito.' },
      { number: 15, text: 'Ali permaneceu até a morte de Herodes, para se cumprir o que o Senhor havia dito pelo profeta: "Do Egito chamei o meu Filho".' },
      { number: 19, text: 'Quando Herodes morreu, o anjo do Senhor apareceu em sonho a José, no Egito,' },
      { number: 20, text: 'e disse: "Levanta-te, pega o menino e sua mãe e volta para a terra de Israel, pois já morreram os que atentavam contra a vida do menino."' },
      { number: 23, text: 'Foi morar numa cidade chamada Nazaré, para se cumprir o que foi dito pelos profetas: "Ele será chamado Nazareno".' },
    ],
  },
  'mt-2-13-18': {
    id: 'mt-2-13-18',
    reference: 'Mt 2,13-18',
    book: 'Evangelho segundo São Mateus',
    chapter: 2,
    versesRange: '13-18',
    title: 'Santos Inocentes, mártires (28 de Dezembro)',
    source: 'CNBB',
    verses: [
      { number: 16, text: 'Herodes, percebendo que tinha sido enganado pelos magos, ficou muito furioso e mandou matar todos os meninos de Belém e de todo o território vizinho, de dois anos para baixo, conforme o tempo exato que havia indagado dos magos.' },
      { number: 17, text: 'Então se cumpriu o que foi dito pelo profeta Jeremias:' },
      { number: 18, text: '"Ouviu-se um grito em Ramá, choro e grande lamento: é Raquel que chora seus filhos e não quer ser consolada, porque já não existem."' },
    ],
  },
  'lc-2-22-35': {
    id: 'lc-2-22-35',
    reference: 'Lc 2,22-35',
    book: 'Evangelho segundo São Lucas',
    chapter: 2,
    versesRange: '22-35',
    title: 'Apresentação de Jesus no Templo — Simeão (29 de Dezembro)',
    source: 'CNBB',
    verses: [
      { number: 22, text: 'Quando se completaram os dias para a purificação da mãe e do filho, conforme a Lei de Moisés, Maria e José levaram Jesus a Jerusalém, para apresentá-lo ao Senhor.' },
      { number: 28, text: 'Simeão tomou o menino nos braços e bendisse a Deus:' },
      { number: 29, text: '"Agora, Senhor, segundo a tua palavra, deixas o teu servo ir em paz;' },
      { number: 30, text: 'porque meus olhos viram a tua salvação,' },
      { number: 31, text: 'que preparaste diante de todos os povos:' },
      { number: 32, text: 'luz para iluminar as nações e glória do teu povo Israel."' },
    ],
  },
  'lc-2-36-40': {
    id: 'lc-2-36-40',
    reference: 'Lc 2,36-40',
    book: 'Evangelho segundo São Lucas',
    chapter: 2,
    versesRange: '36-40',
    title: 'A profetisa Ana no Templo (30 de Dezembro)',
    source: 'CNBB',
    verses: [
      { number: 36, text: 'Havia também uma profetisa, chamada Ana, filha de Fanuel, da tribo de Aser. Era de idade muito avançada...' },
      { number: 38, text: 'Chegando naquele momento, pôs-se a louvar a Deus e a falar do menino a todos os que esperavam a libertação de Jerusalém.' },
      { number: 40, text: 'O menino crescia e tornava-se forte, cheio de sabedoria; e a graça de Deus estava com ele.' },
    ],
  },
  // ── 1ªs LEITURAS, SALMOS E 2ªs LEITURAS (23 a 31 DE DEZEMBRO) ──
  'ml-3-1-4-23-24': {
    id: 'ml-3-1-4-23-24',
    reference: 'Ml 3,1-4.23-24',
    book: 'Profecia de Malaquias',
    chapter: 3,
    versesRange: '1-4.23-24',
    title: '1ª Leitura — O mensageiro do Senhor (23 de Dezembro)',
    source: 'CNBB',
    verses: [
      { number: 1, text: 'Assim diz o Senhor: "Eis que envio o meu mensageiro para preparar o caminho diante de mim. Logo chegará ao seu templo o Senhor que vós buscais, e o anjo da aliança que vós desejais."' },
      { number: 2, text: 'Quem poderá suportar o dia de sua vinda? Quem ficará de pé quando ele aparecer? Pois ele é como o fogo do fundidor e como a barrela dos lavandeiros.' },
      { number: 3, text: 'Ele se sentará para fundir e purificar a prata; purificará os filhos de Levi e os refinará como ouro e prata, para que apresentem ao Senhor uma oferenda justa.' },
      { number: 23, text: 'Eis que vos enviarei o profeta Elias, antes que chegue o dia grande e terrível do Senhor.' },
      { number: 24, text: 'Ele reconduzirá o coração dos pais aos filhos e o coração dos filhos aos pais.' },
    ],
  },
  'sl-24-25-23dez': {
    id: 'sl-24-25-23dez',
    reference: 'Sl 24(25),4-5ab.8-9.10.14',
    book: 'Salmo 24 (25)',
    chapter: 24,
    versesRange: '4-5ab.8-9.10.14',
    title: 'Salmo Responsorial (23 de Dezembro) — R. Levantai vossas cabeças: está próxima a vossa libertação!',
    source: 'CNBB',
    verses: [
      { number: 4, text: 'Mostrai-me, ó Senhor, vossos caminhos, e fazei-me conhecer a vossa estrada!' },
      { number: 5, text: 'Vossa verdade me oriente e me conduza, porque sois o Deus da minha salvação.' },
      { number: 8, text: 'O Senhor é piedade e retidão, e reconduz ao bom caminho os pecadores.' },
      { number: 9, text: 'Ele dirige os humildes na justiça, e aos pobres ele ensina o seu caminho.' },
      { number: 10, text: 'Verdade e amor são os caminhos do Senhor para quem guarda sua aliança e seus preceitos.' },
    ],
  },
  '2sm-7-1-16': {
    id: '2sm-7-1-16',
    reference: '2Sm 7,1-5.8b-12.14a.16',
    book: '2º Livro de Samuel',
    chapter: 7,
    versesRange: '1-5.8b-12.14a.16',
    title: '1ª Leitura — O reino de Davi permanecerá para sempre (24 de Dezembro)',
    source: 'CNBB',
    verses: [
      { number: 1, text: 'Tendo-se instalado o rei Davi em sua casa, e tendo-lhe o Senhor dado paz com todos os seus inimigos ao redor,' },
      { number: 2, text: 'disse o rei ao profeta Natã: "Vê: eu moro num palácio de cedro, enquanto a arca de Deus mora sob uma tenda".' },
      { number: 8, text: 'Assim falarás ao meu servo Davi: "Eu te tirei das pastagens, de trás das ovelhas, para seres o chefe do meu povo Israel.' },
      { number: 12, text: 'Quando chegar o fim dos teus dias e repousares com teus pais, suscitarei depois de ti um descendente que sairá das tuas entranhas, e firmarei o seu reino.' },
      { number: 16, text: 'Tua casa e teu reino serão estáveis para sempre diante de mim, e teu trono será firme para sempre."' },
    ],
  },
  'sl-88-89-24dez': {
    id: 'sl-88-89-24dez',
    reference: 'Sl 88(89),2-3.4-5.27.29',
    book: 'Salmo 88 (89)',
    chapter: 88,
    versesRange: '2-3.4-5.27.29',
    title: 'Salmo Responsorial (24 de Dezembro) — R. Ó Senhor, cantarei eternamente o vosso amor!',
    source: 'CNBB',
    verses: [
      { number: 2, text: 'Ó Senhor, eu cantarei eternamente o vosso amor, de geração em geração anunciarei vossa verdade!' },
      { number: 3, text: 'Porque dissestes: "O amor é garantido para sempre!" E a vossa lealdade é tão firme como os céus.' },
      { number: 27, text: 'Ele me invocará: "Vós sois meu Pai, sois o meu Deus, o meu rochedo e salvação!"' },
      { number: 29, text: 'Guardarei eternamente para ele a minha graça, e com ele firmarei minha aliança indissolúvel.' },
    ],
  },
  'is-52-7-10': {
    id: 'is-52-7-10',
    reference: 'Is 52,7-10',
    book: 'Profecia de Isaías',
    chapter: 52,
    versesRange: '7-10',
    title: '1ª Leitura — Todos os confins da terra verão a salvação do nosso Deus (Natal)',
    source: 'CNBB',
    verses: [
      { number: 7, text: 'Como são belos, sobre as montanhas, os pés do mensageiro que anuncia a paz, que traz a boa nova e proclama a salvação, dizendo a Sião: "O teu Deus reina!"' },
      { number: 8, text: 'Eis a voz dos teus vigias: eles elevam a voz, juntos exultam de alegria, porque veem com os próprios olhos o Senhor voltar a Sião.' },
      { number: 9, text: 'Alegrai-vos, exultai juntas, ruínas de Jerusalém, pois o Senhor consolou o seu povo e resgatou Jerusalém.' },
      { number: 10, text: 'O Senhor mostrou seu santo braço diante de todas as nações; e todos os confins da terra verão a salvação do nosso Deus.' },
    ],
  },
  'sl-97-98-25dez': {
    id: 'sl-97-98-25dez',
    reference: 'Sl 97(98),1.2-3ab.3cd-4.5-6',
    book: 'Salmo 97 (98)',
    chapter: 97,
    versesRange: '1.2-3ab.3cd-4.5-6',
    title: 'Salmo Responsorial (Natal) — R. Os confins do universo contemplaram a salvação do nosso Deus!',
    source: 'CNBB',
    verses: [
      { number: 1, text: 'Cantai ao Senhor Deus um canto novo, porque ele fez prodígios! Sua mão e o seu braço forte e santo alcançaram-lhe a vitória.' },
      { number: 2, text: 'O Senhor fez conhecer a salvação, e às nações, sua justiça;' },
      { number: 3, text: 'recordou o seu amor sempre fiel pela casa de Israel. Os confins do universo contemplaram a salvação do nosso Deus.' },
      { number: 4, text: 'Aclamai o Senhor Deus, ó terra inteira, alegrai-vos e exultai!' },
    ],
  },
  'hb-1-1-6': {
    id: 'hb-1-1-6',
    reference: 'Hb 1,1-6',
    book: 'Carta aos Hebreus',
    chapter: 1,
    versesRange: '1-6',
    title: '2ª Leitura — Deus nos falou por meio de seu Filho (Natal)',
    source: 'CNBB',
    verses: [
      { number: 1, text: 'Muitas vezes e de muitos modos falou Deus outrora aos nossos pais, pelos profetas.' },
      { number: 2, text: 'Nestes dias, que são os últimos, ele nos falou por meio do Filho, a quem constituiu herdeiro de todas as coisas, e pelo qual também criou o universo.' },
      { number: 3, text: 'Ele é o esplendor da glória do Pai, a expressão do seu ser; sustenta o universo com o poder da sua palavra.' },
      { number: 5, text: 'Pois a qual dos anjos disse Deus alguma vez: "Tu és o meu Filho, eu hoje te gerei"?' },
      { number: 6, text: 'E novamente, ao introduzir o Primogênito no mundo, diz: "Adorem-no todos os anjos de Deus!"' },
    ],
  },
  'at-6-8-10-7-54-59': {
    id: 'at-6-8-10-7-54-59',
    reference: 'At 6,8-10; 7,54-59',
    book: 'Atos dos Apóstolos',
    chapter: 6,
    versesRange: '8-10; 7,54-59',
    title: '1ª Leitura — Martírio de Santo Estêvão (26 de Dezembro)',
    source: 'CNBB',
    verses: [
      { number: 8, text: 'Naqueles dias, Estêvão, cheio de graça e poder, fazia grandes prodígios e sinais entre o povo.' },
      { number: 55, text: 'Estêvão, cheio do Espírito Santo, olhou para o céu e viu a glória de Deus, e Jesus de pé à direita de Deus.' },
      { number: 56, text: 'E disse: "Eis que vejo os céus abertos e o Filho do Homem de pé à direita de Deus".' },
      { number: 59, text: 'Enquanto o apedrejavam, Estêvão orava e dizia: "Senhor Jesus, recebe o meu espírito!"' },
    ],
  },
  'eclo-3-3-17a': {
    id: 'eclo-3-3-17a',
    reference: 'Eclo 3,3-7.14-17a',
    book: 'Eclesiástico',
    chapter: 3,
    versesRange: '3-7.14-17a',
    title: '1ª Leitura — Quem teme ao Senhor honra seus pais (Sagrada Família)',
    source: 'CNBB',
    verses: [
      { number: 3, text: 'Deus honra o pai nos filhos e confirma, sobre eles, a autoridade da mãe.' },
      { number: 4, text: 'Quem honra o seu pai alcança o perdão dos pecados; evita cometê-los e será ouvido na oração diária.' },
      { number: 14, text: 'Meu filho, ampara o teu pai na velhice e não lhe causes desgosto enquanto ele viver.' },
      { number: 15, text: 'Mesmo que esteja perdendo a lucidez, procura ser compreensivo para com ele e não o desprezes.' },
    ],
  },
  'sl-127-128-27dez': {
    id: 'sl-127-128-27dez',
    reference: 'Sl 127(128),1-2.3.4-5',
    book: 'Salmo 127 (128)',
    chapter: 127,
    versesRange: '1-2.3.4-5',
    title: 'Salmo Responsorial (Sagrada Família) — R. Felizes os que temem o Senhor e trilham seus caminhos!',
    source: 'CNBB',
    verses: [
      { number: 1, text: 'Feliz és tu se temes o Senhor e trilhas seus caminhos!' },
      { number: 2, text: 'Do trabalho de tuas mãos hás de viver, serás feliz, tudo irá bem!' },
      { number: 3, text: 'A tua esposa é uma videira bem fecunda no coração da tua casa; os teus filhos são rebentos de oliveira ao redor de tua mesa.' },
      { number: 4, text: 'Será assim abençoado todo homem que teme o Senhor.' },
    ],
  },
  'cl-3-12-21': {
    id: 'cl-3-12-21',
    reference: 'Cl 3,12-21',
    book: 'Carta aos Colossenses',
    chapter: 3,
    versesRange: '12-21',
    title: '2ª Leitura — A vida de família no Senhor (Sagrada Família)',
    source: 'CNBB',
    verses: [
      { number: 12, text: 'Irmãos: Vós sois amados por Deus, sois os seus santos eleitos. Por isso, revesti-vos de sincera misericórdia, bondade, humildade, mansidão e paciência,' },
      { number: 13, text: 'suportando-vos uns aos outros e perdoando-vos mutuamente, se um tiver queixa contra o outro.' },
      { number: 14, text: 'Acima de tudo, porém, revesti-vos do amor, que é o vínculo da perfeição.' },
      { number: 15, text: 'Que a paz de Cristo reine em vossos corações, à qual fostes chamados como membros de um só corpo.' },
    ],
  },
  // ── JANEIRO DE 2027 ──
  'nm-6-22-27': {
    id: 'nm-6-22-27',
    reference: 'Nm 6,22-27',
    book: 'Livro dos Números',
    chapter: 6,
    versesRange: '22-27',
    title: '1ª Leitura — A bênção sacerdotal (01 de Janeiro - Mãe de Deus)',
    source: 'CNBB',
    verses: [
      { number: 22, text: 'O Senhor falou a Moisés, dizendo:' },
      { number: 23, text: '"Fala a Aarão e a seus filhos: Assim abençoareis os filhos de Israel; dizei-lhes:' },
      { number: 24, text: 'O Senhor te abençoe e te guarde!' },
      { number: 25, text: 'O Senhor faça brilhar sobre ti a sua face e se compadeça de ti!' },
      { number: 26, text: 'O Senhor volte para ti o seu rosto e te dê a paz!' },
      { number: 27, text: 'Assim invocarão o meu nome sobre os filhos de Israel, e eu os abençoarei."' },
    ],
  },
  'gl-4-4-7': {
    id: 'gl-4-4-7',
    reference: 'Gl 4,4-7',
    book: 'Carta aos Gálatas',
    chapter: 4,
    versesRange: '4-7',
    title: '2ª Leitura — Deus enviou o seu Filho, nascido de uma mulher (01 de Janeiro)',
    source: 'CNBB',
    verses: [
      { number: 4, text: 'Irmãos: Quando se completou o tempo previsto, Deus enviou o seu Filho, nascido de uma mulher, nascido sujeito à Lei,' },
      { number: 5, text: 'para resgatar os que eram sujeitos à Lei e todos recebermos a filiação adotiva.' },
      { number: 6, text: 'E porque sois filhos, Deus enviou aos nossos corações o Espírito do seu Filho, que clama: "Abá! Pai!"' },
      { number: 7, text: 'Portanto, já não és escravo, mas filho; e se és filho, és também herdeiro, graças a Deus.' },
    ],
  },
  'lc-2-16-21': {
    id: 'lc-2-16-21',
    reference: 'Lc 2,16-21',
    book: 'Evangelho segundo São Lucas',
    chapter: 2,
    versesRange: '16-21',
    title: 'Evangelho — Os pastores encontraram Maria, José e o recém-nascido (01 de Janeiro)',
    source: 'CNBB',
    verses: [
      { number: 16, text: 'Os pastores foram às pressas a Belém e encontraram Maria e José, e o recém-nascido deitado na manjedoura.' },
      { number: 17, text: 'Tendo-o visto, contaram o que lhes fora dito sobre o menino.' },
      { number: 19, text: 'Quanto a Maria, guardava todos esses fatos e meditava sobre eles em seu coração.' },
      { number: 21, text: 'Quando se completaram os oito dias para a circuncisão do menino, deram-lhe o nome de Jesus, como fora chamado pelo anjo antes de ser concebido.' },
    ],
  },
  'mt-2-1-12': {
    id: 'mt-2-1-12',
    reference: 'Mt 2,1-12',
    book: 'Evangelho segundo São Mateus',
    chapter: 2,
    versesRange: '1-12',
    title: 'Evangelho — Os magos do Oriente vieram adorar o Rei (Epifania - 03 de Janeiro)',
    source: 'CNBB',
    verses: [
      { number: 1, text: 'Tendo nascido Jesus na cidade de Belém, na Judeia, no tempo do rei Herodes, eis que alguns magos do Oriente chegaram a Jerusalém,' },
      { number: 2, text: 'perguntando: "Onde está o rei dos judeus, que acaba de nascer? Nós vimos a sua estrela no Oriente e viemos adorá-lo."' },
      { number: 10, text: 'Ao verem de novo a estrela, os magos sentiram uma alegria muito grande.' },
      { number: 11, text: 'Quando entraram na casa, viram o menino com Maria, sua mãe. Ajoelharam-se diante dele e o adoraram. Depois abriram seus cofres e lhe ofereceram presentes: ouro, incenso e mirra.' },
    ],
  },
};

function normalizeRef(ref: string): string {
  return ref
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '')
    .replace(/romanos/g, 'rm')
    .replace(/joao/g, 'jo')
    .replace(/lucas/g, 'lc')
    .replace(/mateus/g, 'mt');
}

export function findBiblePassage(ref: string): BiblePassage | null {
  if (!ref) return null;
  const norm = normalizeRef(ref);
  for (const passage of Object.values(BIBLE_PASSAGES)) {
    const pNorm = normalizeRef(passage.reference);
    if (norm === pNorm || norm.includes(pNorm) || pNorm.includes(norm)) {
      return passage;
    }
  }
  return null;
}
