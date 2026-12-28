{
// Preencha aqui e o site inteiro passa a usar. WhatsApp só com números: 55 + DDD + número.
const CONTATO={whatsapp:'5599984974815',instagram:'gabrielpitanga.design'};

const ramos={
 hamburgueria:{nome:'Hamburgueria',do:'a minha hamburgueria',f:'#C9150F',n:'#FFEBD2',jeito:'bloco',artes:['Não cabe na boca!','Pede o completo','Minha batata, não!','Terça é dia de dobro!','Pediu, chegou!']},
 pizzaria:{nome:'Pizzaria',do:'a minha pizzaria',f:'#FFB612',n:'#2B0711',jeito:'degrau',artes:['A fome chegou','Duvido parar na primeira!','Não briga, pede meio a meio!','Sextou! Hora de pedir pizza','Hoje ninguém cozinha']},
 acai:{nome:'Açaí',do:'o meu açaí',f:'#9BD12F',n:'#3A0D47',jeito:'bloco vira',artes:['Nesse calor, só açaí salva!','Monta do seu jeito!','Qual o tamanho da sua fome?','Sextou! Com açaí em promoção','Bateu a vontade? A gente leva!']},
 farmacia:{nome:'Farmácia',do:'a minha farmácia',f:'#FFD93B',n:'#7A0713',jeito:'degrau',artes:['Semana da higiene','Aqui tem farmacêutico de verdade','Skincare no precinho','Cantinho do bebê','Tá sem poder sair? A gente leva!']},
 celular:{nome:'Loja de celular',do:'a minha loja de celular',f:'#FF6A13',n:'#2B0711',jeito:'bloco vira',mostra:[0,1,4,5,8],artes:['Seu usado vale na entrada','iPhone 17 Pro, parte 1','iPhone 17 Pro, parte 2','iPhone 17 Pro, parte 3','Quebrou? A gente resolve','Acessórios, parte 1','Acessórios, parte 2','Acessórios, parte 3','Compre sem sair de casa']},
 lane:{nome:'Lane Emporio',artes:['Saiu da brasa!','É dia de picanha','Cortes do balcão','Nossa adega','Churrasco de domingo']}
};
const conj={
 'lane-fotos':{p:'img/lane/',l:[['sacola','Sacola'],['placa','Placa de preço da picanha no balcão'],['bandeja','Etiqueta de carne fresca'],['avental','Avental com a faixa vermelha e bege'],['caixa','Caixa de carne assada'],['prateleira','Placa de preço da mercearia']]},
 'marca-fotos':{p:'img/marca/',l:[['gabo-pc','Gabo no computador'],['cartao','Cartão de visita'],['moletom-e-bone','Moletom e boné'],['copo-e-adesivos','Copo e adesivos'],['letreiro','Letreiro aceso'],['sacolas','Sacolas com a estampa'],['boneco-gabo','Boneco do Gabo']]}
};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

// galerias
$('#faixas').innerHTML=Object.entries(ramos).filter(([k])=>k!='lane').map(([k,r])=>`<article class="faixa ${r.jeito}" id="${k}" style="--f:${r.f};--n:${r.n}"><header><h3>${r.nome}</h3><a href="#contato" data-quero="${r.nome}">Quero um para ${r.do}</a></header><div class="fila" data-ramo="${k}" tabindex="0" role="group" aria-label="Flyers de ${r.nome}"></div></article>`).join('');
$$('[data-ramo]').forEach(el=>{const k=el.dataset.ramo;
 el.innerHTML=(ramos[k].mostra||ramos[k].artes.map((_,i)=>i)).map((i,n)=>[ramos[k].artes[i],i,n]).map(([a,i,n])=>`<button class="peca" data-abrir="${k}" data-i="${i}"><img src="img/tela/${k}-${i+1}.webp" srcset="img/tela/${k}-${i+1}.webp 640w,img/flyers/${k}-${i+1}.webp 1080w" sizes="(max-width:800px) 78vw,${/bloco/.test(ramos[k].jeito)?(n?"24vw":"48vw"):"19vw"}" decoding="async" alt="${ramos[k].nome}: ${a}" width="1080" height="1350" loading="lazy"></button>`).join('');
 conj[k]={nome:ramos[k].nome,l:ramos[k].artes.map((a,i)=>[`img/original/${k}-${i+1}.png`,a])};});
$$('[data-fotos]').forEach(el=>{const k=el.dataset.fotos,c=conj[k];
 el.innerHTML=c.l.slice(1).map(([a,t],i)=>`<button data-abrir="${k}" data-i="${i+1}"><img src="img/tela/${a}.webp" srcset="img/tela/${a}.webp 1360w,${c.p}${a}.webp 2336w" sizes="(max-width:800px) 92vw,54vw" decoding="async" alt="${t}" width="2400" height="1800" loading="lazy"></button>`).join('');});

// fileiras da apresentação: flyer em pé (f) e foto deitada (m)
const tiras=[['f:hamburgueria:0','m:marca-fotos:1','f:acai:0','f:pizzaria:1','m:lane-fotos:1','f:farmacia:2','f:celular:0','m:marca-fotos:4'],['m:marca-fotos:2','f:pizzaria:3','f:farmacia:0','m:marca-fotos:5','f:acai:2','f:lane:0','m:lane-fotos:3','f:celular:4']];
$$('[data-tira]').forEach((el,n)=>el.innerHTML=tiras[n].map(x=>{const [t,k,i]=x.split(':'),a=t=='f'?`${k}-${+i+1}`:conj[k].l[i][0];return `<button tabindex="-1" class="${t}" data-abrir="${k}" data-i="${i}"><img src="img/tela/${a}.webp" alt="" decoding="async"></button>`}).join(''));

// abre as fotos uma por vez, com folga, antes de a rolagem chegar nelas
const abre=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){abre.unobserve(e.target);e.target.loading='eager';e.target.decode().catch(()=>{})}}),{rootMargin:'1400px 0px'});
addEventListener('load',()=>$$('main img').forEach(i=>abre.observe(i)));

// arte ampliada
const ver=$('#ver'),tr=$('#trilho');let at=0,lista=[],origem;
const leg=()=>$('#leg').textContent=`${lista[at][1]} (${at+1} de ${lista.length})`;
const ir=(i,b='smooth')=>{i=Math.max(0,Math.min(lista.length-1,i));tr.scrollTo({left:i*tr.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':b})};
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-abrir]');
 if(b){const c=conj[b.dataset.abrir];origem=b;lista=c.l;at=+b.dataset.i;
  tr.innerHTML=lista.map(([a,t])=>`<figure><img src="${c.p?c.p+a+'.webp':a}" alt="${t}" loading="lazy"></figure>`).join('');
  ver.showModal();ir(at,'instant');leg();}
 const q=e.target.closest('[data-quero]');
 if(q){marcar('oque','Flyer');marcar('ramo',q.dataset.quero);escreve();}
});
tr.addEventListener('scroll',()=>{const i=Math.round(tr.scrollLeft/tr.clientWidth);if(i!=at&&lista[i]){at=i;leg();}});
$('#ant').onclick=()=>ir(at-1);$('#prox').onclick=()=>ir(at+1);$('#fechar').onclick=()=>ver.close();
ver.addEventListener('keydown',e=>{if(e.key=='ArrowRight'){e.preventDefault();ir(at+1)}if(e.key=='ArrowLeft'){e.preventDefault();ir(at-1)}});
ver.addEventListener('close',()=>{tr.innerHTML='';origem?.focus()});

// pedido
const ops=(id,n,l)=>$(id).innerHTML=l.map((t,i)=>`<label><input type="radio" id="${n}-${i}" name="${n}" value="${t}"${i?'':' checked'}><span>${t}</span></label>`).join('');
ops('#o-que','oque',['Flyer','Identidade visual','Criativos']);
ops('#o-ramo','ramo',['Hamburgueria','Pizzaria','Açaí','Farmácia','Loja de celular','Outro ramo']);
const f=$('#pedido');
function marcar(n,v){const e=$$(`[name=${n}]`).find(x=>x.value==v);if(e)e.checked=true}
const texto=()=>{const d=new FormData(f),o={Flyer:'um flyer','Identidade visual':'uma identidade visual',Criativos:'criativos'}[d.get('oque')],
 r={Hamburgueria:'para a minha hamburgueria',Pizzaria:'para a minha pizzaria','Açaí':'para o meu açaí','Farmácia':'para a minha farmácia','Loja de celular':'para a minha loja de celular'}[d.get('ramo')]||'para a minha empresa',n=(d.get('nome')||'').trim();
 return `Oi, Gabriel! Vi o seu site e quero fazer ${o} ${r}${n?', '+n:''}. Como funciona?`};
function escreve(){$('#msg').textContent=texto();$('#aviso').textContent=''}
f.addEventListener('input',escreve);escreve();
if(CONTATO.whatsapp)$('#enviar').textContent='Chamar no WhatsApp';
if(CONTATO.whatsapp){const z=$('#zap');z.href=`https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent('Oi, Gabriel! Vi o seu site e quero fazer um orçamento.')}`;z.hidden=false;
 const fora=new Set();new IntersectionObserver(l=>{l.forEach(x=>fora[x.isIntersecting?'add':'delete'](x.target));z.classList.toggle('some',fora.size>0)}).observe($('#contato'));}
if(CONTATO.instagram){const a=$('#insta');a.href='https://instagram.com/'+CONTATO.instagram;a.hidden=false}
f.addEventListener('submit',async e=>{e.preventDefault();
 if(CONTATO.whatsapp){const a=document.createElement('a');a.href=`https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(texto())}`;a.target='_blank';a.rel='noopener';a.click();return}
 try{await navigator.clipboard.writeText(texto());$('#aviso').textContent='Mensagem copiada'}catch{$('#aviso').textContent='Segure o texto acima para copiar'}});

// olhos do Gabo seguem o ponteiro só quando o contato está na tela
let perto=false;new IntersectionObserver(l=>perto=l[0].isIntersecting).observe($('#contato'));
const pup=$$('.pupila'),olha=(x,y)=>perto&&pup.forEach(p=>{const b=p.closest('svg').getBoundingClientRect(),dx=x-(b.left+b.width/2),dy=y-(b.top+b.height/2),m=Math.hypot(dx,dy)||1,k=Math.min(1,m/260);p.style.transform=`translate(${dx/m*46*k}px,${32+dy/m*12*k}px)`});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 addEventListener('pointermove',e=>olha(e.clientX,e.clientY),{passive:true});
 addEventListener('pointerdown',e=>olha(e.clientX,e.clientY),{passive:true});
}
}
