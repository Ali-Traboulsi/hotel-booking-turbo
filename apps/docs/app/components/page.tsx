export default function Components() {
  return (
    <>
      <h1>Components</h1>
      <p className="subtitle">
        All shared UI components live in <code>packages/ui</code> (imported as{" "}
        <code>@repo/ui</code>). Each component is a single file with its own
        props interface.
      </p>

      {/* ---- SearchForm ---- */}
      <h2>SearchForm</h2>
      <p>
        Client component. Renders the hotel search form with a searchable
        destination dropdown, date pickers, and guest selector.
      </p>
      <table>
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>cities</code>
            </td>
            <td>
              <code>string[]</code>
            </td>
            <td>List of city names for the dropdown</td>
          </tr>
        </tbody>
      </table>
      <h3>Behavior</h3>
      <ul>
        <li>Typing in the destination field filters the dropdown list</li>
        <li>Clicking a dropdown item fills the field and closes the menu</li>
        <li>
          Clicking outside closes the dropdown (via <code>mousedown</code>{" "}
          listener)
        </li>
        <li>
          On submit, navigates to{" "}
          <code>
            /results?destination=...&amp;checkIn=...&amp;checkOut=...&amp;guests=...
          </code>
        </li>
      </ul>
      <pre>
        <code>{`import SearchForm from "@repo/ui/components/SearchForm";

<SearchForm cities={["Paris", "Tokyo", "New York"]} />`}</code>
      </pre>

      {/* ---- HotelCard ---- */}
      <h2>HotelCard</h2>
      <p>
        Server-compatible component. Displays a hotel as a card with image,
        name, city, star rating, price, and a &quot;Book&quot; link.
      </p>
      <table>
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            <th>Required</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>hotel</code>
            </td>
            <td>
              <code>Hotel</code>
            </td>
            <td>Yes</td>
            <td>Hotel data object</td>
          </tr>
          <tr>
            <td>
              <code>checkIn</code>
            </td>
            <td>
              <code>string</code>
            </td>
            <td>No</td>
            <td>Passed as query param to booking page</td>
          </tr>
          <tr>
            <td>
              <code>checkOut</code>
            </td>
            <td>
              <code>string</code>
            </td>
            <td>No</td>
            <td>Passed as query param to booking page</td>
          </tr>
          <tr>
            <td>
              <code>guests</code>
            </td>
            <td>
              <code>string</code>
            </td>
            <td>No</td>
            <td>Passed as query param to booking page</td>
          </tr>
        </tbody>
      </table>
      <h3>Layout</h3>
      <pre>
        <code>{`┌─────────────────────┐
│      [Image]        │
├─────────────────────┤
│ Hotel Name          │
│ City                │
│ ★★★★☆ 4.2          │
│ $250 / night  [Book]│
└─────────────────────┘`}</code>
      </pre>
      <pre>
        <code>{`import HotelCard from "@repo/ui/components/HotelCard";

<HotelCard
  hotel={hotel}
  checkIn="2025-08-01"
  checkOut="2025-08-05"
  guests="2"
/>`}</code>
      </pre>

      {/* ---- BookingForm ---- */}
      <h2>BookingForm</h2>
      <p>
        Client component. Shows a price summary and a form with name/email
        fields. On submit, displays a confirmation screen (no backend).
      </p>
      <table>
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>hotel</code>
            </td>
            <td>
              <code>Hotel</code>
            </td>
            <td>The hotel being booked</td>
          </tr>
          <tr>
            <td>
              <code>checkIn</code>
            </td>
            <td>
              <code>string</code>
            </td>
            <td>Check-in date (YYYY-MM-DD)</td>
          </tr>
          <tr>
            <td>
              <code>checkOut</code>
            </td>
            <td>
              <code>string</code>
            </td>
            <td>Check-out date (YYYY-MM-DD)</td>
          </tr>
          <tr>
            <td>
              <code>guests</code>
            </td>
            <td>
              <code>string</code>
            </td>
            <td>Number of guests</td>
          </tr>
        </tbody>
      </table>
      <h3>Price Calculation</h3>
      <pre>
        <code>{`nights = ceil((checkOut - checkIn) / one_day)
total  = hotel.price × nights`}</code>
      </pre>
      <pre>
        <code>{`import BookingForm from "@repo/ui/components/BookingForm";

<BookingForm
  hotel={hotel}
  checkIn="2025-08-01"
  checkOut="2025-08-05"
  guests="2"
/>`}</code>
      </pre>

      {/* ---- RatingStars ---- */}
      <h2>RatingStars</h2>
      <p>
        Server-compatible component. Renders filled, half, and empty stars plus
        the numeric rating.
      </p>
      <table>
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>rating</code>
            </td>
            <td>
              <code>number</code>
            </td>
            <td>Rating value (1.0 – 5.0)</td>
          </tr>
        </tbody>
      </table>
      <h3>Example Output</h3>
      <pre>
        <code>{`rating=4.5  →  ★★★★★ 4.5   (4 full + 1 half)
rating=3.0  →  ★★★☆☆ 3.0   (3 full + 2 empty)`}</code>
      </pre>
      <pre>
        <code>{`import RatingStars from "@repo/ui/components/RatingStars";

<RatingStars rating={4.5} />`}</code>
      </pre>

      {/* ---- ChatBubble ---- */}
      <h2>ChatBubble</h2>
      <p>
        Server-compatible component. Renders a single chat message as a speech
        bubble. User messages are right-aligned (blue), assistant messages are
        left-aligned (gray) with a &quot;🤖 AI Concierge&quot; label.
      </p>
      <table>
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>message</code>
            </td>
            <td>
              <code>ChatMessage</code>
            </td>
            <td>Message object with role, content, timestamp</td>
          </tr>
        </tbody>
      </table>
      <h3>Markdown Support</h3>
      <p>
        The bubble renders basic markdown: <code>**bold**</code> text and line
        breaks. This is handled by a built-in <code>renderMarkdown</code>{" "}
        function.
      </p>
      <pre>
        <code>{`import { ChatBubble } from "@repo/ui/components/ChatBubble";

<ChatBubble
  message={{
    role: "assistant",
    content: "Hello! How can I help?",
    timestamp: Date.now()
  }}
/>`}</code>
      </pre>

      <h2>Import Pattern</h2>
      <p>
        Components are imported directly from their file path under{" "}
        <code>@repo/ui</code>:
      </p>
      <pre>
        <code>{`// Default exports
import SearchForm from "@repo/ui/components/SearchForm";
import HotelCard  from "@repo/ui/components/HotelCard";
import BookingForm from "@repo/ui/components/BookingForm";
import RatingStars from "@repo/ui/components/RatingStars";

// Named export
import { ChatBubble } from "@repo/ui/components/ChatBubble";`}</code>
      </pre>
    </>
  );
}
