SHERWIN DOHINOG - BSIT OJT PORTFOLIO (DIRECT SILENT EMAIL MAILER)
=================================================================

What Changed in v5:
- Removed ALL mailto: / browser redirect fallbacks so clicking "Send Message" NEVER opens Chrome, Gmail, or a separate email app.
- Emails send 100% silently in the background right on the page and display a green confirmation message immediately.

Two Ways to Use the Direct Mailer:

METHOD 1: Zero-Server Live Hosting (Recommended for Vercel / GitHub Pages)
1. Upload the files in this folder (index.html, style.css, script.js, and the 5 image files) to Vercel or GitHub Pages.
2. Open your live site URL, fill out the Contact form, and click "Send Message" once.
3. Open your inbox (dohinogsherwin@sac.edu.ph) and click the one-time "Activate Form" link from FormSubmit.
4. Done! Every future visitor message will be emailed straight to dohinogsherwin@sac.edu.ph in the background.
   (Optional: You can also paste EmailJS keys inside EMAIL_CONFIG in script.js if you prefer EmailJS.)

METHOD 2: Self-Hosted Node.js + Nodemailer Backend (Included in /optional-node-mailer)
1. Open a terminal inside `optional-node-mailer/` and run: npm install
2. Copy `.env.example` to `.env` and add your Gmail address and 16-character Google App Password.
3. Run: npm start
