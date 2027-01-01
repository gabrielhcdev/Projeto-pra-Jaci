(() => {
 const cfg=window.PROJECT_CONFIG; const $=id=>document.getElementById(id); const KEY='projetoY_progress_v1';
 const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{solved:[],code:{}}}catch{return {solved:[],code:{}}}};
 const save=p=>localStorage.setItem(KEY,JSON.stringify(p)); const progress=load();
 const normalize=s=>(s||'').toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'').trim();
 const date=d=>new Date(d).getTime(); const pad=n=>String(n).padStart(2,'0');
 function countdown(el,target,onDone){if(!el)return;const tick=()=>{let diff=Math.max(0,date(target)-Date.now());let days=Math.floor(diff/86400000);let hours=Math.floor(diff%86400000/3600000);let mins=Math.floor(diff%3600000/60000);let secs=Math.floor(diff%60000/1000);el.textContent=`${pad(days)} : ${pad(hours)} : ${pad(mins)} : ${pad(secs)}`;if(diff===0&&onDone)onDone()};tick();return setInterval(tick,1000)}
 const nextIndex=()=>cfg.challenges.findIndex((c,i)=>!progress.solved.includes(i));
 if($('home-countdown')){const i=nextIndex();if(i<0){$('home-count-label').textContent='Todas as charadas foram concluídas';$('home-countdown').textContent='07 / 07'}else{const c=cfg.challenges[i];$('home-count-label').textContent=`Charada ${i+1} será liberada em`;countdown($('home-countdown'),c.unlockAt)}}
 if(!$('riddle-card'))return;
 let active=-1;
 function render(){const i=nextIndex();$('riddle-card').hidden=true;$('waiting-card').hidden=true;$('finished-card').hidden=true;
  if(i<0){$('finished-card').hidden=false;countdown($('video-countdown'),cfg.videoUnlockAt,()=>{$('video-button').hidden=false});if(Date.now()>=date(cfg.videoUnlockAt))$('video-button').hidden=false;return}
  active=i;const c=cfg.challenges[i];$('chapter-number').textContent=pad(i+1);$('challenge-title').textContent=c.title;
  if(Date.now()<date(c.unlockAt)){$('waiting-card').hidden=false;$('waiting-title').textContent=`A charada ${i+1} ainda está fechada.`;$('waiting-text').textContent='O próximo enigma será liberado no momento indicado. Volte quando o cronômetro chegar ao fim.';countdown($('challenge-countdown'),c.unlockAt,render);return}
  $('riddle-card').hidden=false;$('riddle-text').textContent=c.question;
  const oldImage=$('riddle-photo'); if(oldImage) oldImage.remove();
  if(c.image){const img=document.createElement('img');img.id='riddle-photo';img.className='riddle-photo';img.src=c.image;img.alt='Fotografia de Gabriel e Jaci no primeiro encontro';$('riddle-text').before(img);}
  $('answer').value='';$('feedback').textContent='';$('digit-reveal').hidden=true;
 }
 $('answer-form').addEventListener('submit',e=>{e.preventDefault();if(active<0)return;const c=cfg.challenges[active];if(normalize($('answer').value)!==normalize(c.answer)){$('feedback').textContent='Você errou. Tente novamente.';return}progress.solved.push(active);progress.code[active]=c.digit;save(progress);$('answer-form').hidden=true;$('feedback').textContent='Resposta correta! Anote esse número e guarde-o para a etapa final.';$('revealed-digit').textContent=c.digit;$('digit-reveal').hidden=false});
 $('continue-button').addEventListener('click',()=>{ $('answer-form').hidden=false;render() });
 $('video-button').addEventListener('click',()=>{$('video-button').hidden=true;$('video-lock').hidden=false});
 $('unlock-video').addEventListener('click',()=>{if($('video-password').value===cfg.videoPassword){$('video-lock').hidden=true;const v=$('final-video');v.src=cfg.videoFile;v.hidden=false;v.load()}else $('video-feedback').textContent='Senha incorreta. Confira os números que você recebeu.'});
 render();
})();
