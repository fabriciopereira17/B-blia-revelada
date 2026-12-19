import React,{useEffect,useMemo,useRef,useState} from 'react';
import {Search,BookOpen,UserRound,MapPin,ScrollText,Church,Landmark,Languages,CalendarDays,Star,History,Volume2,Square,FileDown,Printer} from 'lucide-react';
import {ReferenceLinks} from './reference-links';
import {makeStudyPdf} from './study-pdf.js';
import entries from './encyclopedia-data.json';
import './encyclopedia.css';
import heroImage from './encyclopedia-hero.webp';

type Entry=typeof entries[number];
const normalize=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const categories=[
  {name:'Personagens bíblicos',Icon:UserRound,tag:'Vidas e vocações',href:'#genealogia',more:'Genealogias bíblicas'},
  {name:'Lugares bíblicos',Icon:MapPin,tag:'Cidades, rios e reinos',href:'#atlas',more:'Atlas bíblico'},
  {name:'Teologia e doutrinas',Icon:BookOpen,tag:'Fundamentos da fé',href:'#doutrinas',more:'Comparador de doutrinas'},
  {name:'Profecias e escatologia',Icon:ScrollText,tag:'Visões e esperança',href:'#escatologia',more:'Estudos escatológicos'},
  {name:'História da Igreja',Icon:Church,tag:'Concílios e teólogos',href:'#teologos',more:'Biblioteca dos teólogos'},
  {name:'Arqueologia e manuscritos',Icon:Landmark,tag:'Vestígios e fontes',href:'#arqueologia',more:'Acervo arqueológico'},
  {name:'Hebraico e grego',Icon:Languages,tag:'Palavras das Escrituras',href:'#linguas-biblicas',more:'Laboratório de línguas bíblicas'},
  {name:'Costumes e cultura',Icon:CalendarDays,tag:'Festas e vida cotidiana',href:'#contexto-judaico',more:'Contexto judaico'}
];
const sorted=[...entries].sort((a,b)=>a.title.localeCompare(b.title,'pt-BR'));
const index=new Map(sorted.map(e=>[e.id,e]));
const letters=['Todos',...Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ')];
const getEntry=()=>new URLSearchParams(location.hash.split('?')[1]||'').get('artigo')||'';
function readIds(key:string):string[]{try{const value=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(value)?value.filter(x=>typeof x==='string'&&index.has(x)):[]}catch{return []}}
const storeIds=(key:string,ids:string[])=>{try{localStorage.setItem(key,JSON.stringify(ids))}catch{}};
const articleHref=(id:string)=>'#enciclopedia?artigo='+encodeURIComponent(id);
const sections=(e:Entry)=>[{heading:'Contexto e significado',text:e.context},{heading:'Análise e conexões',text:e.study},...(e.deep?[{heading:'Aprofundamento bíblico',text:e.deep},{heading:'Teologia e interpretação',text:e.interpretation!},{heading:'Questão para reflexão',text:e.question!}]:[])];
const advancedCount=entries.filter(x=>x.deep).length;
const countByCategory=(name:string)=>entries.filter(e=>e.category===name).length;

export default function Encyclopedia(){
  const [query,setQuery]=useState(''),[cat,setCat]=useState('Todos'),[letter,setLetter]=useState('Todos'),[mode,setMode]=useState<'all'|'deep'|'saved'|'history'>('all'),[page,setPage]=useState(0);
  const [selected,setSelected]=useState(getEntry),[saved,setSaved]=useState(()=>readIds('br-encyclopedia-saved-v1')),[historyIds,setHistoryIds]=useState(()=>readIds('br-encyclopedia-history-v1'));
  const [audio,setAudio]=useState(''),[pdf,setPdf]=useState<{url:string,name:string}|null>(null),[error,setError]=useState('');
  const articleRef=useRef<HTMLElement>(null),pdfRef=useRef<string|null>(null),audioToken=useRef(0),ownsAudio=useRef(false);
  const entry=index.get(selected);
  const supported=typeof window!=='undefined'&&'speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
  const stopAudio=()=>{audioToken.current++;if(supported&&ownsAudio.current)window.speechSynthesis.cancel();ownsAudio.current=false;setAudio('')};
  useEffect(()=>{const change=()=>setSelected(getEntry());window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[]);
  useEffect(()=>{storeIds('br-encyclopedia-saved-v1',saved)},[saved]);
  useEffect(()=>{storeIds('br-encyclopedia-history-v1',historyIds)},[historyIds]);
  useEffect(()=>{if(!entry)return;setHistoryIds(old=>[entry.id,...old.filter(id=>id!==entry.id)].slice(0,40));},[entry]);
  useEffect(()=>{setPage(0)},[cat,letter,mode,query]);
  useEffect(()=>{stopAudio();setPdf(null);setError('');if(pdfRef.current){URL.revokeObjectURL(pdfRef.current);pdfRef.current=null}if(entry){const frame=requestAnimationFrame(()=>{articleRef.current?.focus({preventScroll:true});articleRef.current?.scrollIntoView({block:'start'})});return()=>cancelAnimationFrame(frame)}},[selected]);
  useEffect(()=>()=>{audioToken.current++;if(supported&&ownsAudio.current)window.speechSynthesis.cancel();if(pdfRef.current)URL.revokeObjectURL(pdfRef.current)},[]);
  const filtered=useMemo(()=>{
    const base=mode==='history'?historyIds.map(id=>index.get(id)!).filter(Boolean):mode==='saved'?sorted.filter(e=>saved.includes(e.id)):mode==='deep'?sorted.filter(e=>e.deep):sorted;
    const terms=normalize(query).trim().split(/\s+/).filter(Boolean);
    return base.filter(e=>(cat==='Todos'||e.category===cat)&&(letter==='Todos'||normalize(e.title).toUpperCase().startsWith(letter))&&terms.every(t=>normalize([e.title,e.category,e.refs,e.context,e.study,e.deep||'',e.interpretation||'',e.question||''].join(' ')).includes(t)));
  },[cat,letter,query,mode,saved,historyIds]);
  const last=Math.max(0,Math.ceil(filtered.length/6)-1),pageIndex=Math.min(page,last);
  const listRef=useRef<HTMLDivElement>(null);
  function reset(){setQuery('');setCat('Todos');setLetter('Todos');setPage(0)}
  function changeMode(m:'all'|'deep'|'saved'|'history'){setMode(m);reset()}
  function toggle(id:string){setSaved(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])}
  function speak(e:Entry){
    if(!supported)return;stopAudio();const synth=window.speechSynthesis,token=audioToken.current;const voice=synth.getVoices().find(v=>v.lang.toLowerCase()==='pt-br')||synth.getVoices().find(v=>v.lang.toLowerCase().startsWith('pt'));const chunks=[e.title.split(' — ')[0],...sections(e).map(s=>s.heading+'. '+s.text)];
    ownsAudio.current=true;const next=(i:number)=>{if(token!==audioToken.current)return;if(i>=chunks.length){ownsAudio.current=false;setAudio('Narração concluída.');return}const u=new SpeechSynthesisUtterance(chunks[i]);u.lang='pt-BR';u.rate=.9;if(voice)u.voice=voice;u.onend=()=>next(i+1);u.onerror=()=>{if(token===audioToken.current){ownsAudio.current=false;setAudio('Não foi possível narrar. Confira a voz disponível no dispositivo.')}};setAudio('Narrando… '+(i+1)+' de '+chunks.length);synth.speak(u)};next(0);
  }
  function download(e:Entry){
    try {setError('');const blocks=[{heading:'Categoria',text:e.category},...sections(e),{heading:'Referências para estudo',text:e.refs},...(e.source?[{heading:'Fonte complementar',text:e.source}]:[]),{heading:'Nota editorial',text:'Estudo editorial original. Leia as passagens no contexto dos capítulos e compare interpretações. Os termos em caracteres gregos e hebraicos permanecem disponíveis na versão web.'}];
      const url=URL.createObjectURL(new Blob([makeStudyPdf(e.title.split(' — ')[0],blocks,'ENCICLOPÉDIA BÍBLICA')],{type:'application/pdf'}));if(pdfRef.current)URL.revokeObjectURL(pdfRef.current);pdfRef.current=url;const name='biblia-revelada-'+e.id+'.pdf';setPdf({url,name});const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
    }catch{setError('Não foi possível gerar o PDF. Use a opção Imprimir ou tente novamente.')}
  }
  const related=entry?sorted.filter(e=>e.category===entry.category&&e.id!==entry.id).sort((a,b)=>{
    const score=(x:Entry)=>entry.refs.split(';').reduce((n,r)=>n+(x.refs.includes(r.trim().replace(/\d.*$/,'').trim())?1:0),0);return score(b)-score(a)||a.title.localeCompare(b.title,'pt-BR')
  }).slice(0,4):[];
  const category=entry?categories.find(c=>c.name===entry.category):undefined;
  return <section id="enciclopedia" className="encyclopedia">
    {entry?<><nav className="enc-breadcrumb enc-no-print" aria-label="Caminho do artigo"><a href="#enciclopedia">Enciclopédia</a><span aria-hidden="true">/</span><a href="#enciclopedia" onClick={()=>{reset();setMode('all');setCat(entry.category)}}>{entry.category}</a></nav>
      <article ref={articleRef} tabIndex={-1} className="enc-article">
        <small>{entry.category}{entry.deep?' · Estudo aprofundado':''}</small><h1>{entry.title}</h1>
        <div className="enc-actions enc-no-print">
          <button aria-pressed={saved.includes(entry.id)} onClick={()=>toggle(entry.id)}><Star fill={saved.includes(entry.id)?'currentColor':'none'}/>{saved.includes(entry.id)?'Salvo':'Favoritar'}</button>
          {supported&&<><button onClick={()=>speak(entry)}><Volume2/> Ouvir</button><button disabled={!ownsAudio.current} onClick={stopAudio}><Square/> Parar</button></>}
          <button onClick={()=>download(entry)}><FileDown/> PDF</button><button onClick={()=>window.print()}><Printer/> Imprimir</button>
        </div>
        {audio&&<p className="enc-no-print" role="status">{audio}</p>}
        {pdf&&<aside className="enc-no-print" role="status">PDF gerado. No iPhone, abra o arquivo e use Compartilhar para salvar. <a href={pdf.url} target="_blank" rel="noopener noreferrer">Abrir PDF</a> · <a href={pdf.url} download={pdf.name}>Baixar</a></aside>}
        {error&&<p role="alert" className="enc-no-print">{error}</p>}
        {entry.deep&&<nav className="enc-toc enc-no-print" aria-label="Seções do artigo"><strong>Neste estudo</strong>{sections(entry).map((s,i)=><button key={s.heading} onClick={()=>document.getElementById('enc-part-'+i)?.scrollIntoView({block:'start'})}>{s.heading}</button>)}<button onClick={()=>document.getElementById('enc-references')?.scrollIntoView({block:'start'})}>Referências bíblicas</button></nav>}{sections(entry).map((s,i)=><div id={'enc-part-'+i} key={s.heading} className={'enc-prose '+(s.heading==='Questão para reflexão'?'enc-reflection':'')}><h2>{s.heading}</h2><p>{s.text}</p></div>)}
        <div id="enc-references" className="enc-refs"><h2>Referências para estudo</h2><p><ReferenceLinks value={entry.refs}/></p><p className="enc-no-print">Cada referência abre a passagem no leitor da Bíblia Revelada.</p></div>
        {'source' in entry&&entry.source&&<div className="enc-prose"><h2>Fonte complementar</h2><p><a href={entry.source} target="_blank" rel="noopener noreferrer">Consultar fonte complementar</a></p></div>}
        <p className="enc-note">Estudo editorial. Interprete as passagens em seu contexto e considere as diferenças entre tradições cristãs.</p>
      </article>
      <div className="enc-related enc-no-print"><h2>Continue estudando</h2><div className="enc-related-grid">{related.map(x=><a key={x.id} href={articleHref(x.id)}>{x.title}</a>)}</div>{category&&<p><a href={category.href}>{category.more}</a></p>}<a className="enc-return" href="#enciclopedia">Voltar ao índice</a></div>
    </>:<>
      <div className="enc-hero enc-hero-illustrated"><img className="enc-hero-photo" src={heroImage} alt=""/><div className="enc-hero-copy"><small>Bíblia Revelada</small><h2>Enciclopédia Bíblica</h2><p>Encontre personagens, lugares, doutrinas e conexões entre as Escrituras.</p><span className="enc-total">{entries.length} artigos · {categories.length} áreas de estudo · {advancedCount} aprofundados</span></div></div>
      {selected&&!entry&&<p role="status">Artigo não encontrado. Explore o índice abaixo.</p>}
      <label className="search enc-search"><Search/><input type="search" aria-label="Pesquisar na enciclopédia" placeholder="Buscar tema, nome ou passagem" value={query} onChange={e=>{setQuery(e.target.value);setPage(0)}}/></label>
      <div className="enc-tabs" aria-label="Coleção"><button aria-pressed={mode==='all'} onClick={()=>changeMode('all')}><BookOpen/> Acervo</button><button aria-pressed={mode==='deep'} onClick={()=>changeMode('deep')}><ScrollText/> Aprofundados ({advancedCount})</button><button aria-pressed={mode==='saved'} onClick={()=>changeMode('saved')}><Star/> Favoritos ({saved.length})</button><button aria-pressed={mode==='history'} onClick={()=>changeMode('history')}><History/> Histórico</button></div>
      {(mode==='all'||mode==='deep')&&<div className="enc-categories"><button aria-pressed={cat==='Todos'} onClick={()=>{setCat('Todos');setLetter('Todos')}}><BookOpen/><span><strong>Todas as categorias</strong><small>{mode==='deep'?advancedCount:entries.length} artigos</small></span></button>{categories.map(({name,Icon,tag})=><button key={name} aria-pressed={cat===name} onClick={()=>{setCat(name);setLetter('Todos');setPage(0)}}><Icon/><span><strong>{name}</strong><small>{tag} · {mode==='deep'?entries.filter(e=>e.deep&&e.category===name).length:countByCategory(name)}</small></span></button>)}</div>}
      <div className="enc-list-head" ref={listRef}><h3>{mode==='saved'?'Seus favoritos':mode==='history'?'Lidos recentemente':cat==='Todos'?(mode==='deep'?'Estudos aprofundados':'Índice de artigos'):cat}</h3><span role="status">{filtered.length} {filtered.length===1?'artigo':'artigos'}</span></div>
      <div className="enc-alphabet" aria-label="Filtrar pela primeira letra">{letters.map(l=><button key={l} aria-pressed={letter===l} onClick={()=>{setLetter(l);setPage(0)}}>{l==='Todos'?'A–Z':l}</button>)}</div>
      {filtered.length?<div className="enc-results">{filtered.slice(pageIndex*6,pageIndex*6+6).map(e=><article key={e.id}><small>{e.category}{e.deep?' · Aprofundado':''}</small><h3><a href={articleHref(e.id)}>{e.title}</a></h3><p>{e.context}</p><div className="enc-card-actions"><a href={articleHref(e.id)}>Ler artigo</a><button aria-label={(saved.includes(e.id)?'Remover dos favoritos: ':'Favoritar: ')+e.title} aria-pressed={saved.includes(e.id)} onClick={()=>toggle(e.id)}><Star fill={saved.includes(e.id)?'currentColor':'none'}/></button></div></article>)}</div>:<div className="enc-empty"><p>{mode==='saved'&&!saved.length?'Nenhum artigo salvo. Toque na estrela para favoritar um artigo.':mode==='history'&&!historyIds.length?'Os artigos que você abrir aparecerão aqui.':'Nenhum resultado para estes filtros.'}</p><button onClick={()=>{reset();setMode('all')}}>Ver todo o acervo</button></div>}
      {last>0&&<div className="enc-pages"><button disabled={pageIndex===0} onClick={()=>{setPage(pageIndex-1);listRef.current?.scrollIntoView({block:'start'})}}>Anterior</button><span>Página {pageIndex+1} de {last+1}</span><button disabled={pageIndex===last} onClick={()=>{setPage(pageIndex+1);listRef.current?.scrollIntoView({block:'start'})}}>Próxima</button></div>}
      <p className="enc-note">Favoritos e histórico são salvos neste navegador. Os artigos recebem ampliação editorial contínua.</p>
    </>}
  </section>
}
