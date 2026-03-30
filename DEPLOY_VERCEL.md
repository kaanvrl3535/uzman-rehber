# Vercel Preview Kurulumu

Bu proje Next.js 14 + Prisma ile calisiyor. Musteriye inceleme linki vermek icin en dogru yontem Vercel preview deploy'dur.

## 1. On Kosullar

- Kod bir GitHub reposunda olmali
- `DATABASE_URL` Vercel'den erisilebilir gercek bir PostgreSQL veritabani olmali
- Veritabani semasi guncel olmali

## 2. Deploy Oncesi Yerel Kontrol

Asagidaki komutlari proje klasorunde calistirin:

```powershell
npm.cmd install
node_modules\.bin\prisma.cmd generate
node_modules\.bin\prisma.cmd db push --skip-generate
npm.cmd run build
```

## 3. Vercel'e Proje Ekleme

1. [https://vercel.com](https://vercel.com) uzerinden giris yapin
2. `Add New -> Project` secin
3. GitHub reposunu baglayin
4. Framework olarak `Next.js` otomatik secilecektir

## 4. Vercel Environment Variables

Asagidaki degiskenleri Vercel Project Settings -> Environment Variables alanina girin:

### Zorunlu

- `DATABASE_URL`
- `NEXT_PUBLIC_SITE_URL`
- `ADMIN_PASS`
- `ADMIN_SESSION_SECRET`
- `EXPERT_SESSION_SECRET`

### Onerilen

- `ADMIN_USER`
- `ADMIN_EMAIL`
- `NEXT_PUBLIC_FALLBACK_WHATSAPP`

### Mail kullanilacaksa

- `EMAIL_PROVIDER`
- `RESEND_API_KEY`

## 5. Degisken Aciklamalari

- `DATABASE_URL`: Prisma'nin baglanacagi PostgreSQL veritabani
- `NEXT_PUBLIC_SITE_URL`: Projenin Vercel adresi. Ilk deploy sonrasi `https://proje-adi.vercel.app` olarak guncelleyin
- `ADMIN_USER`: Varsayilan ilk admin kullanici adi
- `ADMIN_PASS`: Varsayilan ilk admin sifresi
- `ADMIN_EMAIL`: Admin bildirim e-postasi
- `ADMIN_SESSION_SECRET`: Admin cookie imzalama anahtari
- `EXPERT_SESSION_SECRET`: Uzman oturum ve token imzalama anahtari
- `NEXT_PUBLIC_FALLBACK_WHATSAPP`: Uzmanda telefon/WhatsApp yoksa kullanilan yedek numara
- `EMAIL_PROVIDER`: Su an desteklenen deger `resend`
- `RESEND_API_KEY`: Resend mail gonderim anahtari

## 6. Build Ayarlari

Varsayilan ayarlar yeterli:

- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: bos birakilabilir

`postinstall` icinde `prisma generate` zaten calisiyor.

## 7. Veritabani Notu

Bu projede Prisma migrate degil, `db push` akisi kullaniliyor. Bu yuzden deploy oncesinde semanin guncel oldugundan emin olun:

```powershell
node_modules\.bin\prisma.cmd db push --skip-generate
```

Bu komutu kendi makinenizde calistirip veritabanini once guncellemeniz en guvenli yoldur.

## 8. Ilk Giris Bilgisi

Sistemde henuz hic admin yoksa ilk deploy sonrasi varsayilan admin kaydi otomatik olusur:

- Kullanici adi: `ADMIN_USER` yoksa `admin`
- Sifre: `ADMIN_PASS`

## 9. Preview Link Gonderme

Her deploy sonrasi Vercel bir preview link uretir. Musteriye bu link gonderilebilir:

- `https://proje-adi-git-branch-ekip.vercel.app`

Kalici paylasim icin production deploy da alinabilir:

- `https://proje-adi.vercel.app`

## 10. Canliya Almadan Once

- `NEXT_PUBLIC_SITE_URL` dogru domain ile guncellenmeli
- Admin sifresi guclu hale getirilmeli
- `ADMIN_SESSION_SECRET` ve `EXPERT_SESSION_SECRET` rastgele guclu degerler olmali
- Mail kullanilacaksa `EMAIL_PROVIDER` ve `RESEND_API_KEY` tanimli olmali
- Admin panelinde temel veri kontrolu yapilmali
