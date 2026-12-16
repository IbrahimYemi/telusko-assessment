# Executed CLI scenarios

These are scripted terminal sessions, not a claim of human manual testing. `CliTest` additionally inspects service state after interrupted input, since terminal output alone cannot prove absence of mutation.

## Invalid input and recovery

Expected: Errors followed by unchanged summary 9/9/0.

Input (one value per line):
```text

abc
2147483648
42
2
Camera
wrong
7
Ada
wrong
6
0
```

Observed terminal output:
```text
Equipment Lending Desk — session data is discarded on exit.
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Error: Enter a whole number within Java's int range.
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Error: Enter a whole number within Java's int range.
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Error: Enter a whole number within Java's int range.
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Choose an option from 0 to 11.
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Name: Category (COMPUTER/AUDIO/TOOL): Error: Invalid Category.
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Borrower name: Type (STUDENT/STAFF): Error: Invalid BorrowerType.
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Total: 9 | Available: 9 | Borrowed: 0
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Goodbye.
```

## Borrow, excessive return, partial return

Expected: Excessive return rejected; summary 9/8/1; loan outstanding 1.

Input (one value per line):
```text
7
Ada
STUDENT
4
1
1
2
5
1
3
5
1
1
6
9
0
```

Observed terminal output:
```text
Equipment Lending Desk — session data is discarded on exit.
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Borrower name: Type (STUDENT/STAFF): Registered borrower ID 1
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Borrower ID: Equipment ID: Quantity: Created loan ID 1
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Loan ID: Quantity: Error: Return quantity must be positive and no greater than this loan's outstanding units.
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Loan ID: Quantity: Returned successfully.
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Total: 9 | Available: 8 | Borrowed: 1
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Loan 1 | Borrower 1 Ada | Equipment 1 Laptop | Original 2 | Outstanding 1 | OPEN
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Goodbye.
```

## EOF during registration

Expected: Clean EOF exit; no borrower registered.

Input (one value per line):
```text
7
Ada
```

Observed terminal output:
```text
Equipment Lending Desk — session data is discarded on exit.
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Borrower name: Type (STUDENT/STAFF): Input ended. Goodbye.
```

## EOF during borrowing

Expected: Clean EOF exit; no stock or loan mutation.

Input (one value per line):
```text
7
Ada
STUDENT
4
1
1
```

Observed terminal output:
```text
Equipment Lending Desk — session data is discarded on exit.
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Borrower name: Type (STUDENT/STAFF): Registered borrower ID 1
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Borrower ID: Equipment ID: Quantity: Input ended. Goodbye.
```

## EOF during return

Expected: Clean EOF exit; loan remains outstanding 2.

Input (one value per line):
```text
7
Ada
STUDENT
4
1
1
2
5
1
```

Observed terminal output:
```text
Equipment Lending Desk — session data is discarded on exit.
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Borrower name: Type (STUDENT/STAFF): Registered borrower ID 1
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Borrower ID: Equipment ID: Quantity: Created loan ID 1
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Loan ID: Quantity: Input ended. Goodbye.
```
