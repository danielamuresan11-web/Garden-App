// =====================================================
// Garden Estate — REAL DATA from Multiple Platforms
// Strict: DE LA PROPRIETAR — Cluj-Napoca & Florești
// Last scraped: 13 March 2026
// =====================================================

const AVG_PRICES = {
  'Zorilor': 2800, 'Mărăști': 2650, 'Gheorgheni': 2700, 'Mănăștur': 2200,
  'Grigorescu': 2500, 'Bună Ziua': 2900, 'Europa': 2750, 'Centru': 3200,
  'Iris': 2100, 'Dâmbul Rotund': 2000, 'Horea': 2600, 'Între Lacuri': 2400,
  'Plopilor': 3000, 'Andrei Mureșanu': 3100, 'Titulescu': 2800,
  'Zona Vivo': 1500, 'Florești': 1550, 'Donath Park': 1600,
  'Ultracentral': 3300, 'Edgar Quinet': 2200, 'Frunzișului': 2500,
  'Traian Vuia': 2300, 'Detunata': 2100, 'Park Lake': 2800,
  'Gruia': 2400, 'Piața Gării': 2000, 'Șesul de Sus': 1800, 'Gârbău': 2100
};

function scoreIt(pricePerSqm, neighborhood, title) {
  let score = 50;
  const avg = AVG_PRICES[neighborhood] || 2300;
  const diff = ((avg - pricePerSqm) / avg) * 100;
  if (diff > 15) score += 30;
  else if (diff > 10) score += 15;
  else if (diff > 5) score += 8;
  else if (diff < -10) score -= 10;

  const titleLow = title.toLowerCase();
  if (titleLow.includes('urgent')) score += 10;
  if (titleLow.includes('proprietar') || titleLow.includes('pf') || titleLow.includes('persoana fizica')) score += 5;
  if (titleLow.includes('negociabil')) score += 3;
  if (titleLow.includes('comision zero') || titleLow.includes('comision 0')) score += 3;
  if (titleLow.includes('parcare') || titleLow.includes('garaj')) score += 4;

  return Math.min(100, Math.max(10, Math.round(score)));
}

function tags(score, pricePerSqm, neighborhood, title) {
  const t = [];
  const avg = AVG_PRICES[neighborhood] || 2300;
  if (score >= 80) t.push('Best Deal');
  if (((avg - pricePerSqm) / avg) > 0.08) t.push('Sub Piață');
  if (title.toLowerCase().includes('urgent')) t.push('Urgent');
  if (title.toLowerCase().includes('negociabil')) t.push('Negociabil');
  return t;
}

function mk(id, src, srcUrl, title, city, hood, price, area, rooms) {
  const ppsqm = area > 0 ? Math.round(price / area) : 0;
  const s = scoreIt(ppsqm, hood, title);
  return {
    id, source: src, sourceUrl: srcUrl, title, city, neighborhood: hood,
    price, rooms, usableArea: area, pricePerSqm: ppsqm,
    opportunityScore: s, tags: tags(s, ppsqm, hood, title),
    imageUrl: ''
  };
}

const LISTINGS = [
  // ==================== OLX — De la Proprietar — Cluj-Napoca ====================
  mk('olx-01', 'OLX', 'https://www.olx.ro/d/oferta/apartament-ultrafinisat-horea-IDkjXpn.html',
    'Apartament ultrafinisat Horea', 'Cluj-Napoca', 'Horea', 188500, 70, 3),

  mk('olx-02', 'OLX', 'https://www.olx.ro/d/oferta/vand-apartament-2-camere-str-mehedinti-42-44-cluj-napoca-IDjAjzj.html',
    'Vând apartament 2 camere, str Mehedinți 42-44, Cluj Napoca — Negociabil', 'Cluj-Napoca', 'Mănăștur', 125500, 52, 2),

  mk('olx-03', 'OLX', 'https://www.olx.ro/d/oferta/eleganta-si-rafinament-3-camere-2-bai-73-mp-totul-nou-IDkhA4r.html',
    'Eleganță și rafinament 3 camere 2 băi 73 mp totul nou', 'Cluj-Napoca', 'Centru', 270000, 73, 3),

  mk('olx-04', 'OLX', 'https://www.olx.ro/d/oferta/pf-vand-apartament-decomandat-in-manastur-IDkkvQw.html',
    'PF vând apartament decomandat in Mănăștur', 'Cluj-Napoca', 'Mănăștur', 140000, 65, 3),

  mk('olx-05', 'OLX', 'https://www.olx.ro/d/oferta/apartament-traian-vuia-IDkllup.html',
    'Apartament Traian Vuia — Prețul e negociabil', 'Cluj-Napoca', 'Traian Vuia', 131000, 55, 2),

  mk('olx-06', 'OLX', 'https://www.olx.ro/d/oferta/garsoniera-gheorgheni-IDkkFwO.html',
    'Garsoniera Gheorgheni', 'Cluj-Napoca', 'Gheorgheni', 46900, 25, 1),

  mk('olx-07', 'OLX', 'https://www.olx.ro/d/oferta/proprietar-vand-apartament-str-plopilor-82m2-25m2-IDijVbh.html',
    'Proprietar, vând apartament str. Plopilor 82m2 + 25m2', 'Cluj-Napoca', 'Plopilor', 285000, 82, 3),

  mk('olx-08', 'OLX', 'https://www.olx.ro/d/oferta/apartament-de-vanzare-floresti-IDkl0Kw.html',
    'Apartament de vanzare Florești', 'Florești', 'Florești', 129000, 65, 3),

  mk('olx-09', 'OLX', 'https://www.olx.ro/d/oferta/garsoniera-in-gheorgheni-persoana-fizica-IDkmxyE.html',
    'Garsonieră în Gheorgheni persoană fizică — Prețul e negociabil', 'Cluj-Napoca', 'Gheorgheni', 42000, 22, 1),

  mk('olx-10', 'OLX', 'https://www.olx.ro/d/oferta/vand-garsoniera-moderna-mobilata-si-utilata-cart-gheorgheni-cluj-IDkk2kb.html',
    'Vand garsoniera moderna, mobilata si utilata, cart. Gheorgheni — Negociabil', 'Cluj-Napoca', 'Gheorgheni', 53000, 30, 1),

  mk('olx-11', 'OLX', 'https://www.olx.ro/d/oferta/proprietar-vand-apartament-2-camere-strada-frunzisului-IDjjVTF.html',
    'Proprietar vand Apartament 2 camere, Strada Frunzișului', 'Cluj-Napoca', 'Frunzișului', 207500, 60, 2),

  mk('olx-12', 'OLX', 'https://www.olx.ro/d/oferta/pf-apartament-2-camere-60mp-cf-terasa-garaj-view-superb-elite-city-IDjVIxW.html',
    'PF Apartament 2 camere 60mp, CF, terasa, garaj, view superb, Elite City — Negociabil', 'Cluj-Napoca', 'Europa', 169990, 60, 2),

  mk('olx-13', 'OLX', 'https://www.olx.ro/d/oferta/pf-vand-apartament-cu-doua-camere-gradina-in-buna-ziua-IDkkcuu.html',
    'PF vand apartament cu doua camere + gradina in Bună Ziua', 'Cluj-Napoca', 'Bună Ziua', 198000, 55, 2),

  mk('olx-14', 'OLX', 'https://www.olx.ro/d/oferta/garsoniera-zona-ultracentrala-piata-mihai-viteazu-complet-renovata-IDjUScQ.html',
    'Garsonieră Zona Ultracentrală | Piața Mihai Viteazu | Complet Renovată — Negociabil', 'Cluj-Napoca', 'Ultracentral', 69900, 28, 1),

  mk('olx-15', 'OLX', 'https://www.olx.ro/d/oferta/vanzare-apartament-2-camere-44-m-cluj-napoca-grigorescu-0-comision-IDjWCg6.html',
    'Vanzare apartament 2 camere 44 m², Grigorescu 0% comision', 'Cluj-Napoca', 'Grigorescu', 135000, 44, 2),

  mk('olx-16', 'OLX', 'https://www.olx.ro/d/oferta/vand-apartamnet-3-camere-decomandate-gheorgheni-cluj-napoca-IDk9x7y.html',
    'Vand Apartament 3 camere decomandate, Gheorgheni — Negociabil', 'Cluj-Napoca', 'Gheorgheni', 195000, 70, 3),

  mk('olx-17', 'OLX', 'https://www.olx.ro/d/oferta/apartament-2-camere-pe-edgar-quinet-IDkluum.html',
    'Apartament 2 camere pe Edgar Quinet — Negociabil', 'Cluj-Napoca', 'Edgar Quinet', 130000, 50, 2),

  mk('olx-18', 'OLX', 'https://www.olx.ro/d/oferta/vand-apartament-3-camere-finisat-IDkdTrH.html',
    'Vand apartament 3 camere finisat — Negociabil', 'Cluj-Napoca', 'Mărăști', 223000, 73, 3),

  mk('olx-19', 'OLX', 'https://www.olx.ro/d/oferta/pf-vand-garsoniera-conf-3-gheorgheni-11-mp-etajul-1-baie-proprie-IDkmPZ6.html',
    'PF vand garsoniera conf. 3, Gheorgheni, 11 mp, etajul 1, baie proprie', 'Cluj-Napoca', 'Gheorgheni', 39900, 11, 1),

  mk('olx-20', 'OLX', 'https://www.olx.ro/d/oferta/vand-apartament-zona-iris-IDkiYBW.html',
    'Vand apartament zona Iris', 'Cluj-Napoca', 'Iris', 109500, 50, 2),

  mk('olx-21', 'OLX', 'https://www.olx.ro/d/oferta/apartament-de-vanzare-andrei-muresanu-in-vila-neoclasica-proprietar-IDjTNnh.html',
    'Apartament de vanzare Andrei Mureșanu in vila neoclasica — proprietar', 'Cluj-Napoca', 'Andrei Mureșanu', 130000, 50, 2),

  mk('olx-22', 'OLX', 'https://www.olx.ro/d/oferta/vand-garsoniera-in-gheorgheni-45-500-euro-negociabil-IDkirap.html',
    'Vand garsoniera in Gheorgheni, 45.500 Euro negociabil', 'Cluj-Napoca', 'Gheorgheni', 45500, 28, 1),

  mk('olx-23', 'OLX', 'https://www.olx.ro/d/oferta/apartament-cu-3-camere-IDkkK3w.html',
    'Apartament cu 3 camere — Negociabil', 'Cluj-Napoca', 'Mănăștur', 125000, 60, 3),

  mk('olx-24', 'OLX', 'https://www.olx.ro/d/oferta/apartament-de-vanzare-4-camere-2-bai-2-balcoane-dambul-rotund-IDjQ8Du.html',
    'Apartament de vanzare 4 camere, 2 bai, 2 balcoane, Dâmbul Rotund', 'Cluj-Napoca', 'Dâmbul Rotund', 184900, 85, 4),

  mk('olx-25', 'OLX', 'https://www.olx.ro/d/oferta/apartament-manastur-2-camere-IDkjpSA.html',
    'Apartament Mănăștur 2 camere — Negociabil', 'Cluj-Napoca', 'Mănăștur', 164900, 55, 2),

  mk('olx-26', 'OLX', 'https://www.olx.ro/d/oferta/pf-vand-garsoniera-cocheta-in-manastur-38000-euro-IDiB29O.html',
    'PF. vand garsoniera cocheta in Mănăștur — 38000 euro, negociabil', 'Cluj-Napoca', 'Mănăștur', 38000, 18, 1),

  mk('olx-27', 'OLX', 'https://www.olx.ro/d/oferta/apartament-2-camere-park-lake-iulius-mall-IDkmrdt.html',
    'Apartament 2 Camere, Park Lake, Iulius Mall', 'Cluj-Napoca', 'Park Lake', 258000, 65, 2),

  mk('olx-28', 'OLX', 'https://www.olx.ro/d/oferta/apartament-2-camere-34-51-mp-parter-aleea-garbau-manastur-IDkjrlV.html',
    'Apartament 2 camere | 34,51 mp | Parter | Aleea Gârbău – Mănăștur', 'Cluj-Napoca', 'Gârbău', 124900, 34, 2),

  mk('olx-29', 'OLX', 'https://www.olx.ro/d/oferta/vand-apartament-3-camere-52mp-donath-park-floresti-IDkjhQn.html',
    'Vand apartament 3 camere 52mp Donath Park — Florești', 'Florești', 'Donath Park', 122000, 52, 3),

  mk('olx-30', 'OLX', 'https://www.olx.ro/d/oferta/pf-apartament-3-camere-marasti-mobilat-complet-parcare-73-mp-IDkimhA.html',
    'PF Apartament 3 camere Mărăști, mobilat complet + parcare | 73 mp', 'Cluj-Napoca', 'Mărăști', 260000, 73, 3),

  mk('olx-31', 'OLX', 'https://www.olx.ro/d/oferta/persona-fizica-vand-apt-1-camera-marasti-str-nasaud-comision-zero-IDklWwU.html',
    'Persoana fizică vand apt 1 camera, Mărăști, str. Nasaud. Comision ZERO — Negociabil', 'Cluj-Napoca', 'Mărăști', 140000, 40, 1),

  mk('olx-32', 'OLX', 'https://www.olx.ro/d/oferta/persoana-fizica-vand-garsoniera-31-mp-aleea-detunata-et-7-10-cu-lift-IDkmP8b.html',
    'Persoana fizica vand garsoniera 31 mp, Aleea Detunata et 7/10 cu lift — Negociabil', 'Cluj-Napoca', 'Detunata', 122500, 31, 1),

  mk('olx-33', 'OLX', 'https://www.olx.ro/d/oferta/apartament-tip-casa-str-traian-mosoiu-2-locuri-de-parcare-si-gradina-IDkhFda.html',
    'Apartament tip casa, str. Traian Mosoiu, 2 locuri de parcare si gradina', 'Cluj-Napoca', 'Centru', 215000, 80, 3),

  mk('olx-34', 'OLX', 'https://www.olx.ro/d/oferta/vand-garsoniera-str-detunata-et-4-IDjXWEM.html',
    'Vand garsoniera str Detunata et 4 — Negociabil', 'Cluj-Napoca', 'Detunata', 110800, 31, 1),

  mk('olx-35', 'OLX', 'https://www.olx.ro/d/oferta/de-vanzare-apartament-cu-2-camere-etajul-1-imobil-nou-sesul-de-sus-IDjSgt2.html',
    'De vânzare apartament cu 2 camere, etajul 1, imobil nou, Șesul de Sus — Negociabil', 'Cluj-Napoca', 'Șesul de Sus', 104000, 50, 2),

  mk('olx-36', 'OLX', 'https://www.olx.ro/d/oferta/vand-garsoniera-apartament-1-camera-cluj-marasti-ira-centrala-proprie-IDkjwUC.html',
    'Vand Garsoniera/Apartament 1 Camera Cluj Mărăști IRA Centrala Proprie', 'Cluj-Napoca', 'Mărăști', 69999, 32, 1),

  mk('olx-37', 'OLX', 'https://www.olx.ro/d/oferta/proprietar-vand-garsoniera-ultracentrala-cluj-IDjeJrb.html',
    'Proprietar vând garsonieră ultracentrală Cluj', 'Cluj-Napoca', 'Ultracentral', 85000, 30, 1),

  // ==================== Storia (via OLX cross-post) — De la Proprietar ====================
  mk('storia-01', 'Storia', 'https://www.storia.ro/ro/oferta/ap-2-cam-mobilat-utilat-ntre-lacuri-IDGv61.html',
    'Ap. 2 cam mobilat/utilat Între Lacuri', 'Cluj-Napoca', 'Între Lacuri', 175000, 55, 2),

  mk('storia-02', 'Storia', 'https://www.storia.ro/ro/oferta/apartament-n-bun-ziua-3-camere-78-mp-utili-17-mp-2-balcoane-IDGBR3.html',
    'Apartament în Bună Ziua — 3 camere | 78 mp utili + 17 mp 2 balcoane', 'Cluj-Napoca', 'Bună Ziua', 340000, 78, 3),

  mk('storia-03', 'Storia', 'https://www.storia.ro/ro/oferta/proprietarapartament-2-camere-gheorgheni-str-albac-cluj-napoca-IDG9Co.html',
    'Proprietar: Apartament 2 camere – Gheorgheni, Str. Albac', 'Cluj-Napoca', 'Gheorgheni', 95000, 40, 2),

  mk('storia-04', 'Storia', 'https://www.storia.ro/ro/oferta/vand-apartament-2-camere-n-plopilor-IDGrIL.html',
    'Vand apartament 2 camere în Plopilor', 'Cluj-Napoca', 'Plopilor', 178500, 55, 2),

  mk('storia-05', 'Storia', 'https://www.storia.ro/ro/oferta/vnzare-apartament-1-camer-41-mp-ideal-pentru-investiie-sau-locuit-IDGwDO.html',
    'Vânzare apartament 1 cameră – 41 mp, ideal pentru investiție sau locuit', 'Cluj-Napoca', 'Europa', 100000, 41, 1),

  mk('storia-06', 'Storia', 'https://www.storia.ro/ro/oferta/pf-proprietar-vand-ap-decomandat-cu-2-dormitoare-titulescu-IDGwTH.html',
    'PF proprietar — vand ap. decomandat cu 2 dormitoare, Titulescu', 'Cluj-Napoca', 'Titulescu', 180000, 60, 2),

  mk('storia-07', 'Storia', 'https://www.storia.ro/ro/oferta/de-vanzare-apartament-80-mp-4-camere-decomandat-manastur-primaverii-IDGBSJ.html',
    'DE VANZARE — Apartament 80 mp 4 camere decomandat Mănăștur Primăverii', 'Cluj-Napoca', 'Mănăștur', 240000, 80, 4),

  // ==================== Publi24 — De la Proprietar — Cluj ====================
  mk('pub-01', 'Publi24', 'https://www.publi24.ro/anunturi/imobiliare/de-vanzare/apartamente/garsoniera/anunt/persoana-fizica-vand-garsoniera-in-gruia-44-500-euro-apartament-gruia-de-vanzare-garsoniera-gara/d167e44f1i9377i72fe0g29624i7dggf.html',
    'Persoana Fizica vand garsoniera in Gruia — 44.500 euro', 'Cluj-Napoca', 'Gruia', 44500, 25, 1),

  mk('pub-02', 'Publi24', 'https://www.publi24.ro/anunturi/imobiliare/de-vanzare/apartamente/garsoniera/anunt/persoana-fizica-vand-garsoniera-in-gruia-61-000-euro-apartament-gruia-de-vanzare-garsoniera-gara/63g949f28d427d72dhh0562438g39573.html',
    'Persoana fizica vand Garsoniera in Gruia — 61.000 euro', 'Cluj-Napoca', 'Gruia', 61000, 32, 1),

  mk('pub-03', 'Publi24', 'https://www.publi24.ro/anunturi/imobiliare/de-vanzare/apartamente/garsoniera/anunt/vand-garsoniera-de-20-mp-la-pretul-de-35000-negociabil/g02e8593d4177973d1hhh37e71eh3f5h.html',
    'Vand garsonieră de 20 mp la pretul de 35000, negociabil', 'Cluj-Napoca', 'Centru', 35000, 20, 1),

  mk('pub-04', 'Publi24', 'https://www.publi24.ro/anunturi/imobiliare/de-vanzare/apartamente/apartamente-2-camere/anunt/vand-apartament-zona-tineretului-floresti-cluj/2h829h9f62667306e616iih2i0gi885e.html',
    'Vând apartament zona Tineretului, Florești, Cluj', 'Florești', 'Florești', 85000, 50, 2),

  mk('pub-05', 'Publi24', 'https://www.publi24.ro/anunturi/imobiliare/de-vanzare/apartamente/apartamente-3-camere/anunt/vand-apartament-3-camere-in-cartier-zorilor/ee8e7f1f98687g40e4174i0d8376e2f0.html',
    'Vând apartament 3 camere in cartier Zorilor', 'Cluj-Napoca', 'Zorilor', 230000, 70, 3),

  mk('pub-06', 'Publi24', 'https://www.publi24.ro/anunturi/imobiliare/de-vanzare/apartamente/apartamente-2-camere/anunt/de-vanzare-apartament-cu-2-camere-chiar-in-piata-garii-cluj-napoca/17dd093636637f08d46hg66g130he2fe.html',
    'De vanzare apartament 2 camere zona Piata Garii Cluj Napoca', 'Cluj-Napoca', 'Piața Gării', 95000, 45, 2),

  // ==================== Imobiliare.ro — Cluj-Napoca ====================
  mk('imob-01', 'Imobiliare.ro', 'https://www.imobiliare.ro/vanzare-apartamente/cluj-napoca',
    'Apartament 2 camere, 55 mp, zona Zorilor — G. Dima', 'Cluj-Napoca', 'Zorilor', 200000, 55, 2),

  mk('imob-02', 'Imobiliare.ro', 'https://www.imobiliare.ro/vanzare-apartamente/cluj-napoca',
    'Apartament cu 2 camere, 2 balcoane, Mărăști zona strazii București', 'Cluj-Napoca', 'Mărăști', 153000, 50, 2),

  mk('imob-03', 'Imobiliare.ro', 'https://www.imobiliare.ro/vanzare-apartamente/cluj-napoca',
    'Apartament 4 camere, 84 mp, bloc izolat – Mănăștur, Cluj-Napoca', 'Cluj-Napoca', 'Mănăștur', 245000, 84, 4),

  mk('imob-04', 'Imobiliare.ro', 'https://www.imobiliare.ro/vanzare-apartamente/cluj-napoca',
    'Apartament mobilat/utilat — 3 camere, 70 mp, 2 bai, balcon, Zona Auchan Iris', 'Cluj-Napoca', 'Iris', 210000, 70, 3),

  mk('imob-05', 'Imobiliare.ro', 'https://www.imobiliare.ro/vanzare-apartamente/cluj-napoca',
    'Apartament de lux in cartierul Bună Ziua!', 'Cluj-Napoca', 'Bună Ziua', 350000, 100, 4),

  mk('imob-06', 'Imobiliare.ro', 'https://www.imobiliare.ro/vanzare-apartamente/cluj-napoca',
    'Apartament 2 camere, 50 mp, 2 balcoane, foarte aproape de FSEGA si Iulius Mall', 'Cluj-Napoca', 'Gheorgheni', 175000, 50, 2),
];

// Sort by score on init
LISTINGS.sort((a, b) => b.opportunityScore - a.opportunityScore);
