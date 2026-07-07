# Smart Bharat – AI-Powered Civic Companion

**Smart Bharat – AI-Powered Civic Companion** is a generative AI-enabled civic services platform that simplifies citizen-state interactions. It helps Indian citizens understand complex government services, prepare required documentation, and file and track public complaints.

---

## 🏛️ Chosen Vertical
**Smart Bharat Civic Services Vertical** (Digital Public Infrastructure & E-Governance)

---

## 💡 Approach and Logic
The platform combines three core modules to create a seamless, cohesive pipeline that guides citizens from information lookup to problem resolution:

1. **AI Civic Companion**: Explains civic processes in simple terms, lists document requirements, and provides step-by-step assistance in the user's preferred language (English / Hindi).
2. **Find a Service & Interactive Checklists**: Offers a catalog of the 8 most common public services. When a citizen asks the AI or browses a service, they get a checklist. They can tick off documents as they prepare them, bridging the gap between "what is required" and "am I ready to apply?".
3. **Report an Issue & Track Complaint**: If a service fails or a municipal problem arises (e.g. potholes, streetlights), the citizen submits a local issue. The app records it, tracks its lifecycle, and lets them simulated-cycle the status (Pending ➔ In Progress ➔ Resolved), showing how an integrated civic reporting system responds in real time.

By placing AI assistance, checklist management, and complaint filing under a single unified dashboard, citizens avoid navigating multiple confusing portals.

---

## ⚙️ How the Solution Works
- **Next.js 14 App Router Frontend**: A fast, responsive, and mobile-friendly Single-Page Application (SPA) designed with a premium, national-themed dark aesthetic.
- **Gemini 2.5 Flash API**: Powering the AI Companion. Accessed via a secure server-side Next.js route (`/api/chat`) to protect API keys. System instructions are dynamically tailored to Indian civic contexts, translating outputs natively.
- **Client-Side State & localStorage**: Document checklists and complaint reports persist locally in the user's browser, eliminating database lag and maintaining state across reloads.
- **Vercel Native Deployment**: Ready for zero-config deployment on Vercel with serverless API route handlers.

---

## 📌 Assumptions Made
- **Local Persistence**: `localStorage` is used instead of a relational database for complaint tracking to keep the client setup fast and serverless.
- **Status Lifecycle Simulation**: A "Cycle Status" trigger is provided for complaints to simulate progress tracking from municipality departments.
- **Hardcoded Catalog**: Service lists and document types represent UIDAI, Income Tax Dept, MEA, and state guidelines, but are hardcoded for speed and stability.

---

## 🛠️ Tech Stack
- **Core Framework**: [Next.js 14](https://nextjs.org/) (App Router & React 18)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
- **AI Core**: [Google Generative AI SDK](https://www.npmjs.com/package/@google/generative-ai) (`gemini-2.5-flash`)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Setup Instructions

### 1. Clone and Navigate
```bash
git clone https://github.com/vishakhakumari394-blip/smart_bharat_civic.git
cd smart_bharat_civic
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory:
```bash
touch .env.local
```
Add your Google AI Studio API Key and select the model:
```env
GEMINI_API_KEY=your_google_studio_api_key_here
GEMINI_MODEL=gemini-2.5-flash
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 5. Build for Production
```bash
npm run build
```
