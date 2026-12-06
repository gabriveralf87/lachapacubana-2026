(() => {
  const bar = document.querySelector('.site-nav');
  const button = bar.querySelector('.site-menu-toggle');
  const page = location.pathname.split('/').pop() || 'index.html';
  bar.querySelectorAll('.site-menu a').forEach(link => {
    if (link.getAttribute('href') === page) link.setAttribute('aria-current', 'page');
  });
  function close() {
    bar.classList.remove('menu-open');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Abrir menú');
  }
  button.addEventListener('click', () => {
    const open = bar.classList.toggle('menu-open');
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  document.addEventListener('click', event => { if (!bar.contains(event.target)) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') { close(); button.focus(); } });
  matchMedia('(max-width:800px)').addEventListener('change', close);
})();


/* Shared bilingual UI. Spanish remains the default; English is opt-in. */
(() => {
  const key='lachapa-language';
  const params=new URLSearchParams(location.search);
  let lang='es';
  try { lang=localStorage.getItem(key)==='en'?'en':'es'; } catch {}
  if(['es','en'].includes(params.get('lang'))) lang=params.get('lang');
  try { localStorage.setItem(key,lang); } catch {}
  const bar=document.querySelector('.site-nav');
  if(!bar)return;
  const picker=document.createElement('button');
  picker.type='button';
  picker.textContent=lang==='en'?'ES · Español':'EN · English';
  picker.setAttribute('aria-label',lang==='en'?'Switch to Spanish':'Cambiar a inglés');
  picker.style.cssText='background:transparent;color:#fff;border:1px solid #ffffff66;border-radius:8px;padding:7px 9px;font:700 13px Arial,sans-serif;white-space:nowrap;cursor:pointer;flex-shrink:0';
  bar.insertBefore(picker,bar.querySelector('.site-menu-toggle'));
  picker.addEventListener('click',()=>{
    const next=lang==='en'?'es':'en';
    try {localStorage.setItem(key,next);}catch{}
    const url=new URL(location.href);url.searchParams.set('lang',next);location.assign(url.href);
  });
  if(lang!=='en')return;
  document.documentElement.lang='en';
  const dict=new Map([["Home","Home"],["Resultados / Calendario","Results / Schedule"],["Finanzas","Finances"],["Sarasota–Bradenton · Temporada 2026","Sarasota–Bradenton · 2026 Season"],["LIGA DE OTOÑO","FALL LEAGUE"],["DE LA CHAPA CUBANA","LA CHAPA CUBANA"],["Seis equipos. Béisbol competitivo. Una comunidad unida por el juego.","Six teams. Competitive baseball. One community united by the game."],["Inicio oficial","Official opening"],["16 OCT 2026","OCT 16, 2026"],["Viernes y sábados · Sarasota–Bradenton","Fridays and Saturdays · Sarasota–Bradenton"],["Los 6 equipos","The 6 teams"],["Temporada oficial 2026.","Official 2026 season."],["Capitán:","Captain:"],["Comité Organizador","Organizing Committee"],["Organización de la Liga de Otoño de La Chapa Cubana Sarasota–Bradenton 2026.","Organizers of the 2026 La Chapa Cubana Fall League, Sarasota–Bradenton."],["Presidente / Organizador","President / Organizer"],["Organizador","Organizer"],["Formato del torneo","Tournament Format"],["De la primera ronda a la Serie Final.","From the first round to the final series."],["01 · PRIMERA RONDA","01 · FIRST ROUND"],["Todos contra todos","Round robin"],["Cada enfrentamiento es una serie de 2 juegos consecutivos de 7 innings. Cada equipo juega 10 partidos. Los mejores 4 avanzan.","Each matchup is a doubleheader of two 7-inning games. Each team plays 10 games. The top 4 advance."],["Segunda ronda","Second round"],["Nuevo round robin entre los cuatro clasificados. Cada enfrentamiento vuelve a ser una serie de 2 juegos. Los mejores 2 avanzan.","A new round robin among the four qualifying teams. Each matchup is again a two-game series. The top 2 advance."],["Los dos finalistas disputan una serie al mejor de 3. Cada juego de la final se juega a 9 innings.","The two finalists play a best-of-three series. Each final game is 9 innings."],["Sedes","Venues"],["Campos previstos para la temporada Sarasota–Bradenton.","Fields planned for the Sarasota–Bradenton season."],["Ver en Google Maps ↗","View on Google Maps ↗"],["Documentos Oficiales del Torneo","Official Tournament Documents"],["Reglamentos, calendario, presupuesto y documentación oficial de La Chapa Cubana 2026.","Rules, schedule, budget and official documentation for La Chapa Cubana 2026."],["Calendario del Torneo — 6 Equipos","Tournament Schedule — 6 Teams"],["Formato, fases y calendario oficial","Format, rounds and official schedule"],["Reglas Deportivas del Torneo","Tournament Playing Rules"],["Reglamento deportivo oficial","Official playing rules"],["Disciplina y Sanciones","Discipline and Penalties"],["Reglamento de disciplina y sanciones","Disciplinary rules and penalties"],["Reglamento de Disciplina","Disciplinary Rules"],["Documento oficial de disciplina","Official disciplinary document"],["Política de Transparencia Financiera","Financial Transparency Policy"],["Política financiera de la liga","League financial policy"],["Presupuesto Completo del Torneo","Complete Tournament Budget"],["Presupuesto oficial — 6 equipos","Official budget — 6 teams"],["Reglamento de Arbitraje","Umpiring Rules"],["Reglamento de arbitraje oficial — Otoño 2026","Official umpiring rules — Fall 2026"],["Hoja de Alineación","Lineup Sheet"],["Orden al bate y jugadores de reemplazo","Batting order and substitute players"],["Lista Oficial de Jugadores","Official Player Roster"],["Formulario / lista de jugadores","Player roster form"],["Ver","View"],["Descargar","Download"],["Patrocinadores","Sponsors"],["Gracias por apoyar la Liga de Otoño de La Chapa Cubana Sarasota–Bradenton 2026.","Thank you for supporting the 2026 La Chapa Cubana Fall League in Sarasota–Bradenton."],["Visitar website","Visit website"],["Liga de Otoño de la Chapa Cubana Sarasota–Bradenton 2026","2026 La Chapa Cubana Fall League · Sarasota–Bradenton"],["Liga de Otoño de La Chapa Cubana Sarasota–Bradenton 2026","2026 La Chapa Cubana Fall League · Sarasota–Bradenton"],["Temporada 2026 · Sarasota–Bradenton","2026 Season · Sarasota–Bradenton"],["Tabla del Torneo","Tournament Standings"],["Pos.","Rank"],["Equipo","Team"],["JJ","GP"],["G","W"],["P","L"],["RF","RS"],["RC","RA"],["DIF","DIFF"],["Cargando Google Sheet…","Loading Google Sheet…"],["Próximas Jornadas","Upcoming Games"],["Este espacio se llenará automáticamente después del sorteo.","This section updates automatically after the draw."],["Calendario Oficial 2026","Official 2026 Schedule"],["Fecha · Equipos · Juego 1 · Juego 2 · Terreno · Árbitro","Date · Teams · Game 1 · Game 2 · Field · Umpire"],["Esperando los juegos oficiales en Google Sheet.","Waiting for official games in Google Sheet."],["Calendario / Resultados","Schedule / Results"],["Cada jornada es un enfrentamiento de dos juegos consecutivos.","Each matchup consists of two consecutive games."],["Cargando resultados…","Loading results…"],["Empate pendiente de resolución","Tie pending resolution"],["Oficial","Official"],["Amistoso","Exhibition"],["Visitante","Away"],["Home Club","Home"],["Pospuesto","Postponed"],["Por jugar","Upcoming"],["Árbitro:","Umpire:"],["Por asignar","To be assigned"],["Terreno TBD","Field TBD"],["Todavía no hay resultados.","No results yet."],["Los juegos aparecerán aquí cuando se añadan al Google Sheet.","Games will appear here when added to Google Sheet."],["No se pudo leer el Google Sheet.","Could not read Google Sheet."],["Google Sheet no está disponible públicamente.","Google Sheet is not publicly available."],["TRANSPARENCIA FINANCIERA · 2026","FINANCIAL TRANSPARENCY · 2026"],["Ingresos, gastos, presupuesto y premios de la Liga de Otoño de La Chapa Cubana Sarasota–Bradenton 2026.","Income, expenses, budget and prizes for the 2026 La Chapa Cubana Fall League in Sarasota–Bradenton."],["Cargando datos desde Google Sheet…","Loading data from Google Sheet…"],["Dinero recogido","Funds Collected"],["Fecha, fuente, concepto y monto recibido.","Date, source, description and amount received."],["Presupuesto proyectado","Projected Budget"],["Gastos previstos, presupuesto operacional y fondos destinados a premios, misceláneas y contingencias.","Expected expenses, operating budget and funds for prizes, miscellaneous expenses and contingencies."],["Gastos realizados","Actual Expenses"],["Detalle de los gastos reales registrados hasta la fecha.","Details of actual expenses recorded to date."],["Esta página se actualiza automáticamente con la información registrada en la pestaña","This page updates automatically with information recorded in the"],["del Google Sheet oficial.","tab of the official Google Sheet."],["TOTAL RECAUDADO","TOTAL COLLECTED"],["TOTAL GASTADO","TOTAL SPENT"],["BALANCE DISPONIBLE","AVAILABLE BALANCE"],["PENDIENTE POR RECAUDAR","OUTSTANDING COLLECTIONS"],["Fecha","Date"],["Equipo / Fuente","Team / Source"],["Concepto","Description"],["Monto","Amount"],["Descripción","Description"],["Cantidad","Quantity"],["Precio Unitario","Unit Price"],["Categoría","Category"],["Sin ingresos registrados.","No income recorded."],["Sin gastos registrados.","No expenses recorded."],["TOTAL GASTOS","TOTAL EXPENSES"],["Estado","Status"],["Proyectado","Projected"],["proyectado","Projected"],["Sin presupuesto registrado.","No budget recorded."],["No se pudieron cargar las finanzas. Verifique el acceso público del Google Sheet.","Could not load finances. Check public access to Google Sheet."],["Menú principal","Main menu"],["Abrir menú","Open menu"],["Cerrar menú","Close menu"],["Reglamento","Rules"],["Premios","Prizes"],["Árbitros","Umpires"],["Pelotas","Baseballs"],["Terrenos","Fields"],["Misceláneas","Miscellaneous"],["Contingencias","Contingencies"],["Inscripción","Registration"],["Patrocinio","Sponsorship"],["Resultados / Calendario | La Chapa Cubana","Results / Schedule | La Chapa Cubana"],["Finanzas | La Chapa Cubana 2026","Finances | La Chapa Cubana 2026"]]);
  dict.set('¡Empieza la segunda ronda!','The second round begins!');
  dict.set('Viernes 11 de diciembre','Friday, December 11');
  dict.set('Sábado 12 de diciembre','Saturday, December 12');
  dict.set('Ver resultados y calendario','View results and schedule');
  dict.set('Ronda 1','Round 1');
  dict.set('Ronda 2','Round 2');
  dict.set('Clasificación de la Ronda 1','Round 1 Standings');
  dict.set('Clasificación de la Ronda 2','Round 2 Standings');
  dict.set('Los cuatro clasificados comienzan con récord de 0–0. La tabla se actualiza con los resultados de las jornadas 6, 7 y 8.','The four qualifiers start with a 0–0 record. Standings update with results from weeks 6, 7, and 8.');
  dict.set('Jornadas 6, 7 y 8','Weeks 6, 7, and 8');
  dict.set('Juegos pendientes','Pending Games');
  dict.set('6:00–10:00 p. m.','6:00–10:00 PM');
  dict.set('En caso de Empate','Tiebreakers');
  dict.set("La clasificación se ordena por porcentaje de victorias en la Ronda 2. Si dos o más equipos terminan empatados, se aplican estos criterios:","Standings are ordered by Round 2 winning percentage. If two or more teams finish tied, these tiebreakers apply:");
  dict.set("Juego directo: mejor porcentaje de victorias en los juegos disputados entre los equipos empatados.","Head-to-head: highest winning percentage in games among the tied teams.");
  dict.set("Diferencial de carreras: mayor diferencia entre las carreras anotadas y las permitidas en esos mismos juegos.","Run differential: greatest difference between runs scored and allowed in those games.");
  dict.set("Carreras permitidas: menor cantidad de carreras permitidas en esos mismos juegos.","Runs allowed: fewest runs allowed in those games.");
  dict.set("Solo se cuentan los juegos oficiales completados de la Ronda 2 entre los equipos empatados. Si un criterio separa a uno o más equipos, se conservan las posiciones ya definidas y se vuelve al juego directo entre los que sigan empatados.","Only completed official Round 2 games among the tied teams count. If a criterion separates one or more teams, keep the places already settled and restart with head-to-head for the teams still tied.");
  dict.set("Si el empate persiste y define un cupo a la final, se jugará un desempate en el terreno si el calendario lo permite. Si no puede disputarse, tendrá prioridad el equipo mejor ubicado al cierre de la Ronda 1. Si también comparten esa posición, se resolverá mediante un sorteo público.","If a tie still determines a finals berth, a playoff game will be played if the schedule allows. Otherwise, the higher Round 1 finisher advances. If those positions are also tied, a public draw decides.");
  dict.set("La tabla es provisional mientras haya juegos pendientes. Los desempates por un cupo que requieran una decisión de la liga se muestran como pendientes.","Standings are provisional while games are pending. Ties for a finals berth that require a league decision are marked pending.");
  function translate(s){
    const trimmed=s.trim();
    let result=dict.get(trimmed);
    if(!result){
      if(/^Juego \d+$/.test(trimmed))result=trimmed.replace('Juego','Game');
      else if(/^Jornada\s+\d+/i.test(trimmed))result=trimmed.replace(/^Jornada/i,'Round').replace(/\benero\b/g,'January').replace(/\bfebrero\b/g,'February').replace(/\bmarzo\b/g,'March').replace(/\babril\b/g,'April').replace(/\bmayo\b/g,'May').replace(/\bjunio\b/g,'June').replace(/\bjulio\b/g,'July').replace(/\bagosto\b/g,'August').replace(/\bseptiembre\b/g,'September').replace(/\boctubre\b/g,'October').replace(/\bnoviembre\b/g,'November').replace(/\bdiciembre\b/g,'December').replace(/Ver calendario\.?/g,'View schedule.');
      else if(/^Abrir .+ en Google Maps$/.test(trimmed))result=trimmed.replace(/^Abrir /,'Open ').replace(/ en Google Maps$/,' in Google Maps');
      else if(/^Ver calendario:/.test(trimmed))result=trimmed.replace(/^Ver calendario:/,'View schedule:');
    }
    return result?s.replace(trimmed,result):s;
  }
  function scan(root){
    if(root.nodeType===3){
      const p=root.parentElement;
      if(!p||p.closest('script,style,textarea,code'))return;
      const next=translate(root.nodeValue);if(next!==root.nodeValue)root.nodeValue=next;
      return;
    }
    if(root.nodeType!==1||root.matches('script,style,textarea,code'))return;
    for(const attr of ['aria-label','title','alt']){
      const val=root.getAttribute(attr);if(val!==null){const next=translate(val);if(next!==val)root.setAttribute(attr,next);}
    }
    for(const child of root.childNodes)scan(child);
  }
  document.title=translate(document.title);
  scan(document.body);
  // Sheet-driven results and finances render asynchronously and refresh periodically.
  new MutationObserver(records=>{
    for(const record of records){
      if(record.type==='childList')for(const node of record.addedNodes)scan(node);
      else scan(record.target);
    }
  }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','alt']});
  for(const link of bar.querySelectorAll('a[href]')){
    const url=new URL(link.href,location.href);if(url.origin===location.origin){url.searchParams.set('lang','en');link.href=url.href;}
  }
  const note=document.querySelector('#documentos .sub');
  if(note)note.append(' Original linked documents may be in Spanish.');
})();
