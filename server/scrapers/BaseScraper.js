export default class BaseScraper {
  constructor(sourceName) {
    this.sourceName = sourceName;
  }

  // Se presupune a fi suprascrisă de clasele copil.
  async fetchListings(city, filters) {
    throw new Error('fetchListings must be implemented');
  }

  // Metodă comună de formatare a unui anunț brut într-un obiect standardizat Anunt
  formatListing(rawListing) {
    return {
      url_principal: rawListing.url,
      titlu: rawListing.title,
      pret: rawListing.price,
      moneda: rawListing.currency || 'EUR',
      cartier: rawListing.neighborhood,
      suprafata: rawListing.sqm,
      etaj: rawListing.floor,
      camere: rawListing.rooms,
      proprietar: rawListing.isOwner,
      publicat_la: rawListing.publishedAt,
      status_radar: 'Nou'
    };
  }
}
