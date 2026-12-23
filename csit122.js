'use strict';

const intermediateExercises = [
  {
    "id": "csit122-shift",
    "title": "Shift a code",
    "module": "Strings & functions",
    "difficulty": "Easy",
    "question": "Read a lowercase word and a nonnegative shift amount. Move each letter forward by that many alphabet positions, wrapping past z to a. For example, shifting zebra by 2 gives bgdtc. Use a while loop and a separate shiftLetter function.",
    "inputNotes": "Read one word of 1–30 lowercase letters, then an integer shift from 0 to 1000.",
    "outputNotes": "Print “Enter word: ” and “Enter shift: ” before reading their values. Print “Shifted: ” followed by the result and a newline. Leave one space after each colon.",
    "required": "while",
    "skill": "A while loop and a helper named shiftLetter",
    "helper": "shiftLetter",
    "hints": [
      "Predict what one shift does to z.",
      "Reduce the shift modulo 26 before handling the wraparound.",
      "Use the string terminator to decide when the while loop stops."
    ],
    "explanation": "The helper treats a as index 0 and z as 25. Modulo 26 keeps the new index inside the alphabet. The while loop calls the helper on each letter until it reaches the string terminator.",
    "code": "#include <stdio.h>\n\nchar shiftLetter(char letter, int shift) {\n    return 'a' + (letter - 'a' + shift % 26) % 26;\n}\n\nint main(void) {\n    char word[31];\n    int shift;\n    printf(\"Enter word: \");\n    scanf(\"%30s\", word);\n    printf(\"Enter shift: \");\n    scanf(\"%d\", &shift);\n\n    int i = 0;\n    while (word[i] != '\\0') {\n        word[i] = shiftLetter(word[i], shift);\n        i++;\n    }\n\n    printf(\"Shifted: %s\\n\", word);\n    return 0;\n}",
    "cases": [
      {
        "input": "zebra\n2",
        "expected": "Enter word: Enter shift: Shifted: bgdtc\n",
        "transcript": "Enter word: zebra\nEnter shift: 2\nShifted: bgdtc",
        "label": "Mixed letters",
        "tip": "Trace one letter at a time."
      },
      {
        "input": "z\n1",
        "expected": "Enter word: Enter shift: Shifted: a\n",
        "transcript": "Enter word: z\nEnter shift: 1\nShifted: a",
        "label": "Wrap z to a",
        "tip": "z moved forward once should become a."
      },
      {
        "input": "abc\n26",
        "expected": "Enter word: Enter shift: Shifted: abc\n",
        "transcript": "Enter word: abc\nEnter shift: 26\nShifted: abc",
        "label": "Full alphabet cycle",
        "tip": "A shift of 26 should leave every letter unchanged."
      },
      {
        "input": "hello\n0",
        "expected": "Enter word: Enter shift: Shifted: hello\n",
        "transcript": "Enter word: hello\nEnter shift: 0\nShifted: hello",
        "label": "Zero shift",
        "tip": "Zero should keep the entire word unchanged."
      },
      {
        "input": "az\n27",
        "expected": "Enter word: Enter shift: Shifted: ba\n",
        "transcript": "Enter word: az\nEnter shift: 27\nShifted: ba",
        "label": "One more than a cycle",
        "tip": "27 should behave the same as 1."
      },
      {
        "input": "abcdefghijklmnopqrstuvwxyz\n1000",
        "expected": "Enter word: Enter shift: Shifted: mnopqrstuvwxyzabcdefghijkl\n",
        "transcript": "Enter word: abcdefghijklmnopqrstuvwxyz\nEnter shift: 1000\nShifted: mnopqrstuvwxyzabcdefghijkl",
        "label": "Large shift",
        "tip": "Reduce large shifts to a single alphabet cycle."
      }
    ]
  },
  {
    "id": "csit122-swap",
    "title": "Swap two numbers using pointers",
    "module": "Pointers",
    "difficulty": "Easy",
    "question": "Read two integers into two variables in main. Call a helper void swap(int *a, int *b) using their addresses so the original variables exchange values, rather than just swapping copies inside the function. Print the first and second variables in their new order.",
    "inputNotes": "Two integers, each from −10,000 to 10,000, in the order first then second.",
    "outputNotes": "Print “Enter first number: ” and “Enter second number: ” before reading. Then print “After swap: ” followed by the two new values separated by one space and a newline.",
    "skill": "A swap helper with two int pointer parameters",
    "helper": "swap",
    "pointerHelper": true,
    "hints": [
      "What does &a give you, and what would *p mean if p holds that address?",
      "Save the first value in a temporary variable before overwriting it.",
      "Call swap with the addresses of both local variables."
    ],
    "explanation": "main passes the addresses of its two integers. Inside swap, *a and *b refer to those original integers. A temporary variable keeps the first value safe while the swap happens.",
    "code": "#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nint main(void) {\n    int a, b;\n    printf(\"Enter first number: \");\n    scanf(\"%d\", &a);\n    printf(\"Enter second number: \");\n    scanf(\"%d\", &b);\n    swap(&a, &b);\n    printf(\"After swap: %d %d\\n\", a, b);\n    return 0;\n}",
    "cases": [
      {
        "input": "8\n3",
        "expected": "Enter first number: Enter second number: After swap: 3 8\n",
        "transcript": "Enter first number: 8\nEnter second number: 3\nAfter swap: 3 8",
        "label": "Basic swap",
        "tip": "Check that main prints the changed variables, not copies."
      },
      {
        "input": "-6\n2",
        "expected": "Enter first number: Enter second number: After swap: 2 -6\n",
        "transcript": "Enter first number: -6\nEnter second number: 2\nAfter swap: 2 -6",
        "label": "Mixed signs",
        "tip": "Keep the sign attached to each value."
      },
      {
        "input": "4\n4",
        "expected": "Enter first number: Enter second number: After swap: 4 4\n",
        "transcript": "Enter first number: 4\nEnter second number: 4\nAfter swap: 4 4",
        "label": "Equal values",
        "tip": "Swapping equal inputs should change neither value."
      },
      {
        "input": "0\n7",
        "expected": "Enter first number: Enter second number: After swap: 7 0\n",
        "transcript": "Enter first number: 0\nEnter second number: 7\nAfter swap: 7 0",
        "label": "Zero",
        "tip": "Zero is a valid value to move."
      },
      {
        "input": "-3\n-9",
        "expected": "Enter first number: Enter second number: After swap: -9 -3\n",
        "transcript": "Enter first number: -3\nEnter second number: -9\nAfter swap: -9 -3",
        "label": "Two negatives",
        "tip": "Swap the values rather than sorting them."
      },
      {
        "input": "10000\n-10000",
        "expected": "Enter first number: Enter second number: After swap: -10000 10000\n",
        "transcript": "Enter first number: 10000\nEnter second number: -10000\nAfter swap: -10000 10000",
        "label": "Range limits",
        "tip": "Both input values must survive the swap exactly."
      }
    ]
  },
  {
    "id": "csit122-roster",
    "title": "Find the top student",
    "module": "Structs & arrays",
    "difficulty": "Medium",
    "question": "Read a roster of students, each with a name and score, and store the records in an array of struct Student. Find the highest score and display that student's name and score. If several students share the highest score, choose the one entered first.",
    "inputNotes": "Read a count from 1 to 10. Each following line has a one-word name of at most 20 letters and an integer score from 0 to 100.",
    "outputNotes": "Print “Enter student count: ” before reading the count, and “Enter name and score: ” before each record. Then print “Top student: NAME (SCORE)” followed by a newline.",
    "required": "for",
    "skill": "An array of struct Student and a for loop",
    "structName": "Student",
    "hints": [
      "A struct keeps a name and score together at one array index.",
      "Track the index of the best student, rather than only the score.",
      "To preserve the earliest tie, replace the best only on a strictly higher score."
    ],
    "explanation": "Store each record at students[i]. Keep an index for the best record so you can print both fields. A strict greater-than comparison preserves the earlier student when scores tie.",
    "code": "#include <stdio.h>\n\nstruct Student {\n    char name[21];\n    int score;\n};\n\nint main(void) {\n    struct Student students[10];\n    int n;\n    printf(\"Enter student count: \");\n    scanf(\"%d\", &n);\n    int best = 0;\n\n    for (int i = 0; i < n; i++) {\n        printf(\"Enter name and score: \");\n        scanf(\"%20s %d\", students[i].name, &students[i].score);\n        if (students[i].score > students[best].score) {\n            best = i;\n        }\n    }\n\n    printf(\"Top student: %s (%d)\\n\", students[best].name, students[best].score);\n    return 0;\n}",
    "cases": [
      {
        "input": "3\nAna 90\nBen 97\nCai 93",
        "expected": "Enter student count: Enter name and score: Enter name and score: Enter name and score: Top student: Ben (97)\n",
        "transcript": "Enter student count: 3\nEnter name and score: Ana 90\nEnter name and score: Ben 97\nEnter name and score: Cai 93\nTop student: Ben (97)",
        "label": "Middle record wins",
        "tip": "Keep the name paired with the score at the same index."
      },
      {
        "input": "1\nAna 0",
        "expected": "Enter student count: Enter name and score: Top student: Ana (0)\n",
        "transcript": "Enter student count: 1\nEnter name and score: Ana 0\nTop student: Ana (0)",
        "label": "Single record",
        "tip": "The first record starts as best; there is no second record."
      },
      {
        "input": "3\nAna 90\nBen 90\nCai 80",
        "expected": "Enter student count: Enter name and score: Enter name and score: Enter name and score: Top student: Ana (90)\n",
        "transcript": "Enter student count: 3\nEnter name and score: Ana 90\nEnter name and score: Ben 90\nEnter name and score: Cai 80\nTop student: Ana (90)",
        "label": "Earliest tie",
        "tip": "Do not update the best on an equal score."
      },
      {
        "input": "3\nAna 10\nBen 50\nCai 100",
        "expected": "Enter student count: Enter name and score: Enter name and score: Enter name and score: Top student: Cai (100)\n",
        "transcript": "Enter student count: 3\nEnter name and score: Ana 10\nEnter name and score: Ben 50\nEnter name and score: Cai 100\nTop student: Cai (100)",
        "label": "Last record wins",
        "tip": "Check that the loop reads the last record."
      },
      {
        "input": "2\nAna 0\nBen 0",
        "expected": "Enter student count: Enter name and score: Enter name and score: Top student: Ana (0)\n",
        "transcript": "Enter student count: 2\nEnter name and score: Ana 0\nEnter name and score: Ben 0\nTop student: Ana (0)",
        "label": "All scores zero",
        "tip": "A score of zero is valid, even when every score is zero."
      },
      {
        "input": "4\nAna 12\nBen 33\nCai 100\nDan 100",
        "expected": "Enter student count: Enter name and score: Enter name and score: Enter name and score: Enter name and score: Top student: Cai (100)\n",
        "transcript": "Enter student count: 4\nEnter name and score: Ana 12\nEnter name and score: Ben 33\nEnter name and score: Cai 100\nEnter name and score: Dan 100\nTop student: Cai (100)",
        "label": "Later tie",
        "tip": "Keep the first 100, even when another 100 appears later."
      }
    ]
  }
];


function studyTechniqueCheck(files, item) {
  const loop = item.required ? includesRequiredConstruct(files, item.required) : undefined;
  if (item.track !== '122') return loop;
  if (loop === false) return false;
  const source = Object.entries(files).filter(([name]) => /\.[ch]$/.test(name))
    .map(([, text]) => text.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'/g, ' ')).join('\n');
  if (item.helper) {
    const references = [...source.matchAll(new RegExp('\\b' + item.helper + '\\s*\\(([^()]*)\\)\\s*([^\\s]?)', 'g'))];
    const definition = references.find(([, , after]) => after === '{');
    if (!definition || !references.some(([, args, after]) =>
      after !== '{' && !/\b(?:int|char|void)\b/.test(args))) return false;
    if (item.pointerHelper) {
      const params = definition[1].split(',');
      if (params.length !== 2 || !params.every(param => /\bint\s*\*\s*\w+/.test(param))) return false;
    }
  }
  if (item.structName && !new RegExp('\\bstruct\\s+' + item.structName + '\\s+\\w+\\s*\\[').test(source)) return false;
  return true;
}

