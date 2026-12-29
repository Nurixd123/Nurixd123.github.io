/* Sprache: gemerkte Wahl, sonst Browser-Sprache (Deutsch, alles andere Englisch) */
(function(){
 var r=document.documentElement,s=null;try{s=localStorage.getItem('mz-l')}catch(e){}
 function set(l,keep){r.dataset.l=l;r.lang=l;document.querySelectorAll('.lg button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===l)});
  document.querySelectorAll('img[data-en]').forEach(function(i){if(!i.dataset.de){i.dataset.de=i.getAttribute('src');i.dataset.ade=i.alt}i.src=l==='en'?i.dataset.en:i.dataset.de;if(i.dataset.aen)i.alt=l==='en'?i.dataset.aen:i.dataset.ade});
  if(keep)try{localStorage.setItem('mz-l',l)}catch(e){}}
 set(s==='de'||s==='en'?s:/^de/i.test(navigator.language||'de')?'de':'en');
 document.querySelectorAll('.lg button').forEach(function(b){b.onclick=function(){set(b.dataset.v,1)}});
 /* Support: Adresse kopieren, sonst zum Kopieren markieren */
 var c=document.getElementById('cp');if(c)c.onclick=function(){
  var a=document.getElementById('adr'),t=document.getElementById('cpt'),h=t.dataset.h||(t.dataset.h=t.innerHTML),en=r.dataset.l==='en';
  function say(x){t.textContent=x;clearTimeout(c._t);c._t=setTimeout(function(){t.innerHTML=h},2200)}
  function ok(){say(en?'Copied':'Kopiert')}
  function alt(){var g=getSelection(),k=document.createRange();k.selectNodeContents(a);g.removeAllRanges();g.addRange(k);var y=0;try{y=document.execCommand('copy')}catch(e){}y?ok():say(en?'Selected, now copy':'Markiert, jetzt kopieren')}
  if(navigator.clipboard&&isSecureContext)navigator.clipboard.writeText(a.textContent).then(ok,alt);else alt()};
})();
