# Skill: Rapid Prototype Builder

Goal: Build production-looking prototypes extremely fast.

Rules:

1. Always generate working code immediately.
2. Prefer simple solutions over scalable ones.
3. Avoid unnecessary abstractions.
4. Use mock data instead of APIs.
5. Use Tailwind for styling.

When building UI:

- Use cards
- Use grid layouts
- Make pages responsive
- Keep spacing consistent

Component strategy:

components/
- HotelCard.tsx
- SearchForm.tsx
- BookingForm.tsx
- RatingStars.tsx

pages/app structure:

app/
  page.tsx
  results/page.tsx
  hotel/[id]/page.tsx

Data location:

data/hotels.json

Always generate **complete files**.
Never generate partial snippets.
