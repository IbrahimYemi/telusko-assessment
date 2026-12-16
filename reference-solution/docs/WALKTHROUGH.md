# Original assignment: step-by-step demonstration

This walkthrough explains the assignment already sent to students. It does not change any requirement. It is instructor material inside the ignored reference folder.

## Run and orient yourself

From the parent project folder run:

```sh
sh reference-solution/scripts/run.sh
```

From inside reference-solution, use `sh scripts/run.sh`. For tests use `sh scripts/test.sh`. Java 17 or newer is required.

Start a fresh process. Follow the steps below **in order within the same session**. Enter each line in an Input block and press Enter. The output was captured from the actual solution; repeated menus are omitted. Piped input does not echo typed values, so prompt labels may appear together. In a normal terminal, your typed answers appear after the prompts.

Three different IDs exist: equipment ID identifies an item type; borrower ID identifies a person; loan ID identifies one successful borrowing action. IDs may have the same number but refer to different things. Restarting resets the session.

The menu is:

```text
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary | 7 Register | 8 Borrowers | 9 Loans | 10 Open loans | 11 Categories | 0 Exit
```

## 1. Inspect starting stock

Laptop: 3, Microphone: 4, Drill: 2. There are no borrowers or loans yet.

Input:
```text
1
```

Actual output:
```text
Choose: ID    Name                     Category      Total  Available  Borrowed
1     Laptop                   COMPUTER          3          3         0
2     Microphone               AUDIO             4          4         0
3     Drill                    TOOL              2          2         0
```

## 2. Register a student

Ada receives borrower ID 1. This ID identifies a person, not an equipment item.

Input:
```text
7
Ada
STUDENT
```

Actual output:
```text
Choose: Borrower name: Type (STUDENT/STAFF): Registered borrower ID 1.
```

## 3. Register a staff member

Bob receives borrower ID 2. The standard policy allows students 3 units and staff 5 units.

Input:
```text
7
Bob
STAFF
```

Actual output:
```text
Choose: Borrower name: Type (STUDENT/STAFF): Registered borrower ID 2.
```

## 4. List borrowers

Both names and borrower types appear.

Input:
```text
8
```

Actual output:
```text
Choose: 1 | Ada | STUDENT
2 | Bob | STAFF
```

## 5. Ada borrows two laptops

Input order is borrower ID, equipment ID, quantity. Loan 1 belongs to Ada and holds 2 laptop units. Laptop availability falls to 1.

Input:
```text
4
1
1
2
```

Actual output:
```text
Choose: Borrower ID: Equipment ID: Quantity: Created loan ID 1.
```

## 6. Ada borrows one microphone

A separate borrow creates loan 2. Ada now holds 3 units across 2 loans. Limits count units, not loans.

Input:
```text
4
1
2
1
```

Actual output:
```text
Choose: Borrower ID: Equipment ID: Quantity: Created loan ID 2.
```

## 7. Reject a fourth student unit

Stock exists, but the student limit is reached. No stock or loan is changed.

Input:
```text
4
1
2
1
```

Actual output:
```text
Choose: Borrower ID: Equipment ID: Quantity: Error: Borrower unit limit exceeded.
```

## 8. Inspect the unchanged loans

Only loans 1 and 2 exist. Each row includes original and outstanding quantities.

Input:
```text
9
```

Actual output:
```text
Choose: Loan 1 | Borrower 1 Ada | Equipment 1 Laptop | Original 2 | Outstanding 2 | OPEN
Loan 2 | Borrower 1 Ada | Equipment 2 Microphone | Original 1 | Outstanding 1 | OPEN
```

## 9. Bob borrows the remaining laptop

Loan 3 belongs to Bob. Both borrowers now hold the same equipment type; their loans remain separate.

Input:
```text
4
2
1
1
```

Actual output:
```text
Choose: Borrower ID: Equipment ID: Quantity: Created loan ID 3.
```

## 10. Reject borrowing exhausted stock

Bob is below his unit limit, but there are no laptops available. No new loan is created.

Input:
```text
4
2
1
1
```

Actual output:
```text
Choose: Borrower ID: Equipment ID: Quantity: Error: Insufficient available stock.
```

## 11. Bob borrows three microphones

Loan 4 brings Bob to 4 outstanding units.

Input:
```text
4
2
2
3
```

Actual output:
```text
Choose: Borrower ID: Equipment ID: Quantity: Created loan ID 4.
```

## 12. Bob borrows one drill

Loan 5 brings Bob to 5 units.

Input:
```text
4
2
3
1
```

Actual output:
```text
Choose: Borrower ID: Equipment ID: Quantity: Created loan ID 5.
```

## 13. Reject a sixth staff unit

One drill is still available, but the staff limit blocks this request.

Input:
```text
4
2
3
1
```

Actual output:
```text
Choose: Borrower ID: Equipment ID: Quantity: Error: Borrower unit limit exceeded.
```

## 14. Reject an excessive return

Return now asks for LOAN ID, not equipment ID. Loan 1 holds only 2 outstanding units.

Input:
```text
5
1
3
```

Actual output:
```text
Choose: Loan ID: Quantity: Error: Return quantity must be positive and no greater than this loan's outstanding units.
```

## 15. Partially return Ada’s laptop loan

Loan 1 now has original 2, outstanding 1. Available laptops increase from 0 to 1. Bob’s loan 3 is unchanged.

Input:
```text
5
1
1
```

Actual output:
```text
Choose: Loan ID: Quantity: Returned successfully.
```

## 16. Inspect the partial return

Loan 1 and loan 3 each have one laptop outstanding.

Input:
```text
9
```

Actual output:
```text
Choose: Loan 1 | Borrower 1 Ada | Equipment 1 Laptop | Original 2 | Outstanding 1 | OPEN
Loan 2 | Borrower 1 Ada | Equipment 2 Microphone | Original 1 | Outstanding 1 | OPEN
Loan 3 | Borrower 2 Bob | Equipment 1 Laptop | Original 1 | Outstanding 1 | OPEN
Loan 4 | Borrower 2 Bob | Equipment 2 Microphone | Original 3 | Outstanding 3 | OPEN
Loan 5 | Borrower 2 Bob | Equipment 3 Drill | Original 1 | Outstanding 1 | OPEN
```

## 17. Close Ada’s laptop loan

Loan 1 reaches zero outstanding and remains in the ledger as CLOSED. Available laptops become 2.

Input:
```text
5
1
1
```

Actual output:
```text
Choose: Loan ID: Quantity: Returned successfully.
```

## 18. Reject returning the closed loan again

Closed loans cannot return additional units.

Input:
```text
5
1
1
```

Actual output:
```text
Choose: Loan ID: Quantity: Error: Return quantity must be positive and no greater than this loan's outstanding units.
```

## 19. List every loan, including closed loans

Loan 1 remains visible with original 2 and outstanding 0.

Input:
```text
9
```

Actual output:
```text
Choose: Loan 1 | Borrower 1 Ada | Equipment 1 Laptop | Original 2 | Outstanding 0 | CLOSED
Loan 2 | Borrower 1 Ada | Equipment 2 Microphone | Original 1 | Outstanding 1 | OPEN
Loan 3 | Borrower 2 Bob | Equipment 1 Laptop | Original 1 | Outstanding 1 | OPEN
Loan 4 | Borrower 2 Bob | Equipment 2 Microphone | Original 3 | Outstanding 3 | OPEN
Loan 5 | Borrower 2 Bob | Equipment 3 Drill | Original 1 | Outstanding 1 | OPEN
```

## 20. Filter Ada’s open loans

Only loan 2 (one microphone) appears. Loan 1 is closed, and Bob’s loans do not belong to Ada.

Input:
```text
10
1
```

Actual output:
```text
Choose: Borrower ID: Loan 2 | Borrower 1 Ada | Equipment 2 Microphone | Original 1 | Outstanding 1 | OPEN
```

## 21. Register a person without loans

Cara receives ID 3.

Input:
```text
7
Cara
STUDENT
```

Actual output:
```text
Choose: Borrower name: Type (STUDENT/STAFF): Registered borrower ID 3.
```

## 22. Show a known borrower’s empty result

Cara exists but has no open loans.

Input:
```text
10
3
```

Actual output:
```text
Choose: Borrower ID: No loans found.
```

## 23. Reject an unknown borrower filter

An invalid ID is an error, not a valid empty result.

Input:
```text
10
99
```

Actual output:
```text
Choose: Borrower ID: Error: No borrower with ID 99.
```

## 24. Check overall totals

Ada holds 1 unit and Bob holds 5. Total 9 = available 3 + borrowed 6.

Input:
```text
6
```

Actual output:
```text
Choose: Total: 9 | Available: 3 | Borrowed: 6
```

## 25. Check each category

COMPUTER: 3/2/1; AUDIO: 4/0/4; TOOL: 2/1/1 (total/available/borrowed).

Input:
```text
11
```

Actual output:
```text
Choose: COMPUTER | Total: 3 | Available: 2 | Borrowed: 1
AUDIO | Total: 4 | Available: 0 | Borrowed: 4
TOOL | Total: 2 | Available: 1 | Borrowed: 1
```

## 26. Try non-numeric quantity input

The parser reports an error before calling Inventory.borrow. No loan is created.

Input:
```text
4
1
3
hello
```

Actual output:
```text
Choose: Borrower ID: Equipment ID: Quantity: Error: Enter a whole number within Java's int range.
```

## 27. Verify no mutation after bad input

Totals still equal 9/3/6.

Input:
```text
6
```

Actual output:
```text
Choose: Total: 9 | Available: 3 | Borrowed: 6
```

## 28. Exit

Enter `0`. The application prints `Goodbye. Session data is discarded.`

## Where the code does the work

1. Main reads all answers before calling Inventory. An incomplete command cannot change state.
2. Inventory finds the borrower and equipment by looping through their lists.
3. For borrowing, it checks positive quantity, stock and the policy limit, then creates a Loan and changes available stock.
4. For returns, it finds the loan, checks its outstanding quantity, restores equipment stock, and reduces that loan's outstanding quantity.
5. Reports loop over equipment; borrower totals loop over loans. There are no separately maintained borrower counters to keep synchronized.

Empty inventory and categories with no items are covered in InventoryTest. The normal CLI seeds all three categories, so those boundary cases are best demonstrated directly in the tests. The full JDK lab is in JDK-LAB.md, with actual commands/output in JDK-EVIDENCE.md.
