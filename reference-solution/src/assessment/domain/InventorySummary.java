package assessment.domain;

/** Named replacement for the starter's three array positions. */
public final class InventorySummary {
    private final long total;
    private final long available;
    private final long borrowed;

    public InventorySummary(long total, long available, long borrowed) {
        this.total = total;
        this.available = available;
        this.borrowed = borrowed;
    }

    public long getTotal() { return total; }
    public long getAvailable() { return available; }
    public long getBorrowed() { return borrowed; }
}
