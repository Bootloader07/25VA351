# 25VA351 – Full Stack Development (3rd Semester)

This repository contains all coursework, lab experiments, assignments, practical exam submissions, and the semester mini project for **Full Stack Development (25VA351)**.

**Student:** Kanishak Bansal  
**Branch & Section:** CSE (Data Science) – Section A  
**Roll Number:** 2500321540079

---

## Repository Structure

```text
25VA351/
├── FSD_DS_A_KANISHAK_BANSAL/       # Lab experiments, assignments, and practice work
│   ├── Assignments/
│   ├── Events In JS/
│   ├── Experiments/
│   ├── GraphQL/
│   ├── Javascript/
│   ├── Promises/
│   ├── Student Registration by React/studentReg/
│   ├── Student Registraton by HTML/
│   └── ... (practice scripts & text files)
├── MT-1 PRACTICAL EXAM FSD/        # Mid-Term 1 practical exam files
├── MT-2 PRACTICAL EXAM FSD/        # Mid-Term 2 practical exam files
└── url-shortener/                  # FSD Mini Project (URL Shortener)
```

---

## Coursework Overview

- **`FSD_DS_A_KANISHAK_BANSAL/`** – Contains weekly lab experiments, assignments, JavaScript fundamentals, DOM events, Promises, GraphQL practice, and Student Registration forms built with HTML and React.
- **`MT-1 PRACTICAL EXAM FSD/`** – Submission files for the Mid-Term 1 practical examination.
- **`MT-2 PRACTICAL EXAM FSD/`** – Submission files for the Mid-Term 2 practical examination.
- **`url-shortener/`** – Full-stack semester mini project built with Node.js, Express, and MongoDB.

---

## Mini Project: URL Shortener (`url-shortener/`)

LIVE LINK: url-shortener-silk-zeta.vercel.app

A simple full-stack URL Shortener web app built with HTML, CSS, JavaScript, Node.js, Express, and MongoDB.

### Features
- Shorten long URLs into 6-character short links
- Redirect short links to the original website
- Copy shortened URLs with one click
- View all links and click counts on the Analytics page
- Delete saved links

### Tech Stack
- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express
- **Database:** MongoDB (Local), Mongoose

### How to Run
1. Make sure Node.js and local MongoDB are installed and running.
2. Clone this repository and navigate to the project folder:
   ```bash
   git clone https://github.com/Bootloader07/25VA351.git
   cd 25VA351/url-shortener
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   node server.js
   ```
5. Open `http://localhost:3000` in your browser.

### API Routes
- `POST /shorten` – Create a new short URL
- `GET /:shortCode` – Redirect to the original URL and count clicks
- `GET /api/urls` – Get all shortened URLs
- `DELETE /api/urls/:id` – Delete a URL by ID
