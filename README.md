# CG Production & Marketing — Next.js Website

## Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

## Project Structure

```
cg-marketing/
├── app/
│   ├── layout.tsx          # Root layout (Navbar + Footer)
│   ├── globals.css         # Global styles + Tailwind
│   ├── page.tsx            # Home page
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services page
│   └── contact/
│       └── page.tsx        # Contact page
├── components/
│   ├── Navbar.tsx          # Sticky responsive navbar
│   ├── Footer.tsx          # Footer with links & socials
│   └── ScrollReveal.tsx    # Intersection observer animation
├── tailwind.config.ts
├── next.config.js
└── package.json
```

## Customization

### Add Real Logo Image
Replace the SVG logo in `Navbar.tsx` and `Footer.tsx` with:
```tsx
import Image from 'next/image'
<Image src="/logo.png" alt="CG Marketing" width={48} height={48} />
```
Place your logo PNG files in the `public/` folder.

### Update Contact Info
Edit phone, website, and social links in:
- `components/Navbar.tsx`
- `components/Footer.tsx`
- `app/contact/page.tsx`

### Connect Contact Form
Replace the `handleSubmit` function in `app/contact/page.tsx` with your API call:
```ts
const handleSubmit = async (e) => {
  e.preventDefault()
  await fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify({ ...formData, services: selectedServices })
  })
  setSubmitted(true)
}
```

### Add Real Images
Use Next.js `<Image>` component with photos in the `public/` folder for hero sections and team photos.

## Brand Colors
- **Red**: `#E01F26`
- **Black**: `#0A0A0A`
- **Dark Gray**: `#111111` / `#1A1A1A`

## Fonts Used
- **Bebas Neue** — Display headings (loaded via Google Fonts)
- **Oswald** — Sub-headings & nav
- **Inter** — Body copy
