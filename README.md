
# Elråd - Ferdig Next.js-prosjekt

Dette prosjektet er klart for opplasting til Vercel.

---

## ✅ Funksjoner
- Forside med AI-skjema (saksnummer via Upstash, sender e-post)
- Kontakt-skjema med autofyll
- Admin-panel med:
  - Login via ADMIN_PASS
  - Saksoversikt med statusfarge
  - Endre status
  - Søkefelt
  - Eksport til CSV

---

## ✅ Miljøvariabler (legg til i Vercel)
Gå til **Settings → Environment Variables** i Vercel og legg til disse:

```
KV_REST_API_URL=din_upstash_url
KV_REST_API_TOKEN=din_upstash_token
EMAIL_USER=din_gmail_adresse
EMAIL_PASS=gmail_app_passord
NEXT_PUBLIC_ADMIN_PASS=velg_et_admin_passord
```

---

## ✅ Deploy til Vercel
1. Pakk prosjektet i ZIP (dette er allerede gjort).
2. Gå til [Vercel Dashboard](https://vercel.com).
3. Klikk **Add New → Project → Upload**.
4. Last opp ZIP-filen.
5. Etter opplasting, gå til **Settings → Environment Variables** og legg inn verdiene over.
6. Klikk **Deploy**.

---

## ✅ Test URLer
- Forside: `https://dittdomene.vercel.app`
- Kontakt: `https://dittdomene.vercel.app/kontakt`
- Admin-panel: `https://dittdomene.vercel.app/admin` (bruk passordet du satte i `NEXT_PUBLIC_ADMIN_PASS`)

---

## ✅ Pakker inkludert
- `next` 15.x
- `@upstash/redis`
- `nodemailer`
- `file-saver`
- `tailwindcss`
- `json2csv`

---

Lykke til!
