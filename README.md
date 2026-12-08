# Rudra Dabhi — Full-Stack MERN Portfolio

A full-stack portfolio built with **React**, **Express.js**, **MongoDB (Mongoose)**, **HTML5**, and **modern CSS**, styled with the **Turtle** color palette (`#E5EFC1`, `#A2D5AB`, `#39AEA9`, `#557B83`) and an interactive Light / Dark mode switch.

## Quick Start

1. **Configure Environment (`server/.env`)**
   ```env
   PORT=5050
   MONGODB_URI=mongodb://127.0.0.1:27017/turtle_portfolio
   CLIENT_ORIGIN=http://localhost:5173
   ```
   > If a local MongoDB daemon is not running yet, the Express API automatically activates a local JSON persistence fallback (`server/data/fallback-store.json`) so all features work immediately. Once MongoDB or MongoDB Atlas is connected, run `npm run seed` to populate MongoDB collections.

2. **Run Frontend & Backend Together**
   ```bash
   npm run dev
   ```
   - React + Vite UI: `http://localhost:5173`
   - Express + MongoDB API: `http://localhost:5050/api/health`
