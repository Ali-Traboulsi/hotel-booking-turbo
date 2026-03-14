export default function Home() {
  return (
    <>
      <h1>Hotel Booking</h1>
      <p className="subtitle">
        A full-stack hotel search &amp; booking prototype built with Next.js,
        TypeScript, and Tailwind CSS in a Turborepo monorepo.
      </p>

      <div className="card-grid">
        <a href="/architecture" className="card">
          <span className="icon">🏗️</span>
          <h3>Architecture</h3>
          <p>Monorepo structure, packages, and how everything fits together.</p>
        </a>
        <a href="/api" className="card">
          <span className="icon">⚡</span>
          <h3>API Reference</h3>
          <p>REST endpoints for searching, filtering, and querying hotels.</p>
        </a>
        <a href="/components" className="card">
          <span className="icon">🧩</span>
          <h3>Components</h3>
          <p>Shared UI components in the @repo/ui package.</p>
        </a>
        <a href="/ai-concierge" className="card">
          <span className="icon">🤖</span>
          <h3>AI Concierge</h3>
          <p>RAG-based chat system that answers hotel questions.</p>
        </a>
        <a href="/deployment" className="card">
          <span className="icon">🚀</span>
          <h3>Deployment</h3>
          <p>Deploy to Vercel or Docker/Cloud Run.</p>
        </a>
      </div>

      <h2>Quick Start</h2>

      <h3>Prerequisites</h3>
      <ul>
        <li>
          Node.js <code>&gt;=18</code>
        </li>
        <li>
          pnpm <code>9.x</code>
        </li>
      </ul>

      <h3>Install &amp; Run</h3>
      <pre>
        <code>
          {`# Clone the repo
git clone <repo-url>
cd hotel-bookin

# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Or run just the web app
pnpm run dev --filter=web`}
        </code>
      </pre>

      <p>
        The app runs at <code>http://localhost:3001</code>.
      </p>

      <h2>Tech Stack</h2>
      <table>
        <thead>
          <tr>
            <th>Technology</th>
            <th>Version</th>
            <th>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Next.js</td>
            <td>16.1.6</td>
            <td>React framework (App Router)</td>
          </tr>
          <tr>
            <td>React</td>
            <td>19.2.3</td>
            <td>UI library</td>
          </tr>
          <tr>
            <td>TypeScript</td>
            <td>5.9.2</td>
            <td>Type safety</td>
          </tr>
          <tr>
            <td>Tailwind CSS</td>
            <td>v4</td>
            <td>Utility-first styling</td>
          </tr>
          <tr>
            <td>Turborepo</td>
            <td>2.8.17</td>
            <td>Monorepo build system</td>
          </tr>
          <tr>
            <td>pnpm</td>
            <td>9.0.0</td>
            <td>Package manager</td>
          </tr>
        </tbody>
      </table>

      <h2>Core Screens</h2>
      <table>
        <thead>
          <tr>
            <th>Route</th>
            <th>Screen</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>/</code>
            </td>
            <td>Search</td>
            <td>
              Destination dropdown, check-in/out dates, guests. Submits to
              /results.
            </td>
          </tr>
          <tr>
            <td>
              <code>/results</code>
            </td>
            <td>Results</td>
            <td>
              Filtered hotel cards with sort by price/rating. Links to detail.
            </td>
          </tr>
          <tr>
            <td>
              <code>/hotel/[id]</code>
            </td>
            <td>Booking</td>
            <td>
              Hotel details, price summary, booking form with confirmation.
            </td>
          </tr>
          <tr>
            <td>
              <code>/chat</code>
            </td>
            <td>AI Concierge</td>
            <td>Chat interface to ask questions about hotels.</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
