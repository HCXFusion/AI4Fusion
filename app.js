'use strict';
const $=s=>document.querySelector(s);
const icons={
 books:'M4 4h3v16H4zM10 4h3v16h-3zM16 5l3-.7 3 15-3 .7z',
 bookmark:'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4z',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.5',
 share:'M5 11l11-6M5 13l11 6M7 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M21 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M21 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 search:'M17 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15.5l6 6',
 down:'M6 9l6 6 6-6',close:'M6 6l12 12M6 18L18 6',
 calendar:'M3 6q0-1 1-1h16q1 0 1 1v14H3zM3 10h18M8 3v4M16 3v4',
 sort:'M4 6h16M4 12h11M4 18h6',
 filter:'M3 7h4m4 0h10M7 5h4v4H7zM3 17h10m4 0h4M13 15h4v4h-4z',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 donut:'M22 12c0 4-4 7-10 7s-10-3-10-7 4-7 10-7 10 3 10 7zM6 12c0 1.8 3 3 6 3s6-1.2 6-3-3-3-6-3-6 1.2-6 3zM12 5v4m0 6v4',
 star:'M12 2l2.7 6.5 6.9.7-5.2 4.7 1.4 7L12 17.2 6.2 21l1.4-7L2.4 9.2l6.9-.7z',
 laser:'M12 1v6m0 10v6M1 12h6m10 0h6M5 5l4 4m6 6 4 4M5 19l4-4m6-6 4-4M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 layers:'M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
 other:'M3 5l7 6m4 2 7 6M2 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0M17 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0M14 10l5-5M17 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 paper:'M6 3h8l5 5v13H5V3h1M14 3v6h5M8.5 13h7m-7 4h5',
 arxiv:'M4 3l16 18M6 21l6-8M18 3l-4 6M8 3l4 5',
 link:'M10 14l4-4M8 10l-4 4a4.3 4.3 0 0 0 6 6l4-4M10 8l4-4a4.3 4.3 0 0 1 6 6l-4 4',
 copy:'M8 8h12v13H8zM4 16V3h12',
 quote:'M3 6h7v8l-4 5H3l3-6H3zM14 6h7v8l-4 5h-3l3-6h-3z',
 tick:'M4 12l5 5L20 6'
};
const icon=(n,fill=false)=>'<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="'+(fill?'currentColor':'none')+'"><path d="'+icons[n]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const domains=['全部领域','托卡马克','仿星器','激光与惯性约束','跨领域应用','其他聚变路线'];
const domainIcon=['grid','donut','star','laser','layers','other'];
const topics=['诊断与反演','预测与预警','运行与控制','物理建模与仿真','设计与优化','材料与工程','数据与基准','综述与方法'];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const fold=s=>s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[‐‑‒–—−]/g,'-').replace(/[’‘]/g,"'");
const elmPhrase=/\bedge[\s-]+locali[sz]ed[\s-]+modes?\b|边[缘界]局[域部]模(?:式)?/g;
function arxivId(s){
 const match=s.match(/^(?:arxiv:|10\.48550\/arxiv\.|(?:https?:\/\/)?(?:www\.|export\.)?arxiv\.org\/(?:abs|pdf|html)\/)?(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?$/);
 return match?.[1];
}
function searchIndex(p){
 // Keep word and field boundaries. Index both parts and the intact device code (W7-X, W7X).
 const text=fold([p.title,...p.authors,...(p.authorsZh||[]),p.topic,p.task,p.venue,p.category,p.summary,p.doi,p.arxiv,
  p.device,p.method,p.publication,p.year,p.firstYear,p.id].join('\n'));
 const tokens=new Set(text.match(/[a-z0-9]+/g));
 for(const code of text.match(/[a-z0-9]+(?:-[a-z0-9]+)+/g)||[])tokens.add(code.replaceAll('-',''));
 if(tokens.has('elms')||text.match(elmPhrase))tokens.add('elm');
 return {text,tokens,doi:fold(p.doi),arxiv:arxivId(fold(p.arxiv))};
}
function searchTerm(word){
 const id=word.replace(/^doi:/,'').replace(/^(?:https?:\/\/)?(?:dx\.)?doi\.org\//,'')
  .split(/[?#]/,1)[0].replace(/[/.,;。]+$/,'');
 const arxiv=arxivId(id);
 if(arxiv)return index=>index.arxiv===arxiv;
 if(/^10\.\d{4,9}\//.test(id))return index=>index.doi===id;
 // Short terms such as MAST and ELM cannot match fragments of surnames or words.
 if(/^[a-z0-9]{1,4}$/.test(word))return index=>index.tokens.has(word==='elms'?'elm':word);
 return index=>index.text.includes(word)||index.tokens.has(word);
}
function searchTerms(q){
 return fold(q).replace(/\b(doi|arxiv)\s*:\s*/g,'$1:').replace(elmPhrase,' elm ')
  .split(/\s+/).filter(Boolean).map(searchTerm);
}
const pageSize=12;
let records=[], state, years=[], byId=new Map(), saved=new Set(), timer;
const storageKey='fusion-atlas:saved-v1';
function getSaved(){
 try{const arr=JSON.parse(localStorage.getItem(storageKey)||'[]');saved=new Set(arr.filter(id=>byId.has(id)))}catch{}
}
function toast(s){const el=$('#toast');el.textContent=s;el.hidden=false;clearTimeout(timer);timer=setTimeout(()=>el.hidden=true,2300)}
function fromUrl(){
 const p=new URLSearchParams(location.search);
 state={q:p.get('q')||'',d:domains.indexOf(p.get('field'))>0?p.get('field'):'',topics:new Set(p.getAll('topic').filter(t=>topics.includes(t))),year:years.includes(+p.get('year'))?p.get('year'):'',order:['az','old'].includes(p.get('sort'))?p.get('sort'):'new',page:Math.max(1,parseInt(p.get('page'),10)||1),fav:p.has('saved')};
 if($('#detail').open)$('#detail').close();
 render();
 if(byId.has(p.get('paper')))showPaper(p.get('paper'));
}
function pageUrl(single){
 const u=new URL(location.href);
 u.hash='';u.search='';
 const p=u.searchParams;
 if(single){p.set('paper',single);return u.href}
 if(state.q.trim())p.set('q',state.q.trim());
 if(state.d)p.set('field',state.d);
 state.topics.forEach(t=>p.append('topic',t));
 if(state.year)p.set('year',state.year);
 if(state.order!=='new')p.set('sort',state.order);
 if(state.fav)p.set('saved','1');
 if(state.page>1)p.set('page',state.page);
 return u.href;
}
function update(resetPage=true,replace=false){
 if(resetPage)state.page=1;
 render();
 history[replace?'replaceState':'pushState'](null,'',pageUrl());
}
function reset(fav=state.fav){
 state={q:'',d:'',topics:new Set(),year:'',order:'new',page:1,fav};
 update();
}
function jump(){ $('#results').scrollIntoView({block:'start'});$('#results').focus({preventScroll:true}) }
function save(id){
 const add=!saved.has(id);
 if(add)saved.add(id);else saved.delete(id);
 try{ localStorage.setItem(storageKey,JSON.stringify([...saved])) }
 catch{toast('浏览器存储不可用，收藏仅在当前页面有效');render();return}
 const focused=document.activeElement?.dataset.save;
 render();if(focused)document.querySelector('[data-save="'+focused+'"]')?.focus({preventScroll:true});
 toast(add?'已加入我的收藏':'已取消收藏');
}
function displayYears(p){return p.year===p.firstYear?String(p.year):p.firstYear+' 在线 · '+p.year+' 卷期'}
function tags(p){
 return '<div class="tags"><span class="tag t'+domains.indexOf(p.category)+'">'+esc(p.category)+'</span><span class="tag">'+esc(p.topic)+'</span>'+(p.publication==='预印本'||p.publication==='会议日程'?'<span class="tag status">'+p.publication+'</span>':'')+'</div>'
}
function links(p){
 const label={'会议日程':'会议日程','会议论文':'会议原文','书章':'书章原文','行业期刊':'原文'}[p.publication]||'期刊原文';
 return (p.source?'<a href="'+esc(p.source)+'" rel="noopener noreferrer" target="_blank">'+icon('paper')+label+'</a>':'')+
 (p.arxiv?'<a class="arxiv" href="'+esc(p.arxiv)+'" rel="noopener noreferrer" target="_blank">'+icon('arxiv')+'arXiv</a>':'')
}
function card(p){
 const authors=p.authors.length>3?p.authors.slice(0,2).join(', ')+' et al.':p.authors.join(', ');
 const fav=saved.has(p.id);
 return '<article data-id="'+p.id+'"><div class="row">'+tags(p)+'<button class="save" data-save="'+p.id+'" aria-label="'+(fav?'取消收藏':'收藏')+' '+esc(p.title)+'" title="'+(fav?'取消收藏':'收藏')+'" aria-pressed="'+fav+'">'+icon('bookmark',fav)+'</button></div>'+
 '<h3 lang="en"><a data-open="'+p.id+'" href="?paper='+p.id+'">'+esc(p.title)+'</a></h3>'+
 '<p class="meta">'+esc(authors)+'<b>·</b><span>'+esc(p.venue)+'</span><b>·</b>'+displayYears(p)+'</p>'+
 '<p class="description">'+esc(p.summary)+'</p>'+
 '<div class="actions">'+links(p)+'<button data-cite="'+p.id+'">'+icon('quote')+'引用</button><button data-copy="'+p.id+'" aria-label="复制文献链接" title="复制文献链接">'+icon('link')+'<span>复制链接</span></button></div></article>';
}
function sorted(items){
 return items.sort((a,b)=>{
   if(state.order==='az')return a.title.localeCompare(b.title,'en');
   const diff=a.firstYear-b.firstYear||a.online_date.localeCompare(b.online_date);
   return (state.order==='old'?diff:-diff)||a.title.localeCompare(b.title,'en');
 });
}
function render(){
 const terms=searchTerms(state.q);
 const base=records.filter(p=>(!state.fav||saved.has(p.id))&&(!state.year||p.firstYear===+state.year)&&terms.every(matches=>matches(p.search)));
 const domainMatch=p=>!state.d||p.category===state.d;
 const topicMatch=p=>!state.topics.size||state.topics.has(p.topic);
 const fields=base.filter(topicMatch),within=base.filter(domainMatch),shown=sorted(fields.filter(domainMatch));
 const filtered=!!(terms.length||state.d||state.topics.size||state.year);
 if($('#q').value!==state.q)$('#q').value=state.q;
 $('#clearSearch').hidden=!state.q;
 $('kbd').hidden=!!state.q;
 $('#library').classList.toggle('active',!state.fav);$('#favorites').classList.toggle('active',state.fav);
 $('#favCount').textContent=saved.size;$('#favCount').hidden=!saved.size;
 $('#heading').textContent=state.fav?'我的收藏':filtered?'筛选结果':'全部文献';
 $('#count').textContent=shown.length+' 篇';
 $('#apply').textContent='查看 '+shown.length+' 篇文献';
 $('#year').value=state.year;$('#yearText').textContent=state.year||'全部年份';
 $('#order').value=state.order;$('#orderText').textContent=$('#order').selectedOptions[0].textContent;
 $('#reset').hidden=!filtered;
 $('#domains').innerHTML=domains.map((d,i)=>{
  const n=i?fields.filter(p=>p.category===d).length:fields.length;
  return '<button class="filterRow" data-d="'+i+'" aria-pressed="'+(i?state.d===d:!state.d)+'">'+icon(domainIcon[i])+d+'<span>'+n+'</span></button>'
 }).join('');
 $('#topics').innerHTML=topics.map((t,i)=>'<label class="filterRow"><input type="checkbox" data-t="'+i+'" '+(state.topics.has(t)?'checked':'')+'>'+t+'<span>'+within.filter(p=>p.topic===t).length+'</span></label>').join('');
 const chips=[state.d,...state.topics,state.year].filter(Boolean);
 $('#active').hidden=!chips.length;
 $('#active').innerHTML=chips.map(t=>'<button data-remove="'+esc(t)+'">'+esc(t)+icon('close')+'</button>').join('')+'<button class="linkbtn" data-reset>清空筛选</button>';
 const last=Math.max(1,Math.ceil(shown.length/pageSize));
 state.page=Math.min(state.page,last);
 const start=(state.page-1)*pageSize;
 const noFav=state.fav&&!saved.size;
 $('#list').innerHTML=shown.length?shown.slice(start,start+pageSize).map(card).join(''):'<div class="empty">'+icon(noFav?'bookmark':'search')+'<h3>'+(noFav?'还没有收藏文献':'没有符合条件的文献')+'</h3><p>'+(noFav?'点击文献右上角的书签，即可保存在当前浏览器中。':'试试其他关键词，或减少筛选条件。')+'</p><button class="primary" '+(noFav?'data-all':'data-reset')+'>'+(noFav?'浏览文献库':'清空筛选')+'</button></div>';
 $('#list').setAttribute('aria-busy','false');
 let pageNums=[];
 for(let k=1;k<=last;k++){
  if(k===1||k===last||Math.abs(k-state.page)<=1){
   pageNums.push('<button data-page="'+k+'" '+(k===state.page?'aria-current="page"':'')+'>'+k+'</button>');
  }else if(pageNums.at(-1)!=='<span>…</span>')pageNums.push('<span>…</span>');
 }
 $('#pagination').innerHTML=last<=1?'':'<button data-page="'+(state.page-1)+'" '+(state.page===1?'disabled':'')+'>上一页</button>'+pageNums.join('')+'<button data-page="'+(state.page+1)+'" '+(state.page===last?'disabled':'')+'>下一页</button>';
}
function showDialog(title,html){
 const d=$('#detail');
 $('#dialogTitle').textContent=title;$('#content').innerHTML=html;
 if(!d.open)d.showModal();
 d.scrollTop=0;
}
function authorList(p){
 const names=p.authors.map((name,i)=>p.authorsZh?.[i]?name+'（'+p.authorsZh[i]+'）':name);
 const all=p.authorsZh?'<div class="bilingual">'+names.map(name=>'<span>'+esc(name)+'</span>').join('')+'</div>':esc(names.join(', '));
 if(names.length<=10)return '<div class="more">'+all+'</div>';
 return '<details class="more authors"><summary><span class="preview">'+esc(names.slice(0,3).join(', '))+' 等</span>'+
  '<span class="expand">展开全部 '+names.length+' 位作者</span><span class="collapse">收起作者名单</span></summary>'+
  '<div class="roster" tabindex="0" role="region" aria-label="全部作者">'+all+'</div></details>';
}
function showPaper(id){
 const p=byId.get(id);
 const extra=[p.task,p.device,p.method].filter(Boolean);
 showDialog('文献详情',tags(p)+'<h3 lang="en">'+esc(p.title)+'</h3>'+
  '<p class="meta">'+esc(p.venue)+' · '+displayYears(p)+' · '+p.publication+'</p>'+
  '<div class="actions">'+links(p)+'<button data-cite="'+p.id+'">'+icon('quote')+'引用</button><button data-copy="'+p.id+'">'+icon('link')+'复制链接</button></div>'+
  authorList(p)+'<p>'+esc(p.summary)+'</p><p class="more">'+extra.map(esc).join('　·　')+'</p>'+
  (p.doi?'<p class="more">DOI　'+esc(p.doi)+'</p>':''));
}
function cite(id){
 const p=byId.get(id);
 const title=p.title.trim();
 const ref=(p.authors.slice(0,3).join(', ')+(p.authors.length>3?', et al':'')).replace(/[.]$/,'')+'. '+
  title+(/[.?!。！？]$/.test(title)?' ':'. ')+p.venue+', '+p.year+'. '+(p.source||p.arxiv);
 showDialog('引用文献','<p class="citation">'+esc(ref)+'</p><button class="primary" id="copyRef">'+icon('copy')+'复制引用</button>');
}
async function copy(value,info){
 try{await navigator.clipboard.writeText(value)}
 catch{
   const t=document.createElement('textarea');t.value=value;t.setAttribute('readonly','');t.style.cssText='position:fixed;top:0;opacity:0';
   ($('#detail').open?$('#detail'):document.body).appendChild(t);t.select();
   let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();
   if(!ok){showDialog('请手动复制','<textarea id="copyFallback" readonly>'+esc(value)+'</textarea>');$('#copyFallback').select();return}
 }
 if($('#detail').open){const t=$('#toast');$('#detail').append(t)}
 toast(info);
}
function closeDetail(){
 if(new URLSearchParams(location.search).has('paper'))history.replaceState(null,'',pageUrl());
 document.body.append($('#toast'));
}
function mountFilters(){
 const narrow=matchMedia('(max-width: 820px)').matches;
 if(!narrow&&$('#filterDialog').open)$('#filterDialog').close();
 if(narrow)$('#mobileAside').append($('#filters'));
 else $('.layout').prepend($('#filters'));
}
function bind(){
 $('#library').onclick=()=>reset(false);$('#favorites').onclick=()=>reset(true);
 $('#searchbox').onsubmit=e=>{e.preventDefault();$('#q').blur();jump()};
 $('#q').oninput=e=>{state.q=e.target.value;update(true,true)};
 $('#clearSearch').onclick=()=>{state.q='';update();$('#q').focus()};
 $('#order').onchange=e=>{state.order=e.target.value;update()};
 $('#year').onchange=e=>{state.year=e.target.value;update()};
 $('#reset').onclick=()=>reset();
 $('#share').onclick=()=>{
  const link=new URL(pageUrl());
  if(state.fav){link.searchParams.delete('saved');link.searchParams.delete('page')}
  copy(link.href,state.fav?'已复制检索链接，个人收藏仅本机可见':'已复制分享链接');
 };
 $('#about').onclick=()=>showDialog('关于 Fusion Atlas','<h3>AI for Fusion 文献库</h3><p>本库整理了聚变人工智能、数据研究及传统智能优化方向的 265 条文献，覆盖五个研究领域。八个研究主题可跨领域筛选，勾选多个主题会显示其中任一主题的结果。</p><p>支持按英文题名、作者、关键词、装置、DOI 或 arXiv 编号检索。年份按首次发表年份筛选，在线发表和卷期年份不同时分别标注。</p><p>中文简述依据公开题录、摘要及部分论文全文整理，仅作导读。正式版本以出版方页面为准。预印本与会议日程单独标明，部分期刊全文可能需要机构权限。</p><p>收藏保存在当前浏览器，不会随分享链接发送。清除浏览器数据会删除收藏。</p><p class="more">书目整理于 2026 年 12 月，参考了 <a href="https://ai4edu.sjtu.edu.cn/fusion/awesome.html" target="_blank" rel="noopener noreferrer">Awesome AI4Fusion</a> 等公开资料。</p>');
 $('#top').onclick=()=>window.scrollTo({top:0});
 $('#mobileFilter').onclick=()=>$('#filterDialog').showModal();
 $('#detail').addEventListener('close',closeDetail);
 document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{
   if(e.target!==d)return;
   const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
 }));
 document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!document.querySelector('dialog[open]')&&!['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName)){e.preventDefault();$('#q').focus()}
 });
 document.addEventListener('change',e=>{
  if(!e.target.matches('[data-t]'))return;
  const i=e.target.dataset.t,topic=topics[i];if(e.target.checked)state.topics.add(topic);else state.topics.delete(topic);
  update();document.querySelector('[data-t="'+i+'"]').focus({preventScroll:true})
 });
 document.addEventListener('click',e=>{
   const btn=e.target.closest('button,a[data-open]');if(!btn)return;
   const v=btn.dataset;
   if('dismiss' in v)btn.closest('dialog').close();
   if('d' in v){state.d=+v.d?domains[v.d]:'';update();document.querySelector('[data-d="'+v.d+'"]').focus({preventScroll:true})}
   if('remove' in v){if(state.d===v.remove)state.d='';else if(state.year===v.remove)state.year='';else state.topics.delete(v.remove);update()}
   if('all' in v)reset(false);
   if('reset' in v)reset();
   if('page' in v){state.page=+v.page;update(false);jump()}
   if('save' in v)save(v.save);
   if('open' in v&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();showPaper(v.open)}
   if('cite' in v)cite(v.cite);
   if('copy' in v)copy(pageUrl(v.copy),'已复制文献链接');
   if(btn.id==='copyRef')copy($('.citation').textContent,'已复制引用');
 });
 window.addEventListener('popstate',fromUrl);
 window.addEventListener('storage',()=>{getSaved();render()});
 matchMedia('(max-width: 820px)').addEventListener('change',mountFilters);mountFilters();
}
async function init(){
 try{
  const resp=await fetch('./papers.json?v=6cffd77f');if(!resp.ok)throw new Error(String(resp.status));
  records=await resp.json();
  for(const p of records){
   p.search=searchIndex(p);
   byId.set(p.id,p);
  }
  years=[...new Set(records.map(p=>p.firstYear))].sort((a,b)=>b-a);
  $('#allCount').textContent=records.length;
  for(const year of years)$('#year').add(new Option(year,year));
  getSaved();bind();fromUrl();
 }catch(e){console.error(e);$('#list').innerHTML='<p>暂时无法载入书目，请检查网络连接后<a href="./">重新载入</a>。</p>';$('#list').removeAttribute('aria-busy')}
}
init();
