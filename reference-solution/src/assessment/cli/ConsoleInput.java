package assessment.cli;

import java.util.Scanner;

/** Reads and parses terminal input; knows nothing about equipment, borrowers or loans. */
final class ConsoleInput {
    private final Scanner input;

    ConsoleInput(Scanner input) {
        this.input = input;
    }

    String readLine(String prompt) {
        System.out.print(prompt);
        if (!input.hasNextLine()) throw new EndOfInputException();
        return input.nextLine();
    }

    int readInt(String prompt) {
        try {
            return Integer.parseInt(readLine(prompt).trim());
        } catch (NumberFormatException exception) {
            throw new IllegalArgumentException("Enter a whole number within Java's int range.");
        }
    }
}
