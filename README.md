# Siddhesh Sunil Shivade — Portfolio Website

A modern, responsive personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Recharts**, and **EmailJS**.

---

## Quick Content Customization

All personal details, links, skills, projects, experience, and education are managed from a single file:

- `src/data/portfolio.ts`

### Adding Your Links & Assets

1. **LinkedIn & GitHub URLs**:
   Open `src/data/portfolio.ts` and update:
   - `social.githubUsername` (or set `VITE_GITHUB_USERNAME` in `.env`)
   - `social.githubUrl`
   - `social.linkedinUrl`

2. **Project & Repository Links**:
   In `src/data/portfolio.ts`, update `githubUrl`, `liveDemoUrl`, and `social.manualRepositories` fields as your repositories or live demos become available.

3. **EmailJS Contact Form**:
   Create a free account at [EmailJS](https://www.emailjs.com/), configure your email service and template with your recipient email, and set these environment variables:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```
   Required EmailJS template variables: `user_name`, `user_email`, `subject`, `message`.

---

## 1. Downloading & Running Locally

```bash
# Install dependencies
npm install

# Start the development server on http://localhost:3000
npm run dev

# Type-check and build for production
npm run lint
npm run build
```

---

## 2. Uploading to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio setup"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

---

## 3. Deploying on Vercel (Free Tier)

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New Project** and import your portfolio repository.
3. Vercel automatically detects **Vite**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Under **Environment Variables**, add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`, and optionally `VITE_GITHUB_USERNAME`.
5. Click **Deploy**.

---

## 4. Connecting a Custom Domain

1. Open your project in the Vercel dashboard and go to **Settings → Domains**.
2. Enter your custom domain (e.g., `siddheshshivade.com`) and click **Add**.
3. Update your domain registrar's DNS records (`A` record or `CNAME`) as shown by Vercel.
4. Vercel provisions HTTPS/SSL automatically.
