// Complete 84-question Master MCQ Bank (Ch. 5-11), with historical-final appearances.
// Labels are matched against the original exam question stems, not guessed from topics.
const MASTER_MCQ_BANK = [
  {
    "id": "m5-1",
    "chapter": "5",
    "stem": "Which of the following are primary design issues for names?",
    "options": [
      "Can names end in digits?",
      "Are the special words reserved words or keywords?",
      "Can names begin with uppercase letters?",
      "Are names case sensitive?"
    ],
    "answers": [
      1,
      3
    ],
    "ref": "Master MCQ Bank Ch. 5 #1 (p. 3)",
    "exams": [],
    "pdfAnswers": [
      1,
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m5-2",
    "chapter": "5",
    "stem": "Which of the following languages have case-sensitive names?",
    "options": [
      "COBOL",
      "C#",
      "Fortran",
      "C++"
    ],
    "answers": [
      1,
      2
    ],
    "ref": "Master MCQ Bank Ch. 5 #2 (p. 3)",
    "exams": [],
    "keyNote": "The PDF highlights C# and Fortran. Fortran is normally case-insensitive, while C++ is case-sensitive; verify the professor's expected key.",
    "pdfAnswers": [
      1,
      2
    ],
    "finalAppearances": []
  },
  {
    "id": "m5-3",
    "chapter": "5",
    "stem": "Which of the following language evaluation criteria is/are violated by having case- sensitive names?",
    "options": [
      "Readability",
      "Writability",
      "Cost",
      "Reliability"
    ],
    "answers": [
      0,
      1
    ],
    "ref": "Master MCQ Bank Ch. 5 #3 (p. 3)",
    "exams": [],
    "pdfAnswers": [
      0,
      1
    ],
    "finalAppearances": []
  },
  {
    "id": "m5-4",
    "chapter": "5",
    "stem": "Aliases can be created by which of the following language constructs?",
    "options": [
      "Assignment statements",
      "Pointer assignments",
      "The union types of C and C++",
      "Whole array operators"
    ],
    "answers": [
      1,
      2
    ],
    "ref": "Master MCQ Bank Ch. 5 #4 (p. 3)",
    "exams": [],
    "pdfAnswers": [
      1,
      2
    ],
    "finalAppearances": []
  },
  {
    "id": "m5-5",
    "chapter": "5",
    "stem": "Which of the following languages have implicit type declarations?",
    "options": [
      "C",
      "Perl",
      "Fortran",
      "Java"
    ],
    "answers": [
      1,
      2
    ],
    "ref": "Master MCQ Bank Ch. 5 #5 (p. 3)",
    "exams": [],
    "pdfAnswers": [
      1,
      2
    ],
    "finalAppearances": []
  },
  {
    "id": "m5-6",
    "chapter": "5",
    "stem": "Which of the following languages use dynamic type binding?",
    "options": [
      "JavaScript",
      "Perl",
      "PHP",
      "C++"
    ],
    "answers": [
      0,
      2
    ],
    "ref": "Master MCQ Bank Ch. 5 #6 (p. 3)",
    "exams": [],
    "pdfAnswers": [
      0,
      2
    ],
    "finalAppearances": []
  },
  {
    "id": "m5-7",
    "chapter": "5",
    "stem": "After language design and implementation, which of the following is not a time when bindings can take place?",
    "options": [
      "At the end of the execution of a subprogram",
      "At compile time",
      "At run time",
      "At link time"
    ],
    "answers": [
      0
    ],
    "ref": "Master MCQ Bank Ch. 5 #7 (p. 3)",
    "exams": [],
    "pdfAnswers": [
      0
    ],
    "finalAppearances": []
  },
  {
    "id": "m5-8",
    "chapter": "5",
    "stem": "Which of the following is not a category of scalar variables defined by their lifetimes?",
    "options": [
      "Explicit stack dynamic",
      "Explicit heap dynamic",
      "Static",
      "Stack dynamic"
    ],
    "answers": [
      0
    ],
    "ref": "Master MCQ Bank Ch. 5 #8 (p. 3)",
    "exams": [],
    "pdfAnswers": [
      0
    ],
    "finalAppearances": [
      "2025 UG Q1",
      "2017 UG Q9"
    ]
  },
  {
    "id": "m5-9",
    "chapter": "5",
    "stem": "Which of the following languages are nearly strongly typed?",
    "options": [
      "Ada",
      "C#",
      "C++",
      "Fortran 95"
    ],
    "answers": [
      0,
      1
    ],
    "ref": "Master MCQ Bank Ch. 5 #9 (p. 3)",
    "exams": [],
    "pdfAnswers": [
      0,
      1
    ],
    "finalAppearances": []
  },
  {
    "id": "m5-10",
    "chapter": "5",
    "stem": "Which of the following languages use dynamic scoping?",
    "options": [
      "C++",
      "APL",
      "Perl",
      "C#"
    ],
    "answers": [
      1,
      2
    ],
    "ref": "Master MCQ Bank Ch. 5 #10 (p. 3)",
    "exams": [],
    "pdfAnswers": [
      1,
      2
    ],
    "finalAppearances": []
  },
  {
    "id": "m5-11",
    "chapter": "5",
    "stem": "Which of the following is not a problem with dynamic scoping?",
    "options": [
      "Reliability",
      "Array element access is slower",
      "Static type checking is not possible",
      "Readability"
    ],
    "answers": [
      1
    ],
    "ref": "Master MCQ Bank Ch. 5 #11 (p. 3)",
    "exams": [],
    "pdfAnswers": [
      1
    ],
    "finalAppearances": []
  },
  {
    "id": "m5-12",
    "chapter": "5",
    "stem": "Which of the following languages does not allow dynamic binding of values to named constants?",
    "options": [
      "Ada",
      "Java",
      "C++",
      "Fortran 95"
    ],
    "answers": [
      3
    ],
    "ref": "Master MCQ Bank Ch. 5 #12 (p. 3)",
    "exams": [],
    "pdfAnswers": [
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m5-13",
    "chapter": "5",
    "stem": "Which of the following languages has readonly named constants?",
    "options": [
      "C",
      "Ada",
      "Java",
      "C#"
    ],
    "answers": [
      3
    ],
    "ref": "Master MCQ Bank Ch. 5 #13 (p. 3)",
    "exams": [],
    "pdfAnswers": [
      3
    ],
    "finalAppearances": [
      "2025 UG Q2"
    ]
  },
  {
    "id": "m6-1",
    "chapter": "6",
    "stem": "Which of the following is not a primitive data type?",
    "options": [
      "A single-dimensional array of integers",
      "Boolean",
      "Integer",
      "Floating point"
    ],
    "answers": [
      0
    ],
    "ref": "Master MCQ Bank Ch. 6 #1 (p. 4)",
    "exams": [],
    "pdfAnswers": [
      0
    ],
    "finalAppearances": []
  },
  {
    "id": "m6-2",
    "chapter": "6",
    "stem": "Which of the following are disadvantages of decimal types?",
    "options": [
      "They can represent quantities of money exactly",
      "The decimal point must be implied",
      "Their representation in memory is wasteful",
      "Their range of values is restricted"
    ],
    "answers": [
      2,
      3
    ],
    "ref": "Master MCQ Bank Ch. 6 #2 (p. 4)",
    "exams": [],
    "pdfAnswers": [
      2,
      3
    ],
    "finalAppearances": [
      "2020 UG Q1"
    ]
  },
  {
    "id": "m6-3",
    "chapter": "6",
    "stem": "Which of the following is not used in a contemporary programming language for character strings?",
    "options": [
      "ASCII",
      "ISO 8859-1",
      "Unicode",
      "BCD"
    ],
    "answers": [
      3
    ],
    "ref": "Master MCQ Bank Ch. 6 #3 (p. 4)",
    "exams": [],
    "pdfAnswers": [
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m6-4",
    "chapter": "6",
    "stem": "Which of the following are not design issues for character strings?",
    "options": [
      "Should strings have static or dynamic length?",
      "Should strings be stored in linked lists?",
      "Should strings be limited to no more than 100 characters?",
      "Should strings be simply a special kind of character array or a primitive type?"
    ],
    "answers": [
      1,
      2
    ],
    "ref": "Master MCQ Bank Ch. 6 #4 (p. 4)",
    "exams": [],
    "pdfAnswers": [
      1,
      2
    ],
    "finalAppearances": []
  },
  {
    "id": "m6-5",
    "chapter": "6",
    "stem": "Which of the following languages does not have pattern matching built in to the language?",
    "options": [
      "JavaScript",
      "Java",
      "Perl",
      "PHP"
    ],
    "answers": [
      1
    ],
    "ref": "Master MCQ Bank Ch. 6 #5 (p. 4)",
    "exams": [],
    "pdfAnswers": [
      1
    ],
    "finalAppearances": []
  },
  {
    "id": "m6-6",
    "chapter": "6",
    "stem": "Which of the following is not a string length option for character string types?",
    "options": [
      "Dynamic length",
      "Static length",
      "All strings are of a single fixed length",
      "Limited dynamic length"
    ],
    "answers": [
      2
    ],
    "ref": "Master MCQ Bank Ch. 6 #6 (p. 4)",
    "exams": [],
    "pdfAnswers": [
      2
    ],
    "finalAppearances": [
      "2020 UG Q2",
      "2014 PG Q1"
    ]
  },
  {
    "id": "m6-7",
    "chapter": "6",
    "stem": "Which of the following is not a primary design issue for enumeration types?",
    "options": [
      "Are any other types coerced to an enumeration type?",
      "Are enumeration values represented internally as integer values?",
      "Is an enumeration constant allowed to appear in more than one type definition, and if so, how is the type of an occurrence of that constant in the program checked?",
      "Are enumeration values coerced to integer?"
    ],
    "answers": [
      1
    ],
    "ref": "Master MCQ Bank Ch. 6 #7 (p. 4)",
    "exams": [],
    "pdfAnswers": [
      1
    ],
    "finalAppearances": []
  },
  {
    "id": "m6-8",
    "chapter": "6",
    "stem": "Which of the following languages allows overloaded literals?",
    "options": [
      "Ada",
      "C#",
      "Java",
      "C++"
    ],
    "answers": [
      0
    ],
    "ref": "Master MCQ Bank Ch. 6 #8 (p. 4)",
    "exams": [],
    "pdfAnswers": [
      0
    ],
    "finalAppearances": []
  },
  {
    "id": "m6-9",
    "chapter": "6",
    "stem": "Which of the following is not a primary design issue for arrays?",
    "options": [
      "What kinds of slices are allowed, if any?",
      "When does array allocation take place?",
      "What is the maximum length of a single-dimensional array?",
      "What types are legal for subscripts?"
    ],
    "answers": [
      2
    ],
    "ref": "Master MCQ Bank Ch. 6 #9 (p. 4)",
    "exams": [],
    "pdfAnswers": [
      2
    ],
    "finalAppearances": [
      "2020 UG Q3"
    ]
  },
  {
    "id": "m6-10",
    "chapter": "6",
    "stem": "Which of the following languages support jagged arrays but not rectangular arrays?",
    "options": [
      "C#",
      "C++",
      "Java",
      "Fortran",
      "b and c",
      "b, c, and d"
    ],
    "answers": [
      4
    ],
    "ref": "Master MCQ Bank Ch. 6 #10 (p. 4)",
    "exams": [],
    "pdfAnswers": [
      4
    ],
    "finalAppearances": []
  },
  {
    "id": "m6-11",
    "chapter": "6",
    "stem": "Which of the following languages do not specify array index range checking?",
    "options": [
      "Java",
      "C++",
      "C#",
      "Perl"
    ],
    "answers": [
      1,
      3
    ],
    "ref": "Master MCQ Bank Ch. 6 #11 (p. 4)",
    "exams": [],
    "pdfAnswers": [
      1,
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m6-12",
    "chapter": "6",
    "stem": "Which of the following is not a category of arrays determined by binding to subscript ranges and bindings to storage?",
    "options": [
      "Dynamic",
      "Fixed stack-dynamic",
      "Fixed heap-dynamic",
      "Static"
    ],
    "answers": [
      0
    ],
    "ref": "Master MCQ Bank Ch. 6 #12 (p. 5)",
    "exams": [],
    "pdfAnswers": [
      0
    ],
    "finalAppearances": []
  },
  {
    "id": "m6-13",
    "chapter": "6",
    "stem": "Which of the following languages support associative arrays?",
    "options": [
      "JavaScript",
      "C#",
      "Perl",
      "PHP",
      "all of the above",
      "c and d"
    ],
    "answers": [
      5
    ],
    "ref": "Master MCQ Bank Ch. 6 #13 (p. 5)",
    "exams": [],
    "pdfAnswers": [
      5
    ],
    "finalAppearances": []
  },
  {
    "id": "m6-14",
    "chapter": "6",
    "stem": "Which of the following is not a primary design issue for pointers?",
    "options": [
      "Are pointers restricted as to the type of value to which they can point?",
      "What is the lifetime of a heap-dynamic variable?",
      "Can pointers point to other pointers?",
      "Should the language support pointer types, reference types, or both?"
    ],
    "answers": [
      2
    ],
    "ref": "Master MCQ Bank Ch. 6 #14 (p. 5)",
    "exams": [],
    "pdfAnswers": [
      2
    ],
    "finalAppearances": [
      "2025 UG Q3",
      "2014 PG Q2"
    ]
  },
  {
    "id": "m6-15",
    "chapter": "6",
    "stem": "In which of the following languages can dangling pointers or references be created?",
    "options": [
      "Java",
      "C++",
      "Ada",
      "C"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "ref": "Master MCQ Bank Ch. 6 #15 (p. 5)",
    "exams": [],
    "pdfAnswers": [
      1,
      2,
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m7-1",
    "chapter": "7",
    "stem": "Which of the following is not a primary design issue for arithmetic expressions?",
    "options": [
      "Should array elements be allowed to be operands?",
      "Does the language allow user-defined operator overloading?",
      "What is the order of operand evaluation?",
      "What are the operator associativity rules?"
    ],
    "answers": [
      0
    ],
    "ref": "Master MCQ Bank Ch. 7 #1 (p. 5)",
    "exams": [],
    "pdfAnswers": [
      0
    ],
    "finalAppearances": [
      "2020 UG Q4",
      "2017 UG Q4"
    ]
  },
  {
    "id": "m7-2",
    "chapter": "7",
    "stem": "The semantics of an arithmetic expression are determined by which of the following?",
    "options": [
      "Operator precedence",
      "Whether the language includes pointers or references or both",
      "Operator associativity",
      "The number of different integer data types in the language"
    ],
    "answers": [
      0,
      2
    ],
    "ref": "Master MCQ Bank Ch. 7 #2 (p. 5)",
    "exams": [],
    "pdfAnswers": [
      0,
      2
    ],
    "finalAppearances": []
  },
  {
    "id": "m7-3",
    "chapter": "7",
    "stem": "Which of the following operators is usually right associative?",
    "options": [
      "*",
      "Binary +",
      "Unary +",
      "++"
    ],
    "answers": [
      2,
      3
    ],
    "ref": "Master MCQ Bank Ch. 7 #3 (p. 5)",
    "exams": [],
    "pdfAnswers": [
      2,
      3
    ],
    "finalAppearances": [
      "2017 UG Q7"
    ]
  },
  {
    "id": "m7-4",
    "chapter": "7",
    "stem": "Which of the following operations can cause a functional side effect?",
    "options": [
      "Change in a global variable",
      "Conditional expressions",
      "Change of a two-way parameter",
      "Addition"
    ],
    "answers": [
      0,
      2
    ],
    "ref": "Master MCQ Bank Ch. 7 #4 (p. 5)",
    "exams": [],
    "pdfAnswers": [
      0,
      2
    ],
    "finalAppearances": [
      "2020 UG Q5",
      "2017 UG Q5"
    ]
  },
  {
    "id": "m7-5",
    "chapter": "7",
    "stem": "Which of the following statements are true?",
    "options": [
      "User-defined operator overloading can aid readability",
      "User-defined operator overloading can be detrimental to readability",
      "A narrowing conversion is always safe",
      "A widening conversion is always safe"
    ],
    "answers": [
      1,
      3
    ],
    "ref": "Master MCQ Bank Ch. 7 #5 (p. 5)",
    "exams": [],
    "pdfAnswers": [
      1,
      3
    ],
    "finalAppearances": [
      "2017 UG Q2"
    ]
  },
  {
    "id": "m7-6",
    "chapter": "7",
    "stem": "Which of the following languages uses the fewest number of coercions in arithmetic expressions?",
    "options": [
      "Java",
      "C++",
      "C",
      "Ada"
    ],
    "answers": [
      3
    ],
    "ref": "Master MCQ Bank Ch. 7 #6 (p. 5)",
    "exams": [],
    "pdfAnswers": [
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m7-7",
    "chapter": "7",
    "stem": "Which of the following languages always does short-circuit evaluation of Boolean expressions?",
    "options": [
      "Java",
      "C++",
      "C",
      "Ada"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "ref": "Master MCQ Bank Ch. 7 #7 (p. 5)",
    "exams": [],
    "keyNote": "The PDF marks C++, C and Ada, but Java also short-circuits &&/||. Ada uses 'and then'/'or else' for short-circuiting. Source key is questionable.",
    "pdfAnswers": [
      1,
      2,
      3
    ],
    "finalAppearances": [
      "2014 PG Q3"
    ]
  },
  {
    "id": "m7-8",
    "chapter": "7",
    "stem": "Which of the following languages allow conditional targets on assignment statements?",
    "options": [
      "Java",
      "C#",
      "C",
      "Ada"
    ],
    "answers": [
      0,
      1
    ],
    "ref": "Master MCQ Bank Ch. 7 #8 (p. 5)",
    "exams": [],
    "keyNote": "The PDF marks Java and C#. Conditional assignment targets depend on language syntax; verify these choices against your lecturer's language examples.",
    "pdfAnswers": [
      0,
      1
    ],
    "finalAppearances": [
      "2017 UG Q1"
    ]
  },
  {
    "id": "m8-1",
    "chapter": "8",
    "stem": "Which of the following is not a primary design issue for two-way selectors?",
    "options": [
      "How are the then and else clauses specified?",
      "How should the meaning of nested selectors be specified?",
      "What is the form and type of the expression that controls the selection?",
      "Is the else clause optional, or is it required?"
    ],
    "answers": [
      3
    ],
    "ref": "Master MCQ Bank Ch. 8 #1 (p. 6)",
    "exams": [],
    "pdfAnswers": [
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m8-2",
    "chapter": "8",
    "stem": "Which of the following languages does not use braces to form compound statements?",
    "options": [
      "PHP",
      "Java",
      "C++",
      "Ada"
    ],
    "answers": [
      3
    ],
    "ref": "Master MCQ Bank Ch. 8 #2 (p. 6)",
    "exams": [],
    "pdfAnswers": [
      3
    ],
    "finalAppearances": [
      "2017 UG Q3",
      "2024 PG Q10"
    ]
  },
  {
    "id": "m8-3",
    "chapter": "8",
    "stem": "Which of the following languages does not use a static semantics rule to specify the if construct to which an else clause belongs when the clause follows a nested if?",
    "options": [
      "Perl",
      "Java",
      "C++",
      "Ada"
    ],
    "answers": [
      3
    ],
    "ref": "Master MCQ Bank Ch. 8 #3 (p. 6)",
    "exams": [],
    "pdfAnswers": [
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m8-4",
    "chapter": "8",
    "stem": "Which of the following is not a design issue for multiple selection statements?",
    "options": [
      "What is the form and type of the expression that controls the selection?",
      "What is the maximum number of selections that can be included in the construct?",
      "Is execution flow through the structure restricted to include just a single selectable segment?",
      "How should unrepresented selector expression values be handled, if at all?"
    ],
    "answers": [
      1
    ],
    "ref": "Master MCQ Bank Ch. 8 #4 (p. 6)",
    "exams": [],
    "pdfAnswers": [
      1
    ],
    "finalAppearances": []
  },
  {
    "id": "m8-5",
    "chapter": "8",
    "stem": "Which of the following languages has a switch statement that has different static semantic rules that those of the others?",
    "options": [
      "C#",
      "Java",
      "C++",
      "C"
    ],
    "answers": [
      0
    ],
    "ref": "Master MCQ Bank Ch. 8 #5 (p. 6)",
    "exams": [],
    "pdfAnswers": [
      0
    ],
    "finalAppearances": []
  },
  {
    "id": "m8-6",
    "chapter": "8",
    "stem": "Which of the following is not a primary design issue for counter-controlled loops?",
    "options": [
      "What value does the loop variable have at loop termination?",
      "What is the maximum depth to which counter-controlled loops can be nested?",
      "Should the loop parameters be evaluated only once, or once for every iteration?",
      "What are the type and scope of the loop variable?"
    ],
    "answers": [
      1
    ],
    "ref": "Master MCQ Bank Ch. 8 #6 (p. 6)",
    "exams": [],
    "pdfAnswers": [
      1
    ],
    "finalAppearances": [
      "2025 UG Q7",
      "2024 PG Q2"
    ]
  },
  {
    "id": "m8-7",
    "chapter": "8",
    "stem": "Which of the following languages does not have a counter-controlled loop statement that uses the for special word?",
    "options": [
      "C#",
      "Java",
      "Ada",
      "Fortran 95"
    ],
    "answers": [
      3
    ],
    "ref": "Master MCQ Bank Ch. 8 #7 (p. 6)",
    "exams": [],
    "pdfAnswers": [
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m8-8",
    "chapter": "8",
    "stem": "Which of the following languages require the control expression of its counter- controlled looping statement to be of booleantype?",
    "options": [
      "C#",
      "Java",
      "C",
      "C++"
    ],
    "answers": [
      0,
      1
    ],
    "ref": "Master MCQ Bank Ch. 8 #8 (p. 6)",
    "exams": [],
    "pdfAnswers": [
      0,
      1
    ],
    "finalAppearances": []
  },
  {
    "id": "m8-9",
    "chapter": "8",
    "stem": "Which of the following languages have a predefined loop statement that is controlled by a data structure?",
    "options": [
      "C++",
      "Java",
      "Perl",
      "C#"
    ],
    "answers": [
      2,
      3
    ],
    "ref": "Master MCQ Bank Ch. 8 #9 (p. 6)",
    "exams": [],
    "pdfAnswers": [
      2,
      3
    ],
    "finalAppearances": [
      "2025 UG Q5"
    ]
  },
  {
    "id": "m8-10",
    "chapter": "8",
    "stem": "Which of the following languages has a goto statement?",
    "options": [
      "C",
      "C#",
      "Java",
      "Ada"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "ref": "Master MCQ Bank Ch. 8 #10 (p. 6)",
    "exams": [],
    "pdfAnswers": [
      0,
      1,
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m9-1",
    "chapter": "9",
    "stem": "The following defines which of the following terms? A blank of a subprogram is the number, order, and types of its formal parameters.",
    "options": [
      "Subprogram call",
      "Protocol",
      "Subprogram prototype",
      "Parameter profile"
    ],
    "answers": [
      3
    ],
    "ref": "Master MCQ Bank Ch. 9 #1 (p. 7)",
    "exams": [],
    "pdfAnswers": [
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m9-2",
    "chapter": "9",
    "stem": "Which of the following languages does not require that the number of actual parameters match the number of formal parameters?",
    "options": [
      "C++",
      "Perl",
      "JavaScript",
      "Fortran 95"
    ],
    "answers": [
      1,
      2
    ],
    "ref": "Master MCQ Bank Ch. 9 #2 (p. 7)",
    "exams": [],
    "pdfAnswers": [
      1,
      2
    ],
    "finalAppearances": []
  },
  {
    "id": "m9-3",
    "chapter": "9",
    "stem": "Which of the following is not a primary design issue for subprograms?",
    "options": [
      "What parameter-passing method or methods are used?",
      "Can subprograms be overloaded?",
      "Are local variables statically or dynamically allocated?",
      "Can subprograms be recursively called?"
    ],
    "answers": [
      3
    ],
    "ref": "Master MCQ Bank Ch. 9 #3 (p. 7)",
    "exams": [],
    "pdfAnswers": [
      3
    ],
    "finalAppearances": [
      "2024 PG Q8",
      "2021 PG Q8"
    ]
  },
  {
    "id": "m9-4",
    "chapter": "9",
    "stem": "Which of the following is not a disadvantage of stack-dynamic locals in subprograms?",
    "options": [
      "Subprograms cannot be history sensitive",
      "Subprograms can be recursive",
      "Accesses must be indirect",
      "The cost of allocation, initialization, and deallocation"
    ],
    "answers": [
      1
    ],
    "ref": "Master MCQ Bank Ch. 9 #4 (p. 7)",
    "exams": [],
    "pdfAnswers": [
      1
    ],
    "finalAppearances": [
      "2025 UG Q4",
      "2017 UG Q8"
    ]
  },
  {
    "id": "m9-5",
    "chapter": "9",
    "stem": "Which of the following languages allows a user to specify whether a subprogram will be recursively called?",
    "options": [
      "C++",
      "C#",
      "Ada",
      "Fortran 95"
    ],
    "answers": [
      3
    ],
    "ref": "Master MCQ Bank Ch. 9 #5 (p. 7)",
    "exams": [],
    "pdfAnswers": [
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m9-6",
    "chapter": "9",
    "stem": "Which of the following is not a semantics model for parameter passing?",
    "options": [
      "Inout mode",
      "In mode",
      "Pass by reference",
      "Out mode"
    ],
    "answers": [
      2
    ],
    "ref": "Master MCQ Bank Ch. 9 #6 (p. 7)",
    "exams": [],
    "pdfAnswers": [
      2
    ],
    "finalAppearances": [
      "2020 UG Q6",
      "2017 UG Q10",
      "2014 PG Q4"
    ]
  },
  {
    "id": "m9-7",
    "chapter": "9",
    "stem": "Which of the following support only one-way parameter passing?",
    "options": [
      "Pass by value result",
      "Pass by reference",
      "Pass by value",
      "Pass by result"
    ],
    "answers": [
      2,
      3
    ],
    "ref": "Master MCQ Bank Ch. 9 #7 (p. 7)",
    "exams": [],
    "pdfAnswers": [
      2,
      3
    ],
    "finalAppearances": [
      "2020 UG Q7"
    ]
  },
  {
    "id": "m9-8",
    "chapter": "9",
    "stem": "Which of the following languages supports two-way parameters (not counting passing pointers or references)?",
    "options": [
      "Ada",
      "C#",
      "Java",
      "Fortran 95"
    ],
    "answers": [
      0,
      3
    ],
    "ref": "Master MCQ Bank Ch. 9 #8 (p. 7)",
    "exams": [],
    "pdfAnswers": [
      0,
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m9-9",
    "chapter": "9",
    "stem": "Which of the following languages do not require parameter type checking?",
    "options": [
      "Perl",
      "Fortran 95",
      "PHP",
      "C#"
    ],
    "answers": [
      0,
      2
    ],
    "ref": "Master MCQ Bank Ch. 9 #9 (p. 7)",
    "exams": [],
    "pdfAnswers": [
      0,
      2
    ],
    "finalAppearances": []
  },
  {
    "id": "m9-10",
    "chapter": "9",
    "stem": "In which of the following languages are all arrays objects?",
    "options": [
      "C",
      "Fortran 95",
      "C#",
      "Java"
    ],
    "answers": [
      2,
      3
    ],
    "ref": "Master MCQ Bank Ch. 9 #10 (p. 7)",
    "exams": [],
    "pdfAnswers": [
      2,
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m9-11",
    "chapter": "9",
    "stem": "Which of the following is not a choice for the binding of a passed subprogram to its correct referencing environment?",
    "options": [
      "Ad hoc binding",
      "Deep binding",
      "Shallow binding",
      "Backwards binding"
    ],
    "answers": [
      3
    ],
    "ref": "Master MCQ Bank Ch. 9 #11 (p. 7)",
    "exams": [],
    "pdfAnswers": [
      3
    ],
    "finalAppearances": [
      "2024 PG Q9",
      "2021 PG Q9"
    ]
  },
  {
    "id": "m9-12",
    "chapter": "9",
    "stem": "In which of the following languages can users define overloaded subprograms?",
    "options": [
      "C",
      "C#",
      "C++",
      "Ada"
    ],
    "answers": [
      2,
      3
    ],
    "ref": "Master MCQ Bank Ch. 9 #12 (p. 7)",
    "exams": [],
    "pdfAnswers": [
      2,
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m9-13",
    "chapter": "9",
    "stem": "The generic subprograms of Ada are an example of which of the following forms of polymorphism?",
    "options": [
      "Ad hoc polymorphism",
      "Forward polymorphism",
      "Overloaded method polymorphism",
      "Parametric polymorphism"
    ],
    "answers": [
      3
    ],
    "ref": "Master MCQ Bank Ch. 9 #13 (p. 7)",
    "exams": [],
    "pdfAnswers": [
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m9-14",
    "chapter": "9",
    "stem": "Which of the following languages support generic subprograms?",
    "options": [
      "Ada",
      "C#",
      "C++",
      "Java"
    ],
    "answers": [
      0,
      2
    ],
    "ref": "Master MCQ Bank Ch. 9 #14 (p. 7)",
    "exams": [],
    "pdfAnswers": [
      0,
      2
    ],
    "finalAppearances": []
  },
  {
    "id": "m9-15",
    "chapter": "9",
    "stem": "Which of the following is a design issue for functions?",
    "options": [
      "Are side effects allowed?",
      "What is the maximum number of parameters?",
      "Are functions required to return values?",
      "What types of values can be returned?"
    ],
    "answers": [
      0,
      3
    ],
    "ref": "Master MCQ Bank Ch. 9 #15 (p. 8)",
    "exams": [],
    "pdfAnswers": [
      0,
      3
    ],
    "finalAppearances": [
      "2020 UG Q8"
    ]
  },
  {
    "id": "m9-16",
    "chapter": "9",
    "stem": "Which of the following languages support user-defined overloaded operators?",
    "options": [
      "C",
      "Java",
      "C++",
      "Ada"
    ],
    "answers": [
      2,
      3
    ],
    "ref": "Master MCQ Bank Ch. 9 #16 (p. 8)",
    "exams": [],
    "pdfAnswers": [
      2,
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m9-17",
    "chapter": "9",
    "stem": "Which of the following subprogram characteristics is/are violated by coroutines?",
    "options": [
      "Control always returns to the caller when the subprogram execution terminates",
      "Every subprogram has a single entry point",
      "The calling program unit is suspended during the execution of the called subprogram"
    ],
    "answers": [
      1
    ],
    "ref": "Master MCQ Bank Ch. 9 #17 (p. 8)",
    "exams": [],
    "pdfAnswers": [
      1
    ],
    "finalAppearances": [
      "2025 UG Q10"
    ]
  },
  {
    "id": "m10-1",
    "chapter": "10",
    "stem": "A static link points to",
    "options": [
      "The top of the activation record instance of an activation of the static parent",
      "Another static link in some activation record instance on the runtime stack",
      "The bottom of the activation record instance of an activation of the static parent",
      "The bottom of the activation record instance of the calling program unit"
    ],
    "answers": [
      2
    ],
    "ref": "Master MCQ Bank Ch. 10 #1 (p. 8)",
    "exams": [],
    "pdfAnswers": [
      2
    ],
    "finalAppearances": []
  },
  {
    "id": "m10-2",
    "chapter": "10",
    "stem": "A dynamic link points to",
    "options": [
      "The top of the activation record instance of the calling program unit",
      "The bottom of the activation record instance of the calling program unit",
      "The bottom of the activation record instance of an activation of the static parent",
      "Another dynamic link in some activation record instance on the runtime stack"
    ],
    "answers": [
      1
    ],
    "ref": "Master MCQ Bank Ch. 10 #2 (p. 8)",
    "exams": [],
    "pdfAnswers": [
      1
    ],
    "finalAppearances": [
      "2020 UG Q9"
    ]
  },
  {
    "id": "m10-3",
    "chapter": "10",
    "stem": "Nesting depth is the same as",
    "options": [
      "Static depth",
      "Static chain",
      "Chain offset",
      "Static offset"
    ],
    "answers": [
      2
    ],
    "ref": "Master MCQ Bank Ch. 10 #3 (p. 8)",
    "exams": [],
    "pdfAnswers": [
      2
    ],
    "finalAppearances": []
  },
  {
    "id": "m10-4",
    "chapter": "10",
    "stem": "In a static scoped language that uses static chaining as an implementation technique, references to non-local variables can be represented as",
    "options": [
      "Chain offset/Static depth",
      "Static chain length/Local offset",
      "Static depth/Local offset",
      "Chain offset/Local offset"
    ],
    "answers": [
      3
    ],
    "ref": "Master MCQ Bank Ch. 10 #4 (p. 8)",
    "exams": [],
    "pdfAnswers": [
      3
    ],
    "finalAppearances": [
      "2020 UG Q10",
      "2017 UG Q6"
    ]
  },
  {
    "id": "m10-5",
    "chapter": "10",
    "stem": "Which of the following are the two ways dynamic scoping can be implemented?",
    "options": [
      "Shallow access",
      "Shallow binding",
      "Deep access",
      "Deep binding"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "ref": "Master MCQ Bank Ch. 10 #5 (p. 8)",
    "exams": [],
    "keyNote": "The question asks for TWO implementation methods; the PDF highlights three choices. Review against deep access and shallow access.",
    "pdfAnswers": [
      0,
      1,
      2
    ],
    "finalAppearances": [
      "2021 PG Q10"
    ]
  },
  {
    "id": "m10-6",
    "chapter": "10",
    "stem": "A display is",
    "options": [
      "A window that displays the output of a debugger",
      "A stack of the static links in a program execution",
      "A display of all of the static scopes of a program",
      "A stack of the dynamic links in a program execution"
    ],
    "answers": [
      1
    ],
    "ref": "Master MCQ Bank Ch. 10 #6 (p. 8)",
    "exams": [],
    "pdfAnswers": [
      1
    ],
    "finalAppearances": []
  },
  {
    "id": "m10-7",
    "chapter": "10",
    "stem": "Which of the following are the two differences between the deep access method for non- local access in dynamic-scoped languages and the static chain method for static-scoped languages?",
    "options": [
      "The static chain method requires more time to access nonlocals",
      "The deep access method requires that variable names must be stored in the activation records",
      "The deep access method is directly related to the deep binding method",
      "With the static chain method, the length of the chain to be followed is statically known"
    ],
    "answers": [
      1,
      3
    ],
    "ref": "Master MCQ Bank Ch. 10 #7 (p. 8)",
    "exams": [],
    "pdfAnswers": [
      1,
      3
    ],
    "finalAppearances": [
      "2025 UG Q9"
    ]
  },
  {
    "id": "m10-8",
    "chapter": "10",
    "stem": "For the deep access method, which of the following are true?",
    "options": [
      "Accesses to nonlocal variables is slower than with the shallow access method",
      "Accesses to nonlocal variables is faster than with the shallow access method",
      "Subprogram linkage is faster than with the shallow access method",
      "Subprogram linkage is slower than with the shallow access method"
    ],
    "answers": [
      0,
      2
    ],
    "ref": "Master MCQ Bank Ch. 10 #8 (p. 9)",
    "exams": [],
    "pdfAnswers": [
      0,
      2
    ],
    "finalAppearances": []
  },
  {
    "id": "m11-1",
    "chapter": "11",
    "stem": "Which of the following languages does not support an encapsulation construct for a single data type and its operations?",
    "options": [
      "C++",
      "Java",
      "Ada 95",
      "C#"
    ],
    "answers": [
      2
    ],
    "ref": "Master MCQ Bank Ch. 11 #1 (p. 9)",
    "exams": [],
    "keyNote": "The PDF marks Ada 95 as lacking single-type encapsulation; Ada packages support ADTs. Treat this source key with caution.",
    "pdfAnswers": [
      2
    ],
    "finalAppearances": []
  },
  {
    "id": "m11-2",
    "chapter": "11",
    "stem": "The difference between an Ada private type and a limited private type is",
    "options": [
      "Limited private types do not allow access from static parents",
      "Limited private types do not allow public access",
      "Limited private types do not allow access from clients",
      "Limited private types do not have any built-in operations"
    ],
    "answers": [
      3
    ],
    "ref": "Master MCQ Bank Ch. 11 #2 (p. 9)",
    "exams": [],
    "keyNote": "The PDF highlights B, but the 29 Dec 2026 professor lecture explicitly states 'limited private' has NO built-in operations, which corresponds to D.",
    "pdfAnswers": [
      1
    ],
    "finalAppearances": [
      "2025 UG Q8"
    ]
  },
  {
    "id": "m11-3",
    "chapter": "11",
    "stem": "Which of the following languages do(es) not provide for destructors?",
    "options": [
      "C++",
      "Java",
      "Ada 95",
      "C#"
    ],
    "answers": [
      1,
      2,
      3
    ],
    "ref": "Master MCQ Bank Ch. 11 #3 (p. 9)",
    "exams": [],
    "pdfAnswers": [
      1,
      2,
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m11-4",
    "chapter": "11",
    "stem": "Which of the following is not a reason why accessors for data members are better than making them public?",
    "options": [
      "Accessors require less storage",
      "The implementation of the data member can be changed without affecting clients",
      "Read-only access can be specified",
      "Constraints can be included with setters"
    ],
    "answers": [
      0
    ],
    "ref": "Master MCQ Bank Ch. 11 #4 (p. 9)",
    "exams": [],
    "pdfAnswers": [
      0
    ],
    "finalAppearances": [
      "2025 UG Q6",
      "2024 PG Q1",
      "2021 PG Q1"
    ]
  },
  {
    "id": "m11-5",
    "chapter": "11",
    "stem": "Which of the following access modifiers are defined in C# but not in C++?",
    "options": [
      "private",
      "internal",
      "public",
      "protected"
    ],
    "answers": [
      1
    ],
    "ref": "Master MCQ Bank Ch. 11 #5 (p. 9)",
    "exams": [],
    "pdfAnswers": [
      1
    ],
    "finalAppearances": []
  },
  {
    "id": "m11-6",
    "chapter": "11",
    "stem": "Which of the following languages include parameterized abstract data types?",
    "options": [
      "C++",
      "Java",
      "Ada",
      "C#"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "ref": "Master MCQ Bank Ch. 11 #6 (p. 9)",
    "exams": [],
    "keyNote": "PDF highlights C++ and Ada. The professor's 29 Dec lecture explicitly includes C++, Ada, Java 5 and C# for parameterized ADTs.",
    "pdfAnswers": [
      0,
      2
    ],
    "finalAppearances": []
  },
  {
    "id": "m11-7",
    "chapter": "11",
    "stem": "Which of the following languages support(s) nested subprograms?",
    "options": [
      "C++",
      "Ada",
      "Fortran 95",
      "C#"
    ],
    "answers": [
      1,
      2
    ],
    "ref": "Master MCQ Bank Ch. 11 #7 (p. 9)",
    "exams": [],
    "pdfAnswers": [
      1,
      2
    ],
    "finalAppearances": []
  },
  {
    "id": "m11-8",
    "chapter": "11",
    "stem": "Which of the following languages support(s) packages as naming encapsulations?",
    "options": [
      "C++",
      "Java",
      "Ada",
      "C#"
    ],
    "answers": [
      1,
      2
    ],
    "ref": "Master MCQ Bank Ch. 11 #8 (p. 9)",
    "exams": [],
    "pdfAnswers": [
      1,
      2
    ],
    "finalAppearances": [
      "2021 PG Q2"
    ]
  },
  {
    "id": "m11-9",
    "chapter": "11",
    "stem": "Which of the following are kinds of Ada packages?",
    "options": [
      "Procedure packages",
      "Private packages",
      "Specification packages",
      "Body packages"
    ],
    "answers": [
      2,
      3
    ],
    "ref": "Master MCQ Bank Ch. 11 #9 (p. 9)",
    "exams": [],
    "pdfAnswers": [
      2,
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m11-10",
    "chapter": "11",
    "stem": "In which of the following languages are all objects created on the heap?",
    "options": [
      "C ++",
      "Java",
      "Ada",
      "C#"
    ],
    "answers": [
      1,
      3
    ],
    "ref": "Master MCQ Bank Ch. 11 #10 (p. 9)",
    "exams": [],
    "keyNote": "PDF highlights C++, Java and Ada. C++ and Ada also allow non-heap objects; the professor's lecture explicitly contrasts this with Java/C# heap-only instances.",
    "pdfAnswers": [
      0,
      1,
      2
    ],
    "finalAppearances": []
  },
  {
    "id": "m11-11",
    "chapter": "11",
    "stem": "In which of the following languages can a method be defined outside the class in which its object is defined?",
    "options": [
      "C++",
      "Java",
      "Ada",
      "C#"
    ],
    "answers": [
      0
    ],
    "ref": "Master MCQ Bank Ch. 11 #11 (p. 9)",
    "exams": [],
    "pdfAnswers": [
      0
    ],
    "finalAppearances": []
  },
  {
    "id": "m11-12",
    "chapter": "11",
    "stem": "Which of the following visibility constraints cannot be specified, either implicitly or explicitly, in Ada?",
    "options": [
      "private",
      "internal",
      "public",
      "protected"
    ],
    "answers": [
      1,
      3
    ],
    "ref": "Master MCQ Bank Ch. 11 #12 (p. 10)",
    "exams": [],
    "pdfAnswers": [
      1,
      3
    ],
    "finalAppearances": []
  },
  {
    "id": "m11-13",
    "chapter": "11",
    "stem": "Which of the following languages use header files for interfaces to library files?",
    "options": [
      "C",
      "Ada",
      "Java",
      "C++"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "ref": "Master MCQ Bank Ch. 11 #13 (p. 10)",
    "exams": [],
    "pdfAnswers": [
      0,
      1,
      3
    ],
    "finalAppearances": []
  }
];
