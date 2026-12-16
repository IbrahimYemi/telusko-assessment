package assessment;

import java.util.ArrayList;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;

/** Single-threaded, in-memory ledger. Validate and construct replacements before committing. */
public final class LendingService {
    private final Map<Integer, Equipment> equipment = new LinkedHashMap<>();
    private final Map<Integer, Borrower> borrowers = new LinkedHashMap<>();
    private final Map<Integer, Loan> loans = new LinkedHashMap<>();
    private final LoanPolicy policy;
    private long nextEquipment = 1, nextBorrower = 1, nextLoan = 1;

    public LendingService(LoanPolicy policy) { this.policy = Objects.requireNonNull(policy); }

    private int checkedId(long next) {
        if (next > Integer.MAX_VALUE) throw new IllegalArgumentException("Session ID capacity exhausted.");
        return (int) next;
    }
    public Equipment addEquipment(String name, Category category, int quantity) {
        Equipment item = new Equipment(checkedId(nextEquipment), name, category, quantity, quantity);
        equipment.put(item.id(), item);
        nextEquipment++;
        return item;
    }
    public Borrower register(String name, BorrowerType type) {
        Borrower borrower = new Borrower(checkedId(nextBorrower), name, type);
        borrowers.put(borrower.id(), borrower);
        nextBorrower++;
        return borrower;
    }
    public Equipment equipment(int id) {
        Equipment item = equipment.get(id);
        if (item == null) throw new IllegalArgumentException("Unknown equipment ID: " + id);
        return item;
    }
    public Borrower borrower(int id) {
        Borrower borrower = borrowers.get(id);
        if (borrower == null) throw new IllegalArgumentException("Unknown borrower ID: " + id);
        return borrower;
    }
    public Loan loan(int id) {
        Loan loan = loans.get(id);
        if (loan == null) throw new IllegalArgumentException("Unknown loan ID: " + id);
        return loan;
    }
    public List<Equipment> equipment() { return List.copyOf(equipment.values()); }
    public List<Borrower> borrowers() { return List.copyOf(borrowers.values()); }
    public List<Loan> loans() { return List.copyOf(loans.values()); }
    public List<Equipment> search(String query) {
        if (query == null || query.isBlank()) throw new IllegalArgumentException("Search cannot be blank.");
        String normalized = query.trim().toLowerCase(Locale.ROOT);
        List<Equipment> found = new ArrayList<>();
        for (Equipment item : equipment.values()) {
            if (item.name().toLowerCase(Locale.ROOT).contains(normalized)) found.add(item);
        }
        return List.copyOf(found);
    }
    public long outstanding(int borrowerId) {
        borrower(borrowerId);
        long total = 0;
        for (Loan loan : loans.values()) {
            if (loan.borrowerId() == borrowerId) total += loan.outstandingQuantity();
        }
        return total;
    }
    public List<Loan> openLoans(int borrowerId) {
        borrower(borrowerId);
        List<Loan> found = new ArrayList<>();
        for (Loan loan : loans.values()) {
            if (loan.borrowerId() == borrowerId && loan.isOpen()) found.add(loan);
        }
        return List.copyOf(found);
    }
    public Loan borrow(int borrowerId, int equipmentId, int quantity) {
        Borrower borrower = borrower(borrowerId);
        Equipment item = equipment(equipmentId);
        if (quantity <= 0) throw new IllegalArgumentException("Quantity must be positive.");
        if (quantity > item.available()) throw new IllegalArgumentException("Insufficient available stock.");
        if (outstanding(borrowerId) + quantity > policy.limitFor(borrower.type()))
            throw new IllegalArgumentException("Borrower unit limit exceeded.");
        Loan loan = new Loan(checkedId(nextLoan), borrowerId, equipmentId, quantity, quantity);
        Equipment updated = new Equipment(item.id(), item.name(), item.category(), item.total(), item.available() - quantity);
        equipment.put(item.id(), updated);
        loans.put(loan.id(), loan);
        nextLoan++;
        return loan;
    }
    public void returnUnits(int loanId, int quantity) {
        Loan loan = loan(loanId);
        if (quantity <= 0 || quantity > loan.outstandingQuantity())
            throw new IllegalArgumentException("Return quantity must be positive and no greater than this loan's outstanding units.");
        Equipment item = equipment(loan.equipmentId());
        Equipment updated = new Equipment(item.id(), item.name(), item.category(), item.total(), item.available() + quantity);
        Loan updatedLoan = new Loan(loan.id(), loan.borrowerId(), loan.equipmentId(), loan.originalQuantity(), loan.outstandingQuantity() - quantity);
        equipment.put(item.id(), updated);
        loans.put(loan.id(), updatedLoan);
    }
    public InventorySummary summary() { return summarize(equipment()); }
    private InventorySummary summarize(List<Equipment> items) {
        long total = 0, available = 0, borrowed = 0;
        for (Equipment item : items) {
            total += item.total(); available += item.available(); borrowed += item.borrowed();
        }
        return new InventorySummary(total, available, borrowed);
    }
    public Map<Category, InventorySummary> categoryReport() {
        Map<Category, InventorySummary> report = new EnumMap<>(Category.class);
        for (Category category : Category.values()) {
            List<Equipment> items = new ArrayList<>();
            for (Equipment item : equipment.values()) {
                if (item.category() == category) items.add(item);
            }
            report.put(category, summarize(items));
        }
        return Map.copyOf(report);
    }
}
