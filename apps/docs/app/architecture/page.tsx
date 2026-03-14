export default function Architecture() {
  return (
    <>
      <h1>Architecture</h1>
      <p className="subtitle">
        The project is a pnpm monorepo managed by Turborepo. Code is split into
        apps (deployable) and packages (shared libraries).
      </p>

      <h2>Folder Structure</h2>
      <div className="file-tree">
        <pre>{`hotel-bookin/
├── apps/
│   ├── web/              ← Main Next.js app (port 3001)
│   │   ├── app/
│   │   │   ├── page.tsx           ← Search screen
│   │   │   ├── results/page.tsx   ← Results screen
│   │   │   ├── hotel/[id]/page.tsx← Booking screen
│   │   │   ├── chat/page.tsx      ← AI Concierge chat
│   │   │   ├── api/
│   │   │   │   ├── hotels/route.ts
│   │   │   │   ├── hotels/[id]/route.ts
│   │   │   │   ├── hotels/featured/route.ts
│   │   │   │   ├── hotels/stats/route.ts
│   │   │   │   └── chat/route.ts
│   │   │   ├── layout.tsx
│   │   │   └── globals.css
│   │   ├── data/
│   │   │   └── hotels.json        ← 25 mock hotels
│   │   ├── lib/
│   │   │   └── rag.ts             ← RAG engine
│   │   └── next.config.ts
│   └── docs/              ← This documentation site
│
├── packages/
│   ├── types/             ← Shared TypeScript interfaces
│   │   └── src/index.ts
│   ├── ui/                ← Shared React components
│   │   └── src/components/
│   │       ├── SearchForm.tsx
│   │       ├── HotelCard.tsx
│   │       ├── BookingForm.tsx
│   │       ├── RatingStars.tsx
│   │       └── ChatBubble.tsx
│   ├── typescript-config/  ← Shared tsconfig presets
│   └── eslint-config/      ← Shared ESLint presets
│
├── Dockerfile              ← Multi-stage Docker build
├── deploy.sh               ← GCP Cloud Run deploy script
├── vercel.json             ← Vercel deployment config
├── turbo.json              ← Turborepo pipeline config
└── pnpm-workspace.yaml     ← Workspace definition`}</pre>
      </div>

      <h2>Packages</h2>
      <table>
        <thead>
          <tr>
            <th>Package</th>
            <th>Import As</th>
            <th>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>packages/types</code>
            </td>
            <td>
              <code>@repo/types</code>
            </td>
            <td>
              Shared TypeScript interfaces: Hotel, SearchParams, BookingDetails,
              ChatMessage
            </td>
          </tr>
          <tr>
            <td>
              <code>packages/ui</code>
            </td>
            <td>
              <code>@repo/ui</code>
            </td>
            <td>Shared React components used by both web and docs apps</td>
          </tr>
          <tr>
            <td>
              <code>packages/typescript-config</code>
            </td>
            <td>
              <code>@repo/typescript-config</code>
            </td>
            <td>Base tsconfig.json presets extended by all projects</td>
          </tr>
          <tr>
            <td>
              <code>packages/eslint-config</code>
            </td>
            <td>
              <code>@repo/eslint-config</code>
            </td>
            <td>Shared ESLint rules for Next.js and React</td>
          </tr>
        </tbody>
      </table>

      <h2>Data Flow</h2>
      <p>
        The app uses <strong>no database</strong> and{" "}
        <strong>no external APIs</strong>. All data comes from a single JSON
        file.
      </p>
      <pre>
        <code>{`hotels.json  →  API Routes  →  Server Components  →  UI
                    ↓
              RAG Engine  →  Chat API  →  Chat Page`}</code>
      </pre>

      <h3>Step-by-step</h3>
      <ol>
        <li>
          User fills the search form on <code>/</code> (client component)
        </li>
        <li>
          Form submits via router navigation to{" "}
          <code>
            /results?destination=...&checkIn=...&checkOut=...&guests=...
          </code>
        </li>
        <li>
          Results page reads search params server-side and imports{" "}
          <code>hotels.json</code> directly
        </li>
        <li>
          Hotel cards link to <code>/hotel/[id]</code> with search params
          preserved in the query string
        </li>
        <li>Booking page loads the hotel by ID and shows the booking form</li>
        <li>Booking confirmation is purely client-side (no backend storage)</li>
      </ol>

      <h2>Type Definitions</h2>
      <pre>
        <code>{`// @repo/types

interface Hotel {
  id: number;
  name: string;
  city: string;
  rating: number;     // 1.0 – 5.0
  price: number;      // USD per night
  image: string;      // picsum.photos URL
  description: string;
}

interface SearchParams {
  destination?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
}

interface BookingDetails {
  hotelId: number;
  name: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}`}</code>
      </pre>
    </>
  );
}
