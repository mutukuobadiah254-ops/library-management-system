# Library Management System API

A backend application built with NestJS, Prisma ORM, and PostgreSQL for managing library users, book genres, and books.

## Technologies

- Node.js 22
- NestJS 12
- TypeScript
- Prisma ORM 6
- PostgreSQL (Neon)

## Project Structure

```text
api/
├── prisma/
│   ├── migrations/
│   │   ├── 0_baseline/
│   │   └── 20261201002857_init_library_management/
│   ├── schema.prisma
│   └── seed.js
├── src/
├── test/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` and provide your PostgreSQL connection URL.

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require&connect_timeout=30"
```

Never commit your actual `.env` file or expose database credentials.

### 3. Generate Prisma Client

```bash
npx prisma generate
```

### 4. Apply database migrations

```bash
npx prisma migrate deploy
```

### 5. Seed the database

```bash
npx prisma db seed
```

The seed script creates four genres and fifteen books. It uses upsert operations to avoid creating duplicate records when executed repeatedly.

## Database Models

### User

Stores library user information.

- `id`: Auto-incrementing primary key.
- `name`: User's name.
- `email`: Unique email address.
- `role`: PATRON or LIBRARIAN.
- `createdAt`: Automatically generated creation timestamp.

### Genre

Stores book categories.

- `id`: Auto-incrementing primary key.
- `name`: Unique genre name.
- `books`: Related books.

### Book

Stores library book information.

- `id`: Auto-incrementing primary key.
- `title`: Book title.
- `author`: Book author.
- `isbn`: Unique ISBN.
- `publishedAt`: Optional publication date.
- `genreId`: Foreign key referencing Genre.
- `genre`: Related Genre.
- `createdAt`: Automatically generated creation timestamp.

## Schema Decisions

1. **Role enum:** An enum restricts user roles to PATRON and LIBRARIAN, preventing invalid role values. New users default to PATRON.

2. **Unique constraints:** Email addresses, ISBNs, and genre names are unique to prevent duplicate records.

3. **One-to-many relationship:** A genre can contain multiple books, while each book belongs to exactly one genre.

4. **Foreign key constraint:** The `genreId` field establishes the relationship between Book and Genre and maintains referential integrity.

5. **Optional publication date:** `publishedAt` is nullable because publication dates may not always be available.

6. **Automatic timestamps:** The `createdAt` fields use `@default(now())` to record when records are created.

7. **Existing database table:** The pre-existing `playing_with_neon` table is retained in the Prisma schema to preserve the original database table.

## Available Commands

| Command | Purpose |
|---|---|
| `npm run start` | Start the application |
| `npm run start:dev` | Start in development mode |
| `npm run build` | Build the application |
| `npx prisma generate` | Generate Prisma Client |
| `npx prisma migrate status` | Check migration status |
| `npx prisma migrate deploy` | Apply pending migrations |
| `npx prisma db seed` | Populate the database |
| `npx prisma studio` | Open Prisma Studio |

## Verification

The database was verified to contain:

- 4 book genres.
- 15 books.
- Correct Book-to-Genre relationships.

The NestJS application build completed successfully.