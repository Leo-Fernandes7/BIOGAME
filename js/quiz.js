const imgHTML=src=>src?`<img src="${esc(src)}" alt="Imagem da questão" loading="lazy" onerror="this.outerHTML='<div class=noimg>Imagem indisponível</div>'">`:"";
const Quiz={
valid(){return QUESTIONS.filter(q=>q&&q.question&&Array.isArray(q.options)&&(q.options.length===4||q.options.length===5)&&q.correctAnswer>=0&&q.correctAnswer<q.options.length)},
shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
count(t){return this.valid().filter(q=>q.theme===t).length},
eligible(){return THEMES.filter(t=>this.count(t.name)>=10)},
build(mode,theme,mname){
 const V=this.valid().filter((q,i,a)=>a.findIndex(x=>x.id===q.id)===i);let pool,label;
 if(mode==="all"){pool=V;label="Todos os temas"}
 else if(mode==="mixed"){const e=this.shuffle(this.eligible()).slice(0,3);if(e.length<3)return{msg:"O sorteio misto precisa de 3 temas com pelo menos 10 questões cada."};const n=this.shuffle([4,3,3]);pool=e.flatMap((t,i)=>this.shuffle(V.filter(q=>q.theme===t.name)).slice(0,n[i]));label=e.map(t=>t.name).join(", ")}
 else{pool=V.filter(q=>q.theme===theme);label=theme}
 if(pool.length<10)return{msg:`"${label}" tem apenas ${pool.length} questões. São necessárias pelo menos 10 para iniciar uma partida.`};
 const list=this.shuffle(pool).slice(0,10).map(q=>({...q,o:this.shuffle(q.options.map((t,i)=>({t,ok:i===q.correctAnswer})))}));
 return{list,label,mode:mname||label,p:[mode,theme,mname]}},
begin(b,study,secs){this.s={...b,i:0,sc:0,ans:[],study,secs};this.show()},
show(){const s=this.s,q=s.list[s.i];s.sel=null;s.done=false;
 $("#qnum").textContent=`Questão ${s.i+1} de 10`;$("#bar").style.width=(s.i/10*100)+"%";$("#qtheme").textContent=q.theme;$("#qtext").textContent=q.question;$("#qimg").innerHTML=imgHTML(q.image);
 const o=$("#opts");o.innerHTML="";q.o.forEach((x,i)=>{const b=document.createElement("button");b.className="opt";b.textContent="ABCDE"[i]+") "+x.t;b.onclick=()=>{if(s.done)return;s.sel=i;[...o.children].forEach(k=>k.classList.remove("sel"));b.classList.add("sel");$("#confirm").disabled=false};o.append(b)});
 $("#fb").textContent="";$("#fb").className="";$("#exp").textContent="";$("#confirm").hidden=false;$("#confirm").disabled=true;$("#next").hidden=true;this.timer()},
timer(){clearInterval(this.tm);const s=this.s,el=$("#timer");if(s.study||!s.secs){el.textContent=s.study?"📖 Modo estudo":"";return}let t=s.secs;el.textContent="⏱ "+t+"s";this.tm=setInterval(()=>{t--;el.textContent="⏱ "+t+"s";if(t<=0)this.confirm(true)},1000)},
confirm(to){const s=this.s,q=s.list[s.i];if(s.done)return;s.done=true;clearInterval(this.tm);const c=to===true?-1:s.sel,ok=c>=0&&q.o[c].ok;if(ok)s.sc+=10;s.ans.push({c,ok});
 [...$("#opts").children].forEach((b,i)=>{b.disabled=true;if(q.o[i].ok)b.classList.add("right");else if(i===c)b.classList.add("wrong")});
 $("#fb").textContent=c<0?"⏰ Tempo esgotado!":ok?"✅ Resposta correta!":"❌ Resposta errada.";$("#fb").className=ok?"ok":"bad";$("#exp").textContent=q.explanation||"";
 snd(ok?"acerto":"erro");$("#confirm").hidden=true;$("#next").hidden=false;$("#next").textContent=s.i<9?"PRÓXIMA QUESTÃO":"VER RESULTADO"},
next(){const s=this.s;s.i++;s.i<10?this.show():this.finish()},
finish(){const s=this.s,hit=s.ans.filter(a=>a.ok).length,sc=hit*10;s.final=sc;
 $("#msg").textContent=sc<=30?"Continue estudando!":sc<=60?"Bom trabalho!":sc<=80?"Muito bem!":"Excelente!";$("#score").textContent=sc+" pts";
 $("#rdet").textContent=`${hit} acertos · ${10-hit} erros · ${sc}% de aproveitamento · ${s.mode}${s.label!==s.mode?" — "+s.label:""}`;
 $("#rbar").style.width="0";setTimeout(()=>$("#rbar").style.width=sc+"%",50);snd("conclusao");show("result")},
review(){const s=this.s;$("#revList").innerHTML=s.list.map((q,i)=>{const a=s.ans[i]||{c:-1},ch=a.c>=0?q.o[a.c].t:"(sem resposta / tempo esgotado)";
 return`<article class="rv ${a.ok?"ok":"bad"}"><b>${i+1}. ${esc(q.question)}</b><div class="qimg">${imgHTML(q.image)}</div><p>Sua resposta: ${esc(ch)} ${a.ok?"✅":"❌"}</p><p>Correta: ${esc(q.o.find(x=>x.ok).t)}</p>${q.explanation?`<p class="exp">${esc(q.explanation)}</p>`:""}</article>`}).join("");show("review")}};
