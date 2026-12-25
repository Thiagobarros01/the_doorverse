const bank = [
  {
    "id": 1,
    "q": "Ao ver a placa de “Área Escolar”, o que o motorista deve fazer?",
    "correct": "Reduzir a velocidade e redobrar a atenção com crianças e pedestres.",
    "wrong": [
      "Seguir na mesma velocidade, já que é uma rua comum.",
      "Buzinar para avisar os pedestres.",
      "Acelerar para passar antes do sinal vermelho."
    ],
    "note": "A placa alerta o condutor sobre o risco aumentado e exige prudência.",
    "page": 3
  },
  {
    "id": 2,
    "q": "Ao virar à direita ou à esquerda, qual atitude básica?",
    "correct": "Sinalizar a manobra antes de virar.",
    "wrong": [
      "Virar em alta velocidade.",
      "Parar sobre a faixa de pedestres.",
      "Buzinar e entrar sem olhar."
    ],
    "note": "O condutor deve sempre sinalizar a direção antes de virar para avisar os demais usuários da via e evitar acidentes.",
    "page": 3
  },
  {
    "id": 3,
    "q": "Cruzamento sem semáforo. Você vai virar à esquerda e há pedestres iniciando a travessia na faixa. Ao mesmo tempo, vem carro no sentido contrário. O que fazer?",
    "correct": "Parar, ceder passagem aos pedestres e também aos veículos do sentido contrário, só convertendo quando tudo estiver seguro e sinalizado.",
    "wrong": [
      "Virar rápido no espaço entre eles.",
      "Buzinar para todos saírem.",
      "Forçar a entrada com farol alto."
    ],
    "note": "Conforme estabelece o Art. 70 e o Art. 214, inciso IV do CTB, o pedestre que já iniciou a travessia na faixa tem prioridade absoluta, sendo infração grave não ceder-lhe passagem. Adicionalmente, o Art. 38, Parágrafo único, estabelece que o condutor que for realizar a manobra de conversão à esquerda deve ceder passagem aos pedestres e aos veículos que transitam em sentido contrário pela pista.",
    "page": 3
  },
  {
    "id": 27,
    "q": "Um motorista vê uma placa de curva perigosa. O que deve fazer?",
    "correct": "Reduzir a velocidade e manter controle do veículo.",
    "wrong": [
      "Frear bruscamente no meio da curva.",
      "Acelerar para sair logo.",
      "Ignorar a sinalização."
    ],
    "note": "A placa de \"Curva Perigosa\" é uma advertência da condição adversa da via. A Direção Defensiva exige que o motorista reduza a velocidade no trecho reto antes da curva para que, ao entrar nela, possa manter a estabilidade e evitar que a força centrífuga jogue o veículo para a contramão ou para fora da pista.",
    "page": 8
  },
  {
    "id": 28,
    "q": "Um motorista, dirigindo em excesso de velocidade, vê uma placa de curva perigosa e continua na mesma velocidade. Qual o risco?",
    "correct": "Perder o controle e causar um sinistro.",
    "wrong": [
      "Melhorar o tempo de viagem.",
      "Reduzir o consumo de combustível.",
      "Evitar filas."
    ],
    "note": "A placa de \"Curva Perigosa\" é uma advertência da condição adversa da via. A Direção Defensiva exige que o motorista reduza a velocidade no trecho reto antes da curva para que, ao entrar nela, possa manter a estabilidade e evitar que a força centrífuga jogue o veículo para a contramão ou para fora da pista.",
    "page": 8
  },
  {
    "id": 51,
    "q": "A placa “PARE” exige que o motorista:",
    "correct": "Faça parada total e só siga após garantir segurança.",
    "wrong": [
      "Diminua a marcha e buzine antes de cruzar.",
      "Avance se tiver prioridade.",
      "Pare apenas se houver pedestres."
    ],
    "note": "Parar completamente é uma obrigação legal, mesmo se o cruzamento parecer livre.",
    "page": 13
  },
  {
    "id": 52,
    "q": "A placa “Sentido Proibido” serve para:",
    "correct": "A entrada de veículos naquela via ou faixa é proibida, pois o tráfego flui no sentido contrário.",
    "wrong": [
      "Avisar sobre obras na pista.",
      "Indicar estacionamento regulamentado.",
      "Mostrar a existência de pedágio."
    ],
    "note": "É usada para manter a ordem de fluxo e evitar entrada em vias de sentido único no sentido contrário.",
    "page": 13
  },
  {
    "id": 55,
    "q": "A principal diferença entre a placa “Dê a Preferência” e a placa “PARE” é que:",
    "correct": "Na placa “dê a preferência” o condutor só para se houver necessidade, na placa “pare” a parada é obrigatória.",
    "wrong": [
      "Ambas obrigam parada total.",
      "A “Dê a Preferência” é usada em rodovias e a “PARE” apenas em cidades.",
      "A “Dê a Preferência” indica via sem cruzamento."
    ],
    "note": "“Dê a Preferência” indica atenção e redução de velocidade, com parada apenas se necessário, já “PARE” exige parada total.",
    "page": 14
  },
  {
    "id": 59,
    "q": "Ao aproximar-se de uma interseção sinalizada com “Dê a Preferência”, o condutor deve:",
    "correct": "Reduzir a velocidade, observar o tráfego na via principal e só avançar se for seguro.",
    "wrong": [
      "Parar sobre a faixa de pedestres.",
      "Seguir direto, pois tem prioridade.",
      "Buzinar para indicar sua intenção de cruzar."
    ],
    "note": "Essa placa exige comportamento prudente e observação antes de atravessar, sem necessidade de parada total.",
    "page": 15
  },
  {
    "id": 61,
    "q": "Ao encontrar a placa “PARE” em um cruzamento, o condutor deve:",
    "correct": "Parar completamente o veículo antes da linha de retenção e só seguir quando a via estiver livre.",
    "wrong": [
      "Reduzir a velocidade e atravessar devagar se não houver veículos.",
      "Parar apenas se houver outro veículo aproximando-se.",
      "Aumentar a velocidade para não atrapalhar o fluxo."
    ],
    "note": "A parada total é obrigatória mesmo sem trânsito no local. Essa placa indica um ponto de risco elevado.",
    "page": 15
  },
  {
    "id": 63,
    "q": "Ao ver a placa “60 km/h”, o condutor deve entender que:",
    "correct": "Essa é a velocidade máxima permitida para aquele trecho da via.",
    "wrong": [
      "É a velocidade obrigatória.",
      "É apenas uma recomendação.",
      "É a velocidade mínima."
    ],
    "note": "A placa R-19 fixa o limite máximo permitido, não a velocidade obrigatória.",
    "page": 16
  },
  {
    "id": 64,
    "q": "Ao ver a placa “Dê a Preferência”, o motorista deve:",
    "correct": "Reduzir a velocidade e deixar passar os veículos que vêm pela via principal.",
    "wrong": [
      "Parar completamente o veículo, mesmo sem outros carros.",
      "Avançar primeiro, pois tem prioridade.",
      "Buzinar para sinalizar que vai passar."
    ],
    "note": "A placa R-2 orienta o condutor a ceder a passagem, parando apenas se for necessário para evitar colisão.",
    "page": 16
  },
  {
    "id": 65,
    "q": "Ao ver a placa “Proibido Virar à Esquerda”, o motorista deve:",
    "correct": "Seguir em frente ou virar à direita, respeitando a proibição.",
    "wrong": [
      "Fazer a conversão à esquerda com cuidado.",
      "Parar o veículo no cruzamento.",
      "Reduzir a velocidade e virar rapidamente."
    ],
    "note": "Essa placa impede qualquer conversão à esquerda naquele ponto, devendo o condutor escolher outro trajeto permitido.",
    "page": 16
  },
  {
    "id": 66,
    "q": "Ao ver a placa com uma buzina cortada por uma faixa vermelha, o condutor deve entender que:",
    "correct": "É proibido usar buzina ou qualquer sinal sonoro no local.",
    "wrong": [
      "Deve buzinar para avisar pedestres.",
      "Só pode buzinar durante o dia.",
      "O uso da buzina é obrigatório."
    ],
    "note": "A placa R-20 indica proibição de sons que possam causar incômodo ou perturbação.",
    "page": 17
  },
  {
    "id": 114,
    "q": "Por que atitudes imprudentes geram efeito em cadeia?",
    "correct": "Porque influenciam o comportamento dos demais usuários",
    "wrong": [
      "Porque só afetam o carro do motorista",
      "Porque deixam o trânsito mais colorido",
      "Porque tornam a viagem divertida"
    ],
    "note": "Um comportamento errado incentiva outros a repetirem.",
    "page": 100
  },
  {
    "id": 116,
    "q": "O que fazer se os dados da multa estiverem incorretos?",
    "correct": "Contestar junto ao órgão responsável",
    "wrong": [
      "Jogar a notificação fora",
      "Ignorar até vencer",
      "Esperar outra carta"
    ],
    "note": "o processo de multa possui etapas formais. Se houver erro, contestar é um direito e faz parte de agir corretamente e com responsabilidade, evitando assumir uma infração que não ocorreu.",
    "page": 101
  },
  {
    "id": 121,
    "q": "Por que pequenas atitudes no trânsito são importantes?",
    "correct": "Porque tornam o condutor mais responsável",
    "wrong": [
      "Porque deixam o trajeto mais rápido",
      "Porque evitam qualquer multa",
      "Porque garantem preferência sempre"
    ],
    "note": "pequenas escolhas diárias moldam o comportamento e constroem um trânsito mais seguro, pois atitudes responsáveis se somam e evitam riscos.",
    "page": 102
  },
  {
    "id": 122,
    "q": "Por que a faixa de pedestres nunca deve ser ocupada ao parar?",
    "correct": "Porque é espaço exclusivo do pedestre",
    "wrong": [
      "Porque atrasa o trânsito",
      "Porque atrapalha a placa",
      "Porque desgasta pneus"
    ],
    "note": "a prioridade deve ser do pedestre e deve-se respeitar as áreas destinadas à sua segurança. Parar sobre a faixa impede a travessia e coloca vidas em risco.",
    "page": 102
  },
  {
    "id": 123,
    "q": "Por que não se deve parar afastado da guia além do permitido?",
    "correct": "Porque atrapalha fluxo e coloca passageiros em risco",
    "wrong": [
      "Porque suja o pneu",
      "Porque ocupa espaço",
      "Porque é difícil de medir"
    ],
    "note": "decisões individuais afetam todos ao redor. Parar longe da guia dificulta embarque/desembarque, cria obstáculos e amplia riscos desnecessários.",
    "page": 102
  },
  {
    "id": 124,
    "q": "Por que manusear o celular ao volante é tão arriscado?",
    "correct": "Porque desvia o olhar por segundos e cria grande risco",
    "wrong": [
      "Porque reduz bateria",
      "Porque atrapalha notificações",
      "Porque o carro vibra"
    ],
    "note": "Segundos de desatenção são suficientes para causar um sinistro, pois o trânsito muda rapidamente e exige atenção constante. Tirar os olhos da via interrompe essa atenção e multiplica o risco.",
    "page": 102
  },
  {
    "id": 125,
    "q": "Por que realizar freada brusca pode ser perigoso?",
    "correct": "Porque indica desatenção e risco de colisão",
    "wrong": [
      "Porque desgasta freios",
      "Porque acorda passageiros",
      "Porque não é comum"
    ],
    "note": "Atitudes impulsivas ou tardias mostram falta de atenção ao ambiente. Frear bruscamente revela que o condutor não antecipou a situação, aumentando o risco de batidas traseiras e perda de controle.",
    "page": 102
  },
  {
    "id": 126,
    "q": "O que significa ser um motorista consciente?",
    "correct": "Colocar a vida das pessoas acima da pressa",
    "wrong": [
      "Esperar nunca ser multado",
      "Ser o mais rápido",
      "Usar atalhos"
    ],
    "note": "Escolhas no trânsito têm impacto direto sobre outras pessoas. O motorista consciente age priorizando vidas, não a velocidade ou conveniência.",
    "page": 103
  },
  {
    "id": 127,
    "q": "Por que é importante aprender com a multa recebida?",
    "correct": "Porque ajuda a não repetir o erro",
    "wrong": [
      "Porque aumenta a pontuação na CNH",
      "Porque evita dirigir",
      "Porque elimina futuros problemas automaticamente"
    ],
    "note": "erros no trânsito são oportunidades de reflexão. Entender por que a infração ocorreu permite corrigir o comportamento e evitar riscos futuros.",
    "page": 103
  },
  {
    "id": 130,
    "q": "O que fazer se você não era o condutor no momento da infração?",
    "correct": "Indicar quem dirigia",
    "wrong": [
      "Assumir a culpa",
      "Apagar a notificação",
      "Esperar outra multa"
    ],
    "note": "a indicação do condutor é um direito e garante justiça no processo, evitando que o proprietário assuma um erro que não cometeu.",
    "page": 103
  },
  {
    "id": 131,
    "q": "O que acontece se o condutor perder prazos do processo?",
    "correct": "Perde o direito de se defender",
    "wrong": [
      "O processo é cancelado automaticamente",
      "Recebe desconto",
      "Não recebe penalidade"
    ],
    "note": "É importante ficar atento aos prazos porque, uma vez encerrados, a defesa não pode mais ser apresentada, e a penalidade é mantida.",
    "page": 104
  },
  {
    "id": 132,
    "q": "Qual a vantagem de pagar a multa antecipadamente?",
    "correct": "Possibilidade de até 40% de desconto",
    "wrong": [
      "Poder dirigir mais rápido",
      "Evitar pontos automaticamente",
      "Liberar a CNH do outro condutor"
    ],
    "note": "o pagamento antecipado garante desconto significativo e simplifica o processo, desde que o condutor opte por não recorrer.",
    "page": 104
  },
  {
    "id": 133,
    "q": "Por que saber agir certo no dia a dia é importante?",
    "correct": "Porque pequenas atitudes tornam o condutor responsável",
    "wrong": [
      "Porque evita ter carro",
      "Porque reduz o uso da via",
      "Porque aumenta velocidade"
    ],
    "note": "pequenas escolhas, quando somadas, criam um trânsito mais seguro e mostram maturidade e responsabilidade.",
    "page": 104
  },
  {
    "id": 134,
    "q": "Por que paciência melhora o trânsito?",
    "correct": "Porque reduz conflitos e estresse",
    "wrong": [
      "Porque aumenta a velocidade da via",
      "Porque diminui vias congestionadas",
      "Porque facilita estacionar"
    ],
    "note": "atitudes impulsivas geram conflitos e riscos. Paciência permite decisões melhores e convivência mais harmoniosa.",
    "page": 104
  },
  {
    "id": 14,
    "q": "Qual atitude evita aquaplanagem na chuva forte?",
    "correct": "Reduzir velocidade, não frear bruscamente e manter pneus em bom estado.",
    "wrong": [
      "Acelerar para “furar” a água.",
      "Frear de uma vez no molhado.",
      "Ligar farol alto e acelerar."
    ],
    "note": "Menos velocidade e pneus bons aumentam aderência.",
    "page": 114
  },
  {
    "id": 37,
    "q": "Ao ver um pedestre começando a atravessar fora da faixa, o motociclista deve:",
    "correct": "Reduzir a velocidade e garantir a passagem com segurança.",
    "wrong": [
      "Acelerar para passar antes.",
      "Buzinar forte.",
      "Fazer ziguezague."
    ],
    "note": "Mesmo fora da faixa, o pedestre tem prioridade.",
    "page": 118
  },
  {
    "id": 45,
    "q": "Em área com muitos pedestres e ciclistas, qual atitude básica do motorista?",
    "correct": "Reduzir a velocidade, manter distância e dar preferência ao mais vulnerável.",
    "wrong": [
      "Buzinar para todos saírem.",
      "Passar bem perto para caber.",
      "Acelerar para sair logo."
    ],
    "note": "Proteção à vida em primeiro lugar.",
    "page": 120
  },
  {
    "id": 49,
    "q": "Em um cruzamento com linha férrea (trilhos) sem cancela, com o Veículo Leve sobre Trilhos (VLT) se aproximando e pedestres aguardando, qual é a decisão correta e obrigatória do motorista?",
    "correct": "Parar antes dos trilhos e só cruzar depois da passagem completa do VLT.",
    "wrong": [
      "Atravessar rápido antes dele.",
      "Parar sobre os trilhos para “garantir lugar”.",
      "Entrar na contramão para passar primeiro."
    ],
    "note": "Conforme estabelece o art. 29, inciso XII do CTB, os veículos que se deslocam sobre trilhos (como trens ou VLTs) têm preferência de passagem absoluta sobre todos os demais.",
    "page": 121
  },
  {
    "id": 50,
    "q": "Em estrada sem acostamento, um pedestre caminha pelo bordo da pista. O que o motociclista deve fazer?",
    "correct": "Reduzir a velocidade, manter distância lateral e passar devagar.",
    "wrong": [
      "Buzinar para ele sair.",
      "Passar colado.",
      "Acelerar para “livrar” rápido."
    ],
    "note": "Pedestre tem prioridade na ausência de calçada.",
    "page": 121
  },
  {
    "id": 72,
    "q": "O que o condutor deve fazer ao sair de uma vaga próxima à escola, com muitos pedestres por perto?",
    "correct": "Sinalizar antes, sair devagar e garantir que não há pedestres atrás ou na lateral.",
    "wrong": [
      "Sair rápido para não travar o fluxo.",
      "Buzinar antes de arrancar.",
      "Ir de ré até o cruzamento."
    ],
    "note": "A sinalização e a saída lenta reduzem o risco de atropelamento.",
    "page": 126
  },
  {
    "id": 81,
    "q": "Pedro conduz sua motocicleta em uma via quando um pedestre sinaliza que vai atravessar na faixa de pedestres. O que Pedro deve fazer?",
    "correct": "Parar e dar a preferência, esperando a travessia segura.",
    "wrong": [
      "Passar rápido antes do pedestre atravessar a via.",
      "Desviar pela calçada.",
      "Buzinar para ele correr."
    ],
    "note": "Os pedestres que estiverem atravessando a via sobre as faixas delimitadas para esse fim terão prioridade de passagem, exceto nos locais com sinalização semafórica, onde deverão ser respeitadas as disposições deste Código. Art. 70 do CTB",
    "page": 128
  },
  {
    "id": 89,
    "q": "Qual deve ser a atitude do condutor ao ver crianças perto de uma faixa de pedestres?",
    "correct": "Reduzir imediatamente e preparar-se para parar.",
    "wrong": [
      "Seguir normalmente porque elas ainda não estão na faixa.",
      "Buzinar para acelerar a travessia.",
      "Acelerar antes que atravessem."
    ],
    "note": "O condutor deve estar sempre atento aos arredores e garantir a segurnaça da via.",
    "page": 129
  },
  {
    "id": 92,
    "q": "Qual é a conduta incorreta do motociclista ao se aproximar de pedestres na via?",
    "correct": "Buzinar alto para avisar.",
    "wrong": [
      "Reduzir e dar passagem.",
      "Manter distância lateral.",
      "Sinalizar qualquer manobra."
    ],
    "note": "O uso agressivo da buzina causa susto e aumenta o risco de sinistros.",
    "page": 130
  },
  {
    "id": 94,
    "q": "Quando há chuva forte, o condutor deve:",
    "correct": "Aumentar a distância do veículo que trafega à sua frente e reduzir a velocidade.",
    "wrong": [
      "Manter a velocidade normal.",
      "Ultrapassar rápido para não ficar atrás.",
      "Parar no meio da via."
    ],
    "note": "A distância e o controle do veículo são fundamentais em condições adversas.",
    "page": 130
  },
  {
    "id": 100,
    "q": "Quando um pedestre inicia a travessia na faixa de pedestres, o condutor deve:",
    "correct": "Parar o veículo e aguardar o pedestre concluir a travessia.",
    "wrong": [
      "Acelerar para passar antes.",
      "Buzinar e seguir.",
      "Ignorar se estiver com pressa."
    ],
    "note": "Os pedestres que estiverem atravessando a via sobre as faixas delimitadas para esse fim terão prioridade de passagem, exceto nos locais com sinalização semafórica, onde deverão ser respeitadas as disposições do CTB. Art. 70 do CTB",
    "page": 131
  },
  {
    "id": 105,
    "q": "O semáforo está verde, mas um pedestre atravessa correndo em frente a uma escola. O que o condutor deve fazer?",
    "correct": "Parar o veículo e deixar o pedestre concluir a travessia.",
    "wrong": [
      "Seguir porque o sinal está verde.",
      "Acelerar para não perder o tempo.",
      "Buzinar para ele correr mais rápido."
    ],
    "note": "O condutor deve observar as preferências da via.",
    "page": 132
  },
  {
    "id": 131,
    "q": "Quando um ciclista cruza a rua na faixa de pedestres empurrando a bicicleta, o que o condutor deve fazer?",
    "correct": "Parar o veículo e permitir que o ciclista conclua a travessia com segurança.",
    "wrong": [
      "Buzinar para ele correr.",
      "Acelerar para passar antes.",
      "Passar “colado” para assustar."
    ],
    "note": "Quando o ciclista desmonta da bicicleta e a empurra, ele passa a ser considerado pedestre, conforme o artigo 68, §1º do Código de Trânsito Brasileiro (CTB).",
    "page": 138
  },
  {
    "id": 135,
    "q": "Em área urbana sem calçada, há pedestres no bordo da pista. O condutor deve:",
    "correct": "Reduzir, manter distância lateral e passar com muito cuidado.",
    "wrong": [
      "Acelerar para passar rápido.",
      "Buzinar alto até o pedestre sair.",
      "Forçar o pedestre a subir no meio-fio."
    ],
    "note": "O condutor deve proteger os mais vulneráveis.",
    "page": 139
  },
  {
    "id": 18,
    "q": "Qual combinação cumpre recall e protege o ambiente?",
    "correct": "Consultar CDT/Senatran, agendar reparo gratuito e manter manutenção que reduz emissões.",
    "wrong": [
      "Ignorar recall e rodar com fumaça azul.",
      "Aguardar quebrar para reparar.",
      "Usar aditivo para esconder fumaça."
    ],
    "note": "Correção rápida evita falhas e poluentes.",
    "page": 232
  },
  {
    "id": 23,
    "q": "Atender ao recall protege:",
    "correct": "Você, passageiros e demais usuários da via.",
    "wrong": [
      "Só o motor.",
      "Apenas o dono do carro.",
      "O bolso do proprietário ou do condutor."
    ],
    "note": "Atender aos recalls promove a segurança coletiva no trânsito.",
    "page": 233
  },
  {
    "id": 30,
    "q": "Como o proprietário de um veículo pode verificar se há um recall pendente para o seu carro?",
    "correct": "CDT (aplicativo), site da Senatran ou site da montadora.",
    "wrong": [
      "Apenas perguntando a amigos.",
      "Só na loja onde comprou.",
      "Não é possível consultar."
    ],
    "note": "A forma mais eficiente e confiável de verificar se há recall pendente no seu carro é consultando o site do fabricante do veículo ou acessando o portal do Denatran, onde é possível buscar essa informação utilizando o número do chassi do veículo. Esse procedimento ajuda a garantir que o veículo esteja em conformidade com as normas de segurança e que eventuais problemas sejam resolvidos de forma adequada.",
    "page": 234
  },
  {
    "id": 35,
    "q": "O que pode acontecer se o proprietário ignorar um recall do veículo?",
    "correct": "Pode ocorrer alguma falha mecânica ou elétrica que comprometa a segurança dos ocupantes e de outros usuários da via.",
    "wrong": [
      "Economia de tempo sem consequências.",
      "Perda de garantia apenas.",
      "Mais conforto."
    ],
    "note": "O recall é uma convocação feita pelo fabricante para corrigir defeitos de segurança identificados após a venda do veículo. Ignorar o recall pode causar falhas graves em sistemas essenciais, como freios, airbags, direção ou combustível, resultando em acidentes e riscos à vida.",
    "page": 235
  },
  {
    "id": 39,
    "q": "O não atendimento ao recall pode gerar:",
    "correct": "Bloqueio do próximo licenciamento e outras consequências legais.",
    "wrong": [
      "Bônus no seguro.",
      "Isenção de IPVA.",
      "Nenhuma anotação oficial."
    ],
    "note": "Recall é registrado oficialmente, cumprir é responsabilidade. Art. 131, §5º do CTB.",
    "page": 236
  },
  {
    "id": 42,
    "q": "O que é recall de veículo?",
    "correct": "Chamado da montadora para corrigir defeito que pode afetar segurança, funcionamento ou ambiente.",
    "wrong": [
      "Promoção para trocar o carro.",
      "Revisão paga de rotina.",
      "Convite para test-drive."
    ],
    "note": "Chamamento de consumidores para correção de elementos nos veículos.",
    "page": 237
  },
  {
    "id": 44,
    "q": "O reparo do recall custa quanto ao proprietário?",
    "correct": "Nada, é gratuito para o proprietário.",
    "wrong": [
      "Metade do valor da peça.",
      "Apenas a mão de obra.",
      "Taxa de oficina."
    ],
    "note": "A responsabilidade pelo serviço é da montadora.",
    "page": 237
  },
  {
    "id": 46,
    "q": "Pneus bem calibrados e com sulcos:",
    "correct": "Melhoram estabilidade e reduzem consumo.",
    "wrong": [
      "Só deixam o carro mais alto.",
      "Aumentam distância de frenagem.",
      "Não influenciam na chuva."
    ],
    "note": "Contato correto com o solo garante aderência.",
    "page": 238
  },
  {
    "id": 47,
    "q": "Poluição sonora no trânsito pode causar:",
    "correct": "Estresse, insônia, irritabilidade e problemas cardíacos.",
    "wrong": [
      "Melhora da audição.",
      "Menor atenção ao volante.",
      "Apenas incômodo leve."
    ],
    "note": "Ruído excessivo agride a saúde.",
    "page": 238
  },
  {
    "id": 48,
    "q": "Por que o descarte correto de óleo usado é importante?",
    "correct": "Evita poluição do solo e da água por substâncias tóxicas.",
    "wrong": [
      "Aumenta o brilho da calçada.",
      "Some sozinho com o tempo.",
      "Pode ser despejado no ralo."
    ],
    "note": "Responsabilidade ambiental do condutor.",
    "page": 238
  },
  {
    "id": 49,
    "q": "Por que o recall deve ser levado a sério?",
    "correct": "O defeito pode se manifestar de surpresa e causar sinistro.",
    "wrong": [
      "Porque deixa o carro mais bonito.",
      "Porque aumenta potência.",
      "Porque vale só para carros novos."
    ],
    "note": "Falhas atingem freios, airbags, direção etc.",
    "page": 238
  },
  {
    "id": 50,
    "q": "Por que pneus calibrados ajudam o ambiente?",
    "correct": "Diminuem consumo e emissões ao reduzir resistência ao rolamento.",
    "wrong": [
      "Só deixam o carro “alto”.",
      "Não têm relação com poluição.",
      "Gastam mais combustível."
    ],
    "note": "Eficiência energética melhora com pressão correta.",
    "page": 238
  },
  {
    "id": 51,
    "q": "Por que pneus velhos precisam de descarte correto?",
    "correct": "Acumulam água e demoram anos para se decompor.",
    "wrong": [
      "São leves e voam.",
      "Não ocupam espaço.",
      "Servem como adubo."
    ],
    "note": "Evita proliferação de insetos e poluição do meio ambiente.",
    "page": 239
  },
  {
    "id": 52,
    "q": "Quais indícios pedem revisão de freios?",
    "correct": "Ruídos/trepidações ao frear e pedal baixo.",
    "wrong": [
      "Volante inclinando para um dos lados.",
      "Luzes queimando com facilidade.",
      "Ar-condicionado fraco."
    ],
    "note": "Sintomas típicos de desgaste ou empeno.",
    "page": 239
  },
  {
    "id": 1,
    "q": "A faixa de pedestres, com suas largas listras brancas, concede qual direito ao pedestre?",
    "correct": "A prioridade de travessia, exigindo que os veículos parem.",
    "wrong": [
      "O direito de atravessar, mas somente quando o semáforo de pedestres estiver verde.",
      "O direito de atravessar apenas se não houver veículos se aproximando.",
      "Direito do pedestre esperar até que não passe mais carro."
    ],
    "note": "A faixa de pedestres garante ao pedestre prioridade absoluta de passagem sobre os veículos ao atravessar a via.",
    "page": 277
  },
  {
    "id": 2,
    "q": "Qual a função das faixas vermelhas na pavimentação das vias?",
    "correct": "Um espaço exclusivo ou preferencial para a circulação de ciclistas.",
    "wrong": [
      "Uma área de parada obrigatória para todos os veículos.",
      "Uma faixa de tráfego com velocidade máxima reduzida.",
      "Uma área de cruzamento perigoso que deve ser evitada."
    ],
    "note": "A pintura de faixas vermelhas no asfalto indica faixas exclusivas para ciclistas (ciclovia/ciclofaixa)",
    "page": 277
  },
  {
    "id": 3,
    "q": "A placa 'Sentido Proibido' indica que:",
    "correct": "A entrada de veículos naquela via ou faixa é proibida, pois o tráfego flui no sentido contrário.",
    "wrong": [
      "A velocidade máxima permitida é muito baixa.",
      "Não pode virar à direita ou à esquerda no próximo cruzamento.",
      "A rua não tem saída e será preciso retornar."
    ],
    "note": "A placa \"Sentido Proibido\" indica que os veículos não podem entrar ou trafegar na via naquele sentido.",
    "page": 277
  },
  {
    "id": 27,
    "q": "Qual é a principal diferença entre a placa 'Proibido Estacionar' e 'Proibido Parar e Estacionar'?",
    "correct": "Em 'Proibido Estacionar' é permitida uma parada rápida para embarque/desembarque, enquanto na outra, nem isso é permitido.",
    "wrong": [
      "Não há diferença, ambas proíbem completamente a imobilização do veículo.",
      "Uma se aplica a carros e a outra a motocicletas.",
      "'Proibido Estacionar' é uma recomendação, enquanto 'Proibido Parar e Estacionar' é uma ordem."
    ],
    "note": "Em \"Proibido Estacionar\" é permitida uma parada rápida para embarque e desembarque (E com um corte diagonal), mas o condutor não pode deixar o veículo estacionado",
    "page": 282
  },
  {
    "id": 28,
    "q": "Qual é a principal função das placas de advertência, como a que indica 'Curva Acentuada'?",
    "correct": "Alertar sobre perigos e situações especiais à frente na via.",
    "wrong": [
      "Educar o motorista sobre comportamento seguro.",
      "Ordenar a parada imediata do veículo.",
      "Informar a distância até a próxima cidade."
    ],
    "note": "As placas de advertência servem para avisar como antecedência sobre condições que exigem atenção, como curvas à frente ou lombadas",
    "page": 282
  }
];
