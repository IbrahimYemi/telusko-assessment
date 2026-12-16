package assessment.domain;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/** The starter Inventory, extended to also keep borrowers and loans. */
public final class Inventory {
    private final List<Equipment> equipment = new ArrayList<>();
    private final List<Borrower> borrowers = new ArrayList<>();
    private final List<Loan> loans = new ArrayList<>();
    private final LoanPolicy policy;
    private int nextEquipmentId = 1;
    private int nextBorrowerId = 1;
    private int nextLoanId = 1;

    public Inventory(LoanPolicy policy) {
        if (policy == null) throw new IllegalArgumentException("A loan policy is required.");
        this.policy = policy;
    }

    public Equipment add(String name, Category category, int quantity) {
        checkNextId(nextEquipmentId);
        Equipment item = new Equipment(nextEquipmentId, name, category, quantity);
        equipment.add(item);
        nextEquipmentId++;
        return item;
    }

    public List<Equipment> list() { return List.copyOf(equipment); }

    public Equipment find(int id) {
        for (Equipment item : equipment) {
            if (item.getId() == id) return item;
        }
        throw new IllegalArgumentException("No equipment with ID " + id + ".");
    }

    public List<Equipment> search(String query) {
        if (query == null || query.isBlank()) {
            throw new IllegalArgumentException("Search text cannot be blank.");
        }
        List<Equipment> matches = new ArrayList<>();
        String normalized = query.trim().toLowerCase(Locale.ROOT);
        for (Equipment item : equipment) {
            if (item.getName().toLowerCase(Locale.ROOT).contains(normalized)) matches.add(item);
        }
        return List.copyOf(matches);
    }

    public Borrower register(String name, BorrowerType type) {
        checkNextId(nextBorrowerId);
        Borrower borrower = new Borrower(nextBorrowerId, name, type);
        borrowers.add(borrower);
        nextBorrowerId++;
        return borrower;
    }

    public List<Borrower> listBorrowers() { return List.copyOf(borrowers); }

    public Borrower findBorrower(int id) {
        for (Borrower borrower : borrowers) {
            if (borrower.getId() == id) return borrower;
        }
        throw new IllegalArgumentException("No borrower with ID " + id + ".");
    }

    public List<Loan> listLoans() { return List.copyOf(loans); }

    public Loan findLoan(int id) {
        for (Loan loan : loans) {
            if (loan.getId() == id) return loan;
        }
        throw new IllegalArgumentException("No loan with ID " + id + ".");
    }

    public long outstanding(int borrowerId) {
        findBorrower(borrowerId);
        long total = 0;
        for (Loan loan : loans) {
            if (loan.getBorrowerId() == borrowerId) total += loan.getOutstandingQuantity();
        }
        return total;
    }

    public List<Loan> openLoans(int borrowerId) {
        findBorrower(borrowerId); // An unknown borrower is different from an empty result.
        List<Loan> matches = new ArrayList<>();
        for (Loan loan : loans) {
            if (loan.getBorrowerId() == borrowerId && loan.isOpen()) matches.add(loan);
        }
        return List.copyOf(matches);
    }

    public Loan borrow(int borrowerId, int equipmentId, int quantity) {
        // 1. Find the objects. 2. Check every rule. 3. Change state.
        Borrower borrower = findBorrower(borrowerId);
        Equipment item = find(equipmentId);
        if (quantity <= 0) throw new IllegalArgumentException("Quantity must be positive.");
        if (quantity > item.getAvailable()) throw new IllegalArgumentException("Insufficient available stock.");
        long currentUnits = outstanding(borrowerId);
        int limit = policy.limitFor(borrower.getType());
        if (currentUnits + quantity > limit) {
            throw new IllegalArgumentException("Borrower unit limit exceeded.");
        }
        checkNextId(nextLoanId);
        Loan loan = new Loan(nextLoanId, borrowerId, equipmentId, quantity);
        item.borrow(quantity);
        loans.add(loan);
        nextLoanId++;
        return loan;
    }

    public void returnUnits(int loanId, int quantity) {
        Loan loan = findLoan(loanId);
        Equipment item = find(loan.getEquipmentId());
        if (quantity <= 0 || quantity > loan.getOutstandingQuantity()) {
            throw new IllegalArgumentException("Return quantity must be positive and no greater than this loan's outstanding units.");
        }
        // With valid state, this quantity is also <= the item's borrowed quantity.
        item.returnUnits(quantity);
        loan.returnUnits(quantity);
    }

    public InventorySummary totals() {
        long total = 0;
        long available = 0;
        long borrowed = 0;
        for (Equipment item : equipment) {
            total += item.getTotal();
            available += item.getAvailable();
            borrowed += item.getBorrowed();
        }
        return new InventorySummary(total, available, borrowed);
    }

    public InventorySummary categoryTotals(Category category) {
        if (category == null) throw new IllegalArgumentException("Category is required.");
        long total = 0;
        long available = 0;
        long borrowed = 0;
        for (Equipment item : equipment) {
            if (item.getCategory() == category) {
                total += item.getTotal();
                available += item.getAvailable();
                borrowed += item.getBorrowed();
            }
        }
        return new InventorySummary(total, available, borrowed);
    }

    private void checkNextId(int id) {
        // Stop if the counter has passed the largest positive int; never reuse an ID.
        if (id <= 0) throw new IllegalArgumentException("Session ID capacity exhausted.");
    }
}
