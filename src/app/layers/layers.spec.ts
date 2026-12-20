import { LAYERS, NEWEST_POSTS, toIsoDate } from './layers';

describe('layers data', () => {
  it('has valid dates in every post', () => {
    for (const { date } of LAYERS.flatMap(layer => layer.posts)) {
      expect(date).toMatch(/^\d{2}\/\d{2}\/\d{4}$/);
      expect(Number(date.slice(3, 5))).withContext(date).toBeLessThanOrEqual(12);
    }
  });

  it('has text or image, and a description for every image', () => {
    for (const post of LAYERS.flatMap(layer => layer.posts)) {
      expect(!!post.text || !!post.image).withContext(post.date).toBeTrue();
      if (post.image) expect(post.image.alt).withContext(post.image.file).not.toBe('');
    }
  });

  it('sorts the newest posts without revealing the hidden layer', () => {
    const dates = NEWEST_POSTS.map(item => toIsoDate(item.post.date));
    expect(dates).toEqual([...dates].sort().reverse());
    expect(NEWEST_POSTS.some(item => item.layer.hidden)).toBeFalse();
  });
});
