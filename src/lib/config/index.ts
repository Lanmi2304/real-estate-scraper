export const BATCH_SIZE = 50 // Number of URLs to process in parallel
export const DB_BATCH_SIZE = 1000 // Number of records to insert at once
export const CHUNK_SIZE = 10

export const TRUSTED_ORIGINS = [
  'http://localhost:3000',
  'http://localhost:3001',
]

export const TARGET_HALO_OGLASI = {
  host: 'https://www.halooglasi.com',
  path: '/nekretnine/prodaja-stanova/beograd?oglasivac_nekretnine_id_l=387237%2C387300',
  query: '&page=',
  advertiserOrigin: 'HO',
}

export const TARGET_CITY_EXPERT = {
  host: 'https://cityexpert.rs',
  path: '/prodaja-nekretnina/beograd?ptId=1',
  query: '&currentPage=',
  advertiserOrigin: 'CE',
}

export const TARGET_NEKRETNINE = {
  host: 'https://www.nekretnine.rs',
  path: '/stambeni-objekti/stanovi/izdavanje-prodaja/prodaja/grad/beograd/vlasnik/lista/po-stranici/10/',
  query: '/stranica/',
  advertiserOrigin: 'NE',
}

export const TARGET_SASOMANGE = {
  host: 'https://sasomange.rs',
  path: '/c/stanovi-prodaja/f/beograd',
  query:
    'productsFacets.facets=country:RS,flat_advertiser_to_sale:Vlasnik,flat_advertiser_to_sale:Investitor',
  queryPagination: '?currentPage=',
  advertiserOrigin: 'SA',
}

export const TARGET_4ZIDA = {
  host: 'https://www.4zida.rs',
  path: '/prodaja-stanova/beograd/vlasnik?oglasivac=investitor',
  query: '&strana=',
  advertiserOrigin: 'ZI',
}
