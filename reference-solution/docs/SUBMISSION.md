# Reference submission for the original assignment

Author: AI-generated instructor example, not a student submission. Release/deadline and student hours: not applicable. Environment and actual command output: JDK-EVIDENCE.md.

## Starter investigation

Main reads an equipment ID/quantity. Inventory finds the item. Equipment validates and changes available units. Two limitations: no borrower accountability and no way to tell which person's loan a return belongs to.

Three invariants: total = available + borrowed; each item's borrowed units equal all its outstanding loan quantities; a borrower's outstanding units remain within the policy limit.

Prediction: borrow 2 of 3 laptops → 1 available; return 3 → rejected, still 1; return 1 → 2 available and 1 borrowed. Actual original-starter output agrees; see STARTER-EVIDENCE.md.

## Design

I kept Inventory as the business-rules class and added borrower and loan ArrayLists. Ordinary classes with constructors, private fields and getters follow Equipment's existing pattern. Lists are simple to loop through for this small in-memory application. Duplicate names are allowed because IDs identify people/items.

Borrow finds objects and checks quantity, stock, cumulative unit limit and ID availability before mutation. Return finds a loan and checks its outstanding quantity before restoring stock and reducing that loan. Borrower totals are calculated from loans, avoiding a second counter. Every borrow gets a new loan, and closed loans remain visible.

The old anonymous two-argument borrow method is removed. Equipment and Loan mutations have package access; the public route is through Inventory's borrower/loan checks. Returned list membership is protected using List.copyOf, just like the starter.

Inventory accepts LoanPolicy, and StandardLoanPolicy implements its one limitFor method. Different implementations can answer the same method differently: polymorphism. Class inheritance differs by deriving a class from a superclass; no artificial hierarchy is needed here.

InventorySummary replaces array indexes with named long getters. Main prints every Category using a loop, with zero totals for empty categories. Two maximum-int quantities sum to 4,294,967,294, which requires long aggregation.

## Verification

Run `sh scripts/test.sh`: 229 domain checks and 22 CLI checks pass. Counts include repeated invariant assertions. Tests cover all original required lending scenarios, failed-operation state preservation, independent loans, empty results, large totals, and safe input/EOF. The unchanged starter's 25 checks also pass separately.

WALKTHROUGH.md records a continuous session with exact inputs, expected meaning and captured outputs. CLI-EVIDENCE.md records additional scripted sessions. These are executable terminal checks, not a claim that a person manually typed them. The CLI harness directly checks state after interrupted commands.

The full JDK lab includes actual tool versions, compiler/run commands, javap, application-only JAR execution, and a deliberate wrong-main failure. Execution used the installed JVM with compilation targeting Java 17; this is not a claim of separately testing a Java 17 runtime.

No original functional requirement is known to be unfinished. Data is intentionally in memory. This is a single-threaded application, not a database transaction system.

## AI and reflection

Codex generated the instructor reference from the original brief and verified it with tests and real commands. The earlier map/record implementation was replaced with lists and ordinary classes for easier explanation; the requirements stayed the same.

A checked design decision: do not subtract stock before checking the borrower limit. Tests compare full visible state after a rejection. This is a reasoning example, not an invented student's debugging history.

An alternative would use maps for direct lookup and immutable snapshots. Lists and familiar mutable domain objects better match this small starter. With more time and larger datasets, indexing could improve lookups, but it is unnecessary for the assessment.
