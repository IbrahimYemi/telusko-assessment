# Clues for the Java equipment-lending assessment

These hints follow the original assignment. They do not add requirements or give a complete implementation. Try each task yourself first, then read the relevant clue. You can extend the starter's existing classes; you do not need to rebuild the project.

## 1. Find your starting point

Run the starter and follow one borrow operation through the code.

- Which method reads the equipment ID?
- Which method finds the Equipment object?
- Which method changes available stock?

Use the same route for new features: read input in Main, coordinate the rules in your business-logic class, and change object state through methods.

**Checkpoint:** explain why borrowing two laptops changes available stock but does not change total stock.

## 2. Decide what a borrower needs

Look at Equipment's private fields, constructor and getters. A Borrower can follow that familiar pattern.

Think about what identifies a person, what displays their name, and what determines their borrowing limit. A name is not a reliable unique identifier: two people may have the same name.

The existing Category enum is a useful example when representing the two borrower types.

**Checkpoint:** registering two people with the same name should still produce different IDs.

## 3. Distinguish the three IDs

| ID | Identifies |
| --- | --- |
| Equipment ID | An equipment type, such as Laptop |
| Borrower ID | A registered person |
| Loan ID | One successful borrowing action |

The number 1 may occur in all three groups. It does not mean the objects are interchangeable.

**Clue:** a person who borrows twice needs two loan records, even if both requests are for laptops.

## 4. Think of a loan as a small record of an action

A Loan needs to identify the borrower and equipment and remember two quantities: how much was originally borrowed and how much is still outstanding.

Ask yourself:

- Which quantity stays the same after a return?
- Which quantity gets smaller?
- Can OPEN/CLOSED be worked out from a quantity instead of maintaining another field?

You can use an ordinary class with private fields, a constructor and getters. A Java record is not required.

**Checkpoint:** a two-unit loan with one unit returned should still remember that it originally contained two units.

## 5. Reuse the starter's collection pattern

Inventory already stores a list and loops through it to find an equipment ID. That pattern can also help you store and find borrowers and loans.

You may extend Inventory into the lending service rather than introducing another service class. Keep responsibility for stored collections inside that class.

**Clue:** returning a collection directly can allow another part of the program to remove its entries. Look at how the starter's `list()` method protects collection membership. This does not automatically make every object inside a list immutable.

## 6. Count units, not loans

A student holding two laptops and one microphone has two loans but three outstanding units.

To work out a borrower's current total, consider looping through all loans and adding outstanding quantities only for that borrower. Closed loans contribute zero.

Before approving a new request, compare the current total **plus the requested quantity** with the limit.

**Checkpoint:** a student already holding two units cannot borrow two more, even if plenty of stock is available.

## 7. Keep the required policy interface small

The policy only needs to answer one question: what is the unit limit for this borrower type?

- The interface declares the question a caller can ask.
- The standard implementation supplies the STUDENT and STAFF limits.
- The lending service receives the policy through its constructor and calls it when checking a borrow.

You do not need separate Student and Staff class hierarchies. Review the assignment's required interface rather than inventing additional abstractions.

**Checkpoint:** explain where you would change the STAFF limit without rewriting the borrowing workflow.

## 8. Validate first, change state afterward

Write down your borrow checks before writing the updates:

- Do the borrower and equipment exist?
- Is the quantity positive?
- Is enough stock available?
- Would the borrower stay within the unit limit?

Only after all checks succeed should stock and the loan collection change. Failed requests must not leave a loan behind or reduce stock.

Collect the complete command input before calling the operation that changes state. Input may end halfway through a command.

**Checkpoint:** compare stock and loans before and after a rejected request. They should be identical.

## 9. Return against a loan

The original starter returned by equipment ID. The assignment changes that: return by **loan ID**.

Once you have found the loan, it tells you which equipment needs its stock restored. Check the requested return against that particular loan's outstanding quantity, not just the item's overall borrowed quantity.

A successful return changes two things: the equipment's available stock and the loan's outstanding quantity. It does not change the loan's original quantity or the equipment's total stock.

**Checkpoint:** when two people hold laptops, returning one person's loan must leave the other person's loan unchanged.

## 10. Keep closed loans and filter views

Do not delete a loan just because it has been fully returned. The all-loans report still needs to show it.

For a borrower's open-loans report, think of two conditions that must both be true: the loan belongs to that borrower, and it is still open.

Check that the borrower exists before interpreting an empty result. “Known borrower with no loans” and “unknown borrower ID” mean different things.

## 11. Give summary values names

The starter uses three positions in a long array. The assignment asks for a named result instead.

An ordinary InventorySummary class with three long fields and getters is enough. You can keep the same addition loop while changing what the method returns and how Main reads the result.

For category reports, the enum gives you every possible category. If you only look at categories present in the inventory, you may accidentally omit an empty category.

**Checkpoint:** an empty inventory should have zero totals. Think about why adding several valid int quantities might require a long total.

## 12. Test one small story at a time

Start each independent test with fresh objects so earlier tests cannot affect it.

Useful story shapes:

- Perform a valid operation, then check the exact quantities.
- Reach a boundary, then try one more unit.
- Try an invalid operation, then check that state did not change.
- Return part of a loan, then the remainder, then try another return.

Follow the supplied test style: an incorrect result should throw AssertionError. The original tests only verify the starter, so passing them alone does not prove your new features work. Update tests where the assignment changes the API.

Three useful checks are:

- Equipment total equals available plus borrowed.
- An item's borrowed quantity equals outstanding units across its loans.
- A borrower's outstanding units stay within the policy limit.

## 13. Approach the JDK lab with evidence

Keep the assignment open and answer each numbered lab item. Run commands yourself and paste the actual output rather than copying someone else's machine details.

Think through the journey from source text to compiled class files to execution. When a command fails, check the current directory, package name, classpath and tool version before changing application code.

The full lab still includes JAR packaging, javap, a deliberate wrong-main-class error and the required execution/memory explanations. This clue document does not replace that checklist.

## 14. Prepare to explain your choices

Practise answering these questions while pointing to your own code:

- Why is this validation before this stock update?
- Why do we need both original and outstanding quantities?
- Why are these two loans separate?
- What happens if the input ends here?
- Which loop produces this total?
- What would change if the borrowing limit changed?

If you used AI, disclose its help and demonstrate how you checked the result. Understanding your own small, working implementation matters more than making it look advanced.
