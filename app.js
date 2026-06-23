/* ============================================================
   II CLAC 2026 — App logic (programa, speakers, countdown)
   ============================================================ */
(function(){
  "use strict";
  var D = {};
  var $ = function(s,el){return (el||document).querySelector(s);};
  var $$ = function(s,el){return Array.prototype.slice.call((el||document).querySelectorAll(s));};

  /* ---------- Country flags ---------- */
  var FLAGS = {
    "Chile":"🇨🇱","Argentina":"🇦🇷","Brasil":"🇧🇷","Colombia":"🇨🇴","México":"🇲🇽",
    "Uruguay":"🇺🇾","Ecuador":"🇪🇨","USA":"🇺🇸","EE.UU.":"🇺🇸","Estados Unidos":"🇺🇸",
    "Canadá":"🇨🇦","Perú":"🇵🇪","España":"🇪🇸"
  };
  function flag(c){return FLAGS[c]||"🌎";}
  // país del expositor a partir de su nombre (para el programa)
  function spkCountry(name){
    if(!name) return null;
    var list=(D.speakers||[]); var nn=name.toLowerCase();
    for(var i=0;i<list.length;i++){ var bare=list[i].name.replace(/^(Dr|Dra|Perf|QF|Psic|Prof)\.?\s*/i,'').toLowerCase(); if(bare && nn.indexOf(bare)>=0) return list[i].country; }
    return null;
  }
  function progFlag(name){ var c=spkCountry((name||'').split('/')[0]); return c?flag(c)+' ':''; }

  /* ---------- Countdown ---------- */
  function countdown(){
    var box = $("#countdown"); if(!box) return;
    var target = new Date("2026-11-12T08:00:00-03:00").getTime();
    function tick(){
      var d = target - Date.now();
      if(d<0){box.innerHTML='<div><b>¡Hoy!</b><small>Bienvenidos</small></div>';return;}
      var days=Math.floor(d/864e5), h=Math.floor(d%864e5/36e5), m=Math.floor(d%36e5/6e4);
      box.innerHTML =
        '<div><b>'+days+'</b><small>Días</small></div>'+
        '<div><b>'+h+'</b><small>Horas</small></div>'+
        '<div><b>'+m+'</b><small>Min</small></div>';
    }
    tick(); setInterval(tick,60000);
  }

  /* ---------- Stats ---------- */
  function stats(){
    var el = $("#stats"); if(!el) return;
    var countries = {}; (D.speakers||[]).forEach(function(s){if(s.country)countries[s.country]=1;});
    var data = [
      [String((D.speakers||[]).length)+"+","Expositores"],
      [String(Object.keys(countries).length),"Países"],
      ["3","Días"],
      ["2","Cursos satélite"]
    ];
    el.innerHTML = data.map(function(x){
      var m=String(x[0]).match(/^(\d+)(\D*)$/);
      var num=m?m[1]:null, suf=m?m[2]:"";
      if(num) return '<div><b class="cup" data-to="'+num+'" data-suf="'+suf+'">0'+suf+'</b><span>'+x[1]+'</span></div>';
      return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>';
    }).join("");
    var ups=$$(".cup",el);
    function run(b){
      if(b.getAttribute("data-started"))return; b.setAttribute("data-started","1");
      var to=+b.getAttribute("data-to"), suf=b.getAttribute("data-suf")||"", steps=34, i=0;
      var iv=setInterval(function(){ i++; var p=i/steps; var e=1-Math.pow(1-p,3); b.textContent=Math.round(e*to)+suf; if(i>=steps){b.textContent=to+suf;clearInterval(iv);} }, 26);
    }
    if("IntersectionObserver" in window){
      var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){run(en.target);io.unobserve(en.target);}});},{threshold:.3});
      ups.forEach(function(b){io.observe(b);});
    }
    setTimeout(function(){ ups.forEach(run); }, 1500);
  }

  /* ---------- Letter ---------- */
  function letter(){
    var el = $("#letter"); if(!el||!D.letter) return;
    var L = D.letter;
    var arr = (L.paragraphs||[]).slice();
    var closing = arr.length>1 ? arr.pop() : "";
    var p0 = arr.shift() || "";
    var lead = p0, rest = "";
    var ci = p0.indexOf("Chile.");
    if(ci>-1){ lead = p0.slice(0,ci+6); rest = p0.slice(ci+6).trim(); }
    var body = (rest?[rest]:[]).concat(arr);
    function aName(t){ return t.replace(/Anestesia Cardiovascular/g,'<span class="accent">$&</span>'); }
    function aHeart(t){ return t.replace(/corazón/g,'<span class="accent">corazón</span>'); }
    var photo = L.photo ?
      '<img class="welcome__photo" src="'+L.photo+'" alt="'+L.author+'" onerror="this.style.display=\'none\'">' : "";
    el.innerHTML =
      '<div class="welcome__intro">'+photo+'<p class="welcome__lead">'+aName(lead)+'</p></div>'+
      '<div class="welcome__body">'+ body.map(function(p){return '<p>'+p+'</p>';}).join("") +'</div>'+
      (closing?'<p class="welcome__closing">'+aHeart(closing)+'</p>':'')+
      '<div class="welcome__sign"><b>'+L.author+'</b>'+
        L.titles.map(function(t){return '<small>'+t+'</small>';}).join("")+
      '</div>'+
      '<blockquote class="welcome__quote"><span class="q">“</span><span>'+aHeart("Latinoamérica se encuentra, y el corazón nos une.")+'</span></blockquote>';
  }

  /* ---------- Program ---------- */
  var PROG = [];
  var DAYS = [];
  var DAYORDER = ["Jueves 12","Viernes 13","Sábado 14"];
  var DAYLABEL = {"Jueves 12":["JUE 12","Precongreso"],"Viernes 13":["VIE 13","Jornada 1"],"Sábado 14":["SÁB 14","Jornada 2"]};
  var curDay;
  var activeJourney = "";
  var savedSessions = [];
  var SAVE_KEY = "clac_saved_sessions";
  var programView = "list";
  var DAYSTORY = {
    "Jueves 12":["Día hands-on","Cursos, talleres y estaciones prácticas para llegar al congreso con habilidades listas para el pabellón.","Foco: práctica guiada · cupos limitados · aprendizaje aplicado"],
    "Viernes 13":["Estado del arte cardiovascular","Módulos paralelos, desayuno con expertos y plenaria conmemorativa para conectar ciencia, comunidad y práctica clínica.","Foco: ejes temáticos · networking · sesiones destacadas"],
    "Sábado 14":["Casos, innovación y cierre científico","Una jornada para profundizar en soporte circulatorio, procedimientos percutáneos, cardiópata no cardíaco y actividades de cierre.","Foco: alta complejidad · decisiones clínicas · cierre social"]
  };
  var JOURNEYS = [
    ["ete","Quiero ETE","Ecocardiografía, TEE y simulación"],
    ["residentes","Soy residente","Sesiones útiles para construir base clínica"],
    ["talleres","Busco hands-on","Talleres y aprendizaje práctico"],
    ["cardiaca","Cirugía cardíaca","Cardiopatías, CEC y perioperatorio"],
    ["investigacion","Investigación","Trabajos, casos y mirada académica"],
    ["imperdibles","No me lo pierdo","Plenarias, networking y destacados"]
  ];

  function startMin(t){
    var m = (t||"").match(/(\d{1,2}):(\d{2})/);
    return m ? parseInt(m[1],10)*60+parseInt(m[2],10) : 9999;
  }

  function buildDayTabs(){
    var el = $("#daytabs"); if(!el) return;
    el.innerHTML = DAYS.map(function(d){
      var lab = DAYLABEL[d]||[d,""];
      return '<button class="daytab'+(d===curDay?' active':'')+'" data-day="'+d+'">'+lab[0]+'<small>'+lab[1]+'</small></button>';
    }).join("");
    $$(".daytab",el).forEach(function(b){
      b.addEventListener("click",function(){curDay=b.getAttribute("data-day");buildDayTabs();renderProgram();});
    });
    renderDayStory();
  }

  function renderDayStory(){
    var el = $("#dayStory"); if(!el) return;
    var s = DAYSTORY[curDay] || [curDay,"Explora las sesiones del día y arma tu recorrido según tus intereses.",""];
    el.innerHTML = '<div><b>'+s[0]+'</b><span>'+s[1]+'</span></div>'+(s[2]?'<small>'+s[2]+'</small>':'');
  }

  function journeyMatch(p,id){
    var text = ((p.title||"")+" "+(p.module||"")+" "+(p.speaker||"")+" "+(p.type||"")).toLowerCase();
    if(id==="ete") return /eco|ete|tee|transesof|3d/.test(text);
    if(id==="residentes") return /bienvenida|moderador|cuidados|eracs|regional|cardiopat|cardiópata|postoperator|workshop|taller/.test(text);
    if(id==="talleres") return p.type==="workshop" || /taller|hands|simulaci/.test(text);
    if(id==="cardiaca") return /card[ií]a|cec|circulatoria|cong[eé]nita|ventr[ií]culo|regional|eracs/.test(text);
    if(id==="investigacion") return /trabajo|investigaci|caso|p[oó]ster|presentaci[oó]n oral/.test(text);
    if(id==="imperdibles") return p.type==="special" || p.type==="highlight" || p.type==="sesion" || /plenaria|ceremonia|c[oó]ctel|fiesta|meet|expertos|asamblea/.test(text);
    return true;
  }

  function renderJourneys(){
    var el = $("#journeys"); if(!el) return;
    el.innerHTML = JOURNEYS.map(function(j){
      return '<button type="button" class="journey'+(activeJourney===j[0]?' active':'')+'" data-journey="'+j[0]+'" aria-pressed="'+(activeJourney===j[0]?'true':'false')+'"><b>'+j[1]+'</b><small>'+j[2]+'</small></button>';
    }).join("") + (activeJourney?'<button type="button" class="journey journey--clear" data-journey="" aria-pressed="false">Ver todo</button>':'');
    $$(".journey",el).forEach(function(b){
      b.addEventListener("click",function(){
        activeJourney = b.getAttribute("data-journey") || "";
        renderJourneys();
        renderProgram();
      });
    });
  }

  function renderViewToggle(){
    var el = $("#programViewToggle"); if(!el) return;
    el.innerHTML =
      '<button type="button" data-view="list" class="'+(programView==="list"?'active':'')+'" aria-pressed="'+(programView==="list"?'true':'false')+'">Vista lista</button>'+
      '<button type="button" data-view="timeline" class="'+(programView==="timeline"?'active':'')+'" aria-pressed="'+(programView==="timeline"?'true':'false')+'">Vista timeline</button>';
    $$("button",el).forEach(function(b){
      b.addEventListener("click",function(){
        programView = b.getAttribute("data-view") || "list";
        renderViewToggle();
        renderProgram();
      });
    });
  }

  function editorialBadges(p){
    var out = [];
    if(journeyMatch(p,"imperdibles")) out.push("Imperdible");
    if(journeyMatch(p,"talleres")) out.push("Hands-on");
    if(journeyMatch(p,"ete")) out.push("ETE");
    if(journeyMatch(p,"investigacion")) out.push("Investigación");
    if(/caso|mesa|discusi/i.test((p.title||"")+" "+(p.type||""))) out.push("Casos");
    if(/residente|becado|bienvenida|moderador|base/i.test((p.title||"")+" "+(p.module||""))) out.push("Para residentes");
    return out.filter(function(x,i,a){return a.indexOf(x)===i;}).slice(0,3);
  }

  function loadSavedSessions(){
    try{
      var raw = localStorage.getItem(SAVE_KEY);
      savedSessions = raw ? JSON.parse(raw).filter(function(i){return PROG[i];}) : [];
    }catch(e){ savedSessions = []; }
  }
  function saveSavedSessions(){
    try{ localStorage.setItem(SAVE_KEY, JSON.stringify(savedSessions)); }catch(e){}
  }
  function isSaved(i){ return savedSessions.indexOf(i) >= 0; }
  function toggleSaved(i){
    var pos = savedSessions.indexOf(i);
    if(pos >= 0) savedSessions.splice(pos,1); else savedSessions.push(i);
    savedSessions.sort(function(a,b){
      var pa=PROG[a], pb=PROG[b];
      return DAYORDER.indexOf(pa.day)-DAYORDER.indexOf(pb.day) || startMin(pa.time)-startMin(pb.time);
    });
    saveSavedSessions();
    renderPlanner();
    renderProgram();
  }
  function renderPlanner(){
    var el = $("#myCongress"); if(!el) return;
    var picked = savedSessions.map(function(i){return PROG[i];}).filter(Boolean);
    if(!picked.length){
      el.innerHTML =
        '<div class="mycongress__empty">'+
          '<span class="mycongress__icon">★</span>'+
          '<div><b>Arma tu congreso</b><span>Guarda sesiones con la estrella y crea tu propia ruta CLAC 2026.</span></div>'+
          '<div class="mycongress__hint"><span>Tip</span><em>Parte por una ruta recomendada o explora por timeline.</em></div>'+
        '</div>';
      return;
    }
    var byDay = {};
    picked.forEach(function(p){ byDay[p.day] = (byDay[p.day]||0)+1; });
    var chips = DAYORDER.filter(function(d){return byDay[d];}).map(function(d){
      return '<span>'+d.replace("Jueves ","Jue ").replace("Viernes ","Vie ").replace("Sábado ","Sáb ")+' · '+byDay[d]+'</span>';
    }).join("");
    var next = picked[0];
    var preview = picked.slice(0,3).map(function(p){
      return '<li><time>'+((p.time||"").replace(/\s+/g," ")||"Horario por confirmar")+'</time><span><b>'+p.title+'</b><small>'+p.day+(p.room?' · '+p.room:'')+'</small></span></li>';
    }).join("");
    var more = picked.length>3 ? '<p class="mycongress__more"><span>+'+(picked.length-3)+'</span> <em>más en tu ruta</em></p>' : "";
    var dayCount = Object.keys(byDay).length;
    el.innerHTML =
      '<div class="mycongress__head"><div><b>Mi congreso</b><span>Tu ruta guardada</span></div><div class="mycongress__days">'+chips+'</div></div>'+
      '<div class="mycongress__stats">'+
        '<span><strong class="mycongress__count">'+picked.length+'</strong><em>sesiones guardadas</em></span>'+
        '<span><strong>'+dayCount+'</strong><em>días con sesiones</em></span>'+
      '</div>'+
      '<p class="mycongress__next"><span>Primer bloque</span><b>'+next.day+' · '+(next.time||"Horario por confirmar")+'</b> · '+next.title+'</p>'+
      '<div class="mycongress__route"><b>Próximas guardadas</b><ol>'+preview+'</ol>'+more+'</div>'+
      '<div class="mycongress__actions">'+
        '<button type="button" id="exportMyCongress">Exportar mi agenda</button>'+
        '<button type="button" id="jumpMyCongress">Ir al programa guardado</button>'+
        '<button type="button" id="clearMyCongress">Limpiar selección</button>'+
      '</div>';
    var ex=$("#exportMyCongress"); if(ex) ex.addEventListener("click",exportSavedCalendar);
    var jp=$("#jumpMyCongress"); if(jp) jp.addEventListener("click",function(){
      curDay = next.day; buildDayTabs(); renderProgram();
      var target = $("#programList") || $("#programa");
      if(target) target.scrollIntoView({behavior:"smooth",block:"start"});
    });
    var cl=$("#clearMyCongress"); if(cl) cl.addEventListener("click",function(){savedSessions=[];saveSavedSessions();renderPlanner();renderProgram();});
  }

  function fillSelect(id, values, label){
    var el = document.getElementById(id); if(!el) return;
    el.innerHTML = '<option value="">'+label+'</option>' +
      values.map(function(v){return '<option value="'+v+'">'+v+'</option>';}).join("");
  }

  function filteredProgramRows(){
    var room = $("#filterRoom").value;
    var mod = $("#filterModule").value;
    var q = ($("#progSearch").value||"").toLowerCase().trim();
    return PROG.filter(function(p){return p.day===curDay;})
      .filter(function(p){return !room || p.room===room;})
      .filter(function(p){return !mod || p.module===mod;})
      .filter(function(p){return !activeJourney || journeyMatch(p,activeJourney);})
      .filter(function(p){return !q || (p.title+" "+p.module+" "+p.room+" "+(p.speaker||"")).toLowerCase().indexOf(q)>=0;})
      .sort(function(a,b){return startMin(a.time)-startMin(b.time);});
  }

  function sessionControls(gi){
    var p = PROG[gi];
    var canCal = p && p.type!=="break" && /\d{1,2}:\d{2}/.test(p.time||"");
    if(!canCal) return "";
    var calBtn = '<button class="ics-btn" data-prog="'+gi+'" title="Agregar a mi calendario con aviso 15 min antes">'+
      '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M12 13v4M10 15h4"/></svg>Agendar</button>';
    var saveBtn = '<button class="save-btn'+(isSaved(gi)?' saved':'')+'" data-save="'+gi+'" aria-pressed="'+(isSaved(gi)?"true":"false")+'" title="'+(isSaved(gi)?"Quitar de mi congreso":"Guardar en mi congreso")+'"><svg viewBox="0 0 24 24"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2 7.5 14 3 9.6l6.2-.9z"/></svg><span>'+(isSaved(gi)?"Guardada":"Guardar")+'</span></button>';
    return '<div class="session__actions">'+saveBtn+calBtn+'</div>';
  }

  function sessionMeta(p){
    var meta = "";
    if(p.module && p.module!=="Global" && p.module!=="Pausa") meta += '<span class="chip">'+p.module+'</span>';
    if(p.room) meta += '<span class="chip chip--room">'+p.room+'</span>';
    editorialBadges(p).forEach(function(b){meta += '<span class="chip chip--exp">'+b+'</span>';});
    return meta;
  }

  function bindProgramActions(root){
    $$(".ics-btn",root).forEach(function(b){
      b.addEventListener("click",function(e){e.stopPropagation();addToCalendar(PROG[+b.getAttribute("data-prog")],b);});
    });
    $$(".save-btn",root).forEach(function(b){
      b.addEventListener("click",function(e){e.stopPropagation();toggleSaved(+b.getAttribute("data-save"));});
    });
  }

  function renderProgram(){
    var list = $("#programList"); if(!list) return;
    var rows = filteredProgramRows();

    if(!rows.length){
      list.innerHTML = '<div class="prog-empty">No hay sesiones para este filtro. Prueba con otro salón o módulo.</div>';
      return;
    }
    if(programView==="timeline"){
      renderTimeline(list,rows);
      bindProgramActions(list);
      return;
    }

    // Group by start time
    var groups = {}, order=[];
    rows.forEach(function(p){
      var k = (p.time||"").split("–")[0].trim() || "Horario por confirmar";
      if(!groups[k]){groups[k]=[];order.push(k);}
      groups[k].push(p);
    });

    list.innerHTML = order.map(function(k){
      var cards = groups[k].map(function(p){
        var tag = "";
        if(p.type==="workshop") tag='<span class="session__tag">Taller</span>';
        else if(p.type==="break") tag='<span class="session__tag" style="color:#9aa7b2">Pausa</span>';
        else if(p.type==="special"||p.type==="highlight"||p.type==="sesion") tag='<span class="session__tag">Destacado</span>';
        else if(p.type==="mesa") tag='<span class="session__tag" style="color:#7d97ae">Mesa</span>';
        var gi = PROG.indexOf(p);
        return '<article class="session" data-type="'+(p.type||"")+'">'+
          '<div class="session__time">'+(p.time||"")+'</div>'+
          '<div class="session__main">'+tag+
            '<div class="session__title">'+p.title+'</div>'+
            (p.speaker?'<div class="session__speaker">'+p.speaker+'</div>':'')+
            '<div class="session__meta">'+sessionMeta(p)+'</div>'+
            sessionControls(gi)+
          '</div></article>';
      }).join("");
      return '<div class="timeslot"><div class="timeslot__head"><span class="dot"></span>'+k+'</div>'+cards+'</div>';
    }).join("");

    bindProgramActions(list);
  }

  function timelineTitle(items){
    if(items.every(function(p){return p.type==="break";})) return "Pausa";
    if(items.some(function(p){return p.type==="workshop";})) return "Bloque hands-on";
    if(items.some(function(p){return p.type==="special" || p.type==="highlight" || p.type==="sesion";})) return "Momento destacado";
    if(items.length>1) return "Elige entre "+items.length+" experiencias";
    return "Sesión científica";
  }
  function renderTimeline(el,rows){
    var groups = {}, order=[];
    rows.forEach(function(p){
      var k = (p.time||"").split("–")[0].trim() || "Horario por confirmar";
      if(!groups[k]){groups[k]=[];order.push(k);}
      groups[k].push(p);
    });
    el.innerHTML = '<div class="timeline">'+order.map(function(k){
      var items = groups[k];
      var saved = items.filter(function(p){return isSaved(PROG.indexOf(p));}).length;
      var cards = items.map(function(p){
        var gi = PROG.indexOf(p);
        return '<article class="timeline-card" data-type="'+(p.type||"")+'">'+
          '<div class="timeline-card__top"><span>'+((p.time||"").replace(/\s+/g," "))+'</span>'+(savedSessions.indexOf(gi)>=0?'<b>Guardada</b>':'')+'</div>'+
          '<h4>'+p.title+'</h4>'+
          (p.speaker?'<p>'+p.speaker+'</p>':'')+
          '<div class="session__meta">'+sessionMeta(p)+'</div>'+
          sessionControls(gi)+
        '</article>';
      }).join("");
      return '<section class="timeline-slot">'+
        '<div class="timeline-slot__mark"><span></span></div>'+
        '<div class="timeline-slot__body">'+
          '<div class="timeline-slot__head"><b>'+k+'</b><div><h3>'+timelineTitle(items)+'</h3><p>'+items.length+' sesión'+(items.length===1?'':'es')+(saved?' · '+saved+' guardada'+(saved===1?'':'s'):'')+'</p></div></div>'+
          '<div class="timeline-grid">'+cards+'</div>'+
        '</div>'+
      '</section>';
    }).join("")+'</div>';
  }

  /* ---------- Agendar (.ics con alarma 15 min) ---------- */
  function pad2(n){return (n<10?"0":"")+n;}
  function dayNumOf(day){var m=(day||"").match(/(\d{1,2})/);return m?parseInt(m[1],10):12;}
  // Santiago de Chile en noviembre = UTC-3 → convertimos a UTC sumando 3 h
  function icsUTC(dayNum,h,m){
    var d=new Date(Date.UTC(2026,10,dayNum,h+3,m,0));
    return d.getUTCFullYear()+pad2(d.getUTCMonth()+1)+pad2(d.getUTCDate())+"T"+pad2(d.getUTCHours())+pad2(d.getUTCMinutes())+"00Z";
  }
  function icsEsc(s){return (s||"").replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n");}
  function eventTimes(p){
    if(!p) return;
    var t=(p.time||"").match(/(\d{1,2}):(\d{2})(?:\s*[–-]\s*(\d{1,2}):(\d{2}))?/);
    if(!t) return null;
    var dn=dayNumOf(p.day), sh=+t[1], sm=+t[2], eh, em;
    if(t[3]){eh=+t[3]; em=+t[4];} else {em=sm+30; eh=sh; if(em>=60){eh+=1;em-=60;}}
    return {dn:dn,sh:sh,sm:sm,eh:eh,em:em};
  }
  function eventLines(p,stamp,uid){
    var t=eventTimes(p); if(!t) return [];
    var loc=(p.room && p.room.indexOf("confirmar")<0) ? p.room+", Hotel Sheraton Santiago" : "Hotel Sheraton Santiago";
    var desc=(p.module && p.module!=="Global" && p.module!=="Pausa" ? p.module+" · " : "")+"II Congreso Latinoamericano de Anestesia Cardiovascular";
    return [
      "BEGIN:VEVENT",
      "UID:"+uid,
      "DTSTAMP:"+stamp,
      "DTSTART:"+icsUTC(t.dn,t.sh,t.sm),
      "DTEND:"+icsUTC(t.dn,t.eh,t.em),
      "SUMMARY:"+icsEsc(p.title),
      "LOCATION:"+icsEsc(loc),
      "DESCRIPTION:"+icsEsc(desc),
      "BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+icsEsc("Recordatorio: "+p.title),"TRIGGER:-PT15M","END:VALARM",
      "END:VEVENT"
    ];
  }
  function downloadIcs(content,name){
    var blob=new Blob([content],{type:"text/calendar;charset=utf-8"});
    var url=URL.createObjectURL(blob);
    var a=document.createElement("a");
    a.href=url;
    a.download=name;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function(){URL.revokeObjectURL(url);},3000);
  }
  function stampNow(){
    var now=new Date();
    return now.getUTCFullYear()+pad2(now.getUTCMonth()+1)+pad2(now.getUTCDate())+"T"+pad2(now.getUTCHours())+pad2(now.getUTCMinutes())+pad2(now.getUTCSeconds())+"Z";
  }
  function addToCalendar(p,btn){
    if(!p) return;
    var stamp=stampNow();
    var uid="clac-"+dayNumOf(p.day)+"-"+startMin(p.time)+"-"+Math.random().toString(36).slice(2,8)+"@anestesiacardiolatam.com";
    var ics=[
      "BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//II CLAC 2026//ES","CALSCALE:GREGORIAN","METHOD:PUBLISH"
    ].concat(eventLines(p,stamp,uid),["END:VCALENDAR"]).join("\r\n");
    downloadIcs(ics,(p.title||"sesion").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").slice(0,40).toLowerCase()+".ics");
    if(btn){var old=btn.innerHTML; btn.classList.add("ics-btn--done"); btn.innerHTML='✓ Agendada'; setTimeout(function(){btn.innerHTML=old;btn.classList.remove("ics-btn--done");},2200);}
  }
  function exportSavedCalendar(){
    var stamp=stampNow(), lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//II CLAC 2026//MI-CONGRESO//ES","CALSCALE:GREGORIAN","METHOD:PUBLISH"];
    savedSessions.forEach(function(i){
      var p=PROG[i]; if(!p) return;
      lines = lines.concat(eventLines(p,stamp,"clac-mi-"+i+"@anestesiacardiolatam.com"));
    });
    lines.push("END:VCALENDAR");
    downloadIcs(lines.join("\r\n"),"mi-congreso-clac-2026.ics");
  }

  function initProgram(){
    if(!PROG.length) return;
    loadSavedSessions();
    buildDayTabs();
    renderJourneys();
    renderPlanner();
    renderViewToggle();
    var rooms = []; var mods = [];
    PROG.forEach(function(p){
      if(p.room && rooms.indexOf(p.room)<0 && p.room.indexOf("confirmar")<0) rooms.push(p.room);
      if(p.module && mods.indexOf(p.module)<0 && ["Global","Pausa","Networking","Plenaria","Social","Institucional"].indexOf(p.module)<0) mods.push(p.module);
    });
    rooms.sort(); mods.sort();
    fillSelect("filterRoom",rooms,"Todos los salones");
    fillSelect("filterModule",mods,"Todos los módulos");
    ["filterRoom","filterModule"].forEach(function(id){document.getElementById(id).addEventListener("change",renderProgram);});
    $("#progSearch").addEventListener("input",debounce(renderProgram,180));
    renderProgram();
  }

  /* ---------- Speakers ---------- */
  var SPK = [];
  // 8 ejes temáticos oficiales (orden del brochure)
  var MODULE_ORDER = [
    "Cuidados postoperatorios",
    "Ecocardiografía avanzada",
    "Cardiopatías congénitas",
    "ERACS",
    "Anestesia regional en cirugía cardíaca",
    "CEC y asistencia circulatoria",
    "Consideraciones anestésicas en procedimientos percutáneos",
    "Anestesia en el cardiópata en cirugía no cardíaca"
  ];

  function avatar(s, cls){
    if(s.photo){
      return '<div class="'+cls+'"><img src="'+s.photo+'" alt="'+s.name+'" loading="lazy" onerror="this.parentNode.textContent=\''+(s.initials||"")+'\'"></div>';
    }
    return '<div class="'+cls+'">'+(s.initials||"")+'</div>';
  }

  function spkModules(s){
    return (s.modules && s.modules.length) ? s.modules : (s.module ? [s.module] : []);
  }

  function matchesFilter(s){
    var q = ($("#spkSearch").value||"").toLowerCase().trim();
    var reg = $("#spkRegion").value;
    if(reg && s.region!==reg) return false;
    if(q && (s.name+" "+(s.institution||"")+" "+(s.country||"")+" "+spkModules(s).join(" ")+" "+(s.talk||"")).toLowerCase().indexOf(q)<0) return false;
    return true;
  }

  function spkCard(s){
    var idx = SPK.indexOf(s);
    var badge = '';
    return '<div class="spk-card" data-i="'+idx+'">'+
      avatar(s,"spk-ava")+
      '<div class="spk-name"><span class="spk-flag">'+flag(s.country)+'</span> '+s.name+'</div>'+
      '<div class="spk-loc">'+(s.city?s.city+", ":"")+(s.country||"")+'</div>'+
      badge+
    '</div>';
  }

  function featuredSpeakers(){
    var items = SPK.filter(function(s){ return s.featured; });
    for(var i=items.length-1;i>0;i--){
      var j = Math.floor(Math.random()*(i+1));
      var tmp = items[i]; items[i] = items[j]; items[j] = tmp;
    }
    return items.slice(0,8);
  }

  function speakerFocus(s){
    if(s.talk) return s.talk;
    var mods = spkModules(s);
    if(mods.length) return mods[0];
    return s.role || "Speaker CLAC 2026";
  }

  function spkFeatureCard(s){
    var idx = SPK.indexOf(s);
    var mods = spkModules(s).slice(0,2);
    return '<article class="spk-feature" data-i="'+idx+'">'+
      '<button class="spk-feature__open" type="button" aria-label="Ver perfil de '+s.name+'">'+
        avatar(s,"spk-feature__ava")+
        '<span class="spk-feature__body">'+
          '<span class="spk-feature__tag">'+(s.region==="Internacional"?"Faculty internacional":"Faculty nacional")+'</span>'+
          '<strong>'+flag(s.country)+' '+s.name+'</strong>'+
          '<span class="spk-feature__loc">'+(s.city?s.city+", ":"")+(s.country||"")+'</span>'+
          '<span class="spk-feature__focus">'+speakerFocus(s)+'</span>'+
          (mods.length?'<span class="spk-feature__mods">'+mods.join(" · ")+'</span>':'')+
        '</span>'+
      '</button>'+
    '</article>';
  }

  function renderSpeakerCarousel(){
    var el = $("#speakerCarousel"); if(!el || !SPK.length) return;
    var items = featuredSpeakers();
    if(!items.length){ el.style.display="none"; return; }
    el.innerHTML =
      '<section class="spk-showcase" aria-label="Speakers destacados">'+
        '<div class="spk-showcase__head">'+
          '<div><span class="eyebrow">Speakers destacados</span><h3>Rostros que marcan la conversación</h3></div>'+
          '<div class="spk-showcase__nav">'+
            '<button type="button" class="spk-showcase__prev" aria-label="Speaker anterior">‹</button>'+
            '<button type="button" class="spk-showcase__next" aria-label="Speaker siguiente">›</button>'+
          '</div>'+
        '</div>'+
        '<div class="spk-showcase__track" tabindex="0">'+items.map(spkFeatureCard).join("")+'</div>'+
        '<div class="spk-showcase__dots" aria-hidden="true">'+items.map(function(_,i){return '<span'+(i===0?' class="active"':'')+'></span>';}).join("")+'</div>'+
      '</section>';
    var track = $(".spk-showcase__track",el);
    var cards = $$(".spk-feature",track);
    var dots = $$(".spk-showcase__dots span",el);
    function cardStep(){ return cards[0] ? cards[0].getBoundingClientRect().width + 14 : 320; }
    function mark(){
      if(!cards.length) return;
      var i = Math.round(track.scrollLeft / cardStep());
      if(i<0) i=0; if(i>=dots.length) i=dots.length-1;
      dots.forEach(function(d,n){d.classList.toggle("active",n===i);});
    }
    function move(dir){
      var step = cardStep();
      var max = track.scrollWidth - track.clientWidth - 4;
      if(dir>0 && track.scrollLeft >= max) track.scrollTo({left:0,behavior:"smooth"});
      else if(dir<0 && track.scrollLeft <= 4) track.scrollTo({left:track.scrollWidth,behavior:"smooth"});
      else track.scrollBy({left:dir*step,behavior:"smooth"});
    }
    $(".spk-showcase__prev",el).addEventListener("click",function(){ move(-1); });
    $(".spk-showcase__next",el).addEventListener("click",function(){ move(1); });
    track.addEventListener("scroll",debounce(mark,80));
    if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches && items.length>1){
      var paused = false;
      var auto = setInterval(function(){ if(!paused) move(1); }, 5200);
      ["mouseenter","focusin","touchstart"].forEach(function(ev){ el.addEventListener(ev,function(){ paused=true; }); });
      ["mouseleave","focusout"].forEach(function(ev){ el.addEventListener(ev,function(){ paused=false; }); });
      document.addEventListener("visibilitychange",function(){ paused = document.hidden; });
    }
    $$(".spk-feature__open",track).forEach(function(b){
      b.addEventListener("click",function(){
        var card = b.closest(".spk-feature");
        openModal(SPK[+card.getAttribute("data-i")]);
      });
    });
  }

  function renderSpeakers(){
    var grid = $("#speakerGrid"); if(!grid) return;
    var selMod = $("#spkModule").value;
    var pool = SPK.filter(matchesFilter);

    // Build ordered list of module groups (+ extras at the end)
    var order = MODULE_ORDER.slice();
    pool.forEach(function(s){ spkModules(s).forEach(function(m){ if(order.indexOf(m)<0) order.push(m); }); });
    if(selMod) order = order.filter(function(m){return m===selMod;});

    var html = "", shown = {};
    order.forEach(function(mod){
      var arr = pool.filter(function(s){ return spkModules(s).indexOf(mod)>=0; });
      if(!arr.length) return;
      arr.forEach(function(s){ shown[SPK.indexOf(s)]=1; });
      html += '<div class="spk-group">'+
        '<h3 class="spk-group__title"><span class="dot"></span>'+mod+' <em>'+arr.length+'</em></h3>'+
        '<div class="spk-grid">'+arr.map(spkCard).join("")+'</div></div>';
    });

    // Speakers without a recognised module (e.g. por confirmar)
    if(!selMod){
      var rest = pool.filter(function(s){ return !shown[SPK.indexOf(s)]; });
      if(rest.length){
        html += '<div class="spk-group">'+
          '<h3 class="spk-group__title"><span class="dot"></span>Otros · módulo por confirmar <em>'+rest.length+'</em></h3>'+
          '<div class="spk-grid">'+rest.map(spkCard).join("")+'</div></div>';
      }
    }

    grid.innerHTML = html || '<div class="prog-empty">No hay expositores para este filtro.</div>';
    $$(".spk-card",grid).forEach(function(c){
      c.addEventListener("click",function(){openModal(SPK[+c.getAttribute("data-i")]);});
    });
  }

  function initSpeakers(){
    if(!SPK.length) return;
    var mods = MODULE_ORDER.slice();
    SPK.forEach(function(s){ spkModules(s).forEach(function(m){ if(mods.indexOf(m)<0) mods.push(m); }); });
    fillSelect("spkModule",mods,"Todos los módulos");
    $("#spkSearch").addEventListener("input",debounce(renderSpeakers,150));
    $("#spkRegion").addEventListener("change",renderSpeakers);
    $("#spkModule").addEventListener("change",renderSpeakers);
    var more=$("#spkMoreWrap"); if(more) more.style.display="none";
    renderSpeakerCarousel();
    renderSpeakers();
  }

  /* ---------- Modal ---------- */
  function openModal(s){
    if(!s) return;
    $("#modalName").textContent = flag(s.country)+" "+s.name;
    $("#modalRole").textContent = (s.role||"")+(s.role&&s.country?" · ":"")+(flag(s.country)+" "+(s.country||""));
    var ava = $("#modalAva");
    ava.innerHTML = s.photo ? '<img src="'+s.photo+'" alt="'+s.name+'" onerror="this.parentNode.textContent=\''+(s.initials||"")+'\'">' : (s.initials||"");
    var rows = [];
    if(s.institution) rows.push(["Institución",s.institution]);
    var mods = spkModules(s);
    if(mods.length) rows.push(["Módulo",mods.join(" · ")]);
    if(s.talk) rows.push(["Presenta",s.talk]);
    if(s.society) rows.push(["Sociedades",s.society]);
    if(s.city||s.country) rows.push(["Origen",(s.city?s.city+", ":"")+(s.country||"")]);
    $("#modalBody").innerHTML = rows.map(function(r){
      return '<div class="modal__row"><b>'+r[0]+'</b><span>'+r[1]+'</span></div>';
    }).join("") || '<p style="color:var(--ink-soft)">Más información próximamente.</p>';
    var m = $("#spkModal"); m.classList.add("open"); m.setAttribute("aria-hidden","false");
    document.body.style.overflow="hidden";
  }
  function closeModal(){
    var m=$("#spkModal"); m.classList.remove("open"); m.setAttribute("aria-hidden","true");
    document.body.style.overflow="";
  }

  /* ---------- Workshops ---------- */
  function workshops(){
    var el=$("#workshops"); if(!el||!D.workshops) return;
    el.innerHTML = D.workshops.map(function(w){
      return '<a class="wk" href="cursos.html"><span class="wk-ic"><img src="'+w.icon+'" alt="" loading="lazy" onerror="this.parentNode.style.display=\'none\'"></span><b>'+w.name+'</b></a>';
    }).join("");
  }

  /* ---------- Courses ---------- */
  function courses(){
    var el=$("#courses"); if(!el||!D.courses) return;
    el.innerHTML = D.courses.map(function(c){
      return '<article class="tcard">'+
        '<div class="tcard__media"><img src="'+(c.logo||c.image)+'" alt="'+c.name+'" loading="lazy" onerror="this.style.display=\'none\'"></div>'+
        '<div class="tcard__b"><h3>'+c.name+'</h3>'+
          '<p>'+(c.highlight||"")+'</p>'+
          '<div class="tcard__meta">'+
            '<span class="chip">'+c.date+'</span>'+
            '<span class="chip chip--room">'+c.duration+'</span>'+
            '<span class="chip chip--room">'+c.spots+'</span>'+
          '</div>'+
        '</div></article>';
    }).join("");
  }

  /* ---------- 8 ejes temáticos ---------- */
  var EJE_ICONS = {
    "Cuidados postoperatorios":'<path d="M3 17v-4h13a4 4 0 014 4v4M3 21v-4M3 13V8m4 1h4l1.5-2"/><circle cx="7.5" cy="6.5" r="1.6"/>',
    "Ecocardiografía avanzada":'<path d="M5 4h11l3 3v6H5z"/><path d="M5 13c2 4 5 6 9 7M8 8h8M8 10.5h5"/>',
    "Cardiopatías congénitas":'<path d="M12 20s-7-4.7-7-10A4 4 0 0112 7a4 4 0 017 3c0 5.3-7 10-7 10z"/>',
    "ERACS":'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3h6v3H9zM8 11l2 2 3-3M8 16h5"/>',
    "Anestesia regional en cirugía cardíaca":'<circle cx="9" cy="6" r="2.4"/><path d="M9 9v8m-3 4l3-4 3 4M14 8l6 6m0-3v3h-3"/>',
    "CEC y asistencia circulatoria":'<path d="M11 18s-6-4-6-8.5A3.5 3.5 0 0111 6a3.5 3.5 0 016 3.5C17 14 11 18 11 18z"/><path d="M15 13h5v5M15 16h3"/>',
    "Consideraciones anestésicas en procedimientos percutáneos":'<path d="M6 21V9a6 6 0 0112 0v3a4 4 0 01-8 0V9"/>',
    "Anestesia en el cardiópata en cirugía no cardíaca":'<path d="M12 19s-6-4-6-8.5A3.5 3.5 0 0112 7a3.5 3.5 0 016 3.5C18 15 12 19 12 19z"/><path d="M3 12h3l1.5-3 2 5 1.5-2H14"/>'
  };
  function ejes(){
    var el=$("#ejesGrid"); if(!el) return;
    el.innerHTML = MODULE_ORDER.map(function(m,i){
      var ic = EJE_ICONS[m]||'';
      return '<button class="eje" data-mod="'+m+'">'+
        '<span class="eje__n">'+(i+1)+'</span>'+
        '<span class="eje__ic"><svg viewBox="0 0 24 24">'+ic+'</svg></span>'+
        '<span class="eje__t">'+m+'</span>'+
      '</button>';
    }).join("");
    $$(".eje",el).forEach(function(b){
      b.addEventListener("click",function(){
        var mod=b.getAttribute("data-mod");
        var sel=$("#spkModule"); if(sel){sel.value=mod; renderSpeakers();}
        var t=document.getElementById("speakers");
        if(t){document.documentElement.style.scrollBehavior="smooth";var y=t.getBoundingClientRect().top+window.scrollY-58;window.scrollTo(0,y);}
      });
    });
  }

  /* ---------- Santiago ---------- */
  function santiago(){
    var el=$("#santiago"); if(!el) return;
    var imgs = [
      ["assets/santiago/teleferico.webp","Cerro San Cristóbal"],
      ["assets/santiago/skyline.webp","Sky Costanera"],
      ["assets/santiago/bicentenario.webp","Parque Bicentenario"],
      ["assets/santiago/andes.webp","Cordillera de los Andes"],
      ["assets/santiago/night.webp","Santiago nocturno"],
      ["assets/santiago/franja-santiago.webp","Santiago urbano"]
    ];
    el.innerHTML = imgs.map(function(x,i){
      return '<figure><span class="num">'+(i+1)+'</span><img src="'+x[0]+'" alt="'+x[1]+'" loading="lazy"><figcaption>'+x[1]+'</figcaption></figure>';
    }).join("");
  }

  /* ---------- Enlaces con apertura programada ---------- */
  function scheduledLinks(){
    $$("[data-open-at][data-href]").forEach(function(a){
      var openAt = new Date(a.getAttribute("data-open-at")).getTime();
      if(!openAt || Date.now() < openAt) return;
      a.href = a.getAttribute("data-href");
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.removeAttribute("aria-disabled");
      a.removeAttribute("tabindex");
      a.classList.remove("sci-url--pending");
      var label = a.querySelector("span");
      if(label) label.textContent = "trabajoslibres.sachile.cl";
    });
  }

  /* ---------- Scroll spy (tab bar + reveal) ---------- */
  function scrollspy(){
    var map = {inicio:"inicio",bienvenida:"inicio",ejes:"programa",programa:"programa",talleres:"speakers",speakers:"speakers",cursos:"speakers",sede:"sede"};
    var secs = $$("section[id]");
    var tabs = $$(".tabbar a[data-tab]");
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          var id = e.target.id, key = map[id]||id;
          tabs.forEach(function(t){t.classList.toggle("active", t.getAttribute("data-tab")===key);});
        }
      });
    },{rootMargin:"-45% 0px -50% 0px"});
    secs.forEach(function(s){io.observe(s);});
  }
  function reveal(){
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});
    },{rootMargin:"0px 0px -8% 0px"});
    $$(".reveal").forEach(function(el){io.observe(el);});
  }

  function debounce(fn,ms){var t;return function(){clearTimeout(t);var a=arguments,c=this;t=setTimeout(function(){fn.apply(c,a);},ms);};}

  /* ---------- Init ---------- */
  window.onClac(function(){
    D = window.CLAC || {};
    PROG = D.program || [];
    DAYS = [];
    PROG.forEach(function(p){ if(DAYS.indexOf(p.day)<0) DAYS.push(p.day); });
    DAYS.sort(function(a,b){return DAYORDER.indexOf(a)-DAYORDER.indexOf(b);});
    curDay = DAYS[0];
    SPK = D.speakers || [];

    countdown(); stats(); letter(); ejes();
    initProgram(); initSpeakers();
    workshops(); courses(); santiago(); scheduledLinks();
    scrollspy(); reveal();
    var mc=$("#modalClose"); if(mc) mc.addEventListener("click",closeModal);
    var mm=$("#spkModal"); if(mm) mm.addEventListener("click",function(e){if(e.target===mm)closeModal();});
    document.addEventListener("keydown",function(e){if(e.key==="Escape")closeModal();});
  });

  // expose for subpages
  window.CLAC_UTIL = {flag:flag, avatar:avatar};
})();
