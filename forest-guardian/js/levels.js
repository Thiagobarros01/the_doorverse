// Geometry uses world pixels. A platform tuple is [left, top, width].
export const FLOOR = 444;
export const chapters = [
  {
    name:'A Aldeia Adormecida', scene:'village', palette:['#203b45','#78968e','#e2aa63'],
    story:'Quando o rio começou a correr para trás, todas as lamparinas da aldeia se apagaram. Lay encontrou a mãe adormecida junto à janela. Só Jade respondeu ao seu chamado. No colar que a mãe lhe dera, uma chama azul ainda respirava.',
    goal:'Mova a caixa para alcançar a alavanca.', length:2080, gaps:[[1410,1510]],
    ledges:[[703,346,173],[1400,392,100]], puzzle:{type:'lever',x:770,y:346,crate:518},
    cover:[1060,1235], threat:{name:'Vigia de Palha',x:1260,low:980,high:1390,size:104,kind:'watch'},
    clue:'Jade arranha a caixa. Segure Usar junto dela e ande. Pule sobre a caixa quando estiver sob a alavanca.',
    exit:'O portão cedeu. Do outro lado, Tico imitou o som de três sinos.'
  },
  {
    name:'O Caminho dos Sinos', scene:'bells', palette:['#222f42','#777c82','#d5b57c'],
    story:'Tico pousou no ombro de Lay e repetiu três notas. A última veio de longe, de uma coisa que andava entre as torres sem tocar o chão.',
    goal:'Toque os sinos na ordem que Tico indicar.', length:2280, gaps:[[450,570],[1710,1835]],
    ledges:[[455,390,95],[1745,395,64]], puzzle:{type:'order',x:690,items:[860,1030,1200],order:[1,0,2],labels:['Grave','Médio','Agudo']},
    cover:[1370,1530],threat:{name:'O Ouvinte',x:1610,low:1330,high:1700,size:118,kind:'sound'},
    clue:'Tico repete a sequência: Médio → Grave → Agudo. Depois, passe agachada. O Ouvinte segue passos.',
    exit:'Os sinos abriram a trilha. Uma casa no brejo suspirou como se estivesse esperando por ela.'
  },
  {
    name:'A Casa que Respira', scene:'house', palette:['#332b2b','#857263','#e4ad79'],
    story:'A casa esticava as tábuas a cada respiração. Jade se enfiou por uma abertura sob a escada. Lá dentro, alguém sussurrava com a voz da mãe de Lay.',
    goal:'Passe sob as vigas e ilumine o trinco.', length:2000, gaps:[[1460,1580]],
    ledges:[[1500,388,54]], tunnels:[[522,810],[1180,1320]],puzzle:{type:'flame',x:948},
    cover:[615,1215,1390],threat:{name:'A Costureira',x:1340,low:1080,high:1450,size:120,kind:'light'},
    clue:'Jade achou uma abertura sob a viga. Agache. Use a luz só no trinco. A Costureira enxerga o colar.',
    exit:'O trinco abriu. A voz da mãe parou no meio de uma palavra.'
  },
  {
    name:'O Rio ao Contrário', scene:'river', palette:['#142f40','#5e8b91','#a4d2c7'],
    story:'Galhos passavam rio acima. Perto do cais, uma canoa batia contra uma estaca. Na água, o reflexo de Lay virou o rosto antes dela.',
    goal:'Solte a canoa e atravesse o rio.', length:2260, gaps:[[720,1390],[1760,1855]],
    ledges:[[1790,393,55]],puzzle:{type:'boat',x:682,to:1390},
    cover:[1510,1660],threat:{name:'Boca de Lodo',x:1570,low:1470,high:1750,size:74,kind:'water'},
    clue:'Use a corda no cais. Quando a canoa partir, fique nela até tocar a outra margem.',
    exit:'A canoa tocou terra. O reflexo ficou para trás, mas a sombra de Lay não.'
  },
  {
    name:'A Floresta dos Gigantes', scene:'forest', palette:['#20382e','#6c8365','#c8ce93'],
    story:'Os troncos tinham marcas de mãos altas demais. A sombra de Lay apontou para duas raízes e sussurrou: “A floresta lembra o caminho da água.”',
    goal:'Siga Jade até a raiz oca.', length:2380, gaps:[[590,705],[1770,1900]],
    ledges:[[625,390,65],[1805,385,57]],puzzle:{type:'choice',x:870,items:[1050,1220],correct:1,labels:['Raiz seca','Raiz oca']},
    cover:[1430,1580,1710],threat:{name:'Pernas de Raiz',x:1650,low:1360,high:1760,size:167,kind:'watch'},
    clue:'Jade fareja a raiz oca, a segunda. Quando as pernas pararem para escutar, fique atrás de um esconderijo.',
    exit:'Sob a raiz, a sombra encontrou um pedaço de corda que saía das próprias mãos.'
  },
  {
    name:'A Ponte dos Esquecidos', scene:'bridge', palette:['#283345','#848698','#c9b19b'],
    story:'A outra metade da ponte pendia no vazio. Tico repetiu o barulho do contrapeso. Alguém do outro lado repetiu de volta, mais devagar.',
    goal:'Puxe a corda para baixar a ponte.', length:2390,gaps:[[970,1335],[1840,1950]],
    ledges:[[1878,389,55]],puzzle:{type:'rope',x:922,to:1335},
    cover:[1440,1740],threat:{name:'O Pendurado',x:1670,low:1370,high:1820,size:115,kind:'chase'},
    clue:'Segure Usar até a ponte descer. Se ouvir as correntes, corra até o portão.',
    exit:'A ponte caiu atrás de Lay. Lá embaixo, as barracas do mercado ainda tinham luz.'
  },
  {
    name:'O Mercado Submerso', scene:'market', palette:['#193a3c','#628d86','#cc9d71'],
    story:'A água chegava às bancas do mercado. Lay reconheceu a tigela que a mãe levava para vender farinha. Tico viu dois volantes nas pilastras.',
    goal:'Abra as válvulas na ordem indicada por Tico.', length:2260,gaps:[[490,605],[1740,1865]],
    ledges:[[525,393,55],[1785,392,55]],puzzle:{type:'order',x:733,items:[920,1160],order:[1,0],labels:['Entrada','Saída']},
    cover:[1375,1610],threat:{name:'Carregador de Junco',x:1530,low:1320,high:1720,size:101,kind:'water'},
    clue:'Tico bicou o encanamento: Saída primeiro, Entrada depois. A água precisa ter por onde escapar.',
    exit:'A água baixou. Na parede apareceu o desenho de uma nascente presa entre duas pedras.'
  },
  {
    name:'A Montanha sem Sol', scene:'mountain', palette:['#292e40','#818a9d','#daccb9'],
    story:'O ar ficou frio. Perto do topo, Lay viu sua sombra se esticar até um espelho que recolhia o último resto de luz do céu.',
    goal:'Suba até o espelho e acenda o sinal.', length:2280,gaps:[[1240,1368],[1750,1875]],
    ledges:[[515,374,168],[665,306,165],[815,238,202],[1282,390,52],[1792,391,58]],puzzle:{type:'flame',x:914,y:238},
    cover:[1430,1640],threat:{name:'Asa de Cinza',x:1550,low:1380,high:1740,size:95,kind:'light'},
    clue:'Suba pelas três pedras da esquerda para a direita. Ligue a luz junto ao espelho. Apague-a antes de passar pela asa.',
    exit:'O espelho iluminou uma fenda. A sombra pediu que Lay entrasse com ela.'
  },
  {
    name:'O Coração da Escuridão', scene:'heart', palette:['#302634','#867285','#ce9282'],
    story:'Na fenda, Lay entendeu por que a sombra tinha voz. Na noite da cheia, ela escondera ali o medo de perder a mãe. A escuridão tinha crescido ao redor dele até apertar a nascente.',
    goal:'Abra os três selos junto da sua sombra.', length:2420,gaps:[[540,660],[1820,1945]],
    ledges:[[574,389,57],[1860,390,62]],puzzle:{type:'order',x:760,items:[900,1090,1280],order:[2,0,1],labels:['Casa','Floresta','Rio']},
    cover:[1470,1650],threat:{name:'O Vazio',x:1700,low:1430,high:1810,size:148,kind:'chase'},
    clue:'A sombra fala baixinho: Rio → Casa → Floresta. Depois do último selo, prepare-se para correr.',
    exit:'Lay pegou a mão da sombra. As duas saíram juntas enquanto a água voltava a correr.'
  },
  {
    name:'A Última Luz do Rio', scene:'dawn', palette:['#2f443e','#9b9c78','#f2c987'],
    story:'A corrente levou os três de volta à aldeia. Na margem, a lamparina da casa ainda estava apagada. Lay percebeu que bastava devolver ao rio a luz que ele guardara para ela.',
    goal:'Leve a chama ao marco da nascente e volte para casa.', length:2220,gaps:[[520,646],[1540,1660]],
    ledges:[[560,388,56],[1583,388,54]],puzzle:{type:'flame',x:1070},
    cover:[745,897],threat:{name:'Última Sombra',x:900,low:710,high:1020,size:105,kind:'watch'},
    clue:'Jade reconhece o caminho de casa. Acenda a luz diante do marco da nascente e use-o.',
    exit:'A mãe abriu a janela ao amanhecer. Jade adormeceu na soleira, Tico imitou o primeiro sino, e Lay viu duas coisas no rio: seu rosto e, ao lado dele, o reflexo de uma casa acesa.'
  }
];
