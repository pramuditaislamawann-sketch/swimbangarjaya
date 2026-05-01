# Swim Bangar - Vercel Deploy Ready

Paket ini sudah dirapikan untuk deploy dari GitHub ke Vercel tanpa edit code manual.

## Cara deploy

1. Extract ZIP ini.
2. Upload **semua isi folder hasil extract** ke GitHub, termasuk folder:
   - `api/`
   - `assets/`
   - `frontend/`
   - `lib/`
3. Buka Vercel.
4. Pilih **Add New Project**.
5. Import repository GitHub.
6. Klik **Deploy**.

Tidak perlu mengisi Install Command, Build Command, atau Output Directory secara manual karena sudah diatur di `vercel.json`.

## Cek setelah deploy

Buka:

```text
https://domain-kamu.vercel.app/api/health
```

## Database

Deploy pertama bisa jalan memakai mode demo sementara (`json` di `/tmp`). Data mode ini tidak permanen.

Untuk production sungguhan, gunakan PostgreSQL/Supabase/Neon dan isi Environment Variables di Vercel:

```env
NODE_ENV=production
DB_PROVIDER=postgres
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE
PGSSL=require
SESSION_SECRET=ganti_dengan_random_secret_panjang_minimal_32_karakter
LOG_DIR=/tmp/swimbangar-logs
APP_ROOT_DIR=/var/task
```
