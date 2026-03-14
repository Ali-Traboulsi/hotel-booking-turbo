# AI Development Instructions

You are building a **Hotel Search & Booking prototype**.

Goal: deliver a working web application that can be deployed quickly.

Tech stack constraints:
- Use **Next.js (App Router)**
- TypeScript
- TailwindCSS for styling
- Mock data from a JSON file
- No external APIs
- No authentication
- No payments

Focus on:
- Clean UI
- Simple state management
- Fast development
- Clear code structure

Avoid:
- Overengineering
- Complex backend logic
- Databases
- Authentication systems

The application must have **3 core screens**:

1️⃣ Search Page  
Route: `/`

User inputs:
- Destination
- Check-in date
- Check-out date
- Number of guests

On submit → navigate to `/results`

---

2️⃣ Results Page  
Route: `/results`

Display:
- List of hotels from mock JSON
- Each card shows:
  - Photo
  - Hotel name
  - Star rating
  - Price per night
  - Location

Features:
- Sort by price
- Sort by rating

Each hotel card links to:

`/hotel/[id]`

---

3️⃣ Booking Page  
Route: `/hotel/[id]`

Display:
- Hotel details
- Selected dates
- Price summary

Form fields:
- Name
- Email

On submit:
- Show confirmation screen

No backend required.

---

Mock Data:
Create `data/hotels.json` containing 25 hotels.

Fields:

- id
- name
- city
- rating
- price
- image
- description

Images can be from:
https://picsum.photos

---

UI Requirements

Use Tailwind.

Hotel card layout:

Image
Name
⭐ rating
$ price / night
Book button

Responsive grid:
- mobile: 1 column
- tablet: 2 columns
- desktop: 3 columns

---

Code Quality

- Use reusable components
- Keep files small
- Use TypeScript types
- Keep logic simple

---

Final Deliverable

The app must:

- run with `pnpm run dev`
- build with `pnpm run build`
- be deployable to **Vercel**
