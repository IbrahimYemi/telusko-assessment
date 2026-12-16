package assessment;
public final class StandardLoanPolicy implements LoanPolicy {
    @Override
    public int limitFor(BorrowerType type) {
        return switch (type) {
            case STUDENT -> 3;
            case STAFF -> 5;
        };
    }
}
