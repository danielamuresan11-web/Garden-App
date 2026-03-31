// =====================================================
// Garden Estate — App Logic (Real Data Edition)
// =====================================================

(function() {
  'use strict';

  // ---- State ----
  let state = {
    city: 'all',
    rooms: 'all',
    signal: 'all',
    sort: 'score',
    search: '',
    currentView: 'dashboard',
    favorites: JSON.parse(localStorage.getItem('garden_favorites') || '[]'),
    advanced: {
      priceMin: null, priceMax: null, pricePerSqmMax: null,
      areaMin: null, areaMax: null,
      floor: 'all', partitioning: 'all', building: 'all', neighborhood: 'all',
      furnished: false, balcony: false, parking: false, elevator: false,
      recent: false, noDuplicates: false, opportunity: false, belowMarket: false,
    }
  };

  // ---- Init ----
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    populateNeighborhoods();
    bindFilters();
    bindAdvanced();
    bindSearch();
    bindSort();
    bindModal();
    bindNavigation();
    render();
  }

  // ---- SPA Navigation ----
  function bindNavigation() {
    const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', e => {
        e.preventDefault();
        const view = item.dataset.view;
        if (!view) return;
        
        // Update nav active state
        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');
        
        // Update state and layout
        state.currentView = view;
        switchView(view);
      });
    });
  }

  function switchView(viewId) {
    document.querySelectorAll('.view-section').forEach(sec => {
      sec.style.display = 'none';
      sec.classList.remove('active');
    });
    const activeSec = document.getElementById('view-' + viewId);
    if (activeSec) {
      activeSec.style.display = 'block';
      activeSec.classList.add('active');
    }

    // Move Advanced Filters Panel if Search View
    const advFilters = document.getElementById('advancedFilters');
    const toggleBtn = document.getElementById('advancedToggle');
    const filtersRow = document.querySelector('.filters-row');
    const sortBar = document.querySelector('.sort-bar');
    
    if (viewId === 'search') {
      document.getElementById('searchViewFiltersHost').appendChild(advFilters);
      advFilters.classList.add('show');
      if(toggleBtn) toggleBtn.style.display = 'none';
      if(filtersRow) filtersRow.style.display = 'none';
      sortBar.style.display = 'none'; // Sort bar has duplicate in search view
    } else {
      // Put them back to dashboard
      const filtersSection = document.querySelector('.filters-section');
      if (filtersSection) filtersSection.appendChild(advFilters);
      advFilters.classList.remove('show');
      if(toggleBtn) toggleBtn.style.display = 'flex';
      toggleBtn.classList.remove('open');
      if(filtersRow) filtersRow.style.display = 'flex';
      sortBar.style.display = 'flex';
    }

    render();
    
    // Auto-close sidebar on mobile
    if (window.innerWidth <= 768) {
      document.getElementById('sidebar').classList.remove('open');
    }
  }

  // ---- Favorites Logic ----
  function toggleFavorite(id) {
    const idx = state.favorites.indexOf(id);
    if (idx > -1) {
      state.favorites.splice(idx, 1);
    } else {
      state.favorites.push(id);
    }
    localStorage.setItem('garden_favorites', JSON.stringify(state.favorites));
    render();
  }

  // ---- Populate Neighborhoods ----
  function populateNeighborhoods() {
    const sel = document.getElementById('neighborhoodFilter');
    const hoods = [...new Set(LISTINGS.map(l => l.neighborhood))].sort();
    hoods.forEach(h => {
      const opt = document.createElement('option');
      opt.value = h;
      opt.textContent = h;
      sel.appendChild(opt);
    });
  }

  // ---- Pill Filter Binding ----
  function bindFilters() {
    bindPillGroup('cityFilter', val => { state.city = val; render(); });
    bindPillGroup('roomsFilter', val => { state.rooms = val; render(); });
    bindPillGroup('signalFilter', val => { state.signal = val; render(); });
  }

  function bindPillGroup(groupId, onChange) {
    const group = document.getElementById(groupId);
    group.querySelectorAll('.pill').forEach(btn => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        onChange(btn.dataset.value);
      });
    });
  }

  // ---- Advanced Filters ----
  function bindAdvanced() {
    const toggle = document.getElementById('advancedToggle');
    const panel = document.getElementById('advancedFilters');
    toggle.addEventListener('click', () => {
      panel.classList.toggle('show');
      toggle.classList.toggle('open');
    });
    document.getElementById('applyFilters').addEventListener('click', () => { readAdvancedState(); render(); });
    document.getElementById('resetFilters').addEventListener('click', () => { resetAdvanced(); render(); });
  }

  function readAdvancedState() {
    const a = state.advanced;
    a.priceMin = numVal('priceMin');
    a.priceMax = numVal('priceMax');
    a.pricePerSqmMax = numVal('pricePerSqmMax');
    a.areaMin = numVal('areaMin');
    a.areaMax = numVal('areaMax');
    a.floor = document.getElementById('floorFilter').value;
    a.partitioning = document.getElementById('partFilter').value;
    a.building = document.getElementById('buildingFilter').value;
    a.neighborhood = document.getElementById('neighborhoodFilter').value;
    a.furnished = document.getElementById('chkFurnished').checked;
    a.balcony = document.getElementById('chkBalcony').checked;
    a.parking = document.getElementById('chkParking').checked;
    a.elevator = document.getElementById('chkElevator').checked;
    a.recent = document.getElementById('chkRecent').checked;
    a.noDuplicates = document.getElementById('chkNoDuplicates').checked;
    a.opportunity = document.getElementById('chkOpportunity').checked;
    a.belowMarket = document.getElementById('chkBelowMarket').checked;
  }

  function resetAdvanced() {
    ['priceMin','priceMax','pricePerSqmMax','areaMin','areaMax'].forEach(id => {
      document.getElementById(id).value = '';
    });
    ['floorFilter','partFilter','buildingFilter','neighborhoodFilter'].forEach(id => {
      document.getElementById(id).value = 'all';
    });
    ['chkFurnished','chkBalcony','chkParking','chkElevator','chkRecent','chkNoDuplicates','chkOpportunity','chkBelowMarket'].forEach(id => {
      document.getElementById(id).checked = false;
    });
    state.advanced = {
      priceMin: null, priceMax: null, pricePerSqmMax: null,
      areaMin: null, areaMax: null,
      floor: 'all', partitioning: 'all', building: 'all', neighborhood: 'all',
      furnished: false, balcony: false, parking: false, elevator: false,
      recent: false, noDuplicates: false, opportunity: false, belowMarket: false,
    };
  }

  function numVal(id) {
    const v = document.getElementById(id).value;
    return v ? Number(v) : null;
  }

  // ---- Search ----
  function bindSearch() {
    const input = document.getElementById('searchInput');
    let debounce;
    input.addEventListener('input', () => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        state.search = input.value.trim().toLowerCase();
        render();
      }, 200);
    });
  }

  // ---- Sort ----
  function bindSort() {
    document.getElementById('sortSelect').addEventListener('change', e => {
      state.sort = e.target.value;
      render();
    });
  }

  // ---- Filter + Sort Pipeline ----
  function getFilteredListings() {
    let list = [...LISTINGS];

    // Text search
    if (state.search) {
      const s = state.search;
      list = list.filter(l =>
        l.title.toLowerCase().includes(s) ||
        l.neighborhood.toLowerCase().includes(s) ||
        l.city.toLowerCase().includes(s) ||
        l.source.toLowerCase().includes(s) ||
        String(l.rooms).includes(s) ||
        String(l.price).includes(s)
      );
    }

    // City
    if (state.city !== 'all') {
      list = list.filter(l => l.city === state.city);
    }

    // Rooms
    if (state.rooms !== 'all') {
      if (state.rooms === '4') {
        list = list.filter(l => l.rooms >= 4);
      } else {
        list = list.filter(l => l.rooms === Number(state.rooms));
      }
    }

    // Signal
    if (state.signal !== 'all') {
      if (state.signal === 'best') list = list.filter(l => l.opportunityScore >= 80);
      if (state.signal === 'new') list = list.filter(l => l.tags.includes('Negociabil'));
      if (state.signal === 'below') list = list.filter(l => l.tags.includes('Sub Piață'));
    }

    // Advanced
    const a = state.advanced;
    if (a.priceMin) list = list.filter(l => l.price >= a.priceMin);
    if (a.priceMax) list = list.filter(l => l.price <= a.priceMax);
    if (a.pricePerSqmMax) list = list.filter(l => l.pricePerSqm <= a.pricePerSqmMax);
    if (a.areaMin) list = list.filter(l => l.usableArea >= a.areaMin);
    if (a.areaMax) list = list.filter(l => l.usableArea <= a.areaMax);
    if (a.neighborhood !== 'all') list = list.filter(l => l.neighborhood === a.neighborhood);
    if (a.opportunity) list = list.filter(l => l.opportunityScore >= 80);
    if (a.belowMarket) list = list.filter(l => l.tags.includes('Sub Piață'));

    // Sort
    switch (state.sort) {
      case 'score': list.sort((a,b) => b.opportunityScore - a.opportunityScore); break;
      case 'price-asc': list.sort((a,b) => a.price - b.price); break;
      case 'price-desc': list.sort((a,b) => b.price - a.price); break;
      case 'ppsqm': list.sort((a,b) => a.pricePerSqm - b.pricePerSqm); break;
      case 'area': list.sort((a,b) => b.usableArea - a.usableArea); break;
    }

    return list;
  }

  // ---- Render ----
  function render() {
    const listings = getFilteredListings();
    updateStats(listings);
    
    if (state.currentView === 'dashboard') {
      renderGrid(listings, 'listingsGrid');
    } else if (state.currentView === 'alerts') {
      const alerts = LISTINGS.filter(l => l.opportunityScore >= 80);
      renderGrid(alerts, 'alertsGrid');
    } else if (state.currentView === 'search') {
      renderGrid(listings, 'searchGrid');
      document.getElementById('searchResultsCount').innerHTML = `<strong>${listings.length}</strong> rezultate găsite`;
    } else if (state.currentView === 'favorites') {
      const favs = LISTINGS.filter(l => state.favorites.includes(l.id));
      renderGrid(favs, 'favoritesGrid');
    } else if (state.currentView === 'crm') {
      // Nothing specific to render for CRM on load right now, 
      // the terminal handles its own state
    }
  }

  // --- CRM Auto-Post Logic ---
  window.triggerCrmPost = function(type) {
    const terminal = document.getElementById('crmTerminalLogs');
    if (!terminal) return;

    const time = new Date().toLocaleTimeString('ro-RO');

    if (type === 'alerts') {
      const best = LISTINGS.filter(l => l.opportunityScore >= 80);
      terminal.innerHTML += `\n<div style="color:var(--emerald);">[${time}] > INITIALIZARE AUTO-POST: Preluare ${best.length} oportunități Best Deal (Scor > 80)...</div>`;
      setTimeout(() => {
        terminal.innerHTML += `\n<div style="color:var(--text-secondary);">[${time}] > Generare NLP descriere proprietate pentru REBS...</div>`;
      }, 1000);
      setTimeout(() => {
        terminal.innerHTML += `\n<div style="color:var(--blue); font-weight:bold;">[${time}] > SUCCES! ${best.length} oferte publicate pe website.</div>`;
        terminal.scrollTop = terminal.scrollHeight;
      }, 2500);
    } 
    else if (type === 'favorites') {
      const favsCount = state.favorites.length;
      if (favsCount === 0) {
        terminal.innerHTML += `\n<div style="color:var(--red);">[${time}] > EROARE: Nicio ofertă în lista de Favorite (Salvează-te) pentru sincronizare.</div>`;
      } else {
        terminal.innerHTML += `\n<div style="color:var(--emerald);">[${time}] > SYNC BATCH: Se procesează ${favsCount} oferte manual salvate...</div>`;
        setTimeout(() => {
          terminal.innerHTML += `\n<div style="color:var(--text-secondary);">[${time}] > Creare draft-uri în baza de date CRM REBS...</div>`;
        }, 1000);
        setTimeout(() => {
          terminal.innerHTML += `\n<div style="color:var(--blue); font-weight:bold;">[${time}] > SUCCES! Sincronizare finalizată. Status Live.</div>`;
          terminal.scrollTop = terminal.scrollHeight;
        }, 2200);
      }
    }
    else if (type === 'update') {
      terminal.innerHTML += `\n<div style="color:var(--orange);">[${time}] > VERIFICARE: Rulare Cron Job actualizare prețuri din ofertele deja conectate...</div>`;
      setTimeout(() => {
        terminal.innerHTML += `\n<div style="color:var(--text-secondary);">[${time}] > Preluare status curent (OLX / Storia / Imobiliare)... 0 modificări de preț.</div>`;
        terminal.scrollTop = terminal.scrollHeight;
      }, 2000);
    }
    
    // Auto-scroll
    setTimeout(() => {
      terminal.scrollTop = terminal.scrollHeight;
    }, 100);
  }

  function updateStats(listings) {
    document.getElementById('statTotal').textContent = LISTINGS.length;
    document.getElementById('statBestDeals').textContent = LISTINGS.filter(l => l.opportunityScore >= 80).length;
    document.getElementById('statNew').textContent =
      LISTINGS.filter(l => l.tags.includes('Negociabil')).length;
    const avg = Math.round(LISTINGS.reduce((s,l) => s + l.pricePerSqm, 0) / LISTINGS.length);
    document.getElementById('statAvgPrice').textContent = avg.toLocaleString();
    if(document.getElementById('resultsCount')) {
      document.getElementById('resultsCount').innerHTML = `<strong>${listings.length}</strong> rezultate găsite`;
    }
    document.getElementById('alertCount').textContent = LISTINGS.filter(l => l.opportunityScore >= 80).length;
  }

  function renderGrid(listings, gridId) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    
    if (!listings.length) {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--text-muted)"><svg width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" style="margin-bottom:12px"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg><p style="font-size:1rem;font-weight:600;margin-bottom:4px;color:var(--text-secondary)">Niciun rezultat</p><p style="font-size:0.85rem">Încearcă să ajustezi filtrele sau adaugă elemente.</p></div>';
      return;
    }
    grid.innerHTML = listings.map(l => cardHTML(l)).join('');
    // Bind card clicks
    grid.querySelectorAll('.listing-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.card-link-btn')) return; // let link buttons pass through
        if (e.target.closest('.card-fav-btn')) {
          toggleFavorite(card.dataset.id);
          return;
        }
        openDetail(card.dataset.id);
      });
    });
  }

  function getSourceColor(source) {
    switch(source.toLowerCase()) {
      case 'olx': return '#305dcd';
      case 'storia': return '#e5472f';
      case 'publi24': return '#f59e1b';
      case 'imobiliare.ro': return '#1a7837';
      default: return '#666';
    }
  }

  function cardHTML(l) {
    const scoreClass = l.opportunityScore >= 80 ? 'score-high' : l.opportunityScore >= 65 ? 'score-med' : 'score-low';
    const isBest = l.opportunityScore >= 80;

    let tagsHTML = '';
    if (isBest) tagsHTML += '<span class="tag tag-best">🔥 Best Deal</span>';
    if (l.tags.includes('Urgent')) tagsHTML += '<span class="tag tag-urgent">⚡ Urgent</span>';
    if (l.tags.includes('Negociabil')) tagsHTML += '<span class="tag tag-negociabil">💬 Negociabil</span>';
    if (l.tags.includes('Sub Piață')) tagsHTML += '<span class="tag tag-below">📉 Sub Piață</span>';

    const avg = AVG_PRICES[l.neighborhood] || 2300;
    const diff = Math.round(((avg - l.pricePerSqm) / avg) * 100);
    const diffText = diff > 0 ? `${diff}% sub medie` : `${Math.abs(diff)}% peste`;

    const isFav = state.favorites.includes(l.id);

    return `
    <div class="listing-card ${isBest ? 'best-deal' : ''}" data-id="${l.id}">
      <button class="card-fav-btn" style="position:absolute; top:12px; right:12px; z-index:10; background:rgba(0,0,0,0.5); border:none; border-radius:50%; width:30px; height:30px; display:flex; align-items:center; justify-content:center; color:${isFav ? '#f59e1b' : 'white'}; cursor:pointer; transition:all 0.2s;">
        <svg width="18" height="18" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
      <div class="card-header-zone">
        <div class="card-badges-top">
          <span class="card-source" style="background:${getSourceColor(l.source)}">${l.source}</span>
          <div class="card-tags-top" style="margin-right:24px;">${tagsHTML}</div>
        </div>
        <div class="card-score ${scoreClass}">${l.opportunityScore}</div>
      </div>
      <div class="card-body">
        <div class="card-price-row">
          <span class="card-price">€${l.price.toLocaleString()}</span>
          <span class="card-ppsqm">${l.pricePerSqm.toLocaleString()} €/mp</span>
        </div>
        <div class="card-title">${l.title}</div>
        <div class="card-meta">
          <span class="meta-item">
            <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            ${l.neighborhood}, ${l.city === 'Cluj-Napoca' ? 'Cluj' : l.city}
          </span>
          <span class="meta-item">
            <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
            ${l.rooms} cam · ${l.usableArea} mp
          </span>
        </div>
        <div class="card-diff" style="color:${diff > 0 ? 'var(--emerald)' : 'var(--text-muted)'}; font-size:0.78rem; font-weight:600; margin-top:6px">
          ${diff > 0 ? '📉' : '📈'} ${diffText} zonă
        </div>
        <div class="card-footer">
          <a href="${l.sourceUrl}" target="_blank" class="card-link-btn" onclick="event.stopPropagation()">🔗 ${l.source}</a>
          <button class="card-btn">Detalii →</button>
        </div>
      </div>
    </div>`;
  }

  // ---- Detail Modal ----
  function bindModal() {
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('modalOverlay').addEventListener('click', e => {
      if (e.target === e.currentTarget) closeModal();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  }

  function openDetail(id) {
    const l = LISTINGS.find(x => x.id === id);
    if (!l) return;

    const avgZone = AVG_PRICES[l.neighborhood] || 2300;
    const diff = Math.round(((avgZone - l.pricePerSqm) / avgZone) * 100);
    const diffLabel = diff > 0 ? `${diff}% sub media zonei` : `${Math.abs(diff)}% peste media zonei`;
    const diffColor = diff > 0 ? 'var(--emerald)' : 'var(--red)';

    let tagsHTML = l.tags.map(t => {
      const cls = t === 'Best Deal' ? 'tag-best' : t === 'Urgent' ? 'tag-urgent' : t === 'Sub Piață' ? 'tag-below' : t === 'Negociabil' ? 'tag-negociabil' : 'tag-priority';
      return `<span class="tag ${cls}">${t}</span>`;
    }).join('');

    document.getElementById('modalBody').innerHTML = `
      <div class="modal-content">
        <div class="detail-tags" style="margin-bottom:12px">${tagsHTML}</div>
        <h2>${l.title}</h2>
        <p class="modal-location">
          <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="vertical-align:middle"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${l.neighborhood}, ${l.city} · Sursă: <strong>${l.source}</strong>
        </p>
        <div class="modal-price-row">
          <div>
            <span class="modal-price">€${l.price.toLocaleString()}</span>
            <span style="display:block;font-size:0.85rem;color:var(--text-muted);margin-top:2px">${l.pricePerSqm.toLocaleString()} €/mp</span>
          </div>
          <div style="text-align:right">
            <div class="card-score ${l.opportunityScore >= 80 ? 'score-high' : l.opportunityScore >= 65 ? 'score-med' : 'score-low'}" style="width:52px;height:52px;font-size:1.1rem;margin-left:auto">${l.opportunityScore}</div>
            <span style="font-size:0.7rem;color:var(--text-muted);display:block;margin-top:4px">Scor Oportunitate</span>
          </div>
        </div>
        <div style="padding:10px 14px;border-radius:var(--radius-sm);background:${diff > 0 ? 'var(--emerald-bg)' : 'var(--red-bg)'};margin-bottom:20px;font-size:0.85rem;font-weight:600;color:${diffColor}">
          ${diff > 0 ? '📉' : '📈'} ${diffLabel} (media ${l.neighborhood}: ${avgZone.toLocaleString()} €/mp)
        </div>
        <div class="detail-grid">
          <div class="detail-item"><span class="dl">Camere</span><span class="dv">${l.rooms}</span></div>
          <div class="detail-item"><span class="dl">Suprafață Utilă</span><span class="dv">${l.usableArea} mp</span></div>
          <div class="detail-item"><span class="dl">Preț / mp</span><span class="dv">${l.pricePerSqm.toLocaleString()} €</span></div>
          <div class="detail-item"><span class="dl">Cartier</span><span class="dv">${l.neighborhood}</span></div>
          <div class="detail-item"><span class="dl">Oraș</span><span class="dv">${l.city}</span></div>
          <div class="detail-item"><span class="dl">Sursă</span><span class="dv">${l.source}</span></div>
        </div>
        <div style="margin-top:16px;padding:12px;background:var(--bg-card);border-radius:var(--radius-sm);border:1px solid var(--border)">
          <div style="font-size:0.78rem;font-weight:700;color:var(--text-secondary);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px">🔗 Link Original</div>
          <a href="${l.sourceUrl}" target="_blank" style="word-break:break-all;color:var(--emerald);font-size:0.85rem">${l.sourceUrl}</a>
        </div>
        <div class="modal-actions" style="margin-top:12px; gap:10px;">
          <button class="btn-primary" onclick="window.open('${l.sourceUrl}', '_blank')">🔗 Deschide pe ${l.source}</button>
          <button class="btn-secondary" id="modalFavBtn" data-id="${l.id}">${state.favorites.includes(l.id) ? '⭐ Salvat' : '☆ Salvează'}</button>
          <button class="btn-primary" style="background:var(--blue); font-size:0.8rem;" onclick="alert('Export proprietate [${l.id}] către CRM...')">Exportă în CRM</button>
        </div>
      </div>
    `;
    document.getElementById('modalOverlay').classList.add('show');
    document.body.style.overflow = 'hidden';

    document.getElementById('modalFavBtn').addEventListener('click', (e) => {
      toggleFavorite(l.id);
      const isNowFav = state.favorites.includes(l.id);
      e.target.innerHTML = isNowFav ? '⭐ Salvat' : '☆ Salvează';
    });
  }

  function closeModal() {
    document.getElementById('modalOverlay').classList.remove('show');
    document.body.style.overflow = '';
  }

})();
