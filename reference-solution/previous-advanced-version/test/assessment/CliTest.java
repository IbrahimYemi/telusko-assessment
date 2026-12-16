package assessment;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.nio.charset.StandardCharsets;
import java.util.Scanner;

public final class CliTest {
    private static int checks;
    private static void check(boolean condition) {
        if (!condition) throw new AssertionError("CLI check failed");
        checks++;
    }
    private static String run(LendingService service, String input) {
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        try (Scanner scanner = new Scanner(input); PrintStream output = new PrintStream(bytes, true, StandardCharsets.UTF_8)) {
            new Main(scanner, output, service).run();
        }
        return bytes.toString(StandardCharsets.UTF_8);
    }
    public static void main(String[] args) {
        for (String input : new String[]{"", "7\nPerson\n", "4\n1\n1\n", "5\n1\n", "2\nTool\nTOOL\n"}) {
            LendingService s = LendingServiceTest.fresh(); s.borrow(1, 1, 1);
            String before = LendingServiceTest.state(s);
            check(run(s, input).contains("Input ended. Goodbye."));
            check(before.equals(LendingServiceTest.state(s)));
        }
        LendingService s = LendingServiceTest.fresh();
        String output = run(s, "\nabc\n2147483648\n42\n2\nCamera\nwrong\n7\nName\nwrong\n7\n  \nSTUDENT\n6\n0\n");
        check(output.contains("Enter a whole number"));
        check(output.contains("Choose an option from 0 to 11."));
        check(output.contains("Invalid Category."));
        check(output.contains("Invalid BorrowerType."));
        check(output.contains("Total: 11 | Available: 11 | Borrowed: 0"));
        check(s.borrowers().size() == 2 && s.equipment().size() == 2);
        output = run(s, "7\nAda\nstudent\n4\n3\n1\n2\n5\n1\n1\n9\n10\n3\n11\n0\n");
        check(output.contains("Registered borrower ID 3"));
        check(output.contains("Created loan ID 1"));
        check(output.contains("Borrower 3 Ada"));
        check(output.contains("Original 2 | Outstanding 1 | OPEN"));
        check(output.contains("TOOL | Total: 0 | Available: 0 | Borrowed: 0"));
        check(s.equipment(1).available() == 2);
        LendingServiceTest.invariants(s);
        System.out.println("PASS: " + checks + " CLI checks.");
    }
}
