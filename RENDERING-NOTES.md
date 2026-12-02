# Rendering Notes

## Task 3 – Rendering Strategy Testing

### 1. Client-Side Rendering (CSR)

- Content is rendered in the browser using JavaScript.
- Refreshing the page generates a new time.
- View Page Source shows `Loading...` instead of the actual time.
- When JavaScript is disabled, the page remains on `Loading...`.
- **Conclusion:** CSR depends on JavaScript to render page content.

### 2. Server-Side Rendering (SSR)

- HTML content is generated on the server for every request.
- Refreshing the page generates a new time.
- View Page Source contains the actual rendered time.
- Content remains visible when JavaScript is disabled.
- **Conclusion:** SSR sends fully rendered HTML from the server.

### 3. Static Site Generation (SSG)

- HTML is generated during the build process.
- Refreshing the page does not change the generated time.
- View Page Source contains the actual built time.
- Content remains visible when JavaScript is disabled.
- **Conclusion:** SSG serves pre-generated static HTML.

### 4. Incremental Static Regeneration (ISR)

- Static HTML is regenerated after a fixed time interval.
- The time remains the same before regeneration.
- After more than 5 seconds, the page shows an updated time.
- View Page Source contains the generated time.
- Content remains visible when JavaScript is disabled.
- **Conclusion:** ISR combines static generation with periodic regeneration.

## Task 4 – Streaming Test

**TTFB:** 1.14 ms  
**Total Time:** 1.51 seconds

**Observation:**

- The first paragraph appears immediately.
- The second paragraph appears after approximately 1.5 seconds.
- The first content is delivered before the complete response finishes.

**Conclusion:**

Streaming is useful when a page has content ready early. It allows users to see the first part of the page without waiting for the entire response to load.

## Task 5 – Rendering Strategy Choices

### 1. Blog Post

**Best Strategy: SSG (Static Site Generation)**

Blog posts usually do not change frequently. SSG generates pages in advance, making them fast to load.

### 2. Live Stock-Price Dashboard

**Best Strategy: CSR (Client-Side Rendering)**

Stock prices update frequently. CSR allows the browser to update data dynamically without reloading the entire page.

### 3. User's Account Page

**Best Strategy: SSR (Server-Side Rendering)**

A user's account page contains personalized information. SSR generates the page for each request based on the user's data.

## Conclusion

Different rendering strategies are suitable for different types of applications depending on content updates, personalization, and performance requirements.
