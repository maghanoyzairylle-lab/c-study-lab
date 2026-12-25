// Original CodeZario lessons. Topic coverage informed by W3Schools C tutorial, Dennis Ritchie's C history and ISO WG14 C standard. Plain-language teaching and examples are independently authored.
studyLessons.splice(0, studyLessons.length, ...[
  {
    "title": "Algorithms and tracing",
    "overview": "Before writing a long program, break a task into small steps. You already know how to read numbers and calculate results. In this lesson, plan an idea in ordinary words and follow the values one instruction at a time.",
    "goals": [
      "Identify input, process and output",
      "Trace every variable change",
      "Test normal, boundary and invalid cases"
    ],
    "topics": [
      {
        "title": "Plan a problem",
        "body": "An **algorithm** is a plan for solving a problem. Imagine finding a rectangle's area: read its length and width, multiply them, and show the answer. Write the plan in everyday words before writing C."
      },
      {
        "title": "Pseudocode and flowcharts",
        "body": "**Pseudocode** means writing the plan in simple words that look a little like code. Example: READ length and width; calculate area; display area. A flowchart is a picture that joins steps using arrows. Neither has to follow C's exact rules."
      },
      {
        "title": "Trace a running sum",
        "body": "**Tracing** means recording how values change after each statement. `total += a` means `total = total + a`. For 2, 4 and 6, write `0 → 2 → 6 → 12`. Each printed value is the current total. Then trace `2 -4 6` and predict the same three checkpoints before running it.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b, c, total = 0;\n    printf(\"Enter three integers:\\n\");\n    if (scanf(\"%d %d %d\", &a, &b, &c) != 3)\n        return 1;\n    total += a;\n    printf(\"After first: %d\\n\", total);\n    total += b;\n    printf(\"After second: %d\\n\", total);\n    total += c;\n    printf(\"After third: %d\\n\", total);\n    return 0;\n}",
        "input": "2 4 6\n",
        "output": "Enter three integers:\nAfter first: 2\nAfter second: 6\nAfter third: 12\n",
        "transcript": "Enter three integers:\n2 4 6\nAfter first: 2\nAfter second: 6\nAfter third: 12\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Declare three inputs and start the total at 0.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read a and b and c and check that scanf assigned all requested values.",
          "Exit main with an error status on this path.",
          "Add 2. The total moves from 0 to 2.",
          "Print the first checkpoint, 2.",
          "Add 4. The total becomes 6.",
          "Print the second checkpoint, 6.",
          "Add 6. The total becomes 12.",
          "Print the last checkpoint, 12.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Edge cases",
        "body": "An **input contract** describes the kinds and ranges of values a program expects. An **edge case** is a valid value near a boundary. For a count from 1 through 10, test 1 and 10 as well as a typical 5. An invalid count such as 0 belongs in a separate check of how the program rejects input."
      }
    ],
    "mistakes": [
      "Coding before understanding the task.",
      "Only testing the sample.",
      "Skipping an instruction when tracing."
    ],
    "challenge": "Plan the total of three item prices in whole pesos. Trace 10, 0, and 15 through the plan, then predict the result when all three prices are zero.",
    "practice": [
      "lp-0-1",
      "lp-0-2"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: Introduction to algorithms and data structures",
        "url": "https://www.w3schools.com/dsa/dsa_intro.php"
      }
    ]
  },
  {
    "title": "C syntax and program structure",
    "overview": "You’ve run a short program. Now give a number a name, update its value and print it.",
    "goals": [
      "Recognize instructions and blocks",
      "Give a whole number a name and print it",
      "Update a value and add a comment"
    ],
    "topics": [
      {
        "title": "Headers and main",
        "body": "C starts this program with the instructions inside `main`. A named group of instructions like `main` is a **function**. The line with `#include <stdio.h>` lets the compiler recognize `printf`. A file such as `stdio.h`, which describes tools you can use, is a **header**.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Ready!\\n\");\n    return 0;\n}",
        "output": "Ready!",
        "lineNotes": [
          "Make `printf` available to the program.",
          "Add a blank line to make the sections easy to see.",
          "Begin `main`. The `{` opens its group of instructions.",
          "Print Ready! and start a new line. The semicolon ends the instruction.",
          "Report that the program finished normally.",
          "Close `main` with `}`."
        ]
      },
      {
        "title": "Statements and blocks",
        "body": "A **statement** is an instruction, such as `printf(\"Start\\n\");`. A **block** groups instructions between `{` and `}`. Lines are often moved in from the left to show which block they’re in. The braces tell C where the block begins and ends.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Start\\n\");\n    {\n        printf(\"Inside the block\\n\");\n    }\n    printf(\"Finish\\n\");\n    return 0;\n}",
        "output": "Start\nInside the block\nFinish",
        "lineNotes": [
          "Make printf available.",
          "Leave space for readability.",
          "Start main.",
          "Print Start and add a line break.",
          "Begin a smaller block of instructions.",
          "Print a message from inside the smaller block.",
          "Finish the smaller block.",
          "Print Finish after the small block has ended.",
          "Finish successfully.",
          "Close main."
        ]
      },
      {
        "title": "Variables and identifiers",
        "body": "A **variable** is a named place to store a value. Start with `int score = 75;`: `int` means whole number, `score` is its name (an **identifier**), and 75 is the starting value. Creating a variable is called a **declaration**. Try reading only that line first. Next, `score = score + 5;` reads 75, adds 5 and stores 80 in the same place. In C, `=` means store the value on its right in the name on its left, not mathematical equality. This is called **assignment**. Finally, `const` marks a value kept fixed; the two `%d` spots in `printf` print the two whole numbers from left to right. Trace the score before and after the change.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    const int maximum = 100;\n    int score = 75;\n    score = score + 5;\n    printf(\"%d of %d\\n\", score, maximum);\n    return 0;\n}",
        "output": "80 of 100",
        "lineNotes": [
          "Make printf available.",
          "A blank line helps readability.",
          "Begin main.",
          "Create a whole number called maximum that stays at 100.",
          "Create a whole number called score starting at 75.",
          "Add 5 and save the new value (80) in score.",
          "Print score and maximum in the two %d positions.",
          "Finish successfully.",
          "Close main."
        ]
      },
      {
        "title": "Comments and compiler messages",
        "body": "A **comment** is a note for the person reading the code. Start a one-line comment with `//`, for example `// The amount is in pesos.`. The compiler skips the note and the program’s output stays the same."
      },
      {
        "title": "Multiple variables",
        "body": "A bus has four seats and three are occupied. Store 4 as `seats` and 3 as `occupied`. Subtract the two to get `empty`. Before looking at the output, predict how many seats are empty.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int seats = 4;\n    int occupied = 3;\n    int empty = seats - occupied;\n    printf(\"Empty: %d\\n\", empty);\n    return 0;\n}",
        "output": "Empty: 1",
        "lineNotes": [
          "Make printf available.",
          "Leave a blank line for readability.",
          "Begin main.",
          "Store the total number of seats (4).",
          "Store how many are occupied (3).",
          "Subtract occupied from seats, and save the difference (1).",
          "Print Empty: followed by the number in empty.",
          "Finish successfully.",
          "Close main."
        ]
      }
    ],
    "mistakes": [
      "Use the same capitalization every time you refer to a name such as `score`.",
      "Give a variable a value before trying to print it.",
      "Finish each `printf` instruction with `;`."
    ],
    "challenge": "The score example starts with `score = 75`. If you change `score = score + 5;` to `score = score + 10;`, what will the program print?",
    "practice": [
      "lp-1-1",
      "lp-1-2",
      "lp-1-3",
      "lp-1-4",
      "lp-1-5"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: C syntax",
        "url": "https://www.w3schools.com/c/c_syntax.php"
      }
    ],
    "selfCheck": {
      "question": "The score example starts with `score = 75`. If you change `score = score + 5;` to `score = score + 10;`, what will the program print?",
      "answer": "`85 of 100`",
      "explanation": "C reads the old score, adds 10 and saves 85 into `score`. The value named `maximum` stays 100."
    }
  },
  {
    "title": "Input and output",
    "overview": "Let someone type a value while the program runs. Read one whole number, then try decimals, letters and two numbers.",
    "goals": [
      "Read a whole number into a variable",
      "Match the code for a whole number, decimal or character",
      "Tell typed input, prompts and program output apart"
    ],
    "topics": [
      {
        "title": "Input, processing and output",
        "body": "Think of a calculator. The number you type is **input**. What the calculator does with that number is its work. The answer it shows is **output**. In C, use `scanf` to read what you type and `printf` to show a result."
      },
      {
        "title": "Printing text and numbers",
        "body": "Place words inside the double quotes in `printf`. To print a whole number, put `%d` where the number should appear. After the quotes, name the variable that holds the number. Use `\\n` to start a new line and `%%` to display one percent sign.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int completed = 8;\n    printf(\"Completed: %d\\n\", completed);\n    printf(\"Progress: 80%%\\n\");\n    return 0;\n}",
        "output": "Completed: 8\nProgress: 80%",
        "lineNotes": [
          "Make printf available.",
          "Add a blank line for readability.",
          "Begin main.",
          "Save the whole number 8 in completed.",
          "Insert the number in place of %d and print the full line.",
          "Print 80 and a literal percent sign; %% means one percent sign.",
          "Finish successfully.",
          "Close main."
        ]
      },
      {
        "title": "Reading with scanf",
        "body": "Load the full example into **Practice**, run it and type `18` when asked. First, follow just the three important instructions below. The complete program also has a safety check that stops a failed read. You can learn that check later in Conditions; you do not need to understand it to try valid input now.",
        "coreSteps": ["Create: `int age;` makes a place for a whole number.", "Read: `scanf(\"%d\", &age)` reads a whole number. `&age` tells C where to save it.", "Print: `printf(\"Age: %d\\n\", age);` displays the saved number."],
        "code": "#include <stdio.h>\n\nint main(void) {\n    int age;\n    printf(\"Enter age: \");\n    int readCount = scanf(\"%d\", &age);\n\n    /* Safety check for a failed read */\n    if (readCount != 1) {\n        printf(\"Invalid input\\n\");\n        return 1;\n    }\n\n    printf(\"Age: %d\\n\", age);\n    return 0;\n}",
        "output": "Enter age: Age: 18\n",
        "transcript": "Enter age: 18\nAge: 18\n",
        "input": "18\n",
        "lineNotes": [
          "Make `printf` and `scanf` available.",
          "Leave a blank line before the instructions.",
          "Begin the main group of instructions.",
          "Make a place named `age` to store a whole number.",
          "Ask the person running the program to type an age.",
          "Read one whole number into `age`. Save the count of values stored so the safety check can use it.",
          "Leave a blank line before the safety check.",
          "This note marks the safety check. Focus first on reading and printing the number.",
          "`!= 1` means the count was not one. If the read failed, run the instructions in the braces.",
          "Print a message explaining that the read failed.",
          "Stop the program before it tries to print an unset value. A result of 1 signals an error.",
          "Close the safety check.",
          "Leave a blank line before printing the result.",
          "Print the value stored in `age`.",
          "Finish normally.",
          "Close `main`."
        ],
        "safetyNote": "`scanf` reports how many values it successfully stored. Here the program expects one. If `readCount != 1`, it reports a failed read and stops before using `age`. This is a preview of `if` in Conditions. Use small whole numbers in this lesson. `%d` can read 18 from `18years`, and a number too large for `int` is unsafe to read with `%d`. Debugging shows how to check the whole line."
      },
      {
        "title": "Format specifiers",
        "body": "The small codes that begin with `%` tell C what kind of value to read or print. They’re called **format specifiers**. A number such as 12.346 can go in a `double`. Read it with `%lf`. Print it with `%.2f` to get two digits after the decimal point. Here the output is 12.35.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    double price;\n    printf(\"Enter price:\\n\");\n    if (scanf(\"%lf\", &price) != 1)\n        return 1;\n    printf(\"Price: %.2f\\n\", price);\n    return 0;\n}",
        "output": "Enter price:\nPrice: 12.35\n",
        "transcript": "Enter price:\n12.346\nPrice: 12.35\n",
        "input": "12.346\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve a double for the price.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read price and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Print 12.346 rounded to two decimal places.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Reading a single character",
        "body": "A `char` stores one character, such as `Z` or `7`. `%c` reads one character. The leading space in `\" %c\"` lets C skip spaces, tabs or line breaks before that character. Try typing a space followed by your initial.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char initial;\n    printf(\"Enter one letter:\\n\");\n    if (scanf(\" %c\", &initial) != 1)\n        return 1;\n    printf(\"Initial: %c\\n\", initial);\n    return 0;\n}",
        "input": "Z\n",
        "output": "Enter one letter:\nInitial: Z\n",
        "transcript": "Enter one letter:\nZ\nInitial: Z\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve space for one character.",
          "Print the prompt so the person running the example knows what to enter.",
          "Skip leading whitespace, then read one character into initial.",
          "Exit main with an error status on this path.",
          "Print the stored character, Z.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Exact output and prompts",
        "body": "A **prompt** is text the program writes to ask for input. It counts as program output. Practice often also displays what you typed, called **echo**. In the age example, Practice can show `Enter age: 18` and then `Age: 18`. The program itself writes `Enter age: ` followed by `Age: 18` on the same line. The typed 18 and the Enter key made the line break in the displayed conversation. In Practice, type input yourself. Check code supplies the test input automatically. For graded answers, print prompts only if the task asks for them."
      },
      {
        "title": "Read two integers in one call",
        "body": "The first `%d` reads into `a` and the second reads into `b`. Try `12 5` on one line or enter 12 and 5 on separate lines. The program prints the two values on one line. The `!= 2` safety check stops the program if fewer than two values were stored.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    if (scanf(\"%d %d\", &a, &b) != 2)\n        return 1;\n    printf(\"%d %d\\n\", a, b);\n    return 0;\n}",
        "input": "12 5\n",
        "output": "12 5\n",
        "transcript": "12 5\n12 5\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve a separate int for each input.",
          "Assign the first integer to a and the second to b. Check that both assignments succeeded.",
          "Exit main with an error status on this path.",
          "Print a, a space, b and a newline. With sample input they print as 12 5.",
          "Finish main successfully.",
          "Close main."
        ]
      }
    ],
    "mistakes": [
      "Place `&` before a single number or character variable in `scanf`, as in `&age`.",
      "Press Enter after you type into Practice.",
      "Print the result the exercise asks for. Add a prompt only when the exercise asks for one."
    ],
    "challenge": "In the last example, type `12` and press Enter, then type `5` and press Enter. What single line does the program print?",
    "practice": [
      "lp-2-1",
      "lp-2-2",
      "lp-2-3",
      "lp-2-4",
      "lp-2-5"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: C user input",
        "url": "https://www.w3schools.com/c/c_user_input.php"
      },
      {
        "title": "cppreference: scanf and its return value",
        "url": "https://en.cppreference.com/c/io/fscanf"
      }
    ],
    "selfCheck": {
      "question": "In the last example, type `12` and press Enter, then type `5` and press Enter. What single line does the program print?",
      "answer": "`12 5`",
      "explanation": "`scanf` stores the two numbers in order even across a line break. The single space in `printf` puts the two numbers on one line."
    }
  },
  {
    "title": "Operators",
    "overview": "You know how to store and read data. Operators are the symbols used to calculate or compare it. Start with arithmetic, then update variables, test relationships and learn how calculations are grouped.",
    "goals": [
      "Calculate with arithmetic and remainder",
      "Use assignment and increments",
      "Combine comparisons and predict precedence"
    ],
    "topics": [
      {
        "title": "Arithmetic operators",
        "body": "An **operator** such as `+` combines values or works on one value. `+`, `-`, `*` and `/` perform arithmetic, and `%` finds the integer remainder. With 17 and 5, the quotient is 3 and the remainder is 2. Casting 17 to `double` before division gives 3.4. Try a from -100 to 100 and b from -100 to 100. The example exits early for zero as the divisor.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    printf(\"Enter two integers (second nonzero):\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2)\n        return 1;\n    if (b == 0) {\n        puts(\"Cannot divide by zero\");\n        return 1;\n    }\n    printf(\"Sum: %d\\n\", a + b);\n    printf(\"Quotient: %d\\n\", a / b);\n    printf(\"Remainder: %d\\n\", a % b);\n    printf(\"Decimal: %.1f\\n\", (double)a / b);\n    return 0;\n}",
        "output": "Enter two integers (second nonzero):\nSum: 22\nQuotient: 3\nRemainder: 2\nDecimal: 3.4\n",
        "transcript": "Enter two integers (second nonzero):\n17 5\nSum: 22\nQuotient: 3\nRemainder: 2\nDecimal: 3.4\n",
        "input": "17 5\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve two int operands.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read a and b and check that scanf assigned both values.",
          "Exit main with an error status on this path.",
          "Test the divisor before evaluating division or remainder.",
          "Print the division error. puts adds its own newline.",
          "Exit main with an error status on this path.",
          "End the zero-divisor branch.",
          "Add 17 and 5 to get 22.",
          "Divide 17 by 5 with integers. Print the quotient, 3.",
          "Print the remainder because 17 = 3 × 5 + 2.",
          "Convert a before dividing and print 3.4.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Remainder and digits",
        "body": "The **remainder** is what is left after dividing. For nonnegative 472, `472 % 10` gives the last digit 2 and `472 / 10` gives 47. The rule for removing the final digit is useful in digit loops. Try 50 and 0 and predict both lines.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf(\"Enter a nonnegative integer:\\n\");\n    if (scanf(\"%d\", &n) != 1)\n        return 1;\n    printf(\"Last: %d\\n\", n % 10);\n    printf(\"Remaining: %d\\n\", n / 10);\n    return 0;\n}",
        "output": "Enter a nonnegative integer:\nLast: 2\nRemaining: 47\n",
        "transcript": "Enter a nonnegative integer:\n472\nLast: 2\nRemaining: 47\n",
        "input": "472\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve an int for the input.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read n and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Take the remainder of 472 divided by 10. It is 2.",
          "Divide 472 by 10 with integers. The result is 47.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Assignment and updates",
        "body": "`=` stores a value. `total += 5` adds five to total and stores the new answer. `total *= 2` doubles it. `i++` increases i by one, but gives the old value if used inside a larger instruction. `++i` increases it first. At the beginning, prefer using `i++` by itself on a separate line.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int total;\n    printf(\"Enter starting total:\\n\");\n    if (scanf(\"%d\", &total) != 1)\n        return 1;\n    total += 5;\n    total *= 2;\n    printf(\"%d\\n\", total);\n    int i = 3;\n    printf(\"%d\\n\", i++);\n    printf(\"%d\\n\", i);\n    return 0;\n}",
        "output": "Enter starting total:\n30\n3\n4\n",
        "transcript": "Enter starting total:\n10\n30\n3\n4\n",
        "input": "10\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve an int to hold the running value.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read total and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Add 5 to the starting value 10 and store 15.",
          "Double 15 and store 30.",
          "Print the updated total.",
          "Start the second demonstration with i equal to 3.",
          "Pass the old value 3 to printf. i increases to 4.",
          "Print the current value, 4.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Comparison and logical operators",
        "body": "**Comparison:** Ask a yes-or-no question. `==` means equal, `!=` means not equal, and `<` or `>` compare sizes. A true comparison gives 1; false gives 0. `&&` means both conditions are true; `||` means at least one is true; `!` reverses true and false. To check a grade is between 0 and 100, use both comparisons linked by `&&`.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int grade;\n    printf(\"Enter grade:\\n\");\n    if (scanf(\"%d\", &grade) != 1)\n        return 1;\n    printf(\"Valid: %d\\n\", grade >= 0 && grade <= 100);\n    printf(\"Invalid: %d\\n\", grade < 0 || grade > 100);\n    return 0;\n}",
        "output": "Enter grade:\nValid: 1\nInvalid: 0\n",
        "transcript": "Enter grade:\n85\nValid: 1\nInvalid: 0\n",
        "input": "85\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve an int for the grade.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read grade and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Both tests are true for 85. Print 1.",
          "Both outside-range tests are false for 85. Print 0.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Precedence and short-circuiting",
        "body": "**Precedence** groups operators in an expression. Multiplication groups before addition, so `2 + 3 * 4` gives 14. Parentheses change the grouping, so `(2 + 3) * 4` gives 20. **Short-circuiting** means C can skip the second operand of `&&` once the first is false, and skip the second operand of `||` once the first is true. With `12 0`, `b != 0` is false, so `a / b` is skipped. Use small integers; the example is about the zero check.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2)\n        return 1;\n    printf(\"%d\\n\", 2 + 3 * 4);\n    printf(\"%d\\n\", (2 + 3) * 4);\n    if (b != 0 && a / b > 1)\n        printf(\"Yes\\n\");\n    else\n        printf(\"Safe check\\n\");\n    return 0;\n}",
        "output": "Enter two integers:\n14\n20\nSafe check\n",
        "transcript": "Enter two integers:\n12 0\n14\n20\nSafe check\n",
        "input": "12 0\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve two input values.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read a and b and check that scanf assigned both values.",
          "Exit main with an error status on this path.",
          "Multiply 3 by 4, then add 2.",
          "Add 2 and 3 first, then multiply by 4.",
          "With input 12 0, the first test is false. Skip the quotient.",
          "Print Yes only if both conditions hold.",
          "Use the alternative when the combined test is false.",
          "Print the message for the sample run.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Conditional operator",
        "body": "The `? :` operator picks one of two values. Read `a > b ? a : b` as: if a is bigger than b, choose a; otherwise choose b. It is handy for a small choice. For longer choices, use if and else, which you will learn in Conditions.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2)\n        return 1;\n    int larger = a > b ? a : b;\n    printf(\"%d\\n\", larger);\n    return 0;\n}",
        "output": "Enter two integers:\n12\n",
        "transcript": "Enter two integers:\n7 12\n12\n",
        "input": "7 12\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve two int values.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read a and b and check that scanf assigned both values.",
          "Exit main with an error status on this path.",
          "Since 7 > 12 is false, take the second choice, b.",
          "Print the larger value, 12.",
          "Finish main successfully.",
          "Close main."
        ]
      }
    ],
    "mistakes": [
      "Confusing = with ==.",
      "Casting after integer division.",
      "Writing chained comparison syntax that doesn't mean a range.",
      "Modifying a variable multiple times in one expression."
    ],
    "challenge": "Predict 17 % 5, 17 / 5, and (double)17 / 5. Then try a digit-sum exercise.",
    "practice": [
      "lp-3-1",
      "lp-3-2",
      "lp-3-3",
      "lp-3-4",
      "lp-3-5"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: C operators",
        "url": "https://www.w3schools.com/c/c_operators.php"
      }
    ]
  },
  {
    "title": "Strings",
    "overview": "A name or sentence is made of characters. In C, a string is stored in a character array, with a special ending character that tells C where the text stops. You already know arrays; here we will use them to read, display, count and compare text.",
    "goals": [
      "Create and read a bounded string",
      "Traverse characters manually",
      "Use string and character functions"
    ],
    "topics": [
      {
        "title": "Character arrays",
        "body": "A C **string** is a sequence of characters that ends with the **null terminator**, written '\\0'. In \"hello\", the five letters occupy indices 0 through 4. The terminator occupies index 5. The array in the example has room for 20 bytes. The field width in `%19s` reads at most 19 bytes before writing the terminator. A longer word can leave unread characters waiting in input. Use a single word up to 19 letters for this example.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char word[20];\n    printf(\"Enter a word:\\n\");\n    if (scanf(\"%19s\", word) != 1)\n        return 1;\n    printf(\"%s\\n%c\\n\", word, word[0]);\n    return 0;\n}",
        "output": "Enter a word:\nhello\nh\n",
        "transcript": "Enter a word:\nhello\nhello\nh\n",
        "input": "hello\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve 20 bytes for the letters and terminator.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read up to 19 non-whitespace bytes. scanf adds the null terminator.",
          "Exit main with an error status on this path.",
          "Print the complete string, then the character at index 0.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Whole-line input",
        "body": "A **buffer** is temporary storage. `fgets(line, sizeof line, stdin)` reads up to 79 characters into this 80-byte buffer and adds '\\0'. stdin is standard input. The example expects a short line that fits. If a newline was read, `strcspn(line, \"\\n\")` finds its position. If the newline is absent, the function gives the index of '\\0'. Debugging shows how to detect a line that did not fit.",
        "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char line[80];\n    printf(\"Enter a line of text:\\n\");\n    if (!fgets(line, sizeof line, stdin))\n        return 1;\n    line[strcspn(line, \"\\n\")] = '\\0';\n    printf(\"You typed: %s\\n\", line);\n    return 0;\n}",
        "output": "Enter a line of text:\nYou typed: Code Zario\n",
        "transcript": "Enter a line of text:\nCode Zario\nYou typed: Code Zario\n",
        "input": "Code Zario\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Declare the string tools used below.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve space for 79 input bytes plus the terminator.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read a bounded line from standard input, including spaces.",
          "Exit main with an error status on this path.",
          "Find the newline or the existing terminator. Store a terminator there.",
          "Print the remaining text with a fresh newline.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Traverse and count",
        "body": "A **traversal** visits elements in order. In \"loops\", i starts at 0 (`l`), then sees the second, third, fourth and fifth letters. At index 5, word[i] is '\\0', so the loop stops and prints 5. The count is of bytes before the terminator. For these examples, use ordinary letters so one letter is one byte.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char word[80];\n    printf(\"Enter a word:\\n\");\n    if (scanf(\"%79s\", word) != 1)\n        return 1;\n    int i = 0;\n    while (word[i] != '\\0')\n        i++;\n    printf(\"Length: %d\\n\", i);\n    return 0;\n}",
        "output": "Enter a word:\nLength: 5\n",
        "transcript": "Enter a word:\nloops\nLength: 5\n",
        "input": "loops\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve space for a word and its null terminator.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read up to 79 bytes of one word and add the terminator.",
          "Exit main with an error status on this path.",
          "Begin the count at index 0.",
          "Inspect the current byte and repeat until it is the terminator.",
          "Advance to the next byte and add one to the count.",
          "Print the count, 5 for loops.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "String functions",
        "body": "`strlen` counts bytes before the terminator and returns a `size_t`, printed with `%zu`. `strcmp` returns zero for equal strings. `Code` and `code` differ in case, so `strcmp(a, b) == 0` is false and the example prints 0 for Equal. `strcpy` copies through the terminator and requires a destination large enough for the text plus that byte.",
        "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char a[20], b[20];\n    printf(\"Enter two words:\\n\");\n    if (scanf(\"%19s %19s\", a, b) != 2)\n        return 1;\n    printf(\"Length: %zu\\n\", strlen(a));\n    printf(\"Equal: %d\\n\", strcmp(a, b) == 0);\n    return 0;\n}",
        "output": "Enter two words:\nLength: 4\nEqual: 0\n",
        "transcript": "Enter two words:\nCode code\nLength: 4\nEqual: 0\n",
        "input": "Code code\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Declare the string tools used below.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve a separate 20-byte array for each word.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read two bounded words and give each array its own terminator.",
          "Exit main with an error status on this path.",
          "Count the bytes in Code and print 4.",
          "Test whether strcmp returned zero. Code and code differ.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Character classification",
        "body": "Include ctype.h for character helpers such as `tolower` and `isdigit`. `tolower` helps you compare a letter without worrying about uppercase and lowercase. For safety, convert a char to unsigned char before passing it to a ctype function.",
        "code": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char word[80];\n    printf(\"Enter a word:\\n\");\n    if (scanf(\"%79s\", word) != 1)\n        return 1;\n    int count = 0;\n    for (int i = 0; word[i] != '\\0'; i++) {\n        int ch = tolower((unsigned char)word[i]);\n        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u')\n            count++;\n    }\n    printf(\"Vowels: %d\\n\", count);\n    return 0;\n}",
        "output": "Enter a word:\nVowels: 5\n",
        "transcript": "Enter a word:\nEducation\nVowels: 5\n",
        "input": "Education\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Declare tools for classifying or converting characters.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve 80 bytes including the terminator.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read up to 79 bytes of one word.",
          "Exit main with an error status on this path.",
          "Start the vowel count at 0.",
          "Visit each character, stopping at the terminator.",
          "Convert the current byte safely for tolower and store the result.",
          "Check the lowercase character against the five vowels.",
          "Add one when the current letter matches.",
          "Finish this iteration and test the next character.",
          "Print 5 for Education.",
          "Finish main successfully.",
          "Close main."
        ]
      }
    ],
    "mistakes": [
      "Comparing strings with ==.",
      "Forgetting the null terminator.",
      "Reading an unlimited word into a fixed buffer."
    ],
    "challenge": "Read a word, count its characters, and display it in reverse order.",
    "practice": [
      "10-1",
      "10-2",
      "10-3",
      "10-4",
      "10-5",
      "csit122-shift"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: C strings",
        "url": "https://www.w3schools.com/c/c_strings.php"
      },
      {
        "title": "cppreference: fgets",
        "url": "https://en.cppreference.com/c/io/fgets"
      }
    ]
  },
  {
    "title": "Standard libraries",
    "overview": "You do not need to write every useful operation yourself. C includes a standard library of functions for common tasks, such as finding a square root or counting characters. Learn how to include the matching header, call a function and interpret its result.",
    "goals": [
      "Recognize core headers",
      "Use numeric, string and character functions",
      "Generate testable pseudo-random practice values"
    ],
    "topics": [
      {
        "title": "Core headers",
        "body": "The **standard library** is the set of functions and tools supplied by a conforming C implementation. A header provides declarations so the compiler can check a call. For example, `<stdio.h>` declares `printf`, `<stdlib.h>` declares `abs`, and `<math.h>` declares `fabs`. Include the header for each function you use."
      },
      {
        "title": "Math functions",
        "body": "`sqrt` finds a square root and `pow` raises a value to a power. **Absolute value** is distance from zero. `fabs` from `<math.h>` works with `double`, so `fabs(-4.5)` gives 4.5. `abs` from `<stdlib.h>` works with `int`, so `abs(-4)` gives 4. With GCC on many systems, place `-lm` after the source or object files to link math functions.",
        "code": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double root, value;\n    printf(\"Enter nonnegative root input and any decimal:\\n\");\n    if (scanf(\"%lf %lf\", &root, &value) != 2)\n        return 1;\n    if (root < 0)\n        return 1;\n    printf(\"Root: %.1f\\n\", sqrt(root));\n    printf(\"Absolute: %.1f\\n\", fabs(value));\n    return 0;\n}",
        "output": "Enter nonnegative root input and any decimal:\nRoot: 9.0\nAbsolute: 4.5\n",
        "transcript": "Enter nonnegative root input and any decimal:\n81 -4.5\nRoot: 9.0\nAbsolute: 4.5\n",
        "input": "81 -4.5\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Declare sqrt and fabs.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve two floating-point inputs.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read root and value and check that scanf assigned both values.",
          "Exit main with an error status on this path.",
          "Check that the square-root argument is at least zero.",
          "Exit main with an error status on this path.",
          "Find the square root of 81 and print 9.0.",
          "Find the magnitude of -4.5 and print 4.5.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "String and character helpers",
        "body": "`strlen` counts string bytes and `strcmp` compares strings. `strcspn` finds the index of the first byte from a given set. `<ctype.h>` works with one character at a time. `tolower` converts an uppercase letter to lowercase when applicable and `isdigit` returns a nonzero value for a digit. Convert a `char` to `unsigned char` before passing it. `!!` converts the digit-test result to 0 or 1.",
        "code": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char letter;\n    printf(\"Enter a character:\\n\");\n    if (scanf(\" %c\", &letter) != 1)\n        return 1;\n    printf(\"%c\\n\", tolower((unsigned char)letter));\n    printf(\"Digit? %d\\n\", !!isdigit((unsigned char)letter));\n    return 0;\n}",
        "output": "Enter a character:\nq\nDigit? 0\n",
        "transcript": "Enter a character:\nQ\nq\nDigit? 0\n",
        "input": "Q\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Declare tools for classifying or converting characters.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve one character.",
          "Print the prompt so the person running the example knows what to enter.",
          "Skip whitespace and read a character.",
          "Exit main with an error status on this path.",
          "Convert Q to q before printing.",
          "Test whether Q is a digit and turn the result into 0 or 1.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Pseudo-random numbers",
        "body": "`rand()` produces numbers that look random. `srand()` chooses the starting point for the number sequence. A fixed starting point helps repeat a test on the same C implementation. `rand() % 6 + 1` makes a simple practice dice roll, though values may not be perfectly evenly distributed. Do not use it for security.",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    unsigned int seed;\n    printf(\"Enter a seed:\\n\");\n    if (scanf(\"%u\", &seed) != 1)\n        return 1;\n    srand(seed);\n    int roll = rand() % 6 + 1;\n    printf(\"Valid roll: %d\\n\", roll >= 1 && roll <= 6);\n    return 0;\n}",
        "output": "Enter a seed:\nValid roll: 1\n",
        "transcript": "Enter a seed:\n42\nValid roll: 1\n",
        "input": "42\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Declare the standard utilities used in this example.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve an unsigned int for the seed.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read seed and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Choose where the pseudo-random sequence starts.",
          "Map the next result to a value from 1 through 6.",
          "Check that the roll is in range. The check always prints 1 here.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Absolute value for integers",
        "body": "For an integer exercise, use `abs` with an `int`. The most negative `int` can have a magnitude too large to fit in `int`. Try small values such as -7, 0 or 12 here.",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int change = -7;\n    printf(\"%d\\n\", abs(change));\n    return 0;\n}",
        "output": "7\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Declare the standard utilities used in this example.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Store the integer -7.",
          "Use abs to calculate its distance from zero and print 7.",
          "Finish main successfully.",
          "Close main."
        ]
      }
    ],
    "mistakes": [
      "Omitting the function's header.",
      "Assuming a seeded sequence is identical on different platforms.",
      "Using a shortcut when the exercise requires a loop."
    ],
    "challenge": "Generate ten dice rolls and count how many are six.",
    "practice": [
      "lp-5-1",
      "10-3",
      "10-4"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: C math functions",
        "url": "https://www.w3schools.com/c/c_math.php"
      },
      {
        "title": "cppreference: Integer absolute value",
        "url": "https://en.cppreference.com/c/numeric/math/abs"
      }
    ]
  },
  {
    "title": "Types and conversion",
    "overview": "A count of seats, a price and a letter need different kinds of storage. Learn how to choose the type and keep the decimal part of a result.",
    "goals": [
      "Choose a type for a whole number, decimal or character",
      "Try division with whole numbers and with a decimal",
      "Recognize when a large result needs a wider type"
    ],
    "topics": [
      {
        "title": "Integer types and sizes",
        "body": "A **type** tells C what kind of value you want to store. Use `int` for a whole number, such as the 4 in `int seats = 4;`. Every type has a smallest and largest value it can store. You’ll see `long long` below for a result that can be much larger."
      },
      {
        "title": "Decimals, characters and booleans",
        "body": "Use `double` for a value with a fraction, such as 7.5. Use `char` for one character, such as `'Z'`. For a setting that’s either on or off, `bool` can hold true or false. In the sample, 1 means active and 0 means inactive. Read the three declarations first and trace where `Z`, `7.5` and `1` go.",
        "code": "#include <stdio.h>\n#include <stdbool.h>\n\nint main(void) {\n    double distance;\n    char initial;\n    int activeInput;\n    printf(\"Enter initial, distance and active (0 or 1):\\n\");\n    if (scanf(\"%c %lf %d\", &initial, &distance, &activeInput) != 3)\n        return 1;\n    bool active = activeInput != 0;\n    printf(\"%c %.1f %d\\n\", initial, distance, active);\n    return 0;\n}",
        "output": "Enter initial, distance and active (0 or 1):\nZ 7.5 1\n",
        "transcript": "Enter initial, distance and active (0 or 1):\nZ 7.5 1\nZ 7.5 1\n",
        "input": "Z 7.5 1\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Provide bool, true and false for this C11 program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve a double that can hold a fractional distance.",
          "Reserve a char for one initial.",
          "Reserve an int for the entered active status.",
          "Print the prompt so the person running the example knows what to enter.",
          "Assign the character, distance and integer to their matching variables.",
          "Exit main with an error status on this path.",
          "Compare the status with zero and store the true-or-false result.",
          "Print Z, the distance to one decimal place, and the Boolean as 0 or 1.",
          "Finish main successfully.",
          "Close main."
        ],
        "safetyNote": "In C11, `<stdbool.h>` supplies `bool`, `true` and `false`. The expression `activeInput != 0` asks whether the input is different from zero. Its result is true for 1 and false for 0. The read check stops early if `scanf` stores fewer than three values."
      },
      {
        "title": "Implicit and explicit conversion",
        "body": "`/` means divide. With two whole-number values, `11 / 4` gives 2 because C drops the fraction. Putting that 2 into a `double` afterwards only changes how it’s stored. To keep the fraction, write `(double)sum / count`. This converts the 11 before the division and gives 2.75. A conversion you request with `(double)` is called a **cast**. Try `11 4` before changing the two values.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int sum, count;\n    printf(\"Enter sum and nonzero count:\\n\");\n    if (scanf(\"%d %d\", &sum, &count) != 2)\n        return 1;\n    if (count == 0)\n        return 1;\n    double wrong = sum / count;\n    double average = (double)sum / count;\n    printf(\"%.2f %.2f\\n\", wrong, average);\n    return 0;\n}",
        "output": "Enter sum and nonzero count:\n2.00 2.75\n",
        "transcript": "Enter sum and nonzero count:\n11 4\n2.00 2.75\n",
        "input": "11 4\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve the integer dividend and divisor.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read sum and count and check that scanf assigned both values.",
          "Exit main with an error status on this path.",
          "Guard against dividing by zero.",
          "Exit main with an error status on this path.",
          "Do integer division first, getting 2, then store it as a double.",
          "Convert 11 before dividing. Floating-point division gives 2.75.",
          "Show both results to two decimal places.",
          "Finish main successfully.",
          "Close main."
        ],
        "safetyNote": "Use a sum from -100 to 100 and a count from 1 to 100 in this example. The first safety check stops if the two values were not read. The second stops if `count == 0`, which means count is equal to zero. Division by zero is unsafe."
      },
      {
        "title": "Constants, range, and overflow",
        "body": "A type’s **range** is the set of values it can store. The sample multiplies 100000 by 100000. The answer is 10000000000, which is too large for an `int` on many systems. The example uses `long long` for both inputs and the result so the multiplication has enough room. It also shows `const int limit = 100`, a whole-number value kept fixed.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    const int limit = 100;\n    long long a, b;\n    printf(\"Enter two numbers from -1000000 to 1000000:\\n\");\n    if (scanf(\"%lld %lld\", &a, &b) != 2)\n        return 1;\n    if (a < -1000000 || a > 1000000 || b < -1000000 || b > 1000000)\n        return 1;\n    long long big = a * b;\n    printf(\"%d %lld\\n\", limit, big);\n    return 0;\n}",
        "output": "Enter two numbers from -1000000 to 1000000:\n100 10000000000\n",
        "transcript": "Enter two numbers from -1000000 to 1000000:\n100000 100000\n100 10000000000\n",
        "input": "100000 100000\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Give the const int a fixed value of 100.",
          "Reserve long long variables for the inputs.",
          "Print the prompt so the person running the example knows what to enter.",
          "Use %lld for both addresses because they point to long long objects.",
          "Exit main with an error status on this path.",
          "Reject an input outside the permitted product range.",
          "Exit main with an error status on this path.",
          "Multiply with long long arithmetic.",
          "Print the int with %d and the long long with %lld.",
          "Finish main successfully.",
          "Close main."
        ],
        "safetyNote": "Enter whole numbers from -1000000 to 1000000. In the range check, `||` means “or.” Any out-of-range input stops the program before multiplication. The check assumes the text already fits in `long long`. To handle unchecked text that might be too large for a type, use the full-line technique in Debugging."
      },
      {
        "title": "Matching types to formats",
        "body": "Start with the common pairs. Use `%d` for an `int` and `%c` for a `char`. For a `double`, read with `%lf` and print with `%f` or `%.2f`. A larger whole-number type such as `long long` uses `%lld`. For reference, `%u` is for `unsigned int`, `%zu` is for `size_t` and `%s` is for text. Printing with fewer digits can change the display while leaving the stored value as it was."
      }
    ],
    "mistakes": [
      "Putting `(double)` around the result after the whole-number division is already finished.",
      "Using the same printing code for every type. For example, use `%lld` for `long long`.",
      "Assuming `int` can hold any whole number."
    ],
    "challenge": "Predict the results of `1 / 4` and `(double)1 / 4`. What changes when the first number is converted before the division?",
    "practice": [
      "lp-6-1",
      "lp-6-2",
      "lp-6-3"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: C data types",
        "url": "https://www.w3schools.com/c/c_data_types.php"
      }
    ],
    "selfCheck": {
      "question": "Predict the results of `1 / 4` and `(double)1 / 4`. What changes when the first number is converted before the division?",
      "answer": "`1 / 4` gives `0`. `(double)1 / 4` gives `0.25`.",
      "explanation": "With two whole numbers, C drops the fractional part. Converting one number to `double` first lets C keep the fraction."
    }
  },
  {
    "title": "Functions",
    "overview": "As programs grow, you may need to do the same calculation in several places. A function gives that calculation a name, so you can call it whenever you need it. You already know variables, input, decisions and loops; now learn how to organize them into smaller pieces.",
    "goals": [
      "Define and call helper functions",
      "Understand parameters, returns and void",
      "Use declarations and scope"
    ],
    "topics": [
      {
        "title": "Definition and call",
        "body": "A **function** is a named block that does a job. The inputs named by its definition are **parameters**. The values supplied by a call are **arguments**. Here `add` takes two `int` parameters. With input 8 and 5, `add(a, b)` sends copies of 8 and 5 and returns 13 to `main`. The following `printf` displays 13.",
        "code": "#include <stdio.h>\nint add(int a, int b) {\n    return a + b;\n}\nint main(void) {\n    int a, b;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2)\n        return 1;\n    int total = add(a, b);\n    printf(\"%d\\n\", total);\n    return 0;\n}",
        "output": "Enter two integers:\n13\n",
        "transcript": "Enter two integers:\n8 5\n13\n",
        "input": "8 5\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Define add with two integer parameters and an integer result.",
          "Send their sum to the caller.",
          "End the function body.",
          "Begin main, the starting function for this program.",
          "Reserve the two input values in main.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read a and b and check that scanf assigned both values.",
          "Exit main with an error status on this path.",
          "Call add with 8 and 5 and save its returned value.",
          "Print the saved total, 13.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Pass by value",
        "body": "When a normal function receives a variable, it gets a copy of the value. Changing that copy does not change the original variable. Try another score and compare what the helper prints with what main prints. Later, pointers let a function work with the original value.",
        "code": "#include <stdio.h>\nvoid change(int n) {\n    n = 99;\n    printf(\"Inside: %d\\n\", n);\n}\nint main(void) {\n    int score;\n    printf(\"Enter score:\\n\");\n    if (scanf(\"%d\", &score) != 1)\n        return 1;\n    change(score);\n    printf(\"Outside: %d\\n\", score);\n    return 0;\n}",
        "output": "Enter score:\nInside: 99\nOutside: 10\n",
        "transcript": "Enter score:\n10\nInside: 99\nOutside: 10\n",
        "input": "10\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Define a void helper that receives one copied integer.",
          "Change the local copy to 99.",
          "Print the helper's local value.",
          "End the function body.",
          "Begin main, the starting function for this program.",
          "Reserve the caller's score.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read score and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Pass the value 10 to the helper.",
          "Print the caller's score, which is still 10.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Return values and void",
        "body": "`return` ends the current function and can send a value back to its caller. `printf` writes text to stdout. With input 7, `isEven(7)` returns the integer 0 to `printRemark`. That helper chooses `Odd` and prints it. `void` means the helper returns no result value. A `void` function can use `return;` when it needs to stop early.",
        "code": "#include <stdio.h>\nint isEven(int n) {\n    return n % 2 == 0;\n}\nvoid printRemark(int n) {\n    printf(\"%s\\n\", isEven(n) ? \"Even\" : \"Odd\");\n}\nint main(void) {\n    int n;\n    printf(\"Enter an integer:\\n\");\n    if (scanf(\"%d\", &n) != 1)\n        return 1;\n    printRemark(n);\n    return 0;\n}",
        "output": "Enter an integer:\nOdd\n",
        "transcript": "Enter an integer:\n7\nOdd\n",
        "input": "7\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Define a helper that returns an integer result.",
          "Return 1 for an even integer and 0 for an odd one.",
          "End the function body.",
          "Define a helper that writes a message and has no result value.",
          "Use isEven's returned value to select the message. printf writes it.",
          "End the function body.",
          "Begin main, the starting function for this program.",
          "Reserve the input integer.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read n and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Call the printing helper with 7. It prints Odd.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Declarations and scope",
        "body": "A **prototype** declares a function's name, result type and parameter types before the call. Its **definition** adds the body. **Scope** is the part of the source where a name can be used. The `n` declared in `main` and the parameter `n` in `square` have separate scopes. A file-level name can be visible outside a single function.",
        "code": "#include <stdio.h>\nint square(int n);\nint main(void) {\n    int n;\n    printf(\"Enter a small integer:\\n\");\n    if (scanf(\"%d\", &n) != 1)\n        return 1;\n    printf(\"%d\\n\", square(n));\n    return 0;\n}\nint square(int n) {\n    return n * n;\n}",
        "output": "Enter a small integer:\n36\n",
        "transcript": "Enter a small integer:\n6\n36\n",
        "input": "6\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Declare square before the call in main.",
          "Begin main, the starting function for this program.",
          "Reserve the input value.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read n and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Call square with 6 and print the returned 36.",
          "Finish main successfully.",
          "End the function body.",
          "Define the declared function. Its parameter is local to this function.",
          "Multiply the argument by itself and return the result.",
          "Close main."
        ]
      },
      {
        "title": "Separate calculation from printing",
        "body": "Let the caller read and print information while a helper calculates a result. A helper such as `maxOfThree` can be tested with three arguments and an expected returned value. For a helper that searches, returning on a match is fine. Returning that no match exists belongs after the last candidate is checked."
      }
    ],
    "mistakes": [
      "Using a function before a declaration is available.",
      "Returning prematurely in a loop.",
      "Expecting copied parameters to modify original variables."
    ],
    "challenge": "Write maxOfThree and call it with equal, negative, and ordinary inputs.",
    "practice": [
      "8-1",
      "8-2",
      "8-3",
      "8-4",
      "8-5",
      "finals-9"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: C functions",
        "url": "https://www.w3schools.com/c/c_functions.php"
      }
    ]
  },
  {
    "title": "Conditions",
    "overview": "Sometimes a program must choose what to do. Consider a door that can open only when a rule is satisfied. In C, conditions evaluate to true or false, and if lets you execute instructions when a rule is true. Learn one branch first, then several choices.",
    "goals": [
      "Use if, else if, else and switch",
      "Combine conditions and handle equality",
      "Test boundary cases"
    ],
    "topics": [
      {
        "title": "If and truth values",
        "body": "A **condition** is an expression C can treat as true or false. Zero is false and any nonzero value is true. An `if` runs its body when the condition is true. With -4, the program prints Negative and then Done. With 0 or 4, it skips Negative and still prints Done.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int number;\n    printf(\"Enter a number:\\n\");\n    if (scanf(\"%d\", &number) != 1)\n        return 1;\n    if (number < 0) {\n        printf(\"Negative\\n\");\n    }\n    printf(\"Done.\\n\");\n    return 0;\n}",
        "output": "Enter a number:\nNegative\nDone.\n",
        "transcript": "Enter a number:\n-4\nNegative\nDone.\n",
        "input": "-4\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve the number to classify.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read number and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Open a block that runs only for negative input.",
          "Print Negative for -4.",
          "End the conditional block.",
          "Print Done for every successful read.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Multiple exclusive branches",
        "body": "An `else` runs when its `if` condition is false. In an `else if` chain, only the first matching branch runs. Trace 86 in order. It is in range, below 90 and at least 75, so it prints Passed. Compare 74, 75, 89, 90 and 101.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int grade;\n    printf(\"Enter grade:\\n\");\n    if (scanf(\"%d\", &grade) != 1)\n        return 1;\n    if (grade < 0 || grade > 100)\n        printf(\"Invalid\\n\");\n    else if (grade >= 90)\n        printf(\"Excellent\\n\");\n    else if (grade >= 75)\n        printf(\"Passed\\n\");\n    else\n        printf(\"Failed\\n\");\n    return 0;\n}",
        "output": "Enter grade:\nPassed\n",
        "transcript": "Enter grade:\n86\nPassed\n",
        "input": "86\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve the grade to classify.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read grade and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "First check both ends of the accepted range.",
          "Print Invalid for a number outside the range.",
          "For a valid grade, test the highest threshold first.",
          "Print Excellent for 90 through 100.",
          "After the earlier checks, test the passing threshold.",
          "Print Passed for 86.",
          "Handle the valid grades below 75.",
          "Print Failed for that branch.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Nested and logical conditions",
        "body": "Two conditions can work together. `&&` requires both to be true, `||` requires at least one, and `!` reverses a result. For the sample, age 19 meets the age rule and ID status 1 is true. Compare `19 0` and `17 1`. The example expects ID status 0 or 1. A nested `if` could check the age first and only ask about ID inside that branch.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int age, hasId;\n    printf(\"Enter age and ID status (1=yes, 0=no):\\n\");\n    if (scanf(\"%d %d\", &age, &hasId) != 2)\n        return 1;\n    if (age >= 18 && hasId)\n        printf(\"Allowed\\n\");\n    else\n        printf(\"Not allowed\\n\");\n    return 0;\n}",
        "output": "Enter age and ID status (1=yes, 0=no):\nAllowed\n",
        "transcript": "Enter age and ID status (1=yes, 0=no):\n19 1\nAllowed\n",
        "input": "19 1\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve the age and ID status.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read age and hasId and check that scanf assigned both values.",
          "Exit main with an error status on this path.",
          "Require an age of at least 18 and a nonzero ID status.",
          "Print Allowed for the sample inputs 19 and 1.",
          "Take the alternative if one of the tests fails.",
          "Print the refusal in that branch.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Switch",
        "body": "A `switch` selects a branch by comparing an integer expression such as `choice` with its `case` labels. `break` ends that switch branch by leaving the switch. Without `break`, execution can continue into the next case. The `default` branch handles a value without a matching case. Submit 1, 2 and then 3 in separate runs.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int choice;\n    printf(\"Enter choice (1=Start, 2=Practice):\\n\");\n    if (scanf(\"%d\", &choice) != 1)\n        return 1;\n    switch (choice) {\n        case 1:\n            printf(\"Start\\n\");\n            break;\n        case 2:\n            printf(\"Practice\\n\");\n            break;\n        default:\n            printf(\"Invalid\\n\");\n            break;\n    }\n    return 0;\n}",
        "output": "Enter choice (1=Start, 2=Practice):\nPractice\n",
        "transcript": "Enter choice (1=Start, 2=Practice):\n2\nPractice\n",
        "input": "2\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve the menu choice.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read choice and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Look for the case matching choice.",
          "Select this case if choice is 1.",
          "Print Start.",
          "Leave the switch after case 1.",
          "Select this case when choice is 2.",
          "Print Practice for the sample input.",
          "Leave the switch after case 2.",
          "Use this branch for any other integer.",
          "Print Invalid.",
          "Leave the switch.",
          "Close the switch block.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Boundary testing",
        "body": "**Boundary values:** Try numbers just outside and inside a limit. If grades are 0 to 100, try -1, 0, 50, 100 and 101. Separate if statements can all run; an else-if chain chooses at most one matching branch."
      }
    ],
    "mistakes": [
      "Confusing assignment and comparison.",
      "Checking low thresholds before high thresholds.",
      "Forgetting break in switch.",
      "Missing equality at valid limits."
    ],
    "challenge": "Write a menu that prints a label for choices 1, 2, and 3, and Invalid choice otherwise.",
    "practice": [
      "1-1",
      "1-2",
      "1-3",
      "1-4",
      "1-5",
      "finals-8"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: C conditions",
        "url": "https://www.w3schools.com/c/c_conditions.php"
      }
    ]
  },
  {
    "title": "Loops, arrays, and patterns",
    "overview": "Typing the same statement ten times is unnecessary when a loop can repeat it. Learn how a program counts and repeats, when it stops, and how two loops can build patterns. Arrays, which hold several values, are covered in the next data-collection lesson.",
    "goals": [
      "Use for, while and do-while",
      "Apply break and continue",
      "Trace nested loops and counters"
    ],
    "topics": [
      {
        "title": "For loop",
        "body": "A **loop** repeats a body of code. One pass is an **iteration**. A `for` loop gives the starting statement, the test before each iteration and the update after it. In the example, `i` starts at 1, the fifth iteration prints 5 plus a newline, and `i` then becomes 6. The test `6 <= 5` is false, so the loop ends.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf(\"Enter a limit from 1 to 100:\\n\");\n    if (scanf(\"%d\", &n) != 1)\n        return 1;\n    if (n < 1 || n > 100)\n        return 1;\n    for (int i = 1; i <= n; i++)\n        printf(\"%d%s\", i, i == n ? \"\\n\" : \" \");\n    return 0;\n}",
        "output": "Enter a limit from 1 to 100:\n1 2 3 4 5\n",
        "transcript": "Enter a limit from 1 to 100:\n5\n1 2 3 4 5\n",
        "input": "5\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve the upper limit.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read n and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Check that n is from 1 through 100.",
          "Exit main with an error status on this path.",
          "Start i at 1, test against n, and add 1 after every iteration.",
          "Print i with a space, except that i equal to n ends the line.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "While loop",
        "body": "A `while` loop checks its condition before each iteration, so a false first test means zero iterations. For the input 5072, record `n` as `5072 → 507 → 50 → 5 → 0`. The digit counter increases once for each division. This example expects a positive integer and stops before the loop for 0.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int n, digits = 0;\n    printf(\"Enter a positive integer:\\n\");\n    if (scanf(\"%d\", &n) != 1)\n        return 1;\n    if (n <= 0)\n        return 1;\n    while (n > 0) {\n        digits++;\n        n /= 10;\n    }\n    printf(\"Digits: %d\\n\", digits);\n    return 0;\n}",
        "output": "Enter a positive integer:\nDigits: 4\n",
        "transcript": "Enter a positive integer:\n5072\nDigits: 4\n",
        "input": "5072\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve the number and start the digit counter at zero.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read n and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Stop if the input is zero or negative.",
          "Exit main with an error status on this path.",
          "Repeat while a positive part of the number remains.",
          "Count one digit.",
          "Drop the current last digit with integer division.",
          "Go back to the test with the shorter number.",
          "Print the count after n reaches zero.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Do-while loop",
        "body": "A `do-while` loop runs its body at least once because its test comes at the end. With inputs 120 and 85, the first value is out of range, so the prompt appears a second time. The second value passes. The check inside the body exits if the input fails to match an integer. The final `while` line ends with a semicolon.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int grade;\n    do {\n        printf(\"Enter a grade: \");\n        if (scanf(\"%d\", &grade) != 1)\n            return 1;\n    } while (grade < 0 || grade > 100);\n    printf(\"Grade: %d\\n\", grade);\n    return 0;\n}",
        "output": "Enter a grade: Enter a grade: Grade: 85\n",
        "transcript": "Enter a grade: 120\nEnter a grade: 85\nGrade: 85\n",
        "input": "120\n85\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve space for each entered grade.",
          "Enter the loop body before testing the range.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read grade and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Repeat for 120. Stop after reading 85.",
          "Print the accepted grade.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Break and continue",
        "body": "`break` stops the nearest loop or switch. `continue` skips the rest of this repetition and goes to the next one. A for loop then performs its update; a while loop needs you to make sure its counting value changes.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int stop;\n    printf(\"Enter a stopping value (1 to 11):\\n\");\n    if (scanf(\"%d\", &stop) != 1)\n        return 1;\n    if (stop < 1 || stop > 11)\n        return 1;\n    for (int i = 1; i <= 10; i++) {\n        if (i == stop)\n            break;\n        if (i % 2 != 0)\n            continue;\n        printf(\"%d\\n\", i);\n    }\n    return 0;\n}",
        "output": "Enter a stopping value (1 to 11):\n2\n4\n6\n",
        "transcript": "Enter a stopping value (1 to 11):\n8\n2\n4\n6\n",
        "input": "8\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve the stopping value.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read stop and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Require a stopping value from 1 through 11.",
          "Exit main with an error status on this path.",
          "Start at 1 and consider values through 10.",
          "Test the stop value before checking if i is even.",
          "Leave the loop immediately when i reaches 8 in the sample.",
          "Use the remainder to detect an odd value.",
          "Skip printing and advance to the next iteration.",
          "Print even values that occur before the stop.",
          "Finish the loop body.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Nested loops and patterns",
        "body": "A **nested loop** is a loop inside another loop. The outer loop selects a row. Each time it starts an iteration, the inner loop begins again with `col = 1`. On row 3, the inner loop prints at columns 1, 2 and 3. Then the outer body prints one newline, and the next row begins.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int rows;\n    printf(\"Enter rows (1 to 20):\\n\");\n    if (scanf(\"%d\", &rows) != 1)\n        return 1;\n    if (rows < 1 || rows > 20)\n        return 1;\n    for (int row = 1; row <= rows; row++) {\n        for (int col = 1; col <= row; col++)\n            printf(\"*\");\n        printf(\"\\n\");\n    }\n    return 0;\n}",
        "output": "Enter rows (1 to 20):\n*\n**\n***\n****\n",
        "transcript": "Enter rows (1 to 20):\n4\n*\n**\n***\n****\n",
        "input": "4\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve the number of rows.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read rows and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Require between 1 and 20 rows.",
          "Exit main with an error status on this path.",
          "Choose rows 1 through the requested count.",
          "Start at column 1 for each row and print up to that row number.",
          "Write one star and stay on the line.",
          "End the line after finishing the row.",
          "Finish this row before advancing the outer loop.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Sentinels, counters and accumulators",
        "body": "A **sentinel** is a special value that says stop, such as -1 or 0. Usually you do not count it as data. A counter records how many times something happened. An accumulator adds values into a running total."
      }
    ],
    "mistakes": [
      "Using a different loop when an exercise requires a particular one.",
      "Missing an update or creating an infinite loop.",
      "Including a sentinel in the result when it is meant to stop the loop.",
      "Putting the row newline inside the inner loop."
    ],
    "challenge": "Print 1 through 5 with all three loop constructs, then solve a shape exercise.",
    "practice": [
      "2-1",
      "2-2",
      "3-3",
      "4-3",
      "7-1",
      "7-5",
      "finals-6"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: C for loops",
        "url": "https://www.w3schools.com/c/c_for_loop.php"
      }
    ]
  },
  {
    "title": "Arrays and multidimensional arrays",
    "overview": "Instead of creating five separate variables for five scores, an array stores several values of one type under a single name. Each position has an index. You know how loops repeat, so you can use loops to visit array elements one by one.",
    "goals": [
      "Declare and traverse arrays",
      "Calculate total, maximum and mean",
      "Use arrays in functions and two-dimensional grids"
    ],
    "topics": [
      {
        "title": "Declare and initialize",
        "body": "An **array** stores elements of one type. An **index** is an element's position starting from 0. In `int scores[5]`, the bracketed 5 is the number of elements, so their indices are 0 through 4. The example reads index 0 and index 4. In a partially specified initializer, missing elements become zero. Fill an uninitialized local array before reading it.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int scores[5] = {9, 7, 10, 8, 6};\n    printf(\"%d %d\\n\", scores[0], scores[4]);\n    return 0;\n}",
        "output": "9 6",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Create five ints and initialize indices 0 through 4.",
          "Print the first and last elements, 9 and 6.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Length and bounds",
        "body": "**Bounds** are the valid indices. For `n` items, a loop starts at `i = 0` and continues while `i < n`. With four elements, i values 0, 1, 2 and 3 are read, and 4 stops the loop. `sizeof a` is the byte count of the array here. Dividing by the bytes in `a[0]` gives its element count.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a[] = {2, 4, 6, 8};\n    size_t n = sizeof a / sizeof a[0];\n    for (size_t i = 0; i < n; i++)\n        printf(\"%d\\n\", a[i]);\n    return 0;\n}",
        "output": "2\n4\n6\n8",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "The initializer supplies four elements, so C determines the array length.",
          "Divide the total byte size by the size of one element to get 4.",
          "Visit indices 0 through 3. The check fails at i equal to 4.",
          "Print the element at the current index.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Sum, mean, and maximum",
        "body": "The **mean** is the total divided by the number of items. Start `sum` at 0 and `max` at the first actual element. For -7, -2, -9 and -4, the sum becomes -7, -9, -18, -22. The maximum changes from -7 to -2 and stays there. Cast before dividing to get -5.50. Use four integers from -100 to 100 in this exercise in tracing.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a[4];\n    printf(\"Enter four integers:\\n\");\n    if (scanf(\"%d %d %d %d\", &a[0], &a[1], &a[2], &a[3]) != 4)\n        return 1;\n    int sum = 0, max = a[0];\n    for (int i = 0; i < 4; i++) {\n        sum += a[i];\n        if (a[i] > max)\n            max = a[i];\n    }\n    printf(\"Max: %d\\nAverage: %.2f\\n\", max, (double)sum / 4);\n    return 0;\n}",
        "output": "Enter four integers:\nMax: -2\nAverage: -5.50\n",
        "transcript": "Enter four integers:\n-7 -2 -9 -4\nMax: -2\nAverage: -5.50\n",
        "input": "-7 -2 -9 -4\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve four int elements.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read values into the addresses of all four slots.",
          "Exit main with an error status on this path.",
          "Start the total at zero and the maximum with the actual first value, -7.",
          "Visit each valid index from 0 to 3.",
          "Add the current element to the total.",
          "Check whether the current element exceeds the best seen so far.",
          "Record the new maximum. This occurs once when the value is -2.",
          "End the current pass through the array.",
          "Print the maximum and use floating-point division for the mean.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Two-dimensional arrays",
        "body": "A two-dimensional array is like a table. `int grid[2][3]` has two rows and three columns. A nested loop visits each row and column. Use `grid[row][col]` to get a value. A table of words can use one row per word and leave room for each ending marker.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int grid[2][3];\n    printf(\"Enter six integers:\\n\");\n    for (int row = 0; row < 2; row++) {\n        for (int col = 0; col < 3; col++) {\n            if (scanf(\"%d\", &grid[row][col]) != 1)\n                return 1;\n        }\n    }\n    for (int row = 0; row < 2; row++) {\n        for (int col = 0; col < 3; col++)\n            printf(\"%d%s\", grid[row][col], col == 2 ? \"\\n\" : \" \");\n    }\n    return 0;\n}",
        "output": "Enter six integers:\n1 2 3\n4 5 6\n",
        "transcript": "Enter six integers:\n1 2 3 4 5 6\n1 2 3\n4 5 6\n",
        "input": "1 2 3 4 5 6\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve two rows, each holding three integers.",
          "Print the prompt so the person running the example knows what to enter.",
          "Visit rows 0 and 1 while reading.",
          "For each row, visit columns 0 through 2.",
          "Store one integer in the selected cell.",
          "Exit main with an error status on this path.",
          "Finish the inner reading loop for the current row.",
          "Finish the outer reading loop after both rows.",
          "Visit both rows again to print.",
          "Visit the three cells in the current row.",
          "Print spaces after columns 0 and 1 and a newline after column 2.",
          "Finish the outer printing loop.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Pass arrays to functions",
        "body": "A parameter declared as `const int a[]` receives a pointer to the first element. The pointer is an address, introduced fully in the Pointers lesson. Pass the element count separately. The helper here receives 3 and reads only indices 0 through 2. `const` prevents the helper from writing through this parameter.",
        "code": "#include <stdio.h>\nint sum(const int a[], int n) {\n    int result = 0;\n    for (int i = 0; i < n; i++)\n        result += a[i];\n    return result;\n}\nint main(void) {\n    int points[3];\n    printf(\"Enter three integers:\\n\");\n    if (scanf(\"%d %d %d\", &points[0], &points[1], &points[2]) != 3)\n        return 1;\n    printf(\"%d\\n\", sum(points, 3));\n    return 0;\n}",
        "output": "Enter three integers:\n15\n",
        "transcript": "Enter three integers:\n3 5 7\n15\n",
        "input": "3 5 7\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Receive an address for the first element and a separate count.",
          "Start the running total at zero.",
          "Visit all n elements.",
          "Add the element selected by i.",
          "Return the accumulated sum to main.",
          "End the function body.",
          "Begin main, the starting function for this program.",
          "Reserve three points.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read each point into its own slot.",
          "Exit main with an error status on this path.",
          "Send the array and its count to sum, then print 15.",
          "Finish main successfully.",
          "Close main."
        ]
      }
    ],
    "mistakes": [
      "Accessing index N of an N-element array.",
      "Initializing a negative-only maximum to zero.",
      "Using sizeof(pointer) to calculate an array length."
    ],
    "challenge": "Read five integers, compute their average, and count the values strictly above that average.",
    "practice": [
      "9-1",
      "9-2",
      "9-3",
      "9-4",
      "9-5",
      "finals-7"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: C arrays",
        "url": "https://www.w3schools.com/c/c_arrays.php"
      }
    ]
  },
  {
    "title": "Pointers and memory addresses",
    "overview": "A variable stores a value somewhere in memory. Think of the value as the contents of a mailbox, and the address as the location of that mailbox. A pointer stores the location. We will connect the & you used with scanf to addresses and use * to read or change the value at that location.",
    "goals": [
      "Distinguish value and address",
      "Declare, dereference and reassign pointers",
      "Pass addresses to functions and move within an array"
    ],
    "topics": [
      {
        "title": "Value, address and dereference",
        "body": "An **address** identifies where an object is stored. A **pointer** holds an address. In `int *p = &grade`, the `*` in the declaration says p points to an int, and `&grade` gets grade's address. In `*p`, the `*` follows that address to the object. This is called **dereferencing**. For input 85, both ways of reading the object produce 85.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int grade;\n    printf(\"Enter grade:\\n\");\n    if (scanf(\"%d\", &grade) != 1)\n        return 1;\n    int *p = &grade;\n    printf(\"Value: %d\\n\", grade);\n    printf(\"Via pointer: %d\\n\", *p);\n    printf(\"Same address: %d\\n\", p == &grade);\n    return 0;\n}",
        "output": "Enter grade:\nValue: 85\nVia pointer: 85\nSame address: 1\n",
        "transcript": "Enter grade:\n85\nValue: 85\nVia pointer: 85\nSame address: 1\n",
        "input": "85\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve memory for one grade.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read grade and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Store grade's address in p.",
          "Read and print grade by its own name.",
          "Follow p and print the same value, 85.",
          "Compare addresses and print 1 for equality.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Change the object or pointer",
        "body": "Two expressions that refer to the same object are **aliases** here. Follow the arrow and the value separately. Start `p → a (8)`, with `b = 20`. After `*p = 12`, `p → a (12)` and `b = 20`. After `p = &b`, `p → b (20)` and `a = 12`. After `*p = 30`, `p → b (30)` and `a = 12`.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2)\n        return 1;\n    int *p = &a;\n    *p = 12;\n    p = &b;\n    *p = 30;\n    printf(\"%d %d\\n\", a, b);\n    return 0;\n}",
        "output": "Enter two integers:\n12 30\n",
        "transcript": "Enter two integers:\n8 20\n12 30\n",
        "input": "8 20\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve the two objects that p will point to.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read a and b and check that scanf assigned both values.",
          "Exit main with an error status on this path.",
          "Set p to the address of a, whose value is 8.",
          "Follow p and write 12 into a.",
          "Retarget p to b. a keeps its value of 12.",
          "Follow p and write 30 into b.",
          "Print a and b after both changes.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Pointer parameters",
        "body": "A function parameter receives a copy. When that copy is an address, dereferencing it reaches the caller's object. `swap(&x, &y)` sends the addresses. For 4 and 9, `temp` saves 4, `*a = *b` writes 9 into x and `*b = temp` writes 4 into y.",
        "code": "#include <stdio.h>\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\nint main(void) {\n    int x, y;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &x, &y) != 2)\n        return 1;\n    swap(&x, &y);\n    printf(\"%d %d\\n\", x, y);\n    return 0;\n}",
        "output": "Enter two integers:\n9 4\n",
        "transcript": "Enter two integers:\n4 9\n9 4\n",
        "input": "4 9\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Define swap with two pointer parameters.",
          "Follow the first address and save the original value 4.",
          "Copy 9 from the second object into the first object.",
          "Write the saved value 4 into the second object.",
          "End the function body.",
          "Begin main, the starting function for this program.",
          "Reserve the two caller variables.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read x and y and check that scanf assigned both values.",
          "Exit main with an error status on this path.",
          "Pass their addresses so swap can change them.",
          "Read the caller variables again and print 9 4.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Pointers and arrays",
        "body": "In most expressions, the name of an array becomes a pointer to its first element. Adding 1 to an `int *` moves by one int element. With `p = a`, `p + 2` points to `a[2]`. A pointer may be formed one position past the array as an endpoint. Reading or writing through that endpoint is out of bounds.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a[3];\n    printf(\"Enter three integers:\\n\");\n    if (scanf(\"%d %d %d\", &a[0], &a[1], &a[2]) != 3)\n        return 1;\n    int *p = a;\n    printf(\"%d %d\\n\", *p, *(p + 2));\n    return 0;\n}",
        "output": "Enter three integers:\n3 9\n",
        "transcript": "Enter three integers:\n3 6 9\n3 9\n",
        "input": "3 6 9\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve an array of three ints.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read the inputs into indices 0, 1 and 2.",
          "Exit main with an error status on this path.",
          "Initialize p with the address of the first array element.",
          "Read indices 0 and 2 by following p and p + 2.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "NULL, const and pointer-to-pointer",
        "body": "A **null pointer** points to no object. Test a pointer before dereferencing it when it may be null. `const int *p` prevents changes through `*p`. `int *const p` prevents the address in p from being replaced. Follow `pp → p → n` in this example. The first `*` gets p and the second gets n's value.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf(\"Enter an integer:\\n\");\n    if (scanf(\"%d\", &n) != 1)\n        return 1;\n    int *p = &n;\n    int **pp = &p;\n    if (p != NULL)\n        printf(\"%d %d\\n\", *p, **pp);\n    return 0;\n}",
        "output": "Enter an integer:\n42 42\n",
        "transcript": "Enter an integer:\n42\n42 42\n",
        "input": "42\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve the integer object.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read n and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Store n's address in p.",
          "Store p's address in pp.",
          "Check that p refers to an object before reading through it.",
          "Follow one link with *p and two links with **pp. Both reach n.",
          "Finish main successfully.",
          "Close main."
        ]
      }
    ],
    "mistakes": [
      "Dereferencing NULL, uninitialized or expired addresses.",
      "Confusing p with *p.",
      "Returning the address of a local automatic variable."
    ],
    "challenge": "Make a function with two pointer parameters that increments each caller variable.",
    "practice": [
      "lp-11-1",
      "lp-11-2",
      "csit122-swap"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: C pointers",
        "url": "https://www.w3schools.com/c/c_pointers.php"
      }
    ]
  },
  {
    "title": "Structures, enums, unions and typedef",
    "overview": "An array holds values of one type. A record may need different kinds of information, such as a student's name and score. A struct groups these fields together. Once that idea is familiar, we will introduce named states, type aliases and unions.",
    "goals": [
      "Declare and initialize records",
      "Use arrays and pointers to structures",
      "Choose enums, typedefs and unions"
    ],
    "topics": [
      {
        "title": "Structure fields",
        "body": "A **structure** groups named pieces of data called **fields**. The definition describes the shape of a record. `struct Student s;` creates a record with that shape. A dot selects a field, so `s.name` reaches the array for the name and `s.score` reaches the integer score. Use a word up to 19 letters followed by a score.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    struct Student {\n        char name[20];\n        int score;\n    };\n    struct Student s;\n    printf(\"Enter student name (one word) and score:\\n\");\n    if (scanf(\"%19s %d\", s.name, &s.score) != 2)\n        return 1;\n    printf(\"%s: %d\\n\", s.name, s.score);\n    return 0;\n}",
        "output": "Enter student name (one word) and score:\nMia: 95\n",
        "transcript": "Enter student name (one word) and score:\nMia 95\nMia: 95\n",
        "input": "Mia 95\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Begin the structure definition.",
          "Reserve a field of up to 19 name bytes plus its terminator.",
          "Declare an int score field.",
          "End the definition with a semicolon.",
          "Create one student record named s.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read a bounded name into the array and a score into the int field.",
          "Exit main with an error status on this path.",
          "Print both fields from the same record.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Arrays of records",
        "body": "An array of structures stores several records. The index identifies the record and the dot identifies its field. In the sample, best starts at index 0 for Mia. Noah's 95 replaces Mia's 85 at index 1. Aya's 95 ties, so the comparison `95 > 95` is false and Noah remains best.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    struct Student {\n        char name[20];\n        int score;\n    };\n    struct Student group[3];\n    printf(\"Enter three names and scores:\\n\");\n    for (int i = 0; i < 3; i++) {\n        if (scanf(\"%19s %d\", group[i].name, &group[i].score) != 2)\n            return 1;\n    }\n    int best = 0;\n    for (int i = 1; i < 3; i++)\n        if (group[i].score > group[best].score)\n            best = i;\n    printf(\"%s: %d\\n\", group[best].name, group[best].score);\n    return 0;\n}",
        "output": "Enter three names and scores:\nNoah: 95\n",
        "transcript": "Enter three names and scores:\nMia 85 Noah 95 Aya 95\nNoah: 95\n",
        "input": "Mia 85 Noah 95 Aya 95\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Define the fields shared by all student records.",
          "Reserve a 20-byte name array in each record.",
          "Give each record its own score.",
          "Close the structure definition.",
          "Create an array of three records.",
          "Print the prompt so the person running the example knows what to enter.",
          "Select each record by its zero-based index.",
          "Read the name and score into the selected record.",
          "Exit main with an error status on this path.",
          "Finish the input loop after three records.",
          "Start with the first record as the best.",
          "Compare the remaining two records.",
          "Require a strict improvement, so a tie keeps the earlier record.",
          "Save the index of the newly best student.",
          "Print the name and score from the same winning index.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Pointers and nested structures",
        "body": "A structure can contain another structure. The task's `due` field is a date containing `month` and `day`. A pointer can access a field with `p->due`, which means `(*p).due`. From that date use a dot again. The sample fills the fields with ID 7, month 1 and day 13.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    struct Date {\n        int month, day;\n    };\n    struct Task {\n        int id;\n        struct Date due;\n    };\n    struct Task task;\n    printf(\"Enter task ID, month and day:\\n\");\n    if (scanf(\"%d %d %d\", &task.id, &task.due.month, &task.due.day) != 3)\n        return 1;\n    struct Task *p = &task;\n    printf(\"Task %d: %d/%d\\n\", p->id, p->due.month, p->due.day);\n    return 0;\n}",
        "output": "Enter task ID, month and day:\nTask 7: 1/13\n",
        "transcript": "Enter task ID, month and day:\n7 1 13\nTask 7: 1/13\n",
        "input": "7 1 13\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Begin a date structure.",
          "Give each date a month and day.",
          "Finish defining the date shape.",
          "Begin a task structure.",
          "Give the task its own ID.",
          "Store a complete date inside the task.",
          "Finish defining the task shape.",
          "Create one task with space for all its fields.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read the outer ID and both fields of the nested date.",
          "Exit main with an error status on this path.",
          "Point p at the task.",
          "Use the pointer to reach the task, then select the date fields.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Enums and aliases",
        "body": "An **enumeration** gives meaningful names to integer choices. With no explicit values here, READY is 0, RUNNING is 1 and DONE is 2. `typedef` gives this enum type the name `State`. The guard checks that the input is a listed choice before constructing the `State` value.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    typedef enum { READY, RUNNING, DONE } State;\n    int choice;\n    printf(\"Enter state (0=READY, 1=RUNNING, 2=DONE):\\n\");\n    if (scanf(\"%d\", &choice) != 1 || choice < 0 || choice > 2)\n        return 1;\n    State current = (State)choice;\n    printf(\"Done: %d\\n\", current == DONE);\n    return 0;\n}",
        "output": "Enter state (0=READY, 1=RUNNING, 2=DONE):\nDone: 1\n",
        "transcript": "Enter state (0=READY, 1=RUNNING, 2=DONE):\n2\nDone: 1\n",
        "input": "2\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Give 0, 1 and 2 names and name the enum type State.",
          "Read the menu integer into a temporary int.",
          "Print the prompt so the person running the example knows what to enter.",
          "Require a matching integer and one of the three defined values.",
          "Exit main with an error status on this path.",
          "Convert the checked numeric choice to State.",
          "Compare the current state with DONE and print 1 for the sample.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Unions and padding",
        "body": "A **union** reserves shared storage for its members. A common design pairs a union with a separate enum field that records the member currently in use. In a structure, members have their own storage. The compiler may add **padding**, unused bytes that satisfy alignment rules. Use `sizeof` to measure the whole structure."
      }
    ],
    "mistakes": [
      "Using . on a pointer rather than ->.",
      "Treating unrelated union members as simultaneously stored.",
      "Comparing structures with == rather than individual fields."
    ],
    "challenge": "Store three student records and display the highest scorer; keep the first if tied.",
    "practice": [
      "lp-12-1",
      "lp-12-2",
      "csit122-roster"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: C structures",
        "url": "https://www.w3schools.com/c/c_structs.php"
      },
      {
        "title": "W3Schools: C enumerations",
        "url": "https://www.w3schools.com/c/c_enums.php"
      }
    ]
  },
  {
    "title": "Recursion and function pointers",
    "overview": "Some problems become easier when a function calls itself with a smaller input. That is recursion. You already know ordinary function calls and pointers; use those foundations to understand recursion first, then learn how a pointer can refer to a function.",
    "goals": [
      "Identify base case and recursive step",
      "Trace recursive calls",
      "Use compatible function pointers"
    ],
    "topics": [
      {
        "title": "Base and recursive cases",
        "body": "A **recursive function** calls itself. The **base case** can return immediately. This example returns 1 at 0 or 1. For larger values, the **recursive case** multiplies n by the answer for n - 1. Each call gets closer to the base case. Input is limited to 0 through 20 so the factorial fits in `long long`.",
        "code": "#include <stdio.h>\nlong long factorial(int n) {\n    if (n <= 1)\n        return 1;\n    return n * factorial(n - 1);\n}\nint main(void) {\n    int n;\n    printf(\"Enter an integer from 0 to 20:\\n\");\n    if (scanf(\"%d\", &n) != 1 || n < 0 || n > 20)\n        return 1;\n    printf(\"%lld\\n\", factorial(n));\n    return 0;\n}",
        "output": "Enter an integer from 0 to 20:\n120\n",
        "transcript": "Enter an integer from 0 to 20:\n5\n120\n",
        "input": "5\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Start one factorial call with its own n.",
          "Check for the base cases n equal to 0 or 1.",
          "Return 1 directly to the waiting caller.",
          "Call factorial with n - 1, then multiply the returned value by n.",
          "End the function body.",
          "Begin main, the starting function for this program.",
          "Reserve the initial argument.",
          "Print the prompt so the person running the example knows what to enter.",
          "Require a successful read and an integer from 0 through 20.",
          "Exit main with an error status on this path.",
          "Wait for factorial(5) to return 120 and print it.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "The call stack",
        "body": "The **call stack** keeps track of unfinished calls and their local values. Follow the calls `factorial(3) → factorial(2) → factorial(1)`. Then follow the returns `1 → 2 × 1 = 2 → 3 × 2 = 6`. Every time a call returns, its caller resumes its own multiplication. For the worked input 5, the returned values are 1, 2, 6, 24 and 120."
      },
      {
        "title": "Function pointers",
        "body": "A **function pointer** refers to a function. Read `int (*operation)(int, int)` as a pointer to a function with two int parameters and an int result. In the first call it points to `add`, so 4 and 5 give 9. After reassignment it points to `multiply`, so the same inputs give 20. Use small integers so both results fit.",
        "code": "#include <stdio.h>\nint add(int a, int b) {\n    return a + b;\n}\nint multiply(int a, int b) {\n    return a * b;\n}\nint main(void) {\n    int a, b;\n    printf(\"Enter two small integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2)\n        return 1;\n    int (*operation)(int, int) = add;\n    printf(\"%d\\n\", operation(a, b));\n    operation = multiply;\n    printf(\"%d\\n\", operation(a, b));\n    return 0;\n}",
        "output": "Enter two small integers:\n9\n20\n",
        "transcript": "Enter two small integers:\n4 5\n9\n20\n",
        "input": "4 5\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Define a function compatible with the operation pointer.",
          "Return the sum of the arguments.",
          "End the function body.",
          "Define a second function with the same signature.",
          "Return the product of the arguments.",
          "End the function body.",
          "Begin main, the starting function for this program.",
          "Reserve two inputs to pass to both functions.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read a and b and check that scanf assigned both values.",
          "Exit main with an error status on this path.",
          "Initialize the function pointer with add.",
          "Call through the pointer. add returns 9 for 4 and 5.",
          "Retarget the pointer to multiply.",
          "Call through the pointer again. multiply returns 20.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Callbacks",
        "body": "A **callback** is a function you give to another function so it can call it when needed. For instance, qsort uses a small comparing function to decide which item should come first. The callback's input and result types must match what the receiving function expects."
      }
    ],
    "mistakes": [
      "Missing a base case.",
      "Recursing without reducing the problem.",
      "Calling an incompatible function pointer."
    ],
    "challenge": "Write a recursive sum of integers 1 through N, then compare a for-loop solution.",
    "practice": [
      "lp-13-1",
      "lp-13-2"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: Recursion in C",
        "url": "https://www.w3schools.com/c/c_functions_recursion.php"
      }
    ]
  },
  {
    "title": "Dynamic memory management",
    "overview": "An ordinary array has a fixed size in many of our examples. Sometimes the number of values is only known when a person enters it. Dynamic memory allocation lets you request storage during a run. You already know pointers; now learn how to request, use and release memory responsibly.",
    "goals": [
      "Allocate and check memory",
      "Resize safely",
      "Avoid leaks, dangling pointers and out-of-bounds access"
    ],
    "topics": [
      {
        "title": "Storage duration",
        "body": "**Storage duration** describes how long storage for an object exists. Local variables usually live until execution leaves their block. An **allocation** is storage you request during a run. It remains available until released with `free`, even if a variable holding its address has a shorter lifetime."
      },
      {
        "title": "Malloc and calloc",
        "body": "`malloc` accepts a **byte count**. Here n is an **element count**, so `n * sizeof *scores` converts it to the bytes needed for n ints. For n = 4, that means four times the size of one int. `calloc(n, sizeof *scores)` accepts the count and element size separately and clears the allocated bytes to zero. Check the pointer before indexing. The sample fills indices 0 through 3, then prints the first and last values.",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    size_t n;\n    printf(\"Enter count (1 to 100):\\n\");\n    if (scanf(\"%zu\", &n) != 1)\n        return 1;\n    if (n < 1 || n > 100)\n        return 1;\n    int *scores = malloc(n * sizeof *scores);\n    if (!scores)\n        return 1;\n    for (size_t i = 0; i < n; i++)\n        scores[i] = (int)(i + 1);\n    printf(\"%d %d\\n\", scores[0], scores[n - 1]);\n    free(scores);\n    return 0;\n}",
        "output": "Enter count (1 to 100):\n1 4\n",
        "transcript": "Enter count (1 to 100):\n4\n1 4\n",
        "input": "4\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Declare the standard utilities used in this example.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve the unsigned element count.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read a size_t using %zu.",
          "Exit main with an error status on this path.",
          "Require a count from 1 through 100.",
          "Exit main with an error status on this path.",
          "Multiply the number of elements by the size of one int to request bytes.",
          "Check for a null pointer before writing into the allocation.",
          "Exit main with an error status on this path.",
          "Visit each valid index.",
          "Store 1 at index 0, up to n at index n - 1.",
          "Read the first and last elements to print 1 4.",
          "Release the allocation after its last use.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Realloc without losing the old pointer",
        "body": "`realloc` requests a new byte count and may move the allocation. Store its return in a temporary pointer. If it fails for a nonzero new size, the old address still identifies the original allocation and this example frees it before exiting. If it succeeds, use the returned pointer and fill the new slot. The existing two values survive, and the new slot takes 9.",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int first, second, third;\n    printf(\"Enter three integers:\\n\");\n    if (scanf(\"%d %d %d\", &first, &second, &third) != 3)\n        return 1;\n    int *a = malloc(2 * sizeof *a);\n    if (!a)\n        return 1;\n    a[0] = first;\n    a[1] = second;\n    int *b = realloc(a, 3 * sizeof *a);\n    if (!b) {\n        free(a);\n        return 1;\n    }\n    a = b;\n    a[2] = third;\n    printf(\"%d %d %d\\n\", a[0], a[1], a[2]);\n    free(a);\n    return 0;\n}",
        "output": "Enter three integers:\n7 8 9\n",
        "transcript": "Enter three integers:\n7 8 9\n7 8 9\n",
        "input": "7 8 9\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Declare the standard utilities used in this example.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve the three input values.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read first and second and third and check that scanf assigned all requested values.",
          "Exit main with an error status on this path.",
          "Request room for two ints.",
          "Check whether the initial allocation failed.",
          "Exit main with an error status on this path.",
          "Store the first value at index 0.",
          "Store the second value at index 1.",
          "Request room for three ints and save the result in a separate pointer.",
          "Handle allocation failure while a still points to the original allocation.",
          "Free the original allocation on failure.",
          "Exit main with an error status on this path.",
          "End the failure branch.",
          "Use the pointer returned by successful realloc.",
          "Initialize the new slot at index 2.",
          "Print the two retained values and the new third value.",
          "Free the current allocation.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Release and validate",
        "body": "Use `free` once on each successful allocation after its last use. `free(NULL)` is safe. A **leak** happens when the program loses the last address it can use to free an allocation. Validate the count before multiplying by the element size. For a general size_t count, require `count <= SIZE_MAX / sizeof element` before the multiplication. The course examples use small bounds."
      }
    ],
    "mistakes": [
      "Dereferencing before checking allocation.",
      "Overwriting the original pointer with failed realloc.",
      "Using freed storage or exceeding allocation bounds."
    ],
    "challenge": "Read a score count and allocate an array, calculate the average and free the array.",
    "practice": [
      "lp-14-1",
      "lp-14-2"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: C memory management",
        "url": "https://www.w3schools.com/c/c_memory_management.php"
      },
      {
        "title": "cppreference: malloc",
        "url": "https://en.cppreference.com/c/memory/malloc"
      }
    ]
  },
  {
    "title": "Working with files",
    "overview": "So far, the programs you ran mostly received input and showed output on a terminal. Files allow a program to read and write information such as a short note or saved scores. Learn the steps: open the file, use it, check for errors and close it.",
    "goals": [
      "Open files safely",
      "Read and write text",
      "Understand append, EOF and runtime storage"
    ],
    "topics": [
      {
        "title": "Open, write and close",
        "body": "A **stream** is a channel a program reads from or writes to. `fopen` returns a `FILE *` for that channel, or NULL if opening fails. Mode `r` reads an existing file, `w` creates or replaces a file, and `a` adds at the end. Use `fputs` to write text and `fclose` to finish. Use a short note, up to 78 bytes before Enter, for this example.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char line[80];\n    printf(\"Enter a short note:\\n\");\n    if (!fgets(line, sizeof line, stdin))\n        return 1;\n    FILE *file = fopen(\"notes.txt\", \"w\");\n    if (!file) {\n        puts(\"Could not open file\");\n        return 1;\n    }\n    fputs(line, file);\n    if (fclose(file) != 0)\n        return 1;\n    puts(\"Saved\");\n    return 0;\n}",
        "output": "Enter a short note:\nSaved\n",
        "transcript": "Enter a short note:\nHello from C\nSaved\n",
        "input": "Hello from C\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Allocate the buffer for the note.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read a short line from standard input before touching the file.",
          "Exit main with an error status on this path.",
          "Open notes.txt for writing, replacing its former contents if present.",
          "Check whether opening failed.",
          "Print the file-open diagnostic.",
          "Exit main with an error status on this path.",
          "End the open-failure branch.",
          "Write the note to the file stream.",
          "Close the stream and check whether closing failed.",
          "Exit main with an error status on this path.",
          "Confirm the example finished writing.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Read a bounded line",
        "body": "A **buffer** holds what `fgets` reads, including a newline when it fits. The loop writes each returned chunk to stdout. At end-of-file, `fgets` returns NULL and the loop ends. `ferror` reports a read failure. For this example, type a short line up to 78 bytes before Enter.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char input[80];\n    printf(\"Enter a line to save and read:\\n\");\n    if (!fgets(input, sizeof input, stdin))\n        return 1;\n    FILE *file = fopen(\"notes.txt\", \"w\");\n    if (!file)\n        return 1;\n    fputs(input, file);\n    fclose(file);\n    file = fopen(\"notes.txt\", \"r\");\n    if (!file)\n        return 1;\n    char line[80];\n    while (fgets(line, sizeof line, file))\n        fputs(line, stdout);\n    if (ferror(file)) {\n        fclose(file);\n        return 1;\n    }\n    fclose(file);\n    return 0;\n}",
        "output": "Enter a line to save and read:\nC is useful\n",
        "transcript": "Enter a line to save and read:\nC is useful\nC is useful\n",
        "input": "C is useful\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve a buffer for the typed line.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read the typed text, keeping any newline that fits.",
          "Exit main with an error status on this path.",
          "Create or replace notes.txt for writing.",
          "Check whether the writing stream opened.",
          "Exit main with an error status on this path.",
          "Write the input to the file.",
          "Close the writing stream before reopening.",
          "Open the saved file for reading.",
          "Check whether the reading stream opened.",
          "Exit main with an error status on this path.",
          "Reserve the buffer for file input.",
          "Read chunks while the file supplies data.",
          "Write each chunk to standard output.",
          "Distinguish a read error from reaching the end of the file.",
          "Close the reading stream on the error path.",
          "Exit main with an error status on this path.",
          "End the error branch.",
          "Close the reading stream on the successful path.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Formatted data",
        "body": "`fprintf` uses a format to write text to an open file. `fscanf` uses a format to read values from one. For example, `fprintf(file, \"%d\\n\", score)` writes one integer, while `fscanf(file, \"%d\", &score)` returns 1 when it reads and assigns one integer. For keys or names, use a field width that leaves room for the string terminator."
      },
      {
        "title": "Runtime storage",
        "body": "The browser runner uses temporary file storage for a run. The example can create a file, write a note and read it back during that run. Use a local C compiler if you want the file to remain after the program exits."
      }
    ],
    "mistakes": [
      "Using w instead of a when preserving records.",
      "Ignoring a NULL file pointer.",
      "Processing a failed read."
    ],
    "challenge": "Write two scores to a text file and read them back in one run.",
    "practice": [
      "lp-15-1"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: C file handling",
        "url": "https://www.w3schools.com/c/c_files.php"
      },
      {
        "title": "cppreference: fgets",
        "url": "https://en.cppreference.com/c/io/fgets"
      }
    ]
  },
  {
    "title": "Debugging and input validation",
    "overview": "Even carefully written programs can fail. Sometimes the code cannot be built; sometimes a program runs but gives the wrong answer. Learn to recognize the type of failure, test small inputs, and find the first point where the result differs from your expectation.",
    "goals": [
      "Understand compiler and runtime errors",
      "Check input conversion and bounds",
      "Trace and test programs"
    ],
    "topics": [
      {
        "title": "Read the first error",
        "body": "Read the first diagnostic before fixing the rest. A **compile error** reports source that could not be translated. A **link error** can report a missing definition when the compiled pieces come together. A **runtime error** happens after starting the program. A **logic error** produces an unexpected answer. Start with one small input whose answer you can predict."
      },
      {
        "title": "Check scanf",
        "body": "`scanf` returns the number of assignments it made, or `EOF` if input ends or fails before the first assignment. The `||` here checks failure first and only reads `age` after a successful assignment. The value 18 can be assigned from `18years`, leaving `years` unread. Also, `%d` cannot safely detect an integer that is too large for `int`: a conversion whose result is unrepresentable has undefined behavior. Use the next example for an entire line of unchecked text.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int age;\n    printf(\"Enter age: \");\n    if (scanf(\"%d\", &age) != 1 || age < 0) {\n        puts(\"Invalid age\");\n        return 1;\n    }\n    printf(\"Age: %d\\n\", age);\n    return 0;\n}",
        "output": "Enter age: Age: 18\n",
        "transcript": "Enter age: 18\nAge: 18\n",
        "input": "18\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve the int for the matched age.",
          "Print the prompt so the person running the example knows what to enter.",
          "Check assignment first. Only compare age with zero if it was assigned.",
          "Print the error message for an input that failed one of the checks.",
          "Exit main with an error status on this path.",
          "End the rejection branch.",
          "Print the accepted number, 18 for the sample.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Recover from invalid text",
        "body": "A full-line check first reads a complete line and rejects input that exceeds the buffer or contains an embedded NUL byte. This example accepts up to 79 bytes before the newline, including surrounding whitespace. Next, the conversion finds a decimal number and leaves an end pointer. Check for digits, the `int` range and trailing text. On a local compiler, `strtol` and `errno` also catch `long` overflow. CodeZario’s browser compiler uses the marked `strtoll` branch because its `long long` range is wider than `int` and its compiler has trouble with `errno`. The lines starting with `#` choose one branch at build time. In Practice, try 42, spaces around -7, a blank line, 12abc, or more than 79 bytes.",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\n#include <ctype.h>\n#include <limits.h>\n\nint main(void) {\n    char line[80];\n    size_t used = 0;\n    int ch, tooLong = 0, hasNul = 0;\n    printf(\"Enter an integer:\\n\");\n    while ((ch = getchar()) != '\\n' && ch != EOF) {\n        if (ch == '\\0')\n            hasNul = 1;\n        if (used < sizeof line - 1)\n            line[used++] = (char)ch;\n        else\n            tooLong = 1;\n    }\n    if (ferror(stdin) || tooLong || hasNul) {\n        puts(\"Invalid line\");\n        return 1;\n    }\n    line[used] = '\\0';\n\n    char *end;\n#if defined(__wasm__)\n    /* The browser toolchain cannot compile a direct errno access. */\n    _Static_assert(LLONG_MIN < INT_MIN && LLONG_MAX > INT_MAX,\n                   \"This branch requires long long wider than int\");\n    long long n = strtoll(line, &end, 10);\n    int invalidRange = n < INT_MIN || n > INT_MAX;\n#else\n    errno = 0;\n    long n = strtol(line, &end, 10);\n    int invalidRange = errno == ERANGE || n < INT_MIN || n > INT_MAX;\n#endif\n    if (end == line || invalidRange) {\n        puts(\"Invalid number\");\n        return 1;\n    }\n    while (isspace((unsigned char)*end))\n        end++;\n    if (*end != '\\0') {\n        puts(\"Extra characters\");\n        return 1;\n    }\n    printf(\"%d\\n\", (int)n);\n    return 0;\n}",
        "output": "Enter an integer:\n42\n",
        "transcript": "Enter an integer:\n42\n42\n",
        "input": "42\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Declare the standard utilities used in this example.",
          "Provide errno and the range error code ERANGE.",
          "Declare tools for classifying or converting characters.",
          "Provide the smallest and largest values an int can store.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve room for 79 input bytes followed by a terminator.",
          "Track how many bytes fit into the buffer.",
          "Use int for getchar's result so it can represent EOF. Start both rejection flags clear.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read to a newline or EOF. Keep reading even after the buffer fills.",
          "Recognize an embedded NUL byte.",
          "Remember that the input cannot be treated as one C string.",
          "Check for room while reserving one byte for the terminator.",
          "Store the byte and advance the stored count.",
          "Handle a byte beyond the permitted length.",
          "Remember that this line cannot fit.",
          "End the byte-reading loop.",
          "Reject input that failed, exceeded the bound or contained a NUL.",
          "Print the line-level error.",
          "Exit main with an error status on this path.",
          "End line-level validation.",
          "Terminate the stored byte sequence as a C string.",
          "Leave a blank line to separate the sections.",
          "Reserve a pointer for the first byte after the parsed number.",
          "Choose the following block when building for the browser's WebAssembly target.",
          "Record the reason this branch uses a different conversion.",
          "Verify at compile time that both long long limits exceed the int range in magnitude.",
          "Provide the diagnostic if the range requirement fails.",
          "Parse decimal text into the wider type. Overflow here produces a value outside int range.",
          "Flag results outside the requested int range.",
          "Use the standard errno-based branch on local builds.",
          "Clear the error indicator before conversion.",
          "Parse the signed decimal integer as long and obtain its endpoint.",
          "Flag conversion overflow or a value outside the int range.",
          "Finish choosing the conversion code.",
          "Require at least one digit and a result within the valid range.",
          "Print the number-level error.",
          "Exit main with an error status on this path.",
          "End the number-level validation branch.",
          "Allow whitespace after the number, with a safe isspace argument.",
          "Move past one whitespace byte.",
          "Check that no non-whitespace text follows.",
          "Report trailing text such as abc after 12.",
          "Exit main with an error status on this path.",
          "End the trailing-text check.",
          "Convert the checked long to int and print it.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Trace values and remove debugging output",
        "body": "Add temporary `printf` lines to record a value after a step or during each iteration. Predict the values first. Investigate the first line where the trace differs, then remove the temporary output before grading. For example, trace the total after each addition when the inputs include a zero and a negative number."
      },
      {
        "title": "Undefined behavior",
        "body": "Some mistakes have no reliable result in C, even if the program sometimes seems to work. Examples are dividing by zero, indexing outside an array, signed integer overflow, or using a pointer to memory that has been released. A compiler's warnings or sanitizer tools can help you spot mistakes."
      }
    ],
    "mistakes": [
      "Checking only whether the code compiles.",
      "Ignoring compiler diagnostic order.",
      "Looping forever on failed conversion."
    ],
    "challenge": "Adapt the full-line integer example to accept only positive int values. Check 8, 0, -1, 8x, a blank line, and an overlong line that begins with 8.",
    "practice": [
      "4-2",
      "4-3",
      "3-6",
      "finals-3"
    ],
    "resourceLinks": [
      {
        "title": "cppreference: scanf",
        "url": "https://en.cppreference.com/c/io/fscanf"
      },
      {
        "title": "cppreference: strtol",
        "url": "https://en.cppreference.com/c/string/byte/strtol"
      }
    ]
  },
  {
    "title": "Preprocessor and organizing C programs",
    "overview": "One short C file is manageable, but a larger application becomes hard to maintain if every instruction is placed in one function. Learn how declarations, headers and the preprocessor organize C source, and how to separate pieces without losing track of their definitions.",
    "goals": [
      "Use macros and include guards",
      "Understand declaration versus definition",
      "Recognize scope, static and extern"
    ],
    "topics": [
      {
        "title": "Macros",
        "body": "The **preprocessor** handles directives such as `#include` and `#define` before compilation. A **macro** replaces a name or call with source tokens. `DOUBLE_VALUE(a + b)` expands to `((a + b) + (a + b))`. With 3 and 2, it prints 10. The parameter occurs twice, so put expressions with side effects, such as `a++`, in a statement before using the macro.",
        "code": "#include <stdio.h>\n#define DOUBLE_VALUE(x) ((x) + (x))\nint main(void) {\n    int a, b;\n    printf(\"Enter two small integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2)\n        return 1;\n    printf(\"%d\\n\", DOUBLE_VALUE(a + b));\n    return 0;\n}",
        "output": "Enter two small integers:\n10\n",
        "transcript": "Enter two small integers:\n3 2\n10\n",
        "input": "3 2\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Define a replacement that adds two copies of the parenthesized argument.",
          "Begin main, the starting function for this program.",
          "Reserve two small integers.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read a and b and check that scanf assigned both values.",
          "Exit main with an error status on this path.",
          "Expand a + b twice and print the total, 10 for 3 and 2.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Header guards",
        "body": "A header can supply a declaration to several source files. A **header guard** surrounds its contents with `#ifndef`, `#define` and `#endif`. The first include defines a distinct guard name so a second include in the same source file skips the guarded section."
      },
      {
        "title": "Separate source files",
        "body": "Optional local example. Save `scores.h`, `scores.c` and `main.c` in the same folder. The header declares `add_scores`, `scores.c` defines it, and `main.c` calls it. In your local terminal, run `gcc -std=c11 -Wall -Wextra -Wpedantic main.c scores.c -o scores && ./scores`. It prints `13`. CodeZario Practice runs a single C source tab at a time, so use a local compiler for this linked example.",
        "localExample": {
          "files": [
            {
              "name": "scores.h",
              "code": "#ifndef SCORES_H\n#define SCORES_H\n\nint add_scores(int first, int second);\n\n#endif",
              "lineNotes": [
                "Check whether this source file has already included the header.",
                "Set the guard name.",
                "Separate the guard from the declaration.",
                "Declare the helper and its two integer parameters.",
                "Separate the declaration from the end of the guard.",
                "End the guarded section."
              ]
            },
            {
              "name": "scores.c",
              "code": "#include \"scores.h\"\n\nint add_scores(int first, int second) {\n    return first + second;\n}",
              "lineNotes": [
                "Bring in the function's declaration so C can check its definition.",
                "Separate the include from the definition.",
                "Define the helper declared in scores.h.",
                "Return the sum of the two arguments.",
                "Close the helper."
              ]
            },
            {
              "name": "main.c",
              "code": "#include <stdio.h>\n#include \"scores.h\"\n\nint main(void) {\n    printf(\"%d\\n\", add_scores(8, 5));\n    return 0;\n}",
              "lineNotes": [
                "Declare printf.",
                "Include the add_scores declaration.",
                "Separate the includes from the function.",
                "Begin main.",
                "Call add_scores with 8 and 5 and print 13.",
                "Finish successfully.",
                "Close main."
              ]
            }
          ],
          "command": "gcc -std=c11 -Wall -Wextra -Wpedantic main.c scores.c -o scores && ./scores",
          "output": "13\n"
        }
      },
      {
        "title": "Storage and scope",
        "body": "**Scope** tells you where a name can be used. **Lifetime** tells you how long its stored value exists. A `static` local keeps its value between calls, while its name is available only inside the block. Here the two calls return 1 and 2. At file level, `static` can limit a name to that file. `extern` can declare a name whose definition is supplied elsewhere.",
        "code": "#include <stdio.h>\nint countCall(void) {\n    static int calls = 0;\n    return ++calls;\n}\nint main(void) {\n    int n;\n    printf(\"Enter number of calls (1 to 10):\\n\");\n    if (scanf(\"%d\", &n) != 1 || n < 1 || n > 10)\n        return 1;\n    for (int i = 0; i < n; i++)\n        printf(\"%d\\n\", countCall());\n    return 0;\n}",
        "output": "Enter number of calls (1 to 10):\n1\n2\n",
        "transcript": "Enter number of calls (1 to 10):\n2\n1\n2\n",
        "input": "2\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Define a function that returns the call count.",
          "Initialize the persistent local counter once.",
          "Increment the counter before returning its current value.",
          "End the function body.",
          "Begin main, the starting function for this program.",
          "Reserve the requested number of calls.",
          "Print the prompt so the person running the example knows what to enter.",
          "Require an integer from 1 to 10.",
          "Exit main with an error status on this path.",
          "Call the helper once per iteration.",
          "Print the new counter value on each call.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Command-line arguments",
        "body": "Optional local example. **Arguments** are strings passed when a program starts. `argc` is the number of argument strings, including the program name in the usual terminal run. `argv[1]` is the first user argument when `argc > 1`. After saving and compiling `greet.c`, run `./greet Mia`. The program prints `Hello, Mia`. Practice uses input typed after the program starts.",
        "localExample": {
          "files": [
            {
              "name": "greet.c",
              "code": "#include <stdio.h>\n\nint main(int argc, char *argv[]) {\n    if (argc < 2) {\n        puts(\"Usage: greet NAME\");\n        return 1;\n    }\n    printf(\"Hello, %s\\n\", argv[1]);\n    return 0;\n}",
              "lineNotes": [
                "Declare printf and puts.",
                "Separate the include from the function.",
                "Receive the number of startup strings and the array of strings.",
                "Check whether there is a string after the program name.",
                "Tell the user how to supply a name.",
                "Stop with an error status.",
                "End the missing-argument branch.",
                "Print the first user-supplied argument.",
                "Finish successfully.",
                "Close main."
              ]
            }
          ],
          "command": "gcc -std=c11 -Wall -Wextra -Wpedantic greet.c -o greet && ./greet Mia",
          "output": "Hello, Mia\n"
        }
      }
    ],
    "mistakes": [
      "Defining duplicate main symbols in a linked project.",
      "Using a macro with i++ as an argument.",
      "Confusing scope and lifetime."
    ],
    "challenge": "Try the static counter with 1 and 3 calls in Practice. Optional local follow-up: compile and run the three-file score example and change the two arguments passed to add_scores.",
    "practice": [
      "lp-17-1"
    ],
    "resourceLinks": [
      {
        "title": "cppreference: Macro replacement",
        "url": "https://en.cppreference.com/c/preprocessor/replace"
      },
      {
        "title": "cppreference: main and command-line arguments",
        "url": "https://en.cppreference.com/c/language/main_function"
      }
    ]
  },
  {
    "title": "Bitwise operators and fixed-width integers",
    "overview": "Computers represent numbers using bits, which can each hold a zero or a one. Bitwise operations let a program work with individual bits rather than only the whole number. Start with small unsigned values, then explore shifts, masks and fixed-width integer types.",
    "goals": [
      "Use AND, OR, XOR, complement",
      "Understand shift counts and masks",
      "Use fixed-width integers"
    ],
    "topics": [
      {
        "title": "Bitwise operations",
        "body": "Bits are binary digits. From the right, the first three place values are 1, 2 and 4. Thus 5 is `101` (4 + 1) and 3 is `011` (2 + 1). `&` keeps positions set in both, giving `001` or 1. `|` keeps positions set in at least one, giving `111` or 7. `^` keeps differing positions, giving `110` or 6. `~` flips every bit in the promoted integer type. These examples use unsigned values.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    unsigned int a, b;\n    printf(\"Enter two nonnegative integers:\\n\");\n    if (scanf(\"%u %u\", &a, &b) != 2)\n        return 1;\n    printf(\"AND: %u\\nOR: %u\\nXOR: %u\\n\", a & b, a | b, a ^ b);\n    return 0;\n}",
        "output": "Enter two nonnegative integers:\nAND: 1\nOR: 7\nXOR: 6\n",
        "transcript": "Enter two nonnegative integers:\n5 3\nAND: 1\nOR: 7\nXOR: 6\n",
        "input": "5 3\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve two unsigned inputs.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read a and b and check that scanf assigned both values.",
          "Exit main with an error status on this path.",
          "Apply AND, OR and XOR by bit position. Print the decimal results 1, 7 and 6.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Shifts",
        "body": "For an unsigned number, left shift moves bits toward larger place values and right shift moves bits toward smaller ones. Starting from `0101` (5), shifting left once gives `1010` (10), and shifting right once gives `0010` (2). The shift count must be nonnegative and less than the width of the promoted left operand. Use small unsigned values as you trace.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    unsigned int x;\n    printf(\"Enter a small nonnegative integer:\\n\");\n    if (scanf(\"%u\", &x) != 1)\n        return 1;\n    printf(\"%u %u\\n\", x << 1, x >> 1);\n    return 0;\n}",
        "output": "Enter a small nonnegative integer:\n10 2\n",
        "transcript": "Enter a small nonnegative integer:\n5\n10 2\n",
        "input": "5\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve one unsigned input.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read x and check that scanf assigned one value.",
          "Exit main with an error status on this path.",
          "Shift 5 left once to obtain 10 and right once to obtain 2.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Flags and masks",
        "body": "A **flag** is one bit used for an on/off state. A **mask** selects positions. For input 3, `flags` starts at `011` (READ and WRITE). `flags &= ~WRITE` clears the middle bit and leaves `001` (READ). Then `flags & READ` gives 1, so the comparison prints 1. To turn on EXECUTE, use `flags |= EXECUTE`, which would give `101`.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    enum { READ = 1u, WRITE = 2u, EXECUTE = 4u };\n    unsigned int flags;\n    printf(\"Enter flags (0 to 7; read=1, write=2, execute=4):\\n\");\n    if (scanf(\"%u\", &flags) != 1 || flags > 7)\n        return 1;\n    flags &= ~(unsigned int)WRITE;\n    printf(\"Can read: %d\\n\", (flags & READ) != 0);\n    return 0;\n}",
        "output": "Enter flags (0 to 7; read=1, write=2, execute=4):\nCan read: 1\n",
        "transcript": "Enter flags (0 to 7; read=1, write=2, execute=4):\n3\nCan read: 1\n",
        "input": "3\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Name the masks for the bit values 1, 2 and 4.",
          "Reserve an unsigned integer to hold all three flags.",
          "Print the prompt so the person running the example knows what to enter.",
          "Parse the mask and keep values from 0 through 7.",
          "Exit main with an error status on this path.",
          "Invert the WRITE mask and use AND to clear bit 1.",
          "Test the READ bit of the new mask and print 1 if it is set.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Fixed-width types",
        "body": "A **fixed-width type** such as `uint32_t` has exactly the named width where that type is provided. **Hexadecimal** digits represent groups of four bits, so eight digits can represent 32 bits. Enter up to eight hex digits with no prefix here. The `inttypes.h` macros supply format text matching the exact type on the implementation.",
        "code": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n\nint main(void) {\n    uint32_t flags;\n    printf(\"Enter a hexadecimal value (up to 8 digits):\\n\");\n    if (scanf(\"%8\" SCNx32, &flags) != 1)\n        return 1;\n    printf(\"Hex: %08\" PRIx32 \"\\n\", flags);\n    return 0;\n}",
        "output": "Enter a hexadecimal value (up to 8 digits):\nHex: 12345678\n",
        "transcript": "Enter a hexadecimal value (up to 8 digits):\n12345678\nHex: 12345678\n",
        "input": "12345678\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Provide fixed-width integer types where available.",
          "Provide input and output format macros for fixed-width integer types.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve an exact 32-bit unsigned value.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read up to eight characters with the conversion for this type.",
          "Exit main with an error status on this path.",
          "Print the value as eight hexadecimal digits, adding leading zeroes as needed.",
          "Finish main successfully.",
          "Close main."
        ]
      }
    ],
    "mistakes": [
      "Using & instead of && in logical conditions.",
      "Shifting outside the bit width.",
      "Testing flags against 1 instead of nonzero."
    ],
    "challenge": "Create three status flags and print whether each one is set.",
    "practice": [
      "lp-18-1",
      "lp-18-2",
      "lp-18-3",
      "lp-18-4",
      "lp-18-5"
    ],
    "resourceLinks": [
      {
        "title": "cppreference: C arithmetic and bitwise operators",
        "url": "https://en.cppreference.com/c/language/operator_arithmetic"
      }
    ]
  },
  {
    "title": "Searching, sorting and efficiency",
    "overview": "Suppose you have a list of numbers and need to find one or arrange all of them from smallest to largest. Search and sort algorithms give you systematic ways to do that. We will compare working on an unsorted list, a sorted list and how the amount of work grows.",
    "goals": [
      "Use linear and binary search",
      "Sort using selection sort",
      "Explain simple Big O"
    ],
    "topics": [
      {
        "title": "Linear search",
        "body": "**Linear search** checks one element at a time. In `[7, 2, 9, 2]`, the target 2 first matches at index 1, so the search returns 1 immediately. Return -1 after the loop if every element fails to match. Test a target in the last position and an absent target.",
        "code": "#include <stdio.h>\nint find(const int a[], int n, int target) {\n    for (int i = 0; i < n; i++)\n        if (a[i] == target)\n            return i;\n    return -1;\n}\nint main(void) {\n    int a[4], target;\n    printf(\"Enter four integers and a target:\\n\");\n    for (int i = 0; i < 4; i++)\n        if (scanf(\"%d\", &a[i]) != 1)\n            return 1;\n    if (scanf(\"%d\", &target) != 1)\n        return 1;\n    printf(\"%d\\n\", find(a, 4, target));\n    return 0;\n}",
        "output": "Enter four integers and a target:\n1\n",
        "transcript": "Enter four integers and a target:\n7 2 9 2 2\n1\n",
        "input": "7 2 9 2 2\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Receive the array address, length and target.",
          "Check every index until a return or the end of the array.",
          "Compare the current element against the target.",
          "Return on the first match, index 1 in the sample.",
          "Return -1 after all candidates have failed.",
          "End the function body.",
          "Begin main, the starting function for this program.",
          "Reserve the four-element array and a target variable.",
          "Print the prompt so the person running the example knows what to enter.",
          "Fill the array in order, one index per iteration.",
          "Read one element into the current slot.",
          "Exit main with an error status on this path.",
          "Read the separate target after all four elements.",
          "Exit main with an error status on this path.",
          "Call find with the array, its length and the target. Print its result.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Binary search",
        "body": "**Binary search** requires data in sorted order. The candidates lie between `lo` and `hi`, inclusive. For target 7, the first range is 0 through 4. Middle index 2 holds 5, so set lo to 3. The next middle index is 3 and holds 7. If a range becomes empty, return -1. With duplicates, this search can return any matching index.",
        "code": "#include <stdio.h>\nint search(const int a[], int n, int target) {\n    int lo = 0, hi = n - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == target)\n            return mid;\n        if (a[mid] < target)\n            lo = mid + 1;\n        else\n            hi = mid - 1;\n    }\n    return -1;\n}\nint main(void) {\n    int a[] = {1, 3, 5, 7, 9}, target;\n    printf(\"Enter target to find in 1 3 5 7 9:\\n\");\n    if (scanf(\"%d\", &target) != 1)\n        return 1;\n    printf(\"%d\\n\", search(a, 5, target));\n    return 0;\n}",
        "output": "Enter target to find in 1 3 5 7 9:\n3\n",
        "transcript": "Enter target to find in 1 3 5 7 9:\n7\n3\n",
        "input": "7\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Define a search on ascending values.",
          "Start with every index in the candidate range.",
          "Continue while at least one index remains.",
          "Find the middle index inside the current range.",
          "Compare its value with the target.",
          "Return the middle index if it matches.",
          "If the middle value is too small, discard it and everything earlier.",
          "Move the lower boundary past the middle.",
          "Handle a middle value greater than the target.",
          "Move the upper boundary before the middle.",
          "Repeat on the reduced candidate range.",
          "Report that no match remains.",
          "Close the search helper.",
          "Begin main, the starting function for this program.",
          "Initialize the ascending array and reserve the input target.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read the target for this run.",
          "Exit main with an error status on this path.",
          "Call the search and print 3 for target 7.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Selection sort",
        "body": "**Selection sort** fills the next position by picking the smallest value in the remaining suffix. For `[5, 2, 9, 1]`, pass 0 finds 1 at index 3 and swaps to `[1, 2, 9, 5]`. Pass 1 leaves 2 in place. Pass 2 swaps 9 and 5, giving `[1, 2, 5, 9]`. After each pass, the prefix is sorted and contains the smallest values.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a[4];\n    printf(\"Enter four integers:\\n\");\n    if (scanf(\"%d %d %d %d\", &a[0], &a[1], &a[2], &a[3]) != 4)\n        return 1;\n    for (int i = 0; i < 3; i++) {\n        int min = i;\n        for (int j = i + 1; j < 4; j++)\n            if (a[j] < a[min])\n                min = j;\n        int temp = a[i];\n        a[i] = a[min];\n        a[min] = temp;\n    }\n    for (int i = 0; i < 4; i++)\n        printf(\"%d%s\", a[i], i == 3 ? \"\\n\" : \" \");\n    return 0;\n}",
        "output": "Enter four integers:\n1 2 5 9\n",
        "transcript": "Enter four integers:\n5 2 9 1\n1 2 5 9\n",
        "input": "5 2 9 1\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve four integers to sort.",
          "Print the prompt so the person running the example knows what to enter.",
          "Fill all four array slots.",
          "Exit main with an error status on this path.",
          "Place the next smallest value at positions 0, 1 and 2.",
          "Use the current position as the first candidate minimum.",
          "Scan the remainder of the unsorted suffix.",
          "Compare a candidate with the smallest one found so far.",
          "Remember the index of the new minimum.",
          "Save the current position's old value before overwriting it.",
          "Move the minimum into the current position.",
          "Place the saved value in the open slot.",
          "Advance to the next position. The sorted prefix grows by one.",
          "Visit the sorted values in order.",
          "Print a space after each value except the last, which ends the line.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Big O",
        "body": "**Big O** describes how a bound on work grows as the number of items grows. Linear search can inspect n items, so its worst-case work is O(n). Binary search cuts the candidates about in half every time, giving O(log n). Selection sort compares roughly n²/2 pairs, giving O(n²). An indexing operation takes O(1) work under this model."
      },
      {
        "title": "Library qsort",
        "body": "`qsort` takes the array, its element count, each element's byte size and a **comparator** function. The comparator receives addresses in `const void *` parameters. It converts them to pointers to the element type and returns a negative number, zero or a positive number to describe ordering. For integers, `(a > b) - (a < b)` compares without the overflow risk of `a - b`."
      }
    ],
    "mistakes": [
      "Binary-searching unsorted data.",
      "Returning before all required values have been inspected.",
      "Confusing zero-based indices with one-based positions."
    ],
    "challenge": "Sort five integers, search for a target, and test both present and absent targets.",
    "practice": [
      "lp-19-1",
      "lp-19-2",
      "finals-5"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: Binary search",
        "url": "https://www.w3schools.com/dsa/dsa_algo_binarysearch.php"
      },
      {
        "title": "W3Schools: Selection sort",
        "url": "https://www.w3schools.com/dsa/dsa_algo_selectionsort.php"
      },
      {
        "title": "cppreference: qsort",
        "url": "https://en.cppreference.com/c/algorithm/qsort"
      }
    ]
  },
  {
    "title": "Data structures and mini-projects",
    "overview": "An array or linked list is more useful when it supports the operations your program needs. A stack retrieves the most recent value, and a queue retrieves the oldest. Start with these simple behaviors, then use what you learned about arrays, structures and pointers to build a small project.",
    "goals": [
      "Understand stacks, queues and linked lists",
      "Recognize trees and hash tables",
      "Plan a complete C project"
    ],
    "topics": [
      {
        "title": "Stack: last in, first out",
        "body": "A **stack** removes the newest item first. **Push** adds an item and **pop** removes an item. `size` starts at 0. Pushing 10 writes index 0, and pushing 20 writes index 1. The example decrements size to 1 before popping index 1, leaving 10 still in the stack. A general stack checks capacity before each push and checks size before each pop.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int stack[5], size = 0;\n    int a, b;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2)\n        return 1;\n    stack[size++] = a;\n    stack[size++] = b;\n    if (size > 0)\n        printf(\"Pop: %d\\n\", stack[--size]);\n    printf(\"Remaining: %d\\n\", size);\n    return 0;\n}",
        "output": "Enter two integers:\nPop: 20\nRemaining: 1\n",
        "transcript": "Enter two integers:\n10 20\nPop: 20\nRemaining: 1\n",
        "input": "10 20\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve five stack slots and mark the stack as empty.",
          "Reserve two inputs before pushing.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read a and b and check that scanf assigned both values.",
          "Exit main with an error status on this path.",
          "Write 10 at index 0, then advance size to 1.",
          "Write 20 at index 1, then advance size to 2.",
          "Check that an element is available to pop.",
          "Decrease size to 1 and print the element at index 1.",
          "Print the number of values left, one.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Queue: first in, first out",
        "body": "A **queue** removes the oldest item first. **Enqueue** adds at the tail and **dequeue** removes at the front. This example starts with three loaded values. The front visits indices 0, 1 and 2, then wraps to 0 while size falls to 0. In a queue that also enqueues during use, track the tail and capacity too.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int queue[3];\n    printf(\"Enter three integers:\\n\");\n    if (scanf(\"%d %d %d\", &queue[0], &queue[1], &queue[2]) != 3)\n        return 1;\n    int front = 0, size = 3;\n    while (size > 0) {\n        printf(\"%d\\n\", queue[front]);\n        front = (front + 1) % 3;\n        size--;\n    }\n    return 0;\n}",
        "output": "Enter three integers:\n10\n20\n30\n",
        "transcript": "Enter three integers:\n10 20 30\n10\n20\n30\n",
        "input": "10 20 30\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Reserve three slots.",
          "Print the prompt so the person running the example knows what to enter.",
          "Store the three inputs in arrival order.",
          "Exit main with an error status on this path.",
          "Set the first occupied index to 0 and the count to 3.",
          "Continue while the queue has items.",
          "Print the oldest remaining value.",
          "Advance the front and wrap to index 0 after index 2.",
          "Decrease the number of items left.",
          "Return to the size test.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Linked lists",
        "body": "A **linked list** is a chain of records called **nodes**. Each node has a value and a link to the next node. `head` points to the first node. Trace the first two insertions. After 1, `head → [1] → NULL`. After 2, `head → [2] → [1] → NULL`. Adding 3 uses the same two assignments. When removing the first node, save its next address before freeing it, then move head forward.",
        "code": "#include <stdio.h>\n#include <stdlib.h>\nstruct Node {\n    int value;\n    struct Node *next;\n};\nint main(void) {\n    struct Node *head = NULL;\n    int values[3];\n    printf(\"Enter three integers:\\n\");\n    for (int i = 0; i < 3; i++)\n        if (scanf(\"%d\", &values[i]) != 1)\n            return 1;\n    for (int i = 0; i < 3; i++) {\n        struct Node *node = malloc(sizeof *node);\n        if (!node) {\n            while (head) {\n                struct Node *next = head->next;\n                free(head);\n                head = next;\n            }\n            return 1;\n        }\n        node->value = values[i];\n        node->next = head;\n        head = node;\n    }\n    while (head) {\n        struct Node *next = head->next;\n        printf(\"%d\\n\", head->value);\n        free(head);\n        head = next;\n    }\n    return 0;\n}",
        "output": "Enter three integers:\n3\n2\n1\n",
        "transcript": "Enter three integers:\n1 2 3\n3\n2\n1\n",
        "input": "1 2 3\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Declare the standard utilities used in this example.",
          "Begin defining a list node.",
          "Store the node's integer value.",
          "Store the address of a next node, or NULL at the end.",
          "Finish the structure definition.",
          "Begin main, the starting function for this program.",
          "Start with no first node.",
          "Reserve the three integers before allocating any nodes.",
          "Print the prompt so the person running the example knows what to enter.",
          "Read all three values before building the chain.",
          "Store each input in its corresponding array slot.",
          "Exit main with an error status on this path.",
          "Create one node per value.",
          "Allocate the number of bytes needed for one complete node.",
          "Handle a failed allocation before dereferencing node.",
          "Walk the existing list to release every earlier allocation.",
          "Save the link while the current node still exists.",
          "Free the current first node.",
          "Advance to the saved address.",
          "Continue cleanup until no nodes remain.",
          "Exit main with an error status on this path.",
          "End the allocation-failure branch.",
          "Store the current input inside the new node.",
          "Link the new node to the previous head.",
          "Make the new node the first node.",
          "Repeat for the remaining input values.",
          "Visit each node from the current head.",
          "Save the next address before releasing this node.",
          "Print the first value still in the chain.",
          "Release the node whose value was printed.",
          "Move head to the next live node.",
          "Continue until head is NULL.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "Trees and hash tables",
        "body": "A **tree** is a structure where one node can lead to several child nodes. A **hash table** uses a function to pick a storage bucket for a key. Two keys that choose the same bucket cause a collision and need a way to coexist. You can explore these after you can explain how a linked list finds and removes a node."
      },
      {
        "title": "Project: score manager",
        "body": "Build a score manager one milestone at a time. First record one student using a `struct`. Then store up to 20 records in an array and implement Add and List. Add Search by exact name and Average only after the first two commands work. Finally test an empty list, a full list, duplicate names, score 0, score 100 and a missing name. Start with menu values 0 through 4, one-word names up to 19 bytes, and integer scores from 0 through 100. State your rule for duplicates, refuse adds at capacity and show a message when there are no scores to average. Use full-line validation before accepting unchecked numeric input."
      }
    ],
    "mistakes": [
      "Popping from an empty stack or queue.",
      "Losing the next pointer before freeing a node.",
      "Building the entire project before testing individual functions."
    ],
    "challenge": "Build the fixed-capacity score manager from the milestones above. Confirm an empty and a full list both work, then add file persistence or dynamic storage as an optional extension.",
    "practice": [
      "lp-20-1",
      "lp-20-2"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: Linked lists",
        "url": "https://www.w3schools.com/dsa/dsa_theory_linkedlists.php"
      }
    ]
  },
  {
    "title": "Introduction to C programming",
    "overview": "Start with a set of directions you already understand. Then see how three words in a C program become a message on the screen.",
    "goals": [
      "Explain what a program is",
      "Spot the message in a short C program",
      "Know what you’ll do in your first Practice run"
    ],
    "topics": [
      {
        "title": "What is a program?",
        "body": "Imagine showing someone how to make a sandwich. Get two slices of bread, add the filling, then put the slices together. The order matters. A **program** gives a computer instructions to follow in the same way. Writing those instructions is **programming**."
      },
      {
        "title": "What is the C language?",
        "body": "**C** is one language people use to write programs. It has a particular way to write an instruction such as “show a message.” You’ll see that instruction in the example below."
      },
      {
        "title": "Source, compiler and program",
        "body": "The instructions you write are called **code**. When you select Run in Practice, CodeZario uses a **compiler** to translate the code so it can run. **Output** is what the program writes, such as a message on the screen."
      },
      {
        "title": "Where is C used?",
        "body": "A washing machine can follow a program that checks whether the door is closed before starting. C is used in devices like these and in the software that helps computers run."
      },
      {
        "title": "Why learn C?",
        "body": "With C, you can start by displaying a message. Later you’ll store a score, make a choice and repeat an action. Those same ideas appear in many other languages."
      },
      {
        "title": "C and C++ are different languages",
        "body": "If you see the name C++, it refers to a separate programming language. This course uses C."
      },
      {
        "title": "A first look at C code",
        "body": "Look for the line with `printf`. For now, read that word as “print these words.” Find the words in quotation marks and predict what the screen will show. You can load and run the example now, or continue to Lesson 2 to write your own first program.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Welcome to C!\\n\");\n    return 0;\n}",
        "output": "Welcome to C!",
        "lineNotes": [
          "Give the program access to the tool that prints a message.",
          "Leave a blank line so the code is easier to read.",
          "Start the group of instructions the program follows.",
          "Display Welcome to C! and then start a new line.",
          "Report that the program finished normally.",
          "Close the group of instructions."
        ]
      },
      {
        "title": "What comes next?",
        "body": "Continue to Lesson 2 when you’re ready. There you’ll run a short program, change one word and run it again."
      }
    ],
    "mistakes": [
      "Start by finding the message that gets printed. You can come back to the other lines after your first run."
    ],
    "challenge": "In the first example, change just the word `Welcome` to `Hello` in your head. What would the program show?",
    "practice": [],
    "resourceLinks": [
      {
        "title": "Dennis Ritchie: The Development of the C Language",
        "url": "https://www.nokia.com/bell-labs/about/dennis-m-ritchie/chist.html"
      }
    ],
    "selfCheck": {
      "question": "In the first example, change just the word `Welcome` to `Hello` in your head. What would the program show?",
      "answer": "`Hello to C!`",
      "explanation": "`printf` writes the words inside the quotation marks. Changing those words changes the message."
    }
  },
  {
    "title": "Get started: your first C program",
    "overview": "Run one program that prints a message. Make one small edit, run it again, and look for the change in Practice output.",
    "goals": [
      "Run one C program in Practice",
      "Change the printed words and run again",
      "Read simple punctuation and tell Run code from Check code"
    ],
    "topics": [
      {
        "title": "Get your workspace ready",
        "body": "Select **Practice** to open the **editor**, the area where you can type and change code. The `main.c` tab holds your program. **Practice output** shows messages below the editor."
      },
      {
        "title": "How running a program works",
        "body": "**Run code** builds your code and runs it once. `Program exited: 0` means the program finished normally. You’ll still need to look for the message you wanted to print. In an exercise, **Check code** supplies the test inputs and compares the program’s results with the expected answers."
      },
      {
        "title": "Write and run your first program",
        "body": "Load the example into **Practice**, or type the example in an empty Practice tab. Before running, find the line that contains `CodeZario ready!` in the editor. Select **Run code**. Look for `CodeZario ready!` in **Practice output**.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"CodeZario ready!\\n\");\n    return 0;\n}",
        "output": "CodeZario ready!",
        "lineNotes": [
          "Make `printf`, the tool that prints text, available.",
          "Separate the printing tools from the start of the program.",
          "Begin the main group of instructions. The opening brace `{` marks its start.",
          "Print the words between the double quotes. `\\n` starts a new line. The semicolon `;` ends the instruction.",
          "Return 0 to say the program finished normally.",
          "The closing brace `}` marks the end of the main group."
        ]
      },
      {
        "title": "Understand the parts",
        "body": "In `printf(\"CodeZario ready!\\n\");`, the two double quotes enclose the message. The round brackets `(` and `)` enclose what you give to `printf`. The semicolon `;` ends the instruction. The curly braces `{` and `}` mark where the main group starts and ends. The rules for where these symbols go are called **syntax**."
      },
      {
        "title": "Change the printed message",
        "body": "In your first program, replace only `CodeZario ready!` with `Hello, coder!`. Keep the double quotes, `\\n` and the punctuation around them. Run it again and find your new message. Once that works, try a second `printf` line like the example below.",
        "code": "#include <stdio.h>\nint main(void) {\n    printf(\"I am learning C!\\n\");\n    printf(\"This is my second line.\\n\");\n    return 0;\n}",
        "output": "I am learning C!\nThis is my second line.",
        "lineNotes": [
          "Make the printing tools available.",
          "Begin main, the starting place for the instructions.",
          "Print the first sentence and move down one line.",
          "Print the second sentence and move down one line.",
          "Finish successfully.",
          "Close the main block."
        ]
      },
      {
        "title": "What happens without a newline?",
        "body": "`\\n` starts a new line. In the example, the first `printf` leaves the next word on the same line. Notice the space after `Hello`. Predict what the first line would look like if you removed that space.",
        "code": "#include <stdio.h>\nint main(void) {\n    printf(\"Hello \");\n    printf(\"student!\\n\");\n    printf(\"Welcome to C.\\n\");\n    return 0;\n}",
        "output": "Hello student!\nWelcome to C.",
        "lineNotes": [
          "Make printf available.",
          "Begin the program.",
          "Print Hello and a space, without moving down a line.",
          "Print student! on the same line, then add a line break.",
          "Print a new message on the next line.",
          "Finish the program normally.",
          "Close the main block."
        ]
      },
      {
        "title": "Print a percent sign",
        "body": "Inside the quotes in `printf`, C uses `%` as the start of a special printing instruction. Write two percent signs, `%%`, when you want the screen to show one `%`.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Battery: 75%%\\n\");\n    return 0;\n}",
        "output": "Battery: 75%\n",
        "lineNotes": [
          "Declare standard input, output and file tools used in this program.",
          "Leave a blank line to separate the sections.",
          "Begin main, the starting function for this program.",
          "Use %% for one displayed percent sign and end the line.",
          "Finish main successfully.",
          "Close main."
        ]
      },
      {
        "title": "If the program fails to compile",
        "body": "If the compiler can’t translate the program, read the first message in Practice output. If it says it expected `;`, look at the indicated line and the one above it. Check for the closing double quote, `)`, and `;` at the end of the `printf` line. Fix one thing and run again."
      }
    ],
    "mistakes": [
      "Pasting a complete program inside an existing program. Use an empty tab or select and replace all the starter text.",
      "Deleting a double quote or the semicolon when editing a message.",
      "Reading only the exit message. Look for the actual words your program prints."
    ],
    "challenge": "The first call prints `Hello ` and the next call prints `student!` followed by a newline. What appears on the first line?",
    "practice": [
      "lp-22-1",
      "lp-22-2",
      "lp-22-3",
      "lp-22-4",
      "lp-22-5"
    ],
    "resourceLinks": [
      {
        "title": "W3Schools: Getting started with C",
        "url": "https://www.w3schools.com/c/c_getstarted.php"
      },
      {
        "title": "W3Schools: Printing text in C",
        "url": "https://www.w3schools.com/c/c_output.php"
      }
    ],
    "selfCheck": {
      "question": "The first call prints `Hello ` and the next call prints `student!` followed by a newline. What appears on the first line?",
      "answer": "`Hello student!`",
      "explanation": "The first call leaves the cursor on the same line after a space. The next call prints `student!` and then adds a line break."
    }
  }
]);
