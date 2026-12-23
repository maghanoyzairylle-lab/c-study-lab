// Original finals exercises and exact test cases.
const finalsExercises = [
  {
    "title": "Decimal to base two",
    "cases": [
      {
        "input": "13",
        "expected": "Enter a decimal value: Binary: 1101",
        "transcript": "Enter a decimal value: 13\nBinary: 1101"
      },
      {
        "input": "0",
        "expected": "Enter a decimal value: Binary: 0",
        "transcript": "Enter a decimal value: 0\nBinary: 0"
      },
      {
        "input": "32",
        "expected": "Enter a decimal value: Binary: 100000",
        "transcript": "Enter a decimal value: 32\nBinary: 100000"
      }
    ],
    "code": "#include <stdio.h>\n\nint main(void) {\n    int decimal;\n    long long binary = 0;\n    long long place = 1;\n\n    printf(\"Enter a decimal value: \");\n    scanf(\"%d\", &decimal);\n\n    while (decimal > 0) {\n        int remainder = decimal % 2;\n        binary += remainder * place;\n        place *= 10;\n        decimal /= 2;\n    }\n\n    printf(\"Binary: %lld\\n\", binary);\n    return 0;\n}",
    "required": "while",
    "question": "Read a nonnegative decimal integer and convert it to binary (base 2) using a while loop. Display only the converted digits after the Binary label, without a leading prefix. For example, decimal 13 becomes binary 1101.",
    "inputNotes": "One integer from 0 through 65535.",
    "outputNotes": "Print \"Enter a decimal value: \" before reading the integer. Then print \"Binary: \" followed by its binary digits. Print a single 0 for zero.",
    "explanation": "Each division by 2 gives one binary digit as a remainder. The first remainder goes in the ones place of the display, the next in the tens place, and so on. When the input is zero, binary stays zero."
  },
  {
    "title": "Base two to decimal",
    "cases": [
      {
        "input": "10110",
        "expected": "Enter binary digits: Decimal: 22",
        "transcript": "Enter binary digits: 10110\nDecimal: 22"
      },
      {
        "input": "0000",
        "expected": "Enter binary digits: Decimal: 0",
        "transcript": "Enter binary digits: 0000\nDecimal: 0"
      },
      {
        "input": "00011",
        "expected": "Enter binary digits: Decimal: 3",
        "transcript": "Enter binary digits: 00011\nDecimal: 3"
      }
    ],
    "code": "#include <stdio.h>\n\nint main(void) {\n    char bits[17];\n    int i = 0, value = 0;\n\n    printf(\"Enter binary digits: \");\n    scanf(\"%16s\", bits);\n\n    do {\n        value = value * 2 + (bits[i] - '0');\n        i++;\n    } while (bits[i] != '\\0');\n\n    printf(\"Decimal: %d\\n\", value);\n    return 0;\n}",
    "required": "do-while",
    "question": "Read a word of binary digits (0s and 1s) and convert it to its equivalent decimal integer. Use a do-while loop so at least one digit is processed. Leading zeroes do not change the value, so 00011 becomes 3.",
    "inputNotes": "One word containing 1 to 16 digits. Every digit is 0 or 1. Leading zeroes are allowed.",
    "outputNotes": "Print \"Enter binary digits: \" before reading the word. Print \"Decimal: \" followed by the equivalent integer.",
    "explanation": "Each new digit shifts the accumulated value one binary place to the left. Multiplying by 2 makes room, and subtracting '0' converts the character to its digit value."
  },
  {
    "title": "Capped average",
    "cases": [
      {
        "input": "70\n90\n-1",
        "expected": "Enter score (-1 to stop): Enter score (-1 to stop): Enter score (-1 to stop): Average: 80.0",
        "transcript": "Enter score (-1 to stop): 70\nEnter score (-1 to stop): 90\nEnter score (-1 to stop): -1\nAverage: 80.0"
      },
      {
        "input": "-1",
        "expected": "Enter score (-1 to stop): No scores",
        "transcript": "Enter score (-1 to stop): -1\nNo scores"
      },
      {
        "input": "1\n2\n-1",
        "expected": "Enter score (-1 to stop): Enter score (-1 to stop): Enter score (-1 to stop): Average: 1.5",
        "transcript": "Enter score (-1 to stop): 1\nEnter score (-1 to stop): 2\nEnter score (-1 to stop): -1\nAverage: 1.5"
      }
    ],
    "code": "#include <stdio.h>\n\nint main(void) {\n    int score, total = 0, count = 0;\n\n    do {\n        printf(\"Enter score (-1 to stop): \");\n        scanf(\"%d\", &score);\n        if (score != -1) {\n            total += score;\n            count++;\n        }\n    } while (score != -1);\n\n    if (count == 0) {\n        printf(\"No scores\\n\");\n    } else {\n        printf(\"Average: %.1f\\n\", (double)total / count);\n    }\n    return 0;\n}",
    "required": "do-while",
    "question": "Ask for integer scores one at a time using a do-while loop. Stop at -1, which is a stop signal rather than a score. Calculate the average only from the preceding scores, and report if none were entered.",
    "inputNotes": "Zero or more integer scores from 0 through 100, followed by -1. Enter one score whenever prompted.",
    "outputNotes": "Before each read, print \"Enter score (-1 to stop): \". After the sentinel, print \"Average: \" and the average to one decimal place. If there were no scores, print \"No scores\".",
    "explanation": "Exclude the sentinel from both the total and count. Check that count is nonzero before dividing and cast to double to avoid integer division."
  },
  {
    "title": "Checkerboard grid",
    "cases": [
      {
        "input": "3",
        "expected": "Enter grid size: X O X\nO X O\nX O X",
        "transcript": "Enter grid size: 3\nX O X\nO X O\nX O X"
      },
      {
        "input": "1",
        "expected": "Enter grid size: X",
        "transcript": "Enter grid size: 1\nX"
      },
      {
        "input": "2",
        "expected": "Enter grid size: X O\nO X",
        "transcript": "Enter grid size: 2\nX O\nO X"
      }
    ],
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf(\"Enter grid size: \");\n    scanf(\"%d\", &n);\n\n    for (int row = 0; row < n; row++) {\n        for (int col = 0; col < n; col++) {\n            if (col > 0) {\n                printf(\" \");\n            }\n            if ((row + col) % 2 == 0) {\n                printf(\"X\");\n            } else {\n                printf(\"O\");\n            }\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}",
    "required": "for",
    "question": "Read a grid size N. Use nested loops to print N rows with N characters each, alternating X and O like a checkerboard. The upper-left cell is X; both horizontally and vertically neighboring cells must be different.",
    "inputNotes": "One integer N from 1 through 8.",
    "outputNotes": "Print \"Enter grid size: \" and read N. Start printing the grid after reading N. Separate cells with one space. Use no trailing spaces.",
    "explanation": "A horizontal or vertical move changes the parity of row plus column. Print a separator before every cell except the first to avoid an extra space at the end."
  },
  {
    "title": "Stop at the first match",
    "cases": [
      {
        "input": "7\n4 7 7 9 7",
        "expected": "Enter target: Enter five values: First position: 2",
        "transcript": "Enter target: 7\nEnter five values: 4 7 7 9 7\nFirst position: 2"
      },
      {
        "input": "0\n1 2 3 4 5",
        "expected": "Enter target: Enter five values: Not found",
        "transcript": "Enter target: 0\nEnter five values: 1 2 3 4 5\nNot found"
      },
      {
        "input": "-3\n-3 -1 -2 -4 -5",
        "expected": "Enter target: Enter five values: First position: 1",
        "transcript": "Enter target: -3\nEnter five values: -3 -1 -2 -4 -5\nFirst position: 1"
      }
    ],
    "code": "#include <stdio.h>\n\nint main(void) {\n    int target, values[5], position = 0;\n\n    printf(\"Enter target: \");\n    scanf(\"%d\", &target);\n    printf(\"Enter five values: \");\n    for (int i = 0; i < 5; i++) {\n        scanf(\"%d\", &values[i]);\n    }\n\n    for (int i = 0; i < 5; i++) {\n        if (values[i] == target) {\n            position = i + 1;\n            break;\n        }\n    }\n\n    if (position == 0) {\n        printf(\"Not found\\n\");\n    } else {\n        printf(\"First position: %d\\n\", position);\n    }\n    return 0;\n}",
    "required": "break",
    "question": "Read a target integer and then five array elements. Search the array from left to right. Use break to stop at the first element equal to the target, and display its position counting from 1. Report Not found if there is no match.",
    "inputNotes": "One target integer, then five integers in the array. Read all five before searching.",
    "outputNotes": "Print \"Enter target: \" before reading the target and \"Enter five values: \" before reading the array. Then print \"First position: \" and the position, or \"Not found\".",
    "explanation": "Array indices start at zero. The question asks for a position starting at one, so report i + 1. Breaking at the first match prevents later duplicates from replacing it."
  },
  {
    "title": "Add only positive even values",
    "cases": [
      {
        "input": "-2 4 5 6 0",
        "expected": "Enter five integers: Positive even sum: 10",
        "transcript": "Enter five integers: -2 4 5 6 0\nPositive even sum: 10"
      },
      {
        "input": "-4 1 3 0 -8",
        "expected": "Enter five integers: Positive even sum: 0",
        "transcript": "Enter five integers: -4 1 3 0 -8\nPositive even sum: 0"
      },
      {
        "input": "2 2 2 2 2",
        "expected": "Enter five integers: Positive even sum: 10",
        "transcript": "Enter five integers: 2 2 2 2 2\nPositive even sum: 10"
      }
    ],
    "code": "#include <stdio.h>\n\nint main(void) {\n    int number, sum = 0;\n    printf(\"Enter five integers: \");\n    for (int i = 0; i < 5; i++) {\n        scanf(\"%d\", &number);\n        if (number <= 0 || number % 2 != 0) {\n            continue;\n        }\n        sum += number;\n    }\n\n    printf(\"Positive even sum: %d\\n\", sum);\n    return 0;\n}",
    "required": "continue",
    "question": "Read five integers and calculate the sum of only the strictly positive even values. Use continue to skip zero, negative values, and odd values. If no values qualify, the sum is zero.",
    "inputNotes": "Five integers from -100 to 100, separated by whitespace.",
    "outputNotes": "Print \"Enter five integers: \" before reading. Then print \"Positive even sum: \" followed by the total.",
    "explanation": "The exclusion test handles both positivity and parity. A for loop still performs its increment after continue, so all five inputs are processed."
  },
  {
    "title": "Rotate five values",
    "cases": [
      {
        "input": "1 2 3 4 5",
        "expected": "Enter five values: Rotated: 5 1 2 3 4",
        "transcript": "Enter five values: 1 2 3 4 5\nRotated: 5 1 2 3 4"
      },
      {
        "input": "-1 -2 -3 -4 -5",
        "expected": "Enter five values: Rotated: -5 -1 -2 -3 -4",
        "transcript": "Enter five values: -1 -2 -3 -4 -5\nRotated: -5 -1 -2 -3 -4"
      },
      {
        "input": "0 1 0 1 0",
        "expected": "Enter five values: Rotated: 0 0 1 0 1",
        "transcript": "Enter five values: 0 1 0 1 0\nRotated: 0 0 1 0 1"
      }
    ],
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a[5], last;\n    printf(\"Enter five values: \");\n    for (int i = 0; i < 5; i++) {\n        scanf(\"%d\", &a[i]);\n    }\n\n    last = a[4];\n    for (int i = 4; i > 0; i--) {\n        a[i] = a[i - 1];\n    }\n    a[0] = last;\n\n    printf(\"Rotated:\");\n    for (int i = 0; i < 5; i++) {\n        printf(\" %d\", a[i]);\n    }\n    printf(\"\\n\");\n    return 0;\n}",
    "required": "for",
    "question": "Read five integers into an array. Rotate the contents one position to the right: the final value becomes the first, and each preceding value moves one place to the right. Display the updated array.",
    "inputNotes": "Five integers separated by whitespace.",
    "outputNotes": "Print \"Enter five values: \" before reading. Print \"Rotated: \" followed by the five updated values with exactly one space between them.",
    "explanation": "Copy from right to left so a shift does not overwrite a value you still need. Save the last value before shifting."
  },
  {
    "title": "Convert a level code",
    "cases": [
      {
        "input": "1",
        "expected": "Enter level code: Starter",
        "transcript": "Enter level code: 1\nStarter"
      },
      {
        "input": "2",
        "expected": "Enter level code: Practice",
        "transcript": "Enter level code: 2\nPractice"
      },
      {
        "input": "3",
        "expected": "Enter level code: Challenge",
        "transcript": "Enter level code: 3\nChallenge"
      },
      {
        "input": "0",
        "expected": "Enter level code: Invalid level",
        "transcript": "Enter level code: 0\nInvalid level"
      }
    ],
    "code": "#include <stdio.h>\n\nint main(void) {\n    int code;\n    printf(\"Enter level code: \");\n    scanf(\"%d\", &code);\n\n    switch (code) {\n        case 1:\n            printf(\"Starter\\n\");\n            break;\n        case 2:\n            printf(\"Practice\\n\");\n            break;\n        case 3:\n            printf(\"Challenge\\n\");\n            break;\n        default:\n            printf(\"Invalid level\\n\");\n    }\n    return 0;\n}",
    "required": "switch",
    "question": "Read a whole-number level code. Use a switch statement to display the label associated with code 1, 2, or 3. For any other value, display Invalid level.",
    "inputNotes": "One integer. Codes 1, 2, and 3 are valid.",
    "outputNotes": "Print \"Enter level code: \" before reading. Print \"Starter\" for 1, \"Practice\" for 2, \"Challenge\" for 3, or \"Invalid level\" otherwise.",
    "explanation": "Each case handles one exact integer value. Break stops the next case from running, and default catches all other inputs."
  },
  {
    "title": "Count vowels with a function",
    "cases": [
      {
        "input": "Algorithm",
        "expected": "Enter a word: Vowels: 3",
        "transcript": "Enter a word: Algorithm\nVowels: 3"
      },
      {
        "input": "rhythm",
        "expected": "Enter a word: Vowels: 0",
        "transcript": "Enter a word: rhythm\nVowels: 0"
      },
      {
        "input": "AEIOU",
        "expected": "Enter a word: Vowels: 5",
        "transcript": "Enter a word: AEIOU\nVowels: 5"
      }
    ],
    "code": "#include <ctype.h>\n#include <stdio.h>\n\nint countVowels(const char word[]) {\n    int total = 0;\n\n    for (int i = 0; word[i] != '\\0'; i++) {\n        int ch = tolower((unsigned char)word[i]);\n        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {\n            total++;\n        }\n    }\n    return total;\n}\n\nint main(void) {\n    char word[41];\n    printf(\"Enter a word: \");\n    scanf(\"%40s\", word);\n    printf(\"Vowels: %d\\n\", countVowels(word));\n    return 0;\n}",
    "required": "Use int countVowels(const char word[]) and call it from main.",
    "question": "Read a word in main and call a separate int countVowels(const char word[]) function. The function returns the total number of vowels A, E, I, O and U, counting either uppercase or lowercase. Print the returned count.",
    "inputNotes": "One word of at most 40 letters, with no spaces.",
    "outputNotes": "Print \"Enter a word: \" before reading. Then print \"Vowels: \" and the count.",
    "explanation": "The function keeps the counting separate from input and output. Convert each character to lowercase before testing it, then return the total after the loop."
  },
  {
    "title": "Pascal's first rows",
    "cases": [
      {
        "input": "4",
        "expected": "Enter row count: 1\n1 1\n1 2 1\n1 3 3 1",
        "transcript": "Enter row count: 4\n1\n1 1\n1 2 1\n1 3 3 1"
      },
      {
        "input": "1",
        "expected": "Enter row count: 1",
        "transcript": "Enter row count: 1\n1"
      },
      {
        "input": "5",
        "expected": "Enter row count: 1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1",
        "transcript": "Enter row count: 5\n1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1"
      }
    ],
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n, triangle[10][10];\n    printf(\"Enter row count: \");\n    scanf(\"%d\", &n);\n\n    for (int row = 0; row < n; row++) {\n        for (int col = 0; col <= row; col++) {\n            if (col == 0 || col == row) {\n                triangle[row][col] = 1;\n            } else {\n                triangle[row][col] = triangle[row - 1][col - 1]\n                                   + triangle[row - 1][col];\n            }\n\n            if (col > 0) {\n                printf(\" \");\n            }\n            printf(\"%d\", triangle[row][col]);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}",
    "required": "for",
    "question": "Read a row count N and use nested for loops to print the first N rows of Pascal's triangle. The first row is 1. Every later row begins and ends with 1; each interior value equals the sum of the two values above it. Keep the rows left aligned.",
    "inputNotes": "One integer N from 1 through 10.",
    "outputNotes": "Print \"Enter row count: \" before reading N. After reading N, print the first row, 1. Separate numbers in a row with one space, and leave the left edge unindented.",
    "explanation": "The edge condition handles row zero and prevents reading outside the preceding row. Interior entries can use the array because the preceding row has already been filled."
  }
];
