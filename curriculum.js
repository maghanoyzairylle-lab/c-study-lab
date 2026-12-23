// Original CodeZario lessons. Topic coverage checked against the C tutorial and ISO WG14 C standard.
// Value-based examples let learners enter and test their own inputs.
studyLessons.splice(0, studyLessons.length, ...[
  {
    "title": "Algorithms and tracing",
    "overview": "Think about a problem before typing code. Identify the data entered, the operations or decisions to perform, and the exact result. An algorithm is a series of instructions that solves a problem and eventually finishes.",
    "goals": [
      "Identify input, process and output",
      "Trace every variable change",
      "Test normal, boundary and invalid cases"
    ],
    "topics": [
      {
        "title": "Plan a problem",
        "body": "A payment program receives a price and payment. It compares them, calculates change if the payment is sufficient, and otherwise reports the amount missing. Write those steps in ordinary words before translating them into C."
      },
      {
        "title": "Pseudocode and flowcharts",
        "body": "READ a number. IF its remainder after division by 2 is zero, PRINT Even. OTHERWISE, PRINT Odd. Pseudocode is not C; it is a plan. A flowchart gives decisions two exits and joins them back into the final result."
      },
      {
        "title": "Trace a running sum",
        "body": "Make a table with one row per iteration. For the values 2, 4, and 6, sum starts at zero, becomes 2, 6 and then 12. Record the actual value instead of imagining several iterations at once. Try a different limit and trace the additional steps. You will study for loops in detail later.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int limit, total = 0;\n    printf(\"Enter even-number limit (2 to 100):\\n\");\n    if (scanf(\"%d\", &limit) != 1 || limit < 2 || limit > 100) return 1;\n    for (int i = 2; i <= limit; i += 2) {\n        total += i;\n        printf(\"%d -> %d\\n\", i, total);\n    }\n    return 0;\n}",
        "output": "Enter even-number limit (2 to 100):\n2 -> 2\n4 -> 6\n6 -> 12\n",
        "input": "6\n"
      },
      {
        "title": "Edge cases",
        "body": "For a passing grade of 75, test 74, 75 and 76. Also test invalid ranges if the task asks for validation. A maximum search should consider equal inputs and all-negative inputs. Decide the expected result before running a program."
      }
    ],
    "mistakes": [
      "Coding before understanding the required output.",
      "Only testing the sample.",
      "Ignoring zero, equality, and boundary cases."
    ],
    "challenge": "Trace a loop that adds 1 through 4, then implement it.",
    "practice": [
      "1-1",
      "1-2",
      "2-3"
    ]
  },
  {
    "title": "C syntax and program structure",
    "overview": "A C program uses declarations, expressions, statements and functions. The compiler translates source into runnable instructions. Start with a small correct structure and build from there.",
    "goals": [
      "Write a complete C program",
      "Use comments, variables and constants",
      "Understand statements and blocks"
    ],
    "topics": [
      {
        "title": "Headers and main",
        "body": "The stdio.h header declares standard input and output functions including printf. int main(void) is the entry point; void means no parameters. Returning 0 reports successful completion.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Ready!\\n\");\n    return 0;\n}",
        "output": "Ready!"
      },
      {
        "title": "Statements and blocks",
        "body": "Most statements end with a semicolon; braces group multiple statements into one block. Indentation helps you see the structure but does not change C semantics. A semicolon after if or while can accidentally make an empty statement.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int count = 3;\n    if (count > 0) {\n        printf(\"Positive count\\n\");\n    }\n    return 0;\n}",
        "output": "Positive count"
      },
      {
        "title": "Variables and identifiers",
        "body": "Declare a variable with its type and name before use. Names may contain letters, digits and underscores, but cannot start with a digit or be a C keyword; uppercase and lowercase differ. Initialize local variables. const marks an object you don't intend to change.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    const int maximum = 100;\n    int score = 75;\n    score = score + 5;\n    printf(\"%d of %d\\n\", score, maximum);\n    return 0;\n}",
        "output": "80 of 100"
      },
      {
        "title": "Comments and compiler messages",
        "body": "Use // for a single-line comment and /* ... */ for a block comment. Comments explain purpose or reasoning. Compile errors stop execution; read the first diagnostic and inspect the surrounding lines for missing braces, spelling or type errors."
      },
      {
        "title": "Multiple variables",
        "body": "Use meaningful names and choose the appropriate type. int seats = 4; reserves space and assigns an initial value. int empty = seats - occupied; evaluates an expression and stores the result.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int seats = 4;\n    int occupied = 3;\n    int empty = seats - occupied;\n    printf(\"Empty: %d\\n\", empty);\n    return 0;\n}",
        "output": "Empty: 1"
      }
    ],
    "mistakes": [
      "Forgetting a semicolon or closing brace.",
      "Using an uninitialized local variable.",
      "Changing a variable name's capitalization."
    ],
    "challenge": "Write a program that subtracts a 40-peso expense from a 200-peso balance.",
    "practice": [
      "1-4",
      "2-3"
    ]
  },
  {
    "title": "Input and output",
    "overview": "A prompt tells the learner what to enter; scanf reads a value; printf formats the result. Practice matching the exact words and punctuation requested by an exercise.",
    "goals": [
      "Read and print integers, decimals and strings",
      "Use correct format specifiers and address operators",
      "Validate input and understand whitespace"
    ],
    "topics": [
      {
        "title": "Printing text and numbers",
        "body": "printf displays a format string. %d represents an int, \\n adds a newline, and %% displays a percent sign. The additional arguments must match the format specifiers.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int completed = 8;\n    printf(\"Completed: %d\\n\", completed);\n    printf(\"Progress: 80%%\\n\");\n    return 0;\n}",
        "output": "Completed: 8\nProgress: 80%"
      },
      {
        "title": "Reading with scanf",
        "body": "scanf generally needs the address of the destination variable. Use & with int, float, double or char variables. Its return value tells how many inputs were converted successfully.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int age;\n    printf(\"Enter age: \");\n    if (scanf(\"%d\", &age) != 1) {\n        printf(\"Invalid input\\n\");\n        return 1;\n    }\n    printf(\"Age: %d\\n\", age);\n    return 0;\n}",
        "output": "Enter age: Age: 18\n",
        "input": "18\n"
      },
      {
        "title": "Format specifiers",
        "body": "%d prints or reads int; %lld matches long long; %c matches char; %s matches a C string. scanf uses %f for float * and %lf for double *; printf uses %f for double. %.2f prints exactly two decimal digits. Try 19.995 or 7.5 to see the displayed precision.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    double price;\n    printf(\"Enter price:\\n\");\n    if (scanf(\"%lf\", &price) != 1) return 1;\n    printf(\"Price: %.2f\\n\", price);\n    return 0;\n}",
        "output": "Enter price:\nPrice: 12.35\n",
        "input": "12.346\n"
      },
      {
        "title": "Whitespace and bounded words",
        "body": "Numeric scanf conversions skip whitespace. For a character after previous input use scanf(\" %c\", &choice). For char word[20], use %19s and pass word, reserving one byte for its null terminator.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char word[20];\n    printf(\"Enter word: \");\n    if (scanf(\"%19s\", word) != 1) return 1;\n    printf(\"Word: %s\\n\", word);\n    return 0;\n}",
        "output": "Enter word: Word: hello\n",
        "input": "hello\n"
      },
      {
        "title": "Exact output and prompts",
        "body": "Tests compare program output literally except where the checker explicitly normalizes it. Input values typed by the learner are not output from printf. Match the given label, capitalization and spaces. Some consoles require fflush(stdout) before a blocking input if a prompt has no newline."
      }
    ],
    "mistakes": [
      "Using the wrong scanf format.",
      "Forgetting & on scalar inputs.",
      "Adding extra text that the test did not request."
    ],
    "challenge": "Read two integers and print Sum: followed by their total.",
    "practice": [
      "8-1",
      "1-2",
      "8-5",
      "10-1"
    ]
  },
  {
    "title": "Operators",
    "overview": "Operators perform arithmetic, update values and test conditions. The result type, precedence and order of calculations matter.",
    "goals": [
      "Calculate with arithmetic and remainder",
      "Use assignment and increments",
      "Combine comparisons and predict precedence"
    ],
    "topics": [
      {
        "title": "Arithmetic operators",
        "body": "Addition, subtraction and multiplication calculate numeric results. Integer division truncates toward zero. % returns the integer remainder; dividing or taking remainder by zero is undefined. Cast one operand before dividing to preserve a fraction. Try other small numbers. Keep the second value nonzero because division by zero is invalid.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    printf(\"Enter two integers (second nonzero):\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2) return 1;\n    if (b == 0) { puts(\"Cannot divide by zero\"); return 1; }\n    printf(\"Sum: %d\\n\", a + b);\n    printf(\"Quotient: %d\\n\", a / b);\n    printf(\"Remainder: %d\\n\", a % b);\n    printf(\"Decimal: %.1f\\n\", (double)a / b);\n    return 0;\n}",
        "output": "Enter two integers (second nonzero):\nSum: 22\nQuotient: 3\nRemainder: 2\nDecimal: 3.4\n",
        "input": "17 5\n"
      },
      {
        "title": "Remainder and digits",
        "body": "For any even integer n % 2 is zero. For a nonnegative integer n % 10 gives its last digit and n / 10 removes that digit. This is the basis of digit sums, reverse numbers and palindrome exercises. Try 583 or 9.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf(\"Enter a nonnegative integer:\\n\");\n    if (scanf(\"%d\", &n) != 1) return 1;\n    printf(\"Last: %d\\n\", n % 10);\n    printf(\"Remaining: %d\\n\", n / 10);\n    return 0;\n}",
        "output": "Enter a nonnegative integer:\nLast: 2\nRemaining: 47\n",
        "input": "472\n"
      },
      {
        "title": "Assignment and updates",
        "body": "= stores a value; +=, -=, *=, /= and %= perform the operation then update. Prefix ++i increments before returning the value of the expression; postfix i++ returns the old value. Use standalone increments when learning. Try a different starting total. The updates still happen in the same order.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int total;\n    printf(\"Enter starting total:\\n\");\n    if (scanf(\"%d\", &total) != 1) return 1;\n    total += 5;\n    total *= 2;\n    printf(\"%d\\n\", total);\n    int i = 3;\n    printf(\"%d\\n\", i++);\n    printf(\"%d\\n\", i);\n    return 0;\n}",
        "output": "Enter starting total:\n30\n3\n4\n",
        "input": "10\n"
      },
      {
        "title": "Comparison and logical operators",
        "body": "==, !=, <, <=, > and >= produce true (1) or false (0). && requires both conditions; || requires either; ! negates. Range checks must use two comparisons, not 0 <= x <= 100. Try 101, -2, and 85 to see how the truth values change.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int grade;\n    printf(\"Enter grade:\\n\");\n    if (scanf(\"%d\", &grade) != 1) return 1;\n    printf(\"Valid: %d\\n\", grade >= 0 && grade <= 100);\n    printf(\"Invalid: %d\\n\", grade < 0 || grade > 100);\n    return 0;\n}",
        "output": "Enter grade:\nValid: 1\nInvalid: 0\n",
        "input": "85\n"
      },
      {
        "title": "Precedence and short-circuiting",
        "body": "Multiplication, division and remainder bind before addition and subtraction. Parentheses clarify intention. && skips its right operand if the left is false; || skips its right operand if the left is true. This can protect against division by zero. Try 12 3 and 12 0. The second case demonstrates short-circuiting.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2) return 1;\n    printf(\"%d\\n\", 2 + 3 * 4);\n    printf(\"%d\\n\", (2 + 3) * 4);\n    if (b != 0 && a / b > 1) printf(\"Yes\\n\");\n    else printf(\"Safe check\\n\");\n    return 0;\n}",
        "output": "Enter two integers:\n14\n20\nSafe check\n",
        "input": "12 0\n"
      },
      {
        "title": "Conditional operator",
        "body": "condition ? value_if_true : value_if_false chooses an expression result. It is useful for a brief choice; for multi-step logic, prefer if/else. Change either number and observe which one is chosen.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2) return 1;\n    int larger = a > b ? a : b;\n    printf(\"%d\\n\", larger);\n    return 0;\n}",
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
      "1-1",
      "5-3",
      "6-1"
    ]
  },
  {
    "title": "Strings",
    "overview": "A C string is an array of characters ending in a null character, written '\\0'. An array must fit every visible character plus the terminator. Learn to traverse and compare strings safely.",
    "goals": [
      "Create and read a bounded string",
      "Traverse characters manually",
      "Use string and character functions"
    ],
    "topics": [
      {
        "title": "Character arrays",
        "body": "char word[6] = \"hello\" stores five letters and a null terminator. A character literal uses single quotes; a string literal uses double quotes. A string is not the same as one char. Try another word of at most 19 characters.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char word[20];\n    printf(\"Enter a word:\\n\");\n    if (scanf(\"%19s\", word) != 1) return 1;\n    printf(\"%s\\n%c\\n\", word, word[0]);\n    return 0;\n}",
        "output": "Enter a word:\nhello\nh\n",
        "input": "hello\n"
      },
      {
        "title": "Whole-line input",
        "body": "scanf %s reads a word, whereas fgets can read spaces. fgets keeps a newline when it fits; strcspn can locate it for removal. Check that input succeeded.",
        "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char line[80];\n    printf(\"Enter a line of text:\\n\");\n    if (!fgets(line, sizeof line, stdin)) return 1;\n    line[strcspn(line, \"\\n\")] = '\\0';\n    printf(\"You typed: %s\\n\", line);\n    return 0;\n}",
        "output": "Enter a line of text:\nYou typed: Code Zario\n",
        "input": "Code Zario\n"
      },
      {
        "title": "Traverse and count",
        "body": "Start at index 0 and move until the null terminator; the index is then the length. The null terminator is not counted. Use array indexing to reverse words or count matching characters. Try a longer or shorter word.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char word[80];\n    printf(\"Enter a word:\\n\");\n    if (scanf(\"%79s\", word) != 1) return 1;\n    int i = 0;\n    while (word[i] != '\\0') i++;\n    printf(\"Length: %d\\n\", i);\n    return 0;\n}",
        "output": "Enter a word:\nLength: 5\n",
        "input": "loops\n"
      },
      {
        "title": "String functions",
        "body": "strlen returns the number of characters excluding the terminator; strcmp returns zero for exact equality. strcpy copies including the terminator but only use it when the destination is large enough. Arrays cannot be assigned using = after declaration. Try identical words and then change only capitalization.",
        "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char a[20], b[20];\n    printf(\"Enter two words:\\n\");\n    if (scanf(\"%19s %19s\", a, b) != 2) return 1;\n    printf(\"Length: %zu\\n\", strlen(a));\n    printf(\"Equal: %d\\n\", strcmp(a, b) == 0);\n    return 0;\n}",
        "output": "Enter two words:\nLength: 4\nEqual: 0\n",
        "input": "Code code\n"
      },
      {
        "title": "Character classification",
        "body": "ctype.h provides character tests and conversions. Cast char values to unsigned char before passing to these functions. Using tolower lets one comparison handle uppercase and lowercase vowels. Try words with different numbers of vowels.",
        "code": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char word[80];\n    printf(\"Enter a word:\\n\");\n    if (scanf(\"%79s\", word) != 1) return 1;\n    int count = 0;\n    for (int i = 0; word[i] != '\\0'; i++) {\n        int ch = tolower((unsigned char)word[i]);\n        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') count++;\n    }\n    printf(\"Vowels: %d\\n\", count);\n    return 0;\n}",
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
    "overview": "C's standard library provides reusable functions. Include the correct header, match argument types, and check results when failure is possible.",
    "goals": [
      "Recognize core headers",
      "Use numeric, string and character functions",
      "Generate testable pseudo-random practice values"
    ],
    "topics": [
      {
        "title": "Core headers",
        "body": "stdio.h provides input/output and files; stdlib.h provides allocation, conversion and random-number functions; string.h provides string and memory operations; math.h provides mathematical operations; ctype.h provides character tests. limits.h and stdint.h describe integer ranges and sizes."
      },
      {
        "title": "Math functions",
        "body": "sqrt returns a square root and fabs returns the absolute value of a floating-point value. pow computes a power. A local build may require -lm; use exact integer loops when the problem asks for a particular loop or exact integer arithmetic. Try 49 -8.2. Square roots need nonnegative input.",
        "code": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double root, value;\n    printf(\"Enter nonnegative root input and any decimal:\\n\");\n    if (scanf(\"%lf %lf\", &root, &value) != 2) return 1;\n    if (root < 0) return 1;\n    printf(\"Root: %.1f\\n\", sqrt(root));\n    printf(\"Absolute: %.1f\\n\", fabs(value));\n    return 0;\n}",
        "output": "Enter nonnegative root input and any decimal:\nRoot: 9.0\nAbsolute: 4.5\n",
        "input": "81 -4.5\n"
      },
      {
        "title": "String and character helpers",
        "body": "strlen counts characters; strcmp compares strings; strcspn locates the first occurrence of any character from a specified set. isdigit and tolower operate on character values. Cast to unsigned char before ctype functions. Try a lowercase letter, an uppercase letter, or a digit.",
        "code": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char letter;\n    printf(\"Enter a character:\\n\");\n    if (scanf(\" %c\", &letter) != 1) return 1;\n    printf(\"%c\\n\", tolower((unsigned char)letter));\n    printf(\"Digit? %d\\n\", !!isdigit((unsigned char)letter));\n    return 0;\n}",
        "output": "Enter a character:\nq\nDigit? 0\n",
        "input": "Q\n"
      },
      {
        "title": "Pseudo-random numbers",
        "body": "rand produces a sequence of pseudo-random integers. srand seeds the sequence; a fixed seed makes tests repeatable on the same implementation. rand() % 6 + 1 gives a bounded practice die roll, possibly with small bias. It is not secure randomness. Try a different seed. The result is always a valid die roll.",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    unsigned int seed;\n    printf(\"Enter a seed:\\n\");\n    if (scanf(\"%u\", &seed) != 1) return 1;\n    srand(seed);\n    int roll = rand() % 6 + 1;\n    printf(\"Valid roll: %d\\n\", roll >= 1 && roll <= 6);\n    return 0;\n}",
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
      "10-3",
      "10-4",
      "3-7"
    ]
  },
  {
    "title": "Types and conversion",
    "overview": "Types describe what a variable can store and affect arithmetic, range and formatting. Understand what C converts before choosing the destination variable.",
    "goals": [
      "Choose integer, floating-point and character types",
      "Use casts and constants",
      "Avoid overflow and truncated averages"
    ],
    "topics": [
      {
        "title": "Integer types and sizes",
        "body": "int represents whole numbers. short, long and long long have different minimum ranges; actual byte sizes depend on the implementation. Signed types represent negative values; unsigned types wrap modulo their range. sizeof measures bytes; sizeof(char) is always 1."
      },
      {
        "title": "Decimals, characters and booleans",
        "body": "float and double approximate real numbers; double normally has greater precision. char stores a character-sized value. bool from stdbool.h can express true or false. Try another initial or change active to zero.",
        "code": "#include <stdio.h>\n#include <stdbool.h>\n\nint main(void) {\n    double distance;\n    char initial;\n    int activeInput;\n    printf(\"Enter initial, distance and active (0 or 1):\\n\");\n    if (scanf(\"%c %lf %d\", &initial, &distance, &activeInput) != 3) return 1;\n    bool active = activeInput != 0;\n    printf(\"%c %.1f %d\\n\", initial, distance, active);\n    return 0;\n}",
        "output": "Enter initial, distance and active (0 or 1):\nZ 7.5 1\n",
        "input": "Z 7.5 1\n"
      },
      {
        "title": "Implicit and explicit conversion",
        "body": "Assigning an int to double converts it. Casting a floating value to an integer truncates its fractional part if the integral result is representable. Conversions happen before an expression is evaluated, so cast an operand before division. Try 9 2 to see the difference between integer and decimal division.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int sum, count;\n    printf(\"Enter sum and nonzero count:\\n\");\n    if (scanf(\"%d %d\", &sum, &count) != 2) return 1;\n    if (count == 0) return 1;\n    double wrong = sum / count;\n    double average = (double)sum / count;\n    printf(\"%.2f %.2f\\n\", wrong, average);\n    return 0;\n}",
        "output": "Enter sum and nonzero count:\n2.00 2.75\n",
        "input": "11 4\n"
      },
      {
        "title": "Constants, range, and overflow",
        "body": "const marks an object that should not change. Signed overflow is undefined, so choose a type that can represent intermediate values. Use limit macros in limits.h and exact-width types in stdint.h where supported. Try other numbers within this range to keep the product safe.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    const int limit = 100;\n    long long a, b;\n    printf(\"Enter two numbers from -1000000 to 1000000:\\n\");\n    if (scanf(\"%lld %lld\", &a, &b) != 2) return 1;\n    if (a < -1000000 || a > 1000000 || b < -1000000 || b > 1000000) return 1;\n    long long big = a * b;\n    printf(\"%d %lld\\n\", limit, big);\n    return 0;\n}",
        "output": "Enter two numbers from -1000000 to 1000000:\n100 10000000000\n",
        "input": "100000 100000\n"
      },
      {
        "title": "Matching types to formats",
        "body": "Use %d for int, %u for unsigned int, %lld for long long, %zu for size_t, %c for char and %s for strings. Use %lf to read double and %.2f to print a double with two decimal places."
      }
    ],
    "mistakes": [
      "Casting after integer division.",
      "Assuming every int is four bytes.",
      "Letting a signed intermediate calculation overflow."
    ],
    "challenge": "Average 1, 2 and 2 to two decimal places without integer truncation.",
    "practice": [
      "8-5",
      "11-3",
      "2-5"
    ]
  },
  {
    "title": "Functions",
    "overview": "Functions let you name and reuse a calculation or task. A definition has a return type, name, parameters and body; calls supply arguments and receive a result if the function returns one.",
    "goals": [
      "Define and call helper functions",
      "Understand parameters, returns and void",
      "Use declarations and scope"
    ],
    "topics": [
      {
        "title": "Definition and call",
        "body": "A definition specifies its input types and return value. main can call the helper and store the returned answer. Try changing the values passed to add.",
        "code": "#include <stdio.h>\nint add(int a, int b) { return a + b; }\nint main(void) {\n    int a, b;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2) return 1;\n    int total = add(a, b);\n    printf(\"%d\\n\", total);\n    return 0;\n}",
        "output": "Enter two integers:\n13\n",
        "input": "8 5\n"
      },
      {
        "title": "Pass by value",
        "body": "Ordinary parameters receive copies of argument values. Changing a copy does not update the caller's variable. Passing an address lets a helper modify the original through a pointer. Try another score. The original remains unchanged outside the function.",
        "code": "#include <stdio.h>\nvoid change(int n) { n = 99; printf(\"Inside: %d\\n\", n); }\nint main(void) {\n    int score;\n    printf(\"Enter score:\\n\");\n    if (scanf(\"%d\", &score) != 1) return 1;\n    change(score);\n    printf(\"Outside: %d\\n\", score);\n    return 0;\n}",
        "output": "Enter score:\nInside: 99\nOutside: 10\n",
        "input": "10\n"
      },
      {
        "title": "Return values and void",
        "body": "return ends a function immediately. A non-void function should return a value of its declared type on all relevant paths. A void function performs an action without returning a value; return; can exit early. Try 8 or -3 to test both results.",
        "code": "#include <stdio.h>\nint isEven(int n) { return n % 2 == 0; }\nvoid printRemark(int n) { printf(\"%s\\n\", isEven(n) ? \"Even\" : \"Odd\"); }\nint main(void) {\n    int n;\n    printf(\"Enter an integer:\\n\");\n    if (scanf(\"%d\", &n) != 1) return 1;\n    printRemark(n);\n    return 0;\n}",
        "output": "Enter an integer:\nOdd\n",
        "input": "7\n"
      },
      {
        "title": "Declarations and scope",
        "body": "A prototype tells the compiler about a helper before a call. Local variables are visible in their enclosing block; function parameters are local to the function. A global may be visible across functions, but prefer passing inputs explicitly. Try 3 or -5.",
        "code": "#include <stdio.h>\nint square(int n);\nint main(void) {\n    int n;\n    printf(\"Enter a small integer:\\n\");\n    if (scanf(\"%d\", &n) != 1) return 1;\n    printf(\"%d\\n\", square(n));\n    return 0;\n}\nint square(int n) { return n * n; }",
        "output": "Enter a small integer:\n36\n",
        "input": "6\n"
      },
      {
        "title": "Separate calculation from printing",
        "body": "Let main handle input and output while a helper computes the result. This helps you test the helper independently. Avoid returning inside a search loop before every necessary candidate is inspected."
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
    "overview": "Conditions let C select which instructions run. Translate each rule into comparisons, and make sure boundaries and invalid values produce deliberate results.",
    "goals": [
      "Use if, else if, else and switch",
      "Combine conditions and handle equality",
      "Test boundary cases"
    ],
    "topics": [
      {
        "title": "If and truth values",
        "body": "An if body runs when its expression is nonzero; zero is false. Braces group multiple statements. Adding braces to single-statement bodies helps when you add another line later. Try -4, 4, and 0. Only a negative number enters the if block; Done is printed in every case.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int number;\n    printf(\"Enter a number:\\n\");\n    if (scanf(\"%d\", &number) != 1) return 1;\n    if (number < 0) { printf(\"Negative\\n\"); }\n    printf(\"Done.\\n\");\n    return 0;\n}",
        "output": "Enter a number:\nNegative\nDone.\n",
        "input": "-4\n"
      },
      {
        "title": "Multiple exclusive branches",
        "body": "Use if/else when exactly one of two choices should run. In an else-if chain, the first true branch runs. Check invalid grades first and the highest valid threshold before lower thresholds. Try 95, 75, 74 and 101 to see the different branches.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int grade;\n    printf(\"Enter grade:\\n\");\n    if (scanf(\"%d\", &grade) != 1) return 1;\n    if (grade < 0 || grade > 100) printf(\"Invalid\\n\");\n    else if (grade >= 90) printf(\"Excellent\\n\");\n    else if (grade >= 75) printf(\"Passed\\n\");\n    else printf(\"Failed\\n\");\n    return 0;\n}",
        "output": "Enter grade:\nPassed\n",
        "input": "86\n"
      },
      {
        "title": "Nested and logical conditions",
        "body": "A nested if tests one condition inside another. && combines requirements; || combines alternatives. Negate a condition using !. Use a separate invalid-input branch to simplify classification. Try 19 0 or 17 1 to see the result when either condition fails.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int age, hasId;\n    printf(\"Enter age and ID status (1=yes, 0=no):\\n\");\n    if (scanf(\"%d %d\", &age, &hasId) != 2) return 1;\n    if (age >= 18 && hasId) printf(\"Allowed\\n\");\n    else printf(\"Not allowed\\n\");\n    return 0;\n}",
        "output": "Enter age and ID status (1=yes, 0=no):\nAllowed\n",
        "input": "19 1\n"
      },
      {
        "title": "Switch",
        "body": "A switch chooses an integer-compatible case. break exits the switch; otherwise execution can continue into the next case. default handles unmatched values. Try 1, 2, and 3 to exercise different switch cases.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int choice;\n    printf(\"Enter choice (1=Start, 2=Practice):\\n\");\n    if (scanf(\"%d\", &choice) != 1) return 1;\n    switch (choice) {\n        case 1: printf(\"Start\\n\"); break;\n        case 2: printf(\"Practice\\n\"); break;\n        default: printf(\"Invalid\\n\"); break;\n    }\n    return 0;\n}",
        "output": "Enter choice (1=Start, 2=Practice):\nPractice\n",
        "input": "2\n"
      },
      {
        "title": "Boundary testing",
        "body": "For range 0–100, test -1, 0, 50, 100 and 101. For equality, test matching and nonmatching values. Independent if statements can run several branches; else-if is useful for mutually exclusive categories."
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
    "overview": "Loops repeat instructions, arrays group values, and nested loops visit rows and columns. Choose the construct requested by the task and trace how the values change.",
    "goals": [
      "Use for, while and do-while",
      "Apply break and continue",
      "Trace nested loops and counters"
    ],
    "topics": [
      {
        "title": "For loop",
        "body": "A for loop includes initialization, a condition checked before each iteration and an update. It works well for known counting ranges. When the condition becomes false, the loop ends. Try a limit of 3 or 10.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf(\"Enter a limit from 1 to 100:\\n\");\n    if (scanf(\"%d\", &n) != 1) return 1;\n    if (n < 1 || n > 100) return 1;\n    for (int i = 1; i <= n; i++) printf(\"%d%s\", i, i == n ? \"\\n\" : \" \");\n    return 0;\n}",
        "output": "Enter a limit from 1 to 100:\n1 2 3 4 5\n",
        "input": "5\n"
      },
      {
        "title": "While loop",
        "body": "while checks before executing, so it may execute zero times. Initialize your variable before the loop and update it inside. Count digits by repeatedly dividing a positive integer by ten. Try 9 or 12345.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int n, digits = 0;\n    printf(\"Enter a positive integer:\\n\");\n    if (scanf(\"%d\", &n) != 1) return 1;\n    if (n <= 0) return 1;\n    while (n > 0) { digits++; n /= 10; }\n    printf(\"Digits: %d\\n\", digits);\n    return 0;\n}",
        "output": "Enter a positive integer:\nDigits: 4\n",
        "input": "5072\n"
      },
      {
        "title": "Do-while loop",
        "body": "do-while executes once before checking its condition. That makes it ideal for menus or input validation. Ask, read, then repeat if invalid. Put a semicolon after the final condition.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int grade;\n    do {\n        printf(\"Enter a grade: \");\n        if (scanf(\"%d\", &grade) != 1) return 1;\n    } while (grade < 0 || grade > 100);\n    printf(\"Grade: %d\\n\", grade);\n    return 0;\n}",
        "output": "Enter a grade: Enter a grade: Grade: 85\n",
        "input": "120\n85\n"
      },
      {
        "title": "Break and continue",
        "body": "break exits the innermost loop or switch. continue skips to the next iteration (including the update for a for loop). In while loops, ensure a changing variable still updates before continue. Try 5 or 11 to change where break stops the loop.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int stop;\n    printf(\"Enter a stopping value (1 to 11):\\n\");\n    if (scanf(\"%d\", &stop) != 1) return 1;\n    if (stop < 1 || stop > 11) return 1;\n    for (int i = 1; i <= 10; i++) {\n        if (i == stop) break;\n        if (i % 2 != 0) continue;\n        printf(\"%d\\n\", i);\n    }\n    return 0;\n}",
        "output": "Enter a stopping value (1 to 11):\n2\n4\n6\n",
        "input": "8\n"
      },
      {
        "title": "Nested loops and patterns",
        "body": "Outer loops select rows; inner loops select positions within a row. Print the newline after the inner loop finishes. If the shape is centered, separately count its leading spaces and symbols. Try 2 or 7 rows.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int rows;\n    printf(\"Enter rows (1 to 20):\\n\");\n    if (scanf(\"%d\", &rows) != 1) return 1;\n    if (rows < 1 || rows > 20) return 1;\n    for (int row = 1; row <= rows; row++) {\n        for (int col = 1; col <= row; col++) printf(\"*\");\n        printf(\"\\n\");\n    }\n    return 0;\n}",
        "output": "Enter rows (1 to 20):\n*\n**\n***\n****\n",
        "input": "4\n"
      },
      {
        "title": "Arrays, sentinels and accumulators",
        "body": "An N-element array has indices 0 to N−1. A sentinel such as 0 or -1 stops processing and usually isn't included in data. A counter increments by one; a sum adds each input. Initialize maximums from a real value when inputs may be negative."
      }
    ],
    "mistakes": [
      "Using for when the teacher requires while or do-while.",
      "Missing the update or creating an infinite loop.",
      "Looping to index N of an N-element array.",
      "Putting the row newline inside the inner loop."
    ],
    "challenge": "Print 1 through 5 with all three loop constructs, then solve a shape exercise.",
    "practice": [
      "2-1",
      "3-3",
      "4-3",
      "9-3",
      "7-5",
      "finals-5",
      "finals-6"
    ]
  },
  {
    "title": "Arrays and multidimensional arrays",
    "overview": "Arrays store related values of the same type in adjacent elements. Each index identifies an element. You must work within the bounds and pass the length when another function needs it.",
    "goals": [
      "Declare and traverse arrays",
      "Calculate total, maximum and mean",
      "Use arrays in functions and two-dimensional grids"
    ],
    "topics": [
      {
        "title": "Declare and initialize",
        "body": "int scores[5] allocates five integers at indices 0 through 4. An initializer supplies initial values, and omitted elements are zero-initialized. Uninitialized automatic arrays contain indeterminate values. This example deliberately uses initializers to teach array declaration; change the initializer values to experiment.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int scores[5] = {9, 7, 10, 8, 6};\n    printf(\"%d %d\\n\", scores[0], scores[4]);\n    return 0;\n}",
        "output": "9 6"
      },
      {
        "title": "Length and bounds",
        "body": "Within the scope of the actual array, sizeof array / sizeof array[0] yields the number of elements. A loop over N elements uses i < N, never i <= N. Access beyond the array is undefined. Change the initializer list to see how the element count follows it.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a[] = {2, 4, 6, 8};\n    size_t n = sizeof a / sizeof a[0];\n    for (size_t i = 0; i < n; i++) printf(\"%d\\n\", a[i]);\n    return 0;\n}",
        "output": "2\n4\n6\n8"
      },
      {
        "title": "Sum, mean, and maximum",
        "body": "Initialize the sum to zero, and initialize the maximum from the first actual element. This works even if every number is negative. Use a floating-point division for the average. Try all-negative values or numbers with the same maximum.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a[4];\n    printf(\"Enter four integers:\\n\");\n    if (scanf(\"%d %d %d %d\", &a[0], &a[1], &a[2], &a[3]) != 4) return 1;\n    int sum = 0, max = a[0];\n    for (int i = 0; i < 4; i++) {\n        sum += a[i];\n        if (a[i] > max) max = a[i];\n    }\n    printf(\"Max: %d\\nAverage: %.2f\\n\", max, (double)sum / 4);\n    return 0;\n}",
        "output": "Enter four integers:\nMax: -2\nAverage: -5.50\n",
        "input": "-7 -2 -9 -4\n"
      },
      {
        "title": "Two-dimensional arrays",
        "body": "int grid[2][3] means two rows and three columns. Use a nested row/column loop and index grid[row][col]. An array of strings can use char words[3][20], each row containing up to 19 characters plus the terminator. Try a different set of six values.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int grid[2][3];\n    printf(\"Enter six integers:\\n\");\n    for (int row = 0; row < 2; row++) {\n        for (int col = 0; col < 3; col++) {\n            if (scanf(\"%d\", &grid[row][col]) != 1) return 1;\n        }\n    }\n    for (int row = 0; row < 2; row++) {\n        for (int col = 0; col < 3; col++) printf(\"%d%s\", grid[row][col], col == 2 ? \"\\n\" : \" \");\n    }\n    return 0;\n}",
        "output": "Enter six integers:\n1 2 3\n4 5 6\n",
        "input": "1 2 3 4 5 6\n"
      },
      {
        "title": "Pass arrays to functions",
        "body": "A parameter declared as an array is adjusted to a pointer. Pass its length as a separate parameter, because sizeof on that parameter measures the pointer, not the original array. const protects elements from changes through that parameter. Try changing the three array values.",
        "code": "#include <stdio.h>\nint sum(const int a[], int n) {\n    int result = 0;\n    for (int i = 0; i < n; i++) result += a[i];\n    return result;\n}\nint main(void) {\n    int points[3];\n    printf(\"Enter three integers:\\n\");\n    if (scanf(\"%d %d %d\", &points[0], &points[1], &points[2]) != 3) return 1;\n    printf(\"%d\\n\", sum(points, 3));\n    return 0;\n}",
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
    "overview": "A pointer holds the address of an object. You already pass addresses to scanf. Once you understand & and *, you can update caller variables, traverse arrays and manage dynamically allocated memory.",
    "goals": [
      "Distinguish value and address",
      "Declare, dereference and reassign pointers",
      "Pass addresses to functions and move within an array"
    ],
    "topics": [
      {
        "title": "Value, address and dereference",
        "body": "If int grade = 85, grade is the integer value and &grade is its address. int *p = &grade defines a pointer. The * in the declaration describes the pointer type; *p in an expression accesses the original value. Try 70. Both ways of reading the value give the same result.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int grade;\n    printf(\"Enter grade:\\n\");\n    if (scanf(\"%d\", &grade) != 1) return 1;\n    int *p = &grade;\n    printf(\"Value: %d\\n\", grade);\n    printf(\"Via pointer: %d\\n\", *p);\n    printf(\"Same address: %d\\n\", p == &grade);\n    return 0;\n}",
        "output": "Enter grade:\nValue: 85\nVia pointer: 85\nSame address: 1\n",
        "input": "85\n"
      },
      {
        "title": "Change the object or pointer",
        "body": "Assigning *p changes the value stored at the pointed-to address. Assigning p = &b changes the address stored in the pointer, not the old value. Trace each variable and pointer separately. The pointer writes replace the original values with 12 and 30.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2) return 1;\n    int *p = &a;\n    *p = 12;\n    p = &b;\n    *p = 30;\n    printf(\"%d %d\\n\", a, b);\n    return 0;\n}",
        "output": "Enter two integers:\n12 30\n",
        "input": "8 20\n"
      },
      {
        "title": "Pointer parameters",
        "body": "C passes arguments by value, including the address itself. The copied address still refers to the caller's original object. A swap helper can dereference both pointers to change the original values. Try different values and see them exchange positions.",
        "code": "#include <stdio.h>\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\nint main(void) {\n    int x, y;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &x, &y) != 2) return 1;\n    swap(&x, &y);\n    printf(\"%d %d\\n\", x, y);\n    return 0;\n}",
        "output": "Enter two integers:\n9 4\n",
        "input": "4 9\n"
      },
      {
        "title": "Pointers and arrays",
        "body": "In most expressions an array name is converted to a pointer to the first element. p+1 moves by one element, not one byte. Stay within the array or one past its end; don't dereference the one-past pointer. The pointer still reads the first and third array elements.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a[3];\n    printf(\"Enter three integers:\\n\");\n    if (scanf(\"%d %d %d\", &a[0], &a[1], &a[2]) != 3) return 1;\n    int *p = a;\n    printf(\"%d %d\\n\", *p, *(p + 2));\n    return 0;\n}",
        "output": "Enter three integers:\n3 9\n",
        "input": "3 6 9\n"
      },
      {
        "title": "NULL, const and pointer-to-pointer",
        "body": "Initialize a pointer to a valid address or NULL; check before dereferencing. const int *p prevents modification through p; int *const p keeps its address fixed. int **pp stores the address of an int pointer. Both dereferences read the number you entered.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf(\"Enter an integer:\\n\");\n    if (scanf(\"%d\", &n) != 1) return 1;\n    int *p = &n;\n    int **pp = &p;\n    if (p != NULL) printf(\"%d %d\\n\", *p, **pp);\n    return 0;\n}",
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
      "csit122-swap",
      "9-1",
      "9-5"
    ]
  },
  {
    "title": "Structures, enums, unions and typedef",
    "overview": "Structures represent related fields of different types as a single record. Enums give names to integer constants; typedef introduces an alias; unions let members share storage.",
    "goals": [
      "Declare and initialize records",
      "Use arrays and pointers to structures",
      "Choose enums, typedefs and unions"
    ],
    "topics": [
      {
        "title": "Structure fields",
        "body": "Define a struct with field declarations, create an object, then access individual members using a dot. A record may contain numbers, strings, arrays or nested records. Try a different name and score.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    struct Student { char name[20]; int score; };\n    struct Student s;\n    printf(\"Enter student name (one word) and score:\\n\");\n    if (scanf(\"%19s %d\", s.name, &s.score) != 2) return 1;\n    printf(\"%s: %d\\n\", s.name, s.score);\n    return 0;\n}",
        "output": "Enter student name (one word) and score:\nMia: 95\n",
        "input": "Mia 95\n"
      },
      {
        "title": "Arrays of records",
        "body": "An array of structs can hold a roster. Search by a specific field rather than comparing the whole struct. For a tie that keeps the earliest record, replace the best index only on strictly greater scores. Try changing the scores and see which record is selected.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    struct Student { char name[20]; int score; };\n    struct Student group[3];\n    printf(\"Enter three names and scores:\\n\");\n    for (int i = 0; i < 3; i++) {\n        if (scanf(\"%19s %d\", group[i].name, &group[i].score) != 2) return 1;\n    }\n    int best = 0;\n    for (int i = 1; i < 3; i++) if (group[i].score > group[best].score) best = i;\n    printf(\"%s: %d\\n\", group[best].name, group[best].score);\n    return 0;\n}",
        "output": "Enter three names and scores:\nNoah: 95\n",
        "input": "Mia 85 Noah 95 Aya 95\n"
      },
      {
        "title": "Pointers and nested structures",
        "body": "If p is a pointer to a struct, p->field is equivalent to (*p).field. A nested structure represents a related group, such as a task's due date. Try another task number and date.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    struct Date { int month, day; };\n    struct Task { int id; struct Date due; };\n    struct Task task;\n    printf(\"Enter task ID, month and day:\\n\");\n    if (scanf(\"%d %d %d\", &task.id, &task.due.month, &task.due.day) != 3) return 1;\n    struct Task *p = &task;\n    printf(\"Task %d: %d/%d\\n\", p->id, p->due.month, p->due.day);\n    return 0;\n}",
        "output": "Enter task ID, month and day:\nTask 7: 1/13\n",
        "input": "7 1 13\n"
      },
      {
        "title": "Enums and aliases",
        "body": "enum creates named integer constants; typedef introduces an alias for an existing type. These can make states and records easier to describe. Try 0, 1, or 2 to check different enum states.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    typedef enum { READY, RUNNING, DONE } State;\n    int choice;\n    printf(\"Enter state (0=READY, 1=RUNNING, 2=DONE):\\n\");\n    if (scanf(\"%d\", &choice) != 1 || choice < 0 || choice > 2) return 1;\n    State current = (State)choice;\n    printf(\"Done: %d\\n\", current == DONE);\n    return 0;\n}",
        "output": "Enter state (0=READY, 1=RUNNING, 2=DONE):\nDone: 1\n",
        "input": "2\n"
      },
      {
        "title": "Unions and padding",
        "body": "A union's members share storage. Track which member you have stored, especially when different types represent alternative data. Structures may include alignment padding; do not assume their total size is the sum of field sizes or write raw structures as portable files."
      }
    ],
    "mistakes": [
      "Using . on a pointer rather than ->.",
      "Treating unrelated union members as simultaneously stored.",
      "Comparing structures with == rather than individual fields."
    ],
    "challenge": "Store three student records and display the highest scorer; keep the first if tied.",
    "practice": [
      "9-3",
      "csit122-roster"
    ]
  },
  {
    "title": "Recursion and function pointers",
    "overview": "A recursive function solves a smaller version of its own problem. Function pointers hold addresses of functions and allow a caller to choose compatible behavior at runtime.",
    "goals": [
      "Identify base case and recursive step",
      "Trace recursive calls",
      "Use compatible function pointers"
    ],
    "topics": [
      {
        "title": "Base and recursive cases",
        "body": "A recursive function must return directly for a base case. Its recursive step must advance toward that case. The factorial of 0 is 1; each other positive factorial is n times factorial(n−1). Try 0, 1, or 6 to test the base case and recursion.",
        "code": "#include <stdio.h>\nlong long factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\nint main(void) {\n    int n;\n    printf(\"Enter an integer from 0 to 20:\\n\");\n    if (scanf(\"%d\", &n) != 1 || n < 0 || n > 20) return 1;\n    printf(\"%lld\\n\", factorial(n));\n    return 0;\n}",
        "output": "Enter an integer from 0 to 20:\n120\n",
        "input": "5\n"
      },
      {
        "title": "The call stack",
        "body": "factorial(3) waits for factorial(2), which waits for factorial(1). Return values travel back through working calls: 1, 2, then 6. Each call has its own local variables. Deep recursion can exhaust the stack; use iteration if that is clearer."
      },
      {
        "title": "Function pointers",
        "body": "int (*operation)(int, int) declares a pointer to a function taking two ints and returning int. Set it to compatible functions and call using operation(a,b). Try other small integers; the same pointer calls two different functions.",
        "code": "#include <stdio.h>\nint add(int a, int b) { return a + b; }\nint multiply(int a, int b) { return a * b; }\nint main(void) {\n    int a, b;\n    printf(\"Enter two small integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2) return 1;\n    int (*operation)(int,int) = add;\n    printf(\"%d\\n\", operation(a,b));\n    operation = multiply;\n    printf(\"%d\\n\", operation(a,b));\n    return 0;\n}",
        "output": "Enter two small integers:\n9\n20\n",
        "input": "4 5\n"
      },
      {
        "title": "Callbacks",
        "body": "A callback is a function passed as an argument so another function can call it. Use a compatible pointer type. For example, the standard qsort function uses a comparator callback to decide element order."
      }
    ],
    "mistakes": [
      "Missing a base case.",
      "Recursing without reducing the problem.",
      "Calling an incompatible function pointer."
    ],
    "challenge": "Write a recursive sum of integers 1 through N, then compare a for-loop solution.",
    "practice": [
      "8-3",
      "2-3"
    ]
  },
  {
    "title": "Dynamic memory management",
    "overview": "Allocate memory when a program only learns its required storage size at runtime. Every successful allocation must eventually be released, and every access must stay within its capacity.",
    "goals": [
      "Allocate and check memory",
      "Resize safely",
      "Avoid leaks, dangling pointers and out-of-bounds access"
    ],
    "topics": [
      {
        "title": "Storage duration",
        "body": "A local variable or fixed local array usually exists for a block's execution. Allocated storage obtained from malloc or calloc remains allocated until free. A pointer does not extend an object's lifetime."
      },
      {
        "title": "Malloc and calloc",
        "body": "malloc allocates an uninitialized number of bytes; calloc allocates a specified count of equally sized elements initialized to all-zero bytes. Calculate using sizeof *pointer and check for NULL. Try a different number of elements to see dynamic allocation.",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    size_t n;\n    printf(\"Enter count (1 to 100):\\n\");\n    if (scanf(\"%zu\", &n) != 1) return 1;\n    if (n < 1 || n > 100) return 1;\n    int *scores = malloc(n * sizeof *scores);\n    if (!scores) return 1;\n    for (size_t i = 0; i < n; i++) scores[i] = (int)(i + 1);\n    printf(\"%d %d\\n\", scores[0], scores[n - 1]);\n    free(scores);\n    return 0;\n}",
        "output": "Enter count (1 to 100):\n1 4\n",
        "input": "4\n"
      },
      {
        "title": "Realloc without losing the old pointer",
        "body": "realloc may move storage. Store the return value in a temporary pointer, and only replace the original on success. If it fails, the original allocation remains valid; initialize new elements after success. Try other numbers and watch realloc preserve the first two values.",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int first, second, third;\n    printf(\"Enter three integers:\\n\");\n    if (scanf(\"%d %d %d\", &first, &second, &third) != 3) return 1;\n    int *a = malloc(2 * sizeof *a);\n    if (!a) return 1;\n    a[0] = first; a[1] = second;\n    int *b = realloc(a, 3 * sizeof *a);\n    if (!b) { free(a); return 1; }\n    a = b; a[2] = third;\n    printf(\"%d %d %d\\n\", a[0], a[1], a[2]);\n    free(a);\n    return 0;\n}",
        "output": "Enter three integers:\n7 8 9\n",
        "input": "7 8 9\n"
      },
      {
        "title": "Release and validate",
        "body": "free(NULL) is safe, but freeing nonallocated or already freed memory is undefined. Reject invalid lengths and prevent allocation-size overflow before multiplication. A leak happens when an allocation can no longer be released because its owning pointer is lost."
      }
    ],
    "mistakes": [
      "Dereferencing before checking allocation.",
      "Overwriting the original pointer with failed realloc.",
      "Using freed storage or exceeding allocation bounds."
    ],
    "challenge": "Read a score count and allocate an array, calculate the average and free the array.",
    "practice": [
      "9-2",
      "9-4"
    ]
  },
  {
    "title": "Working with files",
    "overview": "Files let a C program read and write records. FILE pointers represent streams. Check file-open results, read/write errors and close success.",
    "goals": [
      "Open files safely",
      "Read and write text",
      "Understand append, EOF and runtime storage"
    ],
    "topics": [
      {
        "title": "Open, write and close",
        "body": "fopen returns FILE * or NULL. Mode r reads an existing file, w creates or replaces, a appends. fclose releases the stream. Binary modes include rb and wb. Try your own note of up to 78 characters.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char line[80];\n    printf(\"Enter a short note:\\n\");\n    if (!fgets(line, sizeof line, stdin)) return 1;\n    FILE *file = fopen(\"notes.txt\", \"w\");\n    if (!file) { puts(\"Could not open file\"); return 1; }\n    fputs(line, file);\n    if (fclose(file) != 0) return 1;\n    puts(\"Saved\");\n    return 0;\n}",
        "output": "Enter a short note:\nSaved\n",
        "input": "Hello from C\n"
      },
      {
        "title": "Read a bounded line",
        "body": "fgets returns a line or NULL on EOF/error. Test its return value, not merely feof before reading. Use ferror when it matters to distinguish an error from end-of-file. Try a different short line (up to 78 characters).",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char input[80];\n    printf(\"Enter a line to save and read:\\n\");\n    if (!fgets(input, sizeof input, stdin)) return 1;\n    FILE *file = fopen(\"notes.txt\", \"w\");\n    if (!file) return 1;\n    fputs(input, file); fclose(file);\n    file = fopen(\"notes.txt\", \"r\");\n    if (!file) return 1;\n    char line[80];\n    while (fgets(line, sizeof line, file)) fputs(line, stdout);\n    if (ferror(file)) { fclose(file); return 1; }\n    fclose(file);\n    return 0;\n}",
        "output": "Enter a line to save and read:\nC is useful\n",
        "input": "C is useful\n"
      },
      {
        "title": "Formatted data",
        "body": "fprintf writes formatted values into a file, while fscanf reads structured text. Check the conversion count and bound string widths. Text records are easier to inspect and transport between systems than raw binary structs."
      },
      {
        "title": "Runtime storage",
        "body": "CodeZario's browser compiler uses a temporary filesystem for execution, so examples should open/write/read files within the same program. For long-term storage and real files, run locally. Use append mode when you intend to preserve existing records."
      }
    ],
    "mistakes": [
      "Using w instead of a when preserving records.",
      "Ignoring a NULL file pointer.",
      "Processing a failed read."
    ],
    "challenge": "Write two scores to a text file and read them back in one run.",
    "practice": []
  },
  {
    "title": "Debugging and input validation",
    "overview": "A compile error prevents running, a link error occurs when symbols cannot be resolved, a runtime error occurs during execution, and a logic error produces an incorrect result. Diagnose one problem at a time.",
    "goals": [
      "Understand compiler and runtime errors",
      "Check input conversion and bounds",
      "Trace and test programs"
    ],
    "topics": [
      {
        "title": "Read the first error",
        "body": "Missing semicolons, unmatched braces and incompatible types are compile errors. A duplicate main produces a link error when two independent C programs are linked. Out-of-bounds access may cause a runtime fault. Logic errors need input/output comparison."
      },
      {
        "title": "Check scanf",
        "body": "scanf returns the count of successfully converted inputs or EOF if input ends before a conversion. Test the result before using a variable, then validate its allowed range.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int age;\n    printf(\"Enter age: \");\n    if (scanf(\"%d\", &age) != 1 || age < 0) { puts(\"Invalid age\"); return 1; }\n    printf(\"Age: %d\\n\", age);\n    return 0;\n}",
        "output": "Enter age: Age: 18\n",
        "input": "18\n"
      },
      {
        "title": "Recover from invalid text",
        "body": "A failed numeric scanf may leave invalid text unread. For robust line input, use fgets followed by strtol; check whether digits were read, range errors, and extra characters.",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\n#include <ctype.h>\n\nint main(void) {\n    char line[80], *end;\n    printf(\"Enter an integer:\\n\");\n    if (!fgets(line, sizeof line, stdin)) return 1;\n    errno = 0;\n    long n = strtol(line, &end, 10);\n    if (end == line || errno == ERANGE) { puts(\"Invalid number\"); return 1; }\n    while (isspace((unsigned char)*end)) end++;\n    if (*end != '\\0') { puts(\"Extra characters\"); return 1; }\n    printf(\"%ld\\n\", n);\n    return 0;\n}",
        "output": "Enter an integer:\n42\n",
        "input": "42\n"
      },
      {
        "title": "Trace values and remove debugging output",
        "body": "Print temporary values to see which branch executed or use a debugger. Remove debug output before checking exact formatting. Test the smallest valid input, boundaries, invalid input and duplicates."
      },
      {
        "title": "Undefined behavior",
        "body": "Out-of-bounds indexing, signed overflow, division by zero and dangling pointers can lead to unpredictable outcomes. Compiling successfully or working once does not guarantee correctness. Use warnings and sanitizers where supported."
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
    "overview": "The preprocessor handles directives before compilation. Larger projects separate declarations and definitions, use meaningful helper functions, and manage storage duration and linkage deliberately.",
    "goals": [
      "Use macros and include guards",
      "Understand declaration versus definition",
      "Recognize scope, static and extern"
    ],
    "topics": [
      {
        "title": "Macros",
        "body": "A macro substitutes tokens prior to compilation. Parenthesize its arguments and result; never give a macro side-effect expressions that could be evaluated twice. Prefer a const value or helper function when appropriate. Try 4 6 to see how the macro groups an expression.",
        "code": "#include <stdio.h>\n#define DOUBLE_VALUE(x) ((x) + (x))\nint main(void) { int a, b;\n    printf(\"Enter two small integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2) return 1;\n    printf(\"%d\\n\", DOUBLE_VALUE(a + b)); return 0; }",
        "output": "Enter two small integers:\n10\n",
        "input": "3 2\n"
      },
      {
        "title": "Header guards",
        "body": "Headers declare functions and types. Guard headers using #ifndef, #define and #endif so repeated inclusions don't redefine declarations. Example: CALCULATOR_H can guard a prototype int add(int a, int b);."
      },
      {
        "title": "Separate source files",
        "body": "The header declares a helper; one source file defines it; a main source calls it. A conventional C build links necessary sources. CodeZario runs each New tab as an independent C program with optional shared headers; local compilers can build full multi-source projects."
      },
      {
        "title": "Storage and scope",
        "body": "Automatic local variables usually live inside a function block. A static local keeps its value across calls. static at file scope can restrict linkage; extern declares an object or function defined elsewhere. Try five calls. The static variable retains its value between calls.",
        "code": "#include <stdio.h>\nint countCall(void) { static int calls = 0; return ++calls; }\nint main(void) {\n    int n;\n    printf(\"Enter number of calls (1 to 10):\\n\");\n    if (scanf(\"%d\", &n) != 1 || n < 1 || n > 10) return 1;\n    for (int i = 0; i < n; i++) printf(\"%d\\n\", countCall());\n    return 0;\n}",
        "output": "Enter number of calls (1 to 10):\n1\n2\n",
        "input": "2\n"
      },
      {
        "title": "Command-line arguments",
        "body": "A normal desktop C program may declare main(int argc, char *argv[]). argc counts argument strings; argv stores them. CodeZario's current run workflow focuses on console input through stdin."
      }
    ],
    "mistakes": [
      "Defining duplicate main symbols in a linked project.",
      "Using a macro with i++ as an argument.",
      "Confusing scope and lifetime."
    ],
    "challenge": "Create a helper declaration in a header and compile a two-source project locally.",
    "practice": [
      "8-1",
      "8-2"
    ]
  },
  {
    "title": "Bitwise operators and fixed-width integers",
    "overview": "Bitwise operations act on the bits of integer values. Use unsigned integers when manipulating masks and shifts, and choose types based on the range you actually need.",
    "goals": [
      "Use AND, OR, XOR, complement",
      "Understand shift counts and masks",
      "Use fixed-width integers"
    ],
    "topics": [
      {
        "title": "Bitwise operations",
        "body": "& keeps bits set in both operands, | sets bits in either operand, ^ keeps bits that differ. ~ flips bits in the promoted integer type. These are distinct from boolean && and ||. Try 7 2 or 0 3.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    unsigned int a, b;\n    printf(\"Enter two nonnegative integers:\\n\");\n    if (scanf(\"%u %u\", &a, &b) != 2) return 1;\n    printf(\"AND: %u\\nOR: %u\\nXOR: %u\\n\", a & b, a | b, a ^ b);\n    return 0;\n}",
        "output": "Enter two nonnegative integers:\nAND: 1\nOR: 7\nXOR: 6\n",
        "input": "5 3\n"
      },
      {
        "title": "Shifts",
        "body": "For unsigned integers, << shifts toward higher bit positions and >> shifts toward lower positions. The count must be nonnegative and less than the width of the promoted left operand. Avoid unsafe signed shifts. Try 8 or 3 to see the shifted values.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    unsigned int x;\n    printf(\"Enter a small nonnegative integer:\\n\");\n    if (scanf(\"%u\", &x) != 1) return 1;\n    printf(\"%u %u\\n\", x << 1, x >> 1);\n    return 0;\n}",
        "output": "Enter a small nonnegative integer:\n10 2\n",
        "input": "5\n"
      },
      {
        "title": "Flags and masks",
        "body": "Each flag can occupy one bit. Set via OR, clear with AND and complement, test with AND and != 0. A mask with a set bit need not equal 1. Try 2 or 7 to see whether the read bit was originally set.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    enum { READ = 1u, WRITE = 2u, EXECUTE = 4u };\n    unsigned int flags;\n    printf(\"Enter flags (0 to 7; read=1, write=2, execute=4):\\n\");\n    if (scanf(\"%u\", &flags) != 1 || flags > 7) return 1;\n    flags &= ~(unsigned int)WRITE;\n    printf(\"Can read: %d\\n\", (flags & READ) != 0);\n    return 0;\n}",
        "output": "Enter flags (0 to 7; read=1, write=2, execute=4):\nCan read: 1\n",
        "input": "3\n"
      },
      {
        "title": "Fixed-width types",
        "body": "stdint.h defines exact-width types such as uint32_t when supported, minimum-width types and constant macros. Use the appropriate inttypes.h format macro rather than assuming the type matches ordinary int. Try ff or 1234 to see fixed-width hexadecimal formatting.",
        "code": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n\nint main(void) {\n    uint32_t flags;\n    printf(\"Enter a hexadecimal value (up to 8 digits):\\n\");\n    if (scanf(\"%8\" SCNx32, &flags) != 1) return 1;\n    printf(\"Hex: %08\" PRIx32 \"\\n\", flags);\n    return 0;\n}",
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
      "finals-1",
      "finals-2"
    ]
  },
  {
    "title": "Searching, sorting and efficiency",
    "overview": "Search algorithms locate values, sorting algorithms arrange data, and complexity describes how the work grows. Trace small inputs and compare different approaches.",
    "goals": [
      "Use linear and binary search",
      "Sort using selection sort",
      "Explain simple Big O"
    ],
    "topics": [
      {
        "title": "Linear search",
        "body": "Visit the elements from left to right. Stop on the first match and return its zero-based index; return -1 if nothing matches. An exercise may ask for a one-based position instead. Try a target that is missing or occurs more than once.",
        "code": "#include <stdio.h>\nint find(const int a[], int n, int target) {\n    for (int i = 0; i < n; i++) if (a[i] == target) return i;\n    return -1;\n}\nint main(void) {\n    int a[4], target;\n    printf(\"Enter four integers and a target:\\n\");\n    for (int i = 0; i < 4; i++) if (scanf(\"%d\", &a[i]) != 1) return 1;\n    if (scanf(\"%d\", &target) != 1) return 1;\n    printf(\"%d\\n\", find(a, 4, target));\n    return 0;\n}",
        "output": "Enter four integers and a target:\n1\n",
        "input": "7 2 9 2 2\n"
      },
      {
        "title": "Binary search",
        "body": "Given a sorted array, compare the target to the midpoint and discard the half where it cannot occur. Use lo + (hi−lo)/2. Update the boundary past the midpoint to ensure progress. Try 1, 9 and 4. The array remains sorted, as binary search requires.",
        "code": "#include <stdio.h>\nint search(const int a[], int n, int target) {\n    int lo = 0, hi = n - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == target) return mid;\n        if (a[mid] < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return -1;\n}\nint main(void) {\n    int a[] = {1,3,5,7,9}, target;\n    printf(\"Enter target to find in 1 3 5 7 9:\\n\");\n    if (scanf(\"%d\", &target) != 1) return 1;\n    printf(\"%d\\n\", search(a, 5, target));\n    return 0;\n}",
        "output": "Enter target to find in 1 3 5 7 9:\n3\n",
        "input": "7\n"
      },
      {
        "title": "Selection sort",
        "body": "For each position, find the smallest remaining element and swap it into place. On later iterations, exclude the earlier sorted prefix. Try a reversed or mixed sequence.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a[4];\n    printf(\"Enter four integers:\\n\");\n    if (scanf(\"%d %d %d %d\", &a[0], &a[1], &a[2], &a[3]) != 4) return 1;\n    for (int i = 0; i < 3; i++) {\n        int min = i;\n        for (int j = i + 1; j < 4; j++) if (a[j] < a[min]) min = j;\n        int temp = a[i]; a[i] = a[min]; a[min] = temp;\n    }\n    for (int i = 0; i < 4; i++) printf(\"%d%s\", a[i], i == 3 ? \"\\n\" : \" \");\n    return 0;\n}",
        "output": "Enter four integers:\n1 2 5 9\n",
        "input": "5 2 9 1\n"
      },
      {
        "title": "Big O",
        "body": "Linear search is O(n) in the worst case. Binary search is O(log n) because it halves the remaining range. Selection sort is O(n²). O(1) describes constant growth as input grows. Big O is about how work scales, not an exact time."
      },
      {
        "title": "Library qsort",
        "body": "qsort takes the array, count, element size and a comparator. Return negative, zero or positive based on the intended ordering. Comparing with relational operators avoids potential overflow from subtracting two large integers."
      }
    ],
    "mistakes": [
      "Binary-searching unsorted data.",
      "Returning before all required values have been inspected.",
      "Confusing zero-based indices with one-based positions."
    ],
    "challenge": "Sort five integers, search for a target, and test both present and absent targets.",
    "practice": [
      "finals-5",
      "9-3",
      "9-5"
    ]
  },
  {
    "title": "Data structures and mini-projects",
    "overview": "A data structure organizes values around operations you need. Learn array-backed collections and pointer-based lists, then build a complete project with validation, testing and clear ownership.",
    "goals": [
      "Understand stacks, queues and linked lists",
      "Recognize trees and hash tables",
      "Plan a complete C project"
    ],
    "topics": [
      {
        "title": "Stack: last in, first out",
        "body": "An array-backed stack maintains a count of stored elements; the newest pushed value is popped first. Check capacity before push and nonempty before pop. Change both values to see that the last value pushed is popped first.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int stack[5], size = 0;\n    int a, b;\n    printf(\"Enter two integers:\\n\");\n    if (scanf(\"%d %d\", &a, &b) != 2) return 1;\n    stack[size++] = a;\n    stack[size++] = b;\n    if (size > 0) printf(\"Pop: %d\\n\", stack[--size]);\n    printf(\"Remaining: %d\\n\", size);\n    return 0;\n}",
        "output": "Enter two integers:\nPop: 20\nRemaining: 1\n",
        "input": "10 20\n"
      },
      {
        "title": "Queue: first in, first out",
        "body": "A queue removes the oldest enqueued element first. A circular array uses modulo capacity to advance its front and tail positions without moving every element. Track size separately. Try a different sequence. The first entered value leaves first.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int queue[3];\n    printf(\"Enter three integers:\\n\");\n    if (scanf(\"%d %d %d\", &queue[0], &queue[1], &queue[2]) != 3) return 1;\n    int front = 0, size = 3;\n    while (size > 0) {\n        printf(\"%d\\n\", queue[front]);\n        front = (front + 1) % 3; size--;\n    }\n    return 0;\n}",
        "output": "Enter three integers:\n10\n20\n30\n",
        "input": "10 20 30\n"
      },
      {
        "title": "Linked lists",
        "body": "A node holds a value and a pointer to the next node. Insert at the front by pointing the new node to the current head. When destroying the list, save the next pointer before freeing each node. Try different values. Inserting at the head reverses their order.",
        "code": "#include <stdio.h>\n#include <stdlib.h>\nstruct Node { int value; struct Node *next; };\nint main(void) {\n    struct Node *head = NULL;\n    int values[3];\n    printf(\"Enter three integers:\\n\");\n    for (int i = 0; i < 3; i++) if (scanf(\"%d\", &values[i]) != 1) return 1;\n    for (int i = 0; i < 3; i++) {\n        struct Node *node = malloc(sizeof *node);\n        if (!node) { while (head) { struct Node *next = head->next; free(head); head = next; } return 1; }\n        node->value = values[i]; node->next = head; head = node;\n    }\n    while (head) {\n        struct Node *next = head->next;\n        printf(\"%d\\n\", head->value);\n        free(head); head = next;\n    }\n    return 0;\n}",
        "output": "Enter three integers:\n3\n2\n1\n",
        "input": "1 2 3\n"
      },
      {
        "title": "Trees and hash tables",
        "body": "A tree organizes nodes with parent/child relationships. A balanced binary search tree can support efficient ordered searches. A hash table maps keys to buckets and handles collisions. Both are follow-up topics after pointer and linked-list mastery; implement them separately before combining them."
      },
      {
        "title": "Project: score manager",
        "body": "Start with a Student record containing a name and score. Implement menu actions to add, list, search and compute an average. Validate empty/full states, test each helper independently, then expand to dynamic storage and file export. Keep input, calculation and printed output separate."
      }
    ],
    "mistakes": [
      "Popping from an empty stack or queue.",
      "Losing the next pointer before freeing a node.",
      "Building the entire project before testing individual functions."
    ],
    "challenge": "Build the score manager with the menu, array and search helpers. Upgrade to dynamic allocation after the simple version works.",
    "practice": [
      "11-1",
      "11-3",
      "finals-5"
    ]
  },
  {
    "title": "Introduction to C programming",
    "overview": "You do not need to know any code yet. In this first lesson, you'll learn what a program is, why we use C, and how to move from an idea to a running program.",
    "goals": [
      "Understand code, programs, and output",
      "Know where to write and run C in CodeZario",
      "Recognize source code and compiler messages"
    ],
    "topics": [
      {
        "title": "What is a program?",
        "body": "A computer follows instructions. A program is a set of instructions written so that a computer can complete a task, such as calculating a total, deciding whether a number is even, or displaying a message. Programming means expressing an idea clearly enough that a computer can carry it out."
      },
      {
        "title": "What is the C language?",
        "body": "C is a general-purpose programming language. You write readable instructions in a source file, usually ending in .c. C is widely used for systems, embedded devices and programs where control of memory and performance matters. You do not need to understand those advanced uses before writing your first program."
      },
      {
        "title": "Source, compiler and program",
        "body": "A source file is text that a person writes. A compiler checks and translates C into a form the computer can run. If it detects invalid C, it reports errors. Running the program executes its instructions and displays output. CodeZario provides the editor and compiler in your browser."
      },
      {
        "title": "Open the C editor",
        "body": "Select Playground in the main navigation, choose C, and open the editor. The main.c tab is where your C instructions go. Press Run code to compile and execute. A terminal shows the program's output; when a program asks for input, type the value and press Enter. You do not need to install anything for this introduction."
      },
      {
        "title": "Input, processing and output",
        "body": "A calculator receives numbers (input), adds them (processing), and displays the result (output). Some programs only print a message and require no input. We will begin with a message, then introduce variables and calculations, reading input, decisions, and repetition in that order."
      }
    ],
    "mistakes": [
      "Treating a compiler error as a personal failure. It tells you what the computer couldn't understand.",
      "Confusing what you type into the editor with text printed in the terminal.",
      "Trying to memorize advanced syntax before running a simple program."
    ],
    "challenge": "Open the C Playground and locate main.c and Run code.",
    "practice": []
  },
  {
    "title": "Get started: your first C program",
    "overview": "Start with a program that only displays a message. Learn what each line means, run it, and change one thing at a time before learning variables or algorithms.",
    "goals": [
      "Run a complete first program",
      "Understand the role of each line",
      "Print multiple lines and test a small change"
    ],
    "topics": [
      {
        "title": "Write and run your first program",
        "body": "Copy the complete program below into main.c in the C Playground and select Run code. You should see CodeZario ready! in the terminal. The text inside the quotation marks is what the computer prints.",
        "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"CodeZario ready!\\n\");\n    return 0;\n}",
        "output": "CodeZario ready!"
      },
      {
        "title": "Understand the parts",
        "body": "#include <stdio.h> makes the declarations of printf and other input/output functions available. int main(void) is where this program starts. The opening and closing braces contain the instructions. printf displays text, and the semicolon ends the statement. return 0 indicates that the program finished successfully."
      },
      {
        "title": "Change the printed message",
        "body": "The quotation marks define the text to display; they are not printed. You may replace the message with your own text. The \\n escape sequence tells the terminal to move to a new line.",
        "code": "#include <stdio.h>\nint main(void) {\n    printf(\"I am learning C!\\n\");\n    printf(\"This is my second line.\\n\");\n    return 0;\n}",
        "output": "I am learning C!\nThis is my second line."
      },
      {
        "title": "What happens without a newline?",
        "body": "The next printf begins where the previous output stopped. A newline separates output lines. Read the code and predict where each word will appear before you run it.",
        "code": "#include <stdio.h>\nint main(void) {\n    printf(\"Hello \");\n    printf(\"student!\\n\");\n    printf(\"Welcome to C.\\n\");\n    return 0;\n}",
        "output": "Hello student!\nWelcome to C."
      },
      {
        "title": "If the program fails to compile",
        "body": "Check that the opening and closing quotes match, each printf statement ends with a semicolon, and the braces pair correctly. A useful first test is to deliberately remove one semicolon, read the compiler message, then restore it. Errors are normal; fixing them is part of learning."
      }
    ],
    "mistakes": [
      "Leaving out the quotes around text.",
      "Forgetting a semicolon after printf.",
      "Expecting the editor's code itself to appear as terminal output."
    ],
    "challenge": "Change the two output messages to your name and a course you want to learn.",
    "practice": []
  }
]);
