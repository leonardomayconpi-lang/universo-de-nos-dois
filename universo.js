"use strict";
const $=s=>document.querySelector(s), body=document.body;
const key="universo-nos-dois-"+config.versao;
function ler(k,def){try{return JSON.parse(localStorage.getItem(k))??def}catch{return def}}
function salvar(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{aviso("Progresso disponível só nesta visita")}}
let tempo;
function aviso(t){
  $("#aviso").textContent=t;clearTimeout(tempo);
  tempo=setTimeout(()=>$("#aviso").textContent="",3000);
}
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
let simples=ler(key+"leve",navigator.hardwareConcurrency<=4 || navigator.deviceMemory<=2);
const leve=()=>simples||reduced.matches;
const espera=ms=>new Promise(r=>setTimeout(r,leve()?0:ms));
function efeito(el,ms=850){
  if(!leve())el.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:ms,easing:"ease-out"});
}
const canvas=$("canvas"),ctx=canvas.getContext("2d");
let pontos=[],frame;
function tamanho(){
  canvas.width=innerWidth;canvas.height=innerHeight;
  pontos=Array.from({length:Math.min(165,innerWidth/4)},()=>[Math.random()*innerWidth,Math.random()*innerHeight,Math.random(),Math.random()*6]);
}
function desenhar(t){
  const w=canvas.width,h=canvas.height;
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle="#fff0dc";
  for(const [x,y,r,f] of pontos){
    ctx.globalAlpha=.54+.44*Math.sin(t*.0015+f);
    ctx.beginPath();ctx.arc(x+6*Math.cos(t*.0002+f),(y+h-t*.002*r%h)%h,.4+r,0,7);ctx.fill();
  }
  const a=(t+7000)%12500/1300;
  if(a<1){
    let x=w*(.89-a*.65),y=h*(.08+a*.31);
    let g=ctx.createLinearGradient(x,y,x+w*.22,y-h*.105);
    g.addColorStop(0,"white");g.addColorStop(1,"transparent");
    ctx.globalAlpha=Math.sin(a*Math.PI);ctx.strokeStyle=g;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+w*.22,y-h*.105);ctx.stroke();
  }
  frame=requestAnimationFrame(desenhar);
}
function ajustar(){
  cancelAnimationFrame(frame);body.classList.toggle("leve",leve());
  $("#leve").setAttribute("aria-pressed",leve());
  canvas.hidden=leve();
  if(!leve()&&!document.hidden)frame=requestAnimationFrame(desenhar);
  else body.style.cssText="";
}
tamanho();ajustar();addEventListener("resize",tamanho);
reduced.addEventListener("change",ajustar);document.addEventListener("visibilitychange",ajustar);
$("#leve").onclick=()=>{
  if(reduced.matches)return aviso("Movimento reduzido pelo sistema");
  simples=!simples;salvar(key+"leve",simples);ajustar();aviso(simples?"Modo leve ativado":"Animações ativadas");
};
addEventListener("pointermove",e=>{
  if(leve())return;
  body.style.setProperty("--x",(.5-e.clientX/innerWidth)*2+"%");
  body.style.setProperty("--y",(.5-e.clientY/innerHeight)*2+"%");
});
let trilha;
if(config.musica){
  const musica=new Audio(config.musica),som=$("#som");
  trilha=musica;musica.loop=true;musica.volume=.35;som.hidden=false;
  som.onclick=async()=>{
    if(!musica.paused)musica.pause();
    else try{await musica.play()}catch{aviso("Música indisponível")}
  };
  for(let event of ["play","pause","error"])musica.addEventListener(event,()=>som.setAttribute("aria-pressed",!musica.paused&&!musica.error));
}
const frases=["Existem bilhões de estrelas no universo.","Milhões de caminhos que poderíamos ter seguido.","E, entre todas as possibilidades...","Eu encontrei você."];
let timer;
function abertura(n){
  clearTimeout(timer);
  $("#frase").textContent=frases[n];efeito($("#frase"),1100);
  if(n<3)timer=setTimeout(()=>{
    if(!leve())$("#frase").animate([{opacity:1},{opacity:0}],{duration:450});
    timer=setTimeout(()=>abertura(n+1),leve()?0:450);
  },2900);
  else{$("#pular").hidden=true;$("#explorar").hidden=false}
}
$("#pular").onclick=()=>abertura(3);
const descobertas=new Set(ler(key,[]));
let concluido=ler(key+"fim",false);
let grupo=ler(key+"grupo",0),atual,ocupado=false;
const nomes=["Nosso passado","Nosso presente","Nosso futuro"];
const pos=[
 [[10,60],[30,23],[50,48],[78,17],[87,70]],
 [[13,28],[28,73],[54,48],[67,19],[88,58]],
 [[12,67],[31,36],[52,69],[71,40],[88,14]]
];
const campo=$("#campo"),modal=$("dialog");
function svg(tipo,props){
  let e=document.createElementNS("http://www.w3.org/2000/svg",tipo);
  for(const k in props)e.setAttribute(k,props[k]);return e;
}
function abrir(id){
  for(const sec of document.querySelectorAll("section"))sec.hidden=sec.id!==id;
  body.classList.toggle("mapa",id==="mapa");scrollTo(0,0);
}
function linhas(){
  let tela=$("#campo svg");tela.replaceChildren();
  const linha=(a,b,guia)=>tela.append(svg("line",{x1:a[0],y1:a[1],x2:b[0],y2:b[1],pathLength:1,class:guia?"guia":""}));
  let prev;
  pos[grupo].forEach((p,i)=>{
    if(i)linha(pos[grupo][i-1],p,true);
    if(descobertas.has(5*grupo+i)){if(prev)linha(prev,p,false);prev=p}
  });
  $("#progresso").textContent=descobertas.size+" de 15 estrelas";
  const faltam=pos[grupo].filter((_,i)=>!descobertas.has(5*grupo+i)).length;
  $("#dica").textContent=prev&&pos[grupo].every((_,i)=>descobertas.has(5*grupo+i))?
    (descobertas.size===15?"Todas as estrelas descobertas":"Explore outra constelação"):(faltam===1?"Falta 1 estrela aqui":"Faltam "+faltam+" estrelas aqui")+" · Toque para abrir";
  $("#rever").hidden=descobertas.size!==15;
}
function mostrar(g){
  grupo=(g+3)%3;salvar(key+"grupo",grupo);
  $("#nome").textContent=nomes[grupo];efeito($("#nome"));
  $("#pontos").replaceChildren();
  nomes.forEach((nome,i)=>{
    let el=document.createElement("button");
    el.setAttribute("aria-label",nome);el.onclick=()=>mostrar(i);
    if(i===grupo)el.className="atual";$("#pontos").append(el);
  });
  campo.querySelectorAll("button").forEach(e=>e.remove());
  pos[grupo].forEach(([x,y],i)=>{
    const id=grupo*5+i,s=document.createElement("button");
    s.className="estrela";s.setAttribute("aria-label","Estrela "+(id+1));
    s.setAttribute("aria-pressed",descobertas.has(id));s.classList.toggle("vista",descobertas.has(id));
    s.style.cssText="left:"+x+"%;top:"+y+"%;animation-delay:-"+i*.5+"s";
    s.innerHTML="<b></b><small>"+(id+1)+"</small>";s.onclick=()=>lembranca(id,s,x,y);campo.append(s);
  });
  linhas();efeito(campo);
}
function foto(el,src){
  if(!src)return;
  const img=new Image();img.alt=({"nos-3.webp":"Você sorrindo com um livro nas mãos","nos-5.webp":"Seu reflexo no espelho","nos-6.webp":"Seu olhar"})[src.split("/").pop()]||"Nós dois";img.onerror=()=>img.remove();img.src=src;el.prepend(img);
}
async function lembranca(id,s,x,y){
  if(ocupado)return;ocupado=true;atual=s;
  const item=config.estrelas[id];descobertas.add(id);salvar(key,[...descobertas]);
  campo.style.transformOrigin=x+"% "+y+"%";body.classList.add("zoom");
  s.classList.add("vista","acesa");s.setAttribute("aria-pressed","true");linhas();
  $("#mapa").inert=true;
  $("#numero").textContent="Estrela "+String(id+1).padStart(2,"0");
  $("#titulo").textContent=item.titulo;$("#texto").textContent=item.texto;
  $("#foto").replaceChildren();if(item.video){
    const video=document.createElement("video");
    video.controls=true;video.playsInline=true;video.preload="metadata";
    video.setAttribute("aria-label","Nosso vídeo");
    video.src=item.video+"#t=0.01";
    let retomar=false;
    video.onplay=()=>{if(trilha&&!trilha.paused){retomar=true;trilha.pause()}};
    video.onpause=()=>{if(retomar){retomar=false;trilha.play().catch(()=>{})}};
    video.onerror=()=>{
      const link=document.createElement("a");
      link.href=item.video;link.textContent="Abrir o vídeo";link.target="_blank";link.rel="noopener";
      video.replaceWith(link);
    };
    $("#foto").append(video);
  }else foto($("#foto"),item.foto);
  $("#ok").textContent=descobertas.size===15&&!concluido?"Continuar":"Voltar ao céu";
  await espera(620);modal.showModal();modal.scrollTop=0;
}
$("#ok").onclick=$("#fechar").onclick=()=>modal.close();
modal.onclick=e=>{const r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()};
modal.onclose=async()=>{
  $("#foto video")?.pause();$("#foto").replaceChildren();
  body.classList.remove("zoom");atual.classList.remove("acesa");
  await espera(450);$("#mapa").inert=false;ocupado=false;
  if(descobertas.size===15&&!concluido)surpresa();
  else atual.focus({preventScroll:true});
};
$("#seguir").onclick=()=>mostrar(grupo+1);
$("#voltar").onclick=()=>mostrar(grupo-1);
let inicioX;
campo.ontouchstart=e=>inicioX=e.touches[0].clientX;
campo.ontouchend=e=>{
  let dx=e.changedTouches[0].clientX-inicioX;
  if(Math.abs(dx)>55&&!ocupado){e.preventDefault();mostrar(grupo-Math.sign(dx))}
};
$("#explorar").onclick=()=>{
  abrir("mapa");mostrar(grupo);
  if(descobertas.size===15&&!concluido)surpresa();
};
$("#rever").onclick=surpresa;
const alvo=[[50,26],[36,14],[20,14],[8,26],[7,42],[16,58],[31,73],[46,86],[54,86],[69,73],[84,58],[93,42],[92,26],[80,14],[64,14]];
const coracao=$("#coracao"),ouro=$("#ouro"),convite=$("#convite"),leitura=$("#leitura");
async function surpresa(){
  abrir("final");body.classList.add("noite");
  const tela=$("#coracao svg");tela.replaceChildren();coracao.className="";
  leitura.hidden=ouro.hidden=convite.hidden=true;
  const pontos=pos.flat().map(([x,y])=>{let c=svg("circle",{cx:x,cy:y,r:1.15});tela.append(c);return c});
  const base=pos.flat(),start=performance.now();
  function mover(t){
    const k=leve()?1:Math.min(1,Math.max(0,(t-start-500)/3000)),f=k*k*(3-2*k);
    pontos.forEach((c,i)=>{
      const [x,y]=base[i],[a,b]=alvo[i];
      c.setAttribute("cx",x+(a-x)*f+Math.sin(k*Math.PI)*9*Math.cos(i));
      c.setAttribute("cy",y+(b-y)*f+Math.sin(k*Math.PI)*10*Math.sin(i));
    });
    if(k<1)requestAnimationFrame(mover);else revelar();
  }
  requestAnimationFrame(mover);
  async function revelar(){
    const contorno=svg("polygon",{points:alvo.map((p,i)=>p.join(",")+(i===7?" 50,90":"")).join(" "),pathLength:1});
    tela.prepend(contorno);
    if(!leve())contorno.animate([{strokeDasharray:"1",strokeDashoffset:1},{strokeDasharray:"1",strokeDashoffset:0}],{duration:1700});
    await espera(1700);coracao.className="vivo";ouro.hidden=false;
    await espera(2200);if(!ouro.hidden)convite.hidden=false;
  }
}
const fotos=config.estrelas.map(e=>e.foto).filter(Boolean);
const paginas=[
  {texto:"De todas as coisas bonitas que existem no universo, a minha favorita sempre será você."},
  ...config.carta.map((p,i)=>({
    texto:(i===0?config.para+",\n\n":"")+p.texto+(i===config.carta.length-1?"\n\nCom amor,\n"+config.de:""),
    foto:p.foto||fotos[i]
  })),
  {texto:"O nosso universo não termina aqui. Ainda temos infinitas estrelas para descobrir, infinitas memórias para criar e uma vida inteira para amar."},
  {texto:"Se eu pudesse escolher novamente, em qualquer universo, em qualquer vida, ainda escolheria você."}
];
let indice;
async function pagina(n){
  const el=$("#pagina"),fim=n===paginas.length-1;
  $("#continuar").disabled=true;
  if(n&&!leve())await el.animate([{opacity:1},{opacity:0}],{duration:450}).finished;
  indice=n;body.classList.toggle("fim",fim);
  el.textContent=paginas[n].texto;foto(el,paginas[n].foto);
  leitura.hidden=false;efeito(el,1450);scrollTo(0,0);
  $("#continuar").hidden=fim;$("#retornar").hidden=!fim;
  $("#continuar").disabled=false;
  if(fim){concluido=true;salvar(key+"fim",true)}
}
ouro.onclick=async()=>{
  ouro.hidden=convite.hidden=true;body.classList.add("lendo");await espera(950);pagina(0);
};
$("#continuar").onclick=()=>pagina(indice+1);
$("#retornar").onclick=()=>{
  body.classList.remove("noite","lendo","fim");abrir("mapa");mostrar(grupo);
};
abertura(descobertas.size?3:0);


