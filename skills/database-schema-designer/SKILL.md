---
name: database-schema-designer
description: 'Design or optimize a SQL/NoSQL schema, relationships, indexes, constraints, ERD, or migration. Use when the data model is the deliverable; not for whole-system or API design.'
---

# Database Schema Designer

Keep schema and migration work separate from execution. A proposal or diagnosis stays read-only. Creating a migration file does not authorize applying it, connecting to production or deleting data.

1. Check the engine, version, existing conventions, tenant boundary, access paths and invariants. Use a concrete read and write example. Model cardinality, nullability, identity and uniqueness under concurrency. For documents, justify embedding, growth limits and consistency.
2. Preserve current identifiers and API contracts. Compare candidate indexes against query shape, selectivity, write amplification, storage and lock cost. Consult the matching installed engine guide only for an unresolved detail. Do not assume a feature is available across versions.
3. For live schema evolution, separate additive changes, resumable bounded backfill, compatibility checks, cutover and retirement. Account for old clients, replicas and retries. Identify lock and downtime risks. Include explicit stop conditions, backup/restore assumptions and rollback or forward repair. Never assume transactional DDL or a reversible data loss.
4. Verify with fixtures on the intended engine when authorized. Test new and legacy records, duplicates, concurrent writes, unauthorized access and missing relationships where relevant. Compare counts and invariants before and after. Report unapplied changes, unknowns and residual risks.

Prefer sql-optimization-patterns for an execution plan and postgresql-table-design for PostgreSQL table options when installed. Use security-and-hardening for material isolation or permission concerns.
