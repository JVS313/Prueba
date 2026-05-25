# CSC Relationship CRM (MVP)

## Stack
Next.js 14 + TypeScript + Tailwind + Prisma (SQLite), preparada para PostgreSQL.

## Setup
1. `npm install`
2. Copia `.env.example` a `.env`
3. `npx prisma generate`
4. `npx prisma migrate dev --name init`
5. `npm run db:seed`
6. `npm run dev`

## Rutas
Incluye todas las rutas solicitadas: dashboard, contacts, companies, opportunities, activities, events, follow-ups, email-drafts, relationship-intelligence, settings, y subrutas `new` e `[id]`.

## IA (modo mock)
`lib/services/aiEmailService.ts` soporta `AI_PROVIDER=mock` y deja preparada la integración real sin exponer keys al cliente.

## Datos sensibles
- Estructura multiusuario con `userId`.
- Soft delete en entidades principales.
- No envío automático de emails; solo borradores.

## Import/Export
Utilidad CSV en `lib/utils/csv.ts` lista para endpoints de importación/exportación.
