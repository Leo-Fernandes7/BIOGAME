const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const cfg={sound:true};
function snd(n){if(!cfg.sound)return;try{new Audio("assets/sounds/"+n+".mp3").play().catch(()=>{})}catch(e){}}
function show(id){document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("active",s.id===id));document.body.dataset.s=id;scrollTo(0,0);
 if(id==="home")home();if(id==="themes")themes();if(id==="roulette"){Roulette.init($("#wheel"));$("#rres").innerHTML=""}}
function play(mode,theme,mname){const b=Quiz.build(mode,theme,mname||{all:"Todos os temas",mixed:"Sorteio misto"}[mode]||"Escolher tema");if(b.msg)return alert(b.msg);Quiz.begin(b,$("#study").checked,+$("#secs").value);show("quiz")}
function home(){const n=Quiz.valid().length,w=$("#warn");$("#stats").textContent=`${THEMES.length} temas · ${n} questões cadastradas`;w.hidden=n>=10;w.textContent="Cadastre ao menos 10 questões em js/questions.js para jogar."}
function themes(){const l=$("#themeList");l.innerHTML="";THEMES.forEach(t=>{const c=Quiz.count(t.name),b=document.createElement("button");b.className="theme";b.disabled=c<10;b.innerHTML=`<img src="assets/icons/${esc(t.icon)}" alt="" onerror="this.remove()"><b>${esc(t.name)}</b><small>${c} questões</small>`;b.onclick=()=>play("theme",t.name);l.append(b)})}
document.addEventListener("click",e=>{const b=e.target.closest("[data-go],[data-act]");if(!b)return;b.dataset.go?show(b.dataset.go):play(b.dataset.act)});
$("#snd").onclick=e=>{cfg.sound=!cfg.sound;e.target.textContent=cfg.sound?"🔊":"🔇"};
$("#spin").onclick=()=>{if(Roulette.on)return;$("#rres").innerHTML="";snd("roleta");Roulette.spin(t=>{$("#rres").innerHTML=`<img class="ticon" src="assets/icons/${esc(t.icon)}" alt="" onerror="this.remove()"><h3>${esc(t.name)}</h3><button id="pt">JOGAR COM ESTE TEMA</button>`;$("#pt").onclick=()=>play("theme",t.name,"Tema sorteado")})};
$("#confirm").onclick=()=>Quiz.confirm();$("#next").onclick=()=>Quiz.next();$("#rev").onclick=()=>Quiz.review();$("#again").onclick=()=>play(...Quiz.s.p);
$("#quit").onclick=()=>{if(confirm("Cancelar a partida? O progresso será perdido.")){clearInterval(Quiz.tm);show("home")}};
show("home");
