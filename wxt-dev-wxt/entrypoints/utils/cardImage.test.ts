import { describe, expect, it } from 'vitest';
import { cardImageUrl } from './cardImage';

describe('cardImageUrl', () => {
  it("asks Epic's CDN for a card-sized image instead of the full key art", () => {
    const url = new URL(cardImageUrl('https://cdn1.epicgames.com/offer/abc/Wide_1920x1080-123'));

    expect(url.origin + url.pathname).toBe('https://cdn1.epicgames.com/offer/abc/Wide_1920x1080-123');
    expect(url.searchParams.get('resize')).toBe('1');
    expect(url.searchParams.get('w')).toBe('320');
  });

  it('leaves an Epic address that already asks for a size alone', () => {
    const sized = 'https://cdn1.epicgames.com/offer/abc/x?resize=1&w=640';
    expect(cardImageUrl(sized)).toBe(sized);
  });

  it("leaves other stores' images and the extension's own icon alone", () => {
    const steam = 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1/capsule_231x87.jpg?t=1';
    expect(cardImageUrl(steam)).toBe(steam);
    expect(cardImageUrl('/icon/128.png')).toBe('/icon/128.png');
    expect(cardImageUrl('')).toBe('/icon/128.png');
  });
  it('refuses image hosts outside the stores and plain http', () => {
    expect(cardImageUrl('https://tracker.example.com/pixel.jpg')).toBe('/icon/128.png');
    expect(cardImageUrl('http://cdn1.epicgames.com/offer/abc/x')).toBe('/icon/128.png');
    expect(cardImageUrl('not a url')).toBe('/icon/128.png');
  });

  it('allows the other store image hosts', () => {
    const gog = 'https://images.gog-statics.com/abc.jpg';
    const indiegala = 'https://www.indiegalacdn.com/abc.jpg';
    const prime = 'https://m.media-amazon.com/images/I/abc.jpg';
    expect(cardImageUrl(gog)).toBe(gog);
    expect(cardImageUrl(indiegala)).toBe(indiegala);
    expect(cardImageUrl(prime)).toBe(prime);
  });
});
