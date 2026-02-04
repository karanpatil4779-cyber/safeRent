# SafeRent India

"SafeRent India" is a web platform designed for tenant advocacy and a transparent property marketplace across Indian metros. It features anonymous reporting, a dynamic color-coded grievance heat map, a risk-aware property marketplace, a landlord portal, and a legal & helpline hub.

## Features

-   **Anonymous Reporting Engine:** Secure portal for tenants to report issues with privacy in mind.
-   **Dynamic Color-Coded Heat Map:** Visualizes grievance density in city zones (Red for Danger, Orange for Alert, Yellow for Moderate, Green for Safe).
-   **Risk-Aware Marketplace:** Property listings include a "Tenant Risk Score" (1-10) calculated from previous reports.
-   **Landlord Portal:** Simple interface for landlords to list properties.
-   **Legal & Helpline Hub:** Localized directory for Indian authorities and a "Smart Agreement" digital workflow simulation.
-   **Analytics Dashboard:** Displays trends and insights from reported grievances.
-   **Pan-India Localization:** Toggle between English and Hindi.

## Technologies Used

-   **Frontend:** React.js, TypeScript, Tailwind CSS, i18next, Leaflet.js, React Leaflet, React Router DOM, Axios.
-   **Backend:** Node.js, Express.js, Mongoose (for MongoDB integration).
-   **Database:** MongoDB.

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

-   Node.js (LTS version recommended)
-   npm (comes with Node.js)
-   MongoDB (local instance or a cloud-hosted one like MongoDB Atlas)

### Setup

1.  **Clone the repository (if applicable) or create the project structure:**

    ```bash
    git clone <repository-url> SafeRent
    cd SafeRent
    ```

    (If you created the project manually, ensure you are in the `SafeRent` directory)

2.  **Backend Setup:**

    Navigate to the `backend` directory and install dependencies:

    ```bash
    cd backend
    npm install
    ```

    Create a `.env` file in the `backend` directory and add your MongoDB URI:

    ```
    MONGODB_URI=mongodb://localhost:27017/saferent
    # Or your MongoDB Atlas connection string
    ```

    (Note: The `backend/index.js` currently uses a fallback `mongodb://localhost:27017/saferent` if `MONGODB_URI` is not set in `.env`.)

3.  **Frontend Setup:**

    Navigate to the `frontend` directory and install dependencies:

    ```bash
    cd ../frontend
    npm install
    ```

### Running the Application

1.  **Start the Backend Server:**

    From the `SafeRent/backend` directory, run:

    ```bash
    node index.js
    ```

    You should see a message indicating the server is running on `http://localhost:3001` and connected to MongoDB.

2.  **Start the Frontend Development Server:**

    From the `SafeRent/frontend` directory, run:

    ```bash
    npm run dev
    ```

    The frontend application will start, usually on `http://localhost:5173` (or another available port). Open this URL in your web browser.

## Project Structure

```
SafeRent/
├── backend/
│   ├── models/
│   │   ├── PropertyListing.js
│   │   └── Report.js
│   ├── node_modules/
│   ├── routes/
│   │   ├── properties.js
│   │   └── reports.js
│   ├── utils/
│   │   └── riskCalculator.js
│   ├── .env (optional)
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── public/
│   │   ├── locales/
│   │   │   ├── en/
│   │   │   │   └── translation.json
│   │   │   └── hi/
│   │   │       └── translation.json
│   │   └── vite.svg
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Footer.tsx
│   │   │   ├── Header.tsx
│   │   │   └── Layout.tsx
│   │   ├── hooks/
│   │   ├── lib/
│   │   │   └── i18n.ts
│   │   ├── pages/
│   │   │   ├── Analytics.tsx
│   │   │   ├── Home.tsx
│   │   │   ├── LandlordPortal.tsx
│   │   │   ├── Legal.tsx
│   │   │   ├── Map.tsx
│   │   │   └── Market.tsx
│   │   ├── services/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── .eslintrc.cjs
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
└── README.md
```

## How to use the application

-   **Home:** Overview of the platform.
-   **Report an Issue:** Submit grievances, optionally with location and media.
-   **Grievance Map:** View a heat map of grievances and individual reports.
-   **Marketplace:** Browse properties with calculated tenant risk scores.
-   **Legal Hub:** Access legal information and simulate rent agreement signing.
-   **Landlord Portal:** List new properties.
-   **Analytics Dashboard:** See trends and breakdowns of grievances.
-   Use the language toggle in the header to switch between English and Hindi.
