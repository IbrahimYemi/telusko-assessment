package assessment.cli;

import assessment.domain.Inventory;
import assessment.domain.InventoryTest;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.nio.charset.StandardCharsets;
import java.util.Scanner;

/** Supply text input and capture output; inspect Inventory after interrupted commands. */
public final class CliTest {
    private static int checks;
    private static void check(boolean condition) {
        if (!condition) throw new AssertionError("CLI check failed");
        checks++;
    }
    private static String run(Inventory inventory, String input) {
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        PrintStream original = System.out;
        try (Scanner scanner = new Scanner(input);
             PrintStream output = new PrintStream(bytes, true, StandardCharsets.UTF_8)) {
            System.setOut(output);
            new LendingDeskCli(scanner, inventory).run();
        } finally {
            System.setOut(original);
        }
        return bytes.toString(StandardCharsets.UTF_8);
    }
    public static void main(String[] args) {
        for (String input : new String[]{"", "7\nPerson\n", "4\n1\n1\n", "5\n1\n", "2\nTool\nTOOL\n"}) {
            Inventory inventory = InventoryTest.fresh();
            inventory.borrow(1, 1, 1);
            String before = InventoryTest.state(inventory);
            check(run(inventory, input).contains("Input ended. Goodbye."));
            check(before.equals(InventoryTest.state(inventory)));
        }
        Inventory inventory = InventoryTest.fresh();
        String output = run(inventory, "\nabc\n2147483648\n42\n2\nCamera\nwrong\n7\nName\nwrong\n7\n  \nSTUDENT\n6\n0\n");
        check(output.contains("Enter a whole number"));
        check(output.contains("Choose an option from 0 to 11."));
        check(output.contains("Use COMPUTER, AUDIO or TOOL."));
        check(output.contains("Use STUDENT or STAFF."));
        check(output.contains("Total: 11 | Available: 11 | Borrowed: 0"));
        check(inventory.listBorrowers().size() == 2 && inventory.list().size() == 2);
        output = run(inventory, "7\nAda\nstudent\n4\n3\n1\n2\n5\n1\n1\n9\n10\n3\n11\n0\n");
        check(output.contains("Registered borrower ID 3."));
        check(output.contains("Created loan ID 1."));
        check(output.contains("Borrower 3 Ada"));
        check(output.contains("Original 2 | Outstanding 1 | OPEN"));
        check(output.contains("TOOL | Total: 0 | Available: 0 | Borrowed: 0"));
        check(inventory.find(1).getAvailable() == 2);
        InventoryTest.invariants(inventory);
        System.out.println("PASS: " + checks + " CLI checks.");
    }
}
