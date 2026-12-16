package assessment;
/** Closed loans remain in the ledger. IDs reference immutable identities. */
public record Loan(int id, int borrowerId, int equipmentId, int originalQuantity, int outstandingQuantity) {
    public Loan {
        if (id <= 0 || borrowerId <= 0 || equipmentId <= 0 || originalQuantity <= 0
                || outstandingQuantity < 0 || outstandingQuantity > originalQuantity)
            throw new IllegalArgumentException("Invalid loan values.");
    }
    public boolean isOpen() { return outstandingQuantity > 0; }
}
