# Lab 08 – API Design and JSON APIs

## Task 1: API Resource Design

### 1. Resource Information

Resource Name: Feedback

Collection URL: /api/feedback

Feedback Item Representation:

    {
      "id": 123,
      "name": "Ava",
      "message": "Helpful session"
    }

### 2. HTTP Methods

GET /api/feedback

- Retrieves feedback records.
- Returns newest items first.
- Does not modify stored data.
- Returns HTTP 200 OK.

POST /api/feedback

- Creates a new feedback item.
- Accepts name and message in JSON format.
- Requires an Idempotency-Key header.
- Returns HTTP 201 Created for a new item.

### 3. Error Responses

| Status Code | Meaning                                                  |
| ----------- | -------------------------------------------------------- |
| 400         | Malformed JSON, invalid query or invalid Idempotency-Key |
| 422         | Invalid feedback fields                                  |
| 409         | Same idempotency key used with different input           |

Error Response Format:

    {
      "error": {
        "code": "VALIDATION_ERROR",
        "message": "Name is required."
      }
    }

### 4. Why GET and POST?

POST is used to create a new feedback item because it sends data to the server and creates a collection member.

GET is used to retrieve feedback. It must not change or create data because GET requests should be safe.

### 5. Pagination Comparison

Offset Pagination:

- Uses limit and offset.
- Example: /api/feedback?limit=2&offset=0
- Retrieves records using their position.
- New records inserted between requests can shift positions and cause duplicate or skipped records.

Cursor Pagination:

- Uses limit and after.
- Example: /api/feedback?limit=2&after=123
- Retrieves records with IDs greater than the given cursor.
- Orders results by ID in ascending order.
- Provides more stable forward navigation when new records are inserted.

### 6. Pagination Difference

Offset pagination depends on record positions, while cursor pagination depends on record IDs.

If a new record is inserted between page requests, offset pagination may shift the next page. Cursor pagination continues from the previous ID, avoiding that position shift.

### 7. Storage

The existing Lab 7 feedback storage will be inspected before implementing the API. The API will keep the existing feedback page working.

### 7. Storage

The application uses the existing data/feedback.json file for storing feedback.

Each feedback item contains:

- id
- name
- message

Existing Lab 7 records are preserved and assigned IDs. The API uses the same storage helper, so the existing feedback page remains compatible.
