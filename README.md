# Pravi E-Seva Center — Training & Course Website

A responsive, interactive EdTech website for **Pravi E-Seva Center** (Sivagiri, Tamil Nadu), built with **React, Vite, Tailwind CSS, and Lucide Icons**.

## Features Included
- **Responsive Navigation**: Desktop & mobile hamburger navigation with quick links (`Home`, `About`, `Courses`, `Syllabus`, `Benefits`, `FAQ`, `Contact`), `Share`, and highlighted `Enrol Now` button.
- **Hero Section**: Headline (*Learn. Apply. Earn.*), custom EdTech learner illustration, floating educational badges, and factual course highlights.
- **Courses Section**: Interactive cards for **Basic E-Sevai Course (₹2,500)** and **Advanced E-Sevai Course (₹5,000)** with detail modals, WhatsApp enquiry links, Call Now buttons, and individual course share links.
- **Expandable Syllabus**: 10 searchable, expandable service modules (Aadhaar, PAN, Ration Card, Voter, Certificates, Udyam/SSC/TNPSC/PSTM, Land & Property, Utility & Civil, Food & Safety, Additional Digital Services) with an explicit official portal & authorisation notice.
- **Interactive Learning Journey**: 5-step roadmap tabs with animated progress bar.
- **WhatsApp Enquiry Form**: Client-side validation that opens WhatsApp (`+91 9566465967`) with a prefilled message (no external database storage).
- **Share & Contact**: Web Share API + Copy Website Link fallback, Google Maps directions to Sivagiri, Tamil Nadu, email, phone, and a floating WhatsApp button.

## How to Run & Preview Locally

1. **Open Terminal / Command Prompt** inside the project folder (`Pravi-E-Seva-Website`).
2. **Install packages** (only needed the first time):
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open the `http://localhost:5173` URL shown in your terminal in any web browser.
4. **Build for production**:
   ```bash
   npm run build
   ```
   To preview the production build locally:
   ```bash
   npm run preview
   ```

## How to Edit Course Details, Fees, or Syllabus
All course names, fees, bullet points, syllabus topics, and FAQs are stored in one editable file:
- `src/data/siteData.js`

