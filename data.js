// CS445 / CCS4306 Week 12 Complete Dataset
// Exact original Master MCQ Bank keys (Ch. 6b, 7, 8, 9) + 2021A/2021B/2024 Dec Past Exams + 11 Give an Example prompts

const MCQ_BANK = [
  // ==================== CH 6B (6 Qs) ====================
  {
    id: "6b-1",
    chapter: "6b",
    stem: "Which of the following is NOT a primary design issue for pointers?",
    invertedStem: "Which of the following ARE primary design issues for pointers?",
    options: [
      "Are pointers restricted as to the type of value to which they can point?",
      "What is the lifetime of a heap-dynamic variable?",
      "Can pointers point to other pointers?",
      "Should the language support pointer types, reference types, or both?"
    ],
    answers: [2],
    exams: [],
    ref: "Master Bank Ch. 6 #14"
  },
  {
    id: "6b-2",
    chapter: "6b",
    stem: "In which of the following languages can dangling pointers or references be created?",
    invertedStem: "In which of the following languages can dangling pointers or references NOT be created?",
    options: ["Java", "C++", "Ada", "C"],
    answers: [1, 2, 3],
    exams: [],
    ref: "Master Bank Ch. 6 #15"
  },
  {
    id: "6b-3",
    chapter: "6b",
    stem: "A dangling pointer occurs when:",
    options: [
      "Memory is leaked",
      "A pointer points to deallocated memory",
      "A pointer is uninitialized",
      "Pointer arithmetic is used"
    ],
    answers: [1],
    exams: [],
    ref: "Ch. 6 Sheet #17"
  },
  {
    id: "6b-4",
    chapter: "6b",
    stem: "Reference types in Java:",
    options: [
      "Support pointer arithmetic",
      "Are equivalent to C pointers",
      "Cannot be null",
      "Refer to objects indirectly"
    ],
    answers: [3],
    exams: [],
    ref: "Ch. 6 Sheet #18"
  },
  {
    id: "6b-5",
    chapter: "6b",
    stem: "Strong typing means:",
    options: [
      "All type errors are detected",
      "Types are always implicit",
      "Coercions are unrestricted",
      "Variables can change types"
    ],
    answers: [0],
    exams: [],
    ref: "Ch. 6 Sheet #19"
  },
  {
    id: "6b-6",
    chapter: "6b",
    stem: "Name type equivalence requires:",
    options: [
      "Identical structure",
      "Same type name",
      "Subrange compatibility",
      "Dynamic allocation"
    ],
    answers: [1],
    exams: [],
    ref: "Ch. 6 Sheet #20"
  },

  // ==================== CH 7 (8 Qs) ====================
  {
    id: "7-1",
    chapter: "7",
    stem: "Which of the following is NOT a primary design issue for arithmetic expressions?",
    invertedStem: "Which of the following ARE primary design issues for arithmetic expressions?",
    options: [
      "Should array elements be allowed to be operands?",
      "Does the language allow user-defined operator overloading?",
      "What is the order of operand evaluation?",
      "What are the operator associativity rules?"
    ],
    answers: [0],
    exams: ["2021B Q1"],
    ref: "Master Bank Ch. 7 #1"
  },
  {
    id: "7-2",
    chapter: "7",
    stem: "The semantics of an arithmetic expression are determined by which of the following?",
    invertedStem: "Which of the following do NOT determine the semantics of an arithmetic expression?",
    options: [
      "Operator precedence",
      "Whether the language includes pointers or references or both",
      "Operator associativity",
      "The number of different integer data types in the language"
    ],
    answers: [0, 2],
    exams: ["2021A Q1"],
    ref: "Master Bank Ch. 7 #2"
  },
  {
    id: "7-3",
    chapter: "7",
    stem: "Which of the following operators is usually right associative?",
    invertedStem: "Which of the following operators is usually left associative (NOT right associative)?",
    options: ["*", "Binary +", "Unary +", "++"],
    answers: [2, 3],
    exams: [],
    ref: "Master Bank Ch. 7 #3"
  },
  {
    id: "7-4",
    chapter: "7",
    stem: "Which of the following operations can cause a functional side effect?",
    invertedStem: "Which of the following operations do NOT cause a functional side effect?",
    options: [
      "Change in a global variable",
      "Conditional expressions",
      "Change of a two-way parameter",
      "Addition"
    ],
    answers: [0, 2],
    exams: ["2021B Q2"],
    ref: "Master Bank Ch. 7 #4"
  },
  {
    id: "7-5",
    chapter: "7",
    stem: "Which of the following statements are true?",
    options: [
      "User-defined operator overloading can aid readability",
      "User-defined operator overloading can be detrimental to readability",
      "A narrowing conversion is always safe",
      "A widening conversion is always safe"
    ],
    answers: [1, 3],
    exams: ["2024 Q2", "2021A Q2"],
    ref: "Master Bank Ch. 7 #5"
  },
  {
    id: "7-6",
    chapter: "7",
    stem: "Which of the following languages uses the fewest number of coercions in arithmetic expressions?",
    options: ["Java", "C++", "C", "Ada"],
    answers: [3],
    exams: ["2024 Q1", "2021A Q3"],
    ref: "Master Bank Ch. 7 #6"
  },
  {
    id: "7-7",
    chapter: "7",
    stem: "Which of the following languages always does short-circuit evaluation of Boolean expressions?",
    options: ["Java", "C++", "C", "Ada"],
    answers: [1, 2, 3],
    exams: [],
    ref: "Master Bank Ch. 7 #7 (Original Key)"
  },
  {
    id: "7-8",
    chapter: "7",
    stem: "Which of the following languages allow conditional targets on assignment statements?",
    options: ["Java", "C#", "C", "Ada"],
    answers: [0, 1],
    exams: [],
    ref: "Master Bank Ch. 7 #8 (Original Key)"
  },

  // ==================== CH 8 (10 Qs) ====================
  {
    id: "8-1",
    chapter: "8",
    stem: "Which of the following is NOT a primary design issue for two-way selectors?",
    invertedStem: "Which of the following ARE primary design issues for two-way selectors?",
    options: [
      "How are the then and else clauses specified?",
      "How should the meaning of nested selectors be specified?",
      "What is the form and type of the expression that controls the selection?",
      "Is the else clause optional, or is it required?"
    ],
    answers: [3],
    exams: [],
    ref: "Master Bank Ch. 8 #1"
  },
  {
    id: "8-2",
    chapter: "8",
    stem: "Which of the following languages does NOT use braces to form compound statements?",
    invertedStem: "Which of the following languages DO use braces to form compound statements?",
    options: ["PHP", "Java", "C++", "Ada"],
    answers: [3],
    exams: ["2021B Q5"],
    ref: "Master Bank Ch. 8 #2"
  },
  {
    id: "8-3",
    chapter: "8",
    stem: "Which of the following languages does NOT use a static semantics rule to specify the if construct to which an else clause belongs when the clause follows a nested if?",
    invertedStem: "Which of the following languages DO use a static semantics rule to specify the if construct to which an else clause belongs when the clause follows a nested if?",
    options: ["Perl", "Java", "C++", "Ada"],
    answers: [3],
    exams: ["2024 Q3", "2021B Q6"],
    ref: "Master Bank Ch. 8 #3"
  },
  {
    id: "8-4",
    chapter: "8",
    stem: "Which of the following is NOT a design issue for multiple selection statements?",
    invertedStem: "Which of the following ARE design issues for multiple selection statements?",
    options: [
      "What is the form and type of the expression that controls the selection?",
      "What is the maximum number of selections that can be included in the construct?",
      "Is execution flow through the structure restricted to include just a single selectable segment?",
      "How should unrepresented selector expression values be handled, if at all?"
    ],
    answers: [1],
    exams: [],
    ref: "Master Bank Ch. 8 #4"
  },
  {
    id: "8-5",
    chapter: "8",
    stem: "Which of the following languages has a switch statement that has different static semantic rules than those of the others?",
    options: ["C#", "Java", "C++", "C"],
    answers: [0],
    exams: ["2021A Q4", "2021B Q7"],
    ref: "Master Bank Ch. 8 #5"
  },
  {
    id: "8-6",
    chapter: "8",
    stem: "Which of the following is NOT a primary design issue for counter-controlled loops?",
    invertedStem: "Which of the following ARE primary design issues for counter-controlled loops?",
    options: [
      "What value does the loop variable have at loop termination?",
      "What is the maximum depth to which counter-controlled loops can be nested?",
      "Should the loop parameters be evaluated only once, or once for every iteration?",
      "What are the type and scope of the loop variable?"
    ],
    answers: [1],
    exams: ["2021A Q5"],
    ref: "Master Bank Ch. 8 #6"
  },
  {
    id: "8-7",
    chapter: "8",
    stem: "Which of the following languages does NOT have a counter-controlled loop statement that uses the for special word?",
    invertedStem: "Which of the following languages HAVE a counter-controlled loop statement that uses the for special word?",
    options: ["C#", "Java", "Ada", "Fortran 95"],
    answers: [3],
    exams: ["2024 Q4"],
    ref: "Master Bank Ch. 8 #7"
  },
  {
    id: "8-8",
    chapter: "8",
    stem: "Which of the following languages require the control expression of its counter-controlled looping statement to be of boolean type?",
    invertedStem: "Which of the following languages do NOT require the control expression of its counter-controlled looping statement to be of boolean type?",
    options: ["C#", "Java", "C", "C++"],
    answers: [0, 1],
    exams: [],
    ref: "Master Bank Ch. 8 #8"
  },
  {
    id: "8-9",
    chapter: "8",
    stem: "Which of the following languages have a predefined loop statement that is controlled by a data structure?",
    options: ["C++", "Java", "Perl", "C#"],
    answers: [2, 3],
    exams: ["2021A Q6"],
    ref: "Master Bank Ch. 8 #9 (Original Key)"
  },
  {
    id: "8-10",
    chapter: "8",
    stem: "Which of the following languages has a goto statement?",
    invertedStem: "Which of the following languages does NOT have a goto statement?",
    options: ["C", "C#", "Java", "Ada"],
    answers: [0, 1, 3],
    exams: [],
    ref: "Master Bank Ch. 8 #10"
  },

  // ==================== CH 9 (17 Qs) ====================
  {
    id: "9-1",
    chapter: "9",
    stem: "A ___ of a subprogram is the number, order, and types of its formal parameters.",
    options: ["Subprogram call", "Protocol", "Subprogram prototype", "Parameter profile"],
    answers: [3],
    exams: [],
    ref: "Master Bank Ch. 9 #1"
  },
  {
    id: "9-2",
    chapter: "9",
    stem: "Which of the following languages does NOT require that the number of actual parameters match the number of formal parameters?",
    invertedStem: "Which of the following languages REQUIRE that the number of actual parameters match the number of formal parameters?",
    options: ["C++", "Perl", "JavaScript", "Fortran 95"],
    answers: [1, 2],
    exams: ["2021B Q8"],
    ref: "Master Bank Ch. 9 #2"
  },
  {
    id: "9-3",
    chapter: "9",
    stem: "Which of the following is NOT a primary design issue for subprograms?",
    invertedStem: "Which of the following ARE primary design issues for subprograms?",
    options: [
      "What parameter-passing method or methods are used?",
      "Can subprograms be overloaded?",
      "Are local variables statically or dynamically allocated?",
      "Can subprograms be recursively called?"
    ],
    answers: [3],
    exams: ["2024 Q5", "2021B Q9"],
    ref: "Master Bank Ch. 9 #3"
  },
  {
    id: "9-4",
    chapter: "9",
    stem: "Which of the following is NOT a disadvantage of stack-dynamic locals in subprograms?",
    invertedStem: "Which of the following ARE disadvantages of stack-dynamic locals in subprograms?",
    options: [
      "Subprograms cannot be history sensitive",
      "Subprograms can be recursive",
      "Accesses must be indirect",
      "The cost of allocation, initialization, and deallocation"
    ],
    answers: [1],
    exams: ["2021A Q7"],
    ref: "Master Bank Ch. 9 #4"
  },
  {
    id: "9-5",
    chapter: "9",
    stem: "Which of the following languages allows a user to specify whether a subprogram will be recursively called?",
    options: ["C++", "C#", "Ada", "Fortran 95"],
    answers: [3],
    exams: [],
    ref: "Master Bank Ch. 9 #5"
  },
  {
    id: "9-6",
    chapter: "9",
    stem: "Which of the following is NOT a semantics model for parameter passing?",
    invertedStem: "Which of the following ARE semantics models for parameter passing?",
    options: ["Inout mode", "In mode", "Pass by reference", "Out mode"],
    answers: [2],
    exams: ["2021A Q10"],
    ref: "Master Bank Ch. 9 #6"
  },
  {
    id: "9-7",
    chapter: "9",
    stem: "Which of the following support only one-way parameter passing?",
    invertedStem: "Which of the following support two-way (NOT one-way only) parameter passing?",
    options: ["Pass by value result", "Pass by reference", "Pass by value", "Pass by result"],
    answers: [2, 3],
    exams: [],
    ref: "Master Bank Ch. 9 #7"
  },
  {
    id: "9-8",
    chapter: "9",
    stem: "Which of the following languages supports two-way parameters (not counting passing pointers or references)?",
    invertedStem: "Which of the following languages do NOT support two-way parameters (not counting passing pointers or references)?",
    options: ["Ada", "C#", "Java", "Fortran 95"],
    answers: [0, 3],
    exams: ["2021A Q8"],
    ref: "Master Bank Ch. 9 #8 (Original Key)"
  },
  {
    id: "9-9",
    chapter: "9",
    stem: "Which of the following languages do NOT require parameter type checking?",
    invertedStem: "Which of the following languages REQUIRE parameter type checking?",
    options: ["Perl", "Fortran 95", "PHP", "C#"],
    answers: [0, 2],
    exams: ["2021B Q10"],
    ref: "Master Bank Ch. 9 #9"
  },
  {
    id: "9-10",
    chapter: "9",
    stem: "In which of the following languages are all arrays objects?",
    invertedStem: "In which of the following languages are arrays NOT objects?",
    options: ["C", "Fortran 95", "C#", "Java"],
    answers: [2, 3],
    exams: [],
    ref: "Master Bank Ch. 9 #10"
  },
  {
    id: "9-11",
    chapter: "9",
    stem: "Which of the following is NOT a choice for the binding of a passed subprogram to its correct referencing environment?",
    invertedStem: "Which of the following ARE choices for the binding of a passed subprogram to its correct referencing environment?",
    options: ["Ad hoc binding", "Deep binding", "Shallow binding", "Backwards binding"],
    answers: [3],
    exams: ["2021A Q9"],
    ref: "Master Bank Ch. 9 #11"
  },
  {
    id: "9-12",
    chapter: "9",
    stem: "In which of the following languages can users define overloaded subprograms?",
    options: ["C", "C#", "C++", "Ada"],
    answers: [2, 3],
    exams: [],
    ref: "Master Bank Ch. 9 #12 (Original Key)"
  },
  {
    id: "9-13",
    chapter: "9",
    stem: "The generic subprograms of Ada are an example of which of the following forms of polymorphism?",
    options: [
      "Ad hoc polymorphism",
      "Forward polymorphism",
      "Overloaded method polymorphism",
      "Parametric polymorphism"
    ],
    answers: [3],
    exams: [],
    ref: "Master Bank Ch. 9 #13"
  },
  {
    id: "9-14",
    chapter: "9",
    stem: "Which of the following languages support generic subprograms?",
    options: ["Ada", "C#", "C++", "Java"],
    answers: [0, 2],
    exams: [],
    ref: "Master Bank Ch. 9 #14 (Original Key)"
  },
  {
    id: "9-15",
    chapter: "9",
    stem: "Which of the following is a design issue for functions?",
    invertedStem: "Which of the following is NOT a design issue for functions?",
    options: [
      "Are side effects allowed?",
      "What is the maximum number of parameters?",
      "Are functions required to return values?",
      "What types of values can be returned?"
    ],
    answers: [0, 3],
    exams: ["2024 Q6", "2021B Q3"],
    ref: "Master Bank Ch. 9 #15"
  },
  {
    id: "9-16",
    chapter: "9",
    stem: "Which of the following languages support user-defined overloaded operators?",
    invertedStem: "Which of the following languages do NOT support user-defined overloaded operators?",
    options: ["C", "Java", "C++", "Ada"],
    answers: [2, 3],
    exams: [],
    ref: "Master Bank Ch. 9 #16"
  },
  {
    id: "9-17",
    chapter: "9",
    stem: "Which of the following subprogram characteristics is/are violated by coroutines?",
    options: [
      "Control always returns to the caller when the subprogram execution terminates",
      "Every subprogram has a single entry point",
      "The calling program unit is suspended during the execution of the called subprogram"
    ],
    answers: [1],
    exams: [],
    ref: "Master Bank Ch. 9 #17"
  }
];

// Extra question that appeared on 2021 Model B Q4 (Ch. 5/9 overlap: dynamic type binding)
const EXTRA_PAST_EXAM_QUESTIONS = {
  "5-6": {
    id: "5-6",
    chapter: "9",
    stem: "Which of the following languages use dynamic type binding?",
    invertedStem: "Which of the following languages do NOT use dynamic type binding?",
    options: ["Perl", "PHP", "JavaScript", "C++"],
    answers: [0, 1, 2],
    exams: ["2021B Q4"],
    ref: "Master Bank Ch. 5 #6 (2021 B Q4)"
  }
};

// Exact real past exam MCQ papers (in original exam order)
const PAST_EXAMS = {
  "2024": {
    title: "2024 Dec — 12th Week Exam (6 MCQs · 3 Marks)",
    subtitle: "Exact 2026 format: 2 Ch. 7 + 2 Ch. 8 + 2 Ch. 9 (0.5 mark per MCQ)",
    marksPerQ: 0.5,
    questionIds: ["7-6", "7-5", "8-3", "8-7", "9-3", "9-15"]
  },
  "2021A": {
    title: "2021 May — Model A (10 MCQs · 5 Marks)",
    subtitle: "3 Ch. 7 + 3 Ch. 8 + 4 Ch. 9 (0.5 mark per MCQ)",
    marksPerQ: 0.5,
    questionIds: ["7-2", "7-5", "7-6", "8-5", "8-6", "8-9", "9-4", "9-8", "9-11", "9-6"]
  },
  "2021B": {
    title: "2021 May — Model B (10 MCQs · 5 Marks)",
    subtitle: "2 Ch. 7 + 1 Dynamic Typing + 3 Ch. 8 + 4 Ch. 9 (0.5 mark per MCQ)",
    marksPerQ: 0.5,
    questionIds: ["7-1", "7-4", "9-15", "5-6", "8-2", "8-3", "8-5", "9-2", "9-3", "9-9"]
  }
};

// All 11 "Give an Example" prompts (Q2b — 4 Marks)
const GIVE_EXAMPLES = [
  {
    id: "ex-1",
    tier: 1,
    tierLabel: "Tier 1 — Guaranteed / Repeated",
    prompt: "Q1. \"In ANSI C and C++, choice is made by the user when making type checking between actual and formal parameter passing. Give an example to explain.\"",
    ref: "2023 Model G Q2b(iii) · 2024 Dec Q2b(ii) · Voice 021 [26:53, 54:40] · Sebesta 10e Ch. 9 Sec. 9.5.5 (pp. 409–410)",
    code: `double sin(x) double x; { ... }       /* C89 old-style (before '{'): disables parameter type checking */
int printf(const char *fmt, ...);     /* C99/C++ variadic ellipsis (...): skips checking trailing args */`,
    answer: "The programmer chooses whether the compiler checks parameter types by writing a full prototype vs. an old-style C89 declaration or variadic ellipsis (...)."
  },
  {
    id: "ex-2",
    tier: 1,
    tierLabel: "Tier 1 — Guaranteed / Repeated",
    prompt: "Q2. \"Users can define nonsense operations when using an overloaded operator. Give an example to explain.\"",
    ref: "2023 Model G Q2b(ii) · Voice 020 [32:15] & Voice 021 [37:49, 55:31] · Sebesta 10e Ch. 7 Sec. 7.3 (p. 329)",
    code: `struct N { int v; };
N operator+(N a, N b) { return N{a.v * b.v}; }   // N{2} + N{3} returns N{6}`,
    answer: "Legal in C++ for user-defined types, but hurts readability because + performs multiplication instead of addition."
  },
  {
    id: "ex-3",
    tier: 1,
    tierLabel: "Tier 1 — Guaranteed / Repeated",
    prompt: "Q3. \"Pass by value can be implemented by access path method, but it must write-protect in the called subprogram. How can this be implemented in ANSI C?\"",
    ref: "2024 Dec Q2b(iv) · Voice 021 [36:40, 55:27] · Sebesta 10e Ch. 9 Sec. 9.5.4 (p. 406)",
    code: `int read_value(const int *p) { return *p; }   // called as: read_value(&x);`,
    answer: "Transmits an address (avoids copying large data) while const enforces write-protection so the callee cannot modify the caller's actual parameter."
  },
  {
    id: "ex-4",
    tier: 2,
    tierLabel: "Tier 2 — High Probability (Fresh for 2026)",
    prompt: "Q4. \"Java has 'half of the assignment' (widening vs. narrowing type conversions). Give an example to explain.\"",
    ref: "Voice 020 [34:06] · Ch. 7 Lecture Slides (Type Conversions) · Sebesta 10e Ch. 7 Sec. 7.4.1",
    code: `int a = 7;
float b = a;      // implicit widening (int -> float): ALLOWED in Java
a = (int) b;      // narrowing (float -> int): plain "a = b;" REJECTED; explicit cast required`,
    answer: "Java implicitly allows widening conversions (smaller type into larger type) but rejects implicit narrowing conversions to prevent unintended data loss."
  },
  {
    id: "ex-5",
    tier: 2,
    tierLabel: "Tier 2 — High Probability (Fresh for 2026)",
    prompt: "Q5. \"Two important considerations in passing parameters are (1) Efficiency and (2) Two-way data transfer, but they are in conflict. Explain with an example.\"",
    ref: "2023 Model G Q2b(iv) · Voice 022 [09:48–11:35] · Sebesta 10e Ch. 9 Sec. 9.5.7",
    code: `struct Big { int data[10000]; };
void process(const struct Big *p);   // resolves conflict: fast (address) + safe (one-way)`,
    answer: "Pass-by-value is safe (one-way) but slow for large structs; pass-by-reference is fast (passes address) but is two-way and risks side effects. Fix: write-protected access path (const)."
  },
  {
    id: "ex-6",
    tier: 2,
    tierLabel: "Tier 2 — High Probability (Fresh for 2026)",
    prompt: "Q6. \"Give an example of a history-sensitive subprogram (using static local variables).\"",
    ref: "Voice 021 [30:27–30:47] · Ch. 9 Lecture Slides (Local Referencing Environments) · Sebesta 10e Ch. 9 Sec. 9.4 (p. 398)",
    code: `int next_id(void) { static int id = 0; return ++id; }   // returns 1, then 2, then 3...`,
    answer: "A static local variable is initialized once and retains its value between calls (e.g., pseudorandom number generator, counter, or iterator)."
  },
  {
    id: "ex-7",
    tier: 3,
    tierLabel: "Tier 3 — Past Exam Pool",
    prompt: "Q7. \"Give an example to explain: Use assignment as an operand (and as a binary operator).\"",
    ref: "2024 Dec Q2b(i) · Ch. 7 Lecture Slides (Assignment as an Expression) · Sebesta 10e Ch. 7 Sec. 7.7.5 (p. 339)",
    code: `int ch;
while ((ch = getchar()) != EOF) { /* process ch */ }`,
    answer: "In C/C++, = is an operator that both stores the character in ch and produces its assigned value as the left operand of !=."
  },
  {
    id: "ex-8",
    tier: 3,
    tierLabel: "Tier 3 — Past Exam Pool",
    prompt: "Q8. \"Give an example to explain: Use assignment as conditional target in an expression.\"",
    ref: "2023 Model G Q2b(i) · Ch. 7 Lecture Slides (Conditional Targets) · Sebesta 10e Ch. 7 Sec. 7.7.2 (p. 337)",
    code: `(flag ? x : y) = 0;                   // C++: sets x = 0 if flag is true, else y = 0
($flag ? $total : $subtotal) = 0;     // Perl (exact Sebesta textbook example)`,
    answer: "Both branches are modifiable lvalues, so the conditional expression selects which variable receives 0."
  },
  {
    id: "ex-9",
    tier: 3,
    tierLabel: "Tier 3 — Past Exam Pool",
    prompt: "Q9. \"Give an example to explain: The function side effects if one of the operands in an expression is a function (and how to solve it).\"",
    ref: "2024 Dec Q2b(iii) · Voice 020 [18:20, 22:36] · Sebesta 10e Ch. 7 Sec. 7.2.3–7.2.4",
    code: `int a = 5;
int fun1(void) { a = 17; return 3; }
a = a + fun1();   // L->R gives 5 + 3 = 8  |  R->L gives 17 + 3 = 20`,
    answer: "fun1() mutates global a, so the result depends on operand evaluation order. Two Solutions: (1) Disallow two-way parameters & non-local references in functions; (2) Fix operand evaluation order in the language definition (e.g., Java)."
  },
  {
    id: "ex-10",
    tier: 3,
    tierLabel: "Tier 3 — Past Exam Pool",
    prompt: "Q10. \"Give an example to explain: Referential transparency in an expression.\"",
    ref: "2023 Model G Q2b(v) · Voice 020 [28:38] · Sebesta 10e Ch. 7 Sec. 7.2.4 (pp. 327–328)",
    code: `int sq(int n) { return n * n; }
// sq(3) + sq(3) can be replaced by 9 + 9 with identical behavior (no side effects).
// Violation: result1 = (fun(a)+b)/(fun(a)-c) != temp=fun(a); result2=(temp+b)/(temp-c);`,
    answer: "A program is referentially transparent if any two expressions with the same value can be substituted for each other anywhere without changing behavior."
  },
  {
    id: "ex-11",
    tier: 3,
    tierLabel: "Tier 3 — Past Exam Pool",
    prompt: "Q11. \"Pointers: are they restricted to addressing a particular data type? Give an example to explain.\"",
    ref: "Past Exam Bank #10 · Ch. 6 Lecture Slides (Sec. 6.11 Pointers) · Sebesta 10e Ch. 6 Sec. 6.11",
    code: `int *p;      // typed pointer: restricted to addressing int values only (enables type checking)
void *g;     // generic pointer in C/C++: can address any data type (must cast before dereferencing)`,
    answer: "Most languages restrict pointers to one type for compile-time type checking; C/C++ introduced void * to point to values of any type."
  }
];
