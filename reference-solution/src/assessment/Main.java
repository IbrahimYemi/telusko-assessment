package assessment;

import assessment.cli.LendingDeskCli;
import assessment.domain.Category;
import assessment.domain.Inventory;
import assessment.policy.StandardLoanPolicy;

import java.util.Scanner;

/** Composition root: chooses the policy, seeds session data, and starts the CLI. */
public final class Main {
    private Main() { }

    public static void main(String[] args) {
        Inventory inventory = new Inventory(new StandardLoanPolicy());
        inventory.add("Laptop", Category.COMPUTER, 3);
        inventory.add("Microphone", Category.AUDIO, 4);
        inventory.add("Drill", Category.TOOL, 2);
        try (Scanner scanner = new Scanner(System.in)) {
            new LendingDeskCli(scanner, inventory).run();
        }
    }
}
