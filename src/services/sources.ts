import { api } from './api'
import type { PlayerSource } from '../types/player'

// complete com lista vazia: o título não existe nas fontes (indisponível), não é falha
interface SourcesResponse {
  sources: PlayerSource[]
  complete?: boolean
}

export const sources = {
  forMovie: (id: number) => api.get<SourcesResponse>(`/catalog/movies/${id}/sources`),
  forEpisode: (id: number, season: number, episode: number) =>
    api.get<SourcesResponse>(`/catalog/series/${id}/seasons/${season}/episodes/${episode}/sources`),
}
