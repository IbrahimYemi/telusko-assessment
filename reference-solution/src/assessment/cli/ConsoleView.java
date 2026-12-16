package assessment.cli;

import assessment.domain.Borrower;
import assessment.domain.Equipment;
import assessment.domain.Inventory;
import assessment.domain.InventorySummary;
import assessment.domain.Loan;

import java.util.List;

/** Formats domain objects for the terminal. Reads from Inventory only to resolve names for display. */
final class ConsoleView {
    private final Inventory inventory;

    ConsoleView(Inventory inventory) {
        this.inventory = inventory;
    }

    void printBorrowers() {
        List<Borrower> borrowers = inventory.listBorrowers();
        if (borrowers.isEmpty()) System.out.println("No borrowers found.");
        for (Borrower borrower : borrowers) {
            System.out.printf("%d | %s | %s%n", borrower.getId(), borrower.getName(), borrower.getType());
        }
    }

    void printLoans(List<Loan> loans) {
        if (loans.isEmpty()) System.out.println("No loans found.");
        for (Loan loan : loans) {
            Borrower borrower = inventory.findBorrower(loan.getBorrowerId());
            Equipment item = inventory.find(loan.getEquipmentId());
            String status = "CLOSED";
            if (loan.isOpen()) status = "OPEN";
            System.out.printf("Loan %d | Borrower %d %s | Equipment %d %s | Original %d | Outstanding %d | %s%n",
                    loan.getId(), borrower.getId(), borrower.getName(), item.getId(), item.getName(),
                    loan.getOriginalQuantity(), loan.getOutstandingQuantity(), status);
        }
    }

    void printSummary(InventorySummary summary) {
        System.out.printf("Total: %d | Available: %d | Borrowed: %d%n",
                summary.getTotal(), summary.getAvailable(), summary.getBorrowed());
    }

    void printItems(List<Equipment> items) {
        if (items.isEmpty()) { System.out.println("No equipment found."); return; }
        System.out.printf("%-5s %-24s %-10s %8s %10s %9s%n", "ID", "Name", "Category", "Total", "Available", "Borrowed");
        for (Equipment item : items) {
            System.out.printf("%-5d %-24s %-10s %8d %10d %9d%n", item.getId(), item.getName(),
                    item.getCategory(), item.getTotal(), item.getAvailable(), item.getBorrowed());
        }
    }
}
