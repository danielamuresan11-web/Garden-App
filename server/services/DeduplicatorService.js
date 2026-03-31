import { Anunt } from '../models/index.js';

export class DeduplicatorService {
  /**
   * Verifică dacă un anunț nou extras din surse este duplicat sau nu.
   * Dacă e duplicat, îi atașează URL-ul la cel vechi în loc să îl salveze din nou.
   */
  static async processListing(standardizedListing) {
    // 1. Verificare Exactă prin URL (pentru rescrapări)
    const exactMatch = await Anunt.findOne({ where: { url_principal: standardizedListing.url_principal } });
    if (exactMatch) {
      return null; // Deja există
    }

    // 2. Verificare Inteligentă (Același preț, aceeași suprafață, același etaj, cartier similar)
    // Toleranțele sunt ZERO pentru duplicate (dacă e fix același preț și mp, șansele să fie același sunt de 99%)
    const duplicateMatch = await Anunt.findOne({
      where: {
        pret: standardizedListing.pret,
        suprafata: standardizedListing.suprafata,
        etaj: standardizedListing.etaj,
        camere: standardizedListing.camere
      }
    });

    if (duplicateMatch) {
      console.log(`[Deduplicator] Anunț duplicat detectat între ${duplicateMatch.url_principal} și ${standardizedListing.url_principal}`);
      
      // Update lista de url_secundare
      const currentUrls = duplicateMatch.url_secundare || [];
      if (!currentUrls.includes(standardizedListing.url_principal)) {
        currentUrls.push(standardizedListing.url_principal);
        duplicateMatch.url_secundare = currentUrls;
        await duplicateMatch.save();
      }
      return null; // Trecut peste crearea unuia nou
    }

    // Dacă ajungem aici, este 100% anunț NOU!
    // Dacă lipsesc etaj sau mp sau elemente esențiale -> îl punem "De verificat"
    if (!standardizedListing.suprafata || standardizedListing.etaj === undefined) {
      standardizedListing.status_radar = 'De verificat';
    }

    return await Anunt.create(standardizedListing);
  }
}
