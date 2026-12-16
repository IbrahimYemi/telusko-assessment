# Actual command output

Captured on 2026-12-08 in the reference solution directory. Before compilation, the generated `out` directory was removed to ensure a clean application build. The JAR was created before compiling tests. Tool paths and versions describe this machine, not a required student configuration.

### `java -version`

```text
openjdk version "25.0.5" 2026-10-20 LTS
OpenJDK Runtime Environment Temurin-25.0.5+8 (build 25.0.5+8-LTS)
OpenJDK 64-Bit Server VM Temurin-25.0.5+8 (build 25.0.5+8-LTS, mixed mode, sharing)
```

Exit code: 0

### `javac -version`

```text
javac 25.0.5
```

Exit code: 0

### `jar --version`

```text
jar 25.0.5
```

Exit code: 0

### `sh -c command -v java; command -v javac; command -v jar; command -v javap; printenv JAVA_HOME`

```text
/Library/Java/JavaVirtualMachines/temurin-25.jdk/Contents/Home/bin/java
/Library/Java/JavaVirtualMachines/temurin-25.jdk/Contents/Home/bin/javac
/Library/Java/JavaVirtualMachines/temurin-25.jdk/Contents/Home/bin/jar
/Library/Java/JavaVirtualMachines/temurin-25.jdk/Contents/Home/bin/javap
/Library/Java/JavaVirtualMachines/temurin-25.jdk/Contents/Home
```

Exit code: 0

### `sh scripts/build.sh`

```text
```

Exit code: 0

### `java -cp out assessment.Main`

Input: `0 / `

```text
Equipment Lending Desk — in-memory Java CLI

1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary | 7 Register | 8 Borrowers | 9 Loans | 10 Open loans | 11 Categories | 0 Exit
Choose: Goodbye. Session data is discarded.
```

Exit code: 0

### `javap -classpath out -c assessment.Main`

```text
Compiled from "Main.java"
public final class assessment.Main {
  assessment.Main(java.util.Scanner, assessment.Inventory);
    Code:
         0: aload_0
         1: invokespecial #1                  // Method java/lang/Object."<init>":()V
         4: aload_0
         5: aload_1
         6: putfield      #7                  // Field input:Ljava/util/Scanner;
         9: aload_0
        10: aload_2
        11: putfield      #13                 // Field inventory:Lassessment/Inventory;
        14: return

  public static void main(java.lang.String[]);
    Code:
         0: new           #17                 // class assessment/Inventory
         3: dup
         4: new           #19                 // class assessment/StandardLoanPolicy
         7: dup
         8: invokespecial #21                 // Method assessment/StandardLoanPolicy."<init>":()V
        11: invokespecial #22                 // Method assessment/Inventory."<init>":(Lassessment/LoanPolicy;)V
        14: astore_1
        15: aload_1
        16: ldc           #25                 // String Laptop
        18: getstatic     #27                 // Field assessment/Category.COMPUTER:Lassessment/Category;
        21: iconst_3
        22: invokevirtual #33                 // Method assessment/Inventory.add:(Ljava/lang/String;Lassessment/Category;I)Lassessment/Equipment;
        25: pop
        26: aload_1
        27: ldc           #37                 // String Microphone
        29: getstatic     #39                 // Field assessment/Category.AUDIO:Lassessment/Category;
        32: iconst_4
        33: invokevirtual #33                 // Method assessment/Inventory.add:(Ljava/lang/String;Lassessment/Category;I)Lassessment/Equipment;
        36: pop
        37: aload_1
        38: ldc           #42                 // String Drill
        40: getstatic     #44                 // Field assessment/Category.TOOL:Lassessment/Category;
        43: iconst_2
        44: invokevirtual #33                 // Method assessment/Inventory.add:(Ljava/lang/String;Lassessment/Category;I)Lassessment/Equipment;
        47: pop
        48: new           #47                 // class java/util/Scanner
        51: dup
        52: getstatic     #49                 // Field java/lang/System.in:Ljava/io/InputStream;
        55: invokespecial #55                 // Method java/util/Scanner."<init>":(Ljava/io/InputStream;)V
        58: astore_2
        59: new           #8                  // class assessment/Main
        62: dup
        63: aload_2
        64: aload_1
        65: invokespecial #58                 // Method "<init>":(Ljava/util/Scanner;Lassessment/Inventory;)V
        68: invokevirtual #61                 // Method run:()V
        71: aload_2
        72: invokevirtual #64                 // Method java/util/Scanner.close:()V
        75: goto          96
        78: astore_3
        79: aload_2
        80: invokevirtual #64                 // Method java/util/Scanner.close:()V
        83: goto          94
        86: astore        4
        88: aload_3
        89: aload         4
        91: invokevirtual #69                 // Method java/lang/Throwable.addSuppressed:(Ljava/lang/Throwable;)V
        94: aload_3
        95: athrow
        96: return
      Exception table:
         from    to  target type
            59    71    78   Class java/lang/Throwable
            79    83    86   Class java/lang/Throwable

  void run();
    Code:
         0: getstatic     #73                 // Field java/lang/System.out:Ljava/io/PrintStream;
         3: ldc           #77                 // String Equipment Lending Desk — in-memory Java CLI
         5: invokevirtual #79                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
         8: getstatic     #73                 // Field java/lang/System.out:Ljava/io/PrintStream;
        11: ldc           #85                 // String \n1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary | 7 Register | 8 Borrowers | 9 Loans | 10 Open loans | 11 Categories | 0 Exit
        13: invokevirtual #79                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
        16: aload_0
        17: ldc           #87                 // String Choose:
        19: invokevirtual #89                 // Method readInt:(Ljava/lang/String;)I
        22: istore_1
        23: iload_1
        24: tableswitch   { // 0 to 11
                       0: 88
                       1: 97
                       2: 111
                       3: 118
                       4: 138
                       5: 192
                       6: 222
                       7: 236
                       8: 243
                       9: 250
                      10: 264
                      11: 284
                 default: 349
            }
        88: getstatic     #73                 // Field java/lang/System.out:Ljava/io/PrintStream;
        91: ldc           #93                 // String Goodbye. Session data is discarded.
        93: invokevirtual #79                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
        96: return
        97: aload_0
        98: aload_0
        99: getfield      #13                 // Field inventory:Lassessment/Inventory;
       102: invokevirtual #95                 // Method assessment/Inventory.list:()Ljava/util/List;
       105: invokevirtual #99                 // Method printItems:(Ljava/util/List;)V
       108: goto          357
       111: aload_0
       112: invokevirtual #103                // Method add:()V
       115: goto          357
       118: aload_0
       119: aload_0
       120: getfield      #13                 // Field inventory:Lassessment/Inventory;
       123: aload_0
       124: ldc           #105                // String Name contains:
       126: invokevirtual #107                // Method readLine:(Ljava/lang/String;)Ljava/lang/String;
       129: invokevirtual #111                // Method assessment/Inventory.search:(Ljava/lang/String;)Ljava/util/List;
       132: invokevirtual #99                 // Method printItems:(Ljava/util/List;)V
       135: goto          357
       138: aload_0
       139: ldc           #115                // String Borrower ID:
       141: invokevirtual #89                 // Method readInt:(Ljava/lang/String;)I
       144: istore_2
       145: aload_0
       146: ldc           #117                // String Equipment ID:
       148: invokevirtual #89                 // Method readInt:(Ljava/lang/String;)I
       151: istore_3
       152: aload_0
       153: ldc           #119                // String Quantity:
       155: invokevirtual #89                 // Method readInt:(Ljava/lang/String;)I
       158: istore        4
       160: aload_0
       161: getfield      #13                 // Field inventory:Lassessment/Inventory;
       164: iload_2
       165: iload_3
       166: iload         4
       168: invokevirtual #121                // Method assessment/Inventory.borrow:(III)Lassessment/Loan;
       171: astore        5
       173: getstatic     #73                 // Field java/lang/System.out:Ljava/io/PrintStream;
       176: aload         5
       178: invokevirtual #125                // Method assessment/Loan.getId:()I
       181: invokedynamic #131,  0            // InvokeDynamic #0:makeConcatWithConstants:(I)Ljava/lang/String;
       186: invokevirtual #79                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
       189: goto          357
       192: aload_0
       193: getfield      #13                 // Field inventory:Lassessment/Inventory;
       196: aload_0
       197: ldc           #135                // String Loan ID:
       199: invokevirtual #89                 // Method readInt:(Ljava/lang/String;)I
       202: aload_0
       203: ldc           #119                // String Quantity:
       205: invokevirtual #89                 // Method readInt:(Ljava/lang/String;)I
       208: invokevirtual #137                // Method assessment/Inventory.returnUnits:(II)V
       211: getstatic     #73                 // Field java/lang/System.out:Ljava/io/PrintStream;
       214: ldc           #141                // String Returned successfully.
       216: invokevirtual #79                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
       219: goto          357
       222: aload_0
       223: aload_0
       224: getfield      #13                 // Field inventory:Lassessment/Inventory;
       227: invokevirtual #143                // Method assessment/Inventory.totals:()Lassessment/InventorySummary;
       230: invokevirtual #147                // Method printSummary:(Lassessment/InventorySummary;)V
       233: goto          357
       236: aload_0
       237: invokevirtual #151                // Method register:()V
       240: goto          357
       243: aload_0
       244: invokevirtual #154                // Method printBorrowers:()V
       247: goto          357
       250: aload_0
       251: aload_0
       252: getfield      #13                 // Field inventory:Lassessment/Inventory;
       255: invokevirtual #157                // Method assessment/Inventory.listLoans:()Ljava/util/List;
       258: invokevirtual #160                // Method printLoans:(Ljava/util/List;)V
       261: goto          357
       264: aload_0
       265: aload_0
       266: getfield      #13                 // Field inventory:Lassessment/Inventory;
       269: aload_0
       270: ldc           #115                // String Borrower ID:
       272: invokevirtual #89                 // Method readInt:(Ljava/lang/String;)I
       275: invokevirtual #163                // Method assessment/Inventory.openLoans:(I)Ljava/util/List;
       278: invokevirtual #160                // Method printLoans:(Ljava/util/List;)V
       281: goto          357
       284: invokestatic  #167                // Method assessment/Category.values:()[Lassessment/Category;
       287: astore        6
       289: aload         6
       291: arraylength
       292: istore        7
       294: iconst_0
       295: istore        8
       297: iload         8
       299: iload         7
       301: if_icmpge     346
       304: aload         6
       306: iload         8
       308: aaload
       309: astore        9
       311: getstatic     #73                 // Field java/lang/System.out:Ljava/io/PrintStream;
       314: aload         9
       316: invokestatic  #171                // Method java/lang/String.valueOf:(Ljava/lang/Object;)Ljava/lang/String;
       319: invokedynamic #177,  0            // InvokeDynamic #1:makeConcatWithConstants:(Ljava/lang/String;)Ljava/lang/String;
       324: invokevirtual #179                // Method java/io/PrintStream.print:(Ljava/lang/String;)V
       327: aload_0
       328: aload_0
       329: getfield      #13                 // Field inventory:Lassessment/Inventory;
       332: aload         9
       334: invokevirtual #182                // Method assessment/Inventory.categoryTotals:(Lassessment/Category;)Lassessment/InventorySummary;
       337: invokevirtual #147                // Method printSummary:(Lassessment/InventorySummary;)V
       340: iinc          8, 1
       343: goto          297
       346: goto          357
       349: getstatic     #73                 // Field java/lang/System.out:Ljava/io/PrintStream;
       352: ldc           #186                // String Choose an option from 0 to 11.
       354: invokevirtual #79                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
       357: goto          8
       360: astore_1
       361: getstatic     #73                 // Field java/lang/System.out:Ljava/io/PrintStream;
       364: ldc           #190                // String \nInput ended. Goodbye.
       366: invokevirtual #79                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
       369: return
       370: astore_1
       371: getstatic     #73                 // Field java/lang/System.out:Ljava/io/PrintStream;
       374: aload_1
       375: invokevirtual #194                // Method java/lang/IllegalArgumentException.getMessage:()Ljava/lang/String;
       378: invokedynamic #198,  0            // InvokeDynamic #2:makeConcatWithConstants:(Ljava/lang/String;)Ljava/lang/String;
       383: invokevirtual #79                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
       386: goto          8
      Exception table:
         from    to  target type
            16    96   360   Class assessment/Main$EndOfInputException
            97   357   360   Class assessment/Main$EndOfInputException
            16    96   370   Class java/lang/IllegalArgumentException
            97   357   370   Class java/lang/IllegalArgumentException
}
```

Exit code: 0

### `jar --create --file lending-desk.jar --main-class assessment.Main -C out assessment`

```text
```

Exit code: 0

### `jar --list --file lending-desk.jar`

```text
META-INF/
META-INF/MANIFEST.MF
assessment/
assessment/Borrower.class
assessment/BorrowerType.class
assessment/Category.class
assessment/Equipment.class
assessment/Inventory.class
assessment/InventorySummary.class
assessment/Loan.class
assessment/LoanPolicy.class
assessment/Main$EndOfInputException.class
assessment/Main.class
assessment/StandardLoanPolicy.class
```

Exit code: 0

### `java -jar lending-desk.jar`

Input: `0 / `

```text
Equipment Lending Desk — in-memory Java CLI

1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary | 7 Register | 8 Borrowers | 9 Loans | 10 Open loans | 11 Categories | 0 Exit
Choose: Goodbye. Session data is discarded.
```

Exit code: 0

### `java -cp out assessment.WrongMain`

```text
Error: Could not find or load main class assessment.WrongMain
Caused by: java.lang.ClassNotFoundException: assessment.WrongMain
```

Exit code: 1

### `sh scripts/test.sh`

```text
PASS: 229 domain checks.
PASS: 22 CLI checks.
```

Exit code: 0
