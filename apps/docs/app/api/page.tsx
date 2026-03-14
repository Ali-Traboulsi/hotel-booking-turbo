export default function ApiReference() {
  return (
    <>
      <h1>API Reference</h1>
      <p className="subtitle">
        The web app exposes 5 REST endpoints under <code>/api</code>. All
        endpoints return JSON. No authentication required.
      </p>

      {/* ---- Hotels List ---- */}
      <div className="endpoint">
        <h2>
          <span className="method get">GET</span> /api/hotels
        </h2>
        <p>Search and filter hotels with pagination and sorting.</p>

        <h3>Query Parameters</h3>
        <table>
          <thead>
            <tr>
              <th>Param</th>
              <th>Type</th>
              <th>Default</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>destination</code>
              </td>
              <td>string</td>
              <td>
                <code>&quot;&quot;</code>
              </td>
              <td>
                Filter by city or hotel name (case-insensitive partial match)
              </td>
            </tr>
            <tr>
              <td>
                <code>minPrice</code>
              </td>
              <td>number</td>
              <td>
                <code>0</code>
              </td>
              <td>Minimum price per night</td>
            </tr>
            <tr>
              <td>
                <code>maxPrice</code>
              </td>
              <td>number</td>
              <td>
                <code>Infinity</code>
              </td>
              <td>Maximum price per night</td>
            </tr>
            <tr>
              <td>
                <code>minRating</code>
              </td>
              <td>number</td>
              <td>
                <code>0</code>
              </td>
              <td>Minimum star rating</td>
            </tr>
            <tr>
              <td>
                <code>sort</code>
              </td>
              <td>string</td>
              <td>
                <code>default</code>
              </td>
              <td>
                Sort order: <code>price-asc</code>, <code>price-desc</code>,{" "}
                <code>rating-asc</code>, <code>rating-desc</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>limit</code>
              </td>
              <td>number</td>
              <td>
                <code>25</code>
              </td>
              <td>Max results to return</td>
            </tr>
            <tr>
              <td>
                <code>offset</code>
              </td>
              <td>number</td>
              <td>
                <code>0</code>
              </td>
              <td>Skip this many results (pagination)</td>
            </tr>
          </tbody>
        </table>

        <h3>Response</h3>
        <pre>
          <code>{`{
  "hotels": [
    {
      "id": 1,
      "name": "Grand Azure Resort",
      "city": "Paris",
      "rating": 4.8,
      "price": 320,
      "image": "https://picsum.photos/seed/1/600/400",
      "description": "..."
    }
  ],
  "total": 25,
  "limit": 25,
  "offset": 0
}`}</code>
        </pre>

        <h3>Example</h3>
        <pre>
          <code>{`GET /api/hotels?destination=paris&sort=price-asc&limit=5`}</code>
        </pre>
      </div>

      {/* ---- Hotel by ID ---- */}
      <div className="endpoint">
        <h2>
          <span className="method get">GET</span> /api/hotels/[id]
        </h2>
        <p>
          Get a single hotel by its numeric ID, plus up to 4 similar hotels.
        </p>

        <h3>Path Parameters</h3>
        <table>
          <thead>
            <tr>
              <th>Param</th>
              <th>Type</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>id</code>
              </td>
              <td>number</td>
              <td>Hotel ID</td>
            </tr>
          </tbody>
        </table>

        <h3>Response (200)</h3>
        <pre>
          <code>{`{
  "hotel": { "id": 1, "name": "...", ... },
  "similar": [
    { "id": 5, "name": "...", ... },
    ...
  ]
}`}</code>
        </pre>

        <h3>Response (404)</h3>
        <pre>
          <code>{`{ "error": "Hotel not found" }`}</code>
        </pre>

        <p>
          <strong>Similar hotels</strong> are hotels in the same city or within
          ±$50 of the target hotel&apos;s price.
        </p>
      </div>

      {/* ---- Featured ---- */}
      <div className="endpoint">
        <h2>
          <span className="method get">GET</span> /api/hotels/featured
        </h2>
        <p>Get curated hotel lists: top rated, best deals, and luxury picks.</p>

        <h3>Response</h3>
        <pre>
          <code>{`{
  "topRated":    [ /* top 5 by rating (desc)  */ ],
  "bestDeals":   [ /* top 5 by price  (asc)   */ ],
  "luxuryPicks": [ /* price ≥ $300, top 5 by rating */ ]
}`}</code>
        </pre>
        <p>Each array contains full Hotel objects.</p>
      </div>

      {/* ---- Stats ---- */}
      <div className="endpoint">
        <h2>
          <span className="method get">GET</span> /api/hotels/stats
        </h2>
        <p>Aggregate statistics about the hotel portfolio.</p>

        <h3>Response</h3>
        <pre>
          <code>{`{
  "totalHotels": 25,
  "totalCities": 10,
  "avgPrice": 245,
  "avgRating": 4.3,
  "priceRange": { "min": 89, "max": 450 },
  "citiesBreakdown": [
    { "city": "Paris", "count": 4, "avgRating": 4.5 },
    ...
  ]
}`}</code>
        </pre>
      </div>

      {/* ---- Chat ---- */}
      <div className="endpoint">
        <h2>
          <span className="method post">POST</span> /api/chat
        </h2>
        <p>
          Send a natural-language message and get a response from the local RAG
          engine. No external AI APIs are used.
        </p>

        <h3>Request Body</h3>
        <pre>
          <code>{`{
  "message": "What hotels do you have in Paris?"
}`}</code>
        </pre>

        <h3>Validation</h3>
        <table>
          <thead>
            <tr>
              <th>Rule</th>
              <th>Error</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Message must be a non-empty string</td>
              <td>
                <code>400</code> — Message is required
              </td>
            </tr>
            <tr>
              <td>Max 1000 characters</td>
              <td>
                <code>400</code> — Message too long
              </td>
            </tr>
          </tbody>
        </table>

        <h3>Response (200)</h3>
        <pre>
          <code>{`{
  "role": "assistant",
  "content": "📍 Hotels in **Paris**: ...",
  "timestamp": 1719500000000
}`}</code>
        </pre>
      </div>
    </>
  );
}
