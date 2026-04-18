# Sigenic Partner Portal

Next.js partner portal with ROI calculator, Zendesk support, and knowledge base.

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Click Deploy — no config needed

## Project Structure

```
src/
  app/
    page.js          # Root page (client, wires everything)
    layout.js        # HTML shell + metadata
    globals.css      # Theme variables, buttons, inputs, layout utilities
  components/
    NavBar.js        # Top nav + mobile bottom tab nav
    Dashboard.js     # Stats, tickets, quick actions
    Support.js       # Zendesk ticket submission form
    Calculator.js    # 3-step ROI calculator
    Knowledge.js     # Searchable knowledge base
```

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** CSS Modules + global CSS variables for theming
- **Fonts:** DM Sans + DM Serif Display (Google Fonts)
- **Deploy:** Vercel

## Features

- Light / Dark mode toggle
- Mobile responsive with bottom tab navigation
- ROI Calculator with multi-step wizard
- Zendesk-ready support form
- Searchable knowledge base
- Fully themeable via CSS variables
