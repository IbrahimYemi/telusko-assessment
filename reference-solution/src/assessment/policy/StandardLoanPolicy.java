package assessment.policy;

import assessment.domain.BorrowerType;
import assessment.domain.LoanPolicy;

public final class StandardLoanPolicy implements LoanPolicy {
    @Override
    public int limitFor(BorrowerType type) {
        if (type == BorrowerType.STUDENT) {
            return 3;
        }
        return 5; // The other valid borrower type is STAFF.
    }
}
