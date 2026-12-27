'use strict';
const $=id=>document.getElementById(id);
const getCard=year=>POSTALES.find(p=>p.year===Number(year));
const readLocal=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const writeLocal=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}};
let favs=new Set(readLocal('postal-favoritas',[]).map(Number));
let filter='all', activeYear=null, zoom=1, showMarks=true, pickedScene=-1, prevFocus=null, toastTimer;
function notify(msg){const t=$('toast');t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,2800)}
function renderCards(){
 const filtered=POSTALES.filter(p=>filter==='all'||favs.has(p.year)).sort((a,b)=>$('sort').value==='asc'?a.year-b.year:b.year-a.year);
 $('cardGrid').replaceChildren();$('favoriteCount').textContent=favs.size;$('archiveCount').textContent=POSTALES.length+' postales disponibles, de '+Math.min(...POSTALES.map(p=>p.year))+' a '+Math.max(...POSTALES.map(p=>p.year))+'. Seguimos completando sus historias.';
 document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b.dataset.filter===filter);b.setAttribute('aria-pressed',String(b.dataset.filter===filter))});
 if(!filtered.length){const empty=document.createElement('div');empty.className='empty';empty.textContent='Todavía no has guardado ninguna postal favorita. Pulsa el corazón de las que más te gusten.';$('cardGrid').append(empty);return}
 for(const p of filtered){
  const card=document.createElement('article');card.className='postcard';
  card.innerHTML='<button class="card-photo" type="button"><img loading="lazy"></button><div class="card-body"><div class="card-yearline"><p class="card-year"></p><button class="favorite" type="button"></button></div><h3></h3><p class="description"></p><button class="card-open">Ver postal completa</button></div>';
  const photo=card.querySelector('.card-photo'),img=photo.querySelector('img');photo.setAttribute('aria-label','Abrir postal de '+p.year);img.src=p.image;img.alt='Postal de Navidad '+p.year;
  card.querySelector('.card-year').textContent=p.year;card.querySelector('h3').textContent=p.title;card.querySelector('.description').textContent=p.description;
  const f=card.querySelector('.favorite');updateHeart(f,p.year);f.onclick=()=>{toggleFavorite(p.year);renderCards();refreshViewerFav()};
  photo.onclick=()=>openViewer(p.year);card.querySelector('.card-open').onclick=()=>openViewer(p.year);
  $('cardGrid').append(card)
 }
}
function updateHeart(el,year){const selected=favs.has(year);el.textContent=selected?'♥':'♡';el.setAttribute('aria-pressed',String(selected));el.setAttribute('aria-label',(selected?'Quitar de favoritas la postal de ':'Guardar como favorita la postal de ')+year)}
function toggleFavorite(year){if(favs.has(year)){favs.delete(year);notify('Postal retirada de favoritas')}else{favs.add(year);notify('Postal guardada en favoritas')}writeLocal('postal-favoritas',[...favs])}
document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;renderCards()});$('sort').onchange=renderCards;
$('navFav').onclick=()=>{filter='fav';renderCards();$('archivo').scrollIntoView();closeMenu()};
$('randomCard').onclick=()=>openViewer(POSTALES[Math.floor(Math.random()*POSTALES.length)].year);$('openCollage').onclick=()=>openViewer(null);
function closeMenu(){$('mainNav').classList.remove('open');$('menuToggle').setAttribute('aria-expanded','false')}
$('menuToggle').onclick=()=>{const open=$('mainNav').classList.toggle('open');$('menuToggle').setAttribute('aria-expanded',String(open))};$('mainNav').querySelectorAll('a').forEach(a=>a.onclick=closeMenu);
function openViewer(year){
 const p=getCard(year); if(!$('viewer').open){prevFocus=document.activeElement;$('viewer').showModal();document.body.style.overflow='hidden'}
 activeYear=p?.year??null;zoom=1;showMarks=true;pickedScene=-1;$('hotspots').style.display='block';
 $('viewer').classList.toggle('collage',!p);$('viewer').classList.toggle('dense-scenes',!!p&&p.scenes.length>10);$('viewerTag').textContent=p?'NAVIDAD '+p.year:'NUESTRO ÁLBUM';$('viewerTitle').textContent=p?p.title:'El collage de nuestras Navidades';
 $('viewerImage').src=p?.image??'assets/collage.webp';$('viewerImage').alt=p?'Postal original de Navidad '+p.year:'Collage original de las postales familiares';
 $('viewerDesc').textContent=p?.description??'';const intro=$('viewerAuthorIntro');intro.textContent=p?.intro?.trim()||'Jorge añadirá aquí su introducción a esta postal.';intro.classList.toggle('pending',!p?.intro?.trim());$('authorIntroBox').open=!!p?.intro?.trim()&&p.intro.length<350;$('detailInfo').textContent='';$('detailInfo').hidden=true;$('hotspots').replaceChildren();$('detailList').replaceChildren();$('sceneSearch').value='';$('sceneSearchWrap').hidden=!p||p.scenes.length<=10;$('sceneSearchCount').textContent=p?p.scenes.length+' escenas':'';
 $('toggleHotspots').textContent='Ocultar marcas';$('toggleHotspots').setAttribute('aria-pressed','true');
 if(p){
  p.scenes.forEach((s,i)=>{
   const dot=document.createElement('button');dot.className='hotspot';dot.style.left=s.x+'%';dot.style.top=s.y+'%';dot.textContent=String(i+1);dot.setAttribute('aria-label',s.title);dot.title=s.title;dot.onclick=()=>selectScene(i,false);$('hotspots').append(dot);
   const item=document.createElement('button');item.className='detail-item';item.dataset.sceneIndex=i;const n=document.createElement('span');n.textContent=i+1;item.append(n,document.createTextNode(s.title));item.onclick=()=>selectScene(i,true);$('detailList').append(item)
  });
  const sorted=[...POSTALES].sort((a,b)=>a.year-b.year);const index=sorted.findIndex(q=>q.year===p.year);$('prevCard').disabled=index===0;$('nextCard').disabled=index===sorted.length-1;
  refreshViewerFav();
 }
 setZoom(1,false);$('imageScroll').scrollTop=0;$('imageScroll').scrollLeft=0;$('viewer').scrollTop=0;$('closeViewer').focus()
}
function refreshViewerFav(){if(activeYear==null)return;const selected=favs.has(activeYear);$('viewerFav').textContent=selected?'♥ Quitar de favoritas':'♡ Guardar favorita';$('viewerFav').setAttribute('aria-pressed',String(selected))}
$('viewerFav').onclick=()=>{if(activeYear==null)return;toggleFavorite(activeYear);refreshViewerFav();renderCards()};
const normalizeSearch=value=>value.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
$('sceneSearch').addEventListener('input',()=>{
 const p=getCard(activeYear);if(!p)return;
 const q=normalizeSearch($('sceneSearch').value);let count=0;
 [...$('detailList').children].forEach((el,k)=>{const s=p.scenes[k];const match=!q||normalizeSearch(s.title+' '+s.text).includes(q);el.hidden=!match;if(match)count++});
 $('sceneSearchCount').textContent=count===0?'No se encontraron escenas.':count+' de '+p.scenes.length+' escenas';
});
function selectScene(i,fromList){const p=getCard(activeYear);if(!p||!p.scenes[i])return;const scene=p.scenes[i];pickedScene=i;if(!showMarks){showMarks=true;applyMarks()}
 [...$('hotspots').children].forEach((el,k)=>el.classList.toggle('selected',k===i));[...$('detailList').children].forEach((el,k)=>el.classList.toggle('selected',k===i));const info=$('detailInfo');const title=document.createElement('strong');title.textContent=scene.title;const text=document.createElement('p');text.textContent=scene.text;info.replaceChildren(title,text);info.hidden=false;
 if(fromList){if(zoom<1.6)setZoom(1.75,false);const center=()=>{const box=$('imageScroll'),stage=$('imageStage');box.scrollTo({left:stage.offsetWidth*scene.x/100-box.clientWidth/2,top:stage.offsetHeight*scene.y/100-box.clientHeight/2,behavior:'smooth'})};if($('viewerImage').complete){requestAnimationFrame(center)}else{$('viewerImage').addEventListener('load',center,{once:true})}}requestAnimationFrame(()=>info.scrollIntoView({block:'nearest',behavior:'smooth'}));
}
function applyMarks(){$('hotspots').style.display=showMarks?'block':'none';$('toggleHotspots').textContent=showMarks?'Ocultar marcas':'Mostrar marcas';$('toggleHotspots').setAttribute('aria-pressed',String(showMarks))}
$('toggleHotspots').onclick=()=>{showMarks=!showMarks;applyMarks()}; 
function setZoom(value,preserve=true){
 const box=$('imageScroll'),stage=$('imageStage');const oldWidth=stage.offsetWidth||1,oldHeight=stage.offsetHeight||1;
 const px=(box.scrollLeft+box.clientWidth/2)/oldWidth,py=(box.scrollTop+box.clientHeight/2)/oldHeight;
 zoom=Math.min(4,Math.max(1,value));stage.style.width=zoom*100+'%';$('zoomText').textContent=Math.round(zoom*100)+'%';$('zoomOut').disabled=zoom<=1;$('zoomIn').disabled=zoom>=4;
 if(preserve)requestAnimationFrame(()=>{box.scrollLeft=px*stage.offsetWidth-box.clientWidth/2;box.scrollTop=py*stage.offsetHeight-box.clientHeight/2})
}
$('zoomIn').onclick=()=>setZoom(zoom+.5);$('zoomOut').onclick=()=>setZoom(zoom-.5);$('zoomReset').onclick=()=>{setZoom(1,false);$('imageScroll').scrollTo(0,0)};

// Pinch-to-zoom on touch screens, anchored to the point between both fingers.
// Keep ordinary one-finger scrolling and a simple tap on a scene unchanged.
(function enableViewerPinch(){
 const box=$('imageScroll'),stage=$('imageStage');
 let gesture=null,remaining=null;
 const midpoint=touches=>({
  x:(touches[0].clientX+touches[1].clientX)/2,
  y:(touches[0].clientY+touches[1].clientY)/2,
  distance:Math.hypot(touches[0].clientX-touches[1].clientX,touches[0].clientY-touches[1].clientY)
 });
 function begin(touches){
  const m=midpoint(touches),r=stage.getBoundingClientRect();
  if(!r.width||!r.height||m.distance<1)return;
  gesture={zoom,distance:m.distance,x:(m.x-r.left)/r.width,y:(m.y-r.top)/r.height};
  remaining=null;
 }
 function prevent(e){if(e.cancelable)e.preventDefault()}
 function clear(){gesture=null;remaining=null}
 box.addEventListener('touchstart',e=>{
  if(e.touches.length>=2){prevent(e);begin(e.touches)}
 },{passive:false});
 box.addEventListener('touchmove',e=>{
  if(e.touches.length>=2){
   prevent(e);
   if(!gesture)begin(e.touches);
   if(!gesture)return;
   const m=midpoint(e.touches);
   setZoom(gesture.zoom*m.distance/gesture.distance,false);
   const r=stage.getBoundingClientRect();
   box.scrollLeft+=r.left+gesture.x*r.width-m.x;
   box.scrollTop+=r.top+gesture.y*r.height-m.y;
  }else if(remaining&&e.touches.length===1){
   prevent(e);
   const t=e.touches[0];
   box.scrollLeft+=remaining.x-t.clientX;
   box.scrollTop+=remaining.y-t.clientY;
   remaining={x:t.clientX,y:t.clientY};
  }
 },{passive:false});
 box.addEventListener('touchend',e=>{
  if(!gesture&&!remaining)return;
  // Do not turn the end of a pinch into a click on a scene marker.
  prevent(e);
  if(e.touches.length>=2){begin(e.touches);return}
  gesture=null;
  remaining=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;
 },{passive:false});
 box.addEventListener('touchcancel',clear);
 $('viewer').addEventListener('close',clear);
 // Safari also emits proprietary gesture events; prevent page zoom in this viewer.
 box.addEventListener('gesturestart',prevent,{passive:false});
 box.addEventListener('gesturechange',prevent,{passive:false});
 if(navigator.maxTouchPoints>0||'ontouchstart' in window){
  $('viewerTip').textContent='Separa o junta dos dedos para ampliar o reducir la postal. Desliza un dedo para recorrerla.';
 }
})();

$('closeViewer').onclick=()=>$('viewer').close();$('viewer').addEventListener('close',()=>{document.body.style.overflow='';if(prevFocus?.isConnected)prevFocus.focus();activeYear=null});
$('viewer').addEventListener('click',e=>{if(e.target===$('viewer')){const r=$('viewer').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('viewer').close()}});
function shiftCard(offset){if(activeYear===null)return;const a=[...POSTALES].sort((x,y)=>x.year-y.year);const p=a[a.findIndex(q=>q.year===activeYear)+offset];if(p)openViewer(p.year)}
$('prevCard').onclick=()=>shiftCard(-1);$('nextCard').onclick=()=>shiftCard(1);
function initCompare(){
 const sorted=[...POSTALES].sort((a,b)=>a.year-b.year);
 for(const id of ['yearA','yearB'])for(const p of sorted){const option=document.createElement('option');option.value=p.year;option.textContent=p.year;$(id).append(option)}
 $('yearA').value=sorted[0].year;$('yearB').value=sorted.at(-1).year;
 $('yearA').onchange=$('yearB').onchange=renderCompare;
 $('compareA').onclick=()=>openViewer($('yearA').value);$('compareB').onclick=()=>openViewer($('yearB').value);renderCompare()
}
function renderCompare(){for(const side of ['A','B']){const p=getCard($('year'+side).value);const b=$('compare'+side),img=b.querySelector('img');img.src=p.image;img.alt='Postal de Navidad '+p.year;b.setAttribute('aria-label','Ampliar postal de '+p.year)}
 const diff=Math.abs(Number($('yearA').value)-Number($('yearB').value));$('compareCaption').textContent=diff?diff+' años de distancia, la misma tradición.':'Has seleccionado la misma Navidad. Prueba a cambiar uno de los años.'}
let challenge=0,solved=false,completed=false,score=0,attempt=0;
function renderGame(){
 const q=RETOS[challenge];solved=false;completed=false;attempt=0;$('gameCount').textContent='RETO '+(challenge+1)+' DE '+RETOS.length;$('gameTitle').textContent='Navidad de '+q.year;$('gamePrompt').textContent=q.prompt;$('gameFeedback').textContent='';$('gameFeedback').className='';$('gameHint').hidden=false;$('gameNext').hidden=true;$('gameRestart').hidden=true;$('gameTarget').hidden=true;$('gamePhoto').src=getCard(q.year).image;$('gamePhoto').alt='Postal de Navidad '+q.year+', busca el detalle indicado';
 const target=$('gameTarget');target.style.left=q.x+'%';target.style.top=q.y+'%';target.style.width=q.rx*2+'%';target.style.height=q.ry*2+'%';target.querySelector('span').textContent='✓'
}
$('gameImage').onclick=e=>{if(solved||completed)return;const q=RETOS[challenge],r=$('gamePhoto').getBoundingClientRect(),x=100*(e.clientX-r.left)/r.width,y=100*(e.clientY-r.top)/r.height;attempt++;
 if(Math.abs(x-q.x)<=q.rx&&Math.abs(y-q.y)<=q.ry){solved=true;score++;showAnswer(true)}else{$('gameFeedback').className='';$('gameFeedback').textContent=attempt>1?'No es ahí. Mira bien o pide una pista.':'¡Casi! Prueba en otra parte de la postal.'}
};
function showAnswer(success){$('gameTarget').hidden=false;$('gameTarget').querySelector('span').textContent=success?'✓':'✦';$('gameFeedback').className=success?'success':'';$('gameFeedback').textContent=success?'¡Lo has encontrado!':'Aquí estaba el detalle.';$('gameHint').hidden=true;if(challenge<RETOS.length-1){$('gameNext').hidden=false}else{completed=true;$('gameTitle').textContent='¡Recorrido completado!';$('gamePrompt').textContent='Has encontrado '+score+' de '+RETOS.length+' detalles.';$('gameRestart').hidden=false}}
$('gameHint').onclick=()=>{if(solved||completed)return;if($('gameHint').textContent==='Mostrar solución'){solved=true;showAnswer(false);return}$('gameFeedback').className='';$('gameFeedback').textContent=RETOS[challenge].hint;$('gameHint').textContent='Mostrar solución'};
$('gameNext').onclick=()=>{challenge++;$('gameHint').textContent='Dame una pista';renderGame()};$('gameRestart').onclick=()=>{challenge=0;score=0;$('gameHint').textContent='Dame una pista';renderGame()};
let meaningIndex=0,meaningScore=0,meaningAnswered=false,meaningQuestions=ANECDOTAS;
function initMeaningYears(){
 const years=[...new Set(ANECDOTAS.map(q=>q.year).filter(Boolean))].sort((a,b)=>a-b);
 for(const year of years){const opt=document.createElement('option');opt.value=year;opt.textContent='Navidad '+year;$('meaningYear').append(opt)}
 $('meaningYear').onchange=()=>{meaningQuestions=$('meaningYear').value==='all'?ANECDOTAS:ANECDOTAS.filter(q=>q.year===Number($('meaningYear').value));meaningScore=0;meaningIndex=0;renderMeaning()};
}
function renderMeaning(){
 const q=meaningQuestions[meaningIndex];meaningAnswered=false;
 $('meaningCount').textContent=(q.year?'NAVIDAD '+q.year+' · ':'')+'PREGUNTA '+(meaningIndex+1)+' DE '+meaningQuestions.length;$('meaningViewScene').hidden=true;
 $('meaningQuestion').textContent=q.question;
 $('meaningStoryTitle').textContent='La historia detrás del dibujo';
 $('meaningFeedback').textContent='Elige una respuesta para descubrir la anécdota que inspiró la caricatura.';
 $('meaningNext').hidden=true;$('meaningRestart').hidden=true;
 $('meaningOptions').replaceChildren();$('meaningOptions').classList.remove('answered');
 q.options.forEach((option,i)=>{
  const button=document.createElement('button');button.type='button';button.className='meaning-option';
  const letter=document.createElement('span');letter.className='meaning-letter';letter.textContent=String.fromCharCode(65+i);
  const label=document.createElement('span');label.textContent=option;
  button.append(letter,label);button.onclick=()=>answerMeaning(i);$('meaningOptions').append(button)
 })
}
function answerMeaning(index){
 if(meaningAnswered)return;meaningAnswered=true;
 const q=meaningQuestions[meaningIndex];const success=index===q.correct;if(success)meaningScore++;
 $('meaningOptions').classList.add('answered');
 [...$('meaningOptions').children].forEach((el,i)=>{
  el.disabled=true;if(i===q.correct){el.classList.add('correct');el.setAttribute('aria-label',q.options[i]+' (respuesta correcta)')}
  else if(i===index){el.classList.add('incorrect');el.setAttribute('aria-label',q.options[i]+' (respuesta incorrecta)')}
 });
 $('meaningStoryTitle').textContent=success?'¡Exacto!':'La respuesta es…';
 $('meaningFeedback').textContent=q.explanation;
 $('meaningViewScene').hidden=!(q.year&&q.sceneTitle&&getCard(q.year)?.scenes.some(s=>s.title===q.sceneTitle));
 if(meaningIndex<meaningQuestions.length-1){$('meaningNext').hidden=false}
 else{$('meaningRestart').hidden=false;if(meaningQuestions.length>1){$('meaningCount').textContent='ACIERTOS: '+meaningScore+' DE '+meaningQuestions.length}}
}
$('meaningViewScene').onclick=()=>{const q=meaningQuestions[meaningIndex],p=getCard(q.year);if(!p)return;const i=p.scenes.findIndex(s=>s.title===q.sceneTitle);if(i<0)return;openViewer(p.year);selectScene(i,true)};
$('meaningNext').onclick=()=>{meaningIndex++;renderMeaning();$('meaningOptions').querySelector('button').focus()};
$('meaningRestart').onclick=()=>{meaningIndex=0;meaningScore=0;renderMeaning();$('meaningOptions').querySelector('button').focus()};
renderCards();initCompare();renderGame();initMeaningYears();renderMeaning();
