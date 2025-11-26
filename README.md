# TMDb Angular 20 Film Uygulaması

Angular 20 ile yapılmış modern ve responsive bir film uygulaması. Popüler filmleri listeler ve detay sayfalarını gösterir. Veriler **The Movie Database (TMDb) API**’den çekilmektedir. Kullanmak için **TMDb API token** gereklidir.

---

## Özellikler

- Popüler filmler listesi  
- Film detay sayfası
---

## Gelecek Geliştirmeler

- Arama ve filtreleme  
- Favori film listesi  
- Fragman oynatma  
- Dark / light tema  

> **Not:** TMDb API token ve API adresi `environments/environment.ts` dosyasında tanımlanmalıdır:

```ts
export const environment = {
    production: false,
    api: 'API',
    tmdbToken: 'TOKEN'
}
```