# Reference submission — instructor example

Author: AI-generated instructor reference, not a student submission.
Release/deadline/focused student hours: not applicable. Created 2026-12-08.
Environment: see captured JDK evidence.

## Starter investigation

`Main` parses an equipment ID and quantity, then calls `Inventory.borrow` or `returnUnits`. Inventory finds an equipment object; the object validates the quantity and adjusts available stock. Errors return to the menu.

Two limitations: anonymous borrowers cannot be held accountable, and aggregate item returns cannot identify which person's loan should be reduced.

Three invariants: total = available + borrowed for every item; each item's borrowed count equals outstanding quantities across its loans; every borrower's outstanding units stay within the injected policy limit.

Prediction: laptops start with 3 available; borrowing 2 leaves 1; returning 3 is rejected and leaves 1; returning 1 leaves 2 available and 1 borrowed. Actual result agrees: the final overall summary is total 9, available 8, borrowed 1. See STARTER-EVIDENCE.md.

## Design decisions

One service owns equipment, borrower and loan maps. LinkedHashMap provides direct ID lookup and stable insertion order for readable reports. IDs do not depend on names; duplicate names work. Lists and maps returned to callers cannot be mutated, and their record elements cannot mutate stored values.

Borrow validates identities, quantity, stock and cumulative borrower limit before constructing replacements and committing them. Returns validate the specific loan's outstanding units before replacing that loan and its equipment. Borrower totals are derived from loans, avoiding a third counter that could drift. No old Inventory API is included in this standalone application.

Every successful borrow gets its own loan ID. Closed loans remain visible. Counters advance only after successful creation; long counters prevent int wraparound and exhausted positive int IDs are rejected.

The policy interface expresses a capability; StandardLoanPolicy supplies its implementation. The service can invoke that implementation or a different policy through the same interface: polymorphism. Class inheritance instead extends a superclass and may inherit implementation/state. Neither is needed for equipment categories. Overriding supplies an inherited/interface method implementation; overloading uses the same method name with different parameter lists, as the equipment lookup/list methods illustrate.

A named summary record is clearer than remembering array indexes. The original fixed array is compact but permits swapped positions and mutation. Long aggregation accommodates multiple int-sized item totals; two Integer.MAX_VALUE item totals sum to 4,294,967,294.

## Verification

Run `sh scripts/test.sh` from this solution directory: 230 domain checks and 22 CLI checks passed. The original starter's 25 checks also passed separately. Check counts include repeated invariant assertions, not 252 distinct scenarios.

A clean application-only build, JAR packaging, JAR execution, bytecode inspection, and deliberate wrong-main failure were executed. Captured results are in JDK-EVIDENCE.md. CLI-EVIDENCE.md contains expected outcomes and actual scripted terminal sessions. These are not represented as human manual execution. Automated EOF checks inspect state directly.

No required functional features are known to be unfinished. Evidence reflects this machine; Java 17 compatibility was checked with `--release 17`, but execution here used the installed newer JVM. This is intentionally single-threaded and in-memory.

## AI and references

Codex generated the reference implementation, documentation and tests using the local assignment brief. This is disclosed rather than presented as independently authored student work. No external code was copied.

Verified generated behavior through executable domain and CLI tests, original-starter regressions, compilation and JAR execution. Checked design choice: keep quantities as int but aggregate with long; a test with two maximum-int totals confirms no overflow. Rejected retaining public anonymous borrow operations because they would bypass the newly required borrower policy.

## Reflection

An important failure mode is decreasing inventory before checking the borrower limit: rejection would still consume stock. The implementation avoids it by validating first, and tests compare the entire visible state before/after failures. This is an anticipated bug addressed by design, not a fabricated debugging history.

An alternative is mutable Equipment and Loan objects with restricted setters. Immutable snapshots make external ownership safer, at the cost of constructing replacement records and requiring callers to re-read current state. With more time, larger inventories could use indexed search and cached aggregates, but those add complexity unnecessary for this assessment.
