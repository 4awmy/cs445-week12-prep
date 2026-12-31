// 44 in-scope historical MCQ appearances. 2025 key checked against handwritten model answer; remaining sources explicitly labelled.
const FINAL_EXAM_MCQ_PAPERS = {
  "2025-UG": {
    "name": "January 2025 · Undergraduate",
    "label": "16 Jan 2025 · CS445",
    "questions": [
      {
        "id": "final-2025-UG-1",
        "paper": "2025-UG",
        "number": 1,
        "chapter": "5",
        "stem": "Which of the following is not a category of scalar variables defined by their lifetimes?",
        "options": [
          "Stack dynamic",
          "Static",
          "Explicit heap dynamic",
          "Explicit stack dynamic"
        ],
        "answers": [
          3
        ],
        "ref": "January 2025 CS445 final · Q1 #1 · Model answer p. 1",
        "keyNote": "",
        "answerSource": "2025 handwritten model answer",
        "bankId": "m5-8",
        "masterPdfAnswers": [
          3
        ],
        "variant": false
      },
      {
        "id": "final-2025-UG-2",
        "paper": "2025-UG",
        "number": 2,
        "chapter": "5",
        "stem": "Which of the following languages has readonly named constants?",
        "options": [
          "C",
          "C#",
          "Java",
          "Ada"
        ],
        "answers": [
          1
        ],
        "ref": "January 2025 CS445 final · Q1 #2 · Model answer p. 1",
        "keyNote": "",
        "answerSource": "2025 handwritten model answer",
        "bankId": "m5-13",
        "masterPdfAnswers": [
          1
        ],
        "variant": false
      },
      {
        "id": "final-2025-UG-3",
        "paper": "2025-UG",
        "number": 3,
        "chapter": "6",
        "stem": "Which of the following is not a primary design issue for pointers?",
        "options": [
          "Can pointers point to other pointers?",
          "What is the lifetime of a heap-dynamic variable?",
          "Should the language support pointer types, reference types, or both?",
          "Are pointers restricted as to the type of value to which they can point?"
        ],
        "answers": [
          0
        ],
        "ref": "January 2025 CS445 final · Q1 #3 · Model answer p. 1",
        "keyNote": "",
        "answerSource": "2025 handwritten model answer",
        "bankId": "m6-14",
        "masterPdfAnswers": [
          0
        ],
        "variant": false
      },
      {
        "id": "final-2025-UG-4",
        "paper": "2025-UG",
        "number": 4,
        "chapter": "9",
        "stem": "Which of the following is not a disadvantage of stack-dynamic locals in subprograms?",
        "options": [
          "The cost of allocation, initialization, and deallocation",
          "Accesses must be indirect",
          "Subprograms can be recursive",
          "Subprograms cannot be history sensitive"
        ],
        "answers": [
          2
        ],
        "ref": "January 2025 CS445 final · Q1 #4 · Model answer p. 2",
        "keyNote": "",
        "answerSource": "2025 handwritten model answer",
        "bankId": "m9-4",
        "masterPdfAnswers": [
          2
        ],
        "variant": false
      },
      {
        "id": "final-2025-UG-5",
        "paper": "2025-UG",
        "number": 5,
        "chapter": "8",
        "stem": "Which of the following languages have a predefined loop statement that is controlled by a data structure?",
        "options": [
          "C++",
          "C#",
          "Java",
          "Perl"
        ],
        "answers": [
          1,
          3
        ],
        "ref": "January 2025 CS445 final · Q1 #5 · Model answer p. 2",
        "keyNote": "",
        "answerSource": "2025 handwritten model answer",
        "bankId": "m8-9",
        "masterPdfAnswers": [
          1,
          3
        ],
        "variant": false
      },
      {
        "id": "final-2025-UG-6",
        "paper": "2025-UG",
        "number": 6,
        "chapter": "11",
        "stem": "Which of the following is not a reason why accessors for data members are better than making them public?",
        "options": [
          "Constraints can be included with setters",
          "Accessors require less storage",
          "The implementation of the data member can be changed without affecting clients",
          "Read-only access can be specified"
        ],
        "answers": [
          1
        ],
        "ref": "January 2025 CS445 final · Q1 #6 · Model answer p. 2",
        "keyNote": "",
        "answerSource": "2025 handwritten model answer",
        "bankId": "m11-4",
        "masterPdfAnswers": [
          1
        ],
        "variant": false
      },
      {
        "id": "final-2025-UG-7",
        "paper": "2025-UG",
        "number": 7,
        "chapter": "8",
        "stem": "Which of the following is not a primary design issue for counter-controlled loops?",
        "options": [
          "What are the type and scope of the loop variable?",
          "Should the loop parameters be evaluated only once, or once for every iteration?",
          "What is the maximum depth to which counter-controlled loops can be nested?",
          "What value does the loop variable have at loop termination?"
        ],
        "answers": [
          2
        ],
        "ref": "January 2025 CS445 final · Q1 #7 · Model answer p. 2",
        "keyNote": "",
        "answerSource": "2025 handwritten model answer",
        "bankId": "m8-6",
        "masterPdfAnswers": [
          2
        ],
        "variant": false
      },
      {
        "id": "final-2025-UG-8",
        "paper": "2025-UG",
        "number": 8,
        "chapter": "11",
        "stem": "The difference between an Ada private type and a limited private type is",
        "options": [
          "Limited private types do not allow access from clients",
          "Limited private types do not allow access from static parents",
          "Limited private types do not allow public access",
          "Limited private types do not have any built-in operations"
        ],
        "answers": [
          2
        ],
        "ref": "January 2025 CS445 final · Q1 #8 · Model answer p. 3",
        "keyNote": "The Master Bank marks B (no public access). The handwritten January 2025 model answer also marks that text. The 29 Dec lecture instead describes the absence of built-in operations (D); distinguish the two sources.",
        "answerSource": "2025 handwritten model answer",
        "bankId": "m11-2",
        "masterPdfAnswers": [
          2
        ],
        "variant": false
      },
      {
        "id": "final-2025-UG-9",
        "paper": "2025-UG",
        "number": 9,
        "chapter": "10",
        "stem": "Which of the following are the two differences between the deep access method for non- local access in dynamic-scoped languages and the static chain method for static-scoped languages?",
        "options": [
          "The deep access method requires that variable names must be stored in the activation records",
          "The deep access method is directly related to the deep binding method",
          "The static chain method requires more time to access nonlocals",
          "With the static chain method, the length of the chain to be followed is statically known"
        ],
        "answers": [
          0,
          3
        ],
        "ref": "January 2025 CS445 final · Q1 #9 · Model answer p. 3",
        "keyNote": "",
        "answerSource": "2025 handwritten model answer",
        "bankId": "m10-7",
        "masterPdfAnswers": [
          0,
          3
        ],
        "variant": false
      },
      {
        "id": "final-2025-UG-10",
        "paper": "2025-UG",
        "number": 10,
        "chapter": "9",
        "stem": "Which of the following subprogram characteristics is/are violated by coroutines?",
        "options": [
          "The calling program unit is suspended during the execution of the called subprogram",
          "Control always returns to the caller when the subprogram execution terminates",
          "Every subprogram has a single entry point"
        ],
        "answers": [
          2
        ],
        "ref": "January 2025 CS445 final · Q1 #10 · Model answer p. 3",
        "keyNote": "",
        "answerSource": "2025 handwritten model answer",
        "bankId": "m9-17",
        "masterPdfAnswers": [
          2
        ],
        "variant": false
      }
    ]
  },
  "2020-UG": {
    "name": "June 2020 · Undergraduate",
    "label": "10 Jun 2020 · CS445",
    "questions": [
      {
        "id": "final-2020-UG-1",
        "paper": "2020-UG",
        "number": 1,
        "chapter": "6",
        "stem": "Which of the following are disadvantages of decimal types?",
        "options": [
          "Their representation in memory is wasteful",
          "They can represent quantities of money exactly",
          "The decimal point must be implied",
          "Their range of values is restricted"
        ],
        "answers": [
          0,
          3
        ],
        "ref": "2020 Jun CS445 Q1 #1 · Master MCQ Bank Ch. 6 #2 (p. 4)",
        "keyNote": "",
        "bankId": "m6-2",
        "masterPdfAnswers": [
          0,
          3
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2020-UG-2",
        "paper": "2020-UG",
        "number": 2,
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
        "ref": "2020 Jun CS445 Q1 #2 · Master MCQ Bank Ch. 6 #6 (p. 4)",
        "keyNote": "",
        "bankId": "m6-6",
        "masterPdfAnswers": [
          2
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2020-UG-3",
        "paper": "2020-UG",
        "number": 3,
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
        "ref": "2020 Jun CS445 Q1 #3 · Master MCQ Bank Ch. 6 #9 (p. 4)",
        "keyNote": "",
        "bankId": "m6-9",
        "masterPdfAnswers": [
          2
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2020-UG-4",
        "paper": "2020-UG",
        "number": 4,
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
        "ref": "2020 Jun CS445 Q1 #4 · Master MCQ Bank Ch. 7 #1 (p. 5)",
        "keyNote": "",
        "bankId": "m7-1",
        "masterPdfAnswers": [
          0
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2020-UG-5",
        "paper": "2020-UG",
        "number": 5,
        "chapter": "7",
        "stem": "Which of the following operations can cause a functional side effect?",
        "options": [
          "Change of a two-way parameter",
          "Addition",
          "Change in a global variable",
          "Conditional expressions"
        ],
        "answers": [
          0,
          2
        ],
        "ref": "2020 Jun CS445 Q1 #5 · Master MCQ Bank Ch. 7 #4 (p. 5)",
        "keyNote": "",
        "bankId": "m7-4",
        "masterPdfAnswers": [
          0,
          2
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2020-UG-6",
        "paper": "2020-UG",
        "number": 6,
        "chapter": "9",
        "stem": "Which of the following is not a semantic model for parameter passing?",
        "options": [
          "In mode",
          "Inout mode",
          "Out mode",
          "Pass by reference"
        ],
        "answers": [
          3
        ],
        "ref": "2020 Jun CS445 Q1 #6 · Original final scan",
        "keyNote": "Implementation mechanism (reference) is not a semantic mode (in/inout/out). On 2014 paper, the option set differs; check its original scan.",
        "bankId": "m9-6",
        "masterPdfAnswers": [
          3
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2020-UG-7",
        "paper": "2020-UG",
        "number": 7,
        "chapter": "9",
        "stem": "Which of the following support only one-way parameter passing?",
        "options": [
          "Pass by reference",
          "Pass by value",
          "Pass by value result",
          "Pass by result"
        ],
        "answers": [
          1,
          3
        ],
        "ref": "2020 Jun CS445 Q1 #7 · Original final scan",
        "keyNote": "",
        "bankId": "m9-7",
        "masterPdfAnswers": [
          1,
          3
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2020-UG-8",
        "paper": "2020-UG",
        "number": 8,
        "chapter": "9",
        "stem": "Which of the following is a design issue for functions?",
        "options": [
          "Are side effects allowed?",
          "What types of values can be returned?",
          "What is the maximum number of parameters?",
          "Are functions required to return values?"
        ],
        "answers": [
          0,
          1
        ],
        "ref": "2020 Jun CS445 Q1 #8 · Original final scan",
        "keyNote": "",
        "bankId": "m9-15",
        "masterPdfAnswers": [
          0,
          1
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2020-UG-9",
        "paper": "2020-UG",
        "number": 9,
        "chapter": "10",
        "stem": "A dynamic link points to",
        "options": [
          "The bottom of the activation record instance of an activation of the static parent",
          "Another dynamic link in some activation record instance on the runtime stack",
          "The bottom of the activation record instance of the calling program unit",
          "The top of the activation record instance of the calling program unit"
        ],
        "answers": [
          2
        ],
        "ref": "2020 Jun CS445 Q1 #9 · Original final scan",
        "keyNote": "",
        "bankId": "m10-2",
        "masterPdfAnswers": [
          2
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2020-UG-10",
        "paper": "2020-UG",
        "number": 10,
        "chapter": "10",
        "stem": "In a static scoped language that uses static chaining as an implementation technique, references to non-local variables can be represented as",
        "options": [
          "Static depth/Local offset",
          "Chain offset/Local offset",
          "Static chain length/Local offset",
          "Chain offset/Static depth"
        ],
        "answers": [
          1
        ],
        "ref": "2020 Jun CS445 Q1 #10 · Original final scan",
        "keyNote": "",
        "bankId": "m10-4",
        "masterPdfAnswers": [
          1
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      }
    ]
  },
  "2017-UG": {
    "name": "January 2017 · Undergraduate",
    "label": "19 Jan 2017 · CS345",
    "questions": [
      {
        "id": "final-2017-UG-1",
        "paper": "2017-UG",
        "number": 1,
        "chapter": "7",
        "stem": "Which of the following languages allow conditional targets on assignment statements?",
        "options": [
          "Java",
          "Ada",
          "C++",
          "Perl"
        ],
        "answers": [
          3
        ],
        "ref": "2017 Jan CS345 Q1 #1 · Original final scan",
        "keyNote": "Original final confirms Perl as valid conditional assignment target. The Master Bank has a different answer key and different options; use this actual past-paper answer.",
        "bankId": "m7-8",
        "masterPdfAnswers": null,
        "answerSource": "Past-paper variant · reconstructed key (no official model answer available)",
        "variant": true
      },
      {
        "id": "final-2017-UG-2",
        "paper": "2017-UG",
        "number": 2,
        "chapter": "7",
        "stem": "Which of the following statements are true?",
        "options": [
          "A widening conversion is always safe",
          "A narrowing conversion is always safe",
          "User-defined operator overloading can aid readability",
          "User-defined operator overloading can be detrimental to readability"
        ],
        "answers": [
          0,
          3
        ],
        "ref": "2017 Jan CS345 Q1 #2 · Master MCQ Bank Ch. 7 #5 (p. 5)",
        "keyNote": "2017 final options C and D are the two accepted concepts; the generic bank uses different wording and its marked key is disputed. Earlier scan annotations/reconstructed key differed; grading here follows the Master Bank PDF. The PDF marks B and D. User-defined overloading can also aid readability in some contexts; compare the source with the 2017 variant.",
        "bankId": "m7-5",
        "masterPdfAnswers": [
          0,
          3
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2017-UG-3",
        "paper": "2017-UG",
        "number": 3,
        "chapter": "8",
        "stem": "Which of the following languages does not use braces to form compound statements?",
        "options": [
          "Java",
          "Ada",
          "C++",
          "PHP"
        ],
        "answers": [
          1
        ],
        "ref": "2017 Jan CS345 Q1 #3 · Master MCQ Bank Ch. 8 #2 (p. 6)",
        "keyNote": "",
        "bankId": "m8-2",
        "masterPdfAnswers": [
          1
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2017-UG-4",
        "paper": "2017-UG",
        "number": 4,
        "chapter": "7",
        "stem": "Which of the following is not a primary design issue for arithmetic expressions?",
        "options": [
          "Should array elements be allowed to be operands?",
          "What is the order of operand evaluation?",
          "What are the operator associativity rules?",
          "Does the language allow user-defined operator overloading?"
        ],
        "answers": [
          0
        ],
        "ref": "2017 Jan CS345 Q1 #4 · Master MCQ Bank Ch. 7 #1 (p. 5)",
        "keyNote": "",
        "bankId": "m7-1",
        "masterPdfAnswers": [
          0
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2017-UG-5",
        "paper": "2017-UG",
        "number": 5,
        "chapter": "7",
        "stem": "Which of the following operations can cause a functional side effect?",
        "options": [
          "Change of a two-way parameter",
          "Addition",
          "Change in a global variable",
          "Conditional expressions"
        ],
        "answers": [
          0,
          2
        ],
        "ref": "2017 Jan CS345 Q1 #5 · Master MCQ Bank Ch. 7 #4 (p. 5)",
        "keyNote": "",
        "bankId": "m7-4",
        "masterPdfAnswers": [
          0,
          2
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2017-UG-6",
        "paper": "2017-UG",
        "number": 6,
        "chapter": "10",
        "stem": "In a static scoped language that uses static chaining as an implementation technique, references to non-local variables can be represented as",
        "options": [
          "Static depth/Local offset",
          "Chain offset/Local offset",
          "Static chain length/Local offset",
          "Chain offset/Static depth"
        ],
        "answers": [
          1
        ],
        "ref": "2017 Jan CS345 Q1 #6 · Original final scan",
        "keyNote": "",
        "bankId": "m10-4",
        "masterPdfAnswers": [
          1
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2017-UG-7",
        "paper": "2017-UG",
        "number": 7,
        "chapter": "7",
        "stem": "Which of the following operators is usually right associative?",
        "options": [
          "Binary +",
          "Unary ++",
          "Unary +",
          "Binary *"
        ],
        "answers": [
          1,
          2
        ],
        "ref": "2017 Jan CS345 Q1 #7 · Master MCQ Bank Ch. 7 #3 (p. 5)",
        "keyNote": "",
        "bankId": "m7-3",
        "masterPdfAnswers": null,
        "answerSource": "Past-paper variant · reconstructed key (no official model answer available)",
        "variant": true
      },
      {
        "id": "final-2017-UG-8",
        "paper": "2017-UG",
        "number": 8,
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
        "ref": "2017 Jan CS345 Q1 #8 · Master MCQ Bank Ch. 9 #4 (p. 7)",
        "keyNote": "",
        "bankId": "m9-4",
        "masterPdfAnswers": [
          1
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2017-UG-9",
        "paper": "2017-UG",
        "number": 9,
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
        "ref": "2017 Jan CS345 Q1 #9 · Master MCQ Bank Ch. 5 #8 (p. 3)",
        "keyNote": "",
        "bankId": "m5-8",
        "masterPdfAnswers": [
          0
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2017-UG-10",
        "paper": "2017-UG",
        "number": 10,
        "chapter": "9",
        "stem": "Which of the following is not a semantic model for parameter passing?",
        "options": [
          "In mode",
          "Inout mode",
          "Out mode",
          "Pass by reference"
        ],
        "answers": [
          3
        ],
        "ref": "2017 Jan CS345 Q1 #10 · Original final scan",
        "keyNote": "Implementation mechanism (reference) is not a semantic mode (in/inout/out). On 2014 paper, the option set differs; check its original scan.",
        "bankId": "m9-6",
        "masterPdfAnswers": [
          3
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      }
    ]
  },
  "2024-PG": {
    "name": "January 2024 · Postgraduate (in scope)",
    "label": "21 Jan 2024 · CS703",
    "questions": [
      {
        "id": "final-2024-PG-1",
        "paper": "2024-PG",
        "number": 1,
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
        "ref": "2024 Jan CS703 Q1 #1 · Master MCQ Bank Ch. 11 #4 (p. 9)",
        "keyNote": "",
        "bankId": "m11-4",
        "masterPdfAnswers": [
          0
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2024-PG-2",
        "paper": "2024-PG",
        "number": 2,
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
        "ref": "2024 Jan CS703 Q1 #2 · Master MCQ Bank Ch. 8 #6 (p. 6)",
        "keyNote": "",
        "bankId": "m8-6",
        "masterPdfAnswers": [
          1
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2024-PG-8",
        "paper": "2024-PG",
        "number": 8,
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
        "ref": "2024 Jan CS703 Q1 #8 · Master MCQ Bank Ch. 9 #3 (p. 7)",
        "keyNote": "",
        "bankId": "m9-3",
        "masterPdfAnswers": [
          3
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2024-PG-9",
        "paper": "2024-PG",
        "number": 9,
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
        "ref": "2024 Jan CS703 Q1 #9 · Master MCQ Bank Ch. 9 #11 (p. 7)",
        "keyNote": "",
        "bankId": "m9-11",
        "masterPdfAnswers": [
          3
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2024-PG-10",
        "paper": "2024-PG",
        "number": 10,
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
        "ref": "2024 Jan CS703 Q1 #10 · Master MCQ Bank Ch. 8 #2 (p. 6)",
        "keyNote": "",
        "bankId": "m8-2",
        "masterPdfAnswers": [
          3
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      }
    ]
  },
  "2021-PG": {
    "name": "January 2021 · Postgraduate (in scope)",
    "label": "26 Jan 2021 · CS703",
    "questions": [
      {
        "id": "final-2021-PG-1",
        "paper": "2021-PG",
        "number": 1,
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
        "ref": "2021 Jan CS703 Q1 #1 · Master MCQ Bank Ch. 11 #4 (p. 9)",
        "keyNote": "",
        "bankId": "m11-4",
        "masterPdfAnswers": [
          0
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2021-PG-2",
        "paper": "2021-PG",
        "number": 2,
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
        "ref": "2021 Jan CS703 Q1 #2 · Master MCQ Bank Ch. 11 #8 (p. 9)",
        "keyNote": "",
        "bankId": "m11-8",
        "masterPdfAnswers": [
          1,
          2
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2021-PG-8",
        "paper": "2021-PG",
        "number": 8,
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
        "ref": "2021 Jan CS703 Q1 #8 · Master MCQ Bank Ch. 9 #3 (p. 7)",
        "keyNote": "",
        "bankId": "m9-3",
        "masterPdfAnswers": [
          3
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2021-PG-9",
        "paper": "2021-PG",
        "number": 9,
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
        "ref": "2021 Jan CS703 Q1 #9 · Master MCQ Bank Ch. 9 #11 (p. 7)",
        "keyNote": "",
        "bankId": "m9-11",
        "masterPdfAnswers": [
          3
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2021-PG-10",
        "paper": "2021-PG",
        "number": 10,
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
          2
        ],
        "ref": "2021 Jan CS703 Q1 #10 · Master MCQ Bank Ch. 10 #5 (p. 8)",
        "keyNote": "Two dynamic scoping implementations are shallow access and deep access. Source Master Bank highlighted shallow binding too, which is a different referencing-environment binding strategy. The PDF marks only Shallow access and Deep access (A, C); shallow binding is not an implementation method.",
        "bankId": "m10-5",
        "masterPdfAnswers": [
          0,
          2
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      }
    ]
  },
  "2014-PG": {
    "name": "January 2014 · Postgraduate (partial scan)",
    "label": "11 Jan 2014 · CS703",
    "questions": [
      {
        "id": "final-2014-PG-1",
        "paper": "2014-PG",
        "number": 1,
        "chapter": "6",
        "stem": "Which of the following is not a string length option for character string types?",
        "options": [
          "Limited dynamic length",
          "Dynamic length",
          "All strings are of a single fixed length",
          "Static length"
        ],
        "answers": [
          2
        ],
        "ref": "January 2014 CS703 partial final · Q2 #1 · PDF p. 5",
        "keyNote": "",
        "bankId": "m6-6",
        "masterPdfAnswers": [
          2
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2014-PG-2",
        "paper": "2014-PG",
        "number": 2,
        "chapter": "6",
        "stem": "Which of the following is not a primary design issue for pointers?",
        "options": [
          "Can pointers point to other pointers?",
          "Are pointers restricted as to the type of value to which they can point?",
          "What is the lifetime of a heap-dynamic variable?",
          "Should the language support pointer types, reference types, or both?"
        ],
        "answers": [
          0
        ],
        "ref": "January 2014 CS703 partial final · Q2 #2 · PDF p. 5",
        "keyNote": "2014 printed MCQ is NOT primary design issue. The scan displays handwritten ticks that are not necessarily the official correct key; the bank considers 'Can pointers point to other pointers?' the non-design issue.",
        "bankId": "m6-14",
        "masterPdfAnswers": [
          0
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2014-PG-3",
        "paper": "2014-PG",
        "number": 3,
        "chapter": "7",
        "stem": "Which of the following languages always does short-circuit evaluation of Boolean expressions?",
        "options": [
          "Java",
          "Ada",
          "C",
          "C++"
        ],
        "answers": [
          1,
          2,
          3
        ],
        "ref": "January 2014 CS703 partial final · Q2 #3 · PDF p. 5",
        "keyNote": "2014 scan has checks on Java, C and C++; original Master Bank answer highlights different choices. Review source and language-specific operators. Earlier scan annotations/reconstructed key differed; grading here follows the Master Bank PDF. The PDF marks C++, C and Ada. Java also short-circuits &&/||; Ada short-circuit forms are and then/or else. The 2014 scan uses a different marked combination.",
        "bankId": "m7-7",
        "masterPdfAnswers": [
          1,
          2,
          3
        ],
        "answerSource": "Master Bank PDF · matched by answer text",
        "variant": false
      },
      {
        "id": "final-2014-PG-4",
        "paper": "2014-PG",
        "number": 4,
        "chapter": "9",
        "stem": "Which of the following is not a semantic model for parameter passing?",
        "options": [
          "Pass by value result",
          "Inout mode",
          "Pass by value"
        ],
        "answers": [
          0,
          2
        ],
        "ref": "January 2014 CS703 partial final · Q2 #4 · PDF p. 5",
        "keyNote": "Source scan has 3 choices, with A and C checked; both denote mechanisms rather than inout semantic mode.",
        "bankId": "m9-6",
        "masterPdfAnswers": null,
        "answerSource": "Past-paper variant · reconstructed key (no official model answer available)",
        "variant": true
      }
    ]
  }
};
