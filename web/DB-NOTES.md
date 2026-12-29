# Database Constraints

## 1. Foreign Key Constraint

The bookings table uses a foreign key to reference the slots table.
A booking with an invalid slot ID (999) was rejected because that slot does not exist.

## 2. Unique Constraint

The one_booking_per_student constraint prevents the same student from booking the same slot more than once.
Ali's first booking was saved, but his duplicate booking was rejected.

## 3. Check Constraint

The capacity_positive constraint ensures that slot capacity must be greater than zero.
A slot with zero capacity was rejected.

## Conclusion

All three database constraints worked correctly and prevented invalid data from being inserted.

## 4. Query Performance and Indexing

### Before Adding Index

- Query plan: Seq Scan
- Rows removed by filter: 19999
- Planning Time: 2.999 ms
- Execution Time: 22.538 ms

### After Adding Index

- Index name: feedback_name_idx
- Query plan: Index Scan
- Index Searches: 1
- Planning Time: 1.439 ms
- Execution Time: 0.858 ms

### Conclusion

Adding an index on the feedback name column improved query performance significantly. The execution time decreased from 22.538 ms to 0.858 ms.

## 5. Campus Lost & Found Board Database

### Lost Items Table

A new `lost_items` table was created using Drizzle ORM and PGlite for storing campus lost and found records.

The table contains the following fields:

| Column      | Data Type | Purpose                                   |
| ----------- | --------- | ----------------------------------------- |
| id          | Serial    | Unique item identifier and primary key    |
| title       | Text      | Name of the item                          |
| description | Text      | Details about the item                    |
| location    | Text      | Location where the item was lost or found |
| status      | Text      | Lost or Found status                      |
| created_at  | Timestamp | Date and time when the record was created |

### Database Constraints

- **Primary Key:** The `id` column uniquely identifies each item.
- **NOT NULL Constraint:** The title, description, location, and status fields cannot be empty or NULL.
- **CHECK Constraint:** The status column only accepts `Lost` or `Found`.

### Migration

A database migration was generated using Drizzle Kit and successfully applied.

The existence of the `lost_items` table was verified through an information schema query.

### Seed Data

Five sample records were inserted successfully:

1. Black Wallet — Lost
2. Samsung Earbuds — Found
3. Blue Water Bottle — Lost
4. Student ID Card — Found
5. Grey Laptop Bag — Lost

### Database Queries and Search

Drizzle ORM was used to retrieve records from the database.

- Items are displayed in descending order by creation date.
- Item details are retrieved using the item's ID.
- Title-based searching is implemented using Drizzle ORM's `ilike` query condition.

### Conclusion

The Lost & Found database table, migration, constraints, sample records, and search queries were implemented and verified successfully using Drizzle ORM and PGlite.
