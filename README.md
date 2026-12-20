# RASAYE — MERN perfume storefront

A responsive, multi-page perfume storefront built with React + Vite, plain CSS, Node.js, Express and MongoDB. The visual direction uses the supplied RASAYE logo and a plum / champagne / ivory palette.

## Included
- Home, Products, product detail, About, Contact and Shopping Bag pages
- Infinite right-to-left promotional ticker
- Header hides while scrolling down and reappears when scrolling upward or moving the pointer to the top edge
- Responsive product cards, category filters, search and price sorting
- Add-to-bag and quantity controls (client-side state)
- Express API for product listing and contact enquiries
- Mongoose Product and Enquiry models plus a seed script

## Requirements
Node.js 18+ and MongoDB Community Server or a MongoDB Atlas connection.

## Run locally

1. Open a terminal in the project root.
2. Install the root helper and app dependencies:
   ```bash
   npm install
   npm run install:all
   ```
3. Create `server/.env` from `server/.env.example`, then set `MONGO_URI` if your MongoDB URL differs.
4. Seed the sample perfume catalogue:
   ```bash
   npm run seed --prefix server
   ```
5. Start both applications:
   ```bash
   npm run dev
   ```
6. Open **http://localhost:5173**. The Express API runs at **http://localhost:5000**.

## API
- `GET /api/health`
- `GET /api/products` — optional `category`, `search`, `featured=true`, `sort=price-low|price-high|newest`
- `GET /api/products/:id`
- `POST /api/enquiries` — JSON body: `{ "name", "email", "subject", "message" }`

## Before launch
- Sample products, prices, descriptions, fragrance notes and promotional offer are demonstration content. Replace them with confirmed RASAYE catalogue and offer details.
- Product photography currently uses remote Unsplash image URLs; replace with licensed product photography or your own uploaded product assets.
- Cart state is currently held in browser memory. Add persistent cart storage, user accounts, order creation and a payment gateway (such as Razorpay) before accepting real orders.
- Set production CORS and `VITE_API_URL`, configure HTTPS, validation, rate limiting and deployment secrets before publishing.
- The contact form stores enquiries in MongoDB. Add email notifications if required.

## Structure
```
client/   React application, pages, components and CSS
server/   Express API, Mongoose models, routes and seed data
```

# RASAYE