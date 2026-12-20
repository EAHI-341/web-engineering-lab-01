# AI Usage

ChatGPT was used for guidance, debugging, code explanations, and assistance during Lab 07 implementation.
All code was tested locally.

## Lab 08 - API Design and JSON APIs

### AI Assistance Used

ChatGPT was used to understand and implement the REST API requirements.

### Areas of Assistance

- Designing the GET `/api/feedback` endpoint.
- Implementing offset-based pagination.
- Implementing cursor-based pagination.
- Adding POST `/api/feedback` functionality.
- Implementing input validation and error responses.
- Implementing Idempotency-Key handling.
- Debugging API requests and testing responses.

### Testing

The API was tested using a web browser and PowerShell commands.

Tests included:

- GET requests with pagination.
- Invalid query parameters.
- Creating feedback using POST.
- Idempotency replay and conflict.
- Empty and oversized fields.
- Malformed JSON.
- Existing feedback page verification.

### Developer Verification

The implementation and test results were reviewed manually. The existing Lab 7 feedback page was also checked after the API changes.
