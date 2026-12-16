package assessment;
/** Immutable snapshot: only the service can replace stored equipment. */
public record Equipment(int id, String name, Category category, int total, int available) {
    public Equipment {
        if (id <= 0 || name == null || name.isBlank() || category == null || total <= 0
                || available < 0 || available > total)
            throw new IllegalArgumentException("Invalid equipment values.");
        name = name.trim();
    }
    public int borrowed() { return total - available; }
}
