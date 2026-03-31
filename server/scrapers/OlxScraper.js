import BaseScraper from './BaseScraper.js';

export default class OlxScraper extends BaseScraper {
  constructor() {
    super('OLX');
  }

  async fetchListings(city = 'cluj-napoca', filters = {}) {
    console.log(`[OLX Scraper] Pornit scraping pentru ${city}...`);
    // Placeholder pentru axios/cheerio - cerere catre OLX Apis/HTML
    // Filtre obligatorii din Garden App radar: URL trebuie să aibă &search[private_business]=private
    
    // Exemplu Mocking Date:
    const mockData = [
      {
        url: 'https://www.olx.ro/d/oferta/apartament-2-camere-proprietar-cluj-ID123.html',
        title: 'Apartament 2 camere PROPRIETAR Cluj-Napoca Marasti',
        price: 95000,
        currency: 'EUR',
        neighborhood: 'Marasti',
        sqm: 55,
        floor: 2,
        rooms: 2,
        isOwner: true,
        publishedAt: new Date()
      }
    ];

    return mockData.filter(ad => ad.isOwner).map(ad => this.formatListing(ad));
  }
}
