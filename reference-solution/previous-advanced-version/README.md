# Complete instructor reference solution

This standalone solution implements the learner assignment. It is ignored by the parent repository and must remain private until the assessment and defenses are complete. The original starter is unchanged.

Requires JDK 17+. From this directory:

```sh
sh scripts/run.sh
sh scripts/test.sh
```

Or from the parent project: `sh reference-solution/scripts/run.sh` and `sh reference-solution/scripts/test.sh`.

Without shell scripts, from this directory:

```text
mkdir out
javac --release 17 -d out src/assessment/*.java
java -cp out assessment.Main
javac --release 17 -cp out -d out test/assessment/*.java
java -cp out assessment.LendingServiceTest
java -cp out assessment.CliTest
```

Menu options 1–6 preserve inventory operations; borrowing now asks for borrower ID, equipment ID, quantity, while returning asks for loan ID and quantity. Option 7 registers borrowers, 8 lists borrowers, 9 lists every loan, 10 filters a borrower's open loans, and 11 reports every category. Empty results are explicit. Invalid input returns to the menu; EOF exits without committing an incomplete command.

Try: register Ada as STUDENT using option 7; borrow 2 units of equipment 1 using option 4 and borrower 1; return 1 unit of loan 1 using option 5; inspect option 9. Data resets on restart.

## Design

`LendingService` owns three insertion-ordered maps, keyed by stable IDs. `Equipment`, `Borrower`, and `Loan` are immutable record classes. Returned collections are immutable snapshots. Read the service again after an operation to obtain current values. There is no public anonymous stock-movement API.

`StandardLoanPolicy` implements `LoanPolicy`; the service accepts the interface in its constructor. `InventorySummary` names the three long totals. `Main` collects input before calling the service, and accepts streams/service dependencies so tests can exercise EOF and recovery without launching another process.

The service performs validation and builds replacements before changing stored state. This is a single-threaded teaching application; it does not claim transactions under JVM failure or support concurrent callers. Generated IDs use long counters and reject exhaustion before narrowing to positive int IDs.

## Evidence and explanations

- [Sample submission](docs/SUBMISSION.md)
- [JDK lab](docs/JDK-LAB.md) and [captured command output](docs/JDK-EVIDENCE.md)
- [Executed CLI sessions](docs/CLI-EVIDENCE.md)
- [Original starter investigation](docs/STARTER-EVIDENCE.md)

Tests cover required lending scenarios, failure-state preservation, category summaries, numeric boundaries, immutable snapshots, injected policy behavior, CLI recovery, and EOF during incomplete operations. The original project's baseline tests remain separate.

Records are permitted Java classes and avoid repetitive accessors. A student's equivalent implementation with ordinary classes is equally valid. There is no single required architecture; assess behavior and understanding rather than matching this solution line for line.
