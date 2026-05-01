# Panduan Deploy ke Vercel

## File/folder yang wajib muncul di GitHub

```text
api/
assets/
frontend/
lib/
app.js
index.html
landing.css
package-lock.json
package.json
portal.html
seed.json
server.js
styles.css
vercel-entry.js
vercel.json
```

Kalau folder `api`, `assets`, `frontend`, atau `lib` tidak muncul di GitHub, berarti upload belum lengkap.

## Cara upload yang benar

Di GitHub, gunakan **Add file → Upload files**, lalu drag **semua isi folder hasil extract**, bukan hanya file yang terlihat di root.

Cara paling aman adalah lewat Git:

```bash
git add .
git commit -m "Clean Vercel deploy"
git push
```

## Deploy

1. Vercel → Add New Project
2. Import GitHub repo
3. Framework Preset: Other
4. Deploy
