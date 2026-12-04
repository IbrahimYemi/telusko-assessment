# Candidate assignment: who has our equipment?

You have 24 elapsed hours from the release time supplied by your assessor. Expected focused effort is 8–12 hours; use the remaining time for breaks and review. You inherit a working inventory CLI. Extend it into a lending desk that knows who is responsible for each borrowed unit.

Use only the Java standard library, JDK 17+ and the terminal. IDEs are allowed, but your submission must compile and run without one. Keep everything in memory. No persistence, authentication, GUI, network, database, framework, concurrency, or payment system is required.

## 1. Investigate before changing code

Run the starter and its tests. In `docs/SUBMISSION.md`, explain its current borrow/return flow, identify two limitations, and state three invariants your design will preserve. Predict the state after borrowing two laptops, attempting to return three, and returning one; then run it and record the actual result.

## 2. Borrowers and loans (main implementation)

Add registration and listing of borrowers. Each borrower has a generated positive integer ID, a nonblank trimmed name, and one of two types: STUDENT or STAFF. Names need not be unique. IDs must remain unique within the session and cannot be reassigned to another borrower.

Add a `Borrower` class and a `Loan` class. Choose appropriate private fields and methods. Keep collection ownership inside a service; do not expose mutable collections for callers to change. A loan has its own generated ID, one borrower, one equipment type, the original quantity, and its outstanding quantity. Every successful borrow creates a separate loan, even for the same borrower and equipment. Retain closed loans with outstanding quantity zero.

Replace anonymous borrowing and returning in the CLI with these operations:

- Borrow by borrower ID, equipment ID, and positive quantity. Both IDs must exist, stock must suffice, and the borrower's total outstanding units across all loans must stay within their limit: STUDENT = 3, STAFF = 5. These are unit limits, not loan-count limits.
- Return by loan ID and positive quantity, allowing partial returns. Never return more than that loan's outstanding quantity. A return restores stock for that loan's equipment only. Closed loans cannot accept another return.
- List all loans, displaying loan ID, borrower ID/name, equipment ID/name, original quantity, outstanding quantity, and OPEN/CLOSED status. Also allow filtering open loans by borrower ID; reject an unknown borrower, and show a friendly empty result for a registered borrower with no open loans.

All checks must happen before changing stock, loans, or borrower totals. On failure, **all state remains unchanged**. The old anonymous methods must no longer provide a public route around borrower rules. Preserve listing, adding, searching, and safe input handling.

Use a small `LoanPolicy` interface with a method for the borrowing limit, implemented by one standard policy handling both borrower types. Pass that policy into your lending service. Do not create a class hierarchy just to demonstrate inheritance; explain how interface implementation provides polymorphism and how it differs from class inheritance.

## 3. Reporting and core syntax

Replace the starter's positional `long[]` summary result with a named `InventorySummary` class or record. Report total, available, and borrowed units using `long` totals. Update the relevant tests.

Add a category report showing those three totals for **every** category, including categories with no equipment. Use at least one explicit loop and a collection in your implementation. Streams are optional, not a scoring advantage. Explain why `long` is useful for totals even though individual item quantities are `int`.

For an empty inventory, all summary values must be zero. For every equipment item and every aggregate, total must equal available plus borrowed. Across all loans for an item, outstanding quantities must equal that item's borrowed quantity.

## 4. Evidence and tests

Add dependency-free Java tests runnable from `sh scripts/test.sh` (update the script to run your new test main classes). Use explicit checks that throw `AssertionError`; do not depend on disabled-by-default Java assertions. Test services independently of `Scanner` or `System.out`.

At minimum cover these independent scenarios using fresh state:

| Scenario | Expected behavior |
| --- | --- |
| Student borrows 2 laptops then 1 microphone | Both succeed; total outstanding = 3 |
| Same student requests one more microphone | Rejected; all quantities and loans unchanged |
| Staff borrows 3 laptops and 2 microphones | Succeeds; a sixth unit is rejected |
| Borrow entire available stock, then request one more | First succeeds if limit allows; second fails |
| Return 1 unit from a 2-unit loan | Outstanding decreases by 1; available increases by 1 |
| Return remaining unit, then return again | Loan closes; extra return is rejected |
| Two borrowers hold the same equipment | Returning one loan does not change the other loan |
| Unknown IDs; zero/negative quantity; excessive return | Clear failures with unchanged state |
| Empty inventory and category without equipment | Zero totals, no crash |
| Sum of multiple item totals exceeds Integer.MAX_VALUE | Correct positive long aggregate |

Also manually test blank/non-numeric/overflow input, invalid categories/types, unknown menu choices, and EOF midway through registration, borrowing, and returning. No partial mutation on interrupted input. Include expected and actual results, not only screenshots saying “works.”

## 5. JDK and infrastructure lab

Write `docs/JDK-LAB.md` with your own explanations and actual command output:

1. Run `java -version`, `javac -version`, and `jar --version`. Find their paths using `command -v` on macOS/Linux or `where` on Windows. Explain PATH versus JAVA_HOME and diagnose different compiler/runtime versions.
2. Explain JDK, JVM, bytecode, compiler, runtime libraries, and the historical JRE concept. Do not assume every modern JDK ships a separate `jre` directory. Sketch `.java → javac → .class → java/JVM` and distinguish interpretation from JIT compilation.
3. Compile from source into an empty output directory, run the qualified main class using `-cp`, and explain packages, classpath, `main`, `static`, and `String[] args`.
4. Run `javap -classpath out -c assessment.Main`. Explain one bytecode instruction you see and why bytecode is not your CPU's native machine code.
5. Build and run an executable JAR with `jar --create --file lending-desk.jar --main-class assessment.Main -C out assessment` and `java -jar lending-desk.jar`. Build application sources into a clean `out` first so tests are not packaged.
6. Deliberately use a wrong main-class name and record the error and fix. Explain a compile-time error versus a runtime exception versus a logic bug. Explain what `--release 17` does and why compiling for a newer release can break an older JVM.
7. Briefly explain stack frames, heap objects, garbage collection, primitives versus references, `==` versus `equals`, and pass-by-value using examples from this code. Do not claim GC guarantees immediate object cleanup.

## Deliverables and defense

Submit source, tests, completed `docs/SUBMISSION.md`, `docs/JDK-LAB.md`, and any updated run instructions. Do not submit only binaries. Keep it buildable with the standard JDK. Document unfinished work honestly.

AI and online references are allowed. Disclose tools, what they helped generate, one suggestion you checked or rejected (if applicable), and how you verified the result. A claim that “AI wrote it” is not an explanation. You must trace, modify, and defend your submitted code in a 20-minute follow-up. During that defense, use no AI assistance; ordinary JDK documentation is allowed.

Suggested effort: exploration/design 1 hour; borrower/loan rules 4 hours; reports 1 hour; tests/debugging 2 hours; JDK lab and explanation 2 hours. Prioritize correct state and clear reasoning over extra features.
