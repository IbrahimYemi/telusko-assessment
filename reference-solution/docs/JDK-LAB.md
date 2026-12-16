# JDK and infrastructure lab — reference explanation

Actual outputs, including versions, executable paths, compilation, disassembly, JAR execution and the deliberate error, are in [JDK-EVIDENCE.md](JDK-EVIDENCE.md). They were captured on this machine, not invented sample output.

## Tools and environment

The JDK contains development tools such as javac, jar and javap, plus the runtime needed to execute Java programs. The JVM executes bytecode; runtime libraries supply classes such as String, Scanner and List. Historically, a JRE distribution bundled a JVM and runtime libraries without development tools. Modern JDK installations need not have a separate `jre` directory.

PATH determines which executable the shell finds. JAVA_HOME identifies a JDK installation for tools that consult it; setting it alone does not necessarily change PATH. When java and javac disagree, inspect their paths and versions, select one installed JDK, set JAVA_HOME to its root and place its bin directory first on PATH. OS launcher paths may be shims rather than the actual installation directory. JAVA_HOME may legitimately be unset if the tools are otherwise discoverable.

## Compilation and execution

`.java source → javac → .class bytecode → java launcher / JVM → execution`

`javac --release 17 -d out src/assessment/*.java` checks source and public platform API compatibility for Java 17 and emits compatible class files. A newer target can cause UnsupportedClassVersionError on an older JVM. Using --release 17 does not itself run the program on a Java 17 installation.

`java -cp out assessment.Main` uses out as the classpath root. The assessment package corresponds to the assessment directory beneath it. `main` is the entry method; `public` makes it accessible, `static` allows invocation without first constructing Main, `void` returns no value, and String[] args contains command-line arguments (unused here).

A JVM may interpret bytecode and JIT-compile frequently executed code to native instructions. Bytecode is portable JVM instruction data, not instructions specifically for this machine's CPU. The captured javap output includes `new`, which allocates an instance, and `invokespecial`, used here to invoke constructors. Runtime implementation details may optimize allocations without changing observable Java behavior.

## JAR and errors

The evidence starts from a clean output directory, compiles application sources, then packages them with a Main-Class manifest using jar. `java -jar lending-desk.jar` launches that entry point. Tests were compiled only after packaging, and the captured jar listing confirms application-only contents.

Running `java -cp out assessment.WrongMain` produces a main-class lookup error because that class does not exist. Fix the name to `assessment.Main` with the same classpath.

A compile-time error, such as assigning a String to an int, prevents successful compilation. A runtime exception, such as an invalid parsed integer, occurs during execution and can be handled. A logic bug can run without an exception while producing wrong behavior, such as counting loans instead of outstanding units when enforcing a limit.

## Memory and language behavior

Method invocations have stack frames containing execution state and local variables. Objects are conceptually allocated on the heap, with references used to reach them. The garbage collector can reclaim unreachable objects; collection timing is not guaranteed. Removing a local reference is neither immediate cleanup nor a substitute for closing resources. Scanner is closed with try-with-resources when the command-line application owns it.

An int holds a primitive numeric value. A Borrower variable holds a reference value to an object. `==` compares primitive values, or object reference identity; `equals` expresses logical equality for types that implement it. Strings should be compared with equals when content matters. Enum constants can be compared with ==. These ordinary domain classes do not override equals, so their default equality is identity; the application uses numeric IDs when finding the intended object.

Java always passes by value. Passing an int copies its value. Passing an Inventory copies the reference value: Main invokes methods on the same inventory object, but reassigning its own parameter would not reassign the caller's variable. Equipment and Loan are ordinary objects. Copying their references does not copy the objects: Inventory updates the same objects, so an existing reference observes those changes. Public getters expose values; stock/loan mutation methods have package access.
