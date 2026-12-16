package assessment.domain;
public interface LoanPolicy {
    int limitFor(BorrowerType type);
}
