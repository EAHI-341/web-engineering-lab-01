import Link from "next/link";
import { notFound } from "next/navigation";
import { getLostItemById } from "@/lib/lost-items";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function ItemDetailPage({ params }: PageProps) {
  const { id } = await params;
  const itemId = Number(id);

  if (!Number.isInteger(itemId) || itemId <= 0) {
    notFound();
  }

  const item = await getLostItemById(itemId);

  if (!item) {
    notFound();
  }

  return (
    <main className="container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">ITEM INFORMATION</p>
          <h1>{item.title}</h1>
          <p>Complete details about this campus item.</p>
        </div>

        <Link href="/items" className="details-link">
          ← Back to Board
        </Link>
      </div>

      <section className="detail-card">
        <span
          className={item.status === "Lost" ? "status-lost" : "status-found"}
        >
          {item.status}
        </span>

        <h2>{item.title}</h2>

        <div className="detail-row">
          <span>Description</span>
          <p>{item.description}</p>
        </div>

        <div className="detail-row">
          <span>Location</span>
          <strong>{item.location}</strong>
        </div>

        <div className="detail-row">
          <span>Reported On</span>
          <strong>{item.createdAt.toLocaleString()}</strong>
        </div>

        <div className="detail-row">
          <span>Item ID</span>
          <strong>#{item.id}</strong>
        </div>

        <Link href="/items" className="primary-button">
          Back to All Items
        </Link>
      </section>
    </main>
  );
}
