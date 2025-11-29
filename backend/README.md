## 🚀 Getting Started

### Installation

```bash
npm install
```

### Environment Setup

Rename `env` file to `.env` in the backend directory:

```env
DATABASE_URL="file:../database/data.sqlite"
```

### Database Setup

If starting fresh, run Prisma migrations:

```bash
npx prisma migrate dev
```

To view/edit database in Prisma Studio:

```bash
npx prisma studio
```

### Running the Server

Development mode (with auto-reload):
```bash
npm run dev
```

The server will start at:
- **API Endpoint**: http://localhost:4000/graphql
- **GraphQL IDE**: http://localhost:4000