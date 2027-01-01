// 27 professor-aligned topics; direct final questions, related theory and non-final evidence are distinguished.
const PROFESSOR_EXAMPLES = [
  {
    "id": "GE-01",
    "tier": 1,
    "tierLabel": "Historical Final",
    "prompt": "GE-01 — Assignment as an Operand and as a Binary Operator",
    "ref": "2012 Jun CS345 Q4(b)(iv); 2017 Jan CS345 Q2(a)(ii) (p. 2, 1m); 2020 Jun CS445 Q2(b)(iv) (image4.jpg); 2021 Jan CS703 Q2(a)(iv); 2024 Jan CS703 Q2(a)(v); 2024 Dec CS445 12th Wk Graded Samples 1–3 (p. 3, Q2(b)(i)); *Sebesta 10e* Sec. 7.7.5 (p. 339).",
    "code": "// In C:\n  int c;\n  while ((c = getchar()) != EOF) { }   // assignment used as an operand of '!='\n  sum = count = 0;                     // '=' used as a binary operator (if full variant asked)",
    "answer": "In C, `=` is a binary operator that assigns the right operand to the left operand and yields the assigned value so it can act as an operand in `!=`. Use int rather than char for getchar() so EOF can be distinguished.",
    "sourceConfidence": "Graded answer *(+ Reconstructed textbook answer for the binary-operator half)*.",
    "chapter": "7",
    "heading": "Assignment as an Operand and as a Binary Operator",
    "category": "Undergraduate final",
    "pastFinalYears": [
      "2024",
      "2021",
      "2020",
      "2017",
      "2012"
    ],
    "chapters": [
      "7"
    ],
    "examRefs": [
      {
        "year": "2020",
        "month": "Jun",
        "level": "UG",
        "question": "Q2(b)(iv)",
        "kind": "example"
      },
      {
        "year": "2017",
        "month": "Jan",
        "level": "UG",
        "question": "Q2(a)(ii)",
        "kind": "example"
      },
      {
        "year": "2012",
        "month": "Jun",
        "level": "UG",
        "question": "Q4(b)(iv)",
        "kind": "example"
      },
      {
        "year": "2024",
        "month": "Jan",
        "level": "PG",
        "question": "Q2(a)(v)",
        "kind": "example"
      },
      {
        "year": "2021",
        "month": "Jan",
        "level": "PG",
        "question": "Q2(a)(iv)",
        "kind": "example"
      }
    ],
    "lectureFlag": false,
    "otherExamFlag": true
  },
  {
    "id": "GE-02",
    "tier": 1,
    "tierLabel": "Historical Final",
    "prompt": "GE-02 — ARI Format is Static, but Its Size May Be Dynamic",
    "ref": "2020 Jun CS445 Q2(b)(v) (image4.jpg); 2021 Jan CS703 Q2(a)(v); 2024 Jan CS703 Q2(a)(iv); 2025 Jan CS445 Q3(a)(i) (1m); Ch 10 - Week 11 - Implementing Subprograms.ppt Slide 12; Ch 10 - Sunday Group (Voice 001) [08:15–11:42]; Ch 10 - Tuesday Group (sop w13) [16:08–17:42]; *Sebesta 10e* Sec. 10.3.1 (p. 446).",
    "code": "┌──────────────────────────┐\n│ Local variables: a, b, c │\n├──────────────────────────┤\n│ Formal parameters: x, y  │\n├──────────────────────────┤\n│ SL   Static link         │\n├──────────────────────────┤\n│ DL   Dynamic link        │\n├──────────────────────────┤\n│ RA   Return address      │\n└──────────────────────────┘",
    "answer": "Static format means the compiler knows the field order for this subprogram. Here the links and return address sit below two parameters and three locals. Dynamic size means the space needed for locals can vary from call to call, even when the layout stays the same. Optional (not required for the exam answer): In C99, void f(int n) { int a[n]; } needs room for 3 integers in f(3) and 10 in f(10).",
    "sourceConfidence": "Layout follows the supplied handwritten example. The static link points to the enclosing scope and the dynamic link points to the caller.",
    "chapter": "10",
    "heading": "ARI Format is Static, but Its Size May Be Dynamic",
    "category": "Undergraduate final",
    "pastFinalYears": [
      "2025",
      "2024",
      "2021",
      "2020"
    ],
    "chapters": [
      "10"
    ],
    "examRefs": [
      {
        "year": "2025",
        "month": "Jan",
        "level": "UG",
        "question": "Q3(a)(i)",
        "kind": "example"
      },
      {
        "year": "2020",
        "month": "Jun",
        "level": "UG",
        "question": "Q2(b)(v)",
        "kind": "example"
      },
      {
        "year": "2024",
        "month": "Jan",
        "level": "PG",
        "question": "Q2(a)(iv)",
        "kind": "example"
      },
      {
        "year": "2021",
        "month": "Jan",
        "level": "PG",
        "question": "Q2(a)(v)",
        "kind": "example"
      }
    ],
    "lectureFlag": true,
    "otherExamFlag": false
  },
  {
    "id": "GE-03",
    "tier": 1,
    "tierLabel": "Historical Final",
    "prompt": "GE-03 — Difference Between Scope and Lifetime of a Variable",
    "ref": "2012 Jun CS345 Q4(b)(iii); 2017 Jan CS345 Q2(a)(i) (p. 2, 1m); 2020 Jun CS445 Q2(b)(iii) (image4.jpg); 2021 Jan CS703 Q2(a)(iii); 2024-2025 Midterm Model Answer Scan (p. 2, Q2(c)(iii)); 2024 Fall 7th Wk Samples 1–3 (p. 4, Q2(b)(iv)); 2015 & 2016 7th Wk Q2(a)(ii); *Sebesta 10e* Sec. 5.6 (pp. 229–230).",
    "code": "void swap(int *a, int *b) { /* x and y are not visible here */ }\nint main(void) {\n    int x = 1, y = 2;       // x/y in scope and alive\n    swap(&x, &y);           // x/y remain alive during swap\n    return 0;\n}",
    "answer": "Scope is the program region where `x, y` are visible (only inside `main`), whereas lifetime is the time they stay bound to memory (still alive during `swap` even though out of scope).",
    "sourceConfidence": "Official model answer + Graded answer.",
    "chapter": "5",
    "heading": "Difference Between Scope and Lifetime of a Variable",
    "category": "Undergraduate final",
    "pastFinalYears": [
      "2021",
      "2020",
      "2017",
      "2012"
    ],
    "chapters": [
      "5"
    ],
    "examRefs": [
      {
        "year": "2020",
        "month": "Jun",
        "level": "UG",
        "question": "Q2(b)(iii)",
        "kind": "example"
      },
      {
        "year": "2017",
        "month": "Jan",
        "level": "UG",
        "question": "Q2(a)(i)",
        "kind": "example"
      },
      {
        "year": "2012",
        "month": "Jun",
        "level": "UG",
        "question": "Q4(b)(iii)",
        "kind": "example"
      },
      {
        "year": "2021",
        "month": "Jan",
        "level": "PG",
        "question": "Q2(a)(iii)",
        "kind": "example"
      }
    ],
    "lectureFlag": false,
    "otherExamFlag": true
  },
  {
    "id": "GE-04",
    "tier": 1,
    "tierLabel": "Historical Final",
    "prompt": "GE-04 — Function Side Effect, Solutions, and Java / C / C++ / C# Comparison",
    "ref": "2020 Jun CS445 Q4(b)(2) (image1.jpg); 2021 Jan CS703 Q2(a)(i); 2024 Jan CS703 Q2(a)(i); 2014 Jan CS703 Q1(a) (p. 5); 2024 Dec 12th Wk Samples 1–3 (p. 3, Q2(b)(iii)); Ch 07 - Voice 020 [21:34–24:12]; *Sebesta 10e* Sec. 7.2.2.1 (pp. 326–327).",
    "code": "int a = 10;\n  int fun(int *x) { *x = 5; return 5; }\n  int b = a + fun(&a);   // L->R: 10 + 5 = 15  |  R->L: 5 + 5 = 10",
    "answer": "`fun` modifies `a` via a two-way parameter (or global variable), so `b` depends on operand evaluation order; solutions: (1) disallow two-way parameters and non-local references in functions, or (2) fix operand evaluation order in the language definition (Java & C# fix strict `L→R`).",
    "sourceConfidence": "Lecture example + Graded answer.",
    "chapter": "7",
    "heading": "Function Side Effect, Solutions, and Java / C / C++ / C# Comparison",
    "category": "Undergraduate final",
    "pastFinalYears": [
      "2024",
      "2021",
      "2020",
      "2014"
    ],
    "chapters": [
      "7"
    ],
    "examRefs": [
      {
        "year": "2020",
        "month": "Jun",
        "level": "UG",
        "question": "Q4(b)(2)",
        "kind": "example"
      },
      {
        "year": "2024",
        "month": "Jan",
        "level": "PG",
        "question": "Q2(a)(i)",
        "kind": "example"
      },
      {
        "year": "2021",
        "month": "Jan",
        "level": "PG",
        "question": "Q2(a)(i)",
        "kind": "example"
      },
      {
        "year": "2014",
        "month": "Jan",
        "level": "PG",
        "question": "Q1(a)",
        "kind": "theory"
      }
    ],
    "lectureFlag": true,
    "otherExamFlag": true
  },
  {
    "id": "GE-05",
    "tier": 1,
    "tierLabel": "Historical Final",
    "prompt": "GE-05 — Problems of Pointers (Dangling Pointer & Lost Heap) and Solutions",
    "ref": "2014 Jan CS703 Q1(d) (p. 5); 2024 Jan CS703 Q2(a)(ii); 2025 Jan CS445 Q3(a)(iv) (1m); 2024-2025 Midterm Model Answer Scan (p. 2, Q2(c)(iv)); 2024 Fall 7th Wk Sample 3 (p. 4, Q2(b)(v)); *Sebesta 10e* Secs. 6.11.3 & 6.11.8 (pp. 292–293, 297–301).",
    "code": "// 1. Dangling pointer (points to deallocated memory):\n  int *p = new int(5); int *q = p; delete p;   // q is now dangling\n  // 2. Lost heap / memory leakage (unreachable allocated memory):\n  int *r = new int(10); r = new int(20);       // block(10) is lost heap",
    "answer": "A dangling pointer points to freed memory, while a lost heap-dynamic variable (memory leak) is allocated memory with no pointer referencing it; solutions: tombstones and locks-and-keys fix dangling pointers, while garbage collection (implicit deallocation) fixes both.",
    "sourceConfidence": "Official model answer + Graded answer *(+ Reconstructed textbook answer for dangling pointer & solutions)*.",
    "chapter": "6",
    "heading": "Problems of Pointers (Dangling Pointer & Lost Heap) and Solutions",
    "category": "Undergraduate final",
    "pastFinalYears": [
      "2025",
      "2024",
      "2014"
    ],
    "chapters": [
      "6"
    ],
    "examRefs": [
      {
        "year": "2025",
        "month": "Jan",
        "level": "UG",
        "question": "Q3(a)(iv)",
        "kind": "example"
      },
      {
        "year": "2024",
        "month": "Jan",
        "level": "PG",
        "question": "Q2(a)(ii)",
        "kind": "example"
      },
      {
        "year": "2014",
        "month": "Jan",
        "level": "PG",
        "question": "Q1(d)",
        "kind": "theory"
      }
    ],
    "lectureFlag": false,
    "otherExamFlag": true
  },
  {
    "id": "GE-06",
    "tier": 1,
    "tierLabel": "Historical Final",
    "prompt": "GE-06 — Binding as an Association Between an Entity and an Attribute",
    "ref": "2020 Jun CS445 Q4(b)(3) (image1.jpg); 2021 Jan CS703 Q2(a)(ii); *Sebesta 10e* Sec. 5.4 (pp. 209–212).",
    "code": "int count = 5;        // variable 'count' bound to type 'int' (compile time) and value 5 (run time)\n  int sum = count + 2;  // symbol '+' bound to integer addition (language design time)",
    "answer": "`count` is associated with its type (`int`) and value (`5`), and the symbol `+` is associated with the addition operation.",
    "sourceConfidence": "Reconstructed textbook answer.",
    "chapter": "5",
    "heading": "Binding as an Association Between an Entity and an Attribute",
    "category": "Undergraduate final",
    "pastFinalYears": [
      "2021",
      "2020"
    ],
    "chapters": [
      "5"
    ],
    "examRefs": [
      {
        "year": "2020",
        "month": "Jun",
        "level": "UG",
        "question": "Q4(b)(3)",
        "kind": "example"
      },
      {
        "year": "2021",
        "month": "Jan",
        "level": "PG",
        "question": "Q2(a)(ii)",
        "kind": "example"
      }
    ],
    "lectureFlag": false,
    "otherExamFlag": false
  },
  {
    "id": "GE-07",
    "tier": 1,
    "tierLabel": "Historical Final",
    "prompt": "GE-07 — Explicit Heap-Dynamic Storage Binding",
    "ref": "2012 Jun CS345 Q4(b)(ii); 2020 Jun CS445 Q2(b)(ii) (image4.jpg); 2015 (24/03/2015, mislabeled 2023) & 2016 (7/11/2016) 7th Wk Q2(a)(iv); *Sebesta 10e* Sec. 5.4.3.3 (pp. 216–217).",
    "code": "int *p = new int;   // explicit runtime allocation on the heap\n  *p = 10;\n  delete p;           // explicit deallocation",
    "answer": "Storage is allocated and deallocated on the heap at run time by explicit programmer instructions (`new` and `delete`) and accessed only through pointer `p`.",
    "sourceConfidence": "Reconstructed textbook answer.",
    "chapter": "5",
    "heading": "Explicit Heap-Dynamic Storage Binding",
    "category": "Undergraduate final",
    "pastFinalYears": [
      "2020",
      "2012"
    ],
    "chapters": [
      "5"
    ],
    "examRefs": [
      {
        "year": "2020",
        "month": "Jun",
        "level": "UG",
        "question": "Q2(b)(ii)",
        "kind": "example"
      },
      {
        "year": "2012",
        "month": "Jun",
        "level": "UG",
        "question": "Q4(b)(ii)",
        "kind": "example"
      }
    ],
    "lectureFlag": false,
    "otherExamFlag": true
  },
  {
    "id": "GE-08",
    "tier": 1,
    "tierLabel": "Historical Final",
    "prompt": "GE-08 — Deep Access vs. Shallow Access, Static Chain, and Dynamic Scoping Speed",
    "ref": "2016 Jun CS345 Q2(b); 2020 Jun CS445 Q4(a) (image2.jpg); 2014 Jan CS703 Q1(b)–(c) (p. 5); Ch 10 - Week 11 - Implementing Subprograms.ppt Slides 34–35; *Sebesta 10e* Sec. 10.6 (pp. 462–466).",
    "code": "void main() { int v, u; sub1(); }\n  void sub1() { int v, w; sub2(); }\n  void sub2() { int w, x; sub3(); }\n  void sub3() { int x, z; x = u + v; }  // deep access searches ARIs by name down dynamic chain",
    "answer": "Deep access searches active activation records for the requested name; shallow access maintains per-name stacks. Static chains follow lexically known static links with compile-time chain offsets, generally avoiding dynamic-scoping name searches.",
    "sourceConfidence": "Lecture example + Reconstructed textbook answer.",
    "chapter": "10",
    "heading": "Deep Access vs. Shallow Access, Static Chain, and Dynamic Scoping Speed",
    "category": "Related final theory",
    "pastFinalYears": [
      "2020",
      "2016",
      "2014"
    ],
    "chapters": [
      "5",
      "10"
    ],
    "examRefs": [
      {
        "year": "2020",
        "month": "Jun",
        "level": "UG",
        "question": "Q4(a)",
        "kind": "theory"
      },
      {
        "year": "2016",
        "month": "Jun",
        "level": "UG",
        "question": "Q2(b)",
        "kind": "theory"
      },
      {
        "year": "2014",
        "month": "Jan",
        "level": "PG",
        "question": "Q1(b)–(c)",
        "kind": "theory"
      }
    ],
    "lectureFlag": false,
    "otherExamFlag": false
  },
  {
    "id": "GE-09",
    "tier": 1,
    "tierLabel": "Historical Final",
    "prompt": "GE-09 — Type Checking Parameters in ANSI C and C++ (User Choice via Prototypes)",
    "ref": "2024 Jan CS703 Q2(a)(iii); 2023 Fall CS445 12th Wk Model G Q2(b)(iii) (p. 3); 2024 Dec CS445 12th Wk Samples 1–3 (p. 3, Q2(b)(ii)); Ch 09 - Voice 021 [26:53], [54:40–55:31]; *Sebesta 10e* Sec. 9.5.5 (pp. 409–410).",
    "code": "double sin(x) double x; { return x; }             // C89 old-style: disables type checking\n  int printf(const char *format_string, ...);       // C99/C++ ellipsis (...): skips checking trailing args",
    "answer": "In ANSI C/C++, the programmer chooses whether parameter types are checked by providing a typed prototype vs. using a C89 old-style header (parameter types declared between `)` and `{`) or a variadic ellipsis `...`.",
    "sourceConfidence": "Lecture example + Graded answer.",
    "chapter": "9",
    "heading": "Type Checking Parameters in ANSI C and C++ (User Choice via Prototypes)",
    "category": "Postgraduate final only",
    "pastFinalYears": [
      "2024"
    ],
    "chapters": [
      "9"
    ],
    "examRefs": [
      {
        "year": "2024",
        "month": "Jan",
        "level": "PG",
        "question": "Q2(a)(iii)",
        "kind": "example"
      }
    ],
    "lectureFlag": true,
    "otherExamFlag": true
  },
  {
    "id": "GE-10",
    "tier": 1,
    "tierLabel": "Historical Final",
    "prompt": "GE-10 — Pass-by-Value via Write-Protected Access Path in ANSI C",
    "ref": "2025 Jan CS445 Q3(a)(v) (1m); 2024 Dec CS445 12th Wk Samples 1–3 (p. 3, Q2(b)(iv)); Ch 09 - Voice 021 [36:40–37:37], [55:27]; *Sebesta 10e* Sec. 9.5.4 (p. 406).",
    "code": "void fun(const int *p) {\n      int x = *p + 1;   // reading allowed\n      // *p = 10;       // compile-time error: write-protected!\n  }",
    "answer": "Passing a pointer to `const` (`const int *p`) transmits an access path (avoiding copying) while `const` write-protects the caller's actual parameter inside the callee.",
    "sourceConfidence": "Lecture example + Graded answer.",
    "chapter": "9",
    "heading": "Pass-by-Value via Write-Protected Access Path in ANSI C",
    "category": "Undergraduate final",
    "pastFinalYears": [
      "2025"
    ],
    "chapters": [
      "9"
    ],
    "examRefs": [
      {
        "year": "2025",
        "month": "Jan",
        "level": "UG",
        "question": "Q3(a)(v)",
        "kind": "example"
      }
    ],
    "lectureFlag": true,
    "otherExamFlag": true
  },
  {
    "id": "GE-11",
    "tier": 1,
    "tierLabel": "Historical Final",
    "prompt": "GE-11 — Array Element Access is Slower Than Structure Field Access",
    "ref": "2025 Jan CS445 Q3(a)(iii) (1m); 2016 - 7th Week Exam.pdf (7/11/2016, CS345, p. 2, Q2(a)(v)); *Sebesta 10e* Secs. 6.5.5 & 6.7.4 (pp. 268–269, 279–280).",
    "code": "struct S { int id; int age; } s;  int arr[10];\n  int x = s.age;    // faster: fixed compile-time offset (base + 4)\n  int y = arr[i];   // slower: runtime formula base + (i - lb) * sizeof(int)",
    "answer": "A structure field's offset from the base address is a fixed compile-time constant, whereas an array element with a dynamic index `i` requires a runtime storage-mapping calculation.",
    "sourceConfidence": "Reconstructed textbook answer.",
    "chapter": "6",
    "heading": "Array Element Access is Slower Than Structure Field Access",
    "category": "Undergraduate final",
    "pastFinalYears": [
      "2025"
    ],
    "chapters": [
      "6"
    ],
    "examRefs": [
      {
        "year": "2025",
        "month": "Jan",
        "level": "UG",
        "question": "Q3(a)(iii)",
        "kind": "example"
      }
    ],
    "lectureFlag": false,
    "otherExamFlag": true
  },
  {
    "id": "GE-12",
    "tier": 1,
    "tierLabel": "Historical Final",
    "prompt": "GE-12 — Referential Transparency",
    "ref": "2025 Jan CS445 Q3(a)(ii) (1m); 2023 Fall 12th Wk Model G Q2(b)(v) (p. 3); 2024-2025 Midterm Model Answer Scan (p. 2, Q2(c)(v)); Ch 07 - Voice 020 [28:38]; *Sebesta 10e* Sec. 7.2.2.2 (p. 327).",
    "code": "r1 = (a + f(a)) * (b - f(a));\n  T = f(a);\n  r2 = (a + T) * (b - T);  // if f has no side effects, r1 == r2 (referentially transparent)",
    "answer": "A program is referentially transparent if any two expressions with the same value (`f(a)` and `T`) can be substituted for each other without changing program behavior (which holds only when `f` has no side effects). This requires a stable result for the same inputs as well as no observable side effects.",
    "sourceConfidence": "Official model answer + Lecture example.",
    "chapter": "7",
    "heading": "Referential Transparency",
    "category": "Undergraduate final",
    "pastFinalYears": [
      "2025"
    ],
    "chapters": [
      "7"
    ],
    "examRefs": [
      {
        "year": "2025",
        "month": "Jan",
        "level": "UG",
        "question": "Q3(a)(ii)",
        "kind": "example"
      }
    ],
    "lectureFlag": true,
    "otherExamFlag": true
  },
  {
    "id": "GE-13",
    "tier": 1,
    "tierLabel": "Historical Final",
    "prompt": "GE-13 — Alias for a Variable",
    "ref": "2020 Jun CS445 Q2(b)(i) (image4.jpg); 2024-2025 Midterm Model Answer Scan (p. 2, Q2(c)(i)); 2024 Fall 7th Wk Samples 2–3 (p. 4, Q2(b)(i)); 2015, 2016, 2022 7th Wk; *Sebesta 10e* Sec. 5.3.2 (p. 208).",
    "code": "int x = 5;\n  int *ptr = &x;   // x and *ptr are aliases (two names accessing the same memory cell)",
    "answer": "`x` and `*ptr` are aliases because both refer to the exact same memory address, so modifying `*ptr` also changes `x`.",
    "sourceConfidence": "Official model answer + Graded answer.",
    "chapter": "5",
    "heading": "Alias for a Variable",
    "category": "Undergraduate final",
    "pastFinalYears": [
      "2020"
    ],
    "chapters": [
      "5"
    ],
    "examRefs": [
      {
        "year": "2020",
        "month": "Jun",
        "level": "UG",
        "question": "Q2(b)(i)",
        "kind": "example"
      }
    ],
    "lectureFlag": false,
    "otherExamFlag": true
  },
  {
    "id": "GE-14",
    "tier": 1,
    "tierLabel": "Historical Final",
    "prompt": "GE-14 — A Variable May Have Different Addresses at Different Times During Execution",
    "ref": "2020 Jun CS445 Q4(b)(1) (image1.jpg); *Sebesta 10e* Secs. 5.3.2 & 5.4.3.2 (pp. 207, 215).",
    "code": "void fun(int n) {\n      int x = n;              // stack-dynamic local variable\n      if (n > 0) fun(n - 1);  // each call creates a new ARI with a new address for x\n  }",
    "answer": "A stack-dynamic local variable `x` is allocated a new activation record on each call (e.g., recursion or repeated calls), so `x` has different memory addresses at different times during execution.",
    "sourceConfidence": "Reconstructed textbook answer.",
    "chapter": "5",
    "heading": "A Variable May Have Different Addresses at Different Times During Execution",
    "category": "Undergraduate final",
    "pastFinalYears": [
      "2020"
    ],
    "chapters": [
      "5",
      "10"
    ],
    "examRefs": [
      {
        "year": "2020",
        "month": "Jun",
        "level": "UG",
        "question": "Q4(b)(1)",
        "kind": "example"
      }
    ],
    "lectureFlag": false,
    "otherExamFlag": false
  },
  {
    "id": "GE-15",
    "tier": 1,
    "tierLabel": "Historical Final",
    "prompt": "GE-15 — Are Pointers Restricted to Addressing a Particular Data Type?",
    "ref": "2017 Jan CS345 Q2(a)(iii) (p. 2, 1m); *Sebesta 10e* Sec. 6.11.5 (pp. 294–295).",
    "code": "int x = 5;\n  int *p = &x;               // typed pointer: restricted to int only\n  void *vp = &x;             // generic pointer in C/C++: can point to any type (must cast to dereference)",
    "answer": "Most languages restrict pointers to a single type for compile-time type checking (`int *p`), but C/C++ also allow generic `void *` pointers that can address any type (requiring an explicit cast before dereferencing).",
    "sourceConfidence": "Reconstructed textbook answer.",
    "chapter": "6",
    "heading": "Are Pointers Restricted to Addressing a Particular Data Type?",
    "category": "Undergraduate final",
    "pastFinalYears": [
      "2017"
    ],
    "chapters": [
      "6"
    ],
    "examRefs": [
      {
        "year": "2017",
        "month": "Jan",
        "level": "UG",
        "question": "Q2(a)(iii)",
        "kind": "example"
      }
    ],
    "lectureFlag": false,
    "otherExamFlag": false
  },
  {
    "id": "GE-16",
    "tier": 1,
    "tierLabel": "Historical Final",
    "prompt": "GE-16 — Inference Type of a Variable",
    "ref": "2012 Jun CS345 Q4(b)(i); Ch 09 Part 2 - Voice 022 [24:30–26:15]; *Sebesta 10e* Secs. 5.4.2 & 9.8 (pp. 214, 427).",
    "code": "let times2 x = 2 * x   // F#: compiler infers x and return type are int from '2' and '*'",
    "answer": "In type inference (e.g., F#, ML, C# `var`), the compiler automatically determines a variable's type from its context or initialization expression without an explicit type declaration.",
    "sourceConfidence": "Reconstructed textbook answer *(+ Lecture reference to F# type inference)*.",
    "chapter": "5",
    "heading": "Inference Type of a Variable",
    "category": "Undergraduate final",
    "pastFinalYears": [
      "2012"
    ],
    "chapters": [
      "5",
      "9"
    ],
    "examRefs": [
      {
        "year": "2012",
        "month": "Jun",
        "level": "UG",
        "question": "Q4(b)(i)",
        "kind": "example"
      }
    ],
    "lectureFlag": true,
    "otherExamFlag": false
  },
  {
    "id": "GE-17",
    "tier": 2,
    "tierLabel": "Lecture-supported",
    "prompt": "GE-17 — Users Can Define Nonsense Operations Using an Overloaded Operator",
    "ref": "2023 Fall CS445 12th Wk Model G Q2(b)(ii) (p. 3); Voice 020 [32:15], [42:35]; Voice 021 [37:49], [55:31]; Voice 022 [33:25]; *Sebesta 10e* Sec. 7.3 (p. 329).",
    "code": "struct Num { int v; };\n  Num operator+(Num a, Num b) { return {a.v * b.v}; }  // '+' performs multiplication!",
    "answer": "C++ allows user-defined operator overloading on user types, so redefining `+` to multiply compiles legally but destroys readability.",
    "sourceConfidence": "Lecture example.",
    "chapter": "7",
    "heading": "Users Can Define Nonsense Operations Using an Overloaded Operator",
    "category": "Lecture-highlighted",
    "pastFinalYears": [],
    "chapters": [
      "7"
    ],
    "examRefs": [],
    "lectureFlag": true,
    "otherExamFlag": true
  },
  {
    "id": "GE-18",
    "tier": 2,
    "tierLabel": "Lecture-supported",
    "prompt": "GE-18 — Widening vs. Narrowing Mixed-Mode Assignment in Java (\"Half of the Assignment\")",
    "ref": "Ch 07 - Voice 020 [33:25–34:15]; *Sebesta 10e* Secs. 7.4.1 & 7.8 (pp. 329–330, 341).",
    "code": "int a = 5; float b = 3.5f;\n  b = a;   // widening (int -> float): ALLOWED implicitly in Java\n  a = b;   // narrowing (float -> int): REJECTED implicitly (requires explicit cast (int)b)",
    "answer": "Java allows implicit widening conversions (smaller to larger type) in assignments, but rejects implicit narrowing conversions to prevent data loss.",
    "sourceConfidence": "Lecture example.",
    "chapter": "7",
    "heading": "Widening vs. Narrowing Mixed-Mode Assignment in Java (\"Half of the Assignment\")",
    "category": "Lecture-highlighted",
    "pastFinalYears": [],
    "chapters": [
      "7"
    ],
    "examRefs": [],
    "lectureFlag": true,
    "otherExamFlag": false
  },
  {
    "id": "GE-19",
    "tier": 2,
    "tierLabel": "Lecture-supported",
    "prompt": "GE-19 — History-Sensitive Subprogram (`static` Local Variable)",
    "ref": "Ch 09 - Voice 021 [29:15–30:47]; *Sebesta 10e* Sec. 9.4.1 (p. 398).",
    "code": "int counter() {\n      static int c = 0;   // initialized once; retains value across calls\n      return ++c;         // returns 1, then 2, then 3...\n  }",
    "answer": "A `static` local variable keeps its memory binding and value between subprogram invocations (unlike stack-dynamic locals), making the subprogram history-sensitive (e.g., a counter or pseudorandom number generator).",
    "sourceConfidence": "Lecture example + Reconstructed textbook answer.",
    "chapter": "9",
    "heading": "History-Sensitive Subprogram (`static` Local Variable)",
    "category": "Lecture-highlighted",
    "pastFinalYears": [],
    "chapters": [
      "9"
    ],
    "examRefs": [],
    "lectureFlag": true,
    "otherExamFlag": false
  },
  {
    "id": "GE-20",
    "tier": 2,
    "tierLabel": "Lecture-supported",
    "prompt": "GE-20 — Conflict Between Efficiency and Two-Way Data Transfer in Parameter Passing",
    "ref": "2023 Fall CS445 12th Wk Model G Q2(b)(iv) (p. 3); Ch 09 Part 2 - Voice 022 [09:48–11:40]; *Sebesta 10e* Sec. 9.5.7 (p. 414).",
    "code": "struct Big { int arr[1000]; };\n  void f1(struct Big b);         // pass-by-value: safe (1-way), but slow (copies 1000 ints)\n  void f2(struct Big *b);        // pass-by-ref: fast (address only), but 2-way (risks side effects)\n  void f3(const struct Big *b);  // compromise: fast + write-protected",
    "answer": "Good engineering favors one-way `pass-by-value` to prevent side effects, which is slow for large structures, whereas `pass-by-reference` is fast but allows unintended two-way mutation; `const` pointers resolve the conflict.",
    "sourceConfidence": "Lecture example + Reconstructed textbook answer.",
    "chapter": "9",
    "heading": "Conflict Between Efficiency and Two-Way Data Transfer in Parameter Passing",
    "category": "Lecture-highlighted",
    "pastFinalYears": [],
    "chapters": [
      "9"
    ],
    "examRefs": [],
    "lectureFlag": true,
    "otherExamFlag": true
  },
  {
    "id": "GE-21",
    "tier": 3,
    "tierLabel": "Historical non-final",
    "prompt": "GE-21 — Assignment as a Conditional Target in an Expression",
    "ref": "2023 Fall CS445 12th Wk Model G Q2(b)(i) (p. 3); 2024-2025 Midterm Model Answer Scan (p. 2, Q2(c)(ii)); *Sebesta 10e* Sec. 7.7.2 (p. 337).",
    "code": "($flag ? $total : $subtotal) = 0;   # Perl (also valid in C++: (flag ? x : y) = 0;)",
    "answer": "If `$flag` is true, `0` is assigned to `$total`; otherwise, `0` is assigned to `$subtotal`.",
    "sourceConfidence": "Official model answer + Reconstructed textbook answer.",
    "chapter": "7",
    "heading": "Assignment as a Conditional Target in an Expression",
    "category": "Previous non-final exam",
    "pastFinalYears": [],
    "chapters": [
      "7"
    ],
    "examRefs": [],
    "lectureFlag": false,
    "otherExamFlag": true
  },
  {
    "id": "GE-22",
    "tier": 3,
    "tierLabel": "Historical non-final",
    "prompt": "GE-22 — Not All Variables Have Names (Anonymous Variables)",
    "ref": "2022 - CS445 7th Week Exam (Sample Paper).docx (28/03/2022, p. 3, Q2(b)(i)); *Sebesta 10e* Secs. 5.3.1 & 6.11 (pp. 206, 290).",
    "code": "int *p = new int(5);   // heap-dynamic integer has no name; accessed only via *p",
    "answer": "Explicit heap-dynamic variables allocated with `new` are anonymous (nameless) and can only be referenced through a pointer.",
    "sourceConfidence": "Reconstructed textbook answer.",
    "chapter": "6",
    "heading": "Not All Variables Have Names (Anonymous Variables)",
    "category": "Previous non-final exam",
    "pastFinalYears": [],
    "chapters": [
      "5",
      "6"
    ],
    "examRefs": [],
    "lectureFlag": false,
    "otherExamFlag": true
  },
  {
    "id": "GE-23",
    "tier": 3,
    "tierLabel": "Historical non-final",
    "prompt": "GE-23 — Implicit Heap-Dynamic Variables",
    "ref": "2023 - 7th Week Exam.pdf (24/03/2015, CS345, p. 2, Q2(a)(iv)); 2016 - 7th Week Exam.pdf (7/11/2016, CS345, p. 2, Q2(a)(iv)); *Sebesta 10e* Sec. 5.4.3.4 (p. 218).",
    "code": "highs = [74, 84, 86, 90, 71];   // JavaScript: storage & type bound implicitly on assignment",
    "answer": "Storage allocation, type, and size are bound on the heap automatically whenever a value is assigned, with no explicit `new` or `delete`.",
    "sourceConfidence": "Reconstructed textbook answer.",
    "chapter": "5",
    "heading": "Implicit Heap-Dynamic Variables",
    "category": "Previous non-final exam",
    "pastFinalYears": [],
    "chapters": [
      "5"
    ],
    "examRefs": [],
    "lectureFlag": false,
    "otherExamFlag": true
  },
  {
    "id": "GE-24",
    "tier": 3,
    "tierLabel": "Historical non-final",
    "prompt": "GE-24 — A Variable May Have Different Addresses at Different Places in a Program",
    "ref": "2022 - CS445 7th Week Exam (Sample Paper).docx (28/03/2022, p. 3, Q2(b)(iii)); 2024 Fall 7th Wk Samples 1–3 (p. 4, Q2(b)(ii)); *Sebesta 10e* Sec. 5.3.2 (p. 207).",
    "code": "void f1() { int x = 1; }   // x has one memory address inside f1\n  void f2() { int x = 2; }   // x has a different memory address inside f2",
    "answer": "Two distinct local variables sharing the same name `x` in different functions/scopes are bound to different memory addresses at different places in the program.",
    "sourceConfidence": "Graded answer + Reconstructed textbook answer.",
    "chapter": "5",
    "heading": "A Variable May Have Different Addresses at Different Places in a Program",
    "category": "Previous non-final exam",
    "pastFinalYears": [],
    "chapters": [
      "5"
    ],
    "examRefs": [],
    "lectureFlag": false,
    "otherExamFlag": true
  },
  {
    "id": "GE-25",
    "tier": 3,
    "tierLabel": "Historical non-final",
    "prompt": "GE-25 — Multiple-Target Assignment",
    "ref": "2024-2025 Midterm Model Answer Scan (p. 2, Q2(c)(ii)); *Sebesta 10e* Secs. 7.7.5–7.7.6 (pp. 339–340).",
    "code": "sum = count = 0;   // C/C++/Java: assigns 0 to both count and sum in one statement",
    "answer": "Because `=` is right-associative and returns its assigned value, a single assignment statement assigns `0` to multiple target variables (`count`, then `sum`).",
    "sourceConfidence": "Official model answer (with conflation caveat) + Reconstructed textbook answer.",
    "chapter": "7",
    "heading": "Multiple-Target Assignment",
    "category": "Previous non-final exam",
    "pastFinalYears": [],
    "chapters": [
      "7"
    ],
    "examRefs": [],
    "lectureFlag": false,
    "otherExamFlag": true
  },
  {
    "id": "GE-26",
    "tier": 3,
    "tierLabel": "Historical non-final",
    "prompt": "GE-26 — Binding Operator Symbols to Operations at Language Design Time",
    "ref": "2022 - CS445 7th Week Exam (Sample Paper).docx (28/03/2022, p. 3, Q2(b)(iv)); 2024 Fall 7th Wk Samples 1–3 (p. 4, Q2(b)(iii)); *Sebesta 10e* Sec. 5.4.1 (p. 212).",
    "code": "int sum = x + y;   // '+' is bound to addition at language design time",
    "answer": "The association between the symbol `+` (or `*`, `/`, `++`) and its arithmetic operation is fixed when the language itself is designed.",
    "sourceConfidence": "Graded answer.",
    "chapter": "5",
    "heading": "Binding Operator Symbols to Operations at Language Design Time",
    "category": "Previous non-final exam",
    "pastFinalYears": [],
    "chapters": [
      "5"
    ],
    "examRefs": [],
    "lectureFlag": false,
    "otherExamFlag": true
  },
  {
    "id": "GE-27",
    "tier": 3,
    "tierLabel": "Historical non-final",
    "prompt": "GE-27 — Dynamic Type Binding",
    "ref": "2023 - 7th Week Exam.pdf (24/03/2015, CS345, p. 2, Q2(a)(iii)); 2016 - 7th Week Exam.pdf (7/11/2016, CS345, p. 2, Q2(a)(iii)); *Sebesta 10e* Sec. 5.4.2.2 (pp. 214–215).",
    "code": "# Python (or JavaScript):\n  x = 10        # x is bound to type int at run time\n  x = \"hello\"   # x is rebound to type string at run time via assignment",
    "answer": "In dynamic type binding, a variable's type is not declared in advance; it is bound (and can be rebound) at run time whenever a value is assigned to it.",
    "sourceConfidence": "Reconstructed textbook answer.",
    "chapter": "5",
    "heading": "Dynamic Type Binding",
    "category": "Previous non-final exam",
    "pastFinalYears": [],
    "chapters": [
      "5"
    ],
    "examRefs": [],
    "lectureFlag": false,
    "otherExamFlag": true
  }
];
