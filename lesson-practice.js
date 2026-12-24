'use strict';
const lessonPracticeExercises = [
  {
    "id": "lp-22-1",
    "title": "Hello, C!",
    "question": "Use printf to display Hello, C! on one line.\n\nSelf-check: Check that the words appear between double quotes in your code.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 22,
    "difficulty": "Beginner",
    "inputNotes": "No input.",
    "outputNotes": "Match the requested words, spaces and line breaks between lines. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Hello, C!\\n\");\n    return 0;\n}\n",
    "cases": [
      {
        "input": "",
        "expected": "Hello, C!\n",
        "transcript": "Hello, C!\n"
      }
    ],
    "explanation": "printf displays the text inside its quotes. The \\n moves the cursor to the next line; return 0 ends the program successfully.",
    "hints": [
      "Keep the header and main function. Add a printf instruction on the blank line inside the braces. Put the exact requested words between double quotes.",
      "Use \\n before the final quote for a line break. The semicolon goes after the closing parenthesis."
    ]
  },
  {
    "id": "lp-22-2",
    "title": "Two lines",
    "question": "Print Hello on the first line and World on the second.\n\nSelf-check: Find the line break after Hello in your code.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 22,
    "difficulty": "Beginner",
    "inputNotes": "No input.",
    "outputNotes": "Match the requested words, spaces and line breaks between lines. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Hello\\n\");\n    printf(\"World\\n\");\n    return 0;\n}\n",
    "cases": [
      {
        "input": "",
        "expected": "Hello\nWorld\n",
        "transcript": "Hello\nWorld\n"
      }
    ],
    "explanation": "The first printf displays Hello and a newline. The second printf starts on the next line, displays World, and adds another newline.",
    "hints": [
      "Type \\n after Hello inside the quotes. It moves the next word to a new line."
    ]
  },
  {
    "id": "lp-22-3",
    "title": "One line, two calls",
    "question": "Use two printf calls to print Learn C on one line.\n\nSelf-check: The first call ends with a space after Learn. Only the second call adds a line break.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 22,
    "difficulty": "Beginner",
    "inputNotes": "No input.",
    "outputNotes": "Match the requested words, spaces and line breaks between lines. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Learn \");\n    printf(\"C\\n\");\n    return 0;\n}\n",
    "cases": [
      {
        "input": "",
        "expected": "Learn C\n",
        "transcript": "Learn C\n"
      }
    ],
    "explanation": "The first printf displays Learn followed by a space, but no newline. The second printf continues on the same line and then ends it.",
    "hints": [
      "Keep the space after Learn inside the quotes. Without it, the two words join together."
    ]
  },
  {
    "id": "lp-22-4",
    "title": "A percent sign",
    "question": "Use printf to show 100%.\n\nSelf-check: Find two percent signs together in your code, for the one percent sign you print.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 22,
    "difficulty": "Beginner",
    "inputNotes": "No input.",
    "outputNotes": "Match the requested words, spaces and line breaks between lines. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"100%%\\n\");\n    return 0;\n}\n",
    "cases": [
      {
        "input": "",
        "expected": "100%\n",
        "transcript": "100%\n"
      }
    ],
    "explanation": "In a printf format string, %% prints one literal percent sign. The \\n ends the output line.",
    "hints": [
      "With printf, write %% inside the quotes for one percent sign on screen."
    ]
  },
  {
    "id": "lp-22-5",
    "title": "Three-line profile",
    "question": "Print Name: Alex, Course: C and Level: Beginner on three separate lines, in that order.\n\nSelf-check: Count the three lines in your output.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 22,
    "difficulty": "Beginner",
    "inputNotes": "No input.",
    "outputNotes": "Match the requested words, spaces and line breaks between lines. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Name: Alex\\n\");\n    printf(\"Course: C\\n\");\n    printf(\"Level: Beginner\\n\");\n    return 0;\n}\n",
    "cases": [
      {
        "input": "",
        "expected": "Name: Alex\nCourse: C\nLevel: Beginner\n",
        "transcript": "Name: Alex\nCourse: C\nLevel: Beginner\n"
      }
    ],
    "explanation": "Each printf writes one of the required profile lines. Putting \\n at the end of each makes the three lines separate.",
    "hints": [
      "Compare the colon and space after each label. Put a line break after Name: Alex and after Course: C."
    ]
  },
  {
    "id": "lp-1-1",
    "title": "A score variable",
    "question": "Create a whole-number variable named score. Give it the value 10 and print it.\n\nCheck code compares your printed result to 10. Self-check the technique by finding score both in the declaration and after the quoted text in printf.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 1,
    "difficulty": "Beginner",
    "inputNotes": "No input.",
    "outputNotes": "Match the requested words, spaces and line breaks between lines. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int score = 10;\n    printf(\"%d\\n\", score);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "",
        "expected": "10\n",
        "transcript": "10\n"
      }
    ],
    "explanation": "int score = 10 declares a whole-number variable. The %d placeholder in printf displays its stored value.",
    "hints": [
      "Start with int score = 10; inside main.",
      "In the print instruction, %d marks where the number will appear. Pass score after the quoted text so printf reads the stored value."
    ]
  },
  {
    "id": "lp-1-2",
    "title": "Change the score",
    "question": "Start with score = 7, assign 12 to it, then print it.\n\nSelf-check: Confirm the same variable holds 7 initially and then gets a separate assignment of 12.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 1,
    "difficulty": "Beginner",
    "inputNotes": "No input.",
    "outputNotes": "Match the requested words, spaces and line breaks between lines. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int score = 7;\n    score = 12;\n    printf(\"%d\\n\", score);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "",
        "expected": "12\n",
        "transcript": "12\n"
      }
    ],
    "explanation": "The declaration gives score an initial value of 7. The assignment score = 12 replaces it; printf reads the new value.",
    "hints": [
      "Set the starting value in the declaration. To change the same variable later, write its name and the new value with =."
    ]
  },
  {
    "id": "lp-1-3",
    "title": "Print two variables",
    "question": "Declare int x = 3 and int y = 8. Print them separated by one space.\n\nSelf-check: Check that the two %d positions use x and y in that order.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 1,
    "difficulty": "Beginner",
    "inputNotes": "No input.",
    "outputNotes": "Match the requested words, spaces and line breaks between lines. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int x = 3, y = 8;\n    printf(\"%d %d\\n\", x, y);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "",
        "expected": "3 8\n",
        "transcript": "3 8\n"
      }
    ],
    "explanation": "The two int variables store 3 and 8. The two %d placeholders print them in order, with a space between.",
    "hints": [
      "Use two %d spots with one space between them. Give printf x before y."
    ]
  },
  {
    "id": "lp-1-4",
    "title": "A named constant",
    "question": "Declare const int limit = 100 and print it.\n\nSelf-check: Confirm that limit is declared as const int and is the value sent to printf.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 1,
    "difficulty": "Beginner",
    "inputNotes": "No input.",
    "outputNotes": "Match the requested words, spaces and line breaks between lines. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    const int limit = 100;\n    printf(\"%d\\n\", limit);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "",
        "expected": "100\n",
        "transcript": "100\n"
      }
    ],
    "explanation": "const int limit declares a fixed whole-number value. printf can read it, but later assignments to limit are not allowed.",
    "hints": [
      "Place const before int on the line that creates limit. Pass limit to printf."
    ]
  },
  {
    "id": "lp-1-5",
    "title": "Comment your program",
    "question": "Write a comment describing the program, then print Ready.\n\nSelf-check: Read your own source and locate the comment. It should explain the program's job.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 1,
    "difficulty": "Beginner",
    "inputNotes": "No input.",
    "outputNotes": "Match the requested words, spaces and line breaks between lines. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    // Print the status.\n    printf(\"Ready\\n\");\n    return 0;\n}\n",
    "cases": [
      {
        "input": "",
        "expected": "Ready\n",
        "transcript": "Ready\n"
      }
    ],
    "explanation": "The // comment is a note for people reading the source; it is ignored by the compiler. Only the printf statement appears in the output.",
    "hints": [
      "Begin a note with //. Put printf on a separate line so it does not become part of the comment."
    ]
  },
  {
    "id": "lp-2-1",
    "title": "Echo an integer",
    "question": "Read one whole number and print the same number. For example, input -9 gives the one output line -9.\n\nSelf-check: Make sure scanf stores the input in the same variable you give to printf.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 2,
    "difficulty": "Beginner",
    "inputNotes": "One integer.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    printf(\"%d\\n\", n);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "7\n",
        "expected": "7\n",
        "transcript": "7\n7\n"
      },
      {
        "input": "-9\n",
        "expected": "-9\n",
        "transcript": "-9\n-9\n"
      },
      {
        "input": "0\n",
        "expected": "0\n",
        "transcript": "0\n0\n"
      }
    ],
    "explanation": "scanf stores the typed integer in n using &n. printf displays the same integer without changing it.",
    "hints": [
      "Use %d to read the number and give scanf the variable’s location. For a variable named n, write &n.",
      "Check code supplies the input itself. Print the number without a label or a prompt."
    ]
  },
  {
    "id": "lp-2-2",
    "title": "Read two numbers",
    "question": "Read two integers and print them separated by one space.\n\nSelf-check: Match each %d in scanf to its own destination address.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 2,
    "difficulty": "Beginner",
    "inputNotes": "Two representable integers, separated by whitespace. They can appear on separate lines.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    scanf(\"%d%d\", &a, &b);\n    printf(\"%d %d\\n\", a, b);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "2 7\n",
        "expected": "2 7\n",
        "transcript": "2 7\n2 7\n"
      },
      {
        "input": "-1\n0\n",
        "expected": "-1 0\n",
        "transcript": "-1\n0\n-1 0\n",
        "label": "Numbers on separate lines"
      },
      {
        "input": "9 -8\n",
        "expected": "9 -8\n",
        "transcript": "9 -8\n9 -8\n"
      }
    ],
    "explanation": "scanf reads the two integers into separate variables. printf uses two %d placeholders with a space.",
    "hints": [
      "Give scanf one %d and one variable location for each number. The numbers can arrive on separate lines.",
      "Print the first number, one space and the second number."
    ]
  },
  {
    "id": "lp-2-3",
    "title": "Read a character",
    "question": "Read one non-whitespace character and print it.\n\nSelf-check: Use a leading space before %c when reading to skip whitespace.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 2,
    "difficulty": "Beginner",
    "inputNotes": "One non-whitespace character, optionally preceded by spaces or a tab.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    char c;\n    scanf(\" %c\", &c);\n    printf(\"%c\\n\", c);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "A\n",
        "expected": "A\n",
        "transcript": "A\nA\n"
      },
      {
        "input": " \tz\n",
        "expected": "z\n",
        "transcript": " \tz\nz\n",
        "label": "Leading whitespace"
      },
      {
        "input": "7\n",
        "expected": "7\n",
        "transcript": "7\n7\n"
      }
    ],
    "explanation": "The leading space in \" %c\" skips whitespace, so scanf reads the requested character. printf uses %c to display that character.",
    "hints": [
      "Write a space just before %c in scanf to skip the spaces and tabs that come before the character."
    ]
  },
  {
    "id": "lp-2-4",
    "title": "Print a decimal",
    "question": "Read a decimal number and print it with two digits after the decimal point.\n\nSelf-check: Use %lf to read into a double and %.2f to print it.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 2,
    "difficulty": "Beginner",
    "inputNotes": "One decimal number.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    double n;\n    scanf(\"%lf\", &n);\n    printf(\"%.2f\\n\", n);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "3.5\n",
        "expected": "3.50\n",
        "transcript": "3.5\n3.50\n"
      },
      {
        "input": "-2.125\n",
        "expected": "-2.12\n",
        "transcript": "-2.125\n-2.12\n"
      },
      {
        "input": "0\n",
        "expected": "0.00\n",
        "transcript": "0\n0.00\n"
      }
    ],
    "explanation": "scanf uses %lf to read a double. printf uses %.2f to display exactly two digits after the decimal point.",
    "hints": [
      "Read the value into a double with %lf. Use %.2f in printf to display two decimal places."
    ]
  },
  {
    "id": "lp-2-5",
    "title": "Print a total",
    "question": "Read two integers and print their sum.\n\nSelf-check: Check the two scanf destinations and add the values before printing.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 2,
    "difficulty": "Beginner",
    "inputNotes": "Two integers from -1000 through 1000, separated by whitespace.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    scanf(\"%d%d\", &a, &b);\n    printf(\"%d\\n\", a + b);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "3 4\n",
        "expected": "7\n",
        "transcript": "3 4\n7\n"
      },
      {
        "input": "-4 8\n",
        "expected": "4\n",
        "transcript": "-4 8\n4\n"
      },
      {
        "input": "0 0\n",
        "expected": "0\n",
        "transcript": "0 0\n0\n"
      }
    ],
    "explanation": "Read both values into a and b, add them with +, then print the resulting whole number.",
    "hints": [
      "First read into two different variables. Add their values and print the result, without printing an input prompt."
    ]
  },
  {
    "id": "lp-6-1",
    "title": "Fractional division",
    "question": "Read two positive whole numbers. Use a cast before dividing and print the answer with two digits after the decimal point.\n\nCheck code compares the printed answer. Self-check the technique by finding the cast on an input before the division.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 6,
    "difficulty": "Beginner",
    "inputNotes": "Two positive integers from 1 through 100.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    scanf(\"%d%d\", &a, &b);\n    printf(\"%.2f\\n\", (double)a / b);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "5 2\n",
        "expected": "2.50\n",
        "transcript": "5 2\n2.50\n"
      },
      {
        "input": "1 4\n",
        "expected": "0.25\n",
        "transcript": "1 4\n0.25\n"
      },
      {
        "input": "7 5\n",
        "expected": "1.40\n",
        "transcript": "7 5\n1.40\n"
      }
    ],
    "explanation": "Casting a to double before dividing tells C to calculate a fractional quotient instead of using integer division. %.2f prints two decimal places.",
    "hints": [
      "Try input 1 4. Output 0.00 suggests the division happened while both values were whole numbers.",
      "Put (double) before one input in the calculation. Use %.2f to show two decimal places."
    ]
  },
  {
    "id": "lp-6-2",
    "title": "Large product",
    "question": "Read two positive integers up to 1000000; store them as long long and print their product.\n\nSelf-check: Use long long for both operands and %lld for reading and printing.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 6,
    "difficulty": "Beginner",
    "inputNotes": "Two positive integers from 1 through 1000000.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    long long a, b;\n    scanf(\"%lld%lld\", &a, &b);\n    printf(\"%lld\\n\", a * b);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "1000000 1000000\n",
        "expected": "1000000000000\n",
        "transcript": "1000000 1000000\n1000000000000\n"
      },
      {
        "input": "10 8\n",
        "expected": "80\n",
        "transcript": "10 8\n80\n"
      },
      {
        "input": "50000 50000\n",
        "expected": "2500000000\n",
        "transcript": "50000 50000\n2500000000\n"
      }
    ],
    "explanation": "Using long long for both inputs lets the multiplication retain a larger result. %lld is the matching input and output format.",
    "hints": [
      "Declare both inputs as long long before multiplying. Use %lld to read and print values of that type."
    ]
  },
  {
    "id": "lp-6-3",
    "title": "Truncate a quotient",
    "question": "Read two positive integers and print the integer quotient.\n\nSelf-check: Use two integer operands for the division.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 6,
    "difficulty": "Beginner",
    "inputNotes": "Two positive integers from 1 through 100.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    scanf(\"%d%d\", &a, &b);\n    printf(\"%d\\n\", a / b);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "5 2\n",
        "expected": "2\n",
        "transcript": "5 2\n2\n"
      },
      {
        "input": "1 4\n",
        "expected": "0\n",
        "transcript": "1 4\n0\n"
      },
      {
        "input": "7 5\n",
        "expected": "1\n",
        "transcript": "7 5\n1\n"
      }
    ],
    "explanation": "Because both operands are int, division discards the fractional part of a positive quotient. The result is printed as an integer.",
    "hints": [
      "With two int values, dividing 5 by 2 gives 2. Print that whole-number result with %d."
    ]
  },
  {
    "id": "lp-3-1",
    "title": "Add two values",
    "question": "Read two nonnegative integers (the second is positive). Print their sum.\n\nSelf-check: Use the + operator on the two input values.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 3,
    "difficulty": "Beginner",
    "inputNotes": "Two integers separated by whitespace. The first is from 0 through 100 and the second is from 1 through 100.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    scanf(\"%d%d\", &a, &b);\n    printf(\"%d\\n\", a + b);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "9 4\n",
        "expected": "13\n",
        "transcript": "9 4\n13\n"
      },
      {
        "input": "2 5\n",
        "expected": "7\n",
        "transcript": "2 5\n7\n"
      },
      {
        "input": "8 8\n",
        "expected": "16\n",
        "transcript": "8 8\n16\n"
      }
    ],
    "explanation": "The + operator combines the two input values. printf displays the result."
  },
  {
    "id": "lp-3-2",
    "title": "Subtract two values",
    "question": "Read two nonnegative integers (the second is positive). Print their difference (first minus second).\n\nSelf-check: Check that the left operand of - is the first input.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 3,
    "difficulty": "Beginner",
    "inputNotes": "Two integers separated by whitespace. The first is from 0 through 100 and the second is from 1 through 100.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    scanf(\"%d%d\", &a, &b);\n    printf(\"%d\\n\", a - b);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "9 4\n",
        "expected": "5\n",
        "transcript": "9 4\n5\n"
      },
      {
        "input": "2 5\n",
        "expected": "-3\n",
        "transcript": "2 5\n-3\n"
      },
      {
        "input": "8 8\n",
        "expected": "0\n",
        "transcript": "8 8\n0\n"
      }
    ],
    "explanation": "The - operator subtracts the second integer from the first. The result may be negative."
  },
  {
    "id": "lp-3-3",
    "title": "Multiply values",
    "question": "Read two nonnegative integers (the second is positive). Print their product.\n\nSelf-check: Use * to multiply the two inputs.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 3,
    "difficulty": "Beginner",
    "inputNotes": "Two integers separated by whitespace. The first is from 0 through 100 and the second is from 1 through 100.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    scanf(\"%d%d\", &a, &b);\n    printf(\"%d\\n\", a * b);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "9 4\n",
        "expected": "36\n",
        "transcript": "9 4\n36\n"
      },
      {
        "input": "2 5\n",
        "expected": "10\n",
        "transcript": "2 5\n10\n"
      },
      {
        "input": "8 8\n",
        "expected": "64\n",
        "transcript": "8 8\n64\n"
      }
    ],
    "explanation": "The * operator multiplies the two integers. printf displays the product."
  },
  {
    "id": "lp-3-4",
    "title": "Find the remainder",
    "question": "Read two nonnegative integers (the second is positive). Print the remainder after dividing the first by the second.\n\nSelf-check: Use % with the second input as the divisor.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 3,
    "difficulty": "Beginner",
    "inputNotes": "Two integers separated by whitespace. The first is from 0 through 100 and the second is from 1 through 100.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    scanf(\"%d%d\", &a, &b);\n    printf(\"%d\\n\", a % b);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "9 4\n",
        "expected": "1\n",
        "transcript": "9 4\n1\n"
      },
      {
        "input": "2 5\n",
        "expected": "2\n",
        "transcript": "2 5\n2\n"
      },
      {
        "input": "8 8\n",
        "expected": "0\n",
        "transcript": "8 8\n0\n"
      }
    ],
    "explanation": "The % operator gives the integer remainder left after division, not the quotient. The divisor is positive for this task."
  },
  {
    "id": "lp-3-5",
    "title": "Compare two values",
    "question": "Read two nonnegative integers (the second is positive). Print 1 if the first is greater than the second, otherwise 0.\n\nSelf-check: Compare the inputs with >. Equal values produce 0.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 3,
    "difficulty": "Beginner",
    "inputNotes": "Two integers separated by whitespace. The first is from 0 through 100 and the second is from 1 through 100.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    scanf(\"%d%d\", &a, &b);\n    printf(\"%d\\n\", a > b);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "9 4\n",
        "expected": "1\n",
        "transcript": "9 4\n1\n"
      },
      {
        "input": "2 5\n",
        "expected": "0\n",
        "transcript": "2 5\n0\n"
      },
      {
        "input": "8 8\n",
        "expected": "0\n",
        "transcript": "8 8\n0\n"
      }
    ],
    "explanation": "The comparison a > b evaluates to 1 when true and 0 when false. printf displays that integer result."
  },
  {
    "id": "lp-0-1",
    "title": "Calculate a rectangle",
    "question": "Read length and width, then follow the algorithm: multiply them and print the area.\n\nSelf-check: Trace 3 and 5 from input through multiplication to 15.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 0,
    "difficulty": "Beginner",
    "inputNotes": "Two nonnegative whole-number dimensions from 0 through 100.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int l, w;\n    scanf(\"%d%d\", &l, &w);\n    printf(\"%d\\n\", l * w);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "3 5\n",
        "expected": "15\n",
        "transcript": "3 5\n15\n"
      },
      {
        "input": "1 9\n",
        "expected": "9\n",
        "transcript": "1 9\n9\n"
      },
      {
        "input": "0 2\n",
        "expected": "0\n",
        "transcript": "0 2\n0\n"
      }
    ],
    "explanation": "The algorithm reads the length and width, multiplies them to calculate area, and prints the result."
  },
  {
    "id": "lp-0-2",
    "title": "Trace a running total",
    "question": "Read two numbers. Set total to the first, add the second, then add 5. Print total.\n\nSelf-check: Trace 3 and 5 through the successive total values 3, 8 and 13.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 0,
    "difficulty": "Beginner",
    "inputNotes": "Two integers from -100 through 100.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    scanf(\"%d%d\", &a, &b);\n    int total = a;\n    total += b;\n    total += 5;\n    printf(\"%d\\n\", total);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "3 5\n",
        "expected": "13\n",
        "transcript": "3 5\n13\n"
      },
      {
        "input": "1 9\n",
        "expected": "15\n",
        "transcript": "1 9\n15\n"
      },
      {
        "input": "0 2\n",
        "expected": "7\n",
        "transcript": "0 2\n7\n"
      }
    ],
    "explanation": "Start total with the first input, use += to add the second, and then add 5. The final printf displays the updated total."
  },
  {
    "id": "lp-5-1",
    "title": "Absolute value",
    "question": "Use abs from stdlib.h to print the absolute value of one integer.\n\nSelf-check: Confirm that you included <stdlib.h> and passed the integer to abs.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 5,
    "difficulty": "Easy",
    "inputNotes": "One integer from -1000 through 1000.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    printf(\"%d\\n\", abs(n));\n    return 0;\n}\n",
    "cases": [
      {
        "input": "-7\n",
        "expected": "7\n",
        "transcript": "-7\n7\n"
      },
      {
        "input": "8\n",
        "expected": "8\n",
        "transcript": "8\n8\n"
      },
      {
        "input": "0\n",
        "expected": "0\n",
        "transcript": "0\n0\n"
      }
    ],
    "explanation": "The stdlib.h header declares abs. Calling abs(n) returns the nonnegative magnitude of the input."
  },
  {
    "id": "lp-11-1",
    "title": "Modify through a pointer",
    "question": "Read one integer, point to it with an int pointer, then add 5 through the pointer and print the changed value.\n\nSelf-check: Find the write through *p and check that the original integer changed.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 11,
    "difficulty": "Easy",
    "inputNotes": "One integer from -1000 through 1000.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    int *p = &n;\n    *p += 5;\n    printf(\"%d\\n\", n);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "3\n",
        "expected": "8\n",
        "transcript": "3\n8\n"
      },
      {
        "input": "-4\n",
        "expected": "1\n",
        "transcript": "-4\n1\n"
      },
      {
        "input": "0\n",
        "expected": "5\n",
        "transcript": "0\n5\n"
      }
    ],
    "explanation": "The pointer p stores the address of n. *p accesses n itself, so *p += 5 modifies the original variable."
  },
  {
    "id": "lp-11-2",
    "title": "Add through pointers",
    "question": "Read two integers and print their sum by dereferencing pointers to both.\n\nSelf-check: Check that both addends are read through their own pointers.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 11,
    "difficulty": "Easy",
    "inputNotes": "Two integers from -1000 through 1000.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    scanf(\"%d%d\", &a, &b);\n    int *p = &a, *q = &b;\n    printf(\"%d\\n\", *p + *q);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "3 8\n",
        "expected": "11\n",
        "transcript": "3 8\n11\n"
      },
      {
        "input": "-2 5\n",
        "expected": "3\n",
        "transcript": "-2 5\n3\n"
      },
      {
        "input": "0 0\n",
        "expected": "0\n",
        "transcript": "0 0\n0\n"
      }
    ],
    "explanation": "Each pointer stores the address of one input. Dereferencing with * gives the values that the addition uses."
  },
  {
    "id": "lp-12-1",
    "title": "Record a rectangle",
    "question": "Create a struct Rectangle with int width and height. Read the two fields and print their product.\n\nSelf-check: Use the width and height fields of the same Rectangle record.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 12,
    "difficulty": "Medium",
    "inputNotes": "Two whole-number dimensions from 0 through 100.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    struct Rectangle {\n        int width, height;\n    } r;\n    scanf(\"%d%d\", &r.width, &r.height);\n    printf(\"%d\\n\", r.width * r.height);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "3 8\n",
        "expected": "24\n",
        "transcript": "3 8\n24\n"
      },
      {
        "input": "2 5\n",
        "expected": "10\n",
        "transcript": "2 5\n10\n"
      },
      {
        "input": "0 0\n",
        "expected": "0\n",
        "transcript": "0 0\n0\n"
      }
    ],
    "explanation": "The struct groups width and height into one record. scanf stores values in its fields, and the multiplication uses those fields."
  },
  {
    "id": "lp-12-2",
    "title": "Enum status",
    "question": "Declare an enum with OFF = 0 and ON = 1. Print the integer value of ON.\n\nSelf-check: Check that the number comes from the enum constant ON.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 12,
    "difficulty": "Easy",
    "inputNotes": "No input.",
    "outputNotes": "Match the requested words, spaces and line breaks between lines. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    enum Status { OFF, ON };\n    enum Status s = ON;\n    printf(\"%d\\n\", s);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "",
        "expected": "1\n",
        "transcript": "1\n"
      }
    ],
    "explanation": "The enum gives short names to integer values; OFF is 0 and ON is 1. The program prints the integer value of the ON state."
  },
  {
    "id": "lp-13-1",
    "title": "Recursive sum",
    "question": "Write a recursive function that returns the sum from 1 to n, where n is between 0 and 20.\n\nSelf-check: Locate the base case and a call from your function to itself with a smaller argument.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 13,
    "difficulty": "Medium",
    "inputNotes": "One integer, 0–20.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint sum(int n) {\n    return n == 0 ? 0 : n + sum(n - 1);\n}\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    printf(\"%d\\n\", sum(n));\n    return 0;\n}\n",
    "cases": [
      {
        "input": "0\n",
        "expected": "0\n",
        "transcript": "0\n0\n"
      },
      {
        "input": "5\n",
        "expected": "15\n",
        "transcript": "5\n15\n"
      },
      {
        "input": "20\n",
        "expected": "210\n",
        "transcript": "20\n210\n"
      }
    ],
    "explanation": "The base case returns 0 when n reaches zero. Otherwise the function adds n to the sum of all smaller integers."
  },
  {
    "id": "lp-13-2",
    "title": "Recursive factorial",
    "question": "Write a recursive factorial function for n from 0 to 10.\n\nSelf-check: Trace 3, 2 and 1. On return, multiply each current n by the smaller factorial.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 13,
    "difficulty": "Medium",
    "inputNotes": "One integer, 0–10.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint fact(int n) {\n    return n <= 1 ? 1 : n * fact(n - 1);\n}\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    printf(\"%d\\n\", fact(n));\n    return 0;\n}\n",
    "cases": [
      {
        "input": "0\n",
        "expected": "1\n",
        "transcript": "0\n1\n"
      },
      {
        "input": "5\n",
        "expected": "120\n",
        "transcript": "5\n120\n"
      },
      {
        "input": "10\n",
        "expected": "3628800\n",
        "transcript": "10\n3628800\n"
      }
    ],
    "explanation": "The base case returns 1 for 0 and 1. Each recursive call multiplies n by the factorial of n - 1."
  },
  {
    "id": "lp-14-1",
    "title": "Allocate two values",
    "question": "Allocate space for two integers with malloc, read them, print their sum, then free the allocation.\n\nSelf-check: Request space in bytes for two ints, check for NULL and ensure the allocation is freed after its last use.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 14,
    "difficulty": "Medium",
    "inputNotes": "Two integers from -1000 through 1000.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *p = malloc(2 * sizeof *p);\n    if (!p)\n        return 1;\n    scanf(\"%d%d\", p, p + 1);\n    printf(\"%d\\n\", p[0] + p[1]);\n    free(p);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "3 8\n",
        "expected": "11\n",
        "transcript": "3 8\n11\n"
      },
      {
        "input": "-2 5\n",
        "expected": "3\n",
        "transcript": "-2 5\n3\n"
      },
      {
        "input": "0 0\n",
        "expected": "0\n",
        "transcript": "0 0\n0\n"
      }
    ],
    "explanation": "malloc requests enough memory for two ints. The pointer addresses the allocated elements, which are read, added and freed after use."
  },
  {
    "id": "lp-14-2",
    "title": "Zero-filled allocation",
    "question": "Use calloc to allocate three integers. Print all three separated by spaces, then free the memory.\n\nSelf-check: Pass the element count and size separately to calloc and free the returned allocation after printing.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 14,
    "difficulty": "Medium",
    "inputNotes": "No input.",
    "outputNotes": "Match the requested words, spaces and line breaks between lines. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *p = calloc(3, sizeof *p);\n    if (!p)\n        return 1;\n    printf(\"%d %d %d\\n\", p[0], p[1], p[2]);\n    free(p);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "",
        "expected": "0 0 0\n",
        "transcript": "0 0 0\n"
      }
    ],
    "explanation": "calloc allocates three int elements and initializes their storage to zero. The program displays the elements, then releases the allocation."
  },
  {
    "id": "lp-15-1",
    "title": "Write and read a file",
    "question": "Open a temporary lesson.txt for writing, write Hello to it, close it, reopen it for reading and print the word.\n\nSelf-check: Follow the file through open, writing, close, reopen, reading and final close.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 15,
    "difficulty": "Medium",
    "inputNotes": "No input.",
    "outputNotes": "Match the requested words, spaces and line breaks between lines. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *f = fopen(\"lesson.txt\", \"w\");\n    if (!f)\n        return 1;\n    fputs(\"Hello\", f);\n    fclose(f);\n    f = fopen(\"lesson.txt\", \"r\");\n    if (!f)\n        return 1;\n    char word[16];\n    if (fscanf(f, \"%15s\", word) == 1)\n        printf(\"%s\\n\", word);\n    fclose(f);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "",
        "expected": "Hello\n",
        "transcript": "Hello\n"
      }
    ],
    "explanation": "fopen opens the file for writing; fputs writes Hello and fclose closes it. Reopening it for reading lets fscanf recover the word, which printf displays."
  },
  {
    "id": "lp-17-1",
    "title": "Use a named macro",
    "question": "Define a macro RATE as 5. Read an integer and print the integer multiplied by RATE.\n\nSelf-check: Check that RATE is defined with #define and appears in the multiplication expression.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 17,
    "difficulty": "Easy",
    "inputNotes": "One integer from -1000 through 1000.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n#define RATE 5\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    printf(\"%d\\n\", n * RATE);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "2\n",
        "expected": "10\n",
        "transcript": "2\n10\n"
      },
      {
        "input": "0\n",
        "expected": "0\n",
        "transcript": "0\n0\n"
      },
      {
        "input": "-4\n",
        "expected": "-20\n",
        "transcript": "-4\n-20\n"
      }
    ],
    "explanation": "#define RATE 5 makes RATE expand to 5 during preprocessing. The program multiplies the entered value by that constant."
  },
  {
    "id": "lp-18-1",
    "title": "Bitwise AND",
    "question": "Read two unsigned integers from 0 to 7; print the result of applying & to them.\n\nSelf-check: Read the expression and check that it uses the bitwise & operator.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 18,
    "difficulty": "Medium",
    "inputNotes": "Two unsigned integers from 0 through 7.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    unsigned a, b;\n    scanf(\"%u%u\", &a, &b);\n    printf(\"%u\\n\", a & b);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "5 2\n",
        "expected": "0\n",
        "transcript": "5 2\n0\n"
      },
      {
        "input": "3 1\n",
        "expected": "1\n",
        "transcript": "3 1\n1\n"
      },
      {
        "input": "0 0\n",
        "expected": "0\n",
        "transcript": "0 0\n0\n"
      }
    ],
    "explanation": "& compares the corresponding bits of both unsigned values. A result bit is 1 only when both input bits are 1."
  },
  {
    "id": "lp-18-2",
    "title": "Bitwise OR",
    "question": "Read two unsigned integers from 0 to 7; print the result of applying | to them.\n\nSelf-check: Read the expression and check that it uses the bitwise | operator.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 18,
    "difficulty": "Medium",
    "inputNotes": "Two unsigned integers from 0 through 7.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    unsigned a, b;\n    scanf(\"%u%u\", &a, &b);\n    printf(\"%u\\n\", a | b);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "5 2\n",
        "expected": "7\n",
        "transcript": "5 2\n7\n"
      },
      {
        "input": "3 1\n",
        "expected": "3\n",
        "transcript": "3 1\n3\n"
      },
      {
        "input": "0 0\n",
        "expected": "0\n",
        "transcript": "0 0\n0\n"
      }
    ],
    "explanation": "| combines corresponding bits: a result bit is 1 when either input bit is 1."
  },
  {
    "id": "lp-18-3",
    "title": "Bitwise XOR",
    "question": "Read two unsigned integers from 0 to 7; print the result of applying ^ to them.\n\nSelf-check: Read the expression and check that it uses the bitwise ^ operator.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 18,
    "difficulty": "Medium",
    "inputNotes": "Two unsigned integers from 0 through 7.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    unsigned a, b;\n    scanf(\"%u%u\", &a, &b);\n    printf(\"%u\\n\", a ^ b);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "5 2\n",
        "expected": "7\n",
        "transcript": "5 2\n7\n"
      },
      {
        "input": "3 1\n",
        "expected": "2\n",
        "transcript": "3 1\n2\n"
      },
      {
        "input": "0 0\n",
        "expected": "0\n",
        "transcript": "0 0\n0\n"
      }
    ],
    "explanation": "^ compares corresponding bits: a result bit is 1 when exactly one input bit is 1."
  },
  {
    "id": "lp-18-4",
    "title": "Shift left",
    "question": "Read two unsigned integers from 0 to 7; print the result of applying << to them.\n\nSelf-check: Use the first number as the unsigned value and the second as the << shift count.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 18,
    "difficulty": "Medium",
    "inputNotes": "An unsigned value from 0 through 7, then a shift count from 0 through 7.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    unsigned a, b;\n    scanf(\"%u%u\", &a, &b);\n    printf(\"%u\\n\", a << b);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "5 2\n",
        "expected": "20\n",
        "transcript": "5 2\n20\n"
      },
      {
        "input": "6 0\n",
        "expected": "6\n",
        "transcript": "6 0\n6\n",
        "label": "Left shift by zero"
      },
      {
        "input": "0 0\n",
        "expected": "0\n",
        "transcript": "0 0\n0\n"
      }
    ],
    "explanation": "<< shifts the first unsigned value left by the number of positions given by the second input. Bits move to higher positions."
  },
  {
    "id": "lp-18-5",
    "title": "Shift right",
    "question": "Read two unsigned integers from 0 to 7; print the result of applying >> to them.\n\nSelf-check: Use the first number as the unsigned value and the second as the >> shift count.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 18,
    "difficulty": "Medium",
    "inputNotes": "An unsigned value from 0 through 7, then a shift count from 0 through 7.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    unsigned a, b;\n    scanf(\"%u%u\", &a, &b);\n    printf(\"%u\\n\", a >> b);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "5 2\n",
        "expected": "1\n",
        "transcript": "5 2\n1\n"
      },
      {
        "input": "1 0\n",
        "expected": "1\n",
        "transcript": "1 0\n1\n",
        "label": "Right shift by zero"
      },
      {
        "input": "0 0\n",
        "expected": "0\n",
        "transcript": "0 0\n0\n"
      }
    ],
    "explanation": ">> shifts the first unsigned value right by the number of positions given by the second input. Unsigned right shift fills the highest positions with zeros."
  },
  {
    "id": "lp-19-1",
    "title": "Linear search",
    "question": "Read five integers followed by a target. Use a linear search and print the first zero-based index, or -1 if missing. Use a for loop for the search.\n\nSelf-check: Check that the search visits indices in ascending order and returns the first match.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 19,
    "difficulty": "Medium",
    "inputNotes": "Five integers followed by a target.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a[5], v, found = -1;\n    for (int i = 0; i < 5; i++)\n        scanf(\"%d\", &a[i]);\n    scanf(\"%d\", &v);\n    for (int i = 0; i < 5; i++)\n        if (a[i] == v) {\n            found = i;\n            break;\n        }\n    printf(\"%d\\n\", found);\n    return 0;\n}\n",
    "cases": [
      {
        "input": "2 7 8 7 9 7\n",
        "expected": "1\n",
        "transcript": "2 7 8 7 9 7\n1\n"
      },
      {
        "input": "1 2 3 4 5 9\n",
        "expected": "-1\n",
        "transcript": "1 2 3 4 5 9\n-1\n"
      },
      {
        "input": "5 4 3 2 1 5\n",
        "expected": "0\n",
        "transcript": "5 4 3 2 1 5\n0\n"
      }
    ],
    "explanation": "Check the array from index 0 upward. Stop at the first matching element and print its index, or print -1 if none was found.",
    "required": "for"
  },
  {
    "id": "lp-19-2",
    "title": "Sort five numbers",
    "question": "Read five integers and sort in ascending order using selection sort. Print them separated by single spaces. Use a for loop for the sorting passes.\n\nSelf-check: After each pass, find the boundary between the sorted prefix and the remaining unsorted elements.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 19,
    "difficulty": "Medium",
    "inputNotes": "Five integers.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a[5];\n    for (int i = 0; i < 5; i++)\n        scanf(\"%d\", &a[i]);\n    for (int i = 0; i < 4; i++) {\n        int m = i;\n        for (int j = i + 1; j < 5; j++)\n            if (a[j] < a[m])\n                m = j;\n        int t = a[i];\n        a[i] = a[m];\n        a[m] = t;\n    }\n    for (int i = 0; i < 5; i++)\n        printf(\"%d%s\", a[i], i == 4 ? \"\\n\" : \" \");\n    return 0;\n}\n",
    "cases": [
      {
        "input": "5 4 3 2 1\n",
        "expected": "1 2 3 4 5\n",
        "transcript": "5 4 3 2 1\n1 2 3 4 5\n"
      },
      {
        "input": "2 2 0 -1 4\n",
        "expected": "-1 0 2 2 4\n",
        "transcript": "2 2 0 -1 4\n-1 0 2 2 4\n"
      },
      {
        "input": "1 2 3 4 5\n",
        "expected": "1 2 3 4 5\n",
        "transcript": "1 2 3 4 5\n1 2 3 4 5\n"
      }
    ],
    "explanation": "Selection sort repeatedly locates the smallest remaining element and swaps it into the next position. The finished array is printed in ascending order.",
    "required": "for"
  },
  {
    "id": "lp-20-1",
    "title": "Stack: last in, first out",
    "question": "Read three integers, push them onto an array stack and pop all three, printing them in pop order.\n\nSelf-check: Use a while loop for popping. Trace how each pop moves the top and which value it prints.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 20,
    "difficulty": "Hard",
    "inputNotes": "Three integers.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int stack[3], top = 0, v;\n    for (int i = 0; i < 3; i++) {\n        scanf(\"%d\", &v);\n        stack[top++] = v;\n    }\n    while (top > 0) {\n        --top;\n        printf(\"%d%s\", stack[top], top ? \" \" : \"\\n\");\n    }\n    return 0;\n}\n",
    "cases": [
      {
        "input": "1 2 3\n",
        "expected": "3 2 1\n",
        "transcript": "1 2 3\n3 2 1\n"
      },
      {
        "input": "7 0 -2\n",
        "expected": "-2 0 7\n",
        "transcript": "7 0 -2\n-2 0 7\n"
      },
      {
        "input": "5 5 5\n",
        "expected": "5 5 5\n",
        "transcript": "5 5 5\n5 5 5\n"
      }
    ],
    "explanation": "Push each input onto the stack by increasing top. Pop by decreasing top before reading the element; the last input leaves first.",
    "required": "while"
  },
  {
    "id": "lp-20-2",
    "title": "Queue: first in, first out",
    "question": "Read three integers, enqueue them into an array queue, then dequeue each in order.\n\nSelf-check: Use a while loop for dequeuing. Trace the head and tail and check that the oldest item leaves first.",
    "custom": true,
    "lessonPractice": true,
    "track": "121",
    "lessonIndex": 20,
    "difficulty": "Hard",
    "inputNotes": "Three integers.",
    "outputNotes": "Print only the requested result. Grading uses what your program prints. The sample conversation can also show the typed input. A final line break is recommended. The checker accepts the last line with or without it.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int queue[3], head = 0, tail = 0;\n    while (tail < 3) {\n        scanf(\"%d\", &queue[tail]);\n        tail++;\n    }\n    while (head < tail) {\n        printf(\"%d%s\", queue[head], head == tail - 1 ? \"\\n\" : \" \");\n        head++;\n    }\n    return 0;\n}\n",
    "cases": [
      {
        "input": "1 2 3\n",
        "expected": "1 2 3\n",
        "transcript": "1 2 3\n1 2 3\n"
      },
      {
        "input": "7 0 -2\n",
        "expected": "7 0 -2\n",
        "transcript": "7 0 -2\n7 0 -2\n"
      },
      {
        "input": "5 5 5\n",
        "expected": "5 5 5\n",
        "transcript": "5 5 5\n5 5 5\n"
      }
    ],
    "explanation": "Enqueue each number at the tail, then dequeue in order from head. Advancing head removes the oldest item first.",
    "required": "while"
  }
];
const lessonPracticeLinks = {"22": ["lp-22-1", "lp-22-2", "lp-22-3", "lp-22-4", "lp-22-5"], "1": ["lp-1-1", "lp-1-2", "lp-1-3", "lp-1-4", "lp-1-5"], "2": ["lp-2-1", "lp-2-2", "lp-2-3", "lp-2-4", "lp-2-5"], "6": ["lp-6-1", "lp-6-2", "lp-6-3"], "3": ["lp-3-1", "lp-3-2", "lp-3-3", "lp-3-4", "lp-3-5"], "0": ["lp-0-1", "lp-0-2"], "5": ["lp-5-1", "10-3", "10-4"], "11": ["lp-11-1", "lp-11-2", "csit122-swap"], "12": ["lp-12-1", "lp-12-2", "csit122-roster"], "13": ["lp-13-1", "lp-13-2"], "14": ["lp-14-1", "lp-14-2"], "15": ["lp-15-1"], "17": ["lp-17-1"], "18": ["lp-18-1", "lp-18-2", "lp-18-3", "lp-18-4", "lp-18-5"], "19": ["lp-19-1", "lp-19-2", "finals-5"], "20": ["lp-20-1", "lp-20-2"], "4": ["10-1", "10-2", "10-3", "10-4", "10-5", "csit122-shift"], "7": ["8-1", "8-2", "8-3", "8-4", "8-5", "finals-9"], "8": ["1-1", "1-2", "1-3", "1-4", "1-5", "finals-8"], "9": ["2-1", "2-2", "3-3", "4-3", "7-1", "7-5", "finals-6"], "10": ["9-1", "9-2", "9-3", "9-4", "9-5", "finals-7"], "16": ["4-2", "4-3", "3-6", "finals-3"]};
for (const [index, ids] of Object.entries(lessonPracticeLinks)) studyLessons[index].practice = ids;
