import React from 'react';
import { PropertyListing } from '../types';
import { MapPin, Maximize, Calendar, CarFront } from 'lucide-react';

interface Props {
  property: PropertyListing;
}

export const PropertyCard: React.FC<Props> = ({ property }) => {
  const getScoreClass = (score: number) => {
    if (score >= 80) return 'score-high';
    if (score >= 65) return 'score-med';
    return 'score-low';
  };

  const getSourceBadge = (source: string) => {
    switch(source) {
      case 'olx': return 'badge-neutral';
      case 'imobiliare.ro': return 'badge-neutral';
      case 'facebook': return 'badge-neutral';
      default: return 'badge-neutral';
    }
  }

  return (
    <div className={`card ${property.opportunityScore >= 80 ? 'border-[var(--brand-primary)]' : ''}`}>
      <div 
        className="listing-img-placeholder"
        style={{ backgroundImage: `url(${property.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 6 }}>
          {property.opportunityScore >= 80 && (
            <span className="badge badge-highlight shadow-sm">🔥 Best Deal</span>
          )}
          {property.tags.includes('Posibil Duplicat') && (
            <span className="badge badge-warning shadow-sm">⚠️ Duplicat</span>
          )}
        </div>
        <div style={{ position: 'absolute', top: 12, left: 12 }}>
          <span className={`badge ${getSourceBadge(property.source)} shadow-sm`} style={{ background: 'rgba(255,255,255,0.9)' }}>
            {property.source}
          </span>
        </div>
      </div>
      
      <div className="listing-content">
        <div className="flex justify-between items-center mb-2">
          <div className="price-tag">
            €{property.price.toLocaleString()}
          </div>
          <div className={`score-circle ${getScoreClass(property.opportunityScore)}`} title="Opportunity Score">
            {property.opportunityScore}
          </div>
        </div>
        
        <h3 className="text-sm font-semibold mb-3 truncate" style={{ lineHeight: 1.4, height: 40 }}>
          {property.title}
        </h3>
        
        <div className="flex flex-wrap gap-2 mb-4 text-xs text-muted">
          <div className="flex items-center gap-1">
            <MapPin size={14} />
            {property.neighborhood}, {property.city === 'Cluj-Napoca' ? 'CJ' : 'FL'}
          </div>
          <div className="flex items-center gap-1">
            <Maximize size={14} />
            {property.usableArea} mp ({property.pricePerSqm} €/mp)
          </div>
          <div className="flex items-center gap-1">
            <CarFront size={14} />
            {property.amenities.parking ? 'Parcare' : 'Fără P.'}
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-4">
          <div className="text-xs text-muted flex items-center gap-1">
            <Calendar size={14} />
            {new Date(property.listedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
          </div>
          <button className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.75rem' }}>
            Detalii
          </button>
        </div>
      </div>
    </div>
  );
};
