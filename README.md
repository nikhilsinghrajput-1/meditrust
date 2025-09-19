# MediTrust Digital

This is a modern, responsive, and AI-powered web application for a multi-specialty healthcare provider called "MediTrust Digital". It's built with Next.js and Genkit, and designed to provide a seamless user experience for patients.

## ✨ Features

*   **AI-Powered Symptom Checker:** Users can describe their symptoms and get instant triage advice and suggestions for appropriate medical specialties.
*   **Smart Appointment Booking:** An intelligent system that suggests optimal appointment times based on patient symptoms and doctor availability.
*   **Find a Doctor:** A comprehensive directory of physicians, with profiles, specialties, and ratings.
*   **Specialties Overview:** A detailed look at the various medical specialties offered.
*   **Insurance Information:** A list of accepted insurance partners.
*   **Responsive Design:** A fully responsive and mobile-first user interface.
*   **Modern Tech Stack:** Built with the latest web technologies for a fast and reliable experience.

## 🚀 Tech Stack

*   **Framework:** [Next.js](https://nextjs.org/) (App Router)
*   **AI/Generative:** [Genkit](https://firebase.google.com/docs/genkit)
*   **UI:** [React](https://reactjs.org/) with [TypeScript](https://www.typescriptlang.org/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **Components:** [ShadCN UI](https://ui.shadcn.com/)
*   **Icons:** [Lucide React](https://lucide.dev/)

## 🏁 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   Node.js (v18 or higher)
*   npm

### Installation & Running Locally

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/meditrust-digital.git
    cd meditrust-digital
    ```

2.  **Install NPM packages:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root of the project and add your Google AI API key:
    ```
    GEMINI_API_KEY=your_google_ai_api_key_here
    ```

4.  **Run the development server:**
    This will start the Next.js application and the Genkit flows.
    ```bash
    npm run dev
    ```

5.  **Run Genkit in a separate terminal:**
     ```bash
    npm run genkit:watch
    ```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result. The Genkit developer UI will be available at [http://localhost:4000](http://localhost:4000).

## 🔧 Available Scripts

*   `npm run dev`: Starts the Next.js development server.
*   `npm run build`: Builds the application for production.
*   `npm run start`: Starts a production server.
*   `npm run lint`: Runs ESLint to find and fix problems in the code.
*   `npm run genkit:dev`: Starts the Genkit development server.
*   `npm run genkit:watch`: Starts the Genkit development server in watch mode.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.
