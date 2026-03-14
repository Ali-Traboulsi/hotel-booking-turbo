export default function Deployment() {
  return (
    <>
      <h1>Deployment</h1>
      <p className="subtitle">
        The app can be deployed to <strong>Vercel</strong> (recommended) or any
        Docker-compatible host like <strong>Google Cloud Run</strong>.
      </p>

      {/* ---- Vercel ---- */}
      <h2>Vercel (Recommended)</h2>
      <p>
        The project is deployed as a Turborepo monorepo on Vercel using a custom{" "}
        <code>vercel.json</code> at the root.
      </p>

      <h3>vercel.json</h3>
      <pre>
        <code>{`{
  "version": 2,
  "builds": [
    {
      "src": "apps/web/package.json",
      "use": "@vercel/next"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "apps/web/$1"
    }
  ]
}`}</code>
      </pre>

      <h3>How It Works</h3>
      <ol>
        <li>
          <code>builds</code> tells Vercel to treat <code>apps/web</code> as the
          Next.js project to build using <code>@vercel/next</code>
        </li>
        <li>
          <code>routes</code> rewrites all incoming requests to the{" "}
          <code>apps/web</code> output so the app responds at the root URL
        </li>
      </ol>

      <h3>Deploy Steps</h3>
      <ol>
        <li>Push the repo to GitHub</li>
        <li>
          Go to <strong>vercel.com</strong> → New Project
        </li>
        <li>Import the repository</li>
        <li>
          Vercel auto-detects the <code>vercel.json</code> config — no manual
          settings needed
        </li>
        <li>Click Deploy</li>
      </ol>

      <h3>Important Notes</h3>
      <ul>
        <li>
          Do <strong>not</strong> set{" "}
          <code>output: &quot;standalone&quot;</code> in{" "}
          <code>next.config.ts</code> when deploying to Vercel — it breaks the
          build
        </li>
        <li>
          The <code>builds</code> + <code>routes</code> pattern is required for
          Turborepo monorepos so Vercel knows which app to serve at the root
        </li>
      </ul>

      {/* ---- Docker ---- */}
      <h2>Docker</h2>
      <p>
        A multi-stage Dockerfile is included for containerized deployments. It
        produces a minimal production image.
      </p>

      <h3>Build &amp; Run</h3>
      <pre>
        <code>{`# Build the image
docker build -t hotel-booking .

# Run locally
docker run -p 3000:8080 hotel-booking

# Visit http://localhost:3000`}</code>
      </pre>

      <h3>Dockerfile Stages</h3>
      <table>
        <thead>
          <tr>
            <th>Stage</th>
            <th>Base</th>
            <th>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>base</code>
            </td>
            <td>node:20-alpine</td>
            <td>Enable pnpm via corepack</td>
          </tr>
          <tr>
            <td>
              <code>builder</code>
            </td>
            <td>base</td>
            <td>
              Install deps, copy source, run{" "}
              <code>pnpm run build --filter=web</code>
            </td>
          </tr>
          <tr>
            <td>
              <code>runner</code>
            </td>
            <td>node:20-alpine</td>
            <td>
              Copy standalone output, run <code>node apps/web/server.js</code>{" "}
              on port 8080
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        <strong>Note:</strong> The Docker build uses{" "}
        <code>output: &quot;standalone&quot;</code> in{" "}
        <code>next.config.ts</code>. When switching between Vercel and Docker,
        toggle this setting.
      </p>

      <h3>next.config.ts for Docker</h3>
      <pre>
        <code>{`// Add this for Docker builds:
const nextConfig = {
  output: "standalone",
  transpilePackages: ["@repo/ui", "@repo/types"],
  // ...
};`}</code>
      </pre>

      {/* ---- Cloud Run ---- */}
      <h2>Google Cloud Run</h2>
      <p>
        A one-command deploy script is included at <code>deploy.sh</code>.
      </p>

      <h3>Prerequisites</h3>
      <ul>
        <li>
          Google Cloud CLI (<code>gcloud</code>) installed
        </li>
        <li>
          Authenticated: <code>gcloud auth login</code>
        </li>
        <li>
          Project set: <code>gcloud config set project YOUR_PROJECT_ID</code>
        </li>
        <li>Billing enabled on the GCP project</li>
      </ul>

      <h3>Usage</h3>
      <pre>
        <code>{`chmod +x deploy.sh
./deploy.sh`}</code>
      </pre>

      <h3>What It Does</h3>
      <ol>
        <li>
          Enables required GCP APIs (Cloud Run, Container Registry, Cloud Build)
        </li>
        <li>
          Builds the Docker image using Cloud Build (no local Docker needed)
        </li>
        <li>Deploys to Cloud Run with public access on port 8080</li>
      </ol>

      <h3>Environment Variables</h3>
      <table>
        <thead>
          <tr>
            <th>Variable</th>
            <th>Default</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>GCP_PROJECT_ID</code>
            </td>
            <td>Current gcloud project</td>
            <td>GCP project ID</td>
          </tr>
          <tr>
            <td>
              <code>GCP_REGION</code>
            </td>
            <td>
              <code>us-central1</code>
            </td>
            <td>Cloud Run region</td>
          </tr>
          <tr>
            <td>
              <code>SERVICE_NAME</code>
            </td>
            <td>
              <code>hotel-booking</code>
            </td>
            <td>Cloud Run service name</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
