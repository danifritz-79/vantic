// Kreisdiagramm «Alles hängt zusammen» auf der Workshops-Seite (Apache ECharts, lokal eingebunden)
(function () {
  var el = document.getElementById('zusammenhang');
  if (!el || !window.echarts) return;

  var GROUPS = {
    S: { n: 'Strategie und Technologie', c: '#33383D' },
    O: { n: 'Organisation und Prozesse', c: '#0F3D2E' },
    L: { n: 'Mensch und Kultur: Führung', c: '#C99A2E' },
    B: { n: 'Mensch und Kultur: Führung und Teams', c: '#A87A0A' },
    T: { n: 'Mensch und Kultur: Teams', c: '#E2B04A' },
    X: { n: 'Offen für jedes Thema', c: '#8A9096' }
  };
  // [Name, Gruppe, Art] Art: W = Workshop, S = Skill
  var NODES = [
    ['KI-Blitzlicht', 'S', 'W'], ['KI-Werkstatt', 'S', 'W'], ['SWOT-Analyse', 'S', 'S'], ['KI-Sprint', 'S', 'W'], ['Value Proposition Canvas', 'S', 'S'], ['Umsetzungs-Check', 'S', 'W'],
    ['Strategy Co-Creation Canvas', 'S', 'S'], ['Strategie-Review', 'S', 'W'], ['Business Model Canvas', 'S', 'S'],
    ['Organisations-Perspektive', 'O', 'W'], ['Ecosystem Canvas', 'O', 'S'], ['Organisationswerkstatt', 'O', 'W'], ['KI-Jobprofil-Designer', 'O', 'S'], ['Organisations-Review', 'O', 'W'],
    ['Führen im hybriden Team', 'L', 'W'], ['Leadership Check-in', 'L', 'S'], ['Kompetenz- und Entwicklungswerkstatt', 'L', 'W'], ['Leadership-Sparring', 'L', 'W'],
    ['Einflusskreis', 'B', 'W'], ['Mensch-KI-Teamvertrag', 'B', 'W'], ['Psychologische Sicherheit', 'B', 'W'],
    ['Sorgen und Chancen', 'T', 'W'], ['Team-Puls', 'T', 'S'], ['Resilienz-Werkstatt', 'T', 'W'], ['KI-Urteilsvermögen', 'T', 'W'], ['KI-Fortschrittscheck', 'T', 'S'], ['Kulturlabor', 'T', 'W'], ['KI-Kompetenzmodell', 'T', 'S'],
    ['Kreativ-Sparring', 'X', 'W']
  ];
  var LINKS = [
    // Abfolge innerhalb der Linien
    ['KI-Blitzlicht', 'KI-Werkstatt'], ['KI-Werkstatt', 'KI-Sprint'], ['KI-Sprint', 'Umsetzungs-Check'], ['Umsetzungs-Check', 'Strategie-Review'],
    ['Organisations-Perspektive', 'Organisationswerkstatt'], ['Organisationswerkstatt', 'Organisations-Review'], ['Organisations-Perspektive', 'Organisations-Review'],
    ['Sorgen und Chancen', 'Resilienz-Werkstatt'], ['Sorgen und Chancen', 'KI-Urteilsvermögen'], ['Einflusskreis', 'Resilienz-Werkstatt'],
    ['Führen im hybriden Team', 'Mensch-KI-Teamvertrag'], ['Mensch-KI-Teamvertrag', 'Psychologische Sicherheit'],
    ['Leadership Check-in', 'Führen im hybriden Team'], ['Leadership Check-in', 'Leadership-Sparring'], ['Leadership Check-in', 'Kompetenz- und Entwicklungswerkstatt'],
    ['Führen im hybriden Team', 'Kompetenz- und Entwicklungswerkstatt'], ['Führen im hybriden Team', 'Leadership-Sparring'],
    // Brücken zwischen den Linien
    ['KI-Werkstatt', 'Sorgen und Chancen'], ['Organisationswerkstatt', 'Umsetzungs-Check'], ['Strategie-Review', 'Organisations-Review'],
    ['Kulturlabor', 'Psychologische Sicherheit'], ['Kulturlabor', 'Organisationswerkstatt'], ['Mensch-KI-Teamvertrag', 'Organisationswerkstatt'], ['Führen im hybriden Team', 'Organisations-Review'],
    ['Leadership-Sparring', 'Kulturlabor'], ['Leadership-Sparring', 'Psychologische Sicherheit'], ['Leadership-Sparring', 'Resilienz-Werkstatt'],
    ['Kreativ-Sparring', 'KI-Blitzlicht'], ['Kreativ-Sparring', 'Organisations-Perspektive'], ['Kreativ-Sparring', 'Strategie-Review'],
    // Skills im Einsatz
    ['Team-Puls', 'Sorgen und Chancen'], ['Team-Puls', 'KI-Fortschrittscheck'], ['Team-Puls', 'Einflusskreis'],
    ['KI-Kompetenzmodell', 'KI-Blitzlicht'], ['KI-Kompetenzmodell', 'KI-Werkstatt'], ['KI-Kompetenzmodell', 'KI-Sprint'], ['KI-Kompetenzmodell', 'Organisationswerkstatt'], ['KI-Kompetenzmodell', 'Kulturlabor'], ['KI-Kompetenzmodell', 'Kompetenz- und Entwicklungswerkstatt'],
    ['SWOT-Analyse', 'KI-Blitzlicht'], ['SWOT-Analyse', 'KI-Werkstatt'], ['Value Proposition Canvas', 'KI-Werkstatt'], ['Value Proposition Canvas', 'KI-Sprint'],
    ['Business Model Canvas', 'Strategie-Review'], ['Business Model Canvas', 'KI-Sprint'], ['Strategy Co-Creation Canvas', 'KI-Sprint'],
    ['Ecosystem Canvas', 'Organisations-Perspektive'], ['Ecosystem Canvas', 'Organisationswerkstatt'],
    ['KI-Jobprofil-Designer', 'Organisationswerkstatt'], ['KI-Jobprofil-Designer', 'KI-Sprint'], ['KI-Jobprofil-Designer', 'Führen im hybriden Team'],
    ['KI-Fortschrittscheck', 'Strategie-Review']
  ];

  // Skills, die auf der Skills-Seite zum Herunterladen bereitstehen
  var ONLINE = ['KI-Fortschrittscheck', 'KI-Kompetenzmodell', 'Leadership Check-in', 'Strategy Co-Creation Canvas'];
  var SHORT = { 'Kompetenz- und Entwicklungswerkstatt': 'Kompetenzwerkstatt', 'Value Proposition Canvas': 'Value Proposition', 'Strategy Co-Creation Canvas': 'Co-Creation Canvas', 'Psychologische Sicherheit': 'Psych. Sicherheit', 'Organisations-Perspektive': 'Org.-Perspektive', 'Organisationswerkstatt': 'Org.-Werkstatt', 'Organisations-Review': 'Org.-Review', 'Führen im hybriden Team': 'Führen hybrid' };
  var cats = Object.keys(GROUPS);
  var legend = document.getElementById('zusammenhang-legende');
  if (legend) legend.innerHTML = cats.map(function (k) {
    return '<span><i style="background:' + GROUPS[k].c + '"></i>' + GROUPS[k].n + '</span>';
  }).join('');

  var chart = echarts.init(el, null, { renderer: 'canvas' });
  function small() { return el.clientWidth < 480; }
  function mid() { return el.clientWidth < 760; }
  function bucket() { return small() ? 0 : (mid() ? 1 : 2); }
  function option() {
    var s = small();
    return {
      backgroundColor: 'transparent',
      tooltip: { show: false },
      series: [{
        type: 'chord', center: ['50%', '50%'], radius: s ? ['86%', '92%'] : (mid() ? ['56%', '61%'] : ['70%', '75%']), padAngle: 1.6, minAngle: 6, clockwise: true,
        categories: cats.map(function (k) { return { name: GROUPS[k].n, itemStyle: { color: GROUPS[k].c } }; }),
        data: NODES.map(function (d) { return { name: d[0], g: d[1], art: d[2], category: cats.indexOf(d[1]), itemStyle: { color: GROUPS[d[1]].c } }; }),
        links: LINKS.map(function (l) { return { source: l[0], target: l[1], value: 1 }; }),
        label: { show: !s, position: 'outside', fontSize: mid() ? 10.5 : 12.5, color: '#14231C', formatter: function (p) { return SHORT[p.name] || p.name; } },
        lineStyle: { color: 'gradient', opacity: 0.32 },
        emphasis: { focus: 'adjacency', lineStyle: { opacity: 0.78 } }
      }]
    };
  }
  chart.setOption(option());

  // Statt eines Tooltips: Angaben zum Bogen in der Seitenleiste
  var info = document.getElementById('zusammenhang-info');
  var DEFAULT = '<small>Noch kein Bogen gewählt.</small>';
  function art(d) { return d.art === 'W' ? 'Workshop, klicken zum Öffnen' : (ONLINE.indexOf(d.name) >= 0 ? 'Skill, klicken für die Skills-Seite' : 'Skill, im Workshop im Einsatz'); }
  if (info) info.innerHTML = DEFAULT;
  chart.on('mouseover', function (p) {
    if (!info) return;
    if (p.dataType === 'node') {
      var n = LINKS.filter(function (l) { return l[0] === p.name || l[1] === p.name; }).length;
      info.innerHTML = '<b>' + p.name + '</b>' + GROUPS[p.data.g].n + '<small>' + art(p.data) + ', ' + n + (n === 1 ? ' Verbindung' : ' Verbindungen') + '</small>';
    } else if (p.dataType === 'edge') {
      info.innerHTML = '<b>' + p.data.source + '</b>und ' + p.data.target;
    }
  });
  chart.on('globalout', function () { if (info) info.innerHTML = DEFAULT; });

  // Klick auf einen Workshop öffnet die passende Karte, Klick auf einen Skill führt zur Skills-Seite
  chart.on('click', function (p) {
    if (p.dataType !== 'node') return;
    if (p.data.art === 'S') { if (ONLINE.indexOf(p.name) >= 0) window.location.href = '../skills/'; return; }
    var cards = document.querySelectorAll('#angebote details.offer-card');
    for (var i = 0; i < cards.length; i++) {
      var t = cards[i].querySelector('.offer-title');
      if (t && t.textContent.trim() === p.name) {
        cards[i].open = true;
        cards[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
        cards[i].querySelector('summary').focus({ preventScroll: true });
        return;
      }
    }
  });

  var w = el.clientWidth, bk = bucket();
  window.addEventListener('resize', function () {
    if (Math.abs(el.clientWidth - w) < 4) return;
    w = el.clientWidth;
    chart.resize();
    var nb = bucket();
    if (nb !== bk) { bk = nb; chart.setOption(option(), true); }
  });
})();
