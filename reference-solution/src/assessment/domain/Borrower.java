package assessment.domain;

public final class Borrower {
    private final int id;
    private final String name;
    private final BorrowerType type;

    public Borrower(int id, String name, BorrowerType type) {
        if (id <= 0 || name == null || name.isBlank() || type == null) {
            throw new IllegalArgumentException("Positive ID, name and borrower type required.");
        }
        this.id = id;
        this.name = name.trim();
        this.type = type;
    }

    public int getId() { return id; }
    public String getName() { return name; }
    public BorrowerType getType() { return type; }
}
