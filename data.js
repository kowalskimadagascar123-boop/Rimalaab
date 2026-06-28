// ============================================================
// LESSON DATA
// ============================================================
const LESSONS = [
  {
    module:'Fundamentos', title:'O que é Rima?', duration:'3 min', level:'iniciante',
    description:'Entenda o básico: o que faz duas palavras rimarem e por que isso importa.',
    html:`<h2>A Essência da Rima</h2>
<p>Rima é a <strong>repetição de sons parecidos</strong> no final (ou no meio) de palavras. É o que faz um verso "grudar" na cabeça e dar satisfação ao ouvir.</p>
<div class="example-box"><span class="label">Exemplo básico</span>
"Eu vim de longe pra <span class="rh">cantar</span>"<br>"Com minha voz vou <span class="rh">lutar</span>"<br>→ cantar / lutar = terminam com o som <strong>"ar"</strong></div>
<h2>Tipos de Rima</h2>
<h3>1. Rima Consoante (Perfeita)</h3>
<p>Todos os sons finais são iguais — vogais E consoantes.</p>
<div class="example-box"><span class="label">Rima consoante</span>
ca<span class="rh">ntar</span> / lu<span class="rh">tar</span> / a<span class="rh">çar</span><br>
flo<span class="rh">res</span> / tre<span class="rh">mes</span></div>
<h3>2. Rima Toante (Imperfeita)</h3>
<p>Só as vogais finais combinam — as consoantes podem ser diferentes.</p>
<div class="example-box"><span class="label">Rima toante</span>
pe<span class="rh">nsar</span> / so<span class="rh">nhar</span> → som "ar"</div>
<h3>3. Rima Interna</h3>
<p>A rima acontece no meio do verso, não só no final.</p>
<div class="example-box"><span class="label">Rima interna</span>
"Eu <span class="rh">penso</span> e <span class="rh">venço</span> o mundo com minha mente"</div>
<div class="tip-box"><strong>Dica:</strong> Comece dominando rimas consoantes no final dos versos. Depois parta pra rimas toantes e internas.</div>`
  },
  {
    module:'Fundamentos', title:'Sons que Rimam', duration:'4 min', level:'iniciante',
    description:'Aprenda os grupos de sons mais comuns em português.',
    html:`<h2>Grupos de Sons Frequentes</h2>
<p>Em português, certos sons aparecem MUITO em rimas. Conhecer esses grupos é como ter um dicionário de rimas na cabeça.</p>
<h3>Terminações Verbais (-AR, -ER, -IR)</h3>
<div class="example-box"><span class="label">Grupo -AR</span>
cant<strong>ar</strong> / lut<strong>ar</strong> / am<strong>ar</strong> / sonh<strong>ar</strong> / olh<strong>ar</strong><br><br>
<span class="label">Grupo -ER</span>
venc<strong>er</strong> / corr<strong>er</strong> / viv<strong>er</strong> / cr<strong>er</strong> / pod<strong>er</strong><br><br>
<span class="label">Grupo -IR</span>
part<strong>ir</strong> / sent<strong>ir</strong> / dorm<strong>ir</strong> / sorr<strong>ir</strong></div>
<h3>Sons Nasais (-ÃO, -EM)</h3>
<div class="example-box"><span class="label">-ÃO</span>
coraç<strong>ão</strong> / mã<strong>o</strong> / ch<strong>ão</strong> / ir<strong>mão</strong> / na<strong>ção</strong><br><br>
<span class="label">-ENTE</span>
pres<strong>ente</strong> / ment<strong>e</strong> / fr<strong>ente</strong> / valent<strong>e</strong></div>
<div class="tip-box"><strong>Exercício:</strong> Pegue uma palavra qualquer e liste 5 rimas em 30 segundos. Faça isso todo dia.</div>`
  },
  {
    module:'Técnica', title:'Métrica e Fluxo', duration:'5 min', level:'intermediário',
    description:'Rima sem ritmo não funciona. Aprenda a encaixar sílabas no compasso.',
    html:`<h2>O Ritmo da Rima</h2>
<p>Uma rima perfeita fora do compasso soa estranha. O segredo é rimar <strong>no tempo certo</strong>.</p>
<h3>Contando Sílabas</h3>
<div class="example-box"><span class="label">7 sílabas cada</span>
"Mi|nha | voz | vai | e|cho|<span class="rh">ar</span>" (7)<br>
"Sem | pre|ten| são | de | a|gra|<span class="rh">dar</span>" (7)</div>
<h3>Acentuação Forte</h3>
<p>Rimas em palavras <strong>oxítonas</strong> (última sílaba forte) soam mais impactantes:</p>
<div class="example-box">ver<span class="rh">DADE</span> / liber<span class="rh">DADE</span> / von<span class="rh">TADE</span><br>
co<span class="rh">RAÇÃO</span> / ir<span class="rh">MÃO</span> / ch<span class="rh">ÃO</span></div>
<div class="tip-box"><strong>Prática:</strong> Escreva 4 versos de 7 sílabas, rimando 1º com 3º e 2º com 4º (ABAB). Leia batendo o ritmo.</div>`
  },
  {
    module:'Técnica', title:'Esquemas de Rima', duration:'4 min', level:'intermediário',
    description:'AABB, ABAB, ABCB — aprenda os padrões que organizam suas rimas.',
    html:`<h2>Padrões que Organizam</h2>
<p>Esquemas de rima dizem QUAL verso rima com QUAL.</p>
<h3>AABB (Pareado)</h3>
<div class="example-box"><span class="label">AABB</span>
Eu acordo cedo pra <span class="rh">estudar</span> (A)<br>
Com vontade de <span class="rh">mudar</span> (A)<br>
O futuro é quem <span class="rh">decide</span> (B)<br>
Mas eu sigo quem me <span class="rh">guide</span> (B)</div>
<h3>ABAB (Cruzado)</h3>
<div class="example-box"><span class="label">ABAB</span>
No escuro encontro minha <span class="rh">luz</span> (A)<br>
Caminho sem saber <span class="rh">aonde</span> (B)<br>
Carrego a força que me <span class="rh">conduz</span> (A)<br>
Mesmo quando ninguém me <span class="rh">responde</span> (B)</div>
<h3>ABCB (Alternado)</h3>
<p>Só o 2º e 4º rimam. Muito usado em rap e música popular.</p>
<div class="tip-box"><strong>Comece com AABB</strong> — é o mais intuitivo. Depois migre pra ABAB.</div>`
  },
  {
    module:'Avançado', title:'Rimas Multissilábicas', duration:'5 min', level:'avançado',
    description:'O próximo nível: rimar mais de uma sílaba de uma vez.',
    html:`<h2>Rimas de Várias Sílabas</h2>
<p>Rimas multissilábicas são quando <strong>2 ou mais sílabas</strong> rimam. É o que separa iniciantes de avançados.</p>
<div class="example-box"><span class="label">2 sílabas</span>
"Minha <span class="rh">mente é FREquenTE</span>"<br>
"Meu verso é <span class="rh">diferenTE</span>"<br>
→ "en-te" + "quen-te" / "ren-te"</div>
<h3>Como Construir</h3>
<p>1. Escolha uma palavra-alvo longa (ex: "pensamento")</p>
<p>2. Identifique as últimas 2-3 sílabas ("men-to")</p>
<p>3. Busque palavras com o mesmo final ("momento", "contento")</p>
<p>4. Encaixe num verso que faça sentido</p>
<div class="tip-box"><strong>Atenção:</strong> Não force a frase só pra caber a rima. Significado vem primeiro, rima é a cereja.</div>`
  },
  {
    module:'Avançado', title:'Flow e Delivery', duration:'5 min', level:'avançado',
    description:'Não adianta rimar bem se a entrega for ruim.',
    html:`<h2>A Entrega Importa</h2>
<p>As melhores rimas do mundo, entregues sem confiança, não funcionam.</p>
<h3>Os 3 Pilares</h3>
<h3>1. Confiança</h3><p>Fale como se cada palavra fosse a mais importante.</p>
<h3>2. Ritmo Interno</h3><p>Seu verso precisa de um pulso. Acelere e desacelere com intenção.</p>
<h3>3. Ênfase</h3><p>Destaque as palavras de rima. O ouvinte precisa SENTIR.</p>
<div class="example-box"><span class="label">Mesma rima, entregas diferentes</span>
Fraco: "eu gosto de cantar e também de dançar"<br>
Forte: "Eu nasci pra CANtar / O mundo é meu pra DANçar"</div>
<h3>Exercício</h3>
<p>1ª: Sussurrando (controle o ar)</p>
<p>2ª: Normal, com ênfase nas rimas</p>
<p>3ª: Energia máxima, como no palco</p>
<div class="tip-box"><strong>Grave-se:</strong> Use a câmera pra se assistir. Ver sua expressão ajuda a identificar onde falta presença.</div>`
  }
];

// ============================================================
// PRACTICE PROMPTS
// ============================================================
const PROMPTS = [
  {title:'Rima Simples',instruction:'Faça 2 frases que rimem com a palavra abaixo.',word:'AMOR'},
  {title:'Rima Verbal',instruction:'Use verbos no infinitivo pra rimar.',word:'CANTAR'},
  {title:'Rima Nasal',instruction:'Encontre rimas com som nasal.',word:'CORAZÃO'},
  {title:'Rima de Ação',instruction:'Rime com algo que você faz todo dia.',word:'LUTAR'},
  {title:'Rima Emocional',instruction:'Expresse um sentimento usando rimas.',word:'DOR'},
  {title:'Rima de Lugar',instruction:'Rime falando de um lugar.',word:'CHÃO'},
  {title:'Desafio Livre',instruction:'Mande 4 linhas rimadas sobre qualquer coisa.',word:'LIBERDADE'},
  {title:'Rima Rápida',instruction:'Mande o máximo de rimas em 15 segundos!',word:'VOZ'},
  {title:'Rima com História',instruction:'Conte uma mini-história em 4 linhas rimadas.',word:'CAMINHO'},
  {title:'Rima Oposta',instruction:'Rime falando de dois lados opostos.',word:'VERDADE'},
  {title:'Rima de Futuro',instruction:'Rime sobre seus planos e sonhos.',word:'SONHAR'},
  {title:'Rima de Rua',instruction:'Estilo rap: 4 barras com atitude.',word:'FORÇA'},
  {title:'Rima Romântica',instruction:'Faça uma rima romântica ou de carinho.',word:'LUZ'},
  {title:'Rima Motivacional',instruction:'Rime encorajando alguém.',word:'VENCER'},
  {title:'Rima Engraçada',instruction:'Faça rir! Rimas com humor valem mais.',word:'CABEÇA'},
  {title:'Rima Social',instruction:'Fale sobre a realidade ao seu redor.',word:'NAÇÃO'},
  {title:'Rima de Superação',instruction:'Conte como você venceu um obstáculo.',word:'CORAGEM'},
  {title:'Freestyle',instruction:'Sem tema. Solta o que vier na mente.',word:'FLOW'}
];

// ============================================================
// BEAT PATTERNS (for Web Audio API)
// ============================================================
const BEAT_STYLES = {
  'boom-bap': { name:'Boom Bap', bpm:90, emoji:'🥁', color:'#f97316',
    kick:[1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],
    snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],
    hihat:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0]},
  'trap': { name:'Trap', bpm:140, emoji:'💜', color:'#a855f7',
    kick:[1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0],
    snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,1],
    hihat:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]},
  'drill': { name:'Drill', bpm:145, emoji:'🔥', color:'#ef4444',
    kick:[1,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0],
    snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],
    hihat:[1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1]},
  'lofi': { name:'Lo-Fi', bpm:75, emoji:'🌊', color:'#3b82f6',
    kick:[1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],
    snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],
    hihat:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0]},
  'oldschool': { name:'Old School', bpm:95, emoji:'🎵', color:'#22c55e',
    kick:[1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0],
    snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],
    hihat:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0]}
};
