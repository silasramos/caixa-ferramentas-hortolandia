export interface Coordenada {
  lat: number;
  lng: number;
}

const RAIO_TERRA_KM = 6371;
const FATOR_VIARIO = 1.28;
const DISTANCIA_MINIMA_KM = 2;

const paraRadianos = (graus: number): number => (graus * Math.PI) / 180;

/**
 * Estima a distância de trajeto viário em km entre dois pontos (Haversine * 1.28),
 * garantindo valor mínimo de 2 km quando origem e destino forem iguais ou muito próximos.
 */
export function estimarDistanciaViariaKm(origem: Coordenada, destino: Coordenada): number {
  const dLat = paraRadianos(destino.lat - origem.lat);
  const dLng = paraRadianos(destino.lng - origem.lng);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(paraRadianos(origem.lat)) *
      Math.cos(paraRadianos(destino.lat)) *
      Math.sin(dLng / 2) ** 2;

  const distanciaLinhaRetaKm = 2 * RAIO_TERRA_KM * Math.asin(Math.min(1, Math.sqrt(a)));
  const distanciaEstimadaKm = Math.round(distanciaLinhaRetaKm * FATOR_VIARIO * 10) / 10;

  return Math.max(DISTANCIA_MINIMA_KM, distanciaEstimadaKm);
}
