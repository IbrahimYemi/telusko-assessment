# Equipment Lending Desk — Java foundations assessment

A working, dependency-free CLI starter for a **24-hour beginner Java assignment**. No database, server, Maven, Gradle, or external libraries. Data exists only for the current process. A JDK 17 or newer is required; source compilation targets Java 17.

The desk lends laptops, microphones, and tools. The starter implements stock movements; candidates extend it to track **who borrowed what**, enforce rules, and explain their decisions. The starter is intentionally not a finished assessment submission.

## Run

From this folder on macOS/Linux:

```sh
sh scripts/run.sh
sh scripts/test.sh
```

Portable manual commands (including Windows, from the project folder):

```text
mkdir out
javac --release 17 -d out src/assessment/*.java
java -cp out assessment.Main
javac --release 17 -cp out -d out test/assessment/*.java
java -cp out assessment.InventoryTest
```

Example interaction: choose `1` to list equipment; choose `4`, then enter equipment ID `1` and quantity `2`; choose `6` to see total `9`, available `7`, borrowed `2`. Choose `5`, ID `1`, quantity `2` to return them, then `0` to exit. Each value is entered on its own line.

Invalid entries display an error and return to the menu. EOF exits cleanly, including midway through a command. Restarting restores the three sample equipment types. Names may contain spaces and duplicate names are allowed; IDs distinguish items.

## Assignment material

- [Candidate brief](docs/ASSIGNMENT.md): required behavior, acceptance scenarios, delivery, and time budget.
- [Clues](docs/CLUES.md): task-by-task hints without a complete solution.
- [Concept map](docs/CONCEPTS.md): what the starter demonstrates and what the learner must implement.
- [Submission template](docs/SUBMISSION.md): reasoning, evidence, and AI disclosure.
- [Grading criteria](docs/GRADING.md): scoring weights, pass conditions, and defense expectations.

`src/assessment/Main.java` owns terminal interaction. `Inventory.java` owns inventory operations. `Equipment.java` protects item quantities. `Category.java` defines valid categories. Tests call domain methods without terminal input.

The supplied tests cover the existing starter only. Candidates must add tests for their extensions and update baseline tests where the documented API changes.

Reference inspiration: [Telusko Java beginner playlist](https://www.youtube.com/playlist?list=PLsyeobzWxl7pe_IiTfNyr55kwJPWbgxB5). The playlist's lesson contents were not retrievable during authoring; this is a fundamentals-based assessment, not a verified lesson-by-lesson mapping.
