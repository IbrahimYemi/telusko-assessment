package assessment;
/** Immutable borrower identity. */
public record Borrower(int id, String name, BorrowerType type) {
    public Borrower {
        if (id <= 0 || name == null || name.isBlank() || type == null)
            throw new IllegalArgumentException("Positive ID, name and borrower type required.");
        name = name.trim();
    }
}
