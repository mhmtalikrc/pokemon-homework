# Pokemon CRUD Ödevi

Bu proje React + TypeScript ile hazırlanmış basit bir Pokemon CRUD uygulamasıdır.
Axios ile JSON Server üzerinden pokemon listeleme, ekleme, silme ve güncelleme işlemleri yapılır.

## Kurulum

```bash
npm install
```

Tailwind için ödevde istenen sürüm:

```bash
npm install -D tailwindcss@4.2.2 @tailwindcss/vite@4.2.2
```

Projede ayrıca Axios, JSON Server, Concurrently ve DaisyUI kullanılmıştır.

## Çalıştırma

```bash
npm run dev
```

Bu komut tek terminalde hem Vite uygulamasını hem de JSON Server'ı çalıştırır.

- Frontend: http://localhost:5173
- JSON Server: http://localhost:3000/pokemons

## Dosya Yapısı

```txt
src/
  api/
    axios.ts
  types/
    Pokemon.ts
  pages/
    List.tsx
    Add.tsx
    Delete.tsx
    Update.tsx
  App.tsx
```
