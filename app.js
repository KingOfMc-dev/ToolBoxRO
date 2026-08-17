const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const modal=$("#modal"), content=$("#toolContent");
const esc=s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]));

function openModal(html){content.innerHTML=html;modal.classList.add("open");modal.setAttribute("aria-hidden","false");if(window.lucide)lucide.createIcons();document.body.style.overflow="hidden"}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow=""}
$("#closeModal").onclick=closeModal;$(".modal-backdrop").onclick=closeModal;document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#search").focus()}});

function shell(title,desc,body){return `<div class="modal-title"><h2>${title}</h2><p>${desc}</p></div>${body}`}
function result(v,sub=""){return `<div class="result"><strong>${v}</strong><p>${sub}</p></div>`}

function average(){
 openModal(shell("Calculator medie","Introdu notele tale. Poți adăuga oricâte valori.",`
 <div class="field"><label>NOTE</label><input id="avgInput" placeholder="Ex.: 9, 10, 8.5, 7"></div>
 <button class="primary" id="avgCalc">Calculează media</button><div id="avgOut"></div>`));
 $("#avgCalc").onclick=()=>{let a=$("#avgInput").value.split(/[,;\\s]+/).map(Number).filter(n=>Number.isFinite(n)&&n>=1&&n<=10);$("#avgOut").innerHTML=a.length?result((a.reduce((x,y)=>x+y,0)/a.length).toFixed(2),`${a.length} note valide`):result("—","Introdu note între 1 și 10.")};
}
function bac(){
 openModal(shell("Calculator BAC","Calculează media aritmetică a celor trei probe scrise.",`
 <div class="form-grid"><div class="field"><label>LIMBA ROMÂNĂ</label><input id="b1" type="number" min="1" max="10" step=".01"></div><div class="field"><label>PROBA OBLIGATORIE</label><input id="b2" type="number" min="1" max="10" step=".01"></div><div class="field"><label>PROBA LA ALEGERE</label><input id="b3" type="number" min="1" max="10" step=".01"></div></div>
 <button class="primary" id="bacCalc">Calculează</button><div id="bacOut"></div>`));
 $("#bacCalc").onclick=()=>{let a=["b1","b2","b3"].map(id=>Number($("#"+id).value));$("#bacOut").innerHTML=a.every(n=>n>=1&&n<=10)?result((a.reduce((x,y)=>x+y,0)/3).toFixed(2),"Media aritmetică a celor trei note."):result("—","Completează toate cele trei note.");}
}
function countdown(){
 openModal(shell("Countdown","Alege o dată și o oră viitoare.",`<div class="field"><label>DATA ȘI ORA</label><input id="cdDate" type="datetime-local"></div><button class="primary" id="cdGo">Calculează</button><div id="cdOut"></div>`));
 const now=new Date();now.setMinutes(now.getMinutes()-now.getTimezoneOffset());$("#cdDate").value=now.toISOString().slice(0,16);
 $("#cdGo").onclick=()=>{let d=new Date($("#cdDate").value),n=new Date(),ms=d-n;if(ms<=0){$("#cdOut").innerHTML=result("Data a trecut","Alege un moment viitor.");return}let days=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4),s=Math.floor(ms%6e4/1e3);$("#cdOut").innerHTML=result(`${days}z ${h}h ${m}m ${s}s`,"Timp rămas");}
}
function timer(){
 openModal(shell("Focus Timer","Sesiune Pomodoro simplă. Setează minutele și pornește.",`<div class="field"><label>MINUTE</label><input id="tmMin" type="number" min="1" max="180" value="25"></div><button class="primary" id="tmStart">Pornește</button><div id="tmOut"></div>`));
 let t=null,remaining=0;$("#tmStart").onclick=()=>{clearInterval(t);remaining=Number($("#tmMin").value)*60;const paint=()=>{let m=Math.floor(remaining/60),s=remaining%60;$("#tmOut").innerHTML=result(`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`,remaining?"Focus":"Gata");if(remaining<=0){clearInterval(t);return}remaining--};paint();t=setInterval(paint,1000)}
}
function dateTool(){
 openModal(shell("Calendar rapid","Vezi ziua săptămânii și diferența dintre două date.",`<div class="form-grid"><div class="field"><label>DATA 1</label><input id="d1" type="date"></div><div class="field"><label>DATA 2</label><input id="d2" type="date"></div></div><button class="primary" id="dateGo">Calculează</button><div id="dateOut"></div>`));
 const n=new Date(), iso=new Date(n-n.getTimezoneOffset()*60000).toISOString().slice(0,10);$("#d1").value=iso;$("#d2").value=iso;
 $("#dateGo").onclick=()=>{let a=new Date($("#d1").value),b=new Date($("#d2").value);if(isNaN(a)||isNaN(b))return;let days=Math.round(Math.abs(b-a)/864e5);$("#dateOut").innerHTML=result(`${days} zile`,`Diferența calendaristică dintre cele două date.`)}
}
function clockTool(){openModal(shell("Ora exactă","Ceasul folosește ora locală a dispozitivului.",`<div id="liveClock" class="result"><strong>--:--:--</strong><p>Se actualizează automat.</p></div>`));const paint=()=>{if(!$("#liveClock"))return;$("#liveClock strong").textContent=new Date().toLocaleTimeString("ro-RO");};paint();const id=setInterval(paint,1000);modal.addEventListener("click",()=>{if(!modal.classList.contains("open"))clearInterval(id)},{once:true})}
function weekend(){let n=new Date(),day=n.getDay(),d=(6-day+7)%7;openModal(shell("Până la weekend","Numărătoare până la următoarea sâmbătă.",result(d===0?"Azi":"În "+d+" zile","Sâmbătă")));}

const words=["Shadow","Nova","Frost","Pixel","Ghost","Raven","Volt","Nexus","Blaze","Drift"],suffix=["RO","X","GG","7","15","YT","FN","Pro"];
function username(){
 openModal(shell("Username Generator","Generează combinații originale. Verifică disponibilitatea înainte de folosire.",`<button class="primary" id="genUser">Generează</button><div id="userOut"></div>`));
 $("#genUser").onclick=()=>{let a=words[Math.floor(Math.random()*words.length)],b=suffix[Math.floor(Math.random()*suffix.length)],u=Math.random()<.5?a+b:b+a;$("#userOut").innerHTML=result(esc(u),`<button class="copy" data-copy="${esc(u)}">Copiază</button>`);bindCopy()}
}
const fancyMap={"a":"𝕒","b":"𝕓","c":"𝕔","d":"𝕕","e":"𝕖","f":"𝕗","g":"𝕘","h":"𝕙","i":"𝕚","j":"𝕛","k":"𝕜","l":"𝕝","m":"𝕞","n":"𝕟","o":"𝕠","p":"𝕡","q":"𝕢","r":"𝕣","s":"𝕤","t":"𝕥","u":"𝕦","v":"𝕧","w":"𝕨","x":"𝕩","y":"𝕪","z":"𝕫"};
function fancy(){openModal(shell("Text Fancy","Scrie ceva și copiază varianta Unicode.",`<div class="field"><label>TEXT</label><input id="fIn" placeholder="Scrie aici…"></div><div id="fOut"></div>`));$("#fIn").oninput=()=>{let x=$("#fIn").value.toLowerCase().split("").map(c=>fancyMap[c]||c).join("");$("#fOut").innerHTML=x?`<div class="result"><strong style="font-size:22px">${esc(x)}</strong><button class="copy" data-copy="${esc(x)}">Copiază</button></div>`:"";bindCopy()}}
function convert(){openModal(shell("Conversii","Conversii rapide pentru lungime și temperatură.",`<div class="form-grid"><div class="field"><label>VALOARE</label><input id="cv" type="number" value="1"></div><div class="field"><label>TIP</label><select id="ct"><option value="kmmi">km → mile</option><option value="mft">metri → feet</option><option value="kg">kg → lb</option><option value="cf">°C → °F</option><option value="fc">°F → °C</option></select></div></div><button class="primary" id="cvGo">Convertește</button><div id="cvOut"></div>`));$("#cvGo").onclick=()=>{let n=Number($("#cv").value),t=$("#ct").value,v={kmmi:n*.621371,mft:n*3.28084,kg:n*2.2046226218,cf:n*9/5+32,fc:(n-32)*5/9}[t];$("#cvOut").innerHTML=result(v.toFixed(3),"Rezultat");}}
function percent(){openModal(shell("Calculator procente","Calculează procente, reduceri și creșteri.",`<div class="form-grid"><div class="field"><label>VALOARE</label><input id="pv" type="number" value="100"></div><div class="field"><label>PROCENT</label><input id="pp" type="number" value="20"></div></div><button class="primary" id="pGo">Calculează</button><div id="pOut"></div>`));$("#pGo").onclick=()=>{let v=Number($("#pv").value),p=Number($("#pp").value),x=v*p/100;$("#pOut").innerHTML=result(x.toFixed(2),`${p}% din ${v}`)}}
function randomTool(){openModal(shell("Random","Generează un număr aleatoriu.",`<div class="form-grid"><div class="field"><label>MINIM</label><input id="rmin" type="number" value="1"></div><div class="field"><label>MAXIM</label><input id="rmax" type="number" value="100"></div></div><button class="primary" id="rGo">Generează</button><div id="rOut"></div>`));$("#rGo").onclick=()=>{let a=Number($("#rmin").value),b=Number($("#rmax").value);if(a>b)[a,b]=[b,a];$("#rOut").innerHTML=result(Math.floor(Math.random()*(b-a+1))+a,"Număr aleatoriu");}}
function bindCopy(){$$(".copy").forEach(b=>b.onclick=()=>navigator.clipboard?.writeText(b.dataset.copy).then(()=>{b.textContent="Copiat!"}))}
const tools={average,bac,countdown,timer,date:dateTool,clock:clockTool,weekend,username,fancy,convert,percent,random:randomTool};
$$(".open-tool").forEach(b=>b.onclick=()=>tools[b.dataset.tool]?.());
$("#search").oninput=e=>{let q=e.target.value.toLowerCase().trim(),cards=$$(".tool-card"),found=0;cards.forEach(c=>{let ok=!q||c.dataset.name.includes(q)||c.innerText.toLowerCase().includes(q);c.style.display=ok?"flex":"none";if(ok)found++});let old=$(".no-results");if(old)old.remove();if(!found){let x=document.createElement("div");x.className="no-results";x.textContent="Nu am găsit nicio unealtă pentru această căutare.";$(".tool-grid").append(x)}};
function tick(){let n=new Date();$("#clock").textContent=n.toLocaleTimeString("ro-RO");$("#dateNow").textContent=n.toLocaleDateString("ro-RO",{weekday:"long",day:"numeric",month:"long",year:"numeric"});let start=new Date(n.getFullYear(),0,1),d=Math.floor((n-start)/864e5)+1;$("#dayOfYear").textContent=d;$("#daysLeft").textContent=(365+(new Date(n.getFullYear(),1,29).getMonth()===1?1:0)-d);$("#year").textContent=n.getFullYear()}tick();setInterval(tick,1000);
$("#themeBtn").onclick=()=>{document.body.classList.toggle("light");if(document.body.classList.contains("light")){document.documentElement.style.setProperty("--bg","#f5f7fb");document.documentElement.style.setProperty("--panel","#fff");document.documentElement.style.setProperty("--panel2","#f0f3f8");document.documentElement.style.setProperty("--line","#dce2ea");document.documentElement.style.setProperty("--text","#111827");document.documentElement.style.setProperty("--muted","#64748b")}else location.reload()};
if(window.lucide)lucide.createIcons();
