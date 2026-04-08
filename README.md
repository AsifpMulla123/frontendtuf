# Interactive Wall Calendar Component

## Overview

This project is a high-fidelity, interactive React/Next.js component designed for a Frontend Engineering Challenge. The objective was to translate a static physical wall calendar design into a functional, responsive, and user-friendly web component[cite: 4]. The UI emulates a real-world aesthetic, featuring a prominent hero image, a monthly date grid, and an integrated notes system.

## Features

### Core Requirements

- **Wall Calendar Aesthetic:** Features a "binding ring" strip and a hero image area that serves as the visual anchor for each month.
- **Day Range Selector:** Allows users to select a start and end date across the grid. It includes distinct visual states for the start date, end date, and the days in between.
- **Integrated Notes Section:** A dedicated functional area for jotting down general monthly memos or attaching specific notes to a selected date range.
- **Full Responsiveness:** The layout adapts flawlessly to different screen sizes, utilizing side-by-side panels for desktop and a vertically stacked arrangement for mobile.

### Creative Extras (Stand Out Features)

- **Dynamic Theme Switching:** The UI accent colors and "season labels" automatically update based on the current month's theme.
- **Data Persistence:** Uses `localStorage` to ensure user notes and selection data persist across browser refreshes.
- **Advanced Navigation:** A unified state management system prevents year-calculation errors when navigating between December and January.
- **Holiday Markers:** Visual indicators for major indian holidays integrated directly into the calendar grid.
- **Accessibility (a11y):** Enhanced with semantic HTML, ARIA labels, and high-contrast color palettes for better readability and screen-reader support.

## Technical Choices

- **Framework:** **Next.js (App Router)** for optimized performance and modern component architecture.
- **Styling:** **Tailwind CSS** for a utility-first approach to styling, ensuring rapid development of the physical calendar aesthetic and responsive layouts.
- **State Management:** React `useState` and `useEffect` hooks for handling complex date logic and range selection without external state libraries.
- **Persistence:** `localStorage` API for client-side data storage as per the challenge guidelines.

## Project Structure

```text
src/
├── app/
│   ├── layout.js         # Global metadata and font setup
│   └── page.js           # Main entry point
├── components/
│   └── calendar/
│       ├── WallCalendar.js # Parent component & state controller
│       ├── MonthHero.js    # Navigation and image display
│       ├── DayGrid.js      # Interactive date grid logic
│       ├── Sidebar.js      # Notes and range selection display
│       └── constants.js    # Month themes, holidays, and helpers
└── public/
    └── images/             # Static calendar hero images
```

## Setup Instructions

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/AsifpMulla123/frontendtuf
    cd frontendtuf
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Add Images:**
    Ensure your local images are placed in `/public/images/calendar/` and named by month (e.g., `january.jpg`, `february.jpg`).

4.  **Run the development server:**

    ```bash
    npm run dev
    ```

5.  **Build for production:**
    ```bash
    npm run build
    npm start
    ```

## Evaluation Criteria Met

- **Strictly Frontend:** Focused entirely on UI/UX and client-side logic.
- **Code Quality:** Modular component architecture with clean separation of concerns.
- **Responsiveness:** Graceful layout collapses for mobile usability.
- **UX/UI Detail:** High-contrast text, accessibility labels, and intuitive range selection feedback.
