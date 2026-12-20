import { getFeedback } from "@/lib/feedback";

function errorResponse(message: string) {
  return Response.json(
    {
      error: {
        code: "INVALID_QUERY",
        message,
      },
    },
    { status: 400 },
  );
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const limitParam = searchParams.get("limit");
  const offsetParam = searchParams.get("offset");
  const afterParam = searchParams.get("after");

  const limit = limitParam === null ? 10 : Number(limitParam);
  const offset = offsetParam === null ? 0 : Number(offsetParam);
  const after = afterParam === null ? null : Number(afterParam);

  if (
    (limitParam !== null && !/^\d+$/.test(limitParam)) ||
    (offsetParam !== null && !/^\d+$/.test(offsetParam)) ||
    (afterParam !== null && !/^\d+$/.test(afterParam))
  ) {
    return errorResponse("Limit, offset and after must be whole numbers.");
  }

  if (
    !Number.isSafeInteger(limit) ||
    !Number.isSafeInteger(offset) ||
    limit > 50 ||
    !Number.isSafeInteger(limit + offset)
  ) {
    return errorResponse("Limit must not exceed 50 and offset must be valid.");
  }

  if (afterParam !== null && after !== null && after <= 0) {
    return errorResponse("After must be a positive integer.");
  }

  if (afterParam !== null && offsetParam !== null) {
    return errorResponse("After and offset cannot be used together.");
  }

  const feedback = await getFeedback();

  if (after !== null) {
    const sortedFeedback = [...feedback]
      .filter((item) => item.id > after)
      .sort((a, b) => a.id - b.id);

    const results = sortedFeedback.slice(0, limit + 1);
    const hasMore = results.length > limit;
    const data = results.slice(0, limit);

    return Response.json({
      data,
      page: {
        limit,
        after,
        hasMore,
        nextCursor: hasMore ? data[data.length - 1].id : null,
      },
    });
  }

  const sortedFeedback = [...feedback].sort((a, b) => b.id - a.id);

  const results = sortedFeedback.slice(offset, offset + limit + 1);
  const hasMore = results.length > limit;
  const data = results.slice(0, limit);

  return Response.json({
    data,
    page: {
      limit,
      offset,
      hasMore,
    },
  });
}

import { addFeedback } from "@/lib/feedback";

type SavedRequest = {
  name: string;
  message: string;
  item: Awaited<ReturnType<typeof addFeedback>>;
};

const idempotencyStore = new Map<string, SavedRequest>();

export async function POST(request: Request) {
  const key = request.headers.get("Idempotency-Key");

  if (!key || !/^[\x20-\x7E]{1,100}$/.test(key)) {
    return Response.json(
      {
        error: {
          code: "INVALID_IDEMPOTENCY_KEY",
          message: "A valid Idempotency-Key header is required.",
        },
      },
      { status: 400 },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      {
        error: {
          code: "INVALID_JSON",
          message: "Request body must contain valid JSON.",
        },
      },
      { status: 400 },
    );
  }

  const data =
    typeof body === "object" && body !== null
      ? (body as Record<string, unknown>)
      : {};

  const name = typeof data.name === "string" ? data.name.trim() : "";

  const message = typeof data.message === "string" ? data.message.trim() : "";

  const errors: Record<string, string> = {};

  if (!name) {
    errors.name = "Name is required.";
  } else if (name.length > 80) {
    errors.name = "Name must not exceed 80 characters.";
  }

  if (!message) {
    errors.message = "Message is required.";
  } else if (message.length > 1000) {
    errors.message = "Message must not exceed 1000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return Response.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          fields: errors,
        },
      },
      { status: 422 },
    );
  }

  const existing = idempotencyStore.get(key);

  if (existing) {
    if (existing.name !== name || existing.message !== message) {
      return Response.json(
        {
          error: {
            code: "IDEMPOTENCY_CONFLICT",
            message: "This key was already used with different data.",
          },
        },
        { status: 409 },
      );
    }

    return Response.json(existing.item, {
      status: 200,
      headers: {
        "Idempotency-Replayed": "true",
      },
    });
  }

  const item = await addFeedback({ name, message });

  idempotencyStore.set(key, {
    name,
    message,
    item,
  });

  return Response.json(item, { status: 201 });
}
