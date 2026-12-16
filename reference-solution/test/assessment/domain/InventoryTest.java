package assessment.domain;

import assessment.policy.StandardLoanPolicy;

public final class InventoryTest {
    private static int checks;
    static void check(boolean value, String message) {
        if (!value) throw new AssertionError(message);
        checks++;
    }
    public static Inventory fresh() {
        Inventory s = new Inventory(new StandardLoanPolicy());
        s.add(" Laptop ", Category.COMPUTER, 3);
        s.add("Microphone", Category.AUDIO, 8);
        s.register(" Student ", BorrowerType.STUDENT);
        s.register("Staff", BorrowerType.STAFF);
        return s;
    }
    public static String state(Inventory s) {
        String state = "";
        for (Equipment item : s.list()) {
            state += item.getId() + ":" + item.getTotal() + ":" + item.getAvailable() + ";";
        }
        for (Borrower borrower : s.listBorrowers()) {
            state += borrower.getId() + ":" + borrower.getName() + ":" + borrower.getType() + ";";
        }
        for (Loan loan : s.listLoans()) {
            state += loan.getId() + ":" + loan.getBorrowerId() + ":" + loan.getEquipmentId()
                    + ":" + loan.getOriginalQuantity() + ":" + loan.getOutstandingQuantity() + ";";
        }
        return state;
    }
    static void reject(Inventory s, Runnable action) {
        String before = state(s);
        try { action.run(); throw new AssertionError("Expected rejection"); }
        catch (IllegalArgumentException expected) { check(before.equals(state(s)), "Rejected operation changed state"); }
        invariants(s);
    }
    public static void invariants(Inventory s) {
        long sum = 0;
        for (Equipment item : s.list()) {
            long outstanding = 0;
            for (Loan loan : s.listLoans()) {
                if (loan.getEquipmentId() == item.getId()) outstanding += loan.getOutstandingQuantity();
            }
            check(outstanding == item.getBorrowed(), "Loan-stock reconciliation");
            check(item.getTotal() == (long)item.getAvailable() + item.getBorrowed(), "Item invariant");
            sum += outstanding;
        }
        check(sum == s.totals().getBorrowed(), "Ledger aggregate");
        check(s.totals().getTotal() == s.totals().getAvailable() + s.totals().getBorrowed(), "Summary invariant");
    }
    public static void main(String[] args) {
        studentLimit(); staffLimit(); stockBoundary(); returns(); independentLoans(); invalidInputs(); reports(); collectionOwnership();
        System.out.println("PASS: " + checks + " domain checks.");
    }
    private static void studentLimit() {
        Inventory s = fresh();
        s.borrow(1, 1, 2); s.borrow(1, 2, 1);
        check(s.outstanding(1) == 3, "Student cumulative limit");
        reject(s, () -> s.borrow(1, 2, 1));
        s.returnUnits(1, 1);
        check(s.borrow(1, 2, 1).getId() == 3, "Failures do not consume loan IDs");
        invariants(s);
    }
    private static void staffLimit() {
        Inventory s = fresh();
        s.borrow(2, 1, 3); s.borrow(2, 2, 2);
        reject(s, () -> s.borrow(2, 2, 1));
        s.returnUnits(1, 2); s.borrow(2, 2, 2);
        check(s.outstanding(2) == 5, "Returned units release capacity");
        invariants(s);
    }
    private static void stockBoundary() {
        Inventory s = fresh();
        s.borrow(1, 1, 3);
        check(s.find(1).getAvailable() == 0, "Exact stock allowed");
        reject(s, () -> s.borrow(2, 1, 1));
    }
    private static void returns() {
        Inventory s = fresh();
        s.borrow(1, 1, 2); s.returnUnits(1, 1);
        check(s.findLoan(1).getOutstandingQuantity() == 1 && s.find(1).getAvailable() == 2, "Partial return");
        invariants(s);
        s.returnUnits(1, 1);
        check(!s.findLoan(1).isOpen() && s.listLoans().size() == 1, "Closed loan retained");
        check(s.openLoans(1).isEmpty(), "Closed loan excluded from open filter");
        reject(s, () -> s.returnUnits(1, 1));
    }
    private static void independentLoans() {
        Inventory s = fresh();
        s.borrow(1, 2, 1); s.borrow(1, 2, 2); s.borrow(2, 2, 2);
        s.returnUnits(2, 1);
        check(s.findLoan(1).getOutstandingQuantity() == 1 && s.findLoan(3).getOutstandingQuantity() == 2, "Other loans unchanged");
        check(s.openLoans(1).size() == 2 && s.openLoans(2).size() == 1, "Filter ownership");
        check(s.find(1).getAvailable() == 3, "Other equipment unchanged");
        invariants(s);
    }
    private static void invalidInputs() {
        Inventory s = fresh();
        reject(s, () -> s.register(" ", BorrowerType.STUDENT));
        reject(s, () -> s.register("Name", null));
        check(s.register("Student", BorrowerType.STUDENT).getId() == 3, "Duplicate names and stable IDs");
        check(s.openLoans(3).isEmpty(), "Known borrower with no loans");
        reject(s, () -> s.openLoans(99));
        reject(s, () -> s.add(" ", Category.TOOL, 1));
        reject(s, () -> s.add("Tool", null, 1));
        reject(s, () -> s.add("Tool", Category.TOOL, 0));
        reject(s, () -> s.add("Tool", Category.TOOL, -1));
        check(s.add("Tool", Category.TOOL, 1).getId() == 3, "Equipment ID after rejection");
        reject(s, () -> s.borrow(99, 1, 1));
        reject(s, () -> s.borrow(1, 99, 1));
        reject(s, () -> s.borrow(1, 1, 0));
        reject(s, () -> s.borrow(1, 1, -1));
        reject(s, () -> s.borrow(1, 1, 4));
        s.borrow(1, 1, 2);
        reject(s, () -> s.returnUnits(99, 1));
        reject(s, () -> s.returnUnits(1, 0));
        reject(s, () -> s.returnUnits(1, -1));
        reject(s, () -> s.returnUnits(1, 3));
        reject(s, () -> s.search(" "));
        check(s.search(" LAP ").size() == 1 && s.search("absent").isEmpty(), "Search normalization");
        check(s.findBorrower(1).getName().equals("Student"), "Trimmed name");
    }
    private static void reports() {
        Inventory s = new Inventory(new StandardLoanPolicy());
        check(s.totals().getTotal() == 0 && s.totals().getAvailable() == 0 && s.totals().getBorrowed() == 0, "Empty summary");
        for (Category c : Category.values()) check(s.categoryTotals(c).getTotal() == 0, "Empty category");
        s.add("One", Category.COMPUTER, Integer.MAX_VALUE);
        s.add("Two", Category.COMPUTER, Integer.MAX_VALUE);
        check(s.totals().getTotal() == 4294967294L, "Long aggregate");
        check(s.categoryTotals(Category.COMPUTER).getTotal() == 4294967294L, "Long category aggregate");
        check(s.categoryTotals(Category.TOOL).getTotal() == 0, "Unused category");
        s.register("Staff", BorrowerType.STAFF); s.borrow(1, 1, 2);
        check(s.categoryTotals(Category.COMPUTER).getBorrowed() == 2, "Category borrowed count");
        invariants(s);
    }
    private static void collectionOwnership() {
        Inventory s = fresh();
        try { s.list().clear(); throw new AssertionError("Mutable equipment collection"); }
        catch (UnsupportedOperationException expected) { checks++; }
        try { s.listBorrowers().clear(); throw new AssertionError("Mutable borrower collection"); }
        catch (UnsupportedOperationException expected) { checks++; }
        try { s.listLoans().clear(); throw new AssertionError("Mutable loan collection"); }
        catch (UnsupportedOperationException expected) { checks++; }
        // A copied list cannot remove an item from Inventory; element mutations are not public.
        check(s.list().size() == 2, "Original inventory membership preserved");
        Inventory custom = new Inventory(new LoanPolicy() {
            @Override
            public int limitFor(BorrowerType type) { return 1; }
        });
        custom.add("Tool", Category.TOOL, 4);
        custom.register("Person", BorrowerType.STAFF);
        custom.borrow(1, 1, 1);
        reject(custom, () -> custom.borrow(1, 1, 1));
    }
}
