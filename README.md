# Interview Talent

Interview Talent is a web application for preparing for technical interviews. It brings practice interviews, aptitude questions, voice-based interview sessions, resume creation, and developer profile integrations together in one place.

## Features

- Practice technical interviews with AI-generated questions and review your results.
- Take aptitude quizzes across topics and view your results.
- Run voice interview sessions using Vapi.
- Create and export resumes.
- View GitHub and LeetCode profile information.
- Create an account, sign in, and connect a GitHub account.

## Tech stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS, Radix UI |
| Backend | Node.js, Express, Mongoose |
| Database | MongoDB |
| AI | Groq API |
| Integrations | GitHub OAuth, Vapi |

## Project structure

```text
InterviewTalent/
├── Backend/     # Express API and MongoDB models
└── Frontend/    # React web application
```

## Prerequisites

- Node.js 18 or later and npm
- MongoDB connection string
- Groq API key
- GitHub OAuth credentials for GitHub sign-in and profile connection
- Vapi public key and assistant ID for voice interviews

## Run locally

### 1. Install dependencies

```bash
cd Backend
npm install

cd ../Frontend
npm install
```

### 2. Configure the backend

Create `Backend/.env`:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/interviewtalent
GROQ_API_KEY=your_groq_api_key
ACCESS_TOKEN_SECRET=replace_with_a_long_random_secret
REFRESH_TOKEN_SECRET=replace_with_a_different_long_random_secret
GITHUB_CLIENT_ID=your_github_oauth_client_id
GITHUB_CLIENT_SECRET=your_github_oauth_client_secret
SESSION_SECRET=replace_with_a_long_random_secret
```

The backend also accepts `MONGO_DB_URI` as an alternative to `MONGODB_URI`. Configure GitHub OAuth credentials to use GitHub authentication. Set up a GitHub OAuth application with this local callback URL:

```text
http://localhost:5000/api/v1/users/auth/github/callback
```

### 3. Configure the frontend

Create `Frontend/.env`:

```env
VITE_BACKEND_URL=http://localhost:5000/
VITE_VAPI_API=your_vapi_public_key
VITE_ASSISTANT_ID=your_vapi_assistant_id
```

The Vapi settings are needed for voice interview features. Keep secrets private, and do not commit either `.env` file.

### 4. Start the applications

In one terminal:

```bash
cd Backend
npm run dev
```

In another terminal:

```bash
cd Frontend
npm run dev
```

The frontend is available at [http://localhost:5173](http://localhost:5173), and the backend runs at [http://localhost:5000](http://localhost:5000).

## Available scripts

### Backend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the API with Nodemon |
| `npm run server` | Start the API with Node.js |

### Frontend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## API routes

The backend exposes these route groups under `/api/v1`:

- `/users/auth` — account and authentication endpoints
- `/interview` — interview practice
- `/aptitude` — aptitude practice
- `/resume` — resume features
- `/github` — GitHub integration

## Contributing

Contributions are welcome. Open an issue to discuss a change or submit a pull request with a clear description of what it addresses.
