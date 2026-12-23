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
const methods=new Map([
 ['nn',     {label:'神经网络 / 强化学习', note:'以神经网络或强化学习为主要方法，包括浅层网络、神经算子、生成模型和大语言模型。'}],
 ['mixed',  {label:'神经网络 + 经典 ML', note:'神经网络与经典机器学习共同承担核心任务，或论文专门比较两类模型。仅用作简单对照的模型不计入。'}],
 ['classic',{label:'经典机器学习', note:'以支持向量机、树模型、聚类、统计回归、高斯过程或使用学习型代理的贝叶斯优化等为主。'}],
 ['support',{label:'AI 综述与资源', note:'主要贡献是 AI 综述、数据集、评测基准或研究平台，可能包含模型示例。'}],
 ['optim',  {label:'传统智能优化', note:'主要通过遗传算法、蜂群算法等搜索可行解，研究重点在优化过程。'}],
 ['weak',   {label:'AI 关联较弱', note:'只在辅助分析、前期设计或讨论中涉及 AI，或仅借用相关数学方法求解物理问题。'}],
 ['physics',{label:'非 AI 方法', note:'以物理求解器、数值算法、实验验证或通用数据服务为主，未将学习模型作为研究方法。'}]
]);
const focusGroups=['nn','mixed'];
const isFocused=()=>state.methods.size===focusGroups.length&&focusGroups.every(m=>state.methods.has(m));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const fold=s=>s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[‐‑‒–—−]/g,'-').replace(/[’‘]/g,"'");
const elmPhrase=/\bedge[\s-]+locali[sz]ed[\s-]+modes?\b|边[缘界]局[域部]模(?:式)?/g;
function arxivId(s){
 const match=s.match(/^(?:arxiv:|10\.48550\/arxiv\.|(?:https?:\/\/)?(?:www\.|export\.)?arxiv\.org\/(?:abs|pdf|html)\/)?(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?$/);
 return match?.[1];
}
const stellarList=new Set(['I001','I002','I003','I004','S044','I005','I006','I007']);
const studyNames={
 H001:'实时托卡马克离线强化学习 诊断信号不一致', H002:'等离子体离线强化学习基准',
 H004:'五维回旋动理学逐步演化', H030:'ICF 激光脉冲逆设计'
};
// CCF seventh edition. Conference records only. Findings and journal appearances stay separate.
const ccfVenues=new Set(['AAAI','NeurIPS','ICML','ICLR','ACL','CVPR','ICCV','KDD','SIGIR','WWW','ICDE','SIGMOD','VLDB','ACMMM','SIGGRAPH','VIS','VR']);
const venueReview=new Set(['B143','H003','H029','J001','T016','L013','C012','B082']);
function conferenceTerms(p){
 if(p.publication==='期刊'&&p.event)return [p.event.label,p.event.label.replace(/(\w+) (\d{4})/,'$1$2'),p.event.note,p.event.url].join(' ');
 if(!['会议论文','会议录用','主会录用'].includes(p.publication))return '';
 const match=p.venue.match(/\b(?:SIG)?(NeurIPS|NIPS|ICML|ICLR|KDD|IJCAI|AAAI|UAI|SDM|IROS|L4DC|ACL|EMNLP|ICNN|IJCNN|CEC|GECCO|CVPR|ICCV|SIGIR|WWW|ICDE|SIGMOD|VLDB|ACMMM|SIGGRAPH|VIS|VR)\b/i);
 if(!match)return '';
 const name=match[1]==='NIPS'?'NeurIPS':match[1];
 const main=['NeurIPS','ICLR','ICML','KDD','IJCAI','AAAI','UAI'].includes(name);
 const ranked=ccfVenues.has(name)&&!/(Findings|Workshop|Abstract Reprint|Short Paper|Demo Paper)/i.test(p.venue);
 return [name,name+p.year,'AI会议',main?'AI顶会':'',ranked?'CCF-A':'',
  p.publication==='会议论文'?'已发表':'已录用',name==='KDD'?'SIGKDD SIGKDD'+p.year+' Knowledge Discovery and Data Mining':'',
  p.event?.note,p.relevance,p.source].join(' ');
}
function searchIndex(p,recent){
 // Keep word and field boundaries. Index both parts and the intact device code (W7-X, W7X).
 const text=fold([p.title,p.alternateTitle,...p.authors,...(p.authorsZh||[]),p.topic,p.task,p.venue,p.category,p.summary,p.doi,p.arxiv,
  p.methodNote,p.methodGroup==='classic'?'经典机器学习 classical ML':p.methodGroup==='mixed'?'经典机器学习 神经网络 classical ML':'',
  p.device,p.method,p.publication,p.year,p.firstYear,p.id,
  p.category==='托卡马克'?'tokamak tokmak':p.category==='激光与惯性约束'?'激光聚变 laser fusion ICF':'',
  p.added?['收录'+p.added.replaceAll('-',''),p.batch,p.id[0]+'批次',recent?'本次新增':''].join(' '):'',
  conferenceTerms(p),venueReview.has(p.id)?'会议复核':'',studyNames[p.id],stellarList.has(p.id)?'仿星器清单':'',
  p.doi.startsWith('10.1038/')?'Nature系列 '+(p.venue==='Nature'?'Nature主刊':'Nature子刊'):'',
  p.publication==='主会录用'?[p.venue.replaceAll(' ',''),p.source,'accepted'].join('\n'):''].join('\n'));
 const tokens=new Set(text.match(/[a-z0-9]+/g));
 for(const code of text.match(/[a-z0-9]+(?:-[a-z0-9]+)+/g)||[])tokens.add(code.replaceAll('-',''));
 if(tokens.has('elms')||text.match(elmPhrase))tokens.add('elm');
 return {text,tokens,relevance:p.relevance,methodGroup:p.methodGroup,doi:fold(p.doi),alternateDoi:fold(p.alternateDoi||''),arxiv:arxivId(fold(p.arxiv))};
}
function searchTerm(word){
 if(word==='聚变核心'||word==='聚变算例')return index=>index.relevance===word;
 const id=word.replace(/^doi:/,'').replace(/^(?:https?:\/\/)?(?:dx\.)?doi\.org\//,'')
  .split(/[?#]/,1)[0].replace(/[/.,;。]+$/,'');
 const arxiv=arxivId(id);
 if(arxiv)return index=>index.arxiv===arxiv;
 if(/^10\.\d{4,9}\//.test(id))return index=>index.doi===id||index.alternateDoi===id;
 // Short terms such as MAST and ELM cannot match fragments of surnames or words.
 if(/^[a-z0-9]{1,4}$/.test(word))return index=>index.tokens.has(word==='elms'?'elm':word);
 return index=>index.text.includes(word)||index.tokens.has(word);
}
function searchTerms(q){
 q=q.replace(/\bccf[\s‐‑–—-]*a(?:类会议|类|会议)?/gi,'CCF-A');
 q=q.replace(/\b(ai|nature)\s+(顶会|会议|系列|主刊|子刊)/gi,'$1$2');
 const label=fold(q).replace(/\s+/g,'');
 for(const [m,group] of methods){
  if(label===fold(group.label).replace(/\s+/g,''))return [index=>index.methodGroup===m];
 }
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
 state.methods=new Set(p.getAll('method').filter(m=>methods.has(m)));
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
 state.methods.forEach(m=>p.append('method',m));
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
 state={q:'',d:'',topics:new Set(),methods:new Set(),year:'',order:'new',page:1,fav};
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
function venueLine(p,card=false){
 const years=p.year===p.firstYear?String(p.year):p.firstYear+' 在线 · '+p.year+' 卷期';
 const venue=card?'<span>'+esc(p.venue+(p.id==='J001'?' 特刊':''))+'</span>':esc(p.venue);
 const line=p.venue.includes(String(p.year))&&p.firstYear===p.year?venue:venue+(card?'<b>·</b>':' · ')+years;
 return line+(card&&p.id==='T016'?'<b>·</b>AAAI 2026 摘要转载':'');
}
function methodTag(m,clickable=false){
 const {label,note}=methods.get(m);
 const attrs=' class="tag method '+m+'" title="'+esc(note)+'"';
 return clickable?'<button'+attrs+' data-method="'+m+'" aria-label="筛选方法 '+label+'">'+label+'</button>':'<span'+attrs+'>'+label+'</span>';
}
function tags(p,clickable=false){
 const status=['预印本','会议日程','博士论文','主会录用','会议录用'].includes(p.publication)?'<span class="tag status">'+p.publication+'</span>':'';
 return '<div class="tags"><span class="tag t'+domains.indexOf(p.category)+'">'+esc(p.category)+'</span><span class="tag">'+esc(p.topic)+'</span>'+methodTag(p.methodGroup,clickable)+status+'</div>'
}
function links(p){
 const label=p.id==='I029'?'会议目录':{'主会录用':'OpenReview 录用决定','会议录用':'会议页面','会议日程':'会议日程','会议论文':'会议原文','书章':'书章原文','行业期刊':'原文','博士论文':'学校馆藏'}[p.publication]||'期刊原文';
 return (p.source?'<a href="'+esc(p.source)+'" rel="noopener noreferrer" target="_blank">'+icon('paper')+label+'</a>':'')+
 (p.arxiv?'<a class="arxiv" href="'+esc(p.arxiv)+'" rel="noopener noreferrer" target="_blank">'+icon('arxiv')+'arXiv</a>':'')
}
function card(p){
 const authors=p.authors.length>3?p.authors.slice(0,2).join(', ')+' et al.':p.authors.join(', ');
 const fav=saved.has(p.id);
 return '<article data-id="'+p.id+'"><div class="row">'+tags(p,true)+'<button class="save" data-save="'+p.id+'" aria-label="'+(fav?'取消收藏':'收藏')+' '+esc(p.title)+'" title="'+(fav?'取消收藏':'收藏')+'" aria-pressed="'+fav+'">'+icon('bookmark',fav)+'</button></div>'+
 '<h3 lang="en"><a data-open="'+p.id+'" href="?paper='+p.id+'">'+esc(p.title)+'</a></h3>'+
 '<p class="meta">'+esc(authors||'作者待核实')+'<b>·</b>'+venueLine(p,true)+'</p>'+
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
 // Each filter shows counts with the other two filters applied.
 const methodMatch=p=>!state.methods.size||state.methods.has(p.methodGroup);
 const byMethod=base.filter(methodMatch);
 const fields=byMethod.filter(topicMatch),within=byMethod.filter(domainMatch);
 const candidates=base.filter(p=>domainMatch(p)&&topicMatch(p));
 const shown=sorted(candidates.filter(methodMatch));
 const filtered=!!(terms.length||state.d||state.topics.size||state.methods.size||state.year);
 if($('#q').value!==state.q)$('#q').value=state.q;
 $('#clearSearch').hidden=!state.q;
 $('kbd').hidden=!!state.q;
 $('#library').classList.toggle('active',!state.fav);$('#favorites').classList.toggle('active',state.fav);
 $('#favCount').textContent=saved.size;$('#favCount').hidden=!saved.size;
 $('#heading').textContent=state.fav?'我的收藏':filtered?'筛选结果':'全部文献';
 $('#count').textContent=shown.length+' 篇';
 $('#aiFocus').setAttribute('aria-pressed',String(isFocused()));
 $('#apply').textContent='查看 '+shown.length+' 篇文献';
 $('#year').value=state.year;$('#yearText').textContent=state.year||'全部年份';
 $('#order').value=state.order;$('#orderText').textContent=$('#order').selectedOptions[0].textContent;
 $('#reset').hidden=!filtered;
 $('#domains').innerHTML=domains.map((d,i)=>{
  const n=i?fields.filter(p=>p.category===d).length:fields.length;
  return '<button class="filterRow" data-d="'+i+'" aria-pressed="'+(i?state.d===d:!state.d)+'">'+icon(domainIcon[i])+d+'<span>'+n+'</span></button>'
 }).join('');
 $('#topics').innerHTML=topics.map((t,i)=>'<label class="filterRow"><input type="checkbox" data-t="'+i+'" '+(state.topics.has(t)?'checked':'')+'>'+t+'<span>'+within.filter(p=>p.topic===t).length+'</span></label>').join('');
 $('#methods').innerHTML=Array.from(methods,([m,{label,note}])=>'<label class="filterRow" title="'+esc(note)+'"><input type="checkbox" data-m="'+m+'" '+(state.methods.has(m)?'checked':'')+'>'+label+'<span>'+candidates.filter(p=>p.methodGroup===m).length+'</span></label>').join('');
 const chips=[state.d,...state.methods,...state.topics,state.year].filter(Boolean);
 $('#active').hidden=!chips.length;
 $('#active').innerHTML=chips.map(t=>'<button data-remove="'+esc(t)+'">'+esc(methods.get(t)?.label||t)+icon('close')+'</button>').join('')+'<button class="linkbtn" data-reset>清空筛选</button>';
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
 if(!p.authors.length)return '<p class="more">作者待核实，引用暂从题名开始。</p>';
 const names=p.authors.map((name,i)=>p.authorsZh?.[i]?name+'（'+p.authorsZh[i]+'）':name);
 const all=p.authorsZh?'<div class="bilingual">'+names.map(name=>'<span>'+esc(name)+'</span>').join('')+'</div>':esc(names.join(', '));
 if(names.length<=10)return '<div class="more">'+all+'</div>';
 return '<details class="more authors"><summary><span class="preview">'+esc(names.slice(0,3).join(', '))+' 等</span>'+
  '<span class="expand">展开全部 '+names.length+' 位作者</span><span class="collapse">收起作者名单</span></summary>'+
  '<div class="roster" tabindex="0" role="region" aria-label="全部作者">'+all+'</div></details>';
}
const comparisons=[
 ['B143','T043','TokaMark 定义了 MAST 上的 14 项重建与预测任务。TokaMind 用同一套任务评估多模态预训练，阅读时可对比微调与同架构从头训练的结果。'],
 ['H003','T049','磁平衡预测从历史图像外推将来状态。Grad–Shafranov 神经算子给定方程输入求解平衡。前者要检验预测提前量，后者关心解的精度和方程残差。'],
 ['H029','L013','Co4ICF 用模拟反馈交替更新脉冲策略和代理模型。另一项研究把专家偏好引入贝叶斯优化。比较两者时要分别核算模拟调用次数和人工反馈成本。'],
 ['J001','I015','两篇都关注惯性约束聚变代理模型的误差。拓扑分析定位高误差区域，区间校准检查预测区间的覆盖率。可以在高产额区域单独检验覆盖率。'],
 ['H004','F004','GyroSwin 逐步推进五维分布函数，GyroFlow 直接生成饱和态。F004 表 1 在单张 H100 上比较 64 个样本，二者的分布外时间平均热通量 RMSE 分别为 26.43（热启动）和 16.38（完整解码）。GyroSwin 的 985.6 毫秒未计入约 25–30 分钟的 GKW 初始化。冷启动全程为 20.04 秒，GyroFlow 解码路径为 35.6 毫秒。两种采样方式只有前者保留时间顺序。'],
 ['H030','B082','LPDS 从内爆目标反推激光脉冲，B082 从输入条件预测诊断波形。两者的输出量不同，评估逆设计还要用独立模拟或实验检验目标是否达成。'],
 ['H001','T048','两项研究都用 DIII-D 历史放电训练控制策略。H001 进一步处理离线重建量和实时诊断信号之间的差异，并在装置上检验温度与旋转剖面跟踪。'],
 ['H002','F003','RL4F 基于 DIII-D 离线数据和学习得到的动力学模型评测跟踪策略。Plasmax 提供可微并行仿真，可主动改变噪声、延迟和物理模型，测试控制器的鲁棒性。'],
 ['I008','I009','两篇研究均使用 JET 数据。一篇预测锁模等异常的剩余时间，另一篇提取高风险状态的判别规则。比较时要分清事件定义和可用于干预的时间。'],
 ['I026','G036','IJCNN 论文在 KSTAR 类数值平衡上检验增长率和模数预测。后续期刊论文还用 KSTAR 实验重建平衡验证台基稳定性图。'],
 ['I025','T002','DIII-D 的多模态模型预测撕裂不稳定性的风险。后续强化学习研究使用风险预测指导控制，并在装置上测试规避策略。'],
 ['I006','I007','Helios 平衡优化给出候选构型，稳定性研究进一步考察扰动后的边缘磁场和压力演化。']
];
function related(id){
 const pair=comparisons.find(([a,b])=>a===id||b===id);
 const other=pair?(pair[0]===id?pair[1]:pair[0]):id==='F009'?'H004':null;
 if(!other)return '';
 const note=pair?pair[2]:'LATEC 使用了 GyroSwin 的模拟数据。五维湍流演化模型详见原论文。';
 return '<p class="more">对读　<a href="?paper='+other+'">'+other+' · '+esc(byId.get(other).title)+'</a><br>'+esc(note)+'</p>';
}
function showPaper(id){
 const p=byId.get(id);
 const extra=[p.relevance,p.task,p.device,p.method].filter(Boolean);
 showDialog('文献详情',tags(p)+'<h3 lang="en">'+esc(p.title)+'</h3>'+
  '<p class="meta">'+venueLine(p)+' · '+p.publication+'</p>'+
  '<div class="actions">'+links(p)+'<button data-cite="'+p.id+'">'+icon('quote')+'引用</button><button data-copy="'+p.id+'">'+icon('link')+'复制链接</button></div>'+
  (p.publication==='博士论文'&&p.arxiv?'<p class="more">学校馆藏可能需要验证，可通过 arXiv 阅读全文。</p>':'')+
  (p.publication==='会议录用'?'<p class="more">会议官网已确认录用，暂未核实正式论文集版本。</p>':'')+
  (p.event?'<p class="more"><a href="'+esc(p.event.url)+'" target="_blank" rel="noopener noreferrer">'+esc(p.event.label)+'</a>　'+esc(p.event.note)+'</p>':'')+
  authorList(p)+(p.publication==='主会录用'&&p.arxiv?'<p class="more">作者顺序采用对应的 arXiv 预印本。</p>':'')+
  '<p>'+esc(p.summary)+'</p>'+related(id)+'<p class="methodNote"><strong>归类依据</strong>'+esc(p.methodNote)+'</p><p class="more">'+extra.map(esc).join('　·　')+'</p>'+
  (p.doi?'<p class="more">DOI　'+esc(p.doi)+(p.alternateDoi?'（同一文献另有 DOI '+esc(p.alternateDoi)+'）':'')+'</p>':''));
}
function cite(id){
 const p=byId.get(id);
 const title=p.title.trim();
 const authors=(p.authors.slice(0,3).join(', ')+(p.authors.length>3?', et al':'')).replace(/[.]$/,'');
 const venue=(p.venue.includes(String(p.year))?p.venue:p.venue+', '+p.year)+
  (['主会录用','会议录用'].includes(p.publication)?' (accepted)':'');
 const ref=(authors?authors+'. ':'')+title+(/[.?!。！？]$/.test(title)?' ':'. ')+venue+'. '+(p.source||p.arxiv).split('&noteId=')[0];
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
function methodGuide(){
 return '<p>每篇按主要贡献标注一类。点击列表里的方法标签可单独筛选，打开文献详情可查看归类依据。</p>'+
  '<p><strong>聚焦 AI 方法</strong> 同时选中前两类。要排除经典模型的混合或对比研究，只勾选第一类即可。经典机器学习也属于 AI，单列方便比较。</p>'+
  '<dl class="guide">'+Array.from(methods,([m,{note}])=>'<dt>'+methodTag(m)+'</dt><dd>'+esc(note)+'</dd>').join('')+'</dl>';
}
function bind(){
 $('#library').onclick=()=>reset(false);$('#favorites').onclick=()=>reset(true);
 $('#aiFocus').onclick=()=>{state.methods=new Set(isFocused()?[]:focusGroups);update()};
 $('#methodGuide').onclick=()=>showDialog('方法分类说明',methodGuide());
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
 $('#about').onclick=()=>showDialog('关于 Fusion Atlas','<h3>AI for Fusion 文献库</h3><p>本库收录 '+records.length+' 篇聚变 AI 应用及相关物理、计算和实验文献。研究领域、方法和主题可组合筛选。同组多选时，满足其中一项即可。</p>'+
  '<p class="more"><a href="?q=KDD">KDD</a> 收录 AI for Sciences 赛道的三篇聚变长文。<a href="?q=会议复核">会议复核</a> 另列 IEEE VIS 的 TVCG 特刊、AAAI 摘要转载、IJCAI 专题与两篇 Findings。搜索「本次新增」可查看最近一批收录的文献。</p>'+
  '<p class="more"><a href="?q=CCF-A">CCF-A</a> 按 <a href="https://www.ccf.org.cn/Academic_Evaluation/By_category/2026-03-31/870181.shtml" target="_blank" rel="noopener noreferrer">CCF 第七版</a> 的会议名单检索。可分看<a href="?q=CCF-A%20已发表">已发表</a>和<a href="?q=CCF-A%20录用">已录用待核论文集</a>的条目。期刊特刊、摘要转载和 Findings 单列。</p>'+
  '<details class="more guideDetails"><summary>方法分类与「聚焦 AI 方法」说明</summary>'+methodGuide()+'</details>'+
  '<p>可按英文题名、作者、会议、关键词、装置、DOI 或 arXiv 编号检索。期刊按在线发表年份筛选，无在线日期时使用卷期年。会议按会议年筛选，录用依据可在会议官网或 OpenReview 查看。预印本与正式版本合并为一条。</p>'+
  '<p>搜索「AI顶会」查看 NeurIPS、ICML、ICLR、KDD、IJCAI、AAAI、UAI 的主会与正式赛道论文。「AI会议」还包括 SDM、IROS、L4DC、ICNN、IJCNN、CEC、GECCO 和 ACL、EMNLP 的 Findings。新收会议论文可加「聚变核心」或「聚变算例」区分研究重点。</p>'+
  '<p>搜索「Nature系列」查看 Nature 及旗下期刊，含 Scientific Reports。可用「Nature主刊」「Nature子刊」分别检索。搜索「仿星器清单」可查看线圈、平衡、稳定性与优化基准专题的 8 篇文献。</p>'+
  '<p>中文简述和方法分类依据公开题录、摘要及部分全文整理，供检索参考。原文以出版方或作者提供的版本为准。部分全文可能需要机构权限。</p><p>收藏保存在当前浏览器，不会随分享链接发送。清除浏览器数据会删除收藏。</p><p class="more">书目整理于 2026 年 12 月，参考了 <a href="https://ai4edu.sjtu.edu.cn/fusion/awesome.html" target="_blank" rel="noopener noreferrer">Awesome AI4Fusion</a> 等公开资料。</p>');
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
  if(!e.target.matches('[data-t],[data-m]'))return;
  const {t,m}=e.target.dataset;
  const set=m?state.methods:state.topics,value=m||topics[t];
  if(e.target.checked)set.add(value);else set.delete(value);
  update();$(m?'[data-m="'+m+'"]':'[data-t="'+t+'"]').focus({preventScroll:true});
 });
 document.addEventListener('click',e=>{
   const btn=e.target.closest('button,a[data-open]');if(!btn)return;
   const v=btn.dataset;
   if('dismiss' in v)btn.closest('dialog').close();
   if('d' in v){state.d=+v.d?domains[v.d]:'';update();document.querySelector('[data-d="'+v.d+'"]').focus({preventScroll:true})}
   if('method' in v){state.methods=new Set([v.method]);update();jump()}
   if('remove' in v){if(state.d===v.remove)state.d='';else if(state.year===v.remove)state.year='';else if(methods.has(v.remove))state.methods.delete(v.remove);else state.topics.delete(v.remove);update()}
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
  const resp=await fetch('./papers.json?v=d20187e9');if(!resp.ok)throw new Error(String(resp.status));
  records=await resp.json();
  // Keep the same-day conference review and its supplements together.
  const latest=records.reduce((last,p)=>p.added&&(!last||p.added>=last.added)?p:last,null);
  const release=p=>['AI会议补录','跨会议补查'].includes(p.batch)?'文献深度补查':p.batch;
  const recent=p=>latest&&p.added===latest.added&&release(p)===release(latest);
  if(latest){
   $('#recent').textContent='本次新增 '+records.filter(recent).length+' 篇';
   $('#recent').hidden=false;
  }
  for(const p of records){
   p.search=searchIndex(p,recent(p));
   byId.set(p.id,p);
  }
  years=[...new Set(records.map(p=>p.firstYear))].sort((a,b)=>b-a);
  $('#allCount').textContent=records.length;
  for(const year of years)$('#year').add(new Option(year,year));
  getSaved();bind();fromUrl();
 }catch(e){console.error(e);$('#list').innerHTML='<p>暂时无法载入书目，请检查网络连接后<a href="./">重新载入</a>。</p>';$('#list').removeAttribute('aria-busy')}
}
init();
