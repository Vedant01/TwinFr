# TwinFr 🪞

**Your AI Writing Twin** — Extract your unique writing voice without any existing content.

## What is This?

TwinFr asks you research-backed questions about your writing preferences and generates a "Voice DNA" prompt you can paste into any LLM (ChatGPT, Claude, Gemini) to make it write exactly like you.

**No writing samples needed.** Just answer 22 questions.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
twinfr/
├── src/
│   ├── main.js              # App controller (5 screens)
│   ├── questions.js         # 22 research-backed questions
│   ├── profile-generator.js # Voice DNA generation
│   ├── storage.js           # Progress persistence
│   ├── payment.js           # Razorpay integration (TODO)
│   └── style.css            # Premium cream/serif design
├── api/                     # Vercel serverless functions
│   ├── verify-payment.js    # Payment verification (moat)
│   └── generate-profile.js  # Profile generation (moat)
├── vercel.json              # Deployment config
└── index.html               # Entry point
```

## 💰 Payment Setup (Razorpay)

1. Create a Razorpay account at https://razorpay.com
2. Get your API keys from Dashboard → Settings → API Keys
3. Add to Vercel environment variables:
   - `RAZORPAY_KEY_ID` - Your key ID
   - `RAZORPAY_KEY_SECRET` - Your key secret
4. Update `src/payment.js` with your `key_id`

For development, the app includes a "Dev Mode" bypass button.

## 🚢 Deploy to Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `RAZORPAY_KEY_ID`
   - `RAZORPAY_KEY_SECRET`
   - `ALLOW_DEV_MODE=false` (for production)
4. Deploy!

## 🏰 The Moat

Unlike competitors that require writing samples, TwinFr:

1. **Extracts voice from scratch** using psychology-backed questions
2. **Server-side generation** — algorithm never exposed to client
3. **Payment-gated results** — free to answer, pay to unlock
4. **Session tokens** — prevents URL sharing of results

## 📝 How Users Use It

1. Answer 22 questions about writing style
2. Pay $5 (one-time)
3. Get Voice DNA prompt
4. Paste into any AI chat
5. Ask AI to write in their voice

## 🎨 Design System

- **Palette**: Cream ivory (`#FFFDF8`) + gold accents (`#C9A962`)
- **Typography**: Playfair Display (headings) + Source Serif (body)
- **Aesthetic**: Luxury editorial, Aesop-inspired

## TODO

- [ ] Complete Razorpay integration after account setup
- [ ] Add email collection for regeneration links
- [ ] Consider adding "celebrity voice" templates (future monetization)
