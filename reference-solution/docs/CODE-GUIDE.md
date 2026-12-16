# Explain the original solution using the starter

## 1. Begin with what already exists

Equipment is unchanged: ID, name, category, total, available. Borrowed is still total minus available. Main still reads whole lines with Scanner, converts numbers, dispatches a switch, and catches validation errors. Inventory still keeps an ArrayList and finds equipment with a loop.

The new work extends that pattern instead of replacing it.

## 2. Add two ordinary objects

Borrower contains id, name and type. It has a constructor and getters, like Equipment.

Loan contains its own id, borrowerId, equipmentId, originalQuantity and outstandingQuantity. A loan is one borrow action, not one person. Two borrow actions by the same person create two loans. `isOpen()` is simply `outstandingQuantity > 0`; no separate status field needs synchronization.

Inventory keeps lists of these objects and one next-ID counter per list. findBorrower and findLoan use the same loop shape as the starter's find. Counters advance after success; exhausted int counters are rejected rather than reused.

## 3. Explain a borrow in three stages

Read `Inventory.borrow(borrowerId, equipmentId, quantity)`:

1. Find the borrower and equipment; unknown IDs throw an error.
2. Check positive quantity, available stock, and total outstanding units plus the requested units against the policy limit.
3. Create a new Loan, call the existing Equipment.borrow method, save the loan, and advance the loan ID.

For Ada holding 2 laptops, a microphone quantity of 1 fits `2 + 1 <= 3`. Another unit fails `3 + 1 > 3` before stock changes. outstanding loops through loans and adds quantities for this borrower; it never counts the number of loans.

The two-argument anonymous Inventory.borrow method is gone. Main supplies a borrower ID as well as equipment ID and quantity.

## 4. Explain a return

Main asks for a **loan ID**, not an equipment ID. Inventory finds the loan and its equipment. It rejects zero, negative or excessive returns before mutation. It then restores equipment stock and reduces that loan's outstanding quantity. In valid state the loan's outstanding units cannot exceed the equipment's total borrowed units, so both changes are valid after the checks.

A return of 1 against a 2-unit loan leaves originalQuantity at 2 and outstandingQuantity at 1. A second return leaves 0 and closes the loan. It stays in the list. Returning more is rejected.

## 5. Keep the required interface small

LoanPolicy declares `int limitFor(BorrowerType type)`. StandardLoanPolicy returns 3 for STUDENT and 5 for STAFF. Main passes a StandardLoanPolicy into Inventory's constructor.

Inventory only needs to know that a policy can answer the limit question. Another implementation could answer differently without rewriting borrow: this is interface polymorphism. It is required by the original brief, not an extra architecture exercise. Class inheritance would use extends to inherit a superclass's implementation/state; this solution does not need that hierarchy.

## 6. Explain the named summary

The starter returned an array where index 0 meant total. InventorySummary stores three named private long fields with getters instead. totals still loops over equipment and adds values. categoryTotals uses the same loop but includes only the requested category. Main loops over Category.values(), so even a category with no equipment prints zeros.

Using long for aggregate values avoids overflow when several valid int-sized item quantities are added. The test with two Integer.MAX_VALUE quantities demonstrates this.

## 7. Keep menu changes familiar

Register follows the starter's add method: read name/type, convert the enum, then call Inventory. printBorrowers and printLoans use ordinary loops. Option 10 uses openLoans to filter by borrower and open status. Input is fully collected before any operation that changes state. EOF or invalid parsing therefore does not apply half a command.

List.copyOf prevents a caller from removing entries from Inventory's lists. It does not freeze Equipment or Loan objects; their mutation methods have package access, and Main routes operations through Inventory. This is the same package-boundary style as the starter.

## 8. Teach tests by starting with one scenario

Read studentLimit in InventoryTest: create fresh stock/borrowers, borrow 2 and 1 units, check the total, reject one more, then return and borrow again. The helper reject captures quantities/IDs before and after a failure. invariants checks that each item's borrowed units equal outstanding loans.

The remaining tests repeat this approach for staff limits, partial returns, independent loans, empty reports, and large totals. Test helper lambdas simply pass an action to run; they are not used in application logic. The separate CLI harness is optional reading after the business rules make sense.
