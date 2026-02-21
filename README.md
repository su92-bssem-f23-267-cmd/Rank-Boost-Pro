# Rank Boost Pro – SEO Website

A full-stack **PERN** (PostgreSQL, Express.js, React.js, Node.js) SEO services website.

## 🗂 Project Structure

```
RankBoostpr/
├── server/                 # Node.js + Express.js Backend
│   ├── src/
│   │   ├── db.js           # PostgreSQL connection pool
│   │   ├── index.js        # Express server entry point
│   │   ├── schema.sql      # DB schema + seed data
│   │   ├── routes/
│   │   │   └── plans.js    # /api/plans routes
│   │   └── middleware/
│   │       └── errorHandler.js
│   ├── .env                # DB credentials (edit this!)
│   └── package.json
│
├── client/                 # React.js Frontend (Vite)
│   ├── src/
│   │   ├── components/     # Navbar, Hero, Pricing, Contact, Footer
│   │   ├── pages/          # Home, Checkout, Payment, 404
│   │   ├── App.jsx         # Router
│   │   ├── main.jsx        # Entry point
│   │   └── index.css       # Global styles
│   ├── index.html
│   └── package.json
│
└── README.md
```

## 🚀 Quick Start

### 1. Setup PostgreSQL Database

Make sure PostgreSQL is installed. Then run:

```sql
-- Create the database
CREATE DATABASE rankboostpro;

-- Connect to database, then run schema
\c rankboostpro
\i server/src/schema.sql
```

Or using psql:
```bash
psql -U postgres -c "CREATE DATABASE rankboostpro;"
psql -U postgres -d rankboostpro -f server/src/schema.sql
```

### 2. Configure Environment Variables

Edit `server/.env` with your PostgreSQL credentials:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=rankboostpro
DB_USER=postgres
DB_PASSWORD=your_password_here
PORT=5000
```

### 3. Start the Backend

```bash
cd server
npm install
npm start
```

Backend runs on: **http://localhost:5000**

### 4. Start the Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs on: **http://localhost:5173**

## 🔗 Routes

| Route | Description |
|---|---|
| `/` | Home page (Hero + Pricing + Contact) |
| `/checkout/starter` | Starter Spark checkout |
| `/checkout/growth` | Growth Engine checkout |
| `/checkout/pro` | Pro Ranker checkout |
| `/checkout/business` | Business Dominator checkout |
| `/checkout/ultimate` | Ultimate Authority checkout |
| `/payment` | Payment coming soon page |

## 📡 API Endpoints

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/plans` | Get all plans |
| GET | `/api/plans/:slug` | Get single plan |

## 📧 Contact

- **Email:** Toniaflora2024@gmail.com  
- **Telegram:** +12798007315

> **Note:** The website works even without PostgreSQL — it uses built-in fallback plan data, so the frontend is fully functional during development.
