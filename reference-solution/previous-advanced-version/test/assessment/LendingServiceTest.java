package assessment;

public final class LendingServiceTest {
    private static int checks;
    static void check(boolean value, String message) {
        if (!value) throw new AssertionError(message);
        checks++;
    }
    static LendingService fresh() {
        LendingService s = new LendingService(new StandardLoanPolicy());
        s.addEquipment(" Laptop ", Category.COMPUTER, 3);
        s.addEquipment("Microphone", Category.AUDIO, 8);
        s.register(" Student ", BorrowerType.STUDENT);
        s.register("Staff", BorrowerType.STAFF);
        return s;
    }
    static String state(LendingService s) {
        return s.equipment().toString() + s.borrowers() + s.loans() + s.summary() + s.categoryReport();
    }
    static void reject(LendingService s, Runnable action) {
        String before = state(s);
        try { action.run(); throw new AssertionError("Expected rejection"); }
        catch (IllegalArgumentException expected) { check(before.equals(state(s)), "Rejected operation changed state"); }
        invariants(s);
    }
    static void invariants(LendingService s) {
        long sum = 0;
        for (Equipment item : s.equipment()) {
            long outstanding = 0;
            for (Loan loan : s.loans()) {
                if (loan.equipmentId() == item.id()) outstanding += loan.outstandingQuantity();
            }
            check(outstanding == item.borrowed(), "Loan-stock reconciliation");
            check(item.total() == (long)item.available() + item.borrowed(), "Item invariant");
            sum += outstanding;
        }
        check(sum == s.summary().borrowed(), "Ledger aggregate");
        check(s.summary().total() == s.summary().available() + s.summary().borrowed(), "Summary invariant");
    }
    public static void main(String[] args) {
        studentLimit(); staffLimit(); stockBoundary(); returns(); independentLoans(); invalidInputs(); reports(); ownershipAndPolicy();
        System.out.println("PASS: " + checks + " domain checks.");
    }
    private static void studentLimit() {
        LendingService s = fresh();
        s.borrow(1, 1, 2); s.borrow(1, 2, 1);
        check(s.outstanding(1) == 3, "Student cumulative limit");
        reject(s, () -> s.borrow(1, 2, 1));
        s.returnUnits(1, 1);
        check(s.borrow(1, 2, 1).id() == 3, "Failures do not consume loan IDs");
        invariants(s);
    }
    private static void staffLimit() {
        LendingService s = fresh();
        s.borrow(2, 1, 3); s.borrow(2, 2, 2);
        reject(s, () -> s.borrow(2, 2, 1));
        s.returnUnits(1, 2); s.borrow(2, 2, 2);
        check(s.outstanding(2) == 5, "Returned units release capacity");
        invariants(s);
    }
    private static void stockBoundary() {
        LendingService s = fresh();
        s.borrow(1, 1, 3);
        check(s.equipment(1).available() == 0, "Exact stock allowed");
        reject(s, () -> s.borrow(2, 1, 1));
    }
    private static void returns() {
        LendingService s = fresh();
        s.borrow(1, 1, 2); s.returnUnits(1, 1);
        check(s.loan(1).outstandingQuantity() == 1 && s.equipment(1).available() == 2, "Partial return");
        invariants(s);
        s.returnUnits(1, 1);
        check(!s.loan(1).isOpen() && s.loans().size() == 1, "Closed loan retained");
        check(s.openLoans(1).isEmpty(), "Closed loan excluded from open filter");
        reject(s, () -> s.returnUnits(1, 1));
    }
    private static void independentLoans() {
        LendingService s = fresh();
        s.borrow(1, 2, 1); s.borrow(1, 2, 2); s.borrow(2, 2, 2);
        s.returnUnits(2, 1);
        check(s.loan(1).outstandingQuantity() == 1 && s.loan(3).outstandingQuantity() == 2, "Other loans unchanged");
        check(s.openLoans(1).size() == 2 && s.openLoans(2).size() == 1, "Filter ownership");
        check(s.equipment(1).available() == 3, "Other equipment unchanged");
        invariants(s);
    }
    private static void invalidInputs() {
        LendingService s = fresh();
        reject(s, () -> s.register(" ", BorrowerType.STUDENT));
        reject(s, () -> s.register("Name", null));
        check(s.register("Student", BorrowerType.STUDENT).id() == 3, "Duplicate names and stable IDs");
        check(s.openLoans(3).isEmpty(), "Known borrower with no loans");
        reject(s, () -> s.openLoans(99));
        reject(s, () -> s.addEquipment(" ", Category.TOOL, 1));
        reject(s, () -> s.addEquipment("Tool", null, 1));
        reject(s, () -> s.addEquipment("Tool", Category.TOOL, 0));
        reject(s, () -> s.addEquipment("Tool", Category.TOOL, -1));
        check(s.addEquipment("Tool", Category.TOOL, 1).id() == 3, "Equipment ID after rejection");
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
        check(s.borrower(1).name().equals("Student"), "Trimmed name");
    }
    private static void reports() {
        LendingService s = new LendingService(new StandardLoanPolicy());
        check(s.summary().equals(new InventorySummary(0, 0, 0)), "Empty summary");
        for (Category c : Category.values()) check(s.categoryReport().get(c).total() == 0, "Empty category");
        s.addEquipment("One", Category.COMPUTER, Integer.MAX_VALUE);
        s.addEquipment("Two", Category.COMPUTER, Integer.MAX_VALUE);
        check(s.summary().total() == 4294967294L, "Long aggregate");
        check(s.categoryReport().get(Category.COMPUTER).total() == 4294967294L, "Long category aggregate");
        check(s.categoryReport().get(Category.TOOL).total() == 0, "Unused category");
        s.register("Staff", BorrowerType.STAFF); s.borrow(1, 1, 2);
        check(s.categoryReport().get(Category.COMPUTER).borrowed() == 2, "Category borrowed count");
        invariants(s);
    }
    private static void ownershipAndPolicy() {
        LendingService s = fresh();
        try { s.equipment().clear(); throw new AssertionError("Mutable equipment collection"); }
        catch (UnsupportedOperationException expected) { checks++; }
        try { s.borrowers().clear(); throw new AssertionError("Mutable borrower collection"); }
        catch (UnsupportedOperationException expected) { checks++; }
        try { s.loans().clear(); throw new AssertionError("Mutable loan collection"); }
        catch (UnsupportedOperationException expected) { checks++; }
        try { s.categoryReport().clear(); throw new AssertionError("Mutable report"); }
        catch (UnsupportedOperationException expected) { checks++; }
        Equipment snapshot = s.equipment(1); s.borrow(1, 1, 1);
        check(snapshot.available() == 3 && s.equipment(1).available() == 2, "Immutable snapshot semantics");
        LendingService custom = new LendingService(type -> 1);
        custom.addEquipment("Tool", Category.TOOL, 4); custom.register("Person", BorrowerType.STAFF);
        custom.borrow(1, 1, 1); reject(custom, () -> custom.borrow(1, 1, 1));
    }
}
