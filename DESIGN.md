1. Idempotency
Session creation checks for an existing sessionId before inserting via checkSessionExists(). If the session already exists, an error is thrown and no duplicate is created. Since sessionId is externally provided and stored as _id (auto-generated ObjectId) with a unique index on sessionId, any duplicate insert at the database level is also rejected with a duplicate key error.
For events, a compound unique index on { sessionId, eventId } ensures the same event cannot be inserted twice for the same session, even if the request is retried.
*************************************************


2. Concurrent Requests
MongoDB's atomic single-document writes handle concurrent session and event creation safely at the database level. The unique index on sessionId and the compound index on { sessionId, eventId } act as the last line of defence — only one write wins and the rest fail with a duplicate key error.
The application layer (checkSessionExists) does a read-before-write check, which is not atomic, so under high concurrency two requests could pass the check simultaneously. The unique index catches this and throws a known error. No distributed locks or transactions were introduced to keep the design simple.
*****************************************************

3. MongoDB Indexes
An index is a separate data structure MongoDB maintains alongside a collection. It stores a small portion of the data (the indexed fields) in an ordered, easy-to-traverse form. Without an index, MongoDB does a collection scan — reads every document to find matches. With an index, it jumps directly to the relevant documents.

Index Types Used in This Project
1. Default _id Index
Every MongoDB collection automatically creates a unique index on _id. No code needed. Guarantees every document has a unique identifier and enables O(log n) lookup by _id.
2. Single Field Index
typescript@Prop({ index: true })
sessionId: string;
Indexes one field in ascending order. Good for equality queries like find({ sessionId: 'abc' }). MongoDB can also use it for range queries and sorting on that field alone.
3. Unique Index
typescript@Prop({ unique: true })
sessionId: string;
A single field index with an added uniqueness constraint. MongoDB rejects any insert or update that would create a duplicate value. This is how idempotency is enforced at the database level.
4. Compound Index
typescriptConversationEventSchema.index({ sessionId: 1, timestamp: -1 });
Indexes multiple fields together in a defined order. The order matters:

1 = ascending
-1 = descending

MongoDB can use a compound index for:

Queries on the leftmost prefix — { sessionId } alone still uses this index
Queries on all fields — { sessionId, timestamp }
Sorting — if sort order matches the index direction

***************************************************************

4. Scaling to Millions of Sessions Per Day

Horizontal scaling: NestJS is stateless, so multiple instances can run behind a load balancer without coordination.
MongoDB sharding: Shard conversation_events on sessionId so events for the same session stay on the same shard, keeping queries local.

TTL index: Add a TTL index on startedAt or endedAt to auto-expire old sessions and events, keeping collection size manageable.

Capped or time-series collection: For very high event volume, migrate conversation_events to a MongoDB time-series collection optimised for append-heavy, time-ordered workloads.

Read replicas: Route read-heavy endpoints (GET /sessions/:sessionId) to secondary replicas to reduce load on the primary.
Pagination: Already implemented on event listing to avoid unbounded result sets.

