import Link from "next/link";
import { getLostItems } from "@/lib/lost-items";

type PageProps = {
  searchParams: Promise<{ search?: string }>;
};

export default async function ItemsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const search = params.search ?? "";
  const items = await getLostItems(search);

  return (
    <main className="container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">CAMPUS COMMUNITY</p>
          <h1>Lost & Found Board</h1>
          <p>Find missing belongings or help someone recover theirs.</p>
        </div>

        <Link href="/items/new" className="primary-button">
          + Report an Item
        </Link>
      </div>

      <form action="/items" method="GET" className="search-form">
        <input
          type="search"
          name="search"
          placeholder="Search item by title..."
          defaultValue={search}
        />
        <button type="submit">Search</button>
        {search && <Link href="/items">Clear</Link>}
      </form>

      <div className="section-heading">
        <h2>Recent Items</h2>
        <span>{items.length} items found</span>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <h3>No items found</h3>
          <p>Try another search term.</p>
        </div>
      ) : (
        <div className="items-grid">
          {items.map((item) => (
            <article className="item-card" key={item.id}>
              <div className="item-card-top">
                <span
                  className={
                    item.status === "Lost" ? "status-lost" : "status-found"
                  }
                >
                  {item.status}
                </span>
                <span className="item-id">#{item.id}</span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <div className="item-location">
                <span>Location</span>
                <strong>{item.location}</strong>
              </div>

              <Link href={`/items/${item.id}`} className="details-link">
                View Details →
              </Link>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
