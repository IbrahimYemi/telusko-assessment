package assessment.domain;

public final class Loan {
    private final int id;
    private final int borrowerId;
    private final int equipmentId;
    private final int originalQuantity;
    private int outstandingQuantity;

    public Loan(int id, int borrowerId, int equipmentId, int quantity) {
        if (id <= 0 || borrowerId <= 0 || equipmentId <= 0 || quantity <= 0) {
            throw new IllegalArgumentException("Loan IDs and quantity must be positive.");
        }
        this.id = id;
        this.borrowerId = borrowerId;
        this.equipmentId = equipmentId;
        this.originalQuantity = quantity;
        this.outstandingQuantity = quantity;
    }

    public int getId() { return id; }
    public int getBorrowerId() { return borrowerId; }
    public int getEquipmentId() { return equipmentId; }
    public int getOriginalQuantity() { return originalQuantity; }
    public int getOutstandingQuantity() { return outstandingQuantity; }
    public boolean isOpen() { return outstandingQuantity > 0; }

    // Package access, like Equipment.borrow: the CLI uses Inventory instead.
    void returnUnits(int quantity) {
        if (quantity <= 0 || quantity > outstandingQuantity) {
            throw new IllegalArgumentException("Invalid return quantity for this loan.");
        }
        outstandingQuantity -= quantity;
    }
}
