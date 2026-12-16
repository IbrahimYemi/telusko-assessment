package assessment.cli;

/** Signals that standard input closed mid-command, so the menu can stop without applying it. */
final class EndOfInputException extends RuntimeException { }
