export interface PropertyListing {
  id: string;
  sourceId: string;
  sourceUrl: string;
  source: 'imobiliare.ro' | 'olx' | 'facebook' | 'agenti' | 'alte_surse';
  
  title: string;
  city: 'Cluj-Napoca' | 'Florești';
  neighborhood: string;
  price: number;
  
  rooms: number;
  usableArea: number;
  pricePerSqm: number;
  floor: number;
  totalFloors: number;
  partitioning: 'decomandat' | 'semidecomandat' | 'open-space' | 'circular' | 'necunoscut';
  buildingYearType: 'nou' | 'vechi';
  furnished: boolean;
  
  amenities: {
    balcony: boolean;
    parking: boolean;
    elevator: boolean;
  };

  listedAt: string;
  discoveredAt: string;

  opportunityScore: number;
  tags: string[];
  duplicateGroupId?: string;
  imageUrl: string;
}
