const patternTasks = {
  "left": "Read N and use nested loops to draw a left-aligned triangle of stars. Its first row contains one star, and each row adds one until the last contains N.",
  "leftDown": "Read N. Using nested loops, draw a left-aligned triangle that starts with N stars and shrinks by one star each row.",
  "right": "Read N and draw a right-aligned triangle using nested loops. Each row adds one star, and the rightmost stars must line up.",
  "rightDown": "Read N. Draw a right-aligned inverted triangle using nested loops: start with N stars and remove one on each row, keeping the right edge aligned.",
  "pyramid": "Read N and use nested loops to draw a centered pyramid with N rows, beginning with a single star and widening by two stars per row.",
  "pyramidDown": "Read N and use nested loops to draw an upside-down centered pyramid: start with 2N − 1 stars and narrow by two on each following row.",
  "diamond": "Read a total row count N. Draw a centered filled diamond with nested loops, growing from one star to the widest middle row and shrinking to one star. Reject invalid row counts as specified below.",
  "hourglass": "Read N, the height of the upper half including the middle. Use nested loops to draw a filled hourglass: narrow to one star, then widen back. There are 2N − 1 rows in total.",
  "hollowSquare": "Read N and use nested loops to draw an N by N square outline. Only the border positions contain stars; the inside is blank.",
  "hollowLeft": "Read N and draw a left-aligned triangle outline using nested loops. Print stars along both sides and fill the final row.",
  "hollowPyramid": "Read N and draw a centered pyramid outline using nested loops. Stars form the two sloping edges; fill the bottom row.",
  "hollowDiamond": "Read a total row count N and draw a hollow diamond using nested loops. The top and bottom are single stars; other rows contain only the two outline stars. Reject invalid row counts as specified below.",
  "numTriangle": "Read N and use nested loops to print a number triangle. Row R displays 1 through R, starting from 1 on every row.",
  "repeatRow": "Read N and use nested loops to print N rows. Each row R contains the number R repeated R times.",
  "numberSteps": "Read N and use nested loops to print descending numbers on each row. Row R begins at R and counts down to 1.",
  "numDown": "Read N and use nested loops to print a shrinking number triangle. The first row shows 1 through N; remove the final number on every following row.",
  "floyd": "Read N and use nested loops to print Floyd’s triangle: start at 1 and continue counting across rows without resetting the count. Row R contains exactly R numbers.",
  "numPyramid": "Read N and use nested loops to print a centered number pyramid. Each row grows from 1 to its row number, then counts down to 1.",
  "palNumber": "Read N and use nested loops to print number sequences that read the same in both directions. Center each row, increasing to its row number and decreasing back to 1.",
  "timesGrid": "Read N and use nested loops to print an N by N multiplication grid. Each cell is its row number multiplied by its column number; align the columns."
};
const modules = [
  {name:'Conditions',sub:'Make decisions with if / else',icon:'◇',items:[
    ex('Even or odd','Write a program that reads a whole number and tells whether it is even or odd. Zero is even, and negative numbers can also be even or odd.','12','12 is even',`#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf("Enter a number: ");\n    scanf("%d", &n);\n\n    if (n % 2 == 0)\n        printf("%d is even\\n", n);\n    else\n        printf("%d is odd\\n", n);\n\n    return 0;\n}`, 'The remainder operator gives 0 for an even integer when divided by 2. The if / else selects exactly one message.'),
    ex('Positive, negative, or zero','Write a program that reads one whole number and classifies it as positive, negative, or zero. Print exactly one result.','-4','-4 is negative',`#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf("Enter a number: ");\n    scanf("%d", &n);\n\n    if (n > 0)\n        printf("%d is positive\\n", n);\n    else if (n < 0)\n        printf("%d is negative\\n", n);\n    else\n        printf("The number is zero\\n");\n\n    return 0;\n}`, 'Test greater than and less than first. If neither is true, the value must be zero.'),
    ex('Largest of two numbers','Read two whole numbers. Determine which is greater, or report that they are equal when neither is greater.','8 13','13 is larger',`#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    printf("Enter two integers: ");\n    scanf("%d %d", &a, &b);\n\n    if (a > b)\n        printf("%d is larger\\n", a);\n    else if (b > a)\n        printf("%d is larger\\n", b);\n    else\n        printf("The numbers are equal\\n");\n\n    return 0;\n}`, 'Compare both directions. Equality is handled after both greater-than checks fail.'),
    ex('Largest of three numbers','Read three whole numbers and find the greatest value. Equal values are allowed; print the largest value only once.','4 19 7','Largest: 19',"#include <stdio.h>\n\nint main(void) {\n    int a, b, c, largest;\n    printf(\"Enter three integers: \");\n    scanf(\"%d %d %d\", &a, &b, &c);\n    largest = a;\n\n    if (b > largest)\n        largest = b;\n    if (c > largest)\n        largest = c;\n\n    printf(\"Largest: %d\\n\", largest);\n    return 0;\n}", 'Start by assuming the first value is largest. Each comparison replaces it when a larger value is found.'),
    ex('Grade remark','Read a student\'s whole-number percentage. Classify it using the grade boundaries below, and reject percentages outside 0–100.','86','Passed',`#include <stdio.h>\n\nint main(void) {\n    int grade;\n    printf("Enter the grade: ");\n    scanf("%d", &grade);\n\n    if (grade < 0 || grade > 100)\n        printf("Invalid grade\\n");\n    else if (grade >= 90)\n        printf("Excellent\\n");\n    else if (grade >= 75)\n        printf("Passed\\n");\n    else\n        printf("Failed\\n");\n\n    return 0;\n}`, 'Validate the range first. The remaining conditions are checked from the highest threshold downward.')
  ]},
  {name:'For Loops',sub:'Count through a known range',icon:'↗',items:[
    ex('Print 1 to N','Read a positive number N. Using a for loop, print every integer from 1 up to and including N, in order.','5','1 2 3 4 5',`#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf("Enter a number: ");\n    scanf("%d", &n);\n\n    for (int i = 1; i <= n; i++)\n        printf("%d%s", i, i == n ? "\\n" : " ");\n\n    return 0;\n}`, 'The loop starts at 1, continues while i is at most N, and adds 1 after each pass.'),
    ex('Print N down to 1','Read a positive number N. Use a for loop to count backward from N to 1.','5','5 4 3 2 1',`#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf("Enter a number: ");\n    scanf("%d", &n);\n\n    for (int i = n; i >= 1; i--)\n        printf("%d%s", i, i == 1 ? "\\n" : " ");\n\n    return 0;\n}`, 'Start the counter at N and decrement it. The final printed value is 1.'),
    ex('Sum from 1 to N','Read a positive number N and use a for loop to add every integer from 1 to N, including both endpoints. Display the total.','5','Sum: 15',`#include <stdio.h>\n\nint main(void) {\n    int n, sum = 0;\n    printf("Enter a number: ");\n    scanf("%d", &n);\n\n    for (int i = 1; i <= n; i++)\n        sum += i;\n\n    printf("Sum: %d\\n", sum);\n    return 0;\n}`, 'Initialize the accumulator to zero, then add each counter value exactly once.'),
    ex('Multiplication table','Read an integer N and use a for loop to print its multiplication facts for 1 through 10, one calculation per line.','7','7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70',`#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf("Enter the number for the table: ");\n    scanf("%d", &n);\n\n    for (int i = 1; i <= 10; i++)\n        printf("%d x %d = %d\\n", n, i, n * i);\n\n    return 0;\n}`, 'The counter takes each multiplier from 1 to 10. Each line prints the expression and its product.'),
    ex('Factorial','Read an integer N. Use a for loop to calculate N factorial (the product of the integers 1 through N). Treat 0! as 1 and reject a negative input.','5','5! = 120',`#include <stdio.h>\n\nint main(void) {\n    int n;\n    long long factorial = 1;\n    printf("Enter the number for factorial: ");\n    scanf("%d", &n);\n\n    if (n < 0) {\n        printf("Invalid input\\n");\n        return 0;\n    }\n\n    for (int i = 1; i <= n; i++)\n        factorial *= i;\n\n    printf("%d! = %lld\\n", n, factorial);\n    return 0;\n}`, 'A factorial multiplies all integers from 1 through N. Starting at 1 also gives the correct value 0! = 1.')
  ]},
  {name:'While Loops',sub:'Repeat while a condition is true',icon:'⟳',items:[
    ex('Count up to N','Read a positive integer N and use a while loop to count upward from 1 to N, including N.','4','1 2 3 4',`#include <stdio.h>\nint main(void) {\n    int n, i = 1;\n    printf("Enter a number: ");\n    scanf("%d", &n);\n    while (i <= n) {\n        printf("%d%s", i, i == n ? "\\n" : " ");\n        i++;\n    }\n    return 0;\n}`, 'The condition is checked before each iteration. Increment i so the loop eventually stops.'),
    ex('Count down to zero','Read a nonnegative integer N, then use a while loop to count backward to zero. Include both N and zero.','3','3 2 1 0',`#include <stdio.h>\nint main(void) {\n    int n;\n    printf("Enter a number: ");\n    scanf("%d", &n);\n    while (n >= 0) {\n        printf("%d%s", n, n == 0 ? "\\n" : " ");\n        n--;\n    }\n    return 0;\n}`, 'The loop includes zero because its condition is n >= 0.'),
    ex('Sum until zero','Use a while loop to ask for integers one at a time. Stop as soon as 0 is entered and display the sum of all preceding values, including negative ones.','3 5 2 0','Sum: 10',`#include <stdio.h>\nint main(void) {\n    int value, sum = 0;\n    printf("Enter a number (0 to stop): ");\n    scanf("%d", &value);\n    while (value != 0) {\n        sum += value;\n        printf("Enter a number (0 to stop): ");\n        scanf("%d", &value);\n    }\n    printf("Sum: %d\\n", sum);\n    return 0;\n}`, 'Read once before the loop, then read again at its end. The sentinel controls when input ends.'),
    ex('Count digits','Read a nonnegative integer and use a while loop to count its decimal digits. The value 0 contains one digit.','5072','Digits: 4',"#include <stdio.h>\nint main(void) {\n    int n, count = 0;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", &n);\n    if (n == 0)\n        count = 1;\n    while (n > 0) {\n        count++;\n        n /= 10;\n    }\n    printf(\"Digits: %d\\n\", count);\n    return 0;\n}", 'Integer division by 10 removes the last digit each pass. Zero is a special one-digit value.'),
    ex('Reverse a number','Read a nonnegative integer and use a while loop to reverse its digits. For example, 1200 becomes 21; do not preserve leading zeroes.','482','Reversed: 284',`#include <stdio.h>\nint main(void) {\n    int n, reversed = 0;\n    printf("Enter a number: ");\n    scanf("%d", &n);\n    while (n > 0) {\n        reversed = reversed * 10 + n % 10;\n        n /= 10;\n    }\n    printf("Reversed: %d\\n", reversed);\n    return 0;\n}`, 'Take the last digit with % 10 and append it to the reversed value by shifting that value left one decimal place.'),
    ex('Find the largest until -1','Keep asking for integers with a while loop until the user enters -1. Display the largest value seen before -1, even if all values are negative. If no value was entered, report that instead.','8 14 3 11 -1','Largest: 14',"#include <stdio.h>\nint main(void) {\n    int value, largest, found = 0;\n    while (1) {\n        printf(\"Enter a number (-1 to stop): \");\n        if (scanf(\"%d\", &value) != 1 || value == -1) {\n            break;\n        }\n\n        if (!found || value > largest)\n            largest = value;\n        found = 1;\n    }\n    if (found)\n        printf(\"Largest: %d\\n\", largest);\n    else\n        printf(\"No values entered\\n\");\n    return 0;\n}", 'The found flag allows any first value, including a negative one, to initialize largest.'),
    ex('Power of a number','Read an integer base and a whole-number exponent. Use a while loop to calculate the power by repeated multiplication, without pow(). An exponent of zero gives 1; reject a negative exponent.','3 4','Result: 81',"#include <stdio.h>\nint main(void) {\n    int base, exponent;\n    long long result = 1;\n    printf(\"Enter the base and exponent: \");\n    scanf(\"%d %d\", &base, &exponent);\n    if (exponent < 0) {\n        printf(\"Invalid exponent\\n\");\n        return 0;\n    }\n    while (exponent > 0) {\n        result *= base;\n        exponent--;\n    }\n    printf(\"Result: %lld\\n\", result);\n    return 0;\n}", 'Multiply by the base once for each exponent unit. With exponent zero the loop does not run, leaving 1.')
  ]},
  {name:'Do-While Loops',sub:'Run once, then validate',icon:'↻',items:[
    ex('Repeat menu until exit','Display a two-option menu at least once using a do-while loop. When the user selects 1, show it again; when they select 0, stop and print Goodbye.','1 1 0','Menu\n1. Continue\n0. Exit\nMenu\n1. Continue\n0. Exit\nMenu\n1. Continue\n0. Exit\nGoodbye',`#include <stdio.h>\nint main(void) {\n    int choice;\n    do {\n        printf("Menu\\n1. Continue\\n0. Exit\\n");\n        printf("Enter choice (1 to continue, 0 to exit): ");\n        scanf("%d", &choice);\n    } while (choice != 0);\n    printf("Goodbye\\n");\n    return 0;\n}`, 'A do-while loop displays the menu before checking whether the user chose to exit.'),
    ex('Validate a positive number','Ask for an integer at least once using a do-while loop. Reject zero and negative values by asking again; stop at the first number greater than zero and display that number.','-2 0 6','Accepted: 6',`#include <stdio.h>\nint main(void) {\n    int n;\n    do {\n        printf("Enter a positive number: ");\n        scanf("%d", &n);\n    } while (n <= 0);\n    printf("Accepted: %d\\n", n);\n    return 0;\n}`, 'The body executes at least once. The loop repeats while the value is not positive.'),
    ex('Validate a grade','Ask the user to enter a whole-number grade between 0 and 100, inclusive. Use a do-while loop. If the value is below 0 or above 100, ask again without printing a separate error message. Once a valid grade is entered, display it and stop.','120 85','Grade: 85',`#include <stdio.h>\nint main(void) {\n    int grade;\n    do {\n        printf("Enter a grade (0 to 100): ");\n        scanf("%d", &grade);\n    } while (grade < 0 || grade > 100);\n    printf("Grade: %d\\n", grade);\n    return 0;\n}`, 'The OR condition rejects values below 0 or above 100.'),
    ex('Guess the secret number','Use a do-while loop to repeatedly ask the user to guess the number 7. For an incorrect guess, print Try again; when the guess is 7, print Correct! and stop.','3 9 7','Try again\nTry again\nCorrect!',"#include <stdio.h>\nint main(void) {\n    int guess;\n    do {\n        printf(\"Enter your guess: \");\n        scanf(\"%d\", &guess);\n        if (guess != 7)\n            printf(\"Try again\\n\");\n    } while (guess != 7);\n    printf(\"Correct!\\n\");\n    return 0;\n}", 'Each guess is checked after reading. The loop ends only when guess equals 7.'),
    ex('Add values until zero','Use a do-while loop to read one integer at a time. Keep a running sum until the user enters 0; print the sum without counting that terminating zero.','4 6 -2 0','Sum: 8',`#include <stdio.h>\nint main(void) {\n    int value, sum = 0;\n    do {\n        printf("Enter a number (0 to stop): ");\n        scanf("%d", &value);\n        sum += value;\n    } while (value != 0);\n    printf("Sum: %d\\n", sum);\n    return 0;\n}`, 'The sentinel zero may be added safely. It does not change the sum.'),
    ex('Count positive inputs','Use a do-while loop to ask for integers until 0 is entered. Count only values greater than zero, not negative numbers or the terminating zero.','5 -2 8 0','Positive values: 2',"#include <stdio.h>\nint main(void) {\n    int value, count = 0;\n    do {\n        printf(\"Enter a number (0 to stop): \");\n        scanf(\"%d\", &value);\n        if (value > 0)\n            count++;\n    } while (value != 0);\n    printf(\"Positive values: %d\\n\", count);\n    return 0;\n}", 'Check each value before increasing the count. Zero ends input and is not positive.'),
    ex('Simple calculator menu','Write a calculator menu using a do-while loop. Choice 1 asks for two integers and displays their sum, then returns to the menu. Choice 0 exits.','1 8 3 0','Sum: 11\nGoodbye',`#include <stdio.h>\nint main(void) {\n    int choice;\n    do {\n        printf("Enter choice (1 to add, 0 to exit): ");\n        scanf("%d", &choice);\n        if (choice == 1) {\n            int a, b;\n            printf("Enter two integers: ");\n            scanf("%d %d", &a, &b);\n            printf("Sum: %d\\n", a + b);\n        }\n    } while (choice != 0);\n    printf("Goodbye\\n");\n    return 0;\n}`, 'The menu choice is read on every pass. Option 1 reads two operands; option 0 ends the loop.')
  ]},
  {name:'Number Problems',sub:'Explore factors and sequences',icon:'#',items:[
    ex('Prime number check','Read an integer N and determine whether it is prime: a prime has exactly two positive divisors, 1 and itself. Values less than 2 are not prime.','29','29 is prime',"#include <stdio.h>\nint main(void) {\n    int n, prime = 1;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", &n);\n    if (n < 2)\n        prime = 0;\n    for (int i = 2; i <= n / i && prime; i++)\n        if (n % i == 0)\n            prime = 0;\n    printf(\"%d is %sprime\\n\", n, prime ? \"\" : \"not \");\n    return 0;\n}", 'A composite number has a factor no greater than its square root. The n / i condition avoids multiplying i by itself.'),
    ex('Composite number check','Read an integer N and decide whether it is composite: a positive integer greater than 1 with a divisor other than 1 and itself. Numbers below 4 are not composite.','21','21 is composite',"#include <stdio.h>\nint main(void) {\n    int n, composite = 0;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", &n);\n    for (int i = 2; i <= n / i; i++)\n        if (n % i == 0) {\n            composite = 1;\n            break;\n        }\n    printf(\"%d is %scomposite\\n\", n, composite ? \"\" : \"not \");\n    return 0;\n}", 'A composite number has a divisor other than 1 and itself. Stop after finding the first divisor.'),
    ex('List factors','Read a positive integer N. Print every positive integer that divides N exactly, from smallest to largest, including 1 and N.','12','Factors: 1 2 3 4 6 12',`#include <stdio.h>\nint main(void) {\n    int n, first = 1;\n    printf("Enter a number: ");\n    scanf("%d", &n);\n    printf("Factors:");\n    for (int i = 1; i <= n; i++) {\n        if (n % i == 0) {\n            printf("%s%d", first ? " " : " ", i);\n            first = 0;\n        }\n    }\n    printf("\\n");\n    return 0;\n}`, 'A value is a factor when dividing n by it leaves remainder zero.'),
    ex('Greatest common divisor','Read two nonnegative integers. Find their greatest common divisor (the largest positive integer dividing both), using Euclid’s remainder method. If one is zero, return the other.','48 18','GCD: 6',`#include <stdio.h>\nint main(void) {\n    int a, b;\n    printf("Enter two integers: ");\n    scanf("%d %d", &a, &b);\n    while (b != 0) {\n        int remainder = a % b;\n        a = b;\n        b = remainder;\n    }\n    printf("GCD: %d\\n", a);\n    return 0;\n}`, 'Euclid’s algorithm repeatedly replaces the pair with (b, a remainder b). When b is zero, a is the GCD.'),
    ex('Fibonacci sequence','Read a positive integer N. Print the first N terms of the Fibonacci sequence, starting with 0, then 1; each later term is the sum of the previous two.','7','0 1 1 2 3 5 8',`#include <stdio.h>\nint main(void) {\n    int n;\n    long long a = 0, b = 1;\n    printf("Enter the number of terms: ");\n    scanf("%d", &n);\n    for (int i = 0; i < n; i++) {\n        printf("%lld%s", a, i + 1 == n ? "\\n" : " ");\n        long long next = a + b;\n        a = b;\n        b = next;\n    }\n    return 0;\n}`, 'Keep the current and next terms. Each pass prints the current term, then advances both values.'),
    ex('Perfect number','Read a positive integer N. Determine whether it is perfect: its positive divisors excluding N itself must add up to N. For example, 6 = 1 + 2 + 3.','28','28 is perfect',"#include <stdio.h>\nint main(void) {\n    int n, sum = 0;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", &n);\n    for (int i = 1; i <= n / 2; i++)\n        if (n % i == 0)\n            sum += i;\n    printf(\"%d is %sperfect\\n\", n, sum == n && n > 0 ? \"\" : \"not \");\n    return 0;\n}", 'Proper factors exclude the number itself, so no factor can be greater than n / 2.'),
    ex('Armstrong number (three digits)','Read a three-digit positive integer N. Determine whether adding the cube of each of its three digits gives back N. For example, 153 = 1³ + 5³ + 3³.','153','153 is an Armstrong number',"#include <stdio.h>\nint main(void) {\n    int n, original, sum = 0;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", &n);\n    original = n;\n    while (n > 0) {\n        int digit = n % 10;\n        sum += digit * digit * digit;\n        n /= 10;\n    }\n    printf(\"%d is %san Armstrong number\\n\", original, sum == original ? \"\" : \"not \");\n    return 0;\n}", 'Extract each digit, cube it, and add it to the total. Keep the original number for the final comparison.')
  ]},
  {name:'Digit Problems',sub:'Work with digits one by one',icon:'123',items:[
    ex('Sum of digits','Read a nonnegative integer and use a while loop to calculate the sum of its individual decimal digits. For 0, the sum is 0.','472','Digit sum: 13',"#include <stdio.h>\nint main(void) {\n    int n, sum = 0;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", &n);\n    while (n > 0) {\n        sum += n % 10;\n        n /= 10;\n    }\n    printf(\"Digit sum: %d\\n\", sum);\n    return 0;\n}", 'The remainder gives the last digit. Integer division removes it for the next pass.'),
    ex('Product of digits','Read a positive integer and use a while loop to multiply its individual digits. If any digit is zero, the product is zero.','234','Digit product: 24',"#include <stdio.h>\nint main(void) {\n    int n, product = 1;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", &n);\n    if (n == 0)\n        product = 0;\n    while (n > 0) {\n        product *= n % 10;\n        n /= 10;\n    }\n    printf(\"Digit product: %d\\n\", product);\n    return 0;\n}", 'Start the product at 1, the multiplication identity. Handle zero separately because the loop would otherwise skip it.'),
    ex('Palindrome number','Read a nonnegative integer and use a while loop to decide whether its decimal digits read identically from left to right and right to left.','1221','1221 is a palindrome',"#include <stdio.h>\nint main(void) {\n    int n, original, reversed = 0;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", &n);\n    original = n;\n    while (n > 0) {\n        reversed = reversed * 10 + n % 10;\n        n /= 10;\n    }\n    printf(\"%d is %sa palindrome\\n\", original, original == reversed ? \"\" : \"not \");\n    return 0;\n}", 'Build the reversed number and compare it with a saved copy of the original.'),
    ex('Count even digits','Read a nonnegative integer and use a while loop to count occurrences of the even digits 0, 2, 4, 6 and 8. Count zero itself as one even digit.','48271','Even digits: 3',"#include <stdio.h>\nint main(void) {\n    int n, count = 0;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", &n);\n    if (n == 0)\n        count = 1;\n    while (n > 0) {\n        if ((n % 10) % 2 == 0)\n            count++;\n        n /= 10;\n    }\n    printf(\"Even digits: %d\\n\", count);\n    return 0;\n}", 'Inspect the last digit with n % 10. A digit is even when its remainder after division by 2 is zero.'),
    ex('Find the largest digit','Read a nonnegative integer and use a while loop to determine which of its decimal digits has the greatest value. For 0, the largest digit is 0.','39052','Largest digit: 9',"#include <stdio.h>\nint main(void) {\n    int n, largest = 0;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", &n);\n    while (n > 0) {\n        int digit = n % 10;\n        if (digit > largest)\n            largest = digit;\n        n /= 10;\n    }\n    printf(\"Largest digit: %d\\n\", largest);\n    return 0;\n}", 'Compare every extracted digit with largest. Starting at zero works because decimal digits range from 0 to 9.')
  ]},
  {name:'Nested Loops & Patterns',sub:'Build shapes with rows and columns',icon:'✳',items:patterns()},
  {name:'Functions',sub:'Package reusable behavior',icon:'ƒ',items:[
    ex('Function to add','Read two integers in main. Write a separate function that accepts the two values and returns their sum. Call it from main and display the returned result.','8 5','Sum: 13',`#include <stdio.h>\n\nint add(int a, int b) {\n    return a + b;\n}\n\nint main(void) {\n    int x, y;\n    printf("Enter two integers: ");\n    scanf("%d %d", &x, &y);\n    printf("Sum: %d\\n", add(x, y));\n    return 0;\n}`, 'The function receives two parameters and returns their sum. main calls it and prints the returned value.'),
    ex('Function to find maximum','Read two integers in main. Write a separate function that returns the larger value, including when both are equal. Call the function and print its result.','11 7','Maximum: 11',"#include <stdio.h>\nint maximum(int a, int b) {\n    return a > b ? a : b;\n}\nint main(void) {\n    int a, b;\n    printf(\"Enter two integers: \");\n    scanf(\"%d %d\", &a, &b);\n    printf(\"Maximum: %d\\n\", maximum(a, b));\n    return 0;\n}", 'The conditional operator returns a when a is larger, otherwise b.'),
    ex('Function for factorial','Read an integer in main. Write and call a separate function to calculate its factorial (0! = 1). Reject negative input; display the returned factorial for valid input.','6','Factorial: 720',"#include <stdio.h>\nlong long factorial(int n) {\n    long long result = 1;\n    for (int i = 1; i <= n; i++)\n        result *= i;\n    return result;\n}\nint main(void) {\n    int n;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", &n);\n    if (n < 0) {\n        printf(\"Invalid input\\n\");\n        return 0;\n    }\n    printf(\"Factorial: %lld\\n\", factorial(n));\n    return 0;\n}", 'The helper owns the multiplication loop and returns its result. main validates the input before calling it.'),
    ex('Function to test prime','Read an integer in main. Write a separate prime-checking function returning 1 for prime and 0 otherwise. Call it and display yes or no as specified.','17','Prime: yes',"#include <stdio.h>\nint isPrime(int n) {\n    if (n < 2)\n        return 0;\n    for (int i = 2; i <= n / i; i++)\n        if (n % i == 0)\n            return 0;\n    return 1;\n}\nint main(void) {\n    int n;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", &n);\n    printf(\"Prime: %s\\n\", isPrime(n) ? \"yes\" : \"no\");\n    return 0;\n}", 'A function can return immediately when it finds a divisor; if none is found, the number is prime.'),
    ex('Function to convert Celsius','Read a Celsius temperature, allowing decimal values. Write a separate conversion function using Fahrenheit = Celsius × 9/5 + 32. Call it and display the result to one decimal place.','25','Fahrenheit: 77.0',`#include <stdio.h>\ndouble toFahrenheit(double celsius) {\n    return celsius * 9.0 / 5.0 + 32.0;\n}\nint main(void) {\n    double c;\n    printf("Enter the Celsius temperature: ");\n    scanf("%lf", &c);\n    printf("Fahrenheit: %.1f\\n", toFahrenheit(c));\n    return 0;\n}`, 'Use floating-point constants so the division retains its fractional part. The conversion is C × 9/5 + 32.')
  ]},
  {name:'Arrays',sub:'Store and process collections',icon:'[ ]',items:[
    ex('Read and print an array','Read exactly five integers into an array. After all five have been read, display the array in its original order.','4 8 2 9 1','4 8 2 9 1',"#include <stdio.h>\nint main(void) {\n    int values[5];\n    printf(\"Enter five integers: \");\n    for (int i = 0; i < 5; i++)\n        scanf(\"%d\", &values[i]);\n    for (int i = 0; i < 5; i++)\n        printf(\"%d%s\", values[i], i == 4 ? \"\\n\" : \" \");\n    return 0;\n}", 'Array indices start at zero. Five values therefore use indices 0 through 4.'),
    ex('Sum array values','Read exactly five integers into an array. Calculate their total and print the sum, including any negative values.','1 2 3 4 5','Sum: 15',`#include <stdio.h>\nint main(void) {\n    int values[5], sum = 0;\n    printf("Enter five integers: ");\n    for (int i = 0; i < 5; i++) {\n        scanf("%d", &values[i]);\n        sum += values[i];\n    }\n    printf("Sum: %d\\n", sum);\n    return 0;\n}`, 'Read each value and add it to the running total before moving to the next array position.'),
    ex('Find maximum in array','Read exactly five integers into an array. Find the largest actual value, including cases where all five numbers are negative.','-4 12 3 9 0','Maximum: 12',"#include <stdio.h>\nint main(void) {\n    int values[5];\n    printf(\"Enter five integers: \");\n    for (int i = 0; i < 5; i++)\n        scanf(\"%d\", &values[i]);\n    int largest = values[0];\n    for (int i = 1; i < 5; i++)\n        if (values[i] > largest)\n            largest = values[i];\n    printf(\"Maximum: %d\\n\", largest);\n    return 0;\n}", 'Initialize from the first actual element so all-negative arrays are handled correctly.'),
    ex('Count values above average','Read exactly five integers into an array. Find their arithmetic mean, then count the array values strictly greater than that mean. Values equal to the average do not count.','2 4 6 8 10','Above average: 2',"#include <stdio.h>\nint main(void) {\n    int a[5], sum = 0, count = 0;\n    printf(\"Enter five integers: \");\n    for (int i = 0; i < 5; i++) {\n        scanf(\"%d\", &a[i]);\n        sum += a[i];\n    }\n    double average = sum / 5.0;\n    for (int i = 0; i < 5; i++)\n        if (a[i] > average)\n            count++;\n    printf(\"Above average: %d\\n\", count);\n    return 0;\n}", 'Use 5.0 so average uses floating-point division. A second pass compares every element with it.'),
    ex('Reverse array order','Read exactly five integers into an array, then print the elements in reverse order: the fifth first, ending with the first.','1 2 3 4 5','5 4 3 2 1',"#include <stdio.h>\nint main(void) {\n    int a[5];\n    printf(\"Enter five integers: \");\n    for (int i = 0; i < 5; i++)\n        scanf(\"%d\", &a[i]);\n    for (int i = 4; i >= 0; i--)\n        printf(\"%d%s\", a[i], i == 0 ? \"\\n\" : \" \");\n    return 0;\n}", 'Start at the final valid index, 4, and decrement until index zero.')
  ]},
  {name:'Strings',sub:'Read and inspect text',icon:'Aa',items:[
    ex('Read and print a word','Read one word into a C string. Display the exact word that was entered, preserving its capitalization.','hello','Word: hello',`#include <stdio.h>\nint main(void) {\n    char word[100];\n    printf("Enter a word: ");\n    scanf("%99s", word);\n    printf("Word: %s\\n", word);\n    return 0;\n}`, 'A character array stores the word and its terminating null character. The width prevents writing beyond the array.'),
    ex('Find string length','Read one word into a C string. Count its characters without using strlen, and display the count. The null terminator is not a character in the word.','computer','Length: 8',"#include <stdio.h>\nint main(void) {\n    char word[100];\n    int length = 0;\n    printf(\"Enter a word: \");\n    scanf(\"%99s\", word);\n    while (word[length] != '\\0')\n        length++;\n    printf(\"Length: %d\\n\", length);\n    return 0;\n}", 'C strings end with the null character \\0. Count characters until that marker is reached.'),
    ex('Count vowels','Read one word and count all occurrences of the vowels A, E, I, O, U, regardless of uppercase or lowercase. Do not count other letters.','Education','Vowels: 5',"#include <stdio.h>\n#include <ctype.h>\nint main(void) {\n    char word[100];\n    int count = 0;\n    printf(\"Enter a word: \");\n    scanf(\"%99s\", word);\n    for (int i = 0; word[i] != '\\0'; i++) {\n        char ch = (char)tolower((unsigned char)word[i]);\n        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u')\n            count++;\n    }\n    printf(\"Vowels: %d\\n\", count);\n    return 0;\n}", 'Convert each character to lowercase before comparing it with the five vowels.'),
    ex('Compare two words','Read two words. Decide whether they match character for character, including capitalization. For example, cat and Cat are different.','cat cat','The words are equal',"#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char first[100], second[100];\n    printf(\"Enter two words: \");\n    scanf(\"%99s %99s\", first, second);\n    if (strcmp(first, second) == 0)\n        printf(\"The words are equal\\n\");\n    else\n        printf(\"The words are different\\n\");\n    return 0;\n}", 'strcmp returns zero when both strings contain the same sequence of characters.'),
    ex('Reverse a word','Read one word into a C string and print its characters backward, preserving case and without adding spaces.','Cprogram','margorpC',"#include <stdio.h>\nint main(void) {\n    char word[100];\n    int length = 0;\n    printf(\"Enter a word: \");\n    scanf(\"%99s\", word);\n    while (word[length] != '\\0')\n        length++;\n    for (int i = length - 1; i >= 0; i--)\n        printf(\"%c\", word[i]);\n    printf(\"\\n\");\n    return 0;\n}", 'Find the null terminator, then print from the last character back to index zero.')
  ]},
  {name:'Mixed Exam Challenges',sub:'Combine multiple concepts',icon:'★',items:[
    ex('Menu-driven number toolkit','Create a repeated menu for two number operations. Choice 1 reads an integer and reports even or odd; choice 2 reads a nonnegative integer and calculates its factorial. Choice 0 ends the program.','1 9 2 5 0','Odd\nFactorial: 120\nGoodbye',"#include <stdio.h>\nint main(void) {\n    int choice;\n    do {\n        printf(\"Enter choice (1 for even/odd, 2 for factorial, 0 to exit): \");\n        scanf(\"%d\", &choice);\n        if (choice == 1) {\n            int n;\n            printf(\"Enter a number: \");\n            scanf(\"%d\", &n);\n            puts(n % 2 == 0 ? \"Even\" : \"Odd\");\n        } else if (choice == 2) {\n            int n;\n            long long f = 1;\n            printf(\"Enter the number for factorial: \");\n            scanf(\"%d\", &n);\n            for (int i = 1; i <= n; i++)\n                f *= i;\n            printf(\"Factorial: %lld\\n\", f);\n        }\n    } while (choice != 0);\n    puts(\"Goodbye\");\n    return 0;\n}", 'The menu combines do-while repetition, conditions, and a for loop. Enter the required data after each operation choice.'),
    ex('Prime numbers in a range','Read a lower limit L and upper limit H. Print every prime number between them, including either endpoint if it is prime. If there are no primes, print an empty result line.','10 20','11 13 17 19',"#include <stdio.h>\nint main(void) {\n    int low, high, first = 1;\n    printf(\"Enter the lower and upper limits: \");\n    scanf(\"%d %d\", &low, &high);\n    for (int n = low; n <= high; n++) {\n        int prime = n >= 2;\n        for (int d = 2; d <= n / d && prime; d++)\n            if (n % d == 0)\n                prime = 0;\n        if (prime) {\n            printf(\"%s%d\", first ? \"\" : \" \", n);\n            first = 0;\n        }\n    }\n    printf(\"\\n\");\n    return 0;\n}", 'The outer loop selects each candidate. The inner loop checks whether that candidate has a divisor.'),
    ex('Statistics for five scores','Read exactly five integer scores. Compute their arithmetic mean (without dropping its fractional part) and find the largest score. Display both results.','70 85 90 75 80','Average: 80.0\nHighest: 90',"#include <stdio.h>\nint main(void) {\n    int scores[5], sum = 0;\n    printf(\"Enter five scores: \");\n    for (int i = 0; i < 5; i++) {\n        scanf(\"%d\", &scores[i]);\n        sum += scores[i];\n    }\n    int high = scores[0];\n    for (int i = 1; i < 5; i++)\n        if (scores[i] > high)\n            high = scores[i];\n    printf(\"Average: %.1f\\nHighest: %d\\n\", sum / 5.0, high);\n    return 0;\n}", 'The array stores values for later processing. One pass calculates the sum; another finds the maximum.'),
    ex('Number palindrome and digit sum','Read a nonnegative integer. Decide whether its digits form a palindrome and also calculate the sum of its digits. Print two separate result lines.','1221','Palindrome: yes\nDigit sum: 6',"#include <stdio.h>\nint main(void) {\n    int n, original, reversed = 0, sum = 0;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", &n);\n    original = n;\n    while (n > 0) {\n        int digit = n % 10;\n        reversed = reversed * 10 + digit;\n        sum += digit;\n        n /= 10;\n    }\n    printf(\"Palindrome: %s\\n\", original == reversed ? \"yes\" : \"no\");\n    printf(\"Digit sum: %d\\n\", sum);\n    return 0;\n}", 'Each loop pass extracts a digit and uses it for two tasks: extending the reverse and adding to the digit sum.'),
    ex('Pattern and total','Read a positive row count N. Draw a left-aligned triangle where row R contains R consecutive asterisks with no spaces; after drawing it, display the total number of stars.','4','*\n**\n***\n****\nTotal stars: 10',"#include <stdio.h>\nint main(void) {\n    int rows, total = 0;\n    printf(\"Enter the number of rows: \");\n    scanf(\"%d\", &rows);\n    for (int row = 1; row <= rows; row++) {\n        for (int col = 1; col <= row; col++) {\n            printf(\"*\");\n            total++;\n        }\n        printf(\"\\n\");\n    }\n    printf(\"Total stars: %d\\n\", total);\n    return 0;\n}", 'The inner loop prints row stars. Increase total for every star; the result is 1 + 2 + ... + rows.')
  ]}
];

function ex(title,question,input,output,code,explanation){return {title,question,input,output,code,explanation,tags:[]}}
function patterns(){
  const specs=[
    ['Left triangle','left'],['Inverted left triangle','leftDown'],['Right triangle','right'],['Inverted right triangle','rightDown'],['Centered pyramid','pyramid'],['Inverted pyramid','pyramidDown'],['Diamond','diamond'],['Hourglass','hourglass'],['Hollow square','hollowSquare'],['Hollow left triangle','hollowLeft'],['Hollow pyramid','hollowPyramid'],['Hollow diamond','hollowDiamond'],['Increasing number triangle','numTriangle'],['Repeated row numbers','repeatRow'],['Number staircase','numberSteps'],['Inverted number triangle','numDown'],['Floyd’s triangle','floyd'],['Centered number pyramid','numPyramid'],['Palindromic number pyramid','palNumber'],['Multiplication grid','timesGrid']
  ];
  return specs.map(([title,shape])=>patternEx(title,shape));
}
function patternEx(title,shape){
  const input='5';
  const output='Enter the number of rows: '+renderPattern(shape,5);
  const code=patternCode(shape);
  const explanations={
    left:'The outer loop makes rows 1 through N. The inner loop prints that row number of stars. With N = 3, the rows contain 1, then 2, then 3 stars.',
    leftDown:'The outer loop counts from N down to 1. The inner loop prints one star for each remaining count. With N = 3, the rows contain 3, then 2, then 1 star.',
    right:'The outer loop chooses row i. The first inner loop prints N − i pairs of spaces; the second prints i stars. With N = 3, the rows are indented 4, 2, then 0 spaces.',
    rightDown:'The outer loop counts i from N down to 1. It prints N − i pairs of spaces, then i stars. With N = 3, the rows have 3, 2, then 1 star, shifting right each time.',
    pyramid:'The outer loop chooses row i. One inner loop prints N − i pairs of spaces, and the next prints 2i − 1 stars. With N = 3, the star counts are 1, 3, 5.',
    pyramidDown:'The outer loop counts down from N. Each row prints the spaces needed to center it, then 2i − 1 stars. With N = 3, the star counts are 5, 3, 1.',
    diamond:'The first outer loop grows from the top point to the center; the second shrinks back to the bottom point. Each row adds or removes two stars, while the space loop keeps the shape centered. With N = 5, star counts are 1, 3, 5, 3, 1.',
    hourglass:'The first outer loop shrinks from N levels to one; the second grows back without repeating the narrow point. Each level prints 2i − 1 stars and adds spaces as it narrows. With N = 3, star counts are 5, 3, 1, 3, 5.',
    hollowSquare:'The outer loop selects each of N rows. The inner loop visits N columns and prints a star on the first or last row or column; other positions are spaces. With N = 3, the middle row is *   *.',
    hollowLeft:'The outer loop chooses row i and the inner loop visits columns 1 through i. It prints stars at the two edges, and fills the final row. With N = 3, the rows are *, * *, then * * *.',
    hollowPyramid:'The outer loop chooses row i; a space loop centers it, and a column loop prints stars only at the edges (or everywhere on the base). With N = 3, the top has one star, the middle has two edge stars, and the base is full.',
    hollowDiamond:'The first outer loop draws the top half through its center; the second draws the bottom half. Each row prints only its two edge stars, with spaces between them. With N = 5, widths grow 1, 3, 5, then shrink 3, 1.',
    numTriangle:'The outer loop chooses row i. The inner loop prints values 1 through i. With N = 3, the rows are 1; 1 2; 1 2 3.',
    repeatRow:'The outer loop chooses row i, and the inner loop prints i exactly i times. With N = 3, the rows are 1; 2 2; 3 3 3.',
    numberSteps:'The outer loop chooses row i. The inner loop prints i, then decreases the value each column. With N = 3, the rows are 1; 2 1; 3 2 1.',
    numDown:'The outer loop counts rows from N down to 1. The inner loop prints 1 through the current row number. With N = 3, the rows are 1 2 3; 1 2; 1.',
    floyd:'The outer loop chooses the row length; the inner loop prints and increments one shared number. With N = 3, the rows are 1; 2 3; 4 5 6.',
    numPyramid:'The outer loop chooses row i. The first inner loop adds left padding; the next two print 1 through i and back down to 1. With N = 3, the rows are 1; 1 2 1; 1 2 3 2 1.',
    palNumber:'The outer loop chooses row i. After padding, two inner loops count up to i and back down to 1, making each row a palindrome. With N = 3, the middle row is 1 2 3 2 1.',
    timesGrid:'The outer loop chooses row i; the inner loop multiplies i by each column number from 1 to N. With N = 3, row 2 prints 2, 4, 6.'
  };
  return {...ex(title,patternTasks[shape],input,output,code,explanations[shape]),pattern:shape};
}
function patternCode(s){
const head=String.raw`#include <stdio.h>

int main(void) {
    int rows;

    printf("Enter the number of rows: ");
    scanf("%d", &rows);

`;
const tail=String.raw`    return 0;
}`;
  const rowCheck = s === 'diamond' || s === 'hollowDiamond'
    ? String.raw`    if (rows < 3 || rows > 11 || rows % 2 == 0) {
        printf("Enter an odd number of rows from 3 to 11.\\n");
        return 0;
    }

`
    : '';
const cases={
left:String.raw`    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= i; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("*");
        }
        printf("\\n");
    }`,
leftDown:String.raw`    for (int i = rows; i >= 1; i--) {
        for (int j = 1; j <= i; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("*");
        }
        printf("\\n");
    }`,
right:String.raw`    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= rows - i; j++) {
            printf("  ");
        }
        for (int j = 1; j <= i; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("*");
        }
        printf("\\n");
    }`,
rightDown:String.raw`    for (int i = rows; i >= 1; i--) {
        for (int j = 1; j <= rows - i; j++) {
            printf("  ");
        }
        for (int j = 1; j <= i; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("*");
        }
        printf("\\n");
    }`,
pyramid:String.raw`    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= rows - i; j++) {
            printf("  ");
        }
        for (int j = 1; j <= 2 * i - 1; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("*");
        }
        printf("\\n");
    }`,
pyramidDown:String.raw`    for (int i = rows; i >= 1; i--) {
        for (int j = 1; j <= rows - i; j++) {
            printf("  ");
        }
        for (int j = 1; j <= 2 * i - 1; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("*");
        }
        printf("\\n");
    }`,
diamond:String.raw`    for (int i = 1; i <= rows; i++) {
        int level;

        if (i <= (rows + 1) / 2) {
            level = i;
        } else {
            level = rows - i + 1;
        }

        for (int j = 1; j <= (rows + 1) / 2 - level; j++) {
            printf("  ");
        }
        for (int j = 1; j <= 2 * level - 1; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("*");
        }
        printf("\\n");
    }`,
hourglass:String.raw`    for (int i = rows; i >= 1; i--) {
        for (int j = 1; j <= rows - i; j++) {
            printf("  ");
        }
        for (int j = 1; j <= 2 * i - 1; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("*");
        }
        printf("\\n");
    }
    for (int i = 2; i <= rows; i++) {
        for (int j = 1; j <= rows - i; j++) {
            printf("  ");
        }
        for (int j = 1; j <= 2 * i - 1; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("*");
        }
        printf("\\n");
    }`,
hollowSquare:String.raw`    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= rows; j++) {
            if (j > 1) {
                printf(" ");
            }
            if (i == 1 || i == rows || j == 1 || j == rows) {
                printf("*");
            } else {
                printf(" ");
            }
        }
        printf("\\n");
    }`,
hollowLeft:String.raw`    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= i; j++) {
            if (j > 1) {
                printf(" ");
            }
            if (j == 1 || j == i || i == rows) {
                printf("*");
            } else {
                printf(" ");
            }
        }
        printf("\\n");
    }`,
hollowPyramid:String.raw`    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= rows - i; j++) {
            printf("  ");
        }
        for (int j = 1; j <= 2 * i - 1; j++) {
            if (j > 1) {
                printf(" ");
            }
            if (i == rows || j == 1 || j == 2 * i - 1) {
                printf("*");
            } else {
                printf(" ");
            }
        }
        printf("\\n");
    }`,
hollowDiamond:String.raw`    for (int i = 1; i <= rows; i++) {
        int level;

        if (i <= (rows + 1) / 2) {
            level = i;
        } else {
            level = rows - i + 1;
        }

        for (int j = 1; j <= (rows + 1) / 2 - level; j++) {
            printf("  ");
        }
        for (int j = 1; j <= 2 * level - 1; j++) {
            if (j > 1) {
                printf(" ");
            }
            if (j == 1 || j == 2 * level - 1) {
                printf("*");
            } else {
                printf(" ");
            }
        }
        printf("\\n");
    }`,
numTriangle:String.raw`    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= i; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("%d", j);
        }
        printf("\\n");
    }`,
repeatRow:String.raw`    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= i; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("%d", i);
        }
        printf("\\n");
    }`,
numberSteps:String.raw`    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= i; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("%d", i - j + 1);
        }
        printf("\\n");
    }`,
numDown:String.raw`    for (int i = rows; i >= 1; i--) {
        for (int j = 1; j <= i; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("%d", j);
        }
        printf("\\n");
    }`,
floyd:String.raw`    int number = 1;

    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= i; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("%d", number);
            number++;
        }
        printf("\\n");
    }`,
numPyramid:String.raw`    int width = rows >= 10 ? 2 : 1;

    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= rows - i; j++) {
            printf("%*s", width + 1, "");
        }
        for (int j = 1; j <= i; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("%*d", width, j);
        }
        for (int j = i - 1; j >= 1; j--) {
            printf(" ");
            printf("%*d", width, j);
        }
        printf("\\n");
    }`,
palNumber:String.raw`    int width = rows >= 10 ? 2 : 1;

    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= rows - i; j++) {
            printf("%*s", width + 1, "");
        }
        for (int j = 1; j <= i; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("%*d", width, j);
        }
        for (int j = i - 1; j >= 1; j--) {
            printf(" ");
            printf("%*d", width, j);
        }
        printf("\\n");
    }`,
timesGrid:String.raw`    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= rows; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("%3d", i * j);
        }
        printf("\\n");
    }`
};
const normalize = source => source.replaceAll('\\\\n', '\\n');
return normalize(head)+normalize(rowCheck)+normalize(cases[s]||cases.left)+'\n'+tail;
}
function renderPattern(s,n){
  if ((s==='diamond'||s==='hollowDiamond') && (n<3||n>11||n%2===0)) return 'Enter an odd number of rows from 3 to 11.';
  const out=[];
  const line=value=>out.push(value);
  const stars=count=>'* '.repeat(count).trimEnd();
  const blanks=count=>'  '.repeat(count);
  if(s==='left'||s==='leftDown'){
    const rows=s==='left'?Array.from({length:n},(_,i)=>i+1):Array.from({length:n},(_,i)=>n-i);
    rows.forEach(row=>line(stars(row)));
  } else if(s==='right'||s==='rightDown'){
    const rows=s==='right'?Array.from({length:n},(_,i)=>i+1):Array.from({length:n},(_,i)=>n-i);
    rows.forEach(row=>line(blanks(n-row)+stars(row)));
  } else if(s==='pyramid'||s==='pyramidDown'){
    const rows=s==='pyramid'?Array.from({length:n},(_,i)=>i+1):Array.from({length:n},(_,i)=>n-i);
    rows.forEach(row=>line(blanks(n-row)+stars(2*row-1)));
  } else if(s==='diamond'||s==='hollowDiamond'){
    for(let row=1;row<=n;row++){
      const level=row<=Math.ceil(n/2)?row:n-row+1;
      const width=2*level-1;
      const body=s==='diamond'?stars(width):width===1?'*':'* '+'  '.repeat(width-2)+'*';
      line(blanks(Math.ceil(n/2)-level)+body);
    }
  } else if(s==='hourglass'){
    for(let row=n;row>=1;row--) line(blanks(n-row)+stars(2*row-1));
    for(let row=2;row<=n;row++) line(blanks(n-row)+stars(2*row-1));
  } else if(s==='hollowSquare'){
    for(let row=1;row<=n;row++) line(Array.from({length:n},(_,col)=>row===1||row===n||col===0||col===n-1?'* ':'  ').join('').trimEnd());
  } else if(s==='hollowLeft'){
    for(let row=1;row<=n;row++) line(Array.from({length:row},(_,col)=>col===0||col===row-1||row===n?'* ':'  ').join('').trimEnd());
  } else if(s==='hollowPyramid'){
    for(let row=1;row<=n;row++){
      const width=2*row-1;
      const body=Array.from({length:width},(_,col)=>row===n||col===0||col===width-1?'* ':'  ').join('').trimEnd();
      line(blanks(n-row)+body);
    }
  } else if(s==='numTriangle'||s==='repeatRow'||s==='numberSteps'||s==='numDown'||s==='floyd'){
    let value=1;
    const rows=s==='numDown'?Array.from({length:n},(_,i)=>n-i):Array.from({length:n},(_,i)=>i+1);
    rows.forEach((row,index)=>{
      const values=Array.from({length:row},(_,col)=>s==='numTriangle'||s==='numDown'?col+1:s==='repeatRow'?index+1:s==='numberSteps'?row-col:value++);
      line(values.join(' '));
    });
  } else if(s==='numPyramid'||s==='palNumber'){
    for(let row=1;row<=n;row++){
      const values=[...Array.from({length:row},(_,i)=>i+1),...Array.from({length:row-1},(_,i)=>row-i-1)];
      const width=n>=10?2:1;
      line(' '.repeat((width+1)*(n-row))+values.map(value=>String(value).padStart(width,' ')).join(' '));
    }
  } else if(s==='timesGrid'){
    for(let row=1;row<=n;row++) line(Array.from({length:n},(_,col)=>String(row*(col+1)).padStart(3,' ')).join(' '));
  }
  return out.join('\n');
}

const questionFormats = {
  '1-1': ['One integer N.', ['If N is even, print `N is even`.', 'If N is odd, print `N is odd`.']],
  '1-2': ['One integer N.', ['If N is greater than zero, print `N is positive`.', 'If N is less than zero, print `N is negative`.', 'If N equals zero, print `The number is zero`.']],
  '1-3': ['Two integers A and B, separated by whitespace.', ['If A and B differ, print `N is larger`, where N is the larger number.', 'If A and B are equal, print `The numbers are equal`.']],
  '1-4': ['Three integers A, B, and C, separated by whitespace.', ['Print `Largest: N`, replacing N with the largest of the three.']],
  '1-5': ['One integer percentage.', ['Print `Excellent` for 90–100, `Passed` for 75–89, or `Failed` for 0–74.', 'For a value outside 0–100, print `Invalid grade`.']],
  '2-1': ['One positive integer N.', ['Print 1 through N in ascending order on one line, with one space between numbers.']],
  '2-2': ['One positive integer N.', ['Print N down through 1 on one line, with one space between numbers.']],
  '2-3': ['One positive integer N.', ['Print `Sum: S`, where S is the sum of the integers from 1 through N.']],
  '2-4': ['One integer N.', ['Print ten lines. For each I from 1 to 10, print `N x I = P`, where P is N multiplied by I.', 'Use lowercase x and a single space on each side of x and =.']],
  '2-5': ['One integer N. Valid factorial inputs are 0–20; a negative input is invalid.', ['Print `N! = F`, where F is N factorial.', 'If N is negative, print `Invalid input`.']],
  '3-1': ['One positive integer N.', ['Print 1 up through N on one line, separated by single spaces.']],
  '3-2': ['One nonnegative integer N.', ['Print N, N − 1, and so on through 0 on one line, separated by single spaces.']],
  '3-3': ['A sequence of integers ending with 0.', ['Print `Sum: S`, where S is the sum of the values before the terminating 0.']],
  '3-4': ['One nonnegative integer N.', ['Print `Digits: D`, where D is the number of decimal digits. The number 0 has one digit.']],
  '3-5': ['One nonnegative integer N whose reversed value fits in an int.', ['Print `Reversed: R`, where R is the reversed integer. Any leading zeros in the reversed result are dropped.']],
  '3-6': ['Zero or more integers followed by the sentinel −1.', ['Print `Largest: N`, where N is the largest value before −1.', 'If −1 is entered first, print `No values entered`.']],
  '3-7': ['Two integers: first the base, then the exponent. Use values whose result fits in a long long; a negative exponent is invalid.', ['Print `Result: R`, where R is the base raised to the exponent.', 'If the exponent is negative, print `Invalid exponent`.']],
  '4-1': ['A sequence of menu choices. Use 1 to continue and 0 to exit.', ['Before printing each choice prompt, print three separate lines: `Menu`, `1. Continue`, and `0. Exit`.', 'If the user enters 1, show the same menu again. If the user enters 0, print `Goodbye` and stop.']],
  '4-2': ['One integer per prompt, ending with the first positive value (greater than 0).', ['Print `Accepted: N`, where N is the first positive value. Values less than or equal to zero repeat the prompt.']],
  '4-3': ['One integer per prompt. More than one invalid grade may be entered. The input ends with a valid grade (0–100 inclusive).', ['For any grade less than 0 or greater than 100, print the same prompt again. Do not print an error or acceptance message.', 'When a grade is valid, print `Grade: G`, replacing G with that grade, and end the program.']],
  '4-4': ['A sequence of integer guesses ending in 7.', ['For each guess other than 7, print `Try again` on its own line.', 'When the guess is 7, print `Correct!` and stop.']],
  '4-5': ['A sequence of integers ending with 0.', ['Print `Sum: S`, where S is the total of all values before 0.']],
  '4-6': ['A sequence of integers ending with 0.', ['Print `Positive values: C`, where C is the number of values greater than zero before the terminating 0.']],
  '4-7': ['A series of choices ending in 0. Each choice of 1 is immediately followed by two integers.', ['For each choice of 1, print `Sum: S`, where S is the sum of the two following values.', 'For choice 0, print `Goodbye` and stop.']],
  '5-1': ['One integer N.', ['If N is prime, print `N is prime`. Otherwise, print `N is not prime`. Integers below 2 are not prime.']],
  '5-2': ['One integer N.', ['If N is composite, print `N is composite`. Otherwise, print `N is not composite`. Integers below 4 are not composite.']],
  '5-3': ['One positive integer N.', ['Print `Factors:` followed by its positive factors in increasing order. Use one space after the colon and between factors.']],
  '5-4': ['Two nonnegative integers A and B.', ['Print `GCD: G`, where G is the greatest common divisor of A and B.']],
  '5-5': ['One positive integer N. Use N ≤ 91 to stay within the range of the solution’s integer type.', ['Print the first N Fibonacci numbers, starting with 0 and then 1, on one line separated by single spaces.']],
  '5-6': ['One positive integer N.', ['If N equals the sum of its positive divisors other than itself, print `N is perfect`. Otherwise, print `N is not perfect`.']],
  '5-7': ['One three-digit positive integer N.', ['If N equals the sum of the cubes of its digits, print `N is an Armstrong number`. Otherwise, print `N is not an Armstrong number`.']],
  '6-1': ['One nonnegative integer N.', ['Print `Digit sum: S`, where S is the sum of the decimal digits of N.']],
  '6-2': ['One positive integer N.', ['Print `Digit product: P`, where P is the product of all digits of N.']],
  '6-3': ['One nonnegative integer N whose reversed value fits in an int.', ['Print `N is a palindrome` if it reads the same in both directions. Otherwise, print `N is not a palindrome`.']],
  '6-4': ['One nonnegative integer N.', ['Print `Even digits: C`, where C counts occurrences of 0, 2, 4, 6, and 8. Treat 0 itself as one even digit.']],
  '6-5': ['One nonnegative integer N.', ['Print `Largest digit: D`, where D is the greatest decimal digit in N.']],
  '8-1': ['Two integers A and B.', ['Call the addition function and print `Sum: S`, where S is its return value.']],
  '8-2': ['Two integers A and B.', ['Call the maximum function and print `Maximum: N`, where N is its return value.']],
  '8-3': ['One integer N. Valid factorial inputs are 0–20; a negative input is invalid.', ['Call the factorial function and print `Factorial: F`, where F is N factorial.', 'If N is negative, print `Invalid input`.']],
  '8-4': ['One integer N.', ['Call your prime-checking function. Print `Prime: yes` if it returns 1 and `Prime: no` if it returns 0.']],
  '8-5': ['One Celsius temperature. It may contain a decimal point.', ['Print `Fahrenheit: F` with F rounded to exactly one digit after the decimal point.']],
  '9-1': ['Five integers separated by whitespace.', ['Print all five integers in the order entered, on one line separated by single spaces.']],
  '9-2': ['Five integers separated by whitespace.', ['Print `Sum: S`, where S is the sum of all five integers.']],
  '9-3': ['Five integers separated by whitespace. The values may be negative.', ['Print `Maximum: N`, where N is the largest value.']],
  '9-4': ['Five integers separated by whitespace.', ['Print `Above average: C`, where C counts values strictly greater than their arithmetic mean.']],
  '9-5': ['Five integers separated by whitespace.', ['Print the five integers from last to first on one line, separated by single spaces.']],
  '10-1': ['One word without spaces, at most 99 characters.', ['Print `Word: W`, replacing W with the exact word entered, including capitalization.']],
  '10-2': ['One word without spaces, at most 99 characters.', ['Print `Length: L`, where L is the number of characters in the word.']],
  '10-3': ['One word without spaces, at most 99 characters.', ['Print `Vowels: C`, where C counts A, E, I, O, and U in either case.']],
  '10-4': ['Two words separated by whitespace, each at most 99 characters.', ['Print `The words are equal` if the words match exactly, including case. Otherwise, print `The words are different`.']],
  '10-5': ['One word without spaces, at most 99 characters.', ['Print the word in reverse character order on one line, with no added spaces or label.']],
  '11-1': ['A sequence of choices ending in 0. Each 1 or 2 is followed by one integer. For factorial, use 0 through 20.', ['For choice 1, print `Even` or `Odd` for the next integer.', 'For choice 2, print `Factorial: F`, where F is the factorial of the next integer.', 'For choice 0, print `Goodbye` and stop. Print each result on its own line.']],
  '11-2': ['Two integers L and H with L ≤ H.', ['Print all primes from L through H in ascending order on one line, with one space between values.', 'If the range contains no primes, print a newline after the prompt.']],
  '11-3': ['Five integer scores separated by whitespace.', ['First print `Average: A`, with exactly one digit after the decimal point.', 'On the next line print `Highest: H`, where H is the largest score.']],
  '11-4': ['One nonnegative integer N whose reversed value fits in an int.', ['On the first line, print `Palindrome: yes` or `Palindrome: no`.', 'On the second line, print `Digit sum: S`, where S is the sum of the digits.']],
  '11-5': ['One positive integer N, the number of rows.', ['Print N rows. Row R has R consecutive asterisks, with no spaces.', 'After the last row, print `Total stars: T`, where T is the total number of asterisks printed.']]
};

const patternOutputRules = {
  left: 'Start with one asterisk and add one asterisk per row until the last row has N.',
  leftDown: 'Start with N asterisks and remove one per row until the last row has one.',
  right: 'Add one asterisk per row, starting at one. Indent each row by two spaces per missing asterisk to keep the right edge aligned.',
  rightDown: 'Remove one asterisk per row, starting at N. Indent each row by two spaces per missing asterisk to keep the right edge aligned.',
  pyramid: 'On row R, print two leading spaces for each remaining row, then 2 × R − 1 asterisks.',
  pyramidDown: 'Start with 2 × N − 1 asterisks. Remove two asterisks and add two leading spaces on each following row.',
  diamond: 'Use an odd N from 3 to 11. Grow from one asterisk by two per row to one widest row, then shrink symmetrically. Use two leading spaces per level below the widest row.',
  hourglass: 'Shrink from 2 × N − 1 asterisks to one, then grow back to full width. Print the narrowest row once. Indent by two spaces for every level below full width.',
  hollowSquare: 'Print N rows of N positions. Put asterisks on all four edges and leave each interior position blank.',
  hollowLeft: 'Row R has R positions. Print asterisks at its left and right edges, and fill every position of the last row.',
  hollowPyramid: 'Use the centered pyramid outline. Print the first and last asterisk on each row, fill the bottom row, and leave the interior blank.',
  hollowDiamond: 'Use an odd N from 3 to 11. Use one widest row, print only the left and right asterisks, and shrink symmetrically to one bottom point.',
  numTriangle: 'On row R, print the numbers from 1 up through R.',
  repeatRow: 'On row R, print R exactly R times.',
  numberSteps: 'On row R, print the numbers from R down through 1.',
  numDown: 'Start with the numbers 1 through N. On each following row, shorten the sequence by one number until only 1 remains.',
  floyd: 'Start at 1 and keep counting across rows. Row R contains R consecutive integers.',
  numPyramid: 'On row R, print 1 through R and then R − 1 down through 1. Center the rows using one-character cells for N below 10 and two-character, right-aligned cells otherwise.',
  palNumber: 'On row R, print 1 through R and then mirror the numbers back down to 1. Use one-character cells for N below 10 or two-character, right-aligned cells otherwise.',
  timesGrid: 'Print N rows of N products. At row R and column C, print R × C right-aligned in a field of width 3.'
};

const questionPrompts = {
  "1-1": {
    "Enter a number: ": 1
  },
  "1-2": {
    "Enter a number: ": 1
  },
  "1-3": {
    "Enter two integers: ": 2
  },
  "1-4": {
    "Enter three integers: ": 3
  },
  "1-5": {
    "Enter the grade: ": 1
  },
  "2-1": {
    "Enter a number: ": 1
  },
  "2-2": {
    "Enter a number: ": 1
  },
  "2-3": {
    "Enter a number: ": 1
  },
  "2-4": {
    "Enter the number for the table: ": 1
  },
  "2-5": {
    "Enter the number for factorial: ": 1
  },
  "3-1": {
    "Enter a number: ": 1
  },
  "3-2": {
    "Enter a number: ": 1
  },
  "3-3": {
    "Enter a number (0 to stop): ": 1
  },
  "3-4": {
    "Enter a number: ": 1
  },
  "3-5": {
    "Enter a number: ": 1
  },
  "3-6": {
    "Enter a number (-1 to stop): ": 1
  },
  "3-7": {
    "Enter the base and exponent: ": 2
  },
  "4-1": {
    "Enter choice (1 to continue, 0 to exit): ": 1
  },
  "4-2": {
    "Enter a positive number: ": 1
  },
  "4-3": {
    "Enter a grade (0 to 100): ": 1
  },
  "4-4": {
    "Enter your guess: ": 1
  },
  "4-5": {
    "Enter a number (0 to stop): ": 1
  },
  "4-6": {
    "Enter a number (0 to stop): ": 1
  },
  "4-7": {
    "Enter choice (1 to add, 0 to exit): ": 1,
    "Enter two integers: ": 2
  },
  "5-1": {
    "Enter a number: ": 1
  },
  "5-2": {
    "Enter a number: ": 1
  },
  "5-3": {
    "Enter a number: ": 1
  },
  "5-4": {
    "Enter two integers: ": 2
  },
  "5-5": {
    "Enter the number of terms: ": 1
  },
  "5-6": {
    "Enter a number: ": 1
  },
  "5-7": {
    "Enter a number: ": 1
  },
  "6-1": {
    "Enter a number: ": 1
  },
  "6-2": {
    "Enter a number: ": 1
  },
  "6-3": {
    "Enter a number: ": 1
  },
  "6-4": {
    "Enter a number: ": 1
  },
  "6-5": {
    "Enter a number: ": 1
  },
  "8-1": {
    "Enter two integers: ": 2
  },
  "8-2": {
    "Enter two integers: ": 2
  },
  "8-3": {
    "Enter a number: ": 1
  },
  "8-4": {
    "Enter a number: ": 1
  },
  "8-5": {
    "Enter the Celsius temperature: ": 1
  },
  "9-1": {
    "Enter five integers: ": 5
  },
  "9-2": {
    "Enter five integers: ": 5
  },
  "9-3": {
    "Enter five integers: ": 5
  },
  "9-4": {
    "Enter five integers: ": 5
  },
  "9-5": {
    "Enter five integers: ": 5
  },
  "10-1": {
    "Enter a word: ": 1
  },
  "10-2": {
    "Enter a word: ": 1
  },
  "10-3": {
    "Enter a word: ": 1
  },
  "10-4": {
    "Enter two words: ": 2
  },
  "10-5": {
    "Enter a word: ": 1
  },
  "11-1": {
    "Enter choice (1 for even/odd, 2 for factorial, 0 to exit): ": 1,
    "Enter a number: ": 1,
    "Enter the number for factorial: ": 1
  },
  "11-2": {
    "Enter the lower and upper limits: ": 2
  },
  "11-3": {
    "Enter five scores: ": 5
  },
  "11-4": {
    "Enter a number: ": 1
  },
  "11-5": {
    "Enter the number of rows: ": 1
  }
};

// Each example holds input, exact stdout, and the terminal transcript with typed input.
const questionExamples = {
  "1-1": [
    [
      "12",
      "Enter a number: 12 is even",
      "Enter a number: 12\n12 is even"
    ],
    [
      "7",
      "Enter a number: 7 is odd",
      "Enter a number: 7\n7 is odd"
    ],
    [
      "0",
      "Enter a number: 0 is even",
      "Enter a number: 0\n0 is even"
    ]
  ],
  "1-2": [
    [
      "-4",
      "Enter a number: -4 is negative",
      "Enter a number: -4\n-4 is negative"
    ],
    [
      "0",
      "Enter a number: The number is zero",
      "Enter a number: 0\nThe number is zero"
    ],
    [
      "5",
      "Enter a number: 5 is positive",
      "Enter a number: 5\n5 is positive"
    ]
  ],
  "1-3": [
    [
      "8 13",
      "Enter two integers: 13 is larger",
      "Enter two integers: 8 13\n13 is larger"
    ],
    [
      "8 8",
      "Enter two integers: The numbers are equal",
      "Enter two integers: 8 8\nThe numbers are equal"
    ]
  ],
  "1-4": [
    [
      "4 19 7",
      "Enter three integers: Largest: 19",
      "Enter three integers: 4 19 7\nLargest: 19"
    ]
  ],
  "1-5": [
    [
      "86",
      "Enter the grade: Passed",
      "Enter the grade: 86\nPassed"
    ],
    [
      "93",
      "Enter the grade: Excellent",
      "Enter the grade: 93\nExcellent"
    ],
    [
      "60",
      "Enter the grade: Failed",
      "Enter the grade: 60\nFailed"
    ],
    [
      "101",
      "Enter the grade: Invalid grade",
      "Enter the grade: 101\nInvalid grade"
    ]
  ],
  "2-1": [
    [
      "5",
      "Enter a number: 1 2 3 4 5",
      "Enter a number: 5\n1 2 3 4 5"
    ],
    [
      "1",
      "Enter a number: 1",
      "Enter a number: 1\n1"
    ],
    [
      "3",
      "Enter a number: 1 2 3",
      "Enter a number: 3\n1 2 3"
    ]
  ],
  "2-2": [
    [
      "5",
      "Enter a number: 5 4 3 2 1",
      "Enter a number: 5\n5 4 3 2 1"
    ],
    [
      "1",
      "Enter a number: 1",
      "Enter a number: 1\n1"
    ],
    [
      "3",
      "Enter a number: 3 2 1",
      "Enter a number: 3\n3 2 1"
    ]
  ],
  "2-3": [
    [
      "5",
      "Enter a number: Sum: 15",
      "Enter a number: 5\nSum: 15"
    ],
    [
      "1",
      "Enter a number: Sum: 1",
      "Enter a number: 1\nSum: 1"
    ],
    [
      "10",
      "Enter a number: Sum: 55",
      "Enter a number: 10\nSum: 55"
    ]
  ],
  "2-4": [
    [
      "7",
      "Enter the number for the table: 7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70",
      "Enter the number for the table: 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70"
    ]
  ],
  "2-5": [
    [
      "5",
      "Enter the number for factorial: 5! = 120",
      "Enter the number for factorial: 5\n5! = 120"
    ]
  ],
  "3-1": [
    [
      "4",
      "Enter a number: 1 2 3 4",
      "Enter a number: 4\n1 2 3 4"
    ],
    [
      "1",
      "Enter a number: 1",
      "Enter a number: 1\n1"
    ],
    [
      "6",
      "Enter a number: 1 2 3 4 5 6",
      "Enter a number: 6\n1 2 3 4 5 6"
    ]
  ],
  "3-2": [
    [
      "3",
      "Enter a number: 3 2 1 0",
      "Enter a number: 3\n3 2 1 0"
    ],
    [
      "0",
      "Enter a number: 0",
      "Enter a number: 0\n0"
    ],
    [
      "1",
      "Enter a number: 1 0",
      "Enter a number: 1\n1 0"
    ]
  ],
  "3-3": [
    [
      "3 5 2 0",
      "Enter a number (0 to stop): Enter a number (0 to stop): Enter a number (0 to stop): Enter a number (0 to stop): Sum: 10",
      "Enter a number (0 to stop): 3\nEnter a number (0 to stop): 5\nEnter a number (0 to stop): 2\nEnter a number (0 to stop): 0\nSum: 10"
    ]
  ],
  "3-4": [
    [
      "5072",
      "Enter a number: Digits: 4",
      "Enter a number: 5072\nDigits: 4"
    ]
  ],
  "3-5": [
    [
      "482",
      "Enter a number: Reversed: 284",
      "Enter a number: 482\nReversed: 284"
    ]
  ],
  "3-6": [
    [
      "8 14 3 11 -1",
      "Enter a number (-1 to stop): Enter a number (-1 to stop): Enter a number (-1 to stop): Enter a number (-1 to stop): Enter a number (-1 to stop): Largest: 14",
      "Enter a number (-1 to stop): 8\nEnter a number (-1 to stop): 14\nEnter a number (-1 to stop): 3\nEnter a number (-1 to stop): 11\nEnter a number (-1 to stop): -1\nLargest: 14"
    ],
    [
      "-1",
      "Enter a number (-1 to stop): No values entered",
      "Enter a number (-1 to stop): -1\nNo values entered"
    ]
  ],
  "3-7": [
    [
      "3 4",
      "Enter the base and exponent: Result: 81",
      "Enter the base and exponent: 3 4\nResult: 81"
    ]
  ],
  "4-1": [
    [
      "1 1 0",
      "Menu\n1. Continue\n0. Exit\nEnter choice (1 to continue, 0 to exit): Menu\n1. Continue\n0. Exit\nEnter choice (1 to continue, 0 to exit): Menu\n1. Continue\n0. Exit\nEnter choice (1 to continue, 0 to exit): Goodbye",
      "Menu\n1. Continue\n0. Exit\nEnter choice (1 to continue, 0 to exit): 1\nMenu\n1. Continue\n0. Exit\nEnter choice (1 to continue, 0 to exit): 1\nMenu\n1. Continue\n0. Exit\nEnter choice (1 to continue, 0 to exit): 0\nGoodbye"
    ]
  ],
  "4-2": [
    [
      "-2 0 6",
      "Enter a positive number: Enter a positive number: Enter a positive number: Accepted: 6",
      "Enter a positive number: -2\nEnter a positive number: 0\nEnter a positive number: 6\nAccepted: 6"
    ]
  ],
  "4-3": [
    [
      "120 85",
      "Enter a grade (0 to 100): Enter a grade (0 to 100): Grade: 85",
      "Enter a grade (0 to 100): 120\nEnter a grade (0 to 100): 85\nGrade: 85"
    ]
  ],
  "4-4": [
    [
      "3 9 7",
      "Enter your guess: Try again\nEnter your guess: Try again\nEnter your guess: Correct!",
      "Enter your guess: 3\nTry again\nEnter your guess: 9\nTry again\nEnter your guess: 7\nCorrect!"
    ],
    [
      "7",
      "Enter your guess: Correct!",
      "Enter your guess: 7\nCorrect!"
    ]
  ],
  "4-5": [
    [
      "4 6 -2 0",
      "Enter a number (0 to stop): Enter a number (0 to stop): Enter a number (0 to stop): Enter a number (0 to stop): Sum: 8",
      "Enter a number (0 to stop): 4\nEnter a number (0 to stop): 6\nEnter a number (0 to stop): -2\nEnter a number (0 to stop): 0\nSum: 8"
    ]
  ],
  "4-6": [
    [
      "5 -2 8 0",
      "Enter a number (0 to stop): Enter a number (0 to stop): Enter a number (0 to stop): Enter a number (0 to stop): Positive values: 2",
      "Enter a number (0 to stop): 5\nEnter a number (0 to stop): -2\nEnter a number (0 to stop): 8\nEnter a number (0 to stop): 0\nPositive values: 2"
    ]
  ],
  "4-7": [
    [
      "1 8 3 0",
      "Enter choice (1 to add, 0 to exit): Enter two integers: Sum: 11\nEnter choice (1 to add, 0 to exit): Goodbye",
      "Enter choice (1 to add, 0 to exit): 1\nEnter two integers: 8 3\nSum: 11\nEnter choice (1 to add, 0 to exit): 0\nGoodbye"
    ]
  ],
  "5-1": [
    [
      "29",
      "Enter a number: 29 is prime",
      "Enter a number: 29\n29 is prime"
    ],
    [
      "18",
      "Enter a number: 18 is not prime",
      "Enter a number: 18\n18 is not prime"
    ]
  ],
  "5-2": [
    [
      "21",
      "Enter a number: 21 is composite",
      "Enter a number: 21\n21 is composite"
    ]
  ],
  "5-3": [
    [
      "12",
      "Enter a number: Factors: 1 2 3 4 6 12",
      "Enter a number: 12\nFactors: 1 2 3 4 6 12"
    ]
  ],
  "5-4": [
    [
      "48 18",
      "Enter two integers: GCD: 6",
      "Enter two integers: 48 18\nGCD: 6"
    ]
  ],
  "5-5": [
    [
      "7",
      "Enter the number of terms: 0 1 1 2 3 5 8",
      "Enter the number of terms: 7\n0 1 1 2 3 5 8"
    ]
  ],
  "5-6": [
    [
      "28",
      "Enter a number: 28 is perfect",
      "Enter a number: 28\n28 is perfect"
    ]
  ],
  "5-7": [
    [
      "153",
      "Enter a number: 153 is an Armstrong number",
      "Enter a number: 153\n153 is an Armstrong number"
    ]
  ],
  "6-1": [
    [
      "472",
      "Enter a number: Digit sum: 13",
      "Enter a number: 472\nDigit sum: 13"
    ]
  ],
  "6-2": [
    [
      "234",
      "Enter a number: Digit product: 24",
      "Enter a number: 234\nDigit product: 24"
    ]
  ],
  "6-3": [
    [
      "1221",
      "Enter a number: 1221 is a palindrome",
      "Enter a number: 1221\n1221 is a palindrome"
    ]
  ],
  "6-4": [
    [
      "48271",
      "Enter a number: Even digits: 3",
      "Enter a number: 48271\nEven digits: 3"
    ]
  ],
  "6-5": [
    [
      "39052",
      "Enter a number: Largest digit: 9",
      "Enter a number: 39052\nLargest digit: 9"
    ]
  ],
  "8-1": [
    [
      "8 5",
      "Enter two integers: Sum: 13",
      "Enter two integers: 8 5\nSum: 13"
    ]
  ],
  "8-2": [
    [
      "11 7",
      "Enter two integers: Maximum: 11",
      "Enter two integers: 11 7\nMaximum: 11"
    ]
  ],
  "8-3": [
    [
      "6",
      "Enter a number: Factorial: 720",
      "Enter a number: 6\nFactorial: 720"
    ]
  ],
  "8-4": [
    [
      "17",
      "Enter a number: Prime: yes",
      "Enter a number: 17\nPrime: yes"
    ]
  ],
  "8-5": [
    [
      "25",
      "Enter the Celsius temperature: Fahrenheit: 77.0",
      "Enter the Celsius temperature: 25\nFahrenheit: 77.0"
    ]
  ],
  "9-1": [
    [
      "4 8 2 9 1",
      "Enter five integers: 4 8 2 9 1",
      "Enter five integers: 4 8 2 9 1\n4 8 2 9 1"
    ]
  ],
  "9-2": [
    [
      "1 2 3 4 5",
      "Enter five integers: Sum: 15",
      "Enter five integers: 1 2 3 4 5\nSum: 15"
    ]
  ],
  "9-3": [
    [
      "-4 12 3 9 0",
      "Enter five integers: Maximum: 12",
      "Enter five integers: -4 12 3 9 0\nMaximum: 12"
    ]
  ],
  "9-4": [
    [
      "2 4 6 8 10",
      "Enter five integers: Above average: 2",
      "Enter five integers: 2 4 6 8 10\nAbove average: 2"
    ]
  ],
  "9-5": [
    [
      "1 2 3 4 5",
      "Enter five integers: 5 4 3 2 1",
      "Enter five integers: 1 2 3 4 5\n5 4 3 2 1"
    ]
  ],
  "10-1": [
    [
      "hello",
      "Enter a word: Word: hello",
      "Enter a word: hello\nWord: hello"
    ]
  ],
  "10-2": [
    [
      "computer",
      "Enter a word: Length: 8",
      "Enter a word: computer\nLength: 8"
    ]
  ],
  "10-3": [
    [
      "Education",
      "Enter a word: Vowels: 5",
      "Enter a word: Education\nVowels: 5"
    ]
  ],
  "10-4": [
    [
      "cat cat",
      "Enter two words: The words are equal",
      "Enter two words: cat cat\nThe words are equal"
    ],
    [
      "cat Cat",
      "Enter two words: The words are different",
      "Enter two words: cat Cat\nThe words are different"
    ]
  ],
  "10-5": [
    [
      "Cprogram",
      "Enter a word: margorpC",
      "Enter a word: Cprogram\nmargorpC"
    ]
  ],
  "11-1": [
    [
      "1 9 2 5 0",
      "Enter choice (1 for even/odd, 2 for factorial, 0 to exit): Enter a number: Odd\nEnter choice (1 for even/odd, 2 for factorial, 0 to exit): Enter the number for factorial: Factorial: 120\nEnter choice (1 for even/odd, 2 for factorial, 0 to exit): Goodbye",
      "Enter choice (1 for even/odd, 2 for factorial, 0 to exit): 1\nEnter a number: 9\nOdd\nEnter choice (1 for even/odd, 2 for factorial, 0 to exit): 2\nEnter the number for factorial: 5\nFactorial: 120\nEnter choice (1 for even/odd, 2 for factorial, 0 to exit): 0\nGoodbye"
    ]
  ],
  "11-2": [
    [
      "10 20",
      "Enter the lower and upper limits: 11 13 17 19",
      "Enter the lower and upper limits: 10 20\n11 13 17 19"
    ]
  ],
  "11-3": [
    [
      "70 85 90 75 80",
      "Enter five scores: Average: 80.0\nHighest: 90",
      "Enter five scores: 70 85 90 75 80\nAverage: 80.0\nHighest: 90"
    ]
  ],
  "11-4": [
    [
      "1221",
      "Enter a number: Palindrome: yes\nDigit sum: 6",
      "Enter a number: 1221\nPalindrome: yes\nDigit sum: 6"
    ],
    [
      "123",
      "Enter a number: Palindrome: no\nDigit sum: 6",
      "Enter a number: 123\nPalindrome: no\nDigit sum: 6"
    ]
  ],
  "11-5": [
    [
      "4",
      "Enter the number of rows: *\n**\n***\n****\nTotal stars: 10",
      "Enter the number of rows: 4\n*\n**\n***\n****\nTotal stars: 10"
    ]
  ]
};
const studyLessons = [
  {
    title: 'Algorithms and tracing',
    overview: 'Before writing C, describe which values go in, what changes, and exactly what comes out. Trace one normal case and one boundary case by hand.',
    topics: [
      ['Pseudocode', 'Write READ N, decide whether N is even, then PRINT the required message. Give each branch an explicit outcome.'],
      ['Flowcharts', 'Give input and output their own steps. Draw two exits from each decision and follow them to the correct output.']
    ], practice: ['1-1', '1-2']
  },
  {
    title: 'C program structure',
    overview: 'A small console program starts with #include <stdio.h> and enters int main(void). Braces group statements, and most statements end with a semicolon.',
    topics: [
      ['Variables', 'Declare each value with a type before using it. Use int for whole numbers and double for measurements with fractions.'],
      ['Common errors', 'Read the first compiler error first. Check for a missing semicolon, misspelled variable, or mismatched brace near the line it names.']
    ], practice: ['1-4', '2-3']
  },
  {
    title: 'Input and output',
    overview: 'Print a prompt with printf, then read a value with scanf. Use & before an int variable so scanf can store the value there.',
    topics: [
      ['Prompt and result', 'Write printf("Enter a number: "); before scanf("%d", &number);. Print the result with its required label and a newline.'],
      ['Format specifiers', '%d prints or reads an int. Read a double with %lf. Print one decimal place with %.1f.']
    ], practice: ['1-2', '8-5', '10-1']
  },
  {
    title: 'Operators',
    overview: 'Use operators to calculate values and test conditions. Remember that integer division drops the fractional part.',
    topics: [
      ['Remainder', 'n % 2 is zero for an even integer. n % 10 extracts the last decimal digit of a nonnegative integer.'],
      ['Assignment and comparison', 'Use = to update a value and == to ask whether two values are equal. Combine conditions with && or || when needed.']
    ], practice: ['1-1', '5-3', '6-1']
  },
  {
    title: 'Strings',
    overview: 'A C string is a character array that ends with the null character. Keep one extra slot for that terminator.',
    topics: [
      ['Reading a word', 'For char word[100], use scanf("%99s", word) to read a single word that fits.'],
      ['Comparing and counting', 'Walk through the word until its terminator to count its characters. Use strcmp for equality instead of comparing array names.']
    ], practice: ['10-1', '10-2', '10-4', '10-5']
  },
  {
    title: 'Standard libraries',
    overview: 'Headers declare functions that C provides. Include the header that declares each function you call.',
    topics: [
      ['Character functions', 'The tolower function from ctype.h lets you check letters without assuming a specific case. Cast a char to unsigned char before passing it.'],
      ['String and math functions', 'string.h provides strcmp for text comparison. math.h provides functions such as pow, although loop exercises may ask you to multiply manually.']
    ], practice: ['10-3', '10-4', '3-7']
  },
  {
    title: 'Types and conversion',
    overview: 'Choose the type before calculating. If both operands are integers, changing the variable that receives their quotient does not restore its fraction.',
    topics: [
      ['Keep fractional results', 'Use sum / 5.0 to make the division floating point. For output, %.1f prints exactly one decimal place.'],
      ['Integer limits', 'Use a long long for larger whole-number results, and keep inputs within the range your calculation supports.']
    ], practice: ['8-5', '11-3', '2-5']
  },
  {
    title: 'Functions',
    overview: 'Move one reusable calculation into a function. Give it parameters, a clear name, and a return type that matches the result.',
    topics: [
      ['Parameters and arguments', 'The definition lists parameters. A call supplies arguments. For example, add(x, y) sends two values to the addition function.'],
      ['Returning a value', 'return sends a result back and exits the function immediately. Put a final return after a search loop when it should run only after the entire search.']
    ], practice: ['8-1', '8-2', '8-3', '8-4', '8-5']
  },
  {
    title: 'Conditions',
    overview: 'Write down every branch and its exact output before writing if, else if, and else.',
    topics: [
      ['Mutually exclusive choices', 'In a chain, the first true condition wins. For grade thresholds, check the highest boundary before lower ones.'],
      ['Equality and boundaries', 'Test equal inputs, zero, and values exactly at the cutoffs. A missing boundary often produces the wrong branch.']
    ], practice: ['1-2', '1-3', '1-5', '5-1']
  },
  {
    title: 'Loops, arrays, and patterns',
    overview: 'Use for for known counts, while for a condition checked first, and do-while when you need to do something at least once.',
    topics: [
      ['Sentinels', 'Read each value, check for the stop value, then process it only if the exercise says it belongs in the total.'],
      ['Array indices', 'An array with five elements has indices 0 through 4. Initialize a maximum from the first actual element when every number could be negative.'],
      ['Nested loops', 'Make the outer loop control rows. Within each row, count each group of leading spaces, symbols, or numbers before printing the newline.']
    ], practice: ['2-4', '3-3', '4-2', '9-3', '7-5', '7-11']
  }
];
