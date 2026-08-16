# Ananda Anugrah Handyanto — Portfolio

Personal portfolio website built with Nuxt 4, showcasing professional projects, technical expertise, and career experience.

## Overview

A modern, responsive portfolio designed for high performance and maintainability. It serves as a central hub for professional identity, technical work, and verifiable credentials.

## Features

- **Responsive Design**: Mobile-first approach with a custom navigation drawer.
- **Tech Showcase**: Categorized visualization of the full technology stack.
- **Project Gallery**: Detailed project cards with technology tagging and live links.
- **Credential Verification**: Structured certificate display with integrated verification links.
- **Interactive Elements**: Three.js-powered particle background and smooth scroll navigation.
- **Dark Mode**: Standardized dark theme utilizing Tailwind CSS v4.

## Tech Stack

- **Framework**: Nuxt 4, Vue 3
- **Styling**: Tailwind CSS v4, PostCSS
- **State & Utilities**: @vueuse/core, Pinia
- **Icons**: Lucide Vue Next
- **Graphics**: Three.js
- **Animations**: Motion Vue
- **Language**: TypeScript

## Project Structure

```text
portofolio/
├── app/
│   ├── assets/        # Global CSS
│   ├── components/    # Reusable UI components
│   ├── composables/   # Navigation and state logic
│   ├── layouts/       # Default page layouts
│   └── app.vue        # Root application entry
├── public/
│   ├── images/
│   │   ├── projects/      # Project preview images
│   │   └── certificates/  # Certificate credentials
│   └── favicon.ico
├── nuxt.config.ts     # Nuxt configuration
└── package.json       # Dependencies and scripts
```

## Local Development

### Install dependencies
```bash
npm install
```

### Development server
```bash
npm run dev
```

### Production build
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

## Customization

### Content Management
- **Projects**: Edit `/app/components/sections/Projects.vue` to update the `projects` array.
- **Certificates**: Edit `/app/components/sections/Certificates.vue` to update the `certificates` array.
- **Experience**: Edit `/app/components/sections/Experience.vue` to update the `timeline` array.
- **Navigation**: Update the `sections` array in `/app/composables/useNavigation.ts`.

### Images
Place new images in the following directories:
- **Projects**: `/public/images/projects/`
- **Certificates**: `/public/images/certificates/`

Use web-optimized formats (WebP preferred) and update the corresponding component `image` field with the relative path starting from `/images/...`.

## Deployment

Hosted at: [https://anandaanugrah.me](https://anandaanugrah.me)

## Author

Ananda Anugrah Handyanto
