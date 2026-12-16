package assessment.cli;

import assessment.domain.Borrower;
import assessment.domain.BorrowerType;
import assessment.domain.Category;
import assessment.domain.Equipment;
import assessment.domain.Inventory;
import assessment.domain.Loan;

import java.util.Locale;
import java.util.Scanner;

/** The menu loop: maps each choice to input, one Inventory call, and output. Holds no business rules. */
public final class LendingDeskCli {
    private final ConsoleInput input;
    private final ConsoleView view;
    private final Inventory inventory;

    public LendingDeskCli(Scanner input, Inventory inventory) {
        this.input = new ConsoleInput(input);
        this.view = new ConsoleView(inventory);
        this.inventory = inventory;
    }

    public void run() {
        System.out.println("Equipment Lending Desk — in-memory Java CLI");
        while (true) {
            System.out.println("\n1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary | 7 Register | 8 Borrowers | 9 Loans | 10 Open loans | 11 Categories | 0 Exit");
            try {
                int choice = input.readInt("Choose: ");
                switch (choice) {
                    case 0: System.out.println("Goodbye. Session data is discarded."); return;
                    case 1: view.printItems(inventory.list()); break;
                    case 2: add(); break;
                    case 3: view.printItems(inventory.search(input.readLine("Name contains: "))); break;
                    case 4:
                        int borrowerId = input.readInt("Borrower ID: ");
                        int equipmentId = input.readInt("Equipment ID: ");
                        int quantity = input.readInt("Quantity: ");
                        Loan loan = inventory.borrow(borrowerId, equipmentId, quantity);
                        System.out.println("Created loan ID " + loan.getId() + ".");
                        break;
                    case 5:
                        inventory.returnUnits(input.readInt("Loan ID: "), input.readInt("Quantity: "));
                        System.out.println("Returned successfully.");
                        break;
                    case 6:
                        view.printSummary(inventory.totals());
                        break;
                    case 7: register(); break;
                    case 8: view.printBorrowers(); break;
                    case 9: view.printLoans(inventory.listLoans()); break;
                    case 10: view.printLoans(inventory.openLoans(input.readInt("Borrower ID: "))); break;
                    case 11:
                        for (Category category : Category.values()) {
                            System.out.print(category + " | ");
                            view.printSummary(inventory.categoryTotals(category));
                        }
                        break;
                    default: System.out.println("Choose an option from 0 to 11.");
                }
            } catch (EndOfInputException exception) {
                System.out.println("\nInput ended. Goodbye.");
                return;
            } catch (IllegalArgumentException exception) {
                System.out.println("Error: " + exception.getMessage());
            }
        }
    }

    private void add() {
        String name = input.readLine("Name: ");
        String categoryText = input.readLine("Category (COMPUTER/AUDIO/TOOL): ");
        Category category;
        try {
            category = Category.valueOf(categoryText.trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException exception) {
            throw new IllegalArgumentException("Use COMPUTER, AUDIO or TOOL.");
        }
        Equipment item = inventory.add(name, category, input.readInt("Total units: "));
        System.out.println("Added equipment ID " + item.getId() + ".");
    }

    private void register() {
        String name = input.readLine("Borrower name: ");
        String typeText = input.readLine("Type (STUDENT/STAFF): ");
        BorrowerType type;
        try {
            type = BorrowerType.valueOf(typeText.trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException exception) {
            throw new IllegalArgumentException("Use STUDENT or STAFF.");
        }
        Borrower borrower = inventory.register(name, type);
        System.out.println("Registered borrower ID " + borrower.getId() + ".");
    }
}
