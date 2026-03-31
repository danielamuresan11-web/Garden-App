import { useState } from 'react';
import { Search, Bell, Filter, LayoutDashboard, Bookmark, Settings, AlertCircle } from 'lucide-react';
import { mockListings } from './data/mockData';
import { PropertyCard } from './components/PropertyCard';

function App() {
  const [activeCity, setActiveCity] = useState<'All' | 'Cluj-Napoca' | 'Florești'>('All');
  const [showBestDeals, setShowBestDeals] = useState(false);

  const filteredListings = mockListings.filter(listing => {
    if (activeCity !== 'All' && listing.city !== activeCity) return false;
    if (showBestDeals && listing.opportunityScore < 80) return false;
    return true;
  });

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="header" style={{ justifyContent: 'flex-start', gap: 12 }}>
          <div style={{ width: 32, height: 32, background: 'var(--brand-primary)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <AlertCircle size={20} />
          </div>
          <h2 className="font-semibold text-sm">EstateAlerts<br/><span style={{ color: 'var(--brand-primary)', fontSize: 11 }}>PRO Agent</span></h2>
        </div>
        
        <nav style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <a href="#" className="btn btn-outline" style={{ justifyContent: 'flex-start', border: 'none', background: 'var(--bg-tertiary)', color: 'var(--brand-primary)' }}>
            <LayoutDashboard size={18} /> Alert Dashboard
          </a>
          <a href="#" className="btn btn-outline" style={{ justifyContent: 'flex-start', border: 'none' }}>
            <Search size={18} /> Search Workspace
          </a>
          <a href="#" className="btn btn-outline" style={{ justifyContent: 'flex-start', border: 'none' }}>
            <Bookmark size={18} /> Salvari / Favorite
          </a>
          <a href="#" className="btn btn-outline" style={{ justifyContent: 'flex-start', border: 'none' }}>
            <Settings size={18} /> Setări Alerte
          </a>
        </nav>

        <div style={{ marginTop: 'auto', padding: 24 }}>
          <div className="card" style={{ padding: 16, background: 'var(--brand-primary)', color: 'white', border: 'none' }}>
            <h4 className="text-sm mb-2 text-white">Scoring Activ</h4>
            <p className="text-xs mb-3" style={{ color: 'rgba(255,255,255,0.8)' }}>
              Sistemul caută best-deals în Cluj și Florești în timp real.
            </p>
            <div className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>● Live (Mock)</div>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="main-content">
        <header className="header">
          <div className="search-wrapper">
            <Search className="search-icon" size={18} />
            <input 
              type="text" 
              className="search-input" 
              placeholder="Caută în oferte (ex: Zorilor, 2 camere)"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <button className="btn btn-outline" style={{ padding: 8 }}>
              <Bell size={18} />
              <span style={{ position: 'absolute', top: 6, right: 6, width: 8, height: 8, background: 'var(--accent-danger)', borderRadius: '50%' }}></span>
            </button>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}></div>
          </div>
        </header>

        <div className="dashboard-scroll">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-lg font-semibold mb-1">Alert Dashboard</h1>
              <p className="text-sm text-muted">Ultimele oportunități din piață evaluate de algoritm.</p>
            </div>
            <button className="btn btn-primary">
              <Filter size={16} /> Filtre Avansate
            </button>
          </div>

          {/* Quick Filters */}
          <div className="flex gap-2 mb-6" style={{ overflowX: 'auto', paddingBottom: 8 }}>
            <button 
              className={`filter-tag ${activeCity === 'All' ? 'active' : ''}`}
              onClick={() => setActiveCity('All')}
            >
              Toate
            </button>
            <button 
              className={`filter-tag ${activeCity === 'Cluj-Napoca' ? 'active' : ''}`}
              onClick={() => setActiveCity('Cluj-Napoca')}
            >
              Cluj-Napoca
            </button>
            <button 
              className={`filter-tag ${activeCity === 'Florești' ? 'active' : ''}`}
              onClick={() => setActiveCity('Florești')}
            >
              Florești
            </button>
            <div style={{ width: 1, backgroundColor: 'var(--border-color)', margin: '0 8px' }}></div>
            <button 
              className={`filter-tag ${showBestDeals ? 'active' : ''}`}
              onClick={() => setShowBestDeals(!showBestDeals)}
              style={{ display: 'flex', alignItems: 'center', gap: 6 }}
            >
              🔥 Doar Best Deals (Scor 80+)
            </button>
            <button className="filter-tag">Exculde Duplicatele</button>
            <button className="filter-tag">Proaspăt Adăugate (1h)</button>
          </div>

          <div style={{ marginBottom: 24, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Găsite <strong style={{ color: 'var(--text-primary)'}}>{filteredListings.length}</strong> listări care se potrivesc
          </div>

          {/* Listings Grid */}
          <div className="grid-listings">
            {filteredListings.map(listing => (
              <PropertyCard key={listing.id} property={listing} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
