/* Nido app UI builders — rebuilt from the real Nido screens. Sample data = the app's demo property (Hotel Casa Demo). */
(function () {
  const P = {
    grid: '<rect x="3.5" y="3.5" width="7" height="9" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="5" rx="1.5"/><rect x="13.5" y="11.5" width="7" height="9" rx="1.5"/><rect x="3.5" y="15.5" width="7" height="5" rx="1.5"/>',
    home: '<path d="M3.5 10.2 12 3.5l8.5 6.7V19a1.5 1.5 0 0 1-1.5 1.5h-4v-6h-6v6H5A1.5 1.5 0 0 1 3.5 19z"/>',
    bed: '<path d="M3 19.5v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M5 10.5V6.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4M3 16.5h18M12 4.5v6"/>',
    moon: '<path d="M12.5 3.5a6.5 6.5 0 0 0 8 8 8.5 8.5 0 1 1-8-8z"/><path d="M18.5 3v4M20.5 5h-4"/>',
    stamp: '<path d="M5 21h14M6.5 13.5h11a2 2 0 0 1 2 2V18H4.5v-2.5a2 2 0 0 1 2-2zM14 13.5v-4c0-1.5 1-1.6 1-3.5a3 3 0 0 0-6 0c0 1.9 1 2 1 3.5v4"/>',
    bell: '<path d="M6 8.5a6 6 0 0 1 12 0c0 6.5 2.5 8.5 2.5 8.5h-17S6 15 6 8.5M10.3 20.5a2 2 0 0 0 3.4 0"/>',
    cal: '<rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M8 3v3M16 3v3M3.5 9.5h17M8 13.5h.01M12 13.5h.01M16 13.5h.01M8 17h.01M12 17h.01"/>',
    contact: '<rect x="4" y="4.5" width="16" height="16" rx="2.5"/><path d="M9 3v2.5M15 3v2.5"/><circle cx="12" cy="11.5" r="2.7"/><path d="M7.5 20.5c.6-2.3 2.4-3.5 4.5-3.5s3.9 1.2 4.5 3.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.4 3.2-5.5 6.5-5.5s5.9 2.1 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14.8c1.7.8 2.7 2.6 3 5.2"/>',
    idcard: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.5-1.4 1.6-2 3-2s2.5.6 3 2M14.5 10h4M14.5 14h3"/>',
    cash: '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.4"/><path d="M6 12h.01M18 12h.01"/>',
    clip: '<rect x="8.5" y="2.5" width="7" height="4" rx="1"/><path d="M15.5 4.5h2a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2h2M9 14l2 2 4-4"/>',
    store: '<path d="M4 9.5 5.5 4h13L20 9.5M4 9.5v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-10M4 9.5c0 1.7 1.3 2.5 2.7 2.5S9.3 11.2 9.3 9.5c0 1.7 1.3 2.5 2.7 2.5s2.7-.8 2.7-2.5c0 1.7 1.3 2.5 2.6 2.5S20 11.2 20 9.5M9.5 20.5v-4.5h5v4.5"/>',
    chart: '<path d="M3.5 3.5v17h17M7.5 15l3.5-4 3 2.5 5-6"/>',
    sliders: '<path d="M20 7h-9M14 17H4"/><circle cx="7" cy="7" r="2.8"/><circle cx="17" cy="17" r="2.8"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    cloud: '<path d="M17.5 19H8a5 5 0 1 1 .9-9.9A6 6 0 0 1 20.4 11a4 4 0 0 1-2.9 8z"/>',
    hand: '<path d="M18 11V6.5a1.5 1.5 0 0 0-3 0V11M15 10.5V4.5a1.5 1.5 0 0 0-3 0v6M12 10V5.5a1.5 1.5 0 0 0-3 0V14M18 8.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1.5a7 7 0 0 1-5.6-2.8L4 15.5a1.6 1.6 0 0 1 2.5-2L9 16"/>',
    lang: '<path d="M4 5.5h8M8 3.5v2M5.5 5.5c.8 3.3 3.2 5.8 6 7M10.5 5.5c-.8 3.8-3.4 6.8-6.5 8.2M12.5 20.5l4-9.5 4 9.5M13.8 17.5h5.4"/>',
    logout: '<path d="M9.5 20.5h-4a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h4M15.5 16.5l4.5-4.5-4.5-4.5M20 12H9"/>',
    chevR: '<path d="m9.5 6 6 6-6 6"/>', chevD: '<path d="m6.5 9.5 5.5 5.5 5.5-5.5"/>',
    dl: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M4.5 20h15"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    checkc: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.3 2.4 2.4 4.6-4.9"/>',
    print: '<path d="M7 8.5V3.5h10v5M7 17.5H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="7" y="14" width="10" height="7" rx="1"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6M9 9h2"/>',
    wallet: '<path d="M19 7.5V6a2 2 0 0 0-2-2H5.5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2H19a2 2 0 0 0 2-2v-2.5"/><path d="M21 10.5h-4.5a2 2 0 0 0 0 4H21zM3.5 8h15"/>',
    key: '<circle cx="8" cy="15" r="4.5"/><path d="m11.2 11.8 8.8-8.8M17 6l2.5 2.5M14.5 8.5l2 2"/>',
    camera: '<path d="M14.5 4.5h-5L7.5 7H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2.5z"/><circle cx="12" cy="13" r="3.5"/>',
    send: '<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5-7.5-4z"/>',
  };
  const I = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
  const GLYPH = '<svg viewBox="15 24 70 50" aria-hidden="true"><path fill="currentColor" d="M82.74 43.78Q80.63 55.69 71.36 63.46Q62.1 71.23 50 71.23Q37.9 71.23 28.64 63.46Q19.37 55.69 17.26 43.78Q17.24 43.66 17.24 43.53Q17.24 43.41 17.27 43.29Q17.3 43.17 17.35 43.06Q17.4 42.94 17.47 42.84Q17.54 42.74 17.62 42.66Q17.71 42.57 17.82 42.51Q17.92 42.44 18.04 42.4Q18.15 42.35 18.27 42.33Q18.37 42.31 18.47 42.31Q18.57 42.31 18.68 42.32Q18.78 42.34 18.87 42.37Q18.97 42.4 19.06 42.45Q19.15 42.49 19.23 42.55Q19.31 42.61 19.38 42.69Q19.45 42.76 19.51 42.84Q19.57 42.92 19.62 43.02Q23.03 50.08 31.33 54.42Q39.72 58.82 50 58.82Q60.28 58.82 68.67 54.42Q76.97 50.08 80.38 43.02Q80.44 42.9 80.51 42.81Q80.59 42.71 80.68 42.63Q80.77 42.54 80.88 42.48Q80.98 42.42 81.1 42.38Q81.22 42.34 81.34 42.32Q81.46 42.3 81.58 42.31Q81.71 42.32 81.82 42.35Q81.94 42.38 82.05 42.43Q82.15 42.48 82.23 42.54Q82.31 42.6 82.38 42.67Q82.46 42.74 82.52 42.82Q82.58 42.9 82.62 42.99Q82.67 43.08 82.7 43.18Q82.73 43.27 82.75 43.37Q82.76 43.48 82.76 43.58Q82.76 43.68 82.74 43.78ZM40.02 38.76C43.64 29.79 52.39 24.88 59.56 27.77C66.72 30.67 69.6 40.28 65.98 49.24C65.32 50.88 64.49 52.38 63.53 53.72Q57.29 56.07 50 56.07Q45.04 56.07 40.56 54.98C38.05 50.63 37.68 44.56 40.02 38.76Z"/></svg>';

  const RAIL = [['grid', 'home', 'bed', 'moon', 'stamp', 'bell'], ['cal'], ['contact', 'users'], ['idcard'], ['cash'], ['clip'], ['store'], ['chart'], ['sliders']];

  function shell(inner, active) {
    const rail = RAIL.map(g => `<div class="grp">${g.map(n => `<span class="ri${n === active ? ' on' : ''}" data-ri="${n}">${I(n)}</span>`).join('')}</div>`).join('');
    return `<div class="nx-shell">
      <div class="nx-rail"><div class="nx-logo"><span>${GLYPH}</span></div>${rail}</div>
      <span class="nx-collapse">${I('chevR')}</span>
      <div class="nx-top">
        <div class="nx-search">${I('search')}<span>Buscar</span><span class="k"><kbd>⌘</kbd><kbd>K</kbd></span></div>
        <span class="nx-online">${I('cloud')}En línea</span>
        <span class="ic">${I('hand')}</span><span class="ic">${I('lang')}</span>
        <span class="prop">Hotel Casa Demo</span>
        <span class="out">${I('logout')}Cerrar sesión</span>
      </div>
      <div class="nx-main">${inner}</div></div>`;
  }

  // Registros (SIRE + TRA) — rows as in the app
  const RG = [
    ['1022', 'SIRE · entrada', '03/12/2026', 'Isabella Rossi', 'Enviado a SIRE por Nido. Código: —', 'Aceptado por Migración Colombia', 'new'],
    ['1022', 'Tarjeta de registro (TRA)', '03/12/2026', 'Isabella Rossi', 'Enviado a TRA por Nido. Código: 70403', 'Aceptado por MinCIT', 'new'],
    ['1001', 'SIRE · entrada', '02/12/2026', 'James Carter', 'Enviado a SIRE por Nido. Código: —', 'Aceptado por Migración Colombia'],
    ['1003', 'SIRE · entrada', '02/12/2026', 'Sophie Martin', 'Enviado a SIRE por Nido. Código: —', 'Aceptado por Migración Colombia'],
    ['1000', 'Tarjeta de registro (TRA)', '03/12/2026', 'Andrés Gutiérrez Mora', 'Enviado a TRA por Nido. Código: 70401', 'Aceptado por MinCIT'],
    ['1005', 'SIRE · entrada', '02/12/2026', 'Lucas Fernández', 'Enviado a SIRE por Nido. Código: —', 'Aceptado por Migración Colombia'],
    ['1001', 'Tarjeta de registro (TRA)', '03/12/2026', 'James Carter', 'Enviado a TRA por Nido. Código: 70402', 'Aceptado por MinCIT'],
  ];
  function registros(o = {}) {
    const rows = RG.map((r, i) => `<div class="rg-tr${r[6] ? ' nw' : ''}" data-row="${i}"><span class="rg-cb"></span>
      <span><span class="a">${r[0]}</span><small>${r[1]} · ${r[2]}</small></span>
      <span><span class="a">${r[3]}</span><small class="rg-msg">${r[6] && o.pending ? 'Pendiente de envío' : r[4]}</small></span>
      <span class="rg-st">${r[6] ? `<span class="nx-chip a st-p">Por enviar</span><span class="nx-chip b st-s">Enviando…</span>` : ''}<span class="nx-chip g st-ok">${r[5]}</span></span></div>`).join('');
    return `<div class="nx-screen rg">
      <div class="rg-head"><div><h1>Registros</h1><p class="lead">Lo que esta propiedad debe reportar a SIRE (Migración Colombia) y TRA (MinCIT).</p></div>
        <div class="acts"><span class="nx-btn">${I('dl')}Exportar borrador SIRE</span><span class="nx-btn">${I('dl')}Exportar borrador TRA</span></div></div>
      <div class="rg-day">Día 03/12/2026 <span class="nx-chip g"><span class="rg-n1">7</span>&nbsp;radicados</span></div>
      <div class="rg-note">Nido envía solo a Migración Colombia y MinCIT los registros de SIRE y TRA que deja cada entrada o salida desde hoy (modo Automático).</div>
      <div class="rg-tabs"><span>Por enviar&nbsp;·&nbsp;<i class="rg-c0" style="font-style:normal">0</i></span><span>Enviando&nbsp;·&nbsp;<i class="rg-c1" style="font-style:normal">0</i></span><span class="on">Radicados&nbsp;·&nbsp;<i class="rg-c2" style="font-style:normal">7</i></span><span>Descartados&nbsp;·&nbsp;0</span><span>Todos&nbsp;·&nbsp;<i class="rg-c3" style="font-style:normal">7</i></span></div>
      <div class="nx-card rg-table"><div class="rg-tr h"><span class="rg-cb"></span><span>Reserva</span><span>Huésped y registro</span><span>Estado</span></div><div class="rg-body">${rows}</div></div>
    </div>`;
  }

  // Folio — line items exactly as the app's demo folio
  const FO = [
    ['Noche 2026-12-02', '02/12/2026 · Cargo · Alojamiento', 361345],
    ['Impuesto', '02/12/2026 · Alojamiento · IVA 19%', 68655],
    ['Cena en el restaurante — 2 personas', '03/12/2026 · Cargo · Alimentos y bebidas', 80672],
    ['Impuesto', '03/12/2026 · Alimentos y bebidas · IVA 19%', 15328],
    ['Minibar — agua, cerveza y snacks', '03/12/2026 · Cargo · Alimentos y bebidas', 31933],
    ['Impuesto', '03/12/2026 · Alimentos y bebidas · IVA 19%', 6067],
    ['Lavandería express', '03/12/2026 · Cargo · Otros', 37815],
    ['Impuesto', '03/12/2026 · Otros · IVA 19%', 7185],
  ];
  const cop = n => (n < 0 ? '-' : '') + '$ ' + Math.abs(Math.round(n)).toLocaleString('es-CO').replace(/,/g, '.');
  function folio() {
    const items = FO.map((f, i) => `<div class="fo-li" data-li="${i}"><span><span class="t">${f[0]}</span><small>${f[1]}</small></span><span class="m num">${cop(f[2])}</span></div>`).join('')
      + `<div class="fo-li pay" data-li="8"><span><span class="t">Pago</span><small>03/12/2026 · Datáfono</small><span class="nx-chip b">Entrega contable: pendiente</span></span><span class="m num">-$ 609.000</span></div>`;
    return `<div class="nx-screen fo">
      <div class="fo-head"><div><h1>Folio</h1><p class="lead">Isabella Rossi · Reserva 1022 · Hab. 201 · 02/12 – 03/12/2026</p></div></div>
      <div class="nx-card fo-card">
        <div class="fo-sum"><div><small>Cargos</small><b class="num fo-v0">$ 609.000</b></div><div><small>Pagado</small><b class="num fo-v1">$ 609.000</b></div><div><small>Reembolsado</small><b class="num">$ 0</b></div><div><small>Saldo a favor</small><b class="num">$ 0</b></div></div>
        <div class="fo-acts"><span class="nx-btn pri">Solicitar reembolso</span><span class="nx-btn fo-fact">Facturar</span><span class="nx-btn">Más ${I('chevD')}</span><span class="sp"></span><span class="nx-btn">${I('print')}Imprimir ${I('chevD')}</span><span class="nx-btn">${I('mail')}Enviar por correo</span></div>
        <div class="fo-clip"><div class="fo-list">${items}</div></div>
      </div></div>`;
  }

  // Check-in wizard
  const STEPS = [['users', 'Huéspedes', 'Isabella Rossi'], ['doc', 'Registro y firma', 'Firmado'], ['bed', 'Habitación', 'Hab. 201'], ['wallet', 'Pago', 'Al salir'], ['key', 'Confirmar', 'Llave entregada']];
  const ROWS = [['Nacionalidad', 'Italia'], ['Fecha de nacimiento', '11/12/1990'], ['Sexo', 'Femenino'], ['Ciudad de residencia', 'Milán'], ['Ciudad de procedencia', 'Bogotá'], ['Correo electrónico', 'i****i@example.com'], ['Teléfono', '****4567']];
  function checkin() {
    const steps = STEPS.map((s, i) => `<div class="ck-st" data-st="${i}"><span class="ck-tile"><span class="fill"></span>${I(s[0])}<span class="ok">${I('check')}</span></span><span class="lb">${s[1]}<small>${s[2]}</small></span></div>`).join('');
    const rows = ROWS.map((r, i) => `<div class="ck-row" data-ck="${i}"><span class="ck-mark"><i></i>${I('check')}</span><span>${r[0]} · <span class="v">${r[1]}</span></span><b class="c">Cambiar</b></div>`).join('');
    return `<div class="ck">
      <div class="ck-side"><h2>Check-in</h2><div class="who">Isabella Rossi · 1022</div><div class="ck-steps">${steps}</div>
        <div class="ck-prog"><div class="r"><span>Progreso</span><span class="num ck-pct">0%</span></div><div class="ck-bar"><i></i></div></div></div>
      <div class="ck-body"><div class="ck-in">
        <h4>Antes del check-in</h4><div class="d">Confirma cada punto con el huésped antes de entregarle la habitación.</div>
        <div class="ck-ok">${I('checkc')}<span><b>Llega antes de la hora de check-in (15:00).</b><small>Confirmado con el huésped</small></span></div>
        <h3>Habitación 201 · Huésped 1 de 1</h3>
        <div class="ck-name">Isabella Rossi <span class="nx-chip b">Titular</span></div><div class="s">De la reserva · Su ficha tiene todo lo que pide la tarjeta de registro.</div>
        <div class="ck-doc"><span>Pasaporte ****2345 · IT</span><span class="v">El documento vence el 2032-06-30.</span><b>Cambiar documento</b></div>
        <div class="ck-list">${rows}</div>
      </div><div class="ck-foot"><span class="nx-btn pri ck-go">Continuar</span></div></div></div>`;
  }

  function toast(kind, title, sub, time = 'ahora') {
    const ic = { inv: ['doc', 'g'], ok: ['checkc', 'g'], send: ['send', 'b'], moon: ['moon', 'b'] }[kind] || ['checkc', 'g'];
    return `<div class="nx-toast"><span class="ti ${ic[1]}">${I(ic[0])}</span><span class="tx"><b>${title}</b><small>${sub}</small></span><time>${time}</time></div>`;
  }
  const CURSOR = '<div class="nx-cursor"><span class="rp"></span><svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 3.2v15.6l4.3-4.1 2.8 6.3 2.6-1.1-2.7-6.2h6z" fill="#0B0F19" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg></div>';

  window.NidoUI = { I, GLYPH, shell, registros, folio, checkin, toast, CURSOR, cop, FO };
})();
