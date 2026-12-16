package assessment;

import java.io.PrintStream;
import java.util.List;
import java.util.Locale;
import java.util.Scanner;

public final class Main {
    private final Scanner input;
    private final PrintStream output;
    private final LendingService service;

    public Main(Scanner input, PrintStream output, LendingService service) {
        this.input = input; this.output = output; this.service = service;
    }
    public static void main(String[] args) {
        LendingService service = new LendingService(new StandardLoanPolicy());
        service.addEquipment("Laptop", Category.COMPUTER, 3);
        service.addEquipment("Microphone", Category.AUDIO, 4);
        service.addEquipment("Drill", Category.TOOL, 2);
        try (Scanner input = new Scanner(System.in)) { new Main(input, System.out, service).run(); }
    }
    public void run() {
        output.println("Equipment Lending Desk — session data is discarded on exit.");
        while (true) {
            output.println("1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary");
            output.println("7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit");
            try {
                switch (number("Choose: ")) {
                    case 0: output.println("Goodbye."); return;
                    case 1: items(service.equipment()); break;
                    case 2: add(); break;
                    case 3: items(service.search(line("Name contains: "))); break;
                    case 4: borrow(); break;
                    case 5:
                        int loanId = number("Loan ID: ");
                        int quantity = number("Quantity: ");
                        service.returnUnits(loanId, quantity);
                        output.println("Returned successfully."); break;
                    case 6: summary(service.summary()); break;
                    case 7:
                        String name = line("Borrower name: ");
                        BorrowerType type = enumValue(BorrowerType.class, line("Type (STUDENT/STAFF): "));
                        output.println("Registered borrower ID " + service.register(name, type).id()); break;
                    case 8:
                        if (service.borrowers().isEmpty()) output.println("No borrowers.");
                        for (Borrower borrower : service.borrowers()) output.printf("%d | %s | %s%n", borrower.id(), borrower.name(), borrower.type());
                        break;
                    case 9: loans(service.loans()); break;
                    case 10: loans(service.openLoans(number("Borrower ID: "))); break;
                    case 11:
                        var report = service.categoryReport();
                        for (Category category : Category.values()) {
                            output.print(category + " | "); summary(report.get(category));
                        }
                        break;
                    default: output.println("Choose an option from 0 to 11.");
                }
            } catch (EndOfInputException exception) {
                output.println("Input ended. Goodbye."); return;
            } catch (IllegalArgumentException exception) { output.println("Error: " + exception.getMessage()); }
        }
    }
    private void add() {
        String name = line("Name: ");
        Category category = enumValue(Category.class, line("Category (COMPUTER/AUDIO/TOOL): "));
        int quantity = number("Total units: ");
        output.println("Added equipment ID " + service.addEquipment(name, category, quantity).id());
    }
    private void borrow() {
        int borrowerId = number("Borrower ID: ");
        int equipmentId = number("Equipment ID: ");
        int quantity = number("Quantity: ");
        output.println("Created loan ID " + service.borrow(borrowerId, equipmentId, quantity).id());
    }
    private String line(String prompt) {
        output.print(prompt);
        if (!input.hasNextLine()) throw new EndOfInputException();
        return input.nextLine();
    }
    private int number(String prompt) {
        try { return Integer.parseInt(line(prompt).trim()); }
        catch (NumberFormatException exception) { throw new IllegalArgumentException("Enter a whole number within Java's int range."); }
    }
    private <E extends Enum<E>> E enumValue(Class<E> type, String value) {
        try { return Enum.valueOf(type, value.trim().toUpperCase(Locale.ROOT)); }
        catch (IllegalArgumentException exception) { throw new IllegalArgumentException("Invalid " + type.getSimpleName() + "."); }
    }
    private void items(List<Equipment> items) {
        if (items.isEmpty()) output.println("No equipment found.");
        for (Equipment item : items) output.printf("%d | %s | %s | Total %d | Available %d | Borrowed %d%n",
                item.id(), item.name(), item.category(), item.total(), item.available(), item.borrowed());
    }
    private void loans(List<Loan> loans) {
        if (loans.isEmpty()) output.println("No loans found.");
        for (Loan loan : loans) output.printf("Loan %d | Borrower %d %s | Equipment %d %s | Original %d | Outstanding %d | %s%n",
                loan.id(), loan.borrowerId(), service.borrower(loan.borrowerId()).name(), loan.equipmentId(),
                service.equipment(loan.equipmentId()).name(), loan.originalQuantity(), loan.outstandingQuantity(), loan.isOpen() ? "OPEN" : "CLOSED");
    }
    private void summary(InventorySummary summary) {
        output.printf("Total: %d | Available: %d | Borrowed: %d%n", summary.total(), summary.available(), summary.borrowed());
    }
    private static final class EndOfInputException extends RuntimeException { }
}
