# Mohan Vechangi Portfolio

A React/Vite portfolio with a Node.js/Express API that stores contact-form submissions in MongoDB.

## Run locally

1. Install dependencies:

   ```bash
   npm install
   npm --prefix client install
   npm --prefix server install
   ```

2. For local development, the API connects to `mongodb://127.0.0.1:27017/mohan_portfolio` by default. To use another database, copy `server/.env.example` to `server/.env` and set `MONGODB_URI`.

3. In separate terminals, start the API and frontend:

   ```bash
   npm run dev:server
   npm run dev
   ```

The frontend runs at `http://localhost:5173` and proxies `/api` requests to the API at `http://localhost:5000`. The API provides `GET /api/health` and `POST /api/contact`. On Windows, `start.bat` starts both services.

Create a production frontend build with `npm run build`.

## Deploy

Deploy the `client` directory as a static Vite site and deploy `server` as a Node.js service. Set `MONGODB_URI`, `CLIENT_URL` (the deployed frontend origin), and optionally `PORT` on the API service. Set `VITE_API_BASE_URL` to the deployed API's `/api` URL when building the frontend.

