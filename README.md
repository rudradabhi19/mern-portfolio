# Rudra Dabhi — Full-Stack MERN Portfolio

A full-stack developer portfolio built using **React.js, Node.js, Express.js, MongoDB (Mongoose), HTML5, and modern CSS**.

The portfolio features a responsive interface, interactive Light/Dark mode, dynamic project showcases, MongoDB-powered likes and statistics, and a contact form with persistent message storage.

Designed with the **Turtle color palette**:

`#E5EFC1` · `#A2D5AB` · `#39AEA9` · `#557B83`

## Live Demo

**Portfolio:** https://rudra19.vercel.app

**GitHub Repository:** https://github.com/rudradabhi19/mern-portfolio

## Tech Stack

### Frontend
- React.js 19
- Vite
- JavaScript (ES6+)
- HTML5
- CSS3
- Motion
- Lucide React

### Backend
- Node.js
- Express.js
- RESTful APIs
- Mongoose ODM
- Helmet
- Express Rate Limit

### Database
- MongoDB Atlas
- MongoDB (Local Development)
- JSON Persistence Fallback

### Deployment & Tools
- Git and GitHub
- Vercel — Frontend Hosting
- Render — Backend Hosting
- MongoDB Atlas — Cloud Database

## Features

- Responsive portfolio design for desktop and mobile.
- Interactive Light and Dark themes.
- Dynamic profile, skills, experience, and project sections.
- MongoDB-backed profile and project likes.
- Persistent portfolio statistics and visit tracking.
- Contact form with server-side validation and message storage.
- REST API integration between React and Express.
- Security middleware using Helmet and rate limiting.
- Automatic deployment through GitHub integration.

## Project Structure

```text
mern-portfolio/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── vercel.json
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── data/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── package.json
└── README.md
```

## Local Development Setup

### Prerequisites

- Node.js and npm
- Git
- MongoDB local installation or MongoDB Atlas account

### 1. Clone the Repository

```bash
git clone https://github.com/rudradabhi19/mern-portfolio.git

cd mern-portfolio
```

### 2. Install Dependencies

```bash
npm run install:all
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5050
MONGODB_URI=mongodb://127.0.0.1:27017/turtle_portfolio
CLIENT_ORIGIN=http://localhost:5173
```

For MongoDB Atlas, replace the local MongoDB URI with your Atlas connection string.

**Important:** Never commit `.env` files, database credentials, or secrets to GitHub.

If MongoDB is unavailable, the Express API automatically uses the local JSON persistence fallback at:

`server/data/fallback-store.json`

When MongoDB is connected, the seed script can populate the database:

```bash
npm run seed
```

### 4. Run Frontend and Backend Together

From the project root:

```bash
npm run dev
```

Local development URLs:

| Service | URL |
|---|---|
| React + Vite Frontend | http://localhost:5173 |
| Express Backend API | http://localhost:5050/api/health |

## Production Deployment

The application uses a separate frontend, backend, and cloud database architecture.

| Component | Platform |
|---|---|
| React Frontend | Vercel |
| Express Backend | Render |
| Cloud Database | MongoDB Atlas |

### Frontend — Vercel

- Connected to the GitHub repository.
- Root directory: `client`
- Framework: Vite
- Production URL: https://rudra19.vercel.app
- API requests are forwarded to the Render backend through Vercel rewrites configured in `client/vercel.json`.

### Backend — Render

- Connected to the GitHub repository.
- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`
- Backend API: https://mern-portfolio-api-386z.onrender.com

Configure the following environment variables in Render:

```env
MONGODB_URI=your_mongodb_atlas_connection_string
CLIENT_ORIGIN=https://rudra19.vercel.app
```

Use your actual MongoDB Atlas connection string in the Render environment settings. Do not publish it in this README.

### Database — MongoDB Atlas

MongoDB Atlas stores portfolio information, projects, likes, statistics, and contact form submissions.

Database name:

`portfolio`

## Automatic Deployment Workflow

Both Vercel and Render are connected to the GitHub repository.

The development workflow is:

1. Make changes to the frontend or backend code.
2. Test the changes locally.
3. Commit and push the changes to GitHub.
4. Vercel automatically builds and deploys frontend changes.
5. Render automatically builds and deploys backend changes.
6. Verify the updated application on the live website.

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

Automatic deployment depends on successful builds and the connected GitHub branch configuration.

## Author

**Rudra Dabhi**

Full-Stack Software Developer | B.Sc. IT Engineer

- **Portfolio:** https://rudra19.vercel.app
- **GitHub:** https://github.com/rudradabhi19
- **LinkedIn:** https://linkedin.com/in/rudradabhi
- **Email:** rudradabhi29@gmail.com

---

Built with React, Express, MongoDB, and a focus on continuous learning and software development.