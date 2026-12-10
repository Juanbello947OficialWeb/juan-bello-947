(function(){
  "use strict";
  const KEY="jb947_cookie_consent_v1";
  const GA_ID="G-LDD6TT8MP5";
  let saved=null;
  try{saved=JSON.parse(localStorage.getItem(KEY)||"null")}catch(_){}
  function loadAnalytics(){
    if(window.__jb947AnalyticsLoaded)return;
    window.__jb947AnalyticsLoaded=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments)};
    window.gtag("js",new Date());
    window.gtag("config",GA_ID);
    const s=document.createElement("script");
    s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+GA_ID;
    document.head.appendChild(s);
  }
  function store(analytics){
    const choice={necessary:true,analytics:!!analytics,version:1,updatedAt:new Date().toISOString()};
    try{localStorage.setItem(KEY,JSON.stringify(choice))}catch(_){}
    saved=choice;
    if(choice.analytics)loadAnalytics();
    render();
  }
  function render(){
    const old=document.getElementById("privacy-cookie-banner");if(old)old.remove();
    const oldBtn=document.getElementById("cookie-preferences-button");if(oldBtn)oldBtn.remove();
    const btn=document.createElement("button");btn.id="cookie-preferences-button";btn.type="button";btn.textContent="Configurar cookies";btn.addEventListener("click",()=>show(true));document.body.appendChild(btn);
    if(!saved){show(false)}
  }
  function show(settings){
    const old=document.getElementById("privacy-cookie-banner");if(old)old.remove();
    const box=document.createElement("section");box.id="privacy-cookie-banner";box.setAttribute("role","dialog");box.setAttribute("aria-label","Preferencias de cookies");box.setAttribute("aria-live","polite");
    box.innerHTML='<strong>Tu privacidad importa</strong><p>Usamos almacenamiento necesario para recordar tu elección. Google Analytics solo se activará si aceptas las cookies de analítica. Puedes cambiar tu decisión cuando quieras.</p><div class="actions"><button type="button" class="primary" data-choice="accept">Aceptar todas</button><button type="button" data-choice="reject">Rechazar todas</button><button type="button" data-choice="settings">Configurar</button></div><div id="cookie-settings" '+(settings?'':'hidden')+'><label><input type="checkbox" checked disabled> Necesarias (siempre activas)</label><label><input id="analytics-choice" type="checkbox" '+(saved&&saved.analytics?'checked':'')+'> Analítica (Google Analytics)</label><div class="actions" style="margin-top:10px"><button type="button" class="primary" data-choice="save">Guardar selección</button></div></div>';
    box.addEventListener("click",e=>{const action=e.target&&e.target.dataset&&e.target.dataset.choice;if(action==="accept")store(true);if(action==="reject")store(false);if(action==="settings")show(true);if(action==="save"){const c=box.querySelector("#analytics-choice");store(!!(c&&c.checked))}});
    document.body.appendChild(box);
  }
  if(saved&&saved.analytics)loadAnalytics();
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",render);else render();
})();