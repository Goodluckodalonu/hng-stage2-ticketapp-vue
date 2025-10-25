## **README.md — Vue Implementation**

````markdown
# Ticket Management Web App — Vue.js Version

This is the **Vue 3 implementation** of the HNG Stage 2 Multi-Framework Ticket Management App.  
It delivers the same clean design and features as the React and Twig versions, following a unified layout and logic structure.

---

## Overview

The app allows users to:
- **Sign up / Log in** (simulated authentication using localStorage)
- **Create, view, update, and delete tickets**
- **Track ticket statuses** (“open”, “in_progress”, “closed”)
- **View summary statistics** on a protected dashboard
- **Logout securely** (clears session and redirects)

Built with **Vue 3 + Vite**, using the Composition API for reactivity and `vue-router` for navigation.

---

## Frameworks & Libraries Used

| Purpose | Library / Tool |
|----------|----------------|
| Core Framework | [Vue 3](https://vuejs.org/) |
| Build Tool | [Vite](https://vitejs.dev/) |
| Routing | [Vue Router](https://router.vuejs.org/) |
| State Management | Composition API / reactive() |
| Notifications | [vue3-toastify](https://github.com/KABBOUCHI/vue3-toastify) |
| Styling | Vanilla CSS |
| Form Validation | Custom inline + toast feedback |

---

## Features

**Landing Page**
- Wavy SVG hero background and decorative circles  
- Clear call-to-action buttons (“Login”, “Get Started”)  
- Responsive layout (max-width 1440px, centered)

**Authentication**
- Login and Signup pages with form validation  
- Inline + toast feedback for invalid input  
- Uses `localStorage` key `ticketapp_session` for simulated login

**Dashboard**
- Displays summary:
  - Total Tickets
  - Open Tickets
  - Resolved Tickets
- Navigation link to Ticket Management screen  
- Logout button clears session and redirects to `/auth/login`

**Ticket Management (CRUD)**
- Create, view, edit, and delete tickets  
- Real-time validation for title and status  
- Inline + toast feedback for errors  
- Confirmation before deleting a ticket  
- Persistent storage in `localStorage`

---

## Setup & Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Goodluckodalonu/hng-stage2-ticketapp-vue.git
   cd hng-stage2-ticketapp-vue
````

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser at**

   ```
   http://localhost:5173
   ```

---

## Authentication Details

* Simulated using `localStorage`
* Session key: `ticketapp_session`
* Unauthenticated users are redirected to `/auth/login`

**Example Credentials**

```
email: test@user.com
password: 123456
```

---

## Data Validation Rules

| Field         | Type   | Required | Notes                                      |
| ------------- | ------ | -------- | ------------------------------------------ |
| `title`       | string | yes        | Must not be empty                          |
| `status`      | string | yes        | Must be "open", "in_progress", or "closed" |
| `description` | string | no        | Optional (max 250 characters)              |

Errors display inline or as toast messages.

---

## Layout & Design Consistency

* Max width: **1440px**, centered container
* **SVG wave** hero section and **decorative circles**
* **Card-style** layouts for features, tickets, and stats
* Responsive:

  * Mobile → stacked layout
  * Tablet/Desktop → grid layout
* Status colors:

  * `open` → Green tone
  * `in_progress` → Amber tone
  * `closed` → Gray tone

---

## Accessibility & Best Practices

* Semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`)
* Visible focus indicators
* Alt text for images
* Color contrast meets WCAG AA
* Keyboard navigation supported

---

## State & Logic Structure

* **AuthStore (Reactive)** — Manages session, signup/login
* **TicketStore (Reactive)** — Handles ticket CRUD operations
* **Router Guards** — Protect dashboard & ticket routes
* **Components** — Navbar, Footer, TicketCard, StatsBox, Forms

---

## Known Issues

* No backend persistence (mocked with localStorage)
* Refresh may be needed after ticket deletion if multiple tabs open

---

## Related Repositories

| Framework        | Repo Link                                                                                   |
| ---------------- | ------------------------------------------------------------------------------------------- |
| React Version | [hng-stage2-ticketapp-react](https://github.com/Goodluckodalonu/hng-stage2-ticketapp-react) |
| Twig Version  | [hng-stage2-ticketapp-twig](https://github.com/Goodluckodalonu/hng-stage2-ticketapp-twig)   |
| Root Repo     | [hng-stage2-ticketapp-root](https://github.com/Goodluckodalonu/hng-stage2-ticketapp-root)   |

---

## Author & Feedback

Built by **Goodluck Odalonu** for **HNG Stage 2 Frontend Task**
This project is **open-source** feedback and contributions are welcome!

> Star ⭐ the repo or open an issue if you’d like to suggest improvements.
