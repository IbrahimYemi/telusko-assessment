# Original assignment — straightforward reference solution

This implements the **original assignment already sent to students**, with every required feature. Only the reference implementation has been simplified. It uses the starter's Inventory, Equipment, Main and Category, extended with ordinary classes, getters, ArrayLists and loops.

From the parent project:

```sh
sh reference-solution/scripts/run.sh
sh reference-solution/scripts/test.sh
```

From this folder, use `sh scripts/run.sh` and `sh scripts/test.sh`. Java 17+ is required. For a manual build: `javac --release 17 -d out $(find src -name '*.java')`, followed by `java -cp out assessment.Main`.

Start with the [step-by-step demonstration with actual outputs](docs/WALKTHROUGH.md), then the [code explanation](docs/CODE-GUIDE.md). The [sample submission](docs/SUBMISSION.md), [full JDK lab](docs/JDK-LAB.md), and [actual tool output](docs/JDK-EVIDENCE.md) cover the original deliverables.

## Structure

Packages follow responsibility; dependencies point one way: `assessment` → `cli` → `domain` ← `policy`.

```
src/assessment/
  Main.java                  composition root: picks StandardLoanPolicy, seeds data, starts the CLI
  domain/                    business objects and rules — no Scanner, no System.out
    Equipment, Borrower, Loan          entities that validate themselves
    Category, BorrowerType             enums
    InventorySummary                   named total/available/borrowed result
    LoanPolicy                         the limit question the domain asks (interface)
    Inventory                          the lending service: owns the lists, IDs and every borrow/return rule
  policy/
    StandardLoanPolicy                 the concrete answer: STUDENT 3, STAFF 5
  cli/                       terminal only — no business rules
    LendingDeskCli                     menu loop and command handlers; one Inventory call per command
    ConsoleInput                       prompts, reads lines, parses ints
    ConsoleView                        formats equipment, borrowers, loans and summaries
    EndOfInputException                input closed mid-command
test/assessment/domain/InventoryTest   rules tested without a terminal
test/assessment/cli/CliTest            scripted input, captured output
```

- Inventory stays in the same package as Equipment and Loan on purpose: `Equipment.borrow`, `Equipment.returnUnits` and `Loan.returnUnits` are package-private, so only Inventory can change stock or loans, and only after its checks pass. Putting it in a separate package would force those methods to become public.
- LoanPolicy lives in `domain` because Inventory depends on it; the implementation lives in `policy`, so a different rule set can be plugged in without touching the domain.
- The CLI depends on the domain; the domain never depends on the CLI.

No records, maps, streams, generic enum parser, or immutable replacement-object workflow are used in application code. List.copyOf protects collection membership just as in the starter. Equipment and Loan have package-scoped mutation methods (package `assessment.domain`); there is no public anonymous Inventory.borrow(id, quantity) route.

The domain is single-threaded and in memory. Validation precedes stock/loan changes; it does not claim transactional recovery from JVM failures. Record-based snapshots are not part of this implementation: reading an Equipment or Loan again accesses the same mutable domain object managed by Inventory.

The tests cover all original public acceptance scenarios. The extra CLI test captures output and checks interrupted-command state; learners need not reproduce that test harness exactly to meet the assignment.

This entire folder stays Git-ignored. `previous-advanced-version/` retains the earlier implementation for private comparison; current scripts do not compile or run it. No restocking/low-stock assignment is in use.

Learner-facing hints are in [the clue document](../docs/CLUES.md). It follows the original brief without exposing this reference implementation.
