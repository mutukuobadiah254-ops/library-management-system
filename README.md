# Library Management System API

A RESTful Library Management System API built with NestJS, TypeScript, Prisma ORM, and PostgreSQL. It provides book and genre management, user registration, JWT authentication, role-based authorization, input validation, searching, filtering, and pagination.

## Features

- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Role-based authorization using PATRON and LIBRARIAN roles.
- Complete Genre CRUD operations.
- Book creation, retrieval, updating, and deletion.
- Book searching by title and author.
- Filtering books by genre.
- Pagination for book listings.
- Request validation using class-validator.
- PostgreSQL database integration through Prisma ORM.

## Technologies Used

- Node.js
- TypeScript
- NestJS
- Prisma ORM 6
- PostgreSQL
- JWT
- Passport.js
- bcrypt
- class-validator
- class-transformer

## Project Structure

```text
library-management-system/
├── api/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── auth/
│   │   ├── books/
│   │   ├── genres/
│   │   ├── prisma/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── .env.example
│   └── package.json
├── docs/
│   └── postman_collection.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/mutukuobadiah254-ops/library-management-system.git
```

Navigate to the API directory:

```bash
cd library-management-system/api
```

Install dependencies:

```bash
npm install
```

## Environment Configuration

Create a `.env` file inside the `api` directory using `.env.example` as a template.

Configure the following variables:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_long_random_secret"
```

Replace the placeholders with your own database connection string and a secure JWT secret.

Never commit your actual `.env` file or expose your credentials.

## Database Setup

Generate the Prisma Client:

```bash
npx prisma generate
```

Apply database migrations:

```bash
npx prisma migrate deploy
```

Seed the database:

```bash
npx prisma db seed
```

The seed script creates sample genres and books for testing.

## Running the Application

Start the development server:

```bash
npm run start:dev
```

The API runs at:

```text
http://localhost:3000
```

Build the application:

```bash
npm run build
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Authenticate a user and receive a JWT |

### Genres

| Method | Endpoint | Description |
|---|---|---|
| POST | `/genres` | Create a genre |
| GET | `/genres` | Retrieve all genres |
| GET | `/genres/:id` | Retrieve a genre by ID |
| PATCH | `/genres/:id` | Update a genre |
| DELETE | `/genres/:id` | Delete a genre |

### Books

| Method | Endpoint | Description |
|---|---|---|
| POST | `/books` | Create a book |
| GET | `/books` | Retrieve books |
| GET | `/books/:id` | Retrieve a book by ID |
| PATCH | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |

### Book Filtering and Pagination

Examples:

```text
GET /books?genreId=1
GET /books?search=Harry
GET /books?page=1&limit=5
```

The search functionality supports matching book titles and authors.

## Authentication and Authorization

The API uses JWT authentication.

Newly registered users receive the `PATRON` role by default.

The roles are:

- **PATRON:** Can access public book retrieval endpoints.
- **LIBRARIAN:** Can create, update, and delete books.

Protected book operations require a valid JWT bearer token and the LIBRARIAN role.

Example authorization header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Validation and Error Handling

The application uses NestJS ValidationPipe with whitelist and transformation enabled.

DTOs validate incoming data, including:

- Required fields.
- String values.
- Email addresses.
- Minimum and maximum lengths.
- Integer values.
- Valid pagination parameters.
- Valid date strings.

The API also handles common database errors, including duplicate records, missing records, and foreign-key conflicts.

## Testing with Postman

Import the following collection into Postman:

```text
docs/postman_collection.json
```

The collection contains requests for:

- Authentication and registration.
- Genre CRUD operations.
- Book CRUD operations.
- Book searching and filtering.
- Pagination.

Log in to obtain a JWT token before testing protected book operations. Use a LIBRARIAN account for book creation, updating, and deletion.

## Schema Decisions

### User

The User model stores registered users and their authentication details.

- `id`: Auto-incrementing primary key.
- `name`: User's name.
- `email`: Unique email address.
- `password`: Hashed password.
- `role`: PATRON or LIBRARIAN, defaulting to PATRON.
- `createdAt`: Account creation timestamp.

### Genre

The Genre model stores book categories.

- `id`: Auto-incrementing primary key.
- `name`: Unique genre name.
- `books`: Relationship with associated books.

### Book

The Book model stores library book information.

- `id`: Auto-incrementing primary key.
- `title`: Book title.
- `author`: Book author.
- `isbn`: Unique ISBN.
- `totalCopies`: Number of available copies recorded.
- `publishedAt`: Optional publication date.
- `genreId`: Foreign key referencing Genre.
- `createdAt`: Record creation timestamp.

### Relationships

A genre can contain multiple books, while each book belongs to one genre.

The `genreId` foreign key maintains this relationship and prevents deleting a genre that is still referenced by books.

## Security

- Passwords are hashed using bcrypt before storage.
- Authentication uses signed JWT tokens.
- Protected routes require authentication.
- Librarian-only book operations use role-based authorization.
- Environment variables are excluded from version control.

## License

This project was developed as part of the 1 Million Devs learning program.