# GraphQL Node.js Example

Contoh implementasi GraphQL menggunakan Node.js, Express, dan Apollo Server.

## Tech Stack

- Node.js
- Express
- GraphQL
- Apollo Server

## Installation

Clone repository

```bash
git clone https://github.com/sumartoato/graphql.git
cd graphql
```

Install dependency

```bash
npm install
```

Copy environment

```bash
cp .env.example .env
```

Jalankan aplikasi

```bash
npm run dev
```

atau

```bash
npm start
```

Server akan berjalan di

```
http://localhost:3000
```

GraphQL Endpoint

```
http://localhost:3000/graphql
```

## Contoh Query

```graphql
query {
  users {
    id
    name
    email
  }
}
```

## Contoh Mutation

```graphql
mutation {
  createUser(
    name: "Sumarto"
    email: "sumarto@example.com"
  ) {
    id
    name
    email
  }
}
```

## Project Structure

```
src/
│
├── schema/
├── resolvers/
├── models/
├── controllers/
├── config/
├── app.js
└── server.js
```

## Author

Sumarto

GitHub:
https://github.com/sumartoato