# Server

.env example in `.env.example`.

Install and run:

```bash
cd server
npm install
npm run dev
```

Seed sample data:

```bash
npm run seed
```

APIs:
- POST /api/auth/signup
- POST /api/auth/login
- POST /api/employees
- GET /api/employees
- GET /api/employees/:id
- PUT /api/employees/:id
- DELETE /api/employees/:id
- GET /api/employees/search
- POST /api/ai/recommend

Configure `MONGODB_URI`, `JWT_SECRET`, and `OPENAI_API_KEY` in `.env` for production.
