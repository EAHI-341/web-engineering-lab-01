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
