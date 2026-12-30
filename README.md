# Kişisel portfolyo

Astro + TypeScript + Tailwind CSS. Türkçe `/`, İngilizce `/en/`.

## Çalıştırma

Node.js 22.23.4 veya üstü gerekir.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # tip kontrolü + dist/ çıktısı
```

## Nerede ne var

- `src/site.ts`: ad, soyad, GitHub adresi
- `src/i18n/ui.ts`: Türkçe ve İngilizce metinler
- `src/styles/global.css`: renkler ve fontlar
- `src/content.config.ts`: proje, zaman çizelgesi ve sertifika koleksiyonlarının şemaları
- `src/content/{projects,timeline,certificates}/{tr,en}/`: dil bazlı MDX içerikleri
- `src/assets/portre.jpg`: portre fotoğrafı (dikey 4:5, en az 1000 px genişlik)
- `src/components/`: sayfa bölümleri
