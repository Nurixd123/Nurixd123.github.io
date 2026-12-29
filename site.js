/* Sprache: gemerkte Wahl, sonst Browser-Sprache (Deutsch, alles andere Englisch) */
(function(){
 var r=document.documentElement,s=null;try{s=localStorage.getItem('mz-l')}catch(e){}
 function set(l,keep){r.dataset.l=l;r.lang=l;document.querySelectorAll('.lg button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===l)});
  document.querySelectorAll('img[data-en]').forEach(function(i){if(!i.dataset.de){i.dataset.de=i.getAttribute('src');i.dataset.ade=i.alt}i.src=l==='en'?i.dataset.en:i.dataset.de;if(i.dataset.aen)i.alt=l==='en'?i.dataset.aen:i.dataset.ade});
  if(keep)try{localStorage.setItem('mz-l',l)}catch(e){}}
 set(s==='de'||s==='en'?s:/^de/i.test(navigator.language||'de')?'de':'en');
 document.querySelectorAll('.lg button').forEach(function(b){b.onclick=function(){set(b.dataset.v,1)}});
})();
