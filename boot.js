/* Carga el contenido editable (data.json, editado por el CMS) con respaldo
   offline en window.CLAC (data.js). Permite registrar callbacks con onClac(). */
(function(){
  window.__clacCbs = window.__clacCbs || [];
  window.__clacReady = false;
  window.onClac = function(cb){
    if(window.__clacReady){ cb(); } else { window.__clacCbs.push(cb); }
  };
  function go(){
    window.__clacReady = true;
    window.__clacCbs.forEach(function(c){ try{c();}catch(e){console.error(e);} });
    window.__clacCbs = [];
  }
  // file:// no permite fetch; usamos directamente el respaldo data.js
  if(location.protocol === "file:"){ go(); return; }
  fetch("data.json", {cache:"no-store"})
    .then(function(r){ return r.ok ? r.json() : Promise.reject(); })
    .then(function(d){ if(d && d.site) window.CLAC = d; })
    .catch(function(){ /* mantiene window.CLAC de data.js */ })
    .then(go);
})();
