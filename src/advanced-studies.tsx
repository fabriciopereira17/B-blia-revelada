import React,{useState} from 'react';
const links=[
['Criação','Gênesis 1:1','João 1:1–3; Colossenses 1:16','A criação e o papel do Verbo.'],
['Imagem de Deus','Gênesis 1:26–27','Colossenses 1:15; Tiago 3:9','Dignidade humana e imagem divina.'],
['Promessa a Abraão','Gênesis 12:3','Gálatas 3:8,16','Paulo relaciona a promessa à bênção das nações em Cristo.'],
['Fé de Abraão','Gênesis 15:6','Romanos 4:1–5; Tiago 2:21–24','Fé e justiça em argumentos distintos.'],
['Páscoa','Êxodo 12:1–14','1 Coríntios 5:7; João 19:36','Paulo aplica a imagem pascal a Cristo.'],
['Maná','Êxodo 16:4–15','João 6:31–35','Jesus emprega a imagem do pão do céu.'],
['Serpente de bronze','Números 21:4–9','João 3:14–15','Jesus relaciona o sinal à sua elevação.'],
['Amar a Deus','Deuteronômio 6:4–5','Marcos 12:29–30','Jesus cita o mandamento central.'],
['Amar o próximo','Levítico 19:18','Mateus 22:39; Romanos 13:9','O amor ao próximo como princípio ético.'],
['Profeta semelhante a Moisés','Deuteronômio 18:15','Atos 3:22–23','Pedro aplica a passagem a Jesus.'],
['Promessa a Davi','2 Samuel 7:12–16','Lucas 1:32–33','O anúncio do reinado messiânico.'],
['O Senhor é pastor','Salmos 23','João 10:11–16','Paralelo temático sobre cuidado e pastoreio.'],
['Pedra rejeitada','Salmos 118:22','Mateus 21:42; 1 Pedro 2:7','A imagem da pedra aplicada a Cristo.'],
['Luz na Galileia','Isaías 9:1–2','Mateus 4:13–16','Mateus conecta a profecia ao ministério de Jesus.'],
['Servo sofredor','Isaías 52:13–53:12','Atos 8:30–35; 1 Pedro 2:24','Leitura cristológica do sofrimento do servo.'],
['Nova aliança','Jeremias 31:31–34','Hebreus 8:8–12; Lucas 22:20','A nova aliança no argumento de Hebreus.'],
['Espírito derramado','Joel 2:28–32','Atos 2:16–21','Pedro cita Joel no Pentecostes.'],
['Rei humilde','Zacarias 9:9','Mateus 21:4–5; João 12:14–15','Entrada de Jesus em Jerusalém.'],
['Justo pela fé','Habacuque 2:4','Romanos 1:17; Gálatas 3:11; Hebreus 10:38','A passagem assume funções próprias em cada contexto.'],
['Novo céu e nova terra','Isaías 65:17','Apocalipse 21:1–4','Esperança de renovação da criação.']
];
const manuscripts=[
['Antigo Testamento','Manuscritos do Mar Morto','c. século III a.C. – século I d.C.','Fragmentos e rolos de textos bíblicos e outros escritos judaicos. Atestam diversidade textual anterior ao período medieval.','https://www.deadseascrolls.org.il/'],
['Antigo Testamento','Grande Rolo de Isaías (1QIsaᵃ)','c. século II a.C.','Rolo quase completo de Isaías, com diferenças ortográficas e textuais em relação à tradição massorética.','https://dss.collections.imj.org.il/isaiah'],
['Antigo Testamento','Códice de Alepo','século X','Testemunho importante da tradição massorética; partes do códice foram perdidas.','https://www.aleppocodex.org/'],
['Antigo Testamento','Códice de Leningrado','1008/1009 d.C.','Manuscrito completo da Bíblia hebraica na tradição massorética, base de importantes edições críticas.','https://www.nli.org.il/en'],
['Novo Testamento','Papiro P52','século II, datação debatida','Pequeno fragmento de João 18, cuja datação paleográfica é aproximada.','https://www.library.manchester.ac.uk/'],
['Novo Testamento','Papiro P46','c. 200 d.C.','Coleção antiga de cartas paulinas, incluindo Hebreus.','https://www.cbl.ie/'],
['Novo Testamento','Papiro P66','c. 200 d.C., estimativa','Testemunho antigo de grande parte do Evangelho de João.','https://www.csntm.org/'],
['Novo Testamento','Papiro P75','fim do século II ou século III, estimativa','Testemunho de Lucas e João, com datação discutida.','https://www.vaticanlibrary.va/'],
['Códices gregos','Códice Sinaítico','século IV','Bíblia grega antiga com o Novo Testamento completo e outros escritos cristãos.','https://codexsinaiticus.org/'],
['Códices gregos','Códice Vaticano','século IV','Importante testemunho da Bíblia grega; partes do Novo Testamento não estão preservadas na mão original.','https://digi.vatlib.it/'],
['Códices gregos','Códice Alexandrino','século V','Grande coleção bíblica grega com lacunas e escritos cristãos adicionais.','https://www.bl.uk/'],
['Variantes','Final longo de Marcos','Marcos 16:9–20','Ausente em alguns testemunhos antigos importantes; presente em muitos outros. A discussão envolve a transmissão textual, não uma conclusão automática sobre a fé.','https://www.csntm.org/'],
['Variantes','Mulher adúltera','João 7:53–8:11','A passagem não consta de diversos manuscritos antigos e aparece em posições diferentes em alguns testemunhos.','https://www.csntm.org/']
];
const library=[
['Patrística','Confissões','Agostinho de Hipona','Autobiografia espiritual e reflexão sobre memória, tempo e graça.','https://www.gutenberg.org/ebooks/search/?query=Augustine+Confessions'],
['Patrística','A Cidade de Deus','Agostinho de Hipona','Reflexão sobre história, sociedade e as duas cidades.','https://www.gutenberg.org/ebooks/search/?query=Augustine+City+of+God'],
['Patrística','Sobre a Encarnação','Atanásio','Defesa da encarnação do Verbo e seu significado salvífico.','https://www.ccel.org/'],
['Patrística','Contra as Heresias','Irineu de Lyon','Unidade da fé cristã e crítica a correntes gnósticas antigas.','https://www.ccel.org/'],
['Escolástica','Suma Teológica','Tomás de Aquino','Tratado sistemático sobre Deus, moral e sacramentos.','https://www.gutenberg.org/ebooks/search/?query=Thomas+Aquinas+Summa'],
['Reforma','Da liberdade cristã','Martinho Lutero','Reflexão sobre fé, liberdade e serviço ao próximo.','https://www.gutenberg.org/ebooks/search/?query=Martin+Luther+Christian+Liberty'],
['Reforma','Institutas da Religião Cristã','João Calvino','Exposição sistemática de doutrinas da tradição reformada.','https://www.ccel.org/'],
['Devocional','Imitação de Cristo','Tomás de Kempis (atribuição tradicional)','Meditações sobre humildade e discipulado.','https://www.gutenberg.org/ebooks/search/?query=Imitation+of+Christ'],
['Devocional','O Peregrino','John Bunyan','Alegoria da jornada cristã.','https://www.gutenberg.org/ebooks/search/?query=John+Bunyan+Pilgrim'],
['Devocional','Prática da presença de Deus','Irmão Lourenço','Reflexões sobre oração e vida cotidiana.','https://www.gutenberg.org/ebooks/search/?query=Practice+Presence+God'],
['Modernidade','Sermões','John Wesley','Textos sobre graça, fé e santificação.','https://www.ccel.org/'],
['Modernidade','A necessidade da oração','E. M. Bounds','Reflexões devocionais sobre a oração.','https://www.gutenberg.org/ebooks/search/?query=E+M+Bounds+Prayer']
];
const answers=[
['Graça e salvação','graça graca salvação salvacao obras justificação justificação','Efésios 2:8–10; Romanos 3:21–28; Tiago 2:14–26','Efésios apresenta a salvação como dom de Deus, não conquista humana, e situa as boas obras como fruto da nova vida. Paulo e Tiago tratam de problemas distintos; tradições cristãs divergem sobre a relação entre fé, obras e justificação.'],
['Oração','oração oracao orar oração rezar pedir','Mateus 6:5–13; Lucas 18:1–8; 1 João 5:14','Jesus ensina oração sincera e confiança no Pai. A perseverança não é uma fórmula para obter qualquer resultado.'],
['Espírito Santo','espírito espirito santo consolador pentecostes','João 14:16–17; Atos 2:1–21; Gálatas 5:22–23','O Novo Testamento associa o Espírito à presença divina, testemunho, capacitação e transformação. Há divergências confessionais sobre os dons.'],
['Trindade','trindade deus pai filho divindade','Mateus 28:19; João 1:1–18; 2 Coríntios 13:13','A doutrina trinitária clássica afirma um Deus em três pessoas. Sua formulação histórica desenvolveu-se em diálogo com esses e outros textos.'],
['Perdão','perdão perdao perdoar pecado arrependimento','1 João 1:9; Lucas 15:11–32; Efésios 4:32','O perdão divino é associado à confissão e à graça. O perdão ao próximo não elimina a necessidade de justiça, proteção ou limites.'],
['Ressurreição','ressurreição ressurreicao morte eternidade','1 Coríntios 15; João 11:25–26','Paulo apresenta a ressurreição de Cristo como central à esperança cristã e à futura ressurreição dos mortos.'],
['Volta de Cristo','apocalipse arrebatamento tribulação tribulacao milênio milenio escatologia volta','Mateus 24; 1 Tessalonicenses 4:13–18; Apocalipse 20','Os textos expressam esperança na volta de Cristo. A relação cronológica entre tribulação, arrebatamento e milênio é interpretada de modos diferentes.'],
['Sofrimento','sofrimento dor sofrimento mal aflição aflicao','Jó 1–2; João 9:1–3; Romanos 8:18–39','As Escrituras não atribuem todo sofrimento a um pecado pessoal. Jó e João 9 desafiam essa explicação simplista.'],
['Amor ao próximo','amor próximo proximo caridade inimigos','Mateus 22:37–40; Lucas 10:25–37; Mateus 5:44','Jesus apresenta o amor a Deus e ao próximo como centrais, incluindo a prática concreta da misericórdia.'],
['Identidade de Jesus','jesus cristo messias logos verbo','João 1:1–18; Filipenses 2:5–11; Colossenses 1:15–20','Esses textos são centrais à compreensão cristã da identidade e missão de Jesus. A cristologia clássica afirma sua humanidade e divindade.']
];
const norm=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function Catalog({id,title,intro,rows,render,filters=[]}:{id:string,title:string,intro:string,rows:string[][],render:(r:string[])=>React.ReactNode,filters?:string[]}){const[q,Q]=useState(''),[f,F]=useState('Todos'),[p,P]=useState(0);const results=rows.filter(r=>(f==='Todos'||r[0]===f)&&norm(r.join(' ')).includes(norm(q)));const total=Math.max(1,Math.ceil(results.length/6));return <section id={id}><small>ACERVO BÍBLICO</small><h2>{title}</h2><p>{intro}</p><label className="search"><input aria-label={'Pesquisar '+title} placeholder="Pesquisar assunto ou referência" value={q} onChange={e=>{Q(e.target.value);P(0)}}/></label>{filters.length>0&&<div className="views">{['Todos',...filters].map(v=><button key={v} aria-pressed={f===v} onClick={()=>{F(v);P(0)}}>{v}</button>)}</div>}<p aria-live="polite">{results.length} resultados</p><div className="cards">{results.slice(p*6,p*6+6).map((r,i)=><article key={r[0]+r[1]+i}>{render(r)}</article>)}</div>{!results.length&&<p>Nenhum resultado encontrado.</p>}<div className="views"><button disabled={p===0} onClick={()=>P(p-1)}>Anterior</button><span>Página {p+1} de {total}</span><button disabled={p+1>=total} onClick={()=>P(p+1)}>Próxima</button></div></section>}
export function CrossRefs(){return <Catalog id="referencias" title="Referências cruzadas" intro="Seleção de conexões textuais e temáticas entre passagens. Nem todo paralelo constitui uma profecia ou citação direta." rows={links} render={r=><><h3>{r[0]}</h3><p><strong>{r[1]}</strong></p><p>↔ {r[2]}</p><p>{r[3]}</p><a href="#biblia">Consultar leitor bíblico</a></>}/>}
export function Manuscripts(){return <Catalog id="manuscritos" title="Manuscritos antigos" intro="Testemunhos da transmissão bíblica, com datas aproximadas e questões de crítica textual. Os links levam a instituições e acervos externos." rows={manuscripts} filters={['Antigo Testamento','Novo Testamento','Códices gregos','Variantes']} render={r=><><small>{r[0]} • {r[2]}</small><h3>{r[1]}</h3><p>{r[3]}</p><a href={r[4]} target="_blank" rel="noopener noreferrer">Consultar instituição ou acervo</a></>}/>}
export function Library(){return <Catalog id="biblioteca" title="Biblioteca cristã" intro="Catálogo de obras clássicas cujos textos originais são antigos e, em geral, de domínio público. Traduções e edições modernas podem ter direitos próprios. Links externos para localizar edições; alguns materiais estão em inglês." rows={library} filters={['Patrística','Escolástica','Reforma','Devocional','Modernidade']} render={r=><><small>{r[0]}</small><h3>{r[1]}</h3><p><strong>{r[2]}</strong></p><p>{r[3]}</p><a href={r[4]} target="_blank" rel="noopener noreferrer">Localizar obra no acervo</a></>}/>}
export function BibleQuestions(){const[q,Q]=useState(''),[asked,A]=useState('');const stop=new Set(['que','qual','como','para','sobre','uma','com','dos','das','diz','biblia','significa','porque','por']);const tokens=norm(asked).split(/[^a-z0-9]+/).filter(w=>w.length>2&&!stop.has(w));const matches=answers.map(r=>({r,score:tokens.reduce((s,w)=>s+(norm(r[1]+' '+r[0]).split(/\s+/).includes(w)?3:0)+(norm(r[3]).includes(w)?1:0),0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3);return <section id="perguntas"><small>CONSULTA BÍBLICA LOCAL</small><h2>Perguntas e respostas bíblicas</h2><p>Pesquise respostas editoriais fundamentadas em referências bíblicas. Esta versão funciona sem chave de API e não é IA generativa: ela seleciona respostas do acervo, sem inventar novas.</p><form onSubmit={e=>{e.preventDefault();A(q.trim())}}><label className="search"><input aria-label="Sua pergunta bíblica" placeholder="Ex.: O que é a graça?" value={q} onChange={e=>Q(e.target.value)}/></label><button disabled={!q.trim()} type="submit">Pesquisar resposta</button></form><div className="views">{['O que é graça?','Como orar?','O que é a Trindade?','Jesus voltará?'].map(x=><button key={x} onClick={()=>{Q(x);A(x)}}>{x}</button>)}</div>{asked&&<div aria-live="polite"><h3>Consulta: {asked}</h3>{matches.length?matches.map(({r})=><article key={r[0]}><h3>{r[0]}</h3><p>{r[3]}</p><p><strong>Referências: {r[2]}</strong></p><a href="#biblia">Examinar as Escrituras</a></article>):<p>Não há resposta correspondente no acervo inicial. Tente outro termo ou use o assistente de estudos.</p>}</div>}<p><a href="#assistente">Consultar também o assistente de estudos existente</a></p></section>}
