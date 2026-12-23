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
        "body": "**Tracing** means following the code one step at a time. If the values are 2, 4 and 6, a total starting at zero becomes 2, then 6, then 12. Write each new total on paper before running the example.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b, c, total = 0;\n    printf(\"Enter three integers:\\n\");\n    if (scanf(\"%d %d %d\", &a, &b, &c) != 3)\n        return 1;\n    total += a;\n    printf(\"After first: %d\\n\", total);\n    total += b;\n    printf(\"After second: %d\\n\", total);\n    total += c;\n    printf(\"After third: %d\\n\", total);\n    return 0;\n}",
        "input": "2 4 6\n",
        "output": "Enter three integers:\nAfter first: 2\nAfter second: 6\nAfter third: 12\n"
      },
      {
        "title": "Edge cases",
        "body": "**Edge cases** are inputs that are easy to miss: zeros, negatives, repeated numbers, the smallest allowed value and the largest allowed value. Try predicting answers before you run the code. Later, you will learn how to reject invalid input."
      }
    ],
    "mistakes": [
      "Coding before understanding the task.",
      "Only testing the sample.",
      "Skipping an instruction when tracing."
    ],
    "challenge": "Write the steps for calculating the cost of three items, then trace three test values.",
    "practice": [
      "lp-0-1",
      "lp-0-2"
    ]
  },
  {
    "title": "C syntax and program structure",
    "overview": "Now that you have seen a first program, learn what the punctuation and words mean. Then practise statements, variables, and comments one step at a time.",
    "goals": [
      "Write a complete C program",
      "Use comments, variables and constants",
      "Understand statements and blocks"
    ],
    "topics": [
      {
        "title": "Headers and main",
        "body": "**Syntax** means the rules for writing code so the computer can understand it. The program below uses the same few parts that you saw in Lesson 2. Read its line guide to see what each part does. You do not have to understand the deeper details of headers or functions before using them.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Ready!\\n\");\n    return 0;\n}",
        "output": "Ready!",
        "lineNotes": [
          "Include the printing tools. This line makes printf available. You can keep it at the top for now; we will learn headers later.",
          "A blank line makes the code easier to read. It does not give the computer a new instruction.",
          "Start the program here. main is the starting place. int means it returns a whole number when it finishes. void inside the parentheses means main receives no starting information in this example. The { opens its group of instructions.",
          "printf prints Ready!; \\n moves the next output to a new line. The semicolon ends the print instruction.",
          "Finish main and report that it ran normally by returning the number 0.",
          "The closing brace tells C that the main group of instructions is finished."
        ]
      },
      {
        "title": "Statements and blocks",
        "body": "**Statement:** An instruction that performs a job. A print instruction such as `printf(\"Start\\n\");` ends with a semicolon. The computer follows one statement, then the next. **Block:** A group of instructions inside `{` and `}`. Spaces and indentation make blocks easier to read; the braces mark where they begin and end. Some C statements, such as an if block, do not need a separate semicolon after the closing brace.",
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
        "body": "**Variable:** A named place to keep a value. `int score = 75;` creates a place called score, which starts with the whole number 75. `score = score + 5;` adds 5 and puts the new value back into the same place. **Constant:** A value you want to keep unchanged; use `const`, such as const int maximum. C treats SCORE and score as different names. Names may contain letters, digits and underscores, but cannot start with a digit.",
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
        "body": "**Comment:** A note for people reading code. It is not an instruction the computer runs. `//` starts a note that ends at the end of the line; `/* ... */` marks a longer note. Comments can remind you why you wrote something. If the compiler shows an error, start with the first message and check the nearby lines."
      },
      {
        "title": "Multiple variables",
        "body": "You can create more than one variable. Imagine a bus with four seats and three people sitting down. `seats` stores 4; `occupied` stores 3. Subtract occupied from seats and store the answer in empty. Then print empty. Make a prediction before running the code.",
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
      "Forgetting a semicolon or closing brace.",
      "Using an uninitialized local variable.",
      "Changing a variable name's capitalization."
    ],
    "challenge": "Write a program that subtracts a 40-peso expense from a 200-peso balance.",
    "practice": [
      "lp-1-1",
      "lp-1-2",
      "lp-1-3",
      "lp-1-4",
      "lp-1-5"
    ]
  },
  {
    "title": "Input and output",
    "overview": "Until now, your programs have used values you wrote into the code. Input lets someone enter their own value while the program is running; output is the information shown back to them.",
    "goals": [
      "Understand input, processing and output",
      "Prompt for and read whole numbers, decimals and one character",
      "Match format specifiers and understand whitespace"
    ],
    "topics": [
      {
        "title": "Input, processing and output",
        "body": "Think of a calculator. **Input:** a number you type. **Processing:** the calculation the calculator performs. **Output:** the answer it shows. In C, `printf` shows text and numbers, while `scanf` lets a running program read what you type. Try entering a number in Practice output after running a program."
      },
      {
        "title": "Printing text and numbers",
        "body": "To show text, put it inside quotation marks in `printf`. To show a whole number, use `%d` where you want the number to appear, then provide the variable after the text. `\\n` starts a new line. To show an actual percent sign, use `%%`. Run this example to see the difference.",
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
        "body": "First make a variable called age to hold a whole number. Print a message asking the user to type their age. Then `scanf(\"%d\", &age)` reads a number and stores it in age. Think of `%d` as the rule for reading a whole number and `&age` as telling C where to put it. The if line is just a safety check: it stops if the user did not type a valid number. We will learn if in a later lesson.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int age;\n    printf(\"Enter age: \");\n    if (scanf(\"%d\", &age) != 1) {\n        printf(\"Invalid input\\n\");\n        return 1;\n    }\n    printf(\"Age: %d\\n\", age);\n    return 0;\n}",
        "output": "Enter age: Age: 18\n",
        "input": "18\n",
        "lineNotes": [
          "Make printf and scanf available.",
          "A blank line for readability.",
          "Begin main.",
          "Make a whole-number variable called age; it will receive the user's input.",
          "Show a message telling the user what to type.",
          "Read a whole number into age. If the reading did not succeed, enter the safety block.",
          "Tell the user that the input was not a number.",
          "End early with an error code.",
          "End the safety block.",
          "Show the value stored in age.",
          "Finish successfully.",
          "Close main."
        ]
      },
      {
        "title": "Format specifiers",
        "body": "**Format specifiers** are small codes beginning with `%`. They tell C which kind of value to read or print. `%d` means a whole number; `%c` means one character. For a decimal number stored as double, read with `%lf` and print with `%f`. Use `%.2f` to print two digits after the decimal point.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    double price;\n    printf(\"Enter price:\\n\");\n    if (scanf(\"%lf\", &price) != 1)\n        return 1;\n    printf(\"Price: %.2f\\n\", price);\n    return 0;\n}",
        "output": "Enter price:\nPrice: 12.35\n",
        "input": "12.346\n"
      },
      {
        "title": "Reading a single character",
        "body": "A `char` variable holds one character like A or 7. `%c` reads one character. The space before `%c` tells scanf to skip any leftover spaces or newlines. Try typing your initial in the output panel. We will learn how to read whole words later.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char initial;\n    printf(\"Enter one letter:\\n\");\n    if (scanf(\" %c\", &initial) != 1)\n        return 1;\n    printf(\"Initial: %c\\n\", initial);\n    return 0;\n}",
        "input": "Z\n",
        "output": "Enter one letter:\nInitial: Z\n"
      },
      {
        "title": "Exact output and prompts",
        "body": "**Input** is what the person types. **Output** is what the program prints. These are not the same. When answering an exercise, follow the output shown in the question, including uppercase letters, spaces and punctuation. CodeZario shows prompts as the program prints them."
      }
    ],
    "mistakes": [
      "Using the wrong scanf format.",
      "Forgetting & on scalar inputs.",
      "Adding extra text that the test did not request."
    ],
    "challenge": "Read two integers and print Sum: followed by their total.",
    "practice": [
      "lp-2-1",
      "lp-2-2",
      "lp-2-3",
      "lp-2-4",
      "lp-2-5"
    ]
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
        "body": "These symbols let you calculate: `+` add, `-` subtract, `*` multiply, `/` divide, `%` find the remainder. For example, 9 / 2 gives 4 with whole numbers, and 9 % 2 gives 1. Convert one number to double for a decimal result. Never divide by zero. The example includes a safety check you will understand fully in Conditions.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    printf(\"Enter two integers (second nonzero):\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2)\n        return 1;\n    if (b == 0) {\n        puts(\"Cannot divide by zero\");\n        return 1;\n    }\n    printf(\"Sum: %d\\n\", a + b);\n    printf(\"Quotient: %d\\n\", a / b);\n    printf(\"Remainder: %d\\n\", a % b);\n    printf(\"Decimal: %.1f\\n\", (double)a / b);\n    return 0;\n}",
        "output": "Enter two integers (second nonzero):\nSum: 22\nQuotient: 3\nRemainder: 2\nDecimal: 3.4\n",
        "input": "17 5\n"
      },
      {
        "title": "Remainder and digits",
        "body": "**Remainder:** What is left after division. An even number has a remainder of 0 when divided by 2. For a nonnegative number, `n % 10` gives the last digit, and `n / 10` removes that digit. Try 583: the last digit is 3 and the remaining number is 58.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf(\"Enter a nonnegative integer:\\n\");\n    if (scanf(\"%d\", &n) != 1)\n        return 1;\n    printf(\"Last: %d\\n\", n % 10);\n    printf(\"Remaining: %d\\n\", n / 10);\n    return 0;\n}",
        "output": "Enter a nonnegative integer:\nLast: 2\nRemaining: 47\n",
        "input": "472\n"
      },
      {
        "title": "Assignment and updates",
        "body": "`=` stores a value. `total += 5` adds five to total and stores the new answer. `total *= 2` doubles it. `i++` increases i by one, but gives the old value if used inside a larger instruction. `++i` increases it first. At the beginning, prefer using `i++` by itself on a separate line.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int total;\n    printf(\"Enter starting total:\\n\");\n    if (scanf(\"%d\", &total) != 1)\n        return 1;\n    total += 5;\n    total *= 2;\n    printf(\"%d\\n\", total);\n    int i = 3;\n    printf(\"%d\\n\", i++);\n    printf(\"%d\\n\", i);\n    return 0;\n}",
        "output": "Enter starting total:\n30\n3\n4\n",
        "input": "10\n"
      },
      {
        "title": "Comparison and logical operators",
        "body": "**Comparison:** Ask a yes-or-no question. `==` means equal, `!=` means not equal, and `<` or `>` compare sizes. A true comparison gives 1; false gives 0. `&&` means both conditions are true; `||` means at least one is true; `!` reverses true and false. To check a grade is between 0 and 100, use both comparisons linked by `&&`.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int grade;\n    printf(\"Enter grade:\\n\");\n    if (scanf(\"%d\", &grade) != 1)\n        return 1;\n    printf(\"Valid: %d\\n\", grade >= 0 && grade <= 100);\n    printf(\"Invalid: %d\\n\", grade < 0 || grade > 100);\n    return 0;\n}",
        "output": "Enter grade:\nValid: 1\nInvalid: 0\n",
        "input": "85\n"
      },
      {
        "title": "Precedence and short-circuiting",
        "body": "Math operations have an order. Multiplication, division and remainder happen before addition or subtraction. Parentheses change the order: 2 + 3 * 4 is 14, while (2 + 3) * 4 is 20. With `&&`, C skips the second test if the first is false; with `||`, it skips the second if the first is true. This can prevent dividing by zero.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2)\n        return 1;\n    printf(\"%d\\n\", 2 + 3 * 4);\n    printf(\"%d\\n\", (2 + 3) * 4);\n    if (b != 0 && a / b > 1)\n        printf(\"Yes\\n\");\n    else\n        printf(\"Safe check\\n\");\n    return 0;\n}",
        "output": "Enter two integers:\n14\n20\nSafe check\n",
        "input": "12 0\n"
      },
      {
        "title": "Conditional operator",
        "body": "The `? :` operator picks one of two values. Read `a > b ? a : b` as: if a is bigger than b, choose a; otherwise choose b. It is handy for a small choice. For longer choices, use if and else, which you will learn in Conditions.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2)\n        return 1;\n    int larger = a > b ? a : b;\n    printf(\"%d\\n\", larger);\n    return 0;\n}",
        "output": "Enter two integers:\n12\n",
        "input": "7 12\n"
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
        "body": "A string is text stored as a row of characters. `char word[6] = \"hello\";` holds five letters plus a special ending character: `\\0`. C uses this marker to know when text ends. A single character uses single quotes; text uses double quotes. Leave room for the ending marker.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char word[20];\n    printf(\"Enter a word:\\n\");\n    if (scanf(\"%19s\", word) != 1)\n        return 1;\n    printf(\"%s\\n%c\\n\", word, word[0]);\n    return 0;\n}",
        "output": "Enter a word:\nhello\nh\n",
        "input": "hello\n"
      },
      {
        "title": "Whole-line input",
        "body": "`scanf` with `%s` reads a word and stops at a space. `fgets` can read a whole line, including spaces. It may keep the final newline; `strcspn` helps find and remove it. Check that reading worked before using the text.",
        "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char line[80];\n    printf(\"Enter a line of text:\\n\");\n    if (!fgets(line, sizeof line, stdin))\n        return 1;\n    line[strcspn(line, \"\\n\")] = '\\0';\n    printf(\"You typed: %s\\n\", line);\n    return 0;\n}",
        "output": "Enter a line of text:\nYou typed: Code Zario\n",
        "input": "Code Zario\n"
      },
      {
        "title": "Traverse and count",
        "body": "Start at index 0 and count letters until you find `\\0`. The ending marker is not a letter and does not count toward the length. Change the word and trace the index on each repetition.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char word[80];\n    printf(\"Enter a word:\\n\");\n    if (scanf(\"%79s\", word) != 1)\n        return 1;\n    int i = 0;\n    while (word[i] != '\\0')\n        i++;\n    printf(\"Length: %d\\n\", i);\n    return 0;\n}",
        "output": "Enter a word:\nLength: 5\n",
        "input": "loops\n"
      },
      {
        "title": "String functions",
        "body": "`strlen` counts characters before the ending marker. `strcmp` compares two strings; it returns 0 when they are exactly the same. `strcpy` copies text including the ending marker, so the receiving array must have enough room. You cannot assign a whole string to an existing character array with `=`.",
        "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char a[20], b[20];\n    printf(\"Enter two words:\\n\");\n    if (scanf(\"%19s %19s\", a, b) != 2)\n        return 1;\n    printf(\"Length: %zu\\n\", strlen(a));\n    printf(\"Equal: %d\\n\", strcmp(a, b) == 0);\n    return 0;\n}",
        "output": "Enter two words:\nLength: 4\nEqual: 0\n",
        "input": "Code code\n"
      },
      {
        "title": "Character classification",
        "body": "Include ctype.h for character helpers such as `tolower` and `isdigit`. `tolower` helps you compare a letter without worrying about uppercase and lowercase. For safety, convert a char to unsigned char before passing it to a ctype function.",
        "code": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char word[80];\n    printf(\"Enter a word:\\n\");\n    if (scanf(\"%79s\", word) != 1)\n        return 1;\n    int count = 0;\n    for (int i = 0; word[i] != '\\0'; i++) {\n        int ch = tolower((unsigned char)word[i]);\n        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u')\n            count++;\n    }\n    printf(\"Vowels: %d\\n\", count);\n    return 0;\n}",
        "output": "Enter a word:\nVowels: 5\n",
        "input": "Education\n"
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
        "body": "**Headers** make useful ready-made tools available. stdio.h covers printing, input and files; stdlib.h includes conversions, memory and random-number tools; string.h works with text and memory; math.h includes calculations; ctype.h helps with individual characters. Include the header you actually need."
      },
      {
        "title": "Math functions",
        "body": "`sqrt` finds a square root; `fabs` gives a decimal number's absolute value; `pow` raises a number to a power. On some local compilers, math functions need a math library link flag. For an exercise that asks for a particular loop or exact integer arithmetic, follow those requirements instead.",
        "code": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double root, value;\n    printf(\"Enter nonnegative root input and any decimal:\\n\");\n    if (scanf(\"%lf %lf\", &root, &value) != 2)\n        return 1;\n    if (root < 0)\n        return 1;\n    printf(\"Root: %.1f\\n\", sqrt(root));\n    printf(\"Absolute: %.1f\\n\", fabs(value));\n    return 0;\n}",
        "output": "Enter nonnegative root input and any decimal:\nRoot: 9.0\nAbsolute: 4.5\n",
        "input": "81 -4.5\n"
      },
      {
        "title": "String and character helpers",
        "body": "`strlen` counts letters in a string; `strcmp` compares text; `strcspn` finds the first matching character from a set. `isdigit` checks digits, and `tolower` changes letters to lowercase. Use an unsigned char conversion with the last two functions for safe character values.",
        "code": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char letter;\n    printf(\"Enter a character:\\n\");\n    if (scanf(\" %c\", &letter) != 1)\n        return 1;\n    printf(\"%c\\n\", tolower((unsigned char)letter));\n    printf(\"Digit? %d\\n\", !!isdigit((unsigned char)letter));\n    return 0;\n}",
        "output": "Enter a character:\nq\nDigit? 0\n",
        "input": "Q\n"
      },
      {
        "title": "Pseudo-random numbers",
        "body": "`rand()` produces numbers that look random. `srand()` chooses the starting point for the number sequence. A fixed starting point helps repeat a test on the same C implementation. `rand() % 6 + 1` makes a simple practice dice roll, though values may not be perfectly evenly distributed. Do not use it for security.",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    unsigned int seed;\n    printf(\"Enter a seed:\\n\");\n    if (scanf(\"%u\", &seed) != 1)\n        return 1;\n    srand(seed);\n    int roll = rand() % 6 + 1;\n    printf(\"Valid roll: %d\\n\", roll >= 1 && roll <= 6);\n    return 0;\n}",
        "output": "Enter a seed:\nValid roll: 1\n",
        "input": "42\n"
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
    ]
  },
  {
    "title": "Types and conversion",
    "overview": "Different kinds of information need different storage. A score is a whole number, a price can include a decimal point, and an initial is one character. C calls these kinds of values data types. Build from these familiar examples to conversion and range.",
    "goals": [
      "Choose integer, floating-point and character types",
      "Use casts and constants",
      "Avoid overflow and truncated averages"
    ],
    "topics": [
      {
        "title": "Integer types and sizes",
        "body": "**int:** A whole number, such as 12, 0 or -7. Other whole-number types include short, long and long long. They can store different ranges; the exact size depends on the computer. Unsigned types store nonnegative values, and values wrap around if they exceed the type's range. `sizeof` tells you how many bytes a value uses. A char always takes one C byte."
      },
      {
        "title": "Decimals, characters and booleans",
        "body": "**double:** A number with a decimal point, such as 3.5. **char:** One character, such as A. **bool:** A true-or-false value; include stdbool.h to use it. In this example, typing 0 means false and any other whole number means true. `!=` means not equal. We will study comparisons in the next lesson.",
        "code": "#include <stdio.h>\n#include <stdbool.h>\n\nint main(void) {\n    double distance;\n    char initial;\n    int activeInput;\n    printf(\"Enter initial, distance and active (0 or 1):\\n\");\n    if (scanf(\"%c %lf %d\", &initial, &distance, &activeInput) != 3)\n        return 1;\n    bool active = activeInput != 0;\n    printf(\"%c %.1f %d\\n\", initial, distance, active);\n    return 0;\n}",
        "output": "Enter initial, distance and active (0 or 1):\nZ 7.5 1\n",
        "input": "Z 7.5 1\n"
      },
      {
        "title": "Implicit and explicit conversion",
        "body": "Imagine dividing 9 by 2. With two whole-number values, C gives 4, not 4.5. To keep the decimal part, turn one number into a double before dividing: `(double)sum / count`. When turning a double into an int, C drops the decimal part if the number fits. Try entering 9 and 2. The small safety checks stop invalid input and division by zero.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int sum, count;\n    printf(\"Enter sum and nonzero count:\\n\");\n    if (scanf(\"%d %d\", &sum, &count) != 2)\n        return 1;\n    if (count == 0)\n        return 1;\n    double wrong = sum / count;\n    double average = (double)sum / count;\n    printf(\"%.2f %.2f\\n\", wrong, average);\n    return 0;\n}",
        "output": "Enter sum and nonzero count:\n2.00 2.75\n",
        "input": "11 4\n"
      },
      {
        "title": "Constants, range, and overflow",
        "body": "Different types fit different ranges of numbers. A number that does not fit can cause an overflow. In particular, signed integer overflow has no reliable result in C. `long long` can hold larger whole numbers than an int's minimum range. The example checks the input is small enough before multiplying. `const` keeps a named value unchanged.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    const int limit = 100;\n    long long a, b;\n    printf(\"Enter two numbers from -1000000 to 1000000:\\n\");\n    if (scanf(\"%lld %lld\", &a, &b) != 2)\n        return 1;\n    if (a < -1000000 || a > 1000000 || b < -1000000 || b > 1000000)\n        return 1;\n    long long big = a * b;\n    printf(\"%d %lld\\n\", limit, big);\n    return 0;\n}",
        "output": "Enter two numbers from -1000000 to 1000000:\n100 10000000000\n",
        "input": "100000 100000\n"
      },
      {
        "title": "Matching types to formats",
        "body": "Match the small format code to the data type. **int:** `%d`. **unsigned int:** `%u`. **long long:** `%lld`. **size_t:** `%zu`. **char:** `%c`. **Text:** `%s`. **double:** `%lf` in scanf; `%f` or `%.2f` in printf."
      }
    ],
    "mistakes": [
      "Casting after integer division.",
      "Assuming every int is four bytes.",
      "Letting a signed intermediate calculation overflow."
    ],
    "challenge": "Average 1, 2 and 2 to two decimal places without integer truncation.",
    "practice": [
      "lp-6-1",
      "lp-6-2",
      "lp-6-3"
    ]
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
        "body": "**Function:** A named piece of code that does one job. A function can receive numbers, calculate a result, and give that result back. For example, add can take two whole numbers and return their sum. `main` calls it when it needs that job done. Try changing the two numbers.",
        "code": "#include <stdio.h>\nint add(int a, int b) {\n    return a + b;\n}\nint main(void) {\n    int a, b;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2)\n        return 1;\n    int total = add(a, b);\n    printf(\"%d\\n\", total);\n    return 0;\n}",
        "output": "Enter two integers:\n13\n",
        "input": "8 5\n"
      },
      {
        "title": "Pass by value",
        "body": "When a normal function receives a variable, it gets a copy of the value. Changing that copy does not change the original variable. Try another score and compare what the helper prints with what main prints. Later, pointers let a function work with the original value.",
        "code": "#include <stdio.h>\nvoid change(int n) {\n    n = 99;\n    printf(\"Inside: %d\\n\", n);\n}\nint main(void) {\n    int score;\n    printf(\"Enter score:\\n\");\n    if (scanf(\"%d\", &score) != 1)\n        return 1;\n    change(score);\n    printf(\"Outside: %d\\n\", score);\n    return 0;\n}",
        "output": "Enter score:\nInside: 99\nOutside: 10\n",
        "input": "10\n"
      },
      {
        "title": "Return values and void",
        "body": "`return` ends the current function. A function declared with a result type should return a value of that type on every relevant path. A `void` function does a job but does not give a value back. It can use `return;` to stop early. Try the different inputs in the example.",
        "code": "#include <stdio.h>\nint isEven(int n) {\n    return n % 2 == 0;\n}\nvoid printRemark(int n) {\n    printf(\"%s\\n\", isEven(n) ? \"Even\" : \"Odd\");\n}\nint main(void) {\n    int n;\n    printf(\"Enter an integer:\\n\");\n    if (scanf(\"%d\", &n) != 1)\n        return 1;\n    printRemark(n);\n    return 0;\n}",
        "output": "Enter an integer:\nOdd\n",
        "input": "7\n"
      },
      {
        "title": "Declarations and scope",
        "body": "A **prototype** is a short declaration telling C a function's name, inputs and result type before it is used. A variable inside a function is usually local to that function or block. A variable outside functions can be shared, but passing values into helpers often makes code clearer.",
        "code": "#include <stdio.h>\nint square(int n);\nint main(void) {\n    int n;\n    printf(\"Enter a small integer:\\n\");\n    if (scanf(\"%d\", &n) != 1)\n        return 1;\n    printf(\"%d\\n\", square(n));\n    return 0;\n}\nint square(int n) {\n    return n * n;\n}",
        "output": "Enter a small integer:\n36\n",
        "input": "6\n"
      },
      {
        "title": "Separate calculation from printing",
        "body": "Let one part of the program read and print information, and let a helper do the calculation. This makes it easier to test the calculation alone. If searching in a loop, don't return too early before checking every necessary value."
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
        "body": "An `if` asks a question. If the answer is true (any nonzero value), C runs the instructions inside its braces. If the answer is false (zero), C skips those instructions. Try a negative number, a positive number and zero.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int number;\n    printf(\"Enter a number:\\n\");\n    if (scanf(\"%d\", &number) != 1)\n        return 1;\n    if (number < 0) {\n        printf(\"Negative\\n\");\n    }\n    printf(\"Done.\\n\");\n    return 0;\n}",
        "output": "Enter a number:\nNegative\nDone.\n",
        "input": "-4\n"
      },
      {
        "title": "Multiple exclusive branches",
        "body": "Use `if` and `else` when only one of two choices should happen. In a chain of `else if` choices, C stops at the first true condition. Put invalid values first and check the highest grade before lower ones. Try values just above or below a grade boundary.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int grade;\n    printf(\"Enter grade:\\n\");\n    if (scanf(\"%d\", &grade) != 1)\n        return 1;\n    if (grade < 0 || grade > 100)\n        printf(\"Invalid\\n\");\n    else if (grade >= 90)\n        printf(\"Excellent\\n\");\n    else if (grade >= 75)\n        printf(\"Passed\\n\");\n    else\n        printf(\"Failed\\n\");\n    return 0;\n}",
        "output": "Enter grade:\nPassed\n",
        "input": "86\n"
      },
      {
        "title": "Nested and logical conditions",
        "body": "A nested if is a question inside another question. `&&` means both conditions must be true. `||` means at least one must be true. `!` reverses the result. Break a complicated rule into smaller questions and test the possible answers.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int age, hasId;\n    printf(\"Enter age and ID status (1=yes, 0=no):\\n\");\n    if (scanf(\"%d %d\", &age, &hasId) != 2)\n        return 1;\n    if (age >= 18 && hasId)\n        printf(\"Allowed\\n\");\n    else\n        printf(\"Not allowed\\n\");\n    return 0;\n}",
        "output": "Enter age and ID status (1=yes, 0=no):\nAllowed\n",
        "input": "19 1\n"
      },
      {
        "title": "Switch",
        "body": "A `switch` matches a number or another allowed integer value to a `case`. `break` tells C to leave the switch. Without it, C may continue into the next case. `default` is what happens when no case matches. Try each menu choice.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int choice;\n    printf(\"Enter choice (1=Start, 2=Practice):\\n\");\n    if (scanf(\"%d\", &choice) != 1)\n        return 1;\n    switch (choice) {\n        case 1:\n            printf(\"Start\\n\");\n            break;\n        case 2:\n            printf(\"Practice\\n\");\n            break;\n        default:\n            printf(\"Invalid\\n\");\n            break;\n    }\n    return 0;\n}",
        "output": "Enter choice (1=Start, 2=Practice):\nPractice\n",
        "input": "2\n"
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
        "body": "A `for` loop is useful when you know how you want to count. It has a starting value, a condition to check, and an update after each repetition. For example, start at 1, keep going while the number is within the limit, and add one each time. Try a limit of 3 and then 10.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf(\"Enter a limit from 1 to 100:\\n\");\n    if (scanf(\"%d\", &n) != 1)\n        return 1;\n    if (n < 1 || n > 100)\n        return 1;\n    for (int i = 1; i <= n; i++)\n        printf(\"%d%s\", i, i == n ? \"\\n\" : \" \");\n    return 0;\n}",
        "output": "Enter a limit from 1 to 100:\n1 2 3 4 5\n",
        "input": "5\n"
      },
      {
        "title": "While loop",
        "body": "A `while` loop repeats as long as its condition is true. It checks the condition before running the code, so it might run zero times. Set the first value before the loop, and change it inside the loop. To count digits in a positive number, repeatedly divide it by 10.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int n, digits = 0;\n    printf(\"Enter a positive integer:\\n\");\n    if (scanf(\"%d\", &n) != 1)\n        return 1;\n    if (n <= 0)\n        return 1;\n    while (n > 0) {\n        digits++;\n        n /= 10;\n    }\n    printf(\"Digits: %d\\n\", digits);\n    return 0;\n}",
        "output": "Enter a positive integer:\nDigits: 4\n",
        "input": "5072\n"
      },
      {
        "title": "Do-while loop",
        "body": "A `do-while` loop runs the instructions first, then checks whether to repeat. That means it always runs at least once. It is handy for asking for input until it is valid. Notice the semicolon after the final while condition.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int grade;\n    do {\n        printf(\"Enter a grade: \");\n        if (scanf(\"%d\", &grade) != 1)\n            return 1;\n    } while (grade < 0 || grade > 100);\n    printf(\"Grade: %d\\n\", grade);\n    return 0;\n}",
        "output": "Enter a grade: Enter a grade: Grade: 85\n",
        "input": "120\n85\n"
      },
      {
        "title": "Break and continue",
        "body": "`break` stops the nearest loop or switch. `continue` skips the rest of this repetition and goes to the next one. A for loop then performs its update; a while loop needs you to make sure its counting value changes.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int stop;\n    printf(\"Enter a stopping value (1 to 11):\\n\");\n    if (scanf(\"%d\", &stop) != 1)\n        return 1;\n    if (stop < 1 || stop > 11)\n        return 1;\n    for (int i = 1; i <= 10; i++) {\n        if (i == stop)\n            break;\n        if (i % 2 != 0)\n            continue;\n        printf(\"%d\\n\", i);\n    }\n    return 0;\n}",
        "output": "Enter a stopping value (1 to 11):\n2\n4\n6\n",
        "input": "8\n"
      },
      {
        "title": "Nested loops and patterns",
        "body": "A nested loop is one loop inside another. Imagine drawing rows of stars: the outer loop chooses the row, and the inner loop prints stars or spaces in that row. Print a newline only after the row is complete. Try two rows, then seven.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int rows;\n    printf(\"Enter rows (1 to 20):\\n\");\n    if (scanf(\"%d\", &rows) != 1)\n        return 1;\n    if (rows < 1 || rows > 20)\n        return 1;\n    for (int row = 1; row <= rows; row++) {\n        for (int col = 1; col <= row; col++)\n            printf(\"*\");\n        printf(\"\\n\");\n    }\n    return 0;\n}",
        "output": "Enter rows (1 to 20):\n*\n**\n***\n****\n",
        "input": "4\n"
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
        "body": "An array is a row of boxes that hold values of the same type. `int scores[5]` gives you five boxes numbered 0, 1, 2, 3 and 4. Provide starting values or fill the boxes before reading them. Missing values in an initializer become zero; an uninitialized local array does not automatically start at zero.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int scores[5] = {9, 7, 10, 8, 6};\n    printf(\"%d %d\\n\", scores[0], scores[4]);\n    return 0;\n}",
        "output": "9 6"
      },
      {
        "title": "Length and bounds",
        "body": "The index starts at zero. For N values, the last index is N - 1, so loop while `i < N`. Going outside the array has no reliable result. When you have the actual array, `sizeof array / sizeof array[0]` tells you the number of elements.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a[] = {2, 4, 6, 8};\n    size_t n = sizeof a / sizeof a[0];\n    for (size_t i = 0; i < n; i++)\n        printf(\"%d\\n\", a[i]);\n    return 0;\n}",
        "output": "2\n4\n6\n8"
      },
      {
        "title": "Sum, mean, and maximum",
        "body": "Start the sum at zero. Start the highest value at the first element, not at zero; this works even when every number is negative. Visit each value and update the sum or highest value. Use decimal division for a mean. Try a list with only negative numbers.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a[4];\n    printf(\"Enter four integers:\\n\");\n    if (scanf(\"%d %d %d %d\", &a[0], &a[1], &a[2], &a[3]) != 4)\n        return 1;\n    int sum = 0, max = a[0];\n    for (int i = 0; i < 4; i++) {\n        sum += a[i];\n        if (a[i] > max)\n            max = a[i];\n    }\n    printf(\"Max: %d\\nAverage: %.2f\\n\", max, (double)sum / 4);\n    return 0;\n}",
        "output": "Enter four integers:\nMax: -2\nAverage: -5.50\n",
        "input": "-7 -2 -9 -4\n"
      },
      {
        "title": "Two-dimensional arrays",
        "body": "A two-dimensional array is like a table. `int grid[2][3]` has two rows and three columns. A nested loop visits each row and column. Use `grid[row][col]` to get a value. A table of words can use one row per word and leave room for each ending marker.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int grid[2][3];\n    printf(\"Enter six integers:\\n\");\n    for (int row = 0; row < 2; row++) {\n        for (int col = 0; col < 3; col++) {\n            if (scanf(\"%d\", &grid[row][col]) != 1)\n                return 1;\n        }\n    }\n    for (int row = 0; row < 2; row++) {\n        for (int col = 0; col < 3; col++)\n            printf(\"%d%s\", grid[row][col], col == 2 ? \"\\n\" : \" \");\n    }\n    return 0;\n}",
        "output": "Enter six integers:\n1 2 3\n4 5 6\n",
        "input": "1 2 3 4 5 6\n"
      },
      {
        "title": "Pass arrays to functions",
        "body": "When a function receives an array parameter, C treats it as a pointer to the first element. Pass the number of elements separately because sizeof inside the function measures the pointer instead of the original array. Use const when the function should not change the values.",
        "code": "#include <stdio.h>\nint sum(const int a[], int n) {\n    int result = 0;\n    for (int i = 0; i < n; i++)\n        result += a[i];\n    return result;\n}\nint main(void) {\n    int points[3];\n    printf(\"Enter three integers:\\n\");\n    if (scanf(\"%d %d %d\", &points[0], &points[1], &points[2]) != 3)\n        return 1;\n    printf(\"%d\\n\", sum(points, 3));\n    return 0;\n}",
        "output": "Enter three integers:\n15\n",
        "input": "3 5 7\n"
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
        "body": "Think of a variable as a numbered locker. The value is what is inside; the address tells you where the locker is. `&grade` gets the address of grade. `int *p = &grade;` creates a pointer storing that address. `*p` in an instruction reads or changes the value at that address.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int grade;\n    printf(\"Enter grade:\\n\");\n    if (scanf(\"%d\", &grade) != 1)\n        return 1;\n    int *p = &grade;\n    printf(\"Value: %d\\n\", grade);\n    printf(\"Via pointer: %d\\n\", *p);\n    printf(\"Same address: %d\\n\", p == &grade);\n    return 0;\n}",
        "output": "Enter grade:\nValue: 85\nVia pointer: 85\nSame address: 1\n",
        "input": "85\n"
      },
      {
        "title": "Change the object or pointer",
        "body": "`*p = 90` changes what is inside the locker that p points to. `p = &b` makes p point to a different locker. It does not change the old locker. Write down both the pointer's target and each variable's value as you trace the program.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2)\n        return 1;\n    int *p = &a;\n    *p = 12;\n    p = &b;\n    *p = 30;\n    printf(\"%d %d\\n\", a, b);\n    return 0;\n}",
        "output": "Enter two integers:\n12 30\n",
        "input": "8 20\n"
      },
      {
        "title": "Pointer parameters",
        "body": "A normal function gets a copy of each input value. If it receives a copy of an address, it can still follow that address to the original variable. A swap helper uses two addresses and `*` to change the two original values. Try different numbers.",
        "code": "#include <stdio.h>\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\nint main(void) {\n    int x, y;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &x, &y) != 2)\n        return 1;\n    swap(&x, &y);\n    printf(\"%d %d\\n\", x, y);\n    return 0;\n}",
        "output": "Enter two integers:\n9 4\n",
        "input": "4 9\n"
      },
      {
        "title": "Pointers and arrays",
        "body": "In most expressions, an array's name becomes a pointer to its first item. `p + 1` moves to the next item, not necessarily the next byte. Keep the pointer inside its array, or one position past the end for comparisons only; never read the one-past position.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a[3];\n    printf(\"Enter three integers:\\n\");\n    if (scanf(\"%d %d %d\", &a[0], &a[1], &a[2]) != 3)\n        return 1;\n    int *p = a;\n    printf(\"%d %d\\n\", *p, *(p + 2));\n    return 0;\n}",
        "output": "Enter three integers:\n3 9\n",
        "input": "3 6 9\n"
      },
      {
        "title": "NULL, const and pointer-to-pointer",
        "body": "`NULL` means the pointer is not pointing to a valid object. Check it before using `*`. `const int *p` prevents changing the value through p; `int *const p` prevents changing which address p stores. `int **pp` stores the address of a pointer. Follow one address at a time.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf(\"Enter an integer:\\n\");\n    if (scanf(\"%d\", &n) != 1)\n        return 1;\n    int *p = &n;\n    int **pp = &p;\n    if (p != NULL)\n        printf(\"%d %d\\n\", *p, **pp);\n    return 0;\n}",
        "output": "Enter an integer:\n42 42\n",
        "input": "42\n"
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
        "body": "A structure, or `struct`, is like one student's record: it can keep a name and score together even though those fields have different types. Define the fields, create the record, then use a dot to select a field. Try giving the student another name and score.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    struct Student {\n        char name[20];\n        int score;\n    };\n    struct Student s;\n    printf(\"Enter student name (one word) and score:\\n\");\n    if (scanf(\"%19s %d\", s.name, &s.score) != 2)\n        return 1;\n    printf(\"%s: %d\\n\", s.name, s.score);\n    return 0;\n}",
        "output": "Enter student name (one word) and score:\nMia: 95\n",
        "input": "Mia 95\n"
      },
      {
        "title": "Arrays of records",
        "body": "An array of structures is a list of records. Search or compare an individual field, such as a student's score. To keep the first student in a tie, only replace the best score when you find a strictly larger value.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    struct Student {\n        char name[20];\n        int score;\n    };\n    struct Student group[3];\n    printf(\"Enter three names and scores:\\n\");\n    for (int i = 0; i < 3; i++) {\n        if (scanf(\"%19s %d\", group[i].name, &group[i].score) != 2)\n            return 1;\n    }\n    int best = 0;\n    for (int i = 1; i < 3; i++)\n        if (group[i].score > group[best].score)\n            best = i;\n    printf(\"%s: %d\\n\", group[best].name, group[best].score);\n    return 0;\n}",
        "output": "Enter three names and scores:\nNoah: 95\n",
        "input": "Mia 85 Noah 95 Aya 95\n"
      },
      {
        "title": "Pointers and nested structures",
        "body": "`p->field` is an easier way to access a field through a pointer; it is equivalent to `(*p).field`. A structure can also contain another structure, like a task that contains a due date. Trace the outer record first, then the field inside it.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    struct Date {\n        int month, day;\n    };\n    struct Task {\n        int id;\n        struct Date due;\n    };\n    struct Task task;\n    printf(\"Enter task ID, month and day:\\n\");\n    if (scanf(\"%d %d %d\", &task.id, &task.due.month, &task.due.day) != 3)\n        return 1;\n    struct Task *p = &task;\n    printf(\"Task %d: %d/%d\\n\", p->id, p->due.month, p->due.day);\n    return 0;\n}",
        "output": "Enter task ID, month and day:\nTask 7: 1/13\n",
        "input": "7 1 13\n"
      },
      {
        "title": "Enums and aliases",
        "body": "An `enum` gives names to a set of integer choices, such as Pending, Active and Done. `typedef` creates another name for an existing type. This helps you talk about the values using meaningful words rather than just numbers.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    typedef enum { READY, RUNNING, DONE } State;\n    int choice;\n    printf(\"Enter state (0=READY, 1=RUNNING, 2=DONE):\\n\");\n    if (scanf(\"%d\", &choice) != 1 || choice < 0 || choice > 2)\n        return 1;\n    State current = (State)choice;\n    printf(\"Done: %d\\n\", current == DONE);\n    return 0;\n}",
        "output": "Enter state (0=READY, 1=RUNNING, 2=DONE):\nDone: 1\n",
        "input": "2\n"
      },
      {
        "title": "Unions and padding",
        "body": "A union shares one space in memory among its members, so keep track of which type was stored. A struct keeps each field separately but may include extra space for alignment. Do not assume the size of a structure is the sum of the field sizes."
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
        "body": "**Recursion** is when a function calls itself with a smaller problem. It must have an answer that stops the calls, called the base case. Factorial of 0 is 1; factorial of another positive number is the number times the factorial of one less. Try 0, 1 and 6.",
        "code": "#include <stdio.h>\nlong long factorial(int n) {\n    if (n <= 1)\n        return 1;\n    return n * factorial(n - 1);\n}\nint main(void) {\n    int n;\n    printf(\"Enter an integer from 0 to 20:\\n\");\n    if (scanf(\"%d\", &n) != 1 || n < 0 || n > 20)\n        return 1;\n    printf(\"%lld\\n\", factorial(n));\n    return 0;\n}",
        "output": "Enter an integer from 0 to 20:\n120\n",
        "input": "5\n"
      },
      {
        "title": "The call stack",
        "body": "Imagine factorial(3) asking factorial(2) for its answer, which asks factorial(1). The answers come back in reverse order: 1, 2, 6. Each unfinished call has its own local values on the call stack. Too many unfinished calls can use up memory; a loop is often a safer choice for very large inputs."
      },
      {
        "title": "Function pointers",
        "body": "A function pointer stores the address of a function. `int (*operation)(int, int)` points to a function that takes two whole numbers and returns a whole number. Set it to a compatible function, then call operation with two numbers.",
        "code": "#include <stdio.h>\nint add(int a, int b) {\n    return a + b;\n}\nint multiply(int a, int b) {\n    return a * b;\n}\nint main(void) {\n    int a, b;\n    printf(\"Enter two small integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2)\n        return 1;\n    int (*operation)(int, int) = add;\n    printf(\"%d\\n\", operation(a, b));\n    operation = multiply;\n    printf(\"%d\\n\", operation(a, b));\n    return 0;\n}",
        "output": "Enter two small integers:\n9\n20\n",
        "input": "4 5\n"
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
        "body": "A usual local variable lives only while its block runs. Sometimes you need space that can last longer or change in size. malloc and calloc request memory that remains allocated until you free it. A pointer keeps track of an address, but it does not make the object live longer."
      },
      {
        "title": "Malloc and calloc",
        "body": "`malloc` requests a number of bytes; the initial contents are not set. `calloc` requests space for a count of equally sized items and clears all their bytes to zero. Use sizeof to calculate the space. Check whether the returned pointer is NULL before writing to it.",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    size_t n;\n    printf(\"Enter count (1 to 100):\\n\");\n    if (scanf(\"%zu\", &n) != 1)\n        return 1;\n    if (n < 1 || n > 100)\n        return 1;\n    int *scores = malloc(n * sizeof *scores);\n    if (!scores)\n        return 1;\n    for (size_t i = 0; i < n; i++)\n        scores[i] = (int)(i + 1);\n    printf(\"%d %d\\n\", scores[0], scores[n - 1]);\n    free(scores);\n    return 0;\n}",
        "output": "Enter count (1 to 100):\n1 4\n",
        "input": "4\n"
      },
      {
        "title": "Realloc without losing the old pointer",
        "body": "`realloc` asks to change the size of existing allocated memory. It may move the data to a different address. Store its result in a temporary pointer. If it succeeds, use the new pointer and initialize any new elements. If it fails, the original allocation still works; do not lose its address.",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int first, second, third;\n    printf(\"Enter three integers:\\n\");\n    if (scanf(\"%d %d %d\", &first, &second, &third) != 3)\n        return 1;\n    int *a = malloc(2 * sizeof *a);\n    if (!a)\n        return 1;\n    a[0] = first;\n    a[1] = second;\n    int *b = realloc(a, 3 * sizeof *a);\n    if (!b) {\n        free(a);\n        return 1;\n    }\n    a = b;\n    a[2] = third;\n    printf(\"%d %d %d\\n\", a[0], a[1], a[2]);\n    free(a);\n    return 0;\n}",
        "output": "Enter three integers:\n7 8 9\n",
        "input": "7 8 9\n"
      },
      {
        "title": "Release and validate",
        "body": "Use `free` when you no longer need allocated memory. Freeing NULL is safe; freeing memory that was not allocated or has been freed already has no reliable result. Check the length and multiplication before allocating. A memory leak happens when you lose the last usable address to memory you still need to release."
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
        "body": "Use `fopen` to open a file. It returns a FILE pointer, or NULL if the file could not be opened. Mode r reads; w creates or replaces; a adds to the end of an existing file. Modes rb and wb are for binary files. Close the file with fclose once you have finished.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char line[80];\n    printf(\"Enter a short note:\\n\");\n    if (!fgets(line, sizeof line, stdin))\n        return 1;\n    FILE *file = fopen(\"notes.txt\", \"w\");\n    if (!file) {\n        puts(\"Could not open file\");\n        return 1;\n    }\n    fputs(line, file);\n    if (fclose(file) != 0)\n        return 1;\n    puts(\"Saved\");\n    return 0;\n}",
        "output": "Enter a short note:\nSaved\n",
        "input": "Hello from C\n"
      },
      {
        "title": "Read a bounded line",
        "body": "`fgets` reads a line into a buffer with a size limit. It returns NULL when there is no line because of end-of-file or an error. Check the return value before using the buffer; ferror can tell you about an error. Try another short line.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char input[80];\n    printf(\"Enter a line to save and read:\\n\");\n    if (!fgets(input, sizeof input, stdin))\n        return 1;\n    FILE *file = fopen(\"notes.txt\", \"w\");\n    if (!file)\n        return 1;\n    fputs(input, file);\n    fclose(file);\n    file = fopen(\"notes.txt\", \"r\");\n    if (!file)\n        return 1;\n    char line[80];\n    while (fgets(line, sizeof line, file))\n        fputs(line, stdout);\n    if (ferror(file)) {\n        fclose(file);\n        return 1;\n    }\n    fclose(file);\n    return 0;\n}",
        "output": "Enter a line to save and read:\nC is useful\n",
        "input": "C is useful\n"
      },
      {
        "title": "Formatted data",
        "body": "`fprintf` writes values to a file, like printf writes to the screen. `fscanf` reads formatted data from a file. Check how many values were read and limit how many characters fit into each string. Text files are easy to read and share between computers."
      },
      {
        "title": "Runtime storage",
        "body": "The browser runner gives each run temporary file storage. An example can create a file, write a note, read it back, and close it during one run. It is not permanent file storage. Use a local C compiler for persistent files."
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
        "body": "Read the first error before worrying about the others. A missing semicolon or brace can make later messages appear too. A compile error means C could not turn the text into working code. A link error can happen when definitions conflict. A runtime error happens while a program runs. A logic error is a program that runs but gives the wrong answer."
      },
      {
        "title": "Check scanf",
        "body": "`scanf` tells you how many values it successfully read. If you asked for one int and scanf does not return 1, do not use that value yet. EOF means input ended before a successful conversion. Once a value is read, check whether it is within the allowed range.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int age;\n    printf(\"Enter age: \");\n    if (scanf(\"%d\", &age) != 1 || age < 0) {\n        puts(\"Invalid age\");\n        return 1;\n    }\n    printf(\"Age: %d\\n\", age);\n    return 0;\n}",
        "output": "Enter age: Age: 18\n",
        "input": "18\n"
      },
      {
        "title": "Recover from invalid text",
        "body": "If numeric scanf fails, the same invalid text may still be waiting to be read. `fgets` reads a bounded line; `strtol` can turn the text into a whole number. Check if any digits were read, whether the value fits, and whether extra unwanted text remains.",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\n#include <ctype.h>\n\nint main(void) {\n    char line[80], *end;\n    printf(\"Enter an integer:\\n\");\n    if (!fgets(line, sizeof line, stdin))\n        return 1;\n    errno = 0;\n    long n = strtol(line, &end, 10);\n    if (end == line || errno == ERANGE) {\n        puts(\"Invalid number\");\n        return 1;\n    }\n    while (isspace((unsigned char)*end))\n        end++;\n    if (*end != '\\0') {\n        puts(\"Extra characters\");\n        return 1;\n    }\n    printf(\"%ld\\n\", n);\n    return 0;\n}",
        "output": "Enter an integer:\n42\n",
        "input": "42\n"
      },
      {
        "title": "Trace values and remove debugging output",
        "body": "Add temporary printf messages to show a variable after each important step or branch. Compare them with the values you expected. Remove the extra messages before submitting, because the tests expect exact output. Try small values, limit values, invalid values and ties."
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
    "challenge": "Validate a positive integer and test zero, a negative, invalid text and a valid value.",
    "practice": [
      "4-2",
      "4-3",
      "3-6",
      "finals-3"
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
        "body": "A macro is a rule that replaces code tokens before the compiler checks the program. A macro can accidentally repeat an expression, so put parentheses around both its arguments and result. Do not use arguments that change their values during the calculation. A const value or a normal function is often safer.",
        "code": "#include <stdio.h>\n#define DOUBLE_VALUE(x) ((x) + (x))\nint main(void) {\n    int a, b;\n    printf(\"Enter two small integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2)\n        return 1;\n    printf(\"%d\\n\", DOUBLE_VALUE(a + b));\n    return 0;\n}",
        "output": "Enter two small integers:\n10\n",
        "input": "3 2\n"
      },
      {
        "title": "Header guards",
        "body": "A header shares declarations with other files. A header guard, using #ifndef, #define and #endif, prevents the same header from being processed twice in the same compilation. Give each guard a unique name, such as CALCULATOR_H."
      },
      {
        "title": "Separate source files",
        "body": "Large programs often split jobs between files: a header describes a helper, one source file contains its definition, and main calls it. A normal C build links the source files together. Here, CodeZario runs each source tab as its own program, with headers available. Try a conventional multi-file build on a local compiler if you want linked source files."
      },
      {
        "title": "Storage and scope",
        "body": "A local variable normally exists just while its block runs. A `static` local keeps its value between calls. At file level, static can limit a name to its own file, while extern declares something defined elsewhere. Predict the result of repeated calls.",
        "code": "#include <stdio.h>\nint countCall(void) {\n    static int calls = 0;\n    return ++calls;\n}\nint main(void) {\n    int n;\n    printf(\"Enter number of calls (1 to 10):\\n\");\n    if (scanf(\"%d\", &n) != 1 || n < 1 || n > 10)\n        return 1;\n    for (int i = 0; i < n; i++)\n        printf(\"%d\\n\", countCall());\n    return 0;\n}",
        "output": "Enter number of calls (1 to 10):\n1\n2\n",
        "input": "2\n"
      },
      {
        "title": "Command-line arguments",
        "body": "A desktop C program can receive words that were passed when it was started. `argc` is the number of argument strings; `argv` holds the strings. CodeZario currently focuses on input typed into the console, not command-line arguments."
      }
    ],
    "mistakes": [
      "Defining duplicate main symbols in a linked project.",
      "Using a macro with i++ as an argument.",
      "Confusing scope and lifetime."
    ],
    "challenge": "Create a helper declaration in a header and compile a two-source project locally.",
    "practice": [
      "lp-17-1"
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
        "body": "Bitwise operators work on the individual zeros and ones inside a number. `&` keeps bits that are 1 in both inputs; `|` keeps bits that are 1 in either input; `^` keeps bits that differ; `~` flips all bits of the promoted integer type. These are different from the yes-or-no operators `&&` and `||`.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    unsigned int a, b;\n    printf(\"Enter two nonnegative integers:\\n\");\n    if (scanf(\"%u %u\", &a, &b) != 2)\n        return 1;\n    printf(\"AND: %u\\nOR: %u\\nXOR: %u\\n\", a & b, a | b, a ^ b);\n    return 0;\n}",
        "output": "Enter two nonnegative integers:\nAND: 1\nOR: 7\nXOR: 6\n",
        "input": "5 3\n"
      },
      {
        "title": "Shifts",
        "body": "For an unsigned number, `<<` shifts bits toward larger place values and `>>` shifts toward smaller ones. The number of positions to shift must be zero or greater, and smaller than the number of bits in the promoted left value. Avoid unsafe signed shifts.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    unsigned int x;\n    printf(\"Enter a small nonnegative integer:\\n\");\n    if (scanf(\"%u\", &x) != 1)\n        return 1;\n    printf(\"%u %u\\n\", x << 1, x >> 1);\n    return 0;\n}",
        "output": "Enter a small nonnegative integer:\n10 2\n",
        "input": "5\n"
      },
      {
        "title": "Flags and masks",
        "body": "A flag is one bit that records whether something is on or off. A mask picks particular bits. Use OR to turn a flag on, AND with the opposite mask to turn it off, and AND followed by `!= 0` to test it. The selected bit's actual value might be 2, 4, 8, and so on rather than 1.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    enum { READ = 1u, WRITE = 2u, EXECUTE = 4u };\n    unsigned int flags;\n    printf(\"Enter flags (0 to 7; read=1, write=2, execute=4):\\n\");\n    if (scanf(\"%u\", &flags) != 1 || flags > 7)\n        return 1;\n    flags &= ~(unsigned int)WRITE;\n    printf(\"Can read: %d\\n\", (flags & READ) != 0);\n    return 0;\n}",
        "output": "Enter flags (0 to 7; read=1, write=2, execute=4):\nCan read: 1\n",
        "input": "3\n"
      },
      {
        "title": "Fixed-width types",
        "body": "Sometimes the number of bits matters. stdint.h includes types such as uint32_t on systems that support exactly 32 bits, as well as minimum-width types. Use the matching format macros from inttypes.h instead of assuming the type is the same as int.",
        "code": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n\nint main(void) {\n    uint32_t flags;\n    printf(\"Enter a hexadecimal value (up to 8 digits):\\n\");\n    if (scanf(\"%8\" SCNx32, &flags) != 1)\n        return 1;\n    printf(\"Hex: %08\" PRIx32 \"\\n\", flags);\n    return 0;\n}",
        "output": "Enter a hexadecimal value (up to 8 digits):\nHex: 12345678\n",
        "input": "12345678\n"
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
        "body": "Linear search means checking items one at a time from left to right. When you find a match, report its index. If no item matches, use a special answer like -1. Read the question to see if it wants the position starting at 0 or 1.",
        "code": "#include <stdio.h>\nint find(const int a[], int n, int target) {\n    for (int i = 0; i < n; i++)\n        if (a[i] == target)\n            return i;\n    return -1;\n}\nint main(void) {\n    int a[4], target;\n    printf(\"Enter four integers and a target:\\n\");\n    for (int i = 0; i < 4; i++)\n        if (scanf(\"%d\", &a[i]) != 1)\n            return 1;\n    if (scanf(\"%d\", &target) != 1)\n        return 1;\n    printf(\"%d\\n\", find(a, 4, target));\n    return 0;\n}",
        "output": "Enter four integers and a target:\n1\n",
        "input": "7 2 9 2 2\n"
      },
      {
        "title": "Binary search",
        "body": "Binary search works on a sorted list. Look at the middle item, then discard the half that cannot contain the target. Repeat until you find the answer or there is nowhere left to look. Calculate the midpoint as lo + (hi - lo) / 2, and move the boundary past it.",
        "code": "#include <stdio.h>\nint search(const int a[], int n, int target) {\n    int lo = 0, hi = n - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == target)\n            return mid;\n        if (a[mid] < target)\n            lo = mid + 1;\n        else\n            hi = mid - 1;\n    }\n    return -1;\n}\nint main(void) {\n    int a[] = {1, 3, 5, 7, 9}, target;\n    printf(\"Enter target to find in 1 3 5 7 9:\\n\");\n    if (scanf(\"%d\", &target) != 1)\n        return 1;\n    printf(\"%d\\n\", search(a, 5, target));\n    return 0;\n}",
        "output": "Enter target to find in 1 3 5 7 9:\n3\n",
        "input": "7\n"
      },
      {
        "title": "Selection sort",
        "body": "Selection sort is like arranging cards by finding the smallest remaining card and moving it into the next open place. Repeat for each position. Do not search the part that is already sorted. Try mixed numbers and numbers in reverse order.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a[4];\n    printf(\"Enter four integers:\\n\");\n    if (scanf(\"%d %d %d %d\", &a[0], &a[1], &a[2], &a[3]) != 4)\n        return 1;\n    for (int i = 0; i < 3; i++) {\n        int min = i;\n        for (int j = i + 1; j < 4; j++)\n            if (a[j] < a[min])\n                min = j;\n        int temp = a[i];\n        a[i] = a[min];\n        a[min] = temp;\n    }\n    for (int i = 0; i < 4; i++)\n        printf(\"%d%s\", a[i], i == 3 ? \"\\n\" : \" \");\n    return 0;\n}",
        "output": "Enter four integers:\n1 2 5 9\n",
        "input": "5 2 9 1\n"
      },
      {
        "title": "Big O",
        "body": "Big O describes how the work grows as a list gets bigger. O(1) is roughly the same amount of work; O(n) grows in proportion to the number of items; O(log n) repeatedly cuts the remaining work in half; and O(n²) grows much faster. It is not an exact time in seconds."
      },
      {
        "title": "Library qsort",
        "body": "`qsort` is a library function that puts an array in order. Give it the array, number of items, item size and a function that compares two items. The comparator returns a negative number, zero or a positive number depending on their order. Comparing the values is safer than subtracting huge integers."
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
        "body": "A stack works like a pile of plates: the last plate you put on is the first to come off. Push adds an item; pop removes the newest item. Keep a count of stored values, check for an empty stack before popping, and check there is room before pushing.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int stack[5], size = 0;\n    int a, b;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2)\n        return 1;\n    stack[size++] = a;\n    stack[size++] = b;\n    if (size > 0)\n        printf(\"Pop: %d\\n\", stack[--size]);\n    printf(\"Remaining: %d\\n\", size);\n    return 0;\n}",
        "output": "Enter two integers:\nPop: 20\nRemaining: 1\n",
        "input": "10 20\n"
      },
      {
        "title": "Queue: first in, first out",
        "body": "A queue works like a line at a store: the first person to join is first to leave. A circular array lets the front and tail labels loop around when they reach the end. Track the number of stored items separately, so you can tell whether the queue is empty or full.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int queue[3];\n    printf(\"Enter three integers:\\n\");\n    if (scanf(\"%d %d %d\", &queue[0], &queue[1], &queue[2]) != 3)\n        return 1;\n    int front = 0, size = 3;\n    while (size > 0) {\n        printf(\"%d\\n\", queue[front]);\n        front = (front + 1) % 3;\n        size--;\n    }\n    return 0;\n}",
        "output": "Enter three integers:\n10\n20\n30\n",
        "input": "10 20 30\n"
      },
      {
        "title": "Linked lists",
        "body": "A linked list is a chain of records called nodes. Each node holds a value and the address of the next node. To add to the front, point the new node to the old first node and update the head. Before freeing a node, remember the next address so you do not lose the rest of the chain.",
        "code": "#include <stdio.h>\n#include <stdlib.h>\nstruct Node {\n    int value;\n    struct Node *next;\n};\nint main(void) {\n    struct Node *head = NULL;\n    int values[3];\n    printf(\"Enter three integers:\\n\");\n    for (int i = 0; i < 3; i++)\n        if (scanf(\"%d\", &values[i]) != 1)\n            return 1;\n    for (int i = 0; i < 3; i++) {\n        struct Node *node = malloc(sizeof *node);\n        if (!node) {\n            while (head) {\n                struct Node *next = head->next;\n                free(head);\n                head = next;\n            }\n            return 1;\n        }\n        node->value = values[i];\n        node->next = head;\n        head = node;\n    }\n    while (head) {\n        struct Node *next = head->next;\n        printf(\"%d\\n\", head->value);\n        free(head);\n        head = next;\n    }\n    return 0;\n}",
        "output": "Enter three integers:\n3\n2\n1\n",
        "input": "1 2 3\n"
      },
      {
        "title": "Trees and hash tables",
        "body": "A tree links records like a family tree, with parents and children. A balanced search tree can help find sorted values quickly. A hash table uses a rule to choose a bucket for a key, and handles two keys that land in the same bucket. These are next-level structures after pointers and linked lists."
      },
      {
        "title": "Project: score manager",
        "body": "Build a small score manager using a Student structure with a name and score. Start with one menu action, such as adding a record. Then list, search and calculate an average. Check empty and full lists. Test each helper before combining them. Add more features only once the simple version works."
      }
    ],
    "mistakes": [
      "Popping from an empty stack or queue.",
      "Losing the next pointer before freeing a node.",
      "Building the entire project before testing individual functions."
    ],
    "challenge": "Build the score manager with the menu, array and search helpers. Upgrade to dynamic allocation after the simple version works.",
    "practice": [
      "lp-20-1",
      "lp-20-2"
    ]
  },
  {
    "title": "Introduction to C programming",
    "overview": "Start here if you have never coded. Learn what a program is, what C is used for and what a small program looks like.",
    "goals": [
      "Understand what a program and the C language are",
      "Recognize things people build with C",
      "Explain why C is useful and how it differs from C++",
      "See what a small C program looks like"
    ],
    "topics": [
      {
        "title": "What is a program?",
        "body": "Imagine giving someone directions to make a sandwich: get bread, add filling, and put the slices together. A computer needs instructions in a similar way. A **program** is a list of instructions a computer follows. The act of writing those instructions is programming."
      },
      {
        "title": "What is the C language?",
        "body": "**C** is a language for giving instructions to computers. Instead of writing a sentence like 'show a message,' you use C's rules and symbols. You will write those rules in a file ending in `.c`. You do not need to know them yet."
      },
      {
        "title": "Source, compiler and program",
        "body": "Three things work together. **Code** is the text you write. A **compiler** is a tool that checks the text and changes it into a program the computer can run. **Output** is what the program shows you. CodeZario handles the compiler in your browser, so you can start here."
      },
      {
        "title": "Where is C used?",
        "body": "C began at Bell Labs in the early 1970s as part of the development of Unix. It is used in things such as operating systems, small devices and tools that talk to computer hardware. Picture a washing machine checking whether its door is closed before it starts. C can help write the instructions for tasks like that."
      },
      {
        "title": "Why learn C?",
        "body": "C helps you learn how to give clear instructions, store information, make choices and repeat tasks. Later you will learn how computers manage memory. Those ideas are useful in many languages. You can learn them one at a time; you do not have to remember every rule today."
      },
      {
        "title": "C and C++ are different languages",
        "body": "C and C++ look similar, but they are separate languages with different rules. C++ grew from C and adds tools for organizing bigger programs. Some of those tools have names such as classes and templates. You do not need to learn them now. This course teaches C."
      },
      {
        "title": "A first look at C code",
        "body": "Here is your first look at a C program. It tells the computer to display one message. Notice the message inside the quotation marks and the output below the code. You will learn what every line means in the next lesson; there is no need to type it yet.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Welcome to C!\\n\");\n    return 0;\n}",
        "output": "Welcome to C!",
        "lineNotes": [
          "Include the printing tools. This line makes printf available. You can keep it at the top for now; we will learn headers later.",
          "A blank line makes the code easier to read. It does not give the computer a new instruction.",
          "Start the program here. main is the starting place. int means it returns a whole number when it finishes. void inside the parentheses means main receives no starting information in this example. The { opens its group of instructions.",
          "Display the words Welcome to C! and move to a new line.",
          "Finish main and report that it ran normally by returning the number 0.",
          "The closing brace tells C that the main group of instructions is finished."
        ]
      },
      {
        "title": "What comes next?",
        "body": "The next lesson will teach you how to open Practice, type a short program and run it. Then you will learn why the brackets, punctuation and other parts are there. You can move slowly and repeat an example whenever you need to."
      }
    ],
    "mistakes": [
      "Thinking that C and C++ are the same language.",
      "Trying to memorize the code before learning what each part does.",
      "Assuming programming requires advanced math or prior experience."
    ],
    "challenge": "In your own words, explain one practical use of C and why someone might want to learn it.",
    "practice": []
  },
  {
    "title": "Get started: your first C program",
    "overview": "Make your computer display its first message. Read the simple line guide, type your program, and run it right here in CodeZario.",
    "goals": [
      "Find the Practice editor and output",
      "Understand what each line of the first program does",
      "Type and run a simple program",
      "Change a message and see what happens"
    ],
    "topics": [
      {
        "title": "Get your workspace ready",
        "body": "Click **Practice** near the top of this page. An editor appears beside the lesson, or below it on a small screen. An editor is a place to type code. The first tab is `main.c`; the `.c` ending means it contains C code. You can keep several programs using New tab."
      },
      {
        "title": "How running a program works",
        "body": "Writing code alone does not make the computer do anything. Click **Run code** to ask CodeZario to check and run the instructions. Watch **Practice output** below the editor: that is where the program displays its messages and where you type input if a program asks for it. There is no separate installation or terminal window needed for lesson Practice."
      },
      {
        "title": "Write and run your first program",
        "body": "Your goal is to see how written instructions turn into a message on the screen. Read the short line-by-line guide below the example first. Then type the example into Practice yourself, which helps you remember the symbols. If you prefer, use Copy code and paste into an empty file, or replace all starter code first. Select Run code. Look for `CodeZario ready!` in Practice output.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"CodeZario ready!\\n\");\n    return 0;\n}",
        "output": "CodeZario ready!",
        "lineNotes": [
          "Include the printing tools. This line makes printf available. You can keep it at the top for now; we will learn headers later.",
          "A blank line makes the code easier to read. It does not give the computer a new instruction.",
          "Start the program here. main is the starting place. int means it returns a whole number when it finishes. void inside the parentheses means main receives no starting information in this example. The { opens its group of instructions.",
          "Print the words inside the quotes. The \\n adds a line break afterward. The semicolon marks the end of this print instruction.",
          "Finish main and report that it ran normally by returning the number 0.",
          "The closing brace tells C that the main group of instructions is finished."
        ]
      },
      {
        "title": "Understand the parts",
        "body": "Let's slow down. A C program needs a starting point and instructions. The first example's **line guide** explains the header, the main function, the curly braces, the print instruction and the return value. Don't try to memorize all the technical names yet. Think of each line as doing a small job."
      },
      {
        "title": "Change the printed message",
        "body": "Try changing what the computer says. Inside the quotation marks, replace the message with your own words. `\\n` means move to a new line. Run the example and notice that it prints two separate lines. Use New tab to try it without changing your first program.",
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
        "body": "This example contains three print instructions. The first one does not have `\\n`, so the next message starts on the same line. Predict what will appear, then run it. The computer follows the instructions from top to bottom.",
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
        "title": "If the program fails to compile",
        "body": "Errors are normal, even for experienced programmers. In Practice output, look for the first error message and its line number. Check the quotes, closing braces and semicolon at the end of the print instruction. Try removing one semicolon from a copy of your code, run it, then put the semicolon back and run again."
      }
    ],
    "mistakes": [
      "Pasting a full program inside another main function. Replace all the starter code before pasting.",
      "Leaving out the quotation marks around the message.",
      "Forgetting the semicolon after printf.",
      "Mistaking the editor's code for the output shown below it."
    ],
    "challenge": "Change the two output messages to your name and a course you want to learn.",
    "practice": [
      "lp-22-1",
      "lp-22-2",
      "lp-22-3",
      "lp-22-4",
      "lp-22-5"
    ]
  }
]);
