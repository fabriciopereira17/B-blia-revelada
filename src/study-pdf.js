// Gerador local de PDF A4, sem dependências ou serviços externos.
export function makeStudyPdf(title, blocks, sectionLabel='ESTUDOS ENTRE OS TESTAMENTOS') {
  const W=595,H=842,margin=48,limit=W-2*margin;
  const cp={0x2013:150,0x2014:151,0x2018:145,0x2019:146,0x201c:147,0x201d:148,0x2022:149,0x2026:133,0x20ac:128,0x0152:140,0x0153:156};
  function hex(s){return Array.from(s.normalize('NFC'),ch=>{const n=ch.codePointAt(0);return (cp[n]??(n>=32&&n<=255?n:63)).toString(16).padStart(2,'0')}).join('')}
  const widths={i:222,l:222,I:278,j:222,f:278,t:278,r:333,m:833,w:722,M:833,W:944,' ':278,'.':278,',':278,':':278,';':278,'!':278,'-':333};
  function width(s,size,bold){return Array.from(s.normalize('NFD').replace(/[\u0300-\u036f]/g,'')).reduce((sum,ch)=>sum+(widths[ch]??(/[A-Z]/.test(ch)?700:560)),0)*size/1000*(bold?1.12:1)}
  function wrap(s,size,bold){let lines=[],line='';for(const word of s.replace(/\s+/g,' ').trim().split(' ')){if(!word)continue;const next=line?line+' '+word:word;if(width(next,size,bold)>limit&&line){lines.push(line);line=word}else line=next;if(width(line,size,bold)>limit){let piece='';for(const ch of line){if(width(piece+ch,size,bold)>limit){lines.push(piece);piece=ch}else piece+=ch}line=piece}}if(line)lines.push(line);return lines}
  const pages=[];let cmds=[],y=0;
  function draw(s,size,bold,color,x=margin,at=y){cmds.push(`BT /${bold?'F2':'F1'} ${size} Tf ${color} rg 1 0 0 1 ${x} ${at} Tm <${hex(s)}> Tj ET`)}
  function newPage(){if(cmds.length)pages.push(cmds);cmds=[];draw('BÍBLIA REVELADA  |  '+sectionLabel,10,true,'0.50 0.35 0.12',margin,H-36);cmds.push(`0.78 0.66 0.42 RG 0.8 w ${margin} ${H-46} m ${W-margin} ${H-46} l S`);y=H-73}
  function ensure(n){if(y-n<55)newPage()}
  function paragraph(s,size=11,bold=false,color='0.12 0.16 0.22',leading=16){for(const line of wrap(s,size,bold)){ensure(leading);draw(line,size,bold,color);y-=leading}y-=8}
  newPage();paragraph(title,23,true,'0.12 0.16 0.22',29);
  for(const b of blocks){if(!b.text)continue;if(b.heading){ensure(65);y-=6;paragraph(b.heading,14,true,'0.50 0.35 0.12',19)}paragraph(b.text)}
  pages.push(cmds);
  const objects=['<< /Type /Catalog /Pages 2 0 R >>','', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];
  const kids=[];
  pages.forEach((p,i)=>{const id=objects.length+1;kids.push(id+' 0 R');const footer=`BT /F1 9 Tf 0.35 0.38 0.42 rg 1 0 0 1 ${margin} 28 Tm <${hex('Bíblia Revelada  |  Página '+(i+1)+' de '+pages.length)}> Tj ET`;const stream=p.concat(footer).join('\n')+'\n';objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${id+1} 0 R >>`,`<< /Length ${stream.length} >>\nstream\n${stream}endstream`)});
  objects[1]=`<< /Type /Pages /Count ${kids.length} /Kids [${kids.join(' ')}] >>`;
  let out='%PDF-1.4\n',offsets=[0];objects.forEach((o,i)=>{offsets.push(out.length);out+=`${i+1} 0 obj\n${o}\nendobj\n`});const xref=out.length;out+=`xref\n0 ${offsets.length}\n0000000000 65535 f \n`+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return out;
}
