# 70s Disco Roller Skating Calendar

A personalized daily schedule and energy tracking application with a vibrant 70s Disco Roller Skating theme, designed to assist individuals who benefit from routine and visual schedules. This application aims to provide a clear, engaging, and customizable way to manage daily activities and monitor personal energy levels.

## Features

*   **Daily/Weekly Schedule Visualization:** Clearly displays daily routines and upcoming events.
*   **Energy Level Tracking:** Tasks are associated with an "energy" impact, allowing users to track their energy fluctuations throughout the day.
*   **Customizable Schedule:** Easily modify and manage your entire weekly schedule using a simple JavaScript file.
*   **70s Disco Theme:** Engaging visual elements inspired by the disco era and roller skating culture.
*   **Responsive Design:** Optimized for both desktop and mobile viewing experiences.

## Technologies Used

*   **React:** A JavaScript library for building user interfaces.
*   **Vite:** A fast frontend build tool that provides a lightning-fast development experience.
*   **CSS Modules:** For scoped, modular, and maintainable component-level styling.
*   **Node.js & npm:** For package management and running build scripts.

## Setup

To get this project up and running on your local machine:

### Prerequisites

*   Node.js (LTS version recommended)
*   npm (comes with Node.js)

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/sc12msw/autism-calendar-sw.git
    cd autism-calendar-sw
    ```
2.  Install project dependencies:
    ```bash
    npm install
    ```

## Running Locally

To start the development server:

```bash
npm run dev
```

This will open the application in your browser, typically at `http://localhost:5173`.

## Editing the Schedule

The schedule data is managed through a CSV file (`public/schedule.csv`), making it easy to define and update your weekly routine using any spreadsheet editor (like Excel or Google Sheets).

1.  **Edit `public/schedule.csv`:**
    Open this file in your spreadsheet editor or a text editor.
    *   **title:** The name of the event.
    *   **startHour / startMinute:** When the event starts (24-hour format).
    *   **endHour / endMinute:** When the event ends.
    *   **energy:** The energy impact (positive for gain, negative for drain).
    *   **day:** The day of the week (0 = Sunday, 1 = Monday, ..., 6 = Saturday). Leave blank if using repeat rules.
    *   **repeat-weekday:** Set to `true` if the event repeats Monday through Friday.
    *   **repeat-weekend:** Set to `true` if the event repeats on Saturday and Sunday.
    *   *Note: If both repeat columns are `true`, the event repeats every day.*

### Advanced: Using the Generation Script
Alternatively, you can edit `scripts/generateSchedule.cjs` and run it to regenerate the CSV:
```bash
node scripts/generateSchedule.cjs
```

## Deployment to GitHub Pages

This project is configured for easy deployment to GitHub Pages.

1.  **Ensure you have committed your changes** (including any updates to the schedule and the `CNAME` file).
2.  **Run the deploy script:**
    ```bash
    npm run deploy
    ```
    This command will build your application and push the production-ready code to the `gh-pages` branch of your repository.

### Custom Domain Setup (e.g., `shog.tojourn.uk`)

If you wish to use a custom domain:

1.  **`public/CNAME` file:** Ensure this file exists in your `public` directory and contains your custom domain (e.g., `shog.tojourn.uk`). The `npm run deploy` command will automatically copy this file to your `gh-pages` branch.
2.  **DNS Configuration:** Go to your domain registrar's DNS settings and add a CNAME record:
    *   **Host/Name:** `calendar` (or your subdomain prefix)
    *   **Target/Value/Points to:** `sc12msw.github.io` (your GitHub Pages primary domain)

It may take some time for DNS changes to propagate across the internet.

## Screenshot / Demo

*(Add a screenshot or link to a live demo here)*