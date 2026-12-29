import Link from "next/link";
import { createLostItem } from "./actions";

type PageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function NewItemPage({ searchParams }: PageProps) {
  const params = await searchParams;

  return (
    <main className="container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">CAMPUS COMMUNITY</p>
          <h1>Report an Item</h1>
          <p>Share details about a lost or found belonging.</p>
        </div>

        <Link href="/items" className="details-link">
          ← Back to Board
        </Link>
      </div>

      <section className="form-card">
        {params.error && (
          <p className="form-error">{decodeURIComponent(params.error)}</p>
        )}

        <form action={createLostItem}>
          <div>
            <label htmlFor="title">Item Title</label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="e.g. Black Wallet"
              required
              minLength={3}
            />
          </div>

          <div>
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              placeholder="Describe the item..."
              required
              minLength={10}
            />
          </div>

          <div>
            <label htmlFor="location">Location</label>
            <input
              id="location"
              name="location"
              type="text"
              placeholder="Where was it lost or found?"
              required
              minLength={2}
            />
          </div>

          <div>
            <label htmlFor="status">Item Status</label>
            <select id="status" name="status" required defaultValue="Lost">
              <option value="Lost">Lost</option>
              <option value="Found">Found</option>
            </select>
          </div>

          <button type="submit" className="primary-button">
            Submit Report
          </button>
        </form>
      </section>
    </main>
  );
}
