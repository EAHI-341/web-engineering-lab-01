# AI Usage Documentation

## AI Tool Used

ChatGPT

## Purpose of AI Assistance

AI was used to understand the lab tasks, implement PostgreSQL database operations using Drizzle ORM, and troubleshoot errors.

## Tasks Assisted

- Creating database schemas using Drizzle ORM.
- Defining tables, primary keys, foreign keys, and constraints.
- Generating and applying database migrations.
- Seeding the database with sample office hour slots.
- Testing database constraints and rejected writes.
- Implementing transactions and rollback.
- Comparing query performance using EXPLAIN ANALYZE.
- Creating an index on the feedback name column.
- Comparing N+1 queries with relational queries.
- Connecting the Office Hours page to the database.
- Displaying available seats from database bookings.

## Verification

All database scripts were tested locally using PGlite and Drizzle ORM. Database constraints, transactions, query performance, and relational queries were verified. The Office Hours page was also tested successfully in the browser.

## Student Responsibility

The student reviewed, implemented, tested, and verified the code and database operations.

## Additional Project: Campus Lost & Found Board

### Purpose of AI Assistance

ChatGPT was used to understand the open-ended lab requirements, plan the Campus Lost & Found Board, implement Next.js pages, and troubleshoot development issues.

### Tasks Assisted

- Designing the Lost & Found database table using Drizzle ORM.
- Defining item fields, primary key, NOT NULL constraints, and status CHECK constraint.
- Generating and applying database migrations.
- Creating a seed script with five sample lost and found records.
- Implementing database query functions.
- Displaying lost and found items in newest-first order.
- Creating dynamic item detail pages using Next.js App Router.
- Handling invalid item IDs using `notFound()`.
- Implementing a new item submission form using a Server Action.
- Adding server-side form validation.
- Implementing title-based item search using Drizzle ORM.
- Designing the user interface with CSS.
- Testing item creation, search functionality, detail pages, and invalid IDs.
- Running and verifying the production build.

### Verification

The Campus Lost & Found Board was tested locally. Five sample records were seeded successfully. Item listing, title search, detail pages, new item submission, invalid ID handling, and form validation were tested. The production build completed successfully.

### Student Responsibility

The student reviewed, implemented, tested, and verified the project. AI assistance was used for guidance, code suggestions, and troubleshooting.
