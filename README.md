# ELCIVIS Child Development & Learning Support

Official web application for **ELCIVIS Child Development & Learning Support** (Registered Business Name: **BN 9908998**), located in Ibadan, Oyo State, Nigeria.

> *"Every child. A pathway to progress."*

## Overview

ELCIVIS provides individualized special education, developmental coaching, and learning support for children with Autism Spectrum Disorder (ASD), ADHD, and intellectual disabilities. Led by **Mrs. Elizabeth Elumelu** (M.Ed Learning Disabilities; Ph.D. in View, Intellectual Disability, University of Ibadan), the practice combines structured intervention with empathy and strong family-school partnerships.

## Key Features

- **Brand Identity & Responsive Design**: Warm Alabaster (`#FBF8F3`), Deep Forest Teal (`#183F43`), Sage Green (`#6FA995`), and Terracotta Coral (`#CF816A`) design system with **Fraunces** and **Plus Jakarta Sans** typography and a custom inline ELCIVIS SVG emblem.
- **Core Practice Sections**: Hero gallery, four-pillar Philosophy overview, 2x2 Services & Areas of Support grid, About the Founder profile, and Ibadan location & contact details.
- **Interactive First-Step Support Guide**: Parent-friendly selector for *Autism & Communication*, *ADHD & Focus*, and *Intellectual & Learning Support*, presenting three actionable home tips, a recommended starting pathway, and one-click consultation form pre-fill.
- **Consultation Inquiry & Direct WhatsApp Booking**: Validated consultation form that saves requests to Firebase Firestore and offers one-click dispatch via WhatsApp or Email.
- **Specialist Portal (Admin Inbox)**: Protected clinician inbox accessible from the footer using Google Sign-In to review incoming inquiries in real time, update workflow statuses, record internal notes, and reply directly on WhatsApp.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons
- **Backend / Persistence**: Firebase Firestore & Firebase Authentication (Google Sign-In)
- **Security Rules**: Hardened `firestore.rules` validated with `@firebase/eslint-plugin-security-rules`

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (runs on http://localhost:3000)
npm run dev
```

### Build & Type Check

```bash
# Type-check with TypeScript
npm run lint

# Lint Firestore security rules
npx eslint firestore.rules

# Create production build in dist/
npm run build
```

## Firebase Configuration

Firestore and Authentication are configured via `firebase-applet-config.json` and governed by `firestore.rules` (data schema documented in `firebase-blueprint.json`). Before deploying broadly, review `firestore.rules` and ensure your authorized clinician email addresses are kept up to date.

## Deployment

This project builds to static assets in `dist/` and deploys directly to **Vercel**, **Netlify**, or **Firebase Hosting**:

- **Build command**: `npm run build`
- **Output directory**: `dist`

## Contact

- **Practice**: ELCIVIS Child Development & Learning Support (`BN 9908998`)
- **Address**: Flat B115, School of Nursing Road, Ibadan, Oyo State, Nigeria
- **Phone / WhatsApp**: 08066845767
- **Email**: isiomvana@gmail.com
