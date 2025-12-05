**Backend — Setup & Notes**
- **Prerequisites:** Node (`>= 20.19` recommended, use Node 24 LTS if possible), `npm`, a running PostgreSQL instance, and `git`.
- **Env file:** Create `backend/.env` with `DATABASE_URL` (example: ``DATABASE_URL="postgresql://postgres:Admin@localhost:5432/crud?schema=public"``).
- **Install dependencies:**
	- `cd backend`
	- `npm install`
- **Prisma (ORM):**
	- Schema: edit `backend/prisma/schema.prisma` to model your tables.
	- Generate client: `npx prisma generate` (regenerates `node_modules/@prisma/client`).
	- Apply schema to DB (development): either
		- `npx prisma migrate dev --name init` (interactive, creates migrations and `_prisma_migrations`), or
		- `npx prisma db push` (non-interactive, syncs schema to DB without creating migration files).
- **Run the server (dev):** `npm run dev` (from `backend`). The API listens by default on `http://localhost:3000`.

**API Endpoints (example from this project)**
- `GET /api/health` : Health check endpoint (no body)
- `GET /api/products` : List all products
- `POST /api/products` : Create a product (JSON body). Fields used in this project:
	- `nombre` (string)
	- `precio` (number)
	- `stock` (integer, optional)

Example `curl` for creating a product:
```
curl -X POST http://localhost:3000/api/products \
	-H "Content-Type: application/json" \
	-d '{"nombre":"Producto prueba","precio":19.95,"stock":10}'
```

Example `curl` for listing products:
```
curl http://localhost:3000/api/products
```

**Code structure (backend)**
- `src/index.ts` : App bootstrap
- `src/routes/api.ts` : API routes registration
- `src/controllers/*.ts` : Controllers handle request/response
- `src/services/*.ts` : Business logic
- `src/repositories/*.ts` : Database access (Prisma client usage)
- `prisma/schema.prisma` : Prisma schema

**Notes & Troubleshooting**
- If `import { PrismaClient } from '@prisma/client'` is marked as missing, run `npx prisma generate` and restart your editor.
- Prisma CLI / `@prisma/client` versions require modern Node: if you see `ERR_REQUIRE_ESM` or `EBADENGINE`, update Node (use `nvm` or installer) or use compatible Prisma versions.
- If `prisma migrate dev` detects drift or you need a non-interactive sync, consider `npx prisma db push` (note: may drop or alter tables).
- Decimal/monetary fields: map SQL `DECIMAL(10,2)` to Prisma `Decimal @db.Decimal(10,2)` and pass values as strings (e.g. `precio: precio.toString()`).

**Suggested next improvements**
- Add validation (e.g., `zod` or `joi`) for request bodies.
- Add logging (winston / pino) and error middleware.
- Add tests for controllers/services.
- Add Dockerfile / docker-compose for consistent local DB and environment.

---

If you want, I can also add a short `frontend` section describing how to point the Angular app to this API and example requests.

