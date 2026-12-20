import { Layer, LayerPost } from './layer.model';
import { essence } from './data/essence';
import { immersion } from './data/immersion';
import { aurora } from './data/aurora';
import { wadom } from './data/wadom';
import { connection } from './data/connection';
import { ether } from './data/ether';
import { crypt } from './data/crypt';

export const LAYERS: Layer[] = [essence, immersion, aurora, wadom, connection, ether, crypt];
export const VISIBLE_LAYERS = LAYERS.filter(layer => !layer.hidden);

export interface DatedPost {
  layer: Layer;
  post: LayerPost;
}

export function findLayer(slug: string): Layer | undefined {
  return LAYERS.find(layer => layer.slug === slug);
}

/** '24/12/2024' -> '2024-12-24' */
export function toIsoDate(date: string): string {
  return date.split('/').reverse().join('-');
}

const byNewest = (a: DatedPost, b: DatedPost) => toIsoDate(b.post.date).localeCompare(toIsoDate(a.post.date));

/** Posts de todas las capas visibles, del mas nuevo al mas antiguo */
export const NEWEST_POSTS: DatedPost[] = VISIBLE_LAYERS
  .flatMap(layer => layer.posts.map(post => ({ layer, post })))
  .sort(byNewest);

/** El post mas nuevo de cada capa visible */
export const NEWEST_BY_LAYER: DatedPost[] = VISIBLE_LAYERS
  .map(layer => NEWEST_POSTS.find(item => item.layer === layer)!)
  .sort(byNewest);
