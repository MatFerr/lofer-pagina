(function () {
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
    });
  }
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  var filters = document.getElementById('catalogFilters');
  if (filters) {
    var products = Array.prototype.slice.call(document.querySelectorAll('#catalogo .product'));
    var countEl = document.getElementById('filterCount');
    var emptyEl = document.getElementById('catalogEmpty');
    var resetEl = document.getElementById('filterReset');
    var searchEl = document.getElementById('catalogSearch');
    var clearEl = document.getElementById('searchClear');
    var micEl = document.getElementById('voiceSearch');
    var hintEl = document.getElementById('voiceHint');
    var state = { brand: 'all', category: 'all', query: '' };
    var autoFilters = true;

    var BRANDS = [
      ['mercedes-benz', ['mercedes', 'benz', 'actros', 'axor', 'atego', 'atron']],
      ['scania', ['scania']],
      ['volvo', ['volvo']],
      ['iveco', ['iveco', 'stralis', 'trakker']],
      ['man', ['man', 'tgx', 'tgs', 'tga']],
      ['daf', ['daf']],
      ['volkswagen', ['volkswagen', 'vw', 'constellation', 'meteor']],
      ['universal', ['universal', 'universales']]
    ];
    var CATS = [
      ['motor', ['motor', 'turbo', 'turbocompresor', 'bomba', 'culata', 'piston']],
      ['frenos', ['freno', 'frenos', 'pastilla', 'pastillas', 'disco', 'discos', 'campana']],
      ['suspension', ['suspension', 'amortiguador', 'amortiguadores', 'buje', 'elastico', 'rotula']],
      ['transmision', ['transmision', 'embrague', 'caja', 'cardan', 'diferencial', 'corona']],
      ['filtros', ['filtro', 'filtros']],
      ['electrico', ['electrico', 'bateria', 'alternador', 'faro', 'faros', 'sensor']],
      ['carroceria', ['carroceria', 'optica', 'opticas', 'espejo', 'paragolpe', 'guardabarro']]
    ];
    var STOP = ['repuesto', 'repuestos', 'para', 'de', 'del', 'la', 'el', 'los', 'las', 'un', 'una', 'unos', 'unas', 'y', 'o', 'en', 'con', 'por', 'que', 'necesito', 'busco', 'quiero', 'hay', 'tenes', 'tiene', 'algo', 'algun', 'alguna', 'mi', 'mis', 'me', 'favor', 'precio', 'precios', 'cuanto', 'sale'];

    var norm = function (v) { return String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, ''); };
    var plain = function (v) { return String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };

    var isBrandWord = function (w) {
      for (var i = 0; i < BRANDS.length; i++) { if (BRANDS[i][1].indexOf(w) !== -1) return true; }
      return false;
    };
    var isCatWord = function (w) {
      for (var i = 0; i < CATS.length; i++) { if (CATS[i][1].indexOf(w) !== -1) return true; }
      return false;
    };

    var effectiveTokens = function (text) {
      var raw = plain(text).split(/[^a-z0-9]+/);
      var out = [];
      for (var i = 0; i < raw.length; i++) {
        var w = raw[i];
        if (!w) continue;
        if (STOP.indexOf(w) !== -1) continue;
        if (isBrandWord(w)) continue;
        if (isCatWord(w)) continue;
        out.push(w);
      }
      return out;
    };

    var haystack = function (p) { return norm(p.getAttribute('data-code') + ' ' + p.textContent); };

    var matchesTokens = function (p, tokens) {
      if (!tokens.length) return true;
      var hay = haystack(p);
      for (var i = 0; i < tokens.length; i++) {
        if (hay.indexOf(norm(tokens[i])) === -1) return false;
      }
      return true;
    };

    var countWith = function (brand, category, tokens) {
      var n = 0;
      products.forEach(function (p) {
        var okB = brand === 'all' || p.getAttribute('data-brand') === brand;
        var okC = category === 'all' || p.getAttribute('data-category') === category;
        if (okB && okC && matchesTokens(p, tokens)) n++;
      });
      return n;
    };

    var applyFilters = function () {
      var tokens = effectiveTokens(state.query);
      var shown = 0;
      products.forEach(function (p) {
        var okBrand = state.brand === 'all' || p.getAttribute('data-brand') === state.brand;
        var okCat = state.category === 'all' || p.getAttribute('data-category') === state.category;
        var visible = okBrand && okCat && matchesTokens(p, tokens);
        p.hidden = !visible;
        if (visible) shown++;
      });
      if (countEl) countEl.textContent = shown + (shown === 1 ? ' producto' : ' productos');
      if (emptyEl) emptyEl.hidden = shown !== 0;
      if (resetEl) resetEl.hidden = state.brand === 'all' && state.category === 'all' && !state.query;
    };

    var setHint = function (text, isError) {
      if (!hintEl) return;
      if (!text) { hintEl.hidden = true; hintEl.textContent = ''; hintEl.classList.remove('is-error'); return; }
      hintEl.hidden = false;
      hintEl.textContent = text;
      hintEl.classList.toggle('is-error', !!isError);
    };

    var chipLabel = function (group, value) {
      var el = filters.querySelector('.chips[data-filter-group="' + group + '"] .chip[data-value="' + value + '"]');
      return el ? el.textContent : value;
    };

    var syncChips = function () {
      Array.prototype.forEach.call(filters.querySelectorAll('.chips'), function (group) {
        var key = group.getAttribute('data-filter-group');
        var val = state[key];
        Array.prototype.forEach.call(group.querySelectorAll('.chip'), function (c) {
          var active = c.getAttribute('data-value') === val;
          c.classList.toggle('is-active', active);
          c.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      });
    };

    var detect = function (text) {
      var words = plain(text).split(/[^a-z0-9]+/);
      var brand = null, cat = null, i, j;
      for (i = 0; i < BRANDS.length && !brand; i++) {
        for (j = 0; j < BRANDS[i][1].length; j++) {
          if (words.indexOf(BRANDS[i][1][j]) !== -1) { brand = BRANDS[i][0]; break; }
        }
      }
      for (i = 0; i < CATS.length && !cat; i++) {
        for (j = 0; j < CATS[i][1].length; j++) {
          if (words.indexOf(CATS[i][1][j]) !== -1) { cat = CATS[i][0]; break; }
        }
      }
      return { brand: brand, category: cat };
    };

    var applySearch = function (text) {
      state.query = text;
      if (autoFilters) {
        var det = detect(text);
        var tokens = effectiveTokens(text);
        var b = det.brand || 'all';
        var c = det.category || 'all';
        var combos = [[b, c], [b, 'all'], ['all', c], ['all', 'all']];
        var chosen = null;
        for (var i = 0; i < combos.length; i++) {
          if (countWith(combos[i][0], combos[i][1], tokens) > 0) { chosen = combos[i]; break; }
        }
        if (!chosen) chosen = ['all', 'all'];
        state.brand = chosen[0];
        state.category = chosen[1];
        syncChips();
        if (text && (chosen[0] !== 'all' || chosen[1] !== 'all')) {
          var labels = [];
          if (chosen[0] !== 'all') labels.push(chipLabel('brand', chosen[0]));
          if (chosen[1] !== 'all') labels.push(chipLabel('category', chosen[1]));
          setHint('Filtro aplicado: ' + labels.join(' · '));
        } else {
          setHint('');
        }
      }
      applyFilters();
    };

    var clearAll = function () {
      state.brand = 'all';
      state.category = 'all';
      state.query = '';
      autoFilters = true;
      if (searchEl) searchEl.value = '';
      if (clearEl) clearEl.hidden = true;
      syncChips();
      setHint('');
      applyFilters();
    };

    if (searchEl) {
      searchEl.addEventListener('input', function () {
        if (clearEl) clearEl.hidden = searchEl.value === '';
        applySearch(searchEl.value);
      });
      searchEl.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') clearAll();
      });
    }

    if (clearEl) {
      clearEl.addEventListener('click', function () {
        clearAll();
        if (searchEl) searchEl.focus();
      });
    }

    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (micEl && SR && searchEl) {
      micEl.hidden = false;
      var rec = new SR();
      rec.lang = 'es-AR';
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 1;
      var listening = false;

      var stopListening = function () {
        listening = false;
        micEl.classList.remove('is-listening');
        micEl.setAttribute('aria-pressed', 'false');
      };

      rec.addEventListener('start', function () {
        setHint('Escuchando… decí el repuesto, por ejemplo "pastillas Scania"');
      });

      rec.addEventListener('result', function (ev) {
        var text = '';
        for (var i = ev.resultIndex; i < ev.results.length; i++) {
          text += ev.results[i][0].transcript;
        }
        text = text.trim();
        if (!text) return;
        searchEl.value = text;
        if (clearEl) clearEl.hidden = false;
        autoFilters = true;
        applySearch(text);
      });

      rec.addEventListener('error', function (ev) {
        stopListening();
        var code = ev.error || '';
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          setHint('Permiso de micrófono denegado. Podés buscar escribiendo.', true);
        } else if (code === 'no-speech') {
          setHint('No escuché nada. Probá de nuevo.', true);
        } else if (code === 'audio-capture') {
          setHint('No se detectó micrófono.', true);
        } else {
          setHint('No se pudo usar el micrófono. Buscá escribiendo.', true);
        }
      });

      rec.addEventListener('end', function () { stopListening(); });

      micEl.addEventListener('click', function () {
        if (listening) { try { rec.stop(); } catch (e) {} return; }
        setHint('');
        try {
          rec.start();
          listening = true;
          micEl.classList.add('is-listening');
          micEl.setAttribute('aria-pressed', 'true');
        } catch (e) {
          stopListening();
          setHint('No se pudo iniciar el micrófono.', true);
        }
      });
    }

    filters.addEventListener('click', function (e) {
      var chip = e.target.closest ? e.target.closest('.chip') : null;
      if (!chip || !filters.contains(chip)) return;

      if (chip === resetEl) { clearAll(); return; }

      var group = chip.parentNode.getAttribute('data-filter-group');
      var value = chip.getAttribute('data-value');
      if (!group || !value) return;

      autoFilters = false;
      state[group] = value;
      syncChips();
      setHint('');
      applyFilters();
    });

    applyFilters();
  }

  var form = document.getElementById('quoteForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nombre = form.nombre.value.trim(), telefono = form.telefono.value.trim(), vehiculo = form.vehiculo.value.trim(), mensaje = form.mensaje.value.trim();
      if (!nombre || !telefono || !mensaje) { form.reportValidity(); return; }
      var lineas = ['Hola, quiero cotizar un repuesto.', '', 'Nombre: ' + nombre, 'Teléfono: ' + telefono];
      if (vehiculo) lineas.push('Vehículo: ' + vehiculo);
      lineas.push('', 'Consulta: ' + mensaje);
      window.open('https://wa.me/5491155555555?text=' + encodeURIComponent(lineas.join('\n')), '_blank', 'noopener');
    });
  }
})();
