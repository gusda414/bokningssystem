# Bokningssystem

A meeting room booking application built with Next.js, TypeScript, Tailwind CSS, and MongoDB.

## Features

- **Boka ett rum** – Start booking flow
- **Välj en tid** – Filter rooms, pick date range, select available time slot
- **Vem bokar** – Enter your name and confirm
- **Bokningsbekräftelse** – Confirmation screen

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/) (local or [Atlas](https://www.mongodb.com/atlas))

## Run with Docker

(no Node.js or MongoDB install required):


docker-compose up


Open [http://localhost:3000](http://localhost:3000). The database is seeded automatically on first start.

To rebuild after code changes:


docker-compose up --build


## Setup (without Docker)

1. Install dependencies:


   npm install
 

2. Copy `.env.example` to `.env.local` and set your MongoDB URI:

  
   cp .env.example .env.local
 

   Edit `.env.local` – for MongoDB Atlas, use your connection string.

3. Seed the database:

   npm run seed
 

4. Run the development server:

 
   npm run dev
 

5. Open [http://localhost:3000](http://localhost:3000).

##Stack

- **Frontend:** Next.js 14, React 18, Tailwind CSS
- **Backend:** Next.js API Routes, TypeScript
- **Database:** MongoDB with Mongoose
