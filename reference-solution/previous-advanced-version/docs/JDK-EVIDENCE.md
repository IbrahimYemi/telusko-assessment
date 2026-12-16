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
Equipment Lending Desk — session data is discarded on exit.
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Goodbye.
```

Exit code: 0

### `javap -classpath out -c assessment.Main`

```text
Compiled from "Main.java"
public final class assessment.Main {
  public assessment.Main(java.util.Scanner, java.io.PrintStream, assessment.LendingService);
    Code:
         0: aload_0
         1: invokespecial #1                  // Method java/lang/Object."<init>":()V
         4: aload_0
         5: aload_1
         6: putfield      #7                  // Field input:Ljava/util/Scanner;
         9: aload_0
        10: aload_2
        11: putfield      #13                 // Field output:Ljava/io/PrintStream;
        14: aload_0
        15: aload_3
        16: putfield      #17                 // Field service:Lassessment/LendingService;
        19: return

  public static void main(java.lang.String[]);
    Code:
         0: new           #21                 // class assessment/LendingService
         3: dup
         4: new           #23                 // class assessment/StandardLoanPolicy
         7: dup
         8: invokespecial #25                 // Method assessment/StandardLoanPolicy."<init>":()V
        11: invokespecial #26                 // Method assessment/LendingService."<init>":(Lassessment/LoanPolicy;)V
        14: astore_1
        15: aload_1
        16: ldc           #29                 // String Laptop
        18: getstatic     #31                 // Field assessment/Category.COMPUTER:Lassessment/Category;
        21: iconst_3
        22: invokevirtual #37                 // Method assessment/LendingService.addEquipment:(Ljava/lang/String;Lassessment/Category;I)Lassessment/Equipment;
        25: pop
        26: aload_1
        27: ldc           #41                 // String Microphone
        29: getstatic     #43                 // Field assessment/Category.AUDIO:Lassessment/Category;
        32: iconst_4
        33: invokevirtual #37                 // Method assessment/LendingService.addEquipment:(Ljava/lang/String;Lassessment/Category;I)Lassessment/Equipment;
        36: pop
        37: aload_1
        38: ldc           #46                 // String Drill
        40: getstatic     #48                 // Field assessment/Category.TOOL:Lassessment/Category;
        43: iconst_2
        44: invokevirtual #37                 // Method assessment/LendingService.addEquipment:(Ljava/lang/String;Lassessment/Category;I)Lassessment/Equipment;
        47: pop
        48: new           #51                 // class java/util/Scanner
        51: dup
        52: getstatic     #53                 // Field java/lang/System.in:Ljava/io/InputStream;
        55: invokespecial #59                 // Method java/util/Scanner."<init>":(Ljava/io/InputStream;)V
        58: astore_2
        59: new           #8                  // class assessment/Main
        62: dup
        63: aload_2
        64: getstatic     #62                 // Field java/lang/System.out:Ljava/io/PrintStream;
        67: aload_1
        68: invokespecial #65                 // Method "<init>":(Ljava/util/Scanner;Ljava/io/PrintStream;Lassessment/LendingService;)V
        71: invokevirtual #68                 // Method run:()V
        74: aload_2
        75: invokevirtual #71                 // Method java/util/Scanner.close:()V
        78: goto          99
        81: astore_3
        82: aload_2
        83: invokevirtual #71                 // Method java/util/Scanner.close:()V
        86: goto          97
        89: astore        4
        91: aload_3
        92: aload         4
        94: invokevirtual #76                 // Method java/lang/Throwable.addSuppressed:(Ljava/lang/Throwable;)V
        97: aload_3
        98: athrow
        99: return
      Exception table:
         from    to  target type
            59    74    81   Class java/lang/Throwable
            82    86    89   Class java/lang/Throwable

  public void run();
    Code:
         0: aload_0
         1: getfield      #13                 // Field output:Ljava/io/PrintStream;
         4: ldc           #80                 // String Equipment Lending Desk — session data is discarded on exit.
         6: invokevirtual #82                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
         9: aload_0
        10: getfield      #13                 // Field output:Ljava/io/PrintStream;
        13: ldc           #88                 // String 1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
        15: invokevirtual #82                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
        18: aload_0
        19: getfield      #13                 // Field output:Ljava/io/PrintStream;
        22: ldc           #90                 // String 7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
        24: invokevirtual #82                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
        27: aload_0
        28: ldc           #92                 // String Choose:
        30: invokevirtual #94                 // Method number:(Ljava/lang/String;)I
        33: tableswitch   { // 0 to 11
                       0: 96
                       1: 106
                       2: 120
                       3: 127
                       4: 147
                       5: 154
                       6: 189
                       7: 203
                       8: 255
                       9: 362
                      10: 376
                      11: 396
                 default: 474
            }
        96: aload_0
        97: getfield      #13                 // Field output:Ljava/io/PrintStream;
       100: ldc           #98                 // String Goodbye.
       102: invokevirtual #82                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
       105: return
       106: aload_0
       107: aload_0
       108: getfield      #17                 // Field service:Lassessment/LendingService;
       111: invokevirtual #100                // Method assessment/LendingService.equipment:()Ljava/util/List;
       114: invokevirtual #104                // Method items:(Ljava/util/List;)V
       117: goto          483
       120: aload_0
       121: invokevirtual #108                // Method add:()V
       124: goto          483
       127: aload_0
       128: aload_0
       129: getfield      #17                 // Field service:Lassessment/LendingService;
       132: aload_0
       133: ldc           #111                // String Name contains:
       135: invokevirtual #113                // Method line:(Ljava/lang/String;)Ljava/lang/String;
       138: invokevirtual #117                // Method assessment/LendingService.search:(Ljava/lang/String;)Ljava/util/List;
       141: invokevirtual #104                // Method items:(Ljava/util/List;)V
       144: goto          483
       147: aload_0
       148: invokevirtual #121                // Method borrow:()V
       151: goto          483
       154: aload_0
       155: ldc           #124                // String Loan ID:
       157: invokevirtual #94                 // Method number:(Ljava/lang/String;)I
       160: istore_1
       161: aload_0
       162: ldc           #126                // String Quantity:
       164: invokevirtual #94                 // Method number:(Ljava/lang/String;)I
       167: istore_2
       168: aload_0
       169: getfield      #17                 // Field service:Lassessment/LendingService;
       172: iload_1
       173: iload_2
       174: invokevirtual #128                // Method assessment/LendingService.returnUnits:(II)V
       177: aload_0
       178: getfield      #13                 // Field output:Ljava/io/PrintStream;
       181: ldc           #132                // String Returned successfully.
       183: invokevirtual #82                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
       186: goto          483
       189: aload_0
       190: aload_0
       191: getfield      #17                 // Field service:Lassessment/LendingService;
       194: invokevirtual #134                // Method assessment/LendingService.summary:()Lassessment/InventorySummary;
       197: invokevirtual #138                // Method summary:(Lassessment/InventorySummary;)V
       200: goto          483
       203: aload_0
       204: ldc           #141                // String Borrower name:
       206: invokevirtual #113                // Method line:(Ljava/lang/String;)Ljava/lang/String;
       209: astore_3
       210: aload_0
       211: ldc           #143                // class assessment/BorrowerType
       213: aload_0
       214: ldc           #145                // String Type (STUDENT/STAFF):
       216: invokevirtual #113                // Method line:(Ljava/lang/String;)Ljava/lang/String;
       219: invokevirtual #147                // Method enumValue:(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;
       222: checkcast     #143                // class assessment/BorrowerType
       225: astore        4
       227: aload_0
       228: getfield      #13                 // Field output:Ljava/io/PrintStream;
       231: aload_0
       232: getfield      #17                 // Field service:Lassessment/LendingService;
       235: aload_3
       236: aload         4
       238: invokevirtual #151                // Method assessment/LendingService.register:(Ljava/lang/String;Lassessment/BorrowerType;)Lassessment/Borrower;
       241: invokevirtual #155                // Method assessment/Borrower.id:()I
       244: invokedynamic #161,  0            // InvokeDynamic #0:makeConcatWithConstants:(I)Ljava/lang/String;
       249: invokevirtual #82                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
       252: goto          483
       255: aload_0
       256: getfield      #17                 // Field service:Lassessment/LendingService;
       259: invokevirtual #165                // Method assessment/LendingService.borrowers:()Ljava/util/List;
       262: invokeinterface #168,  1          // InterfaceMethod java/util/List.isEmpty:()Z
       267: ifeq          279
       270: aload_0
       271: getfield      #13                 // Field output:Ljava/io/PrintStream;
       274: ldc           #174                // String No borrowers.
       276: invokevirtual #82                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
       279: aload_0
       280: getfield      #17                 // Field service:Lassessment/LendingService;
       283: invokevirtual #165                // Method assessment/LendingService.borrowers:()Ljava/util/List;
       286: invokeinterface #176,  1          // InterfaceMethod java/util/List.iterator:()Ljava/util/Iterator;
       291: astore        5
       293: aload         5
       295: invokeinterface #180,  1          // InterfaceMethod java/util/Iterator.hasNext:()Z
       300: ifeq          359
       303: aload         5
       305: invokeinterface #185,  1          // InterfaceMethod java/util/Iterator.next:()Ljava/lang/Object;
       310: checkcast     #156                // class assessment/Borrower
       313: astore        6
       315: aload_0
       316: getfield      #13                 // Field output:Ljava/io/PrintStream;
       319: ldc           #189                // String %d | %s | %s%n
       321: iconst_3
       322: anewarray     #2                  // class java/lang/Object
       325: dup
       326: iconst_0
       327: aload         6
       329: invokevirtual #155                // Method assessment/Borrower.id:()I
       332: invokestatic  #191                // Method java/lang/Integer.valueOf:(I)Ljava/lang/Integer;
       335: aastore
       336: dup
       337: iconst_1
       338: aload         6
       340: invokevirtual #197                // Method assessment/Borrower.name:()Ljava/lang/String;
       343: aastore
       344: dup
       345: iconst_2
       346: aload         6
       348: invokevirtual #201                // Method assessment/Borrower.type:()Lassessment/BorrowerType;
       351: aastore
       352: invokevirtual #205                // Method java/io/PrintStream.printf:(Ljava/lang/String;[Ljava/lang/Object;)Ljava/io/PrintStream;
       355: pop
       356: goto          293
       359: goto          483
       362: aload_0
       363: aload_0
       364: getfield      #17                 // Field service:Lassessment/LendingService;
       367: invokevirtual #209                // Method assessment/LendingService.loans:()Ljava/util/List;
       370: invokevirtual #212                // Method loans:(Ljava/util/List;)V
       373: goto          483
       376: aload_0
       377: aload_0
       378: getfield      #17                 // Field service:Lassessment/LendingService;
       381: aload_0
       382: ldc           #214                // String Borrower ID:
       384: invokevirtual #94                 // Method number:(Ljava/lang/String;)I
       387: invokevirtual #216                // Method assessment/LendingService.openLoans:(I)Ljava/util/List;
       390: invokevirtual #212                // Method loans:(Ljava/util/List;)V
       393: goto          483
       396: aload_0
       397: getfield      #17                 // Field service:Lassessment/LendingService;
       400: invokevirtual #220                // Method assessment/LendingService.categoryReport:()Ljava/util/Map;
       403: astore        5
       405: invokestatic  #224                // Method assessment/Category.values:()[Lassessment/Category;
       408: astore        6
       410: aload         6
       412: arraylength
       413: istore        7
       415: iconst_0
       416: istore        8
       418: iload         8
       420: iload         7
       422: if_icmpge     471
       425: aload         6
       427: iload         8
       429: aaload
       430: astore        9
       432: aload_0
       433: getfield      #13                 // Field output:Ljava/io/PrintStream;
       436: aload         9
       438: invokestatic  #228                // Method java/lang/String.valueOf:(Ljava/lang/Object;)Ljava/lang/String;
       441: invokedynamic #233,  0            // InvokeDynamic #1:makeConcatWithConstants:(Ljava/lang/String;)Ljava/lang/String;
       446: invokevirtual #235                // Method java/io/PrintStream.print:(Ljava/lang/String;)V
       449: aload_0
       450: aload         5
       452: aload         9
       454: invokeinterface #238,  2          // InterfaceMethod java/util/Map.get:(Ljava/lang/Object;)Ljava/lang/Object;
       459: checkcast     #244                // class assessment/InventorySummary
       462: invokevirtual #138                // Method summary:(Lassessment/InventorySummary;)V
       465: iinc          8, 1
       468: goto          418
       471: goto          483
       474: aload_0
       475: getfield      #13                 // Field output:Ljava/io/PrintStream;
       478: ldc           #246                // String Choose an option from 0 to 11.
       480: invokevirtual #82                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
       483: goto          9
       486: astore_1
       487: aload_0
       488: getfield      #13                 // Field output:Ljava/io/PrintStream;
       491: ldc           #250                // String Input ended. Goodbye.
       493: invokevirtual #82                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
       496: return
       497: astore_1
       498: aload_0
       499: getfield      #13                 // Field output:Ljava/io/PrintStream;
       502: aload_1
       503: invokevirtual #254                // Method java/lang/IllegalArgumentException.getMessage:()Ljava/lang/String;
       506: invokedynamic #257,  0            // InvokeDynamic #2:makeConcatWithConstants:(Ljava/lang/String;)Ljava/lang/String;
       511: invokevirtual #82                 // Method java/io/PrintStream.println:(Ljava/lang/String;)V
       514: goto          9
      Exception table:
         from    to  target type
            27   105   486   Class assessment/Main$EndOfInputException
           106   483   486   Class assessment/Main$EndOfInputException
            27   105   497   Class java/lang/IllegalArgumentException
           106   483   497   Class java/lang/IllegalArgumentException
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
assessment/InventorySummary.class
assessment/LendingService.class
assessment/Loan.class
assessment/LoanPolicy.class
assessment/Main$EndOfInputException.class
assessment/Main.class
assessment/StandardLoanPolicy$1.class
assessment/StandardLoanPolicy.class
```

Exit code: 0

### `java -jar lending-desk.jar`

Input: `0 / `

```text
Equipment Lending Desk — session data is discarded on exit.
1 List | 2 Add | 3 Search | 4 Borrow | 5 Return | 6 Summary
7 Register borrower | 8 Borrowers | 9 All loans | 10 Open loans by borrower | 11 Categories | 0 Exit
Choose: Goodbye.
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
PASS: 230 domain checks.
PASS: 22 CLI checks.
```

Exit code: 0
