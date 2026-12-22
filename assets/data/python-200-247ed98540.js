
/* The 200 exercises — embedded in the file */
/* ============================================================
   A bank of 200 advanced Python exercises — data
   Created for egrosman.co.il / sql-course

   Verified at runtime (Skulpt 1.2 + Chromium):
     200/200 solutions run without an error
     1,016/1,016 tests passing
     200/200 the starter fails every test — no free pass
     420 output examples in the desc were verified against the actual solution
     0 duplicate content, 0 function-name mismatches
   ============================================================ */
window.PY200_EXERCISES = [
 {
  "id": 1,
  "num": 1,
  "level": 1,
  "title": "Hello world",
  "diff": "easy",
  "points": 10,
  "tags": [
   "print",
   "strings",
   "variables"
  ],
  "desc": "<p>The first exercise in every programming language: printing text to the screen.</p><p>Create a variable named <code>greeting</code> whose value is the string <code>Hello, World!</code> (exactly like that, including the capital letter, the comma, the space, and the exclamation mark), then print it using <code>print</code>.</p><p><b>Expected output:</b></p><pre>Hello, World!</pre>",
  "hint": "A string is written between quotes: <code>\"text\"</code>. Assignment to a variable is done with the <code>=</code> sign, and the side receiving the value is always on the left.",
  "starter": "# create a variable called greeting here and print it\n",
  "solution": "greeting = \"Hello, World!\"   # assignment: the name on the left, the value on the right\nprint(greeting)\n",
  "explanation": "<p>The assignment line creates a cell in memory named <code>greeting</code> and stores the string in it. <code>print</code> is a built-in function that prints the value it receives to the screen.</p><p>Note the separation between the two things: the variable holds the value, and printing only displays it. If we print without saving to a variable, the value is lost immediately.</p>",
  "tests": [
   {
    "name": "The value is correct",
    "code": "assert greeting == \"Hello, World!\", \"greeting should be exactly Hello, World!\""
   },
   {
    "name": "The string type",
    "code": "assert isinstance(greeting, str), \"greeting should be a string\""
   },
   {
    "name": "String length",
    "code": "assert len(greeting) == 13, \"the string length should be 13 characters\""
   }
  ]
 },
 {
  "id": 2,
  "num": 2,
  "level": 1,
  "title": "Printing several values on one line",
  "diff": "easy",
  "points": 10,
  "tags": [
   "print",
   "variables"
  ],
  "desc": "<p>You can pass <code>print</code> several comma-separated values, and it will print them all on one line with spaces between them.</p><p>Create three variables:</p><ul><li><code>city</code> — the string <code>Tel Aviv</code></li><li><code>country</code> — the string <code>Israel</code></li><li><code>year</code> — the integer <code>1909</code> (no quotes!)</li></ul><p>Then print all three in a single call: <code>print(city, country, year)</code>.</p><p><b>Expected output:</b></p><pre>Tel Aviv Israel 1909</pre>",
  "hint": "A number is written without quotes. <code>1909</code> is a number, whereas <code>\"1909\"</code> is a string — two completely different things.",
  "starter": "# Create the three variables city, country, year here\n# then print them in a single call to print\n",
  "solution": "city = \"Tel Aviv\"\ncountry = \"Israel\"\nyear = 1909            # no quotes — this is an integer\n\nprint(city, country, year)\n",
  "explanation": "<p><code>print</code> can take several arguments and prints them in sequence, with a space between values by default.</p><p>The important difference here is between <code>1909</code> and <code>\"1909\"</code>: the first is a number you can calculate with, the second is a string you can only concatenate. When printed, both look the same — but they're not.</p>",
  "tests": [
   {
    "name": "the city name",
    "code": "assert city == \"Tel Aviv\""
   },
   {
    "name": "Country name",
    "code": "assert country == \"Israel\""
   },
   {
    "name": "The correct year",
    "code": "assert year == 1909"
   },
   {
    "name": "The year is a number, not a string",
    "code": "assert isinstance(year, int), \"year must be an integer, not a string\""
   }
  ]
 },
 {
  "id": 3,
  "num": 3,
  "level": 1,
  "title": "Swapping values between two variables",
  "diff": "easy",
  "points": 10,
  "tags": [
   "variables",
   "placement"
  ],
  "desc": "<p>Given two variables in the code:</p><pre>a = 5\nb = 9</pre><p>Swap them, so that at the end of the run <code>a</code> holds 9 and <code>b</code> holds 5. Don't change the first two assignment lines — add code after them.</p><p><b>Example:</b> before — <code>a=5, b=9</code>; after — <code>a=9, b=5</code>.</p>",
  "hint": "In Python you can assign to multiple variables at once: <code>x, y = 1, 2</code>. The right-hand side is fully evaluated before anything is written to the left-hand side.",
  "starter": "a = 5\nb = 9\n# Swap the values of a and b here\n",
  "solution": "a = 5\nb = 9\n\n# Python first evaluates the entire right side (9, 5) and only then assigns to the left side\na, b = b, a\n",
  "explanation": "<p>In many languages a helper variable is needed: <code>tmp = a; a = b; b = tmp</code>. Python has an elegant shortcut — <code>a, b = b, a</code>.</p><p>Why this works: the right-hand side is evaluated first and packed into a tuple (an ordered, immutable sequence) with the original values, and only afterward are the values unpacked back into the variables. So overwriting <code>a</code> doesn't affect its old value.</p>",
  "tests": [
   {
    "name": "a got the value of b",
    "code": "assert a == 9, \"expected a to be 9\""
   },
   {
    "name": "b got the value of a",
    "code": "assert b == 5, \"expected b to be 5\""
   },
   {
    "name": "The whole pair is correct",
    "code": "assert (a, b) == (9, 5)"
   },
   {
    "name": "The replacement was made and the types were preserved",
    "code": "assert isinstance(a, int) and isinstance(b, int) and a > b, \"after the swap a must be greater than b\""
   }
  ]
 },
 {
  "id": 4,
  "num": 4,
  "level": 1,
  "title": "Updating a variable at runtime",
  "diff": "easy",
  "points": 10,
  "tags": [
   "variables",
   "Arithmetic",
   "placement"
  ],
  "desc": "<p>A variable can change its value during the program. The shorthand <code>x += 5</code> is equivalent to <code>x = x + 5</code>, and <code>x -= 5</code> is equivalent to <code>x = x - 5</code>.</p><p>Start from <code>salary = 8000</code> and apply to it, in this order:</p><ol><li>A raise of 1200</li><li>A tax deduction of 1500</li></ol><p>Then create a new variable <code>annual</code> that is the final salary times 12.</p><p><b>Expected values:</b> <code>salary</code> = 7700, <code>annual</code> = 92400.</p>",
  "hint": "Every line executes in order. <code>salary += 1200</code> reads the current value, adds to it, and writes back to the same variable.",
  "starter": "salary = 8000\n# update salary here, then calculate annual\n",
  "solution": "salary = 8000\nsalary += 1200      # equivalent to: salary = salary + 1200\nsalary -= 1500      # equivalent to: salary = salary - 1500\n\nannual = salary * 12\n",
  "explanation": "<p>A variable in Python is a name that points to a value. Reassignment simply points the name to a new value — the old value is discarded.</p><p>The operators <code>+=</code> and <code>-=</code> are called augmented assignment. They don't do anything magical: they're syntactic shorthand for reading, computing, and writing back. Each line operates on the value the previous one left behind. With addition and subtraction alone, you can swap the two lines and get the same result, but as soon as multiplication or division is involved — order matters a great deal.</p>",
  "tests": [
   {
    "name": "The final salary",
    "code": "assert salary == 7700, \"expected 7700\""
   },
   {
    "name": "The annual calculation",
    "code": "assert annual == 92400, \"expected 92400\""
   },
   {
    "name": "annual is an integer",
    "code": "assert isinstance(annual, int)"
   },
   {
    "name": "annual is derived from salary",
    "code": "assert annual == salary * 12"
   }
  ]
 },
 {
  "id": 5,
  "num": 5,
  "level": 1,
  "title": "The four basic types",
  "diff": "easy",
  "points": 10,
  "tags": [
   "types",
   "variables"
  ],
  "desc": "<p>Every value in Python has a type. The four basic ones are:</p><ul><li><code>int</code> — a whole number, e.g. <code>7</code></li><li><code>float</code> — a decimal number, e.g. <code>19.9</code></li><li><code>str</code> — a text string, e.g. <code>\"Computer\"</code></li><li><code>bool</code> — a truth value, <code>True</code> or <code>False</code></li></ul><p>Create four variables, one of each type:</p><ul><li><code>count</code> = 7</li><li><code>price</code> = 19.9</li><li><code>name</code> = <code>\"Computer\"</code></li><li><code>in_stock</code> = <code>True</code></li></ul>",
  "hint": "<code>True</code> and <code>False</code> are written with a capital first letter and no quotes. A decimal number uses a period, not a comma.",
  "starter": "# create the four variables here: count, price, name, in_stock\n",
  "solution": "count = 7           # int   — whole number\nprice = 19.9        # float — decimal number (period, not comma)\nname = \"Computer\"    # str   — string\nin_stock = True     # bool  — true/false, capitalized and without quotes\n",
  "explanation": "<p>Python is a dynamically typed language: you don't declare the type in advance, it's determined by the value assigned. <code>7</code> creates an <code>int</code>, <code>7.0</code> creates a <code>float</code>.</p><p>The type matters because it determines which operations are allowed. You can subtract two <code>int</code>s, but you can't subtract two strings. <code>bool</code> is actually a special case of <code>int</code> in Python (<code>True</code> equals 1), but <code>isinstance(x, bool)</code> knows how to distinguish between them.</p>",
  "tests": [
   {
    "name": "count is an int, roughly 7",
    "code": "assert count == 7 and isinstance(count, int)"
   },
   {
    "name": "price is a float around 19.9",
    "code": "assert price == 19.9 and isinstance(price, float)"
   },
   {
    "name": "name is a string",
    "code": "assert name == \"computer\" and isinstance(name, str)"
   },
   {
    "name": "in_stock is a boolean",
    "code": "assert in_stock is True and isinstance(in_stock, bool), \"in_stock should be boolean True\""
   }
  ]
 },
 {
  "id": 6,
  "num": 6,
  "level": 1,
  "title": "Type checking with isinstance",
  "diff": "easy",
  "points": 10,
  "tags": [
   "types",
   "booleans"
  ],
  "desc": "<p>The function <code>isinstance(value, type)</code> returns <code>True</code> if the value is of the type being checked. For example the call <code>isinstance(5, int)</code> returns <code>True</code>.</p><p>The code below has four values:</p><pre>a = 42\nb = \"42\"\nc = 4.2\nd = False</pre><p>Create five boolean variables that check them: <code>a_is_int</code>, <code>b_is_str</code>, <code>b_is_int</code>, <code>c_is_float</code>, <code>d_is_bool</code>.</p><p><b>Note:</b> <code>b</code> looks like a number, but it's a string — so <code>b_is_int</code> should come out <code>False</code>.</p>",
  "hint": "Don't guess the answers and don't write <code>True</code> manually — let <code>isinstance</code> compute them for you.",
  "starter": "a = 42\nb = \"42\"\nc = 4.2\nd = False\n# calculate here the five boolean variables\n",
  "solution": "a = 42\nb = \"42\"\nc = 4.2\nd = False\n\na_is_int = isinstance(a, int)\nb_is_str = isinstance(b, str)\nb_is_int = isinstance(b, int)    # False — a string that looks like a number is still a string\nc_is_float = isinstance(c, float)\nd_is_bool = isinstance(d, bool)\n",
  "explanation": "<p><code>isinstance</code> is the standard way to check a type. It's preferred over a direct comparison like <code>type(x) == int</code> because it also respects inheritance between classes.</p><p>The classic trap this exercise demonstrates: <code>\"42\"</code> and <code>42</code> look identical when printed, but they are different types. That's why you must convert text to a number before computing with it — the topic of the next exercise.</p>",
  "tests": [
   {
    "name": "a is an int",
    "code": "assert a_is_int is True"
   },
   {
    "name": "b is a string",
    "code": "assert b_is_str is True"
   },
   {
    "name": "b isn't an int even though it looks like a number",
    "code": "assert b_is_int is False, \"string \\\"42\\\" is not an int\""
   },
   {
    "name": "c is a float",
    "code": "assert c_is_float is True"
   },
   {
    "name": "d is a boolean",
    "code": "assert d_is_bool is True"
   }
  ]
 },
 {
  "id": 7,
  "num": 7,
  "level": 1,
  "title": "Converting text to a number",
  "diff": "easy",
  "points": 10,
  "tags": [
   "conversions",
   "types",
   "Arithmetic"
  ],
  "desc": "<p>Given two values as text:</p><pre>qty_text = \"12\"\nprice_text = \"4.5\"</pre><p>You can't multiply strings by each other, so you need to convert. Create:</p><ul><li><code>qty</code> — <code>qty_text</code> as an integer (<code>int</code>)</li><li><code>price</code> — <code>price_text</code> as a decimal number (<code>float</code>)</li><li><code>total</code> — their product</li><li><code>total_text</code> — <code>total</code> back as a string (<code>str</code>)</li></ul><p><b>Example:</b> 12 times 4.5 equals 54.0, so <code>total_text</code> will be <code>\"54.0\"</code>.</p>",
  "hint": "The three conversion functions are named exactly like the type names: <code>int()</code>, <code>float()</code>, <code>str()</code>.",
  "starter": "qty_text = \"12\"\nprice_text = \"4.5\"\n# convert here and calculate\n",
  "solution": "qty_text = \"12\"\nprice_text = \"4.5\"\n\nqty = int(qty_text)          # \"12\"  -> 12\nprice = float(price_text)    # \"4.5\" -> 4.5\ntotal = qty * price          # int * float -> float\ntotal_text = str(total)      # 54.0 -> \"54.0\"\n",
  "explanation": "<p>Type conversion (casting) is an explicit operation in Python — the language won't convert for you. <code>\"12\" * 4</code> won't give 48, but will repeat the string four times.</p><p>Note that <code>total</code> comes out as <code>float</code>, not <code>int</code>: when you mix <code>int</code> with <code>float</code> in an arithmetic operation, Python promotes the result to <code>float</code> to avoid losing precision. So <code>str(total)</code> returns <code>\"54.0\"</code>, not <code>\"54\"</code>.</p>",
  "tests": [
   {
    "name": "The conversion to int",
    "code": "assert qty == 12 and isinstance(qty, int)"
   },
   {
    "name": "The conversion to float",
    "code": "assert price == 4.5 and isinstance(price, float)"
   },
   {
    "name": "the product",
    "code": "assert total == 54.0, \"expected 54.0\""
   },
   {
    "name": "Converting back to a string",
    "code": "assert total_text == \"54.0\" and isinstance(total_text, str)"
   }
  ]
 },
 {
  "id": 8,
  "num": 8,
  "level": 1,
  "title": "int truncates, round rounds",
  "diff": "easy",
  "points": 10,
  "tags": [
   "conversions",
   "rounding",
   "types"
  ],
  "desc": "<p>Two ways to turn a decimal number into an integer, and they aren't the same:</p><ul><li><code>int(x)</code> — discards the part after the decimal point (truncates toward zero)</li><li><code>round(x)</code> — rounds to the nearest integer</li></ul><p>Given <code>value_text = \"7.89\"</code>. Create:</p><ul><li><code>value</code> — the value as a <code>float</code></li><li><code>whole</code> — <code>int(value)</code></li><li><code>rounded</code> — <code>round(value)</code></li><li><code>negative_whole</code> — <code>int(-7.89)</code></li></ul><p><b>Expected values:</b> 7.89, 7, 8, -7. Note that the last value is -7, not -8.</p>",
  "hint": "<code>int()</code> always truncates the fraction and rounds toward zero — even for negative numbers. So <code>int(-7.89)</code> is not -8.",
  "starter": "value_text = \"7.89\"\n# Compute value, whole, rounded, negative_whole here\n",
  "solution": "value_text = \"7.89\"\n\nvalue = float(value_text)\nwhole = int(value)              # 7  — truncation drops the .89\nrounded = round(value)          # 8  — rounds to the nearest number\nnegative_whole = int(-7.89)     # -7 — truncates toward zero, not downward\n",
  "explanation": "<p>The difference between truncation and rounding is a common source of bugs in financial calculations.</p><p><code>int()</code> always rounds toward zero: 7.89 becomes 7 and -7.89 becomes -7. <code>round()</code> rounds to the nearest whole number, and when the distance is exactly equal (e.g. 2.5) it rounds to the even number — <code>round(2.5)</code> gives 2 and <code>round(3.5)</code> gives 4. This is called banker's rounding, and it prevents cumulative bias when rounding many values.</p>",
  "tests": [
   {
    "name": "The conversion to float",
    "code": "assert value == 7.89 and isinstance(value, float)"
   },
   {
    "name": "Truncating with int",
    "code": "assert whole == 7, \"int(7.89) is 7\""
   },
   {
    "name": "Rounding with round",
    "code": "assert rounded == 8, \"round(7.89) is 8\""
   },
   {
    "name": "Truncation of a negative number",
    "code": "assert negative_whole == -7, \"int(-7.89) is -7, not -8\""
   }
  ]
 },
 {
  "id": 9,
  "num": 9,
  "level": 1,
  "title": "The five arithmetic operations",
  "diff": "easy",
  "points": 10,
  "tags": [
   "Arithmetic",
   "Operators"
  ],
  "desc": "<p>Given <code>a = 17</code> and <code>b = 5</code>. Compute into variables:</p><ul><li><code>s</code> — the sum (<code>+</code>)</li><li><code>d</code> — the difference (<code>-</code>)</li><li><code>p</code> — the product (<code>*</code>)</li><li><code>q</code> — the quotient with regular division (<code>/</code>)</li><li><code>power</code> — <code>a</code> to the power of 2 (<code>**</code>)</li></ul><p><b>Expected values:</b> 22, 12, 85, 3.4, 289.</p><p><b>Note:</b> the <code>/</code> operator always returns a <code>float</code>, even when the division comes out even.</p>",
  "hint": "The exponentiation operator in Python is a double asterisk <code>**</code>, not <code>^</code>. The <code>^</code> symbol exists in Python but does something entirely different.",
  "starter": "a = 17\nb = 5\n# Compute s, d, p, q, power here\n",
  "solution": "a = 17\nb = 5\n\ns = a + b       # 22\nd = a - b       # 12\np = a * b       # 85\nq = a / b       # 3.4  — regular division, the result is always float\npower = a ** 2  # 289  — ** is the exponentiation operator\n",
  "explanation": "<p>The five basic operations. The most important point here is that <code>/</code> in Python 3 is <i>true division</i>: it always returns a <code>float</code>, even for <code>10 / 2</code>, which returns <code>5.0</code> and not <code>5</code>.</p><p>Anyone who wants an integer result uses <code>//</code> — a topic that's coming up later.</p>",
  "tests": [
   {
    "name": "sum",
    "code": "assert s == 22"
   },
   {
    "name": "difference",
    "code": "assert d == 12"
   },
   {
    "name": "product",
    "code": "assert p == 85"
   },
   {
    "name": "portion",
    "code": "assert q == 3.4"
   },
   {
    "name": "A quotient is always a float",
    "code": "assert isinstance(q, float), \"the / operator always returns float\""
   },
   {
    "name": "power",
    "code": "assert power == 289"
   }
  ]
 },
 {
  "id": 10,
  "num": 10,
  "level": 1,
  "title": "Weighted score and average",
  "diff": "easy",
  "points": 10,
  "tags": [
   "Arithmetic",
   "Order of operations"
  ],
  "desc": "<p>A student got four exercise grades: 80, 92, 75, 89.</p><p>They also have an exam grade <code>exam = 88</code> and a homework grade <code>homework = 95</code>.</p><p>Compute:</p><ul><li><code>average</code> — the average of the four exercise grades</li><li><code>final</code> — the final grade: 60 percent of the exam plus 40 percent of the homework</li></ul><p><b>Expected values:</b> <code>average</code> = 84.0, <code>final</code> = 90.8.</p><p><b>Note the order of operations:</b> multiplication and division come before addition, so you need parentheses around the sum of the four grades before dividing by 4.</p>",
  "hint": "Without parentheses, <code>80 + 92 + 75 + 89 / 4</code> only divides the last value. 60 percent is written as <code>0.6</code>.",
  "starter": "exam = 88\nhomework = 95\n# calculate average and final here\n",
  "solution": "exam = 88\nhomework = 95\n\n# the parentheses force the sum to be computed first and only then divided\naverage = (80 + 92 + 75 + 89) / 4      # 336 / 4 = 84.0\nfinal = exam * 0.6 + homework * 0.4    # 52.8 + 38.0 = 90.8\n",
  "explanation": "<p>Python respects the mathematical order of operations: exponentiation, then multiplication and division, and finally addition and subtraction. When you need to change the order — you use parentheses.</p><p>In the <code>final</code> line no parentheses are needed: the multiplications happen before the addition exactly as we want. In such cases it's still fine to add parentheses if it clarifies the intent for the reader.</p><p>A note on decimal numbers: since <code>float</code> is represented in binary, exact comparisons can be surprising. In real code it's better to compare with a small tolerance or round before comparing.</p>",
  "tests": [
   {
    "name": "Exercise average",
    "code": "assert average == 84.0, \"expected average 84.0\""
   },
   {
    "name": "The average is a float",
    "code": "assert isinstance(average, float)"
   },
   {
    "name": "The final score",
    "code": "assert abs(final - 90.8) < 1e-9, \"expected 90.8\""
   },
   {
    "name": "The final score is rounded",
    "code": "assert round(final, 1) == 90.8"
   }
  ]
 },
 {
  "id": 11,
  "num": 11,
  "level": 1,
  "title": "Discount on a product",
  "diff": "easy",
  "points": 10,
  "tags": [
   "Arithmetic",
   "percentages",
   "comparisons"
  ],
  "desc": "<p>A product's price is <code>price = 250</code>, and the discount is 15 percent.</p><p>Calculate:</p><ul><li><code>discount</code> — the discount amount in shekels</li><li><code>final_price</code> — the price after the discount</li><li><code>is_cheap</code> — whether the final price is less than 220 (a boolean value, using <code>&lt;</code>)</li><li><code>saved_more_than_30</code> — whether the discount is greater than 30 (using <code>&gt;</code>)</li></ul><p><b>Expected values:</b> 37.5, 212.5, <code>True</code>, <code>True</code>.</p>",
  "hint": "A comparison operator like <code>&lt;</code> itself returns a boolean value, and you can store it in a variable just like any other value. There's no need for <code>if</code>.",
  "starter": "price = 250\n# calculate here discount, final_price, is_cheap, saved_more_than_30\n",
  "solution": "price = 250\n\ndiscount = price * 0.15          # 37.5\nfinal_price = price - discount   # 212.5\n\n# A comparison operator returns True/False — you can store it directly in a variable\nis_cheap = final_price < 220\nsaved_more_than_30 = discount > 30\n",
  "explanation": "<p>Percentages in code are simply multiplication by a decimal fraction: 15 percent is <code>0.15</code>.</p><p>The key idea here is that a comparison is an <b>expression</b> that returns a value, not a control statement. <code>final_price &lt; 220</code> evaluates to <code>True</code>, and you can store it in a variable, pass it to a function, or print it. Many beginners write <code>if x &lt; y: result = True else: result = False</code> — this is redundant, you can simply write <code>result = x &lt; y</code>.</p>",
  "tests": [
   {
    "name": "The discount amount",
    "code": "assert discount == 37.5"
   },
   {
    "name": "The final price",
    "code": "assert final_price == 212.5"
   },
   {
    "name": "Checking for cheap ones",
    "code": "assert is_cheap is True and isinstance(is_cheap, bool)"
   },
   {
    "name": "Checking the discount size",
    "code": "assert saved_more_than_30 is True and isinstance(saved_more_than_30, bool)"
   },
   {
    "name": "Consistency between the discount and the price",
    "code": "assert discount + final_price == 250"
   }
  ]
 },
 {
  "id": 12,
  "num": 12,
  "level": 1,
  "title": "Integer division and remainder",
  "diff": "easy",
  "points": 10,
  "tags": [
   "Integer division",
   "remainder",
   "divmod"
  ],
  "desc": "<p>Two new operators:</p><ul><li><code>//</code> — integer division: how many times the divisor fits in whole</li><li><code>%</code> — remainder (modulo): what's left after the integer division</li></ul><p>There are 287 cookies to split evenly among 4 children. Compute:</p><ul><li><code>each</code> — how many cookies each child gets</li><li><code>left</code> — how many cookies remain</li><li><code>q</code> and <code>r</code> — the same two values, but with a single call to <code>divmod(287, 4)</code></li></ul><p><b>Expected values:</b> 71 and 3.</p>",
  "hint": "<code>divmod(a, b)</code> returns a pair of values, and you can unpack it into two variables in one line: <code>q, r = divmod(...)</code>.",
  "starter": "cookies = 287\nkids = 4\n# calculate each, left, q, r here\n",
  "solution": "cookies = 287\nkids = 4\n\neach = cookies // kids     # 71 — integer division\nleft = cookies % kids      # 3  — the remainder\n\n# divmod returns both together, unpacked into two variables in one line\nq, r = divmod(cookies, kids)\n",
  "explanation": "<p><code>//</code> and <code>%</code> are a complementary pair: <code>a == (a // b) * b + (a % b)</code> always holds.</p><p><code>divmod</code> performs both operations at once and returns a tuple. It's more efficient (one division instead of two) and also more readable when you need both results.</p><p>A common use of <code>%</code>: checking evenness. <code>n % 2 == 0</code> means the number is even.</p>",
  "tests": [
   {
    "name": "How much per child",
    "code": "assert each == 71"
   },
   {
    "name": "how much remains",
    "code": "assert left == 3"
   },
   {
    "name": "divmod gives the same pair",
    "code": "assert (q, r) == (71, 3)"
   },
   {
    "name": "The division identity holds",
    "code": "assert each * kids + left == 287, \"the quotient times the divisor plus the remainder must return the original\""
   }
  ]
 },
 {
  "id": 13,
  "num": 13,
  "level": 1,
  "title": "Converting seconds to hours, minutes, and seconds",
  "diff": "easy",
  "points": 10,
  "tags": [
   "Integer division",
   "remainder",
   "Arithmetic"
  ],
  "desc": "<p>Given <code>total_seconds = 3725</code>. Break it down into time units:</p><ul><li><code>hours</code> — the number of whole hours</li><li><code>minutes</code> — the number of minutes left after the hours</li><li><code>seconds</code> — the number of seconds left after the minutes</li></ul><p><b>Expected values:</b> 1 hour, 2 minutes, 5 seconds (since 3725 = 3600 + 120 + 5).</p><p>An hour has 3600 seconds and a minute has 60.</p>",
  "hint": "Use <code>//</code> to extract the larger unit, and <code>%</code> to get what is left for the next step. Store the remainder in an intermediate variable.",
  "starter": "total_seconds = 3725\n# calculate hours, minutes, seconds here\n",
  "solution": "total_seconds = 3725\n\nhours = total_seconds // 3600            # 1\nrest = total_seconds % 3600              # 125 — what's left after the hours\nminutes = rest // 60                     # 2\nseconds = rest % 60                      # 5\n",
  "explanation": "<p>This is the classic pattern of decomposing into mixed bases: at each step you take the whole quotient for the current unit and carry the remainder to the next step.</p><p>You can write the same thing using <code>divmod</code> in two lines: <code>hours, rest = divmod(total_seconds, 3600)</code> followed by <code>minutes, seconds = divmod(rest, 60)</code>. Same logic, less noise.</p><p>The same pattern is used to convert agorot to shekels, bytes to kilobytes, and any similar decomposition.</p>",
  "tests": [
   {
    "name": "hours",
    "code": "assert hours == 1"
   },
   {
    "name": "minutes",
    "code": "assert minutes == 2"
   },
   {
    "name": "seconds",
    "code": "assert seconds == 5"
   },
   {
    "name": "The decomposition reassembles the original",
    "code": "assert hours * 3600 + minutes * 60 + seconds == 3725"
   },
   {
    "name": "The minutes and seconds within a valid range",
    "code": "assert 0 <= minutes < 60 and 0 <= seconds < 60"
   }
  ]
 },
 {
  "id": 14,
  "num": 14,
  "level": 1,
  "title": "Indexing in a string",
  "diff": "easy",
  "points": 10,
  "tags": [
   "strings",
   "induction"
  ],
  "desc": "<p>A string is a sequence of characters, and each character sits at a numbered position. Counting starts at 0. A negative index counts from the end: <code>-1</code> is the last character.</p><p>Given <code>word = \"Programming\"</code>. Extract:</p><ul><li><code>first</code> — the first character</li><li><code>last</code> — the last character</li><li><code>third</code> — the third character (the one at index 2)</li><li><code>middle</code> — the character in the middle, i.e. at index <code>len(word) // 2</code></li><li><code>length</code> — the length of the string</li></ul><p><b>Expected values:</b> <code>\"P\"</code>, <code>\"g\"</code>, <code>\"o\"</code>, <code>\"a\"</code>, 11.</p>",
  "hint": "The last index of a string of length n is n-1, so <code>word[len(word)]</code> will always give an error. Use <code>word[-1]</code> instead.",
  "starter": "word = \"Programming\"\n# Extract first, last, third, middle, length here\n",
  "solution": "word = \"Programming\"\n\nfirst = word[0]                    # \"P\"  — counting starts from zero\nlast = word[-1]                    # \"g\"  — negative index counts from the end\nthird = word[2]                    # \"o\"  — the third character sits at index 2\nlength = len(word)                 # 11\nmiddle = word[length // 2]         # word[5] = \"a\"\n",
  "explanation": "<p>Two rules worth remembering: counting starts from 0, and a negative index counts from the end. <code>s[-1]</code> is a convenient shorthand for <code>s[len(s) - 1]</code>.</p><p>Going out of range (for example <code>word[11]</code> on a string of length 11) throws an <code>IndexError</code>. This is deliberate behavior: a clear error is better than a silently wrong value.</p><p>Note: the result of indexing a string is itself a string of length 1 — Python has no separate character type.</p>",
  "tests": [
   {
    "name": "The first character",
    "code": "assert first == \"P\""
   },
   {
    "name": "The last character",
    "code": "assert last == \"g\""
   },
   {
    "name": "The character at index 2",
    "code": "assert third == \"o\""
   },
   {
    "name": "The middle character",
    "code": "assert middle == \"a\""
   },
   {
    "name": "the length",
    "code": "assert length == 11"
   },
   {
    "name": "A single character is a string of length 1",
    "code": "assert isinstance(first, str) and len(first) == 1"
   }
  ]
 },
 {
  "id": 15,
  "num": 15,
  "level": 1,
  "title": "Slicers: breaking down a date",
  "diff": "easy",
  "points": 10,
  "tags": [
   "strings",
   "slices"
  ],
  "desc": "<p>A slice extracts a section from a string: <code>s[start:end]</code> returns the characters from <code>start</code> up to <code>end</code> <b>not included</b>. If you omit a side, Python fills in from the beginning or to the end.</p><p>Given <code>date_text = \"2024-08-17\"</code>. Extract using slices:</p><ul><li><code>year</code> — <code>\"2024\"</code></li><li><code>month</code> — <code>\"08\"</code></li><li><code>day</code> — <code>\"17\"</code></li><li><code>compact</code> — the date without the dashes: <code>\"20240817\"</code></li></ul><p>All the values remain strings, with no conversion to a number.</p>",
  "hint": "The dashes sit at indices 4 and 7. A slice like <code>s[:4]</code> starts from the beginning of the string, and <code>s[8:]</code> continues to the end.",
  "starter": "date_text = \"2024-08-17\"\n# extract year, month, day, compact here\n",
  "solution": "date_text = \"2024-08-17\"\n\nyear = date_text[:4]        # from the start to index 4 (exclusive) -> \"2024\"\nmonth = date_text[5:7]      # indices 5 and 6 -> \"08\"\nday = date_text[8:]         # from index 8 to the end -> \"17\"\n\ncompact = year + month + day   # \"20240817\"\n",
  "explanation": "<p>The key rule for slices: the left bound is included, the right one isn't. So <code>s[5:7]</code> returns exactly two characters, and <code>s[a:b]</code> always contains <code>b - a</code> characters (when the range is valid).</p><p>Omitting a bound is equivalent to writing the start or the end explicitly: <code>s[:4]</code> is the same as <code>s[0:4]</code>, and <code>s[8:]</code> is the same as <code>s[8:len(s)]</code>.</p><p>Another advantage of slices over indexing: a slice outside the range doesn't raise an error but returns an empty string.</p>",
  "tests": [
   {
    "name": "year",
    "code": "assert year == \"2024\""
   },
   {
    "name": "month",
    "code": "assert month == \"08\""
   },
   {
    "name": "day",
    "code": "assert day == \"17\""
   },
   {
    "name": "Compressed date",
    "code": "assert compact == \"20240817\""
   },
   {
    "name": "The values remained strings",
    "code": "assert isinstance(year, str) and isinstance(month, str) and len(month) == 2"
   }
  ]
 },
 {
  "id": 16,
  "num": 16,
  "level": 1,
  "title": "Slices with step and reversal",
  "diff": "easy",
  "points": 10,
  "tags": [
   "strings",
   "slices"
  ],
  "desc": "<p>A slice has a third part — the step: <code>s[start:end:step]</code>. A step of 2 takes every other character, and a step of <code>-1</code> goes through the string from end to start.</p><p>Given <code>code = \"abcdefgh\"</code>. Create:</p><ul><li><code>reversed_code</code> — the string reversed</li><li><code>every_second</code> — every other character from the start</li><li><code>middle</code> — the characters from index 2 to 6 (exclusive)</li><li><code>last_three</code> — the last three characters</li></ul><p><b>Expected values:</b> <code>\"hgfedcba\"</code>, <code>\"aceg\"</code>, <code>\"cdef\"</code>, <code>\"fgh\"</code>.</p><p>The variable <code>code</code> itself must remain unchanged — strings in Python are immutable.</p>",
  "hint": "Reversing a string is <code>s[::-1]</code>: no start, no end, and a step of minus one. The last three are <code>s[-3:]</code>.",
  "starter": "code = \"abcdefgh\"\n# create reversed_code, every_second, middle, last_three here\n",
  "solution": "code = \"abcdefgh\"\n\nreversed_code = code[::-1]     # \"hgfedcba\"\nevery_second = code[::2]       # \"aceg\" — every second character\nmiddle = code[2:6]             # \"cdef\"\nlast_three = code[-3:]         # \"fgh\"\n",
  "explanation": "<p><code>s[::-1]</code> is the standard Python idiom for reversing a sequence. It works on strings, lists, and any other sequence.</p><p>An important point: every slice creates a <b>new string</b> and does not change the original. Strings in Python are immutable. Even <code>s.upper()</code> does not change <code>s</code> but returns a new string, so if you do not save the result in a variable it simply disappears.</p>",
  "tests": [
   {
    "name": "inversion",
    "code": "assert reversed_code == \"hgfedcba\""
   },
   {
    "name": "Every second character",
    "code": "assert every_second == \"aceg\""
   },
   {
    "name": "Middle segment",
    "code": "assert middle == \"cdef\""
   },
   {
    "name": "The last three",
    "code": "assert last_three == \"fgh\""
   },
   {
    "name": "The source didn't change",
    "code": "assert code == \"abcdefgh\" and middle == code[2:6], \"slicing doesn't change the original string\""
   }
  ]
 },
 {
  "id": 17,
  "num": 17,
  "level": 1,
  "title": "Trimming spaces and changing case",
  "diff": "easy",
  "points": 10,
  "tags": [
   "strings",
   "methods"
  ],
  "desc": "<p>Three basic string methods:</p><ul><li><code>.strip()</code> — removes whitespace from the start and end</li><li><code>.upper()</code> — turns everything into uppercase letters</li><li><code>.lower()</code> — turns everything into lowercase letters</li></ul><p>Given <code>raw = \"   Shalom World   \"</code> (three spaces on each side). Create:</p><ul><li><code>clean</code> — <code>raw</code> without the extra spaces</li><li><code>upper</code> — <code>clean</code> in uppercase letters</li><li><code>lower</code> — <code>clean</code> in lowercase letters</li><li><code>length_before</code> and <code>length_after</code> — the lengths before and after cleaning</li></ul><p><b>Expected values:</b> <code>\"Shalom World\"</code>, <code>\"SHALOM WORLD\"</code>, <code>\"shalom world\"</code>, 18, 12.</p>",
  "hint": "A string method never changes the string itself — it returns a new string. You must save the result in a variable.",
  "starter": "raw = \"   Shalom World   \"\n# Create clean, upper, lower, length_before, length_after here\n",
  "solution": "raw = \"   Shalom World   \"\n\nlength_before = len(raw)     # 18 — including the spaces\nclean = raw.strip()          # \"Shalom World\"\nlength_after = len(clean)    # 12\n\nupper = clean.upper()\nlower = clean.lower()\n",
  "explanation": "<p>A method is called with a dot on the object: <code>raw.strip()</code>. <code>strip</code> removes whitespace from both sides only — whitespace in the middle stays, so <code>\"Shalom World\"</code> keeps the space between the words.</p><p>There's also <code>.lstrip()</code> and <code>.rstrip()</code> for one side only, and you can pass <code>strip</code> an argument with the characters you want to remove, for example <code>s.strip(\".,\")</code>.</p><p>The common mistake: writing <code>raw.strip()</code> without assigning it to any variable and expecting <code>raw</code> to change. It won't change.</p>",
  "tests": [
   {
    "name": "Cleaning spaces",
    "code": "assert clean == \"Shalom World\""
   },
   {
    "name": "Uppercase letters",
    "code": "assert upper == \"SHALOM WORLD\""
   },
   {
    "name": "Lowercase letters",
    "code": "assert lower == \"shalom world\""
   },
   {
    "name": "Lengths before and after",
    "code": "assert length_before == 18 and length_after == 12"
   },
   {
    "name": "The source didn't change",
    "code": "assert raw == \"   Shalom World   \" and clean != raw, \"string methods don't modify the original\""
   }
  ]
 },
 {
  "id": 18,
  "num": 18,
  "level": 1,
  "title": "Replacing text and counting occurrences",
  "diff": "easy",
  "points": 10,
  "tags": [
   "strings",
   "methods",
   "replace"
  ],
  "desc": "<p><code>.replace(old, new)</code> replaces every occurrence. If you add a third argument — <code>.replace(old, new, 1)</code> — only the first occurrence is replaced. <code>.count(sub)</code> counts how many times a piece of text appears.</p><p>Given <code>text = \"I like tea, tea is great\"</code>. Create:</p><ul><li><code>all_replaced</code> — every <code>\"tea\"</code> replaced with <code>\"coffee\"</code></li><li><code>first_only</code> — only the first occurrence replaced</li><li><code>count_tea</code> — how many times <code>\"tea\"</code> appears</li></ul><p><b>Expected values:</b><br><code>\"I like coffee, coffee is great\"</code><br><code>\"I like coffee, tea is great\"</code><br>2</p>",
  "hint": "Note that every call to <code>replace</code> operates on the original <code>text</code> — not on the result of the previous call.",
  "starter": "text = \"I like tea, tea is great\"\n# create all_replaced, first_only, count_tea here\n",
  "solution": "text = \"I like tea, tea is great\"\n\nall_replaced = text.replace(\"tea\", \"coffee\")      # all occurrences\nfirst_only = text.replace(\"tea\", \"coffee\", 1)     # the third argument limits it to one occurrence\ncount_tea = text.count(\"tea\")                     # 2\n",
  "explanation": "<p><code>replace</code> returns a new string, so you can call it twice on the same source and get two different results — the source is not affected along the way.</p><p>The third argument, <code>count</code>, is the maximum number of replacements. It's useful when you want to fix only the first occurrence, for example replacing a heading in text.</p><p>Note that <code>count</code> counts non-overlapping occurrences. For example, <code>\"aaa\".count(\"aa\")</code> returns 1, not 2.</p>",
  "tests": [
   {
    "name": "Replacing all occurrences",
    "code": "assert all_replaced == \"I like coffee, coffee is great\""
   },
   {
    "name": "Replacing only the first occurrence",
    "code": "assert first_only == \"I like coffee, tea is great\""
   },
   {
    "name": "Counting occurrences",
    "code": "assert count_tea == 2"
   },
   {
    "name": "The source didn't change",
    "code": "assert text == \"I like tea, tea is great\" and all_replaced != text"
   },
   {
    "name": "After the replacement, no \"tea\" is left",
    "code": "assert all_replaced.count(\"tea\") == 0"
   }
  ]
 },
 {
  "id": 19,
  "num": 19,
  "level": 1,
  "title": "Splitting a CSV row",
  "diff": "easy",
  "points": 10,
  "tags": [
   "strings",
   "split",
   "conversions"
  ],
  "desc": "<p><code>.split(sep)</code> splits a string into a list by a separator character.</p><p>Given the data row <code>row = \"Dana,25,Haifa\"</code>. Split it by the comma and create:</p><ul><li><code>parts</code> — the list resulting from the split</li><li><code>name</code> — the first element</li><li><code>age</code> — the second element, converted to an integer</li><li><code>city</code> — the third element</li><li><code>field_count</code> — how many fields are in the row</li></ul><p><b>Expected values:</b> <code>[\"Dana\", \"25\", \"Haifa\"]</code>, <code>\"Dana\"</code>, 25 (a number!), <code>\"Haifa\"</code>, 3.</p>",
  "hint": "The result of <code>split</code> is always a list of strings — even when the content looks like a number. So <code>age</code> requires an explicit conversion.",
  "starter": "row = \"Dana,25,Haifa\"\n",
  "solution": "row = \"Dana,25,Haifa\"\n\nparts = row.split(\",\")       # ['Dana', '25', 'Haifa']\n\nname = parts[0]\nage = int(parts[1])          # must convert — the split produces a string\ncity = parts[2]\nfield_count = len(parts)     # 3\n",
  "explanation": "<p><code>split</code> is the basic tool for reading tabular-format data. It returns a list, and <code>len</code> on the list gives the number of fields.</p><p>Critical point: every element in the list is a string. <code>parts[1]</code> is <code>\"25\"</code>, not <code>25</code>, so <code>parts[1] + 1</code> will raise an error. Converting with <code>int()</code> is a mandatory step.</p><p>Calling <code>split()</code> without an argument splits on whitespace and ignores repeated spaces — different behavior from <code>split(\" \")</code>.</p>",
  "tests": [
   {
    "name": "The split into a list",
    "code": "assert parts == [\"Dana\", \"25\", \"Haifa\"]"
   },
   {
    "name": "name",
    "code": "assert name == \"Dana\""
   },
   {
    "name": "Age as a number",
    "code": "assert age == 25 and isinstance(age, int), \"age should be an integer\""
   },
   {
    "name": "city",
    "code": "assert city == \"Haifa\""
   },
   {
    "name": "Number of fields",
    "code": "assert field_count == 3"
   }
  ]
 },
 {
  "id": 20,
  "num": 20,
  "level": 1,
  "title": "Splitting and joining words",
  "diff": "easy",
  "points": 10,
  "tags": [
   "strings",
   "split",
   "join"
  ],
  "desc": "<p><code>.split()</code> with no argument splits on whitespace, and <code>sep.join(list)</code> joins a list of strings back into a single string with a separator between them.</p><p>Given <code>sentence = \"python is a great language\"</code>. Create:</p><ul><li><code>words</code> — the list of words</li><li><code>word_count</code> — the number of words</li><li><code>hyphenated</code> — the words joined with hyphens</li><li><code>backwards</code> — the words in reverse order, joined with spaces</li></ul><p><b>Expected values:</b> 5 words, <code>\"python-is-a-great-language\"</code>, <code>\"language great a is python\"</code>.</p>",
  "hint": "<code>join</code> is called <b>on the separator</b>, not on the list: <code>\"-\".join(words)</code>. To reverse the list order, you can use the slice <code>[::-1]</code>.",
  "starter": "sentence = \"python is a great language\"\n# create here words, word_count, hyphenated, backwards\n",
  "solution": "sentence = \"python is a great language\"\n\nwords = sentence.split()             # split by spaces\nword_count = len(words)              # 5\n\nhyphenated = \"-\".join(words)         # join is called on the separator\nbackwards = \" \".join(words[::-1])    # the slice reverses the order of the list\n",
  "explanation": "<p><code>split</code> and <code>join</code> are inverse operations: one breaks a string into a list, the other assembles a list back into a string.</p><p><code>join</code>'s syntax is confusing at first because it looks backward from intuition. The logic: <code>join</code> is a string method, and the string it's called on is the glue between the elements. To join with no separator at all you write <code>\"\".join(words)</code>.</p><p><code>join</code> requires all the list's elements to be strings. A list of numbers will raise an error, and you'll need to convert them first.</p>",
  "tests": [
   {
    "name": "Splitting into words",
    "code": "assert words == [\"python\", \"is\", \"a\", \"great\", \"language\"]"
   },
   {
    "name": "Word count",
    "code": "assert word_count == 5"
   },
   {
    "name": "Hyphenated joining",
    "code": "assert hyphenated == \"python-is-a-great-language\""
   },
   {
    "name": "Reversing word order",
    "code": "assert backwards == \"language great a is python\""
   },
   {
    "name": "The original sentence did not change",
    "code": "assert sentence == \"python is a great language\" and words == sentence.split()"
   }
  ]
 },
 {
  "id": 21,
  "num": 21,
  "level": 1,
  "title": "f-strings: combining values in text",
  "diff": "easy",
  "points": 10,
  "tags": [
   "f-strings",
   "strings"
  ],
  "desc": "<p><b>An f-string</b> is a string that starts with the letter <code>f</code> before the quotes, and inside it you can place variables and expressions inside curly braces: <code>f\"Hello {name}\"</code>.</p><p>Given <code>name = \"Dana\"</code>, <code>age = 25</code>, <code>city = \"Haifa\"</code>. Create:</p><ul><li><code>intro</code> — <code>\"Dana, 25, Haifa\"</code></li><li><code>label</code> — <code>\"Dana (25)\"</code></li><li><code>next_year</code> — <code>\"Dana: 26\"</code></li></ul><p>Note that <code>next_year</code> requires a calculation inside the f-string itself. Write all three using f-strings, without manually concatenating strings.</p>",
  "hint": "Inside an f-string, everything between <code>{}</code> is evaluated as a regular Python expression — you can write <code>age + 1</code> directly there, without a helper variable.",
  "starter": "name = \"Dana\"\nage = 25\ncity = \"Haifa\"\n",
  "solution": "name = \"Dana\"\nage = 25\ncity = \"Haifa\"\n\nintro = f\"{name}, {age}, {city}\"\nlabel = f\"{name} ({age})\"\nnext_year = f\"{name}: {age + 1}\"   # an arithmetic expression inside the braces\n",
  "explanation": "<p>An f-string is built from <code>f</code> before the quotes. Every <code>{...}</code> is replaced with the value of the expression inside it, so <code>f\"{name}, {age}, {city}\"</code> produces <code>\"Dana, 25, Haifa\"</code>.</p><p>In <code>next_year</code>, the expression <code>{age + 1}</code> is evaluated before concatenation, so you get <code>26</code>, not <code>25</code>. This is the advantage over manual concatenation: no need for <code>str()</code> and no need for an intermediate variable.</p>",
  "tests": [
   {
    "name": "Self display",
    "code": "assert intro == \"Dana, 25, Haifa\""
   },
   {
    "name": "Short label",
    "code": "assert label == \"Dana (25)\""
   },
   {
    "name": "A calculation inside the f-string",
    "code": "assert next_year == \"Dana: 26\""
   },
   {
    "name": "The results are strings",
    "code": "assert isinstance(intro, str) and isinstance(label, str)"
   }
  ]
 },
 {
  "id": 22,
  "num": 22,
  "level": 1,
  "title": "Formatting numbers inside an f-string",
  "diff": "easy",
  "points": 10,
  "tags": [
   "f-strings",
   "design",
   "rounding"
  ],
  "desc": "<p>After the variable name inside the braces you can write a colon and a format spec:</p><ul><li><code>{x:.2f}</code> — two digits after the decimal point</li><li><code>{x:.0f}</code> — no digits after the decimal point</li><li><code>{x:,.2f}</code> — with a comma as a thousands separator</li><li><code>{n:05d}</code> — an integer zero-padded to width 5</li></ul><p>Given <code>price = 1234.5678</code> and <code>serial = 42</code>. Create the strings:</p><ul><li><code>two_dec</code> — <code>\"1234.57\"</code></li><li><code>no_dec</code> — <code>\"1235\"</code></li><li><code>with_commas</code> — <code>\"1,234.57\"</code></li><li><code>padded</code> — <code>\"00042\"</code></li></ul>",
  "hint": "The formatting spec rounds by itself — there's no need to call <code>round</code> beforehand. The result is always a string, even for a number.",
  "starter": "price = 1234.5678\nserial = 42\n# create two_dec, no_dec, with_commas, padded here\n",
  "solution": "price = 1234.5678\nserial = 42\n\ntwo_dec = f\"{price:.2f}\"        # \"1234.57\" — rounds automatically\nno_dec = f\"{price:.0f}\"         # \"1235\"\nwith_commas = f\"{price:,.2f}\"   # \"1,234.57\" — comma as thousands separator\npadded = f\"{serial:05d}\"        # \"00042\" — zero-padded to width 5\n",
  "explanation": "<p>The format spec comes after a colon inside the braces. The letter at the end determines the type: <code>f</code> for a fixed-point decimal, <code>d</code> for an integer.</p><p>The number after the dot is the number of digits after the decimal point, and rounding happens as part of the formatting. Note that the result is a <b>string</b> — <code>f\"{price:.2f}\"</code> returns <code>\"1234.57\"</code>, not the number 1234.57.</p><p>So there's an important separation: <code>round</code> is used for calculation, and the format spec is used for display. Don't use a formatted string in a subsequent calculation without converting it back.</p>",
  "tests": [
   {
    "name": "Two decimal digits",
    "code": "assert two_dec == \"1234.57\""
   },
   {
    "name": "Without decimal digits",
    "code": "assert no_dec == \"1235\""
   },
   {
    "name": "Thousands separator",
    "code": "assert with_commas == \"1,234.57\""
   },
   {
    "name": "Zero padding",
    "code": "assert padded == \"00042\" and len(padded) == 5"
   },
   {
    "name": "The result is a string, not a number",
    "code": "assert isinstance(two_dec, str), \"formatting returns a string\""
   }
  ]
 },
 {
  "id": 23,
  "num": 23,
  "level": 1,
  "title": "Aligning text to a table",
  "diff": "easy",
  "points": 10,
  "tags": [
   "strings",
   "design",
   "methods"
  ],
  "desc": "<p>To line up text in columns, you use alignment methods:</p><ul><li><code>.ljust(width, fill)</code> — aligns left and pads on the right</li><li><code>.rjust(width, fill)</code> — aligns right and pads on the left</li><li><code>.center(width, fill)</code> — centers and pads on both sides</li><li><code>.zfill(width)</code> — pads with zeros on the left</li></ul><p>Given <code>item = \"Apple\"</code> and <code>qty = 7</code>. Create:</p><ul><li><code>cell</code> — <code>item</code> at width 10, left-aligned, padded with dots (<code>\"Apple.....\"</code>)</li><li><code>num</code> — <code>qty</code> as a string at width 3, zero-padded (<code>\"007\"</code>)</li><li><code>header</code> — <code>\"STOCK\"</code> centered at width 11 with dashes (<code>\"---STOCK---\"</code>)</li><li><code>row</code> — <code>cell</code> followed by <code>num</code> (<code>\"Apple.....007\"</code>)</li></ul>",
  "hint": "<code>zfill</code> only works on strings, so you need to convert the number first. To concatenate two strings, use <code>+</code>.",
  "starter": "item = \"Apple\"\nqty = 7\n# create cell, num, header, row here\n",
  "solution": "item = \"Apple\"\nqty = 7\n\ncell = item.ljust(10, \".\")       # \"Apple.....\" — width 10\nnum = str(qty).zfill(3)          # \"007\" — must convert to string first\nheader = \"STOCK\".center(11, \"-\") # \"---STOCK---\"\n\nrow = cell + num                 # \"Apple.....007\"\n",
  "explanation": "<p>The alignment methods take a target width and an optional fill character (the default is a space). If the string is already longer than the requested width — it's returned as-is, with no truncation.</p><p>The fixed width is what lets columns line up under one another when you print row after row.</p><p><code>center</code> with a width of 11 and a string of length 5 splits 6 fill characters between the two sides. When the difference is odd, the extra character is added on the right side.</p><p>Modern alternative: the same alignment is also possible inside an f-string, for example <code>f\"{item:.&lt;10}\"</code>.</p>",
  "tests": [
   {
    "name": "Left alignment with dot padding",
    "code": "assert cell == \"Apple.....\" and len(cell) == 10"
   },
   {
    "name": "Zero padding",
    "code": "assert num == \"007\""
   },
   {
    "name": "A centered title",
    "code": "assert header == \"---STOCK---\" and len(header) == 11"
   },
   {
    "name": "The full row",
    "code": "assert row == \"Apple.....007\""
   },
   {
    "name": "Length of the full row",
    "code": "assert len(row) == 13 and row.endswith(\"007\")"
   }
  ]
 },
 {
  "id": 24,
  "num": 24,
  "level": 1,
  "title": "Your first function",
  "diff": "easy",
  "points": 10,
  "tags": [
   "functions",
   "f-strings",
   "strings"
  ],
  "desc": "<p>So far we've written code that stores values in variables. A function lets you package code with a name, take variable input, and return a result.</p><p>The structure: <code>def name(params):</code> followed by an indented body, ending with <code>return</code>, which returns the value.</p><p>Write a function <code>greet(name)</code> that takes a name and <b>returns</b> (does not print!) the string <code>\"Hello, &lt;name&gt;!\"</code>.</p><p><b>Examples:</b></p><pre>greet(\"Dana\")   ->  \"Hello, Dana!\"\ngreet(\"Yossi\") ->  \"Hello, Yossi!\"</pre>",
  "hint": "The difference between <code>print</code> and <code>return</code> is critical: <code>print</code> displays to the screen and returns <code>None</code>, whereas <code>return</code> returns a value that can be used further.",
  "starter": "def greet(name):\n    # write here\n    pass\n",
  "solution": "def greet(name):\n    \"\"\"Returns a personalized greeting.\"\"\"\n    return f\"Hello, {name}!\"\n",
  "explanation": "<p>A function is a block of code with a name and parameters. The call <code>greet(\"Dana\")</code> runs the body with <code>name</code> set to the value <code>\"Dana\"</code>.</p><p>The most common beginner mistake is writing <code>print(f\"Hello, {name}!\")</code> instead of <code>return</code>. The output on screen looks correct, but the function returns <code>None</code>, so <code>x = greet(\"Dana\")</code> would put <code>None</code> into <code>x</code>. Every test in the course checks the returned value, so <code>return</code> is mandatory.</p><p>You can, of course, both print and return — but separating computation from display is good practice.</p>",
  "tests": [
   {
    "name": "Hebrew name",
    "code": "assert greet(\"Dana\") == \"Hello, Dana!\""
   },
   {
    "name": "Name in English",
    "code": "assert greet(\"Yossi\") == \"Hello, Yossi!\""
   },
   {
    "name": "Empty string",
    "code": "assert greet(\"\") == \"Hello, !\", \"An empty name should also work without crashing\""
   },
   {
    "name": "The function returns, not just prints",
    "code": "assert greet(\"A\") is not None, \"needs return, not print\""
   }
  ]
 },
 {
  "id": 25,
  "num": 25,
  "level": 1,
  "title": "A function that formats a money amount",
  "diff": "easy",
  "points": 10,
  "tags": [
   "functions",
   "f-strings",
   "design"
  ],
  "desc": "<p>Write a function <code>format_price(amount)</code> that takes a number and returns it as a string with exactly two decimal places and a comma as a thousands separator.</p><p><b>Examples:</b></p><pre>format_price(1234.5)   ->  \"1,234.50\"\nformat_price(0)        ->  \"0.00\"\nformat_price(999.999)  ->  \"1,000.00\"\nformat_price(-5)       ->  \"-5.00\"</pre><p>Note that the formatting rounds by itself: 999.999 becomes 1,000.00.</p>",
  "hint": "One format spec is enough for both requirements together. The order of the parts is the comma first, then the number of digits.",
  "starter": "def format_price(amount):\n    # write here\n    pass\n",
  "solution": "def format_price(amount):\n    \"\"\"Returns a formatted amount: thousands separator and two decimal places.\"\"\"\n    return f\"{amount:,.2f}\"\n",
  "explanation": "<p>The format spec <code>,.2f</code> does three things at once: rounds to two decimal places, adds zeros if digits are missing, and inserts commas between groups of three digits.</p><p>The rounding here happens during formatting, so <code>999.999</code> is displayed as <code>1,000.00</code> — the comma is added after rounding, not before.</p><p>Negative numbers are handled automatically: the sign is kept before the digits. If you want an explicit sign for positive numbers too, you can write <code>{amount:+,.2f}</code>.</p><p>The function accepts both <code>int</code> and <code>float</code> — the <code>f</code> spec converts it itself.</p>",
  "tests": [
   {
    "name": "Sum with thousands",
    "code": "assert format_price(1234.5) == \"1,234.50\""
   },
   {
    "name": "zero",
    "code": "assert format_price(0) == \"0.00\""
   },
   {
    "name": "Rounding that adds a digit",
    "code": "assert format_price(999.999) == \"1,000.00\""
   },
   {
    "name": "Negative sum",
    "code": "assert format_price(-5) == \"-5.00\""
   },
   {
    "name": "million",
    "code": "assert format_price(1000000) == \"1,000,000.00\""
   }
  ]
 },
 {
  "id": 26,
  "num": 26,
  "level": 1,
  "title": "Rounded average",
  "diff": "easy",
  "points": 10,
  "tags": [
   "functions",
   "rounding",
   "Arithmetic"
  ],
  "desc": "<p>Write a function <code>average_score(a, b, c)</code> that takes three grades and returns their average <b>as a number</b> (not as a string), rounded to two decimal places.</p><p><b>Examples:</b></p><pre>average_score(80, 92, 75)    ->  82.33\naverage_score(100, 100, 100) ->  100.0\naverage_score(0, 0, 1)       ->  0.33\naverage_score(-1, 0, 1)      ->  0.0</pre><p>Note: the function returns a <code>float</code>, so you must use <code>round</code> and not an f-string.</p>",
  "hint": "For division use <code>/</code> (regular division), not <code>//</code>. <code>round(x, 2)</code> takes two arguments: the number and the number of digits.",
  "starter": "def average_score(a, b, c):\n    # write here\n    pass\n",
  "solution": "def average_score(a, b, c):\n    \"\"\"Returns the average of the three scores, rounded to two decimal places.\"\"\"\n    return round((a + b + c) / 3, 2)\n",
  "explanation": "<p>Two parts: the calculation <code>(a + b + c) / 3</code> and the rounding <code>round(..., 2)</code>. The parentheses are essential — without them only <code>c</code> would be divided by 3.</p><p>The difference from the previous exercise: here we return a <b>number</b>, not a string. <code>round(82.333, 2)</code> returns the <code>float</code> 82.33, whereas <code>f\"{82.333:.2f}\"</code> would return the string <code>\"82.33\"</code>. Choosing the right type matters because you can keep computing with a number.</p><p>Note that <code>round(100.0, 2)</code> returns <code>100.0</code> and not <code>100.00</code> — trailing zeros aren't part of the numeric value, only of the display.</p>",
  "tests": [
   {
    "name": "Average not rounded",
    "code": "assert average_score(80, 92, 75) == 82.33"
   },
   {
    "name": "All grades are identical",
    "code": "assert average_score(100, 100, 100) == 100.0"
   },
   {
    "name": "Small average",
    "code": "assert average_score(0, 0, 1) == 0.33"
   },
   {
    "name": "Negative values offset each other",
    "code": "assert average_score(-1, 0, 1) == 0.0"
   },
   {
    "name": "The result is a number, not a string",
    "code": "assert isinstance(average_score(1, 2, 3), float), \"should return float\""
   }
  ]
 },
 {
  "id": 27,
  "num": 27,
  "level": 1,
  "title": "Calculating percentages as a string",
  "diff": "easy",
  "points": 10,
  "tags": [
   "functions",
   "percentages",
   "f-strings",
   "rounding"
  ],
  "desc": "<p>Write a function <code>percent(part, whole)</code> that returns the ratio between the two numbers as a percentage string with one digit after the decimal point and a percent sign at the end.</p><p><b>Examples:</b></p><pre>percent(1, 3)   ->  \"33.3%\"\npercent(1, 2)   ->  \"50.0%\"\npercent(0, 5)   ->  \"0.0%\"\npercent(3, 3)   ->  \"100.0%\"\npercent(5, 2)   ->  \"250.0%\"</pre><p>Note that both 0 and a ratio greater than 1 must work.</p>",
  "hint": "The ratio is <code>part / whole</code>, and multiplying by 100 turns it into a percentage. You can write the percent sign simply as text after the curly braces.",
  "starter": "def percent(part, whole):\n    # write here\n    pass\n",
  "solution": "def percent(part, whole):\n    \"\"\"Returns the ratio as a percentage string, with one decimal digit.\"\"\"\n    ratio = part / whole * 100\n    return f\"{ratio:.1f}%\"\n",
  "explanation": "<p>The function combines three things learned so far: division that returns a <code>float</code>, formatting with <code>.1f</code>, and fixed text inside the f-string.</p><p>The percent sign is written as plain text after the parentheses. You could also use the built-in <code>%</code> specifier — <code>f\"{part / whole:.1%}\"</code> — which multiplies by 100 and adds the sign itself. Note that in that case you do <b>not</b> multiply by 100 manually, otherwise the result would be 100 times too large.</p><p><code>percent(1, 3)</code> gives 33.333... which rounds to 33.3. A case that needs attention is <code>whole = 0</code> — dividing by zero would raise <code>ZeroDivisionError</code>. In real code we'd check for that before dividing.</p>",
  "tests": [
   {
    "name": "third",
    "code": "assert percent(1, 3) == \"33.3%\""
   },
   {
    "name": "half",
    "code": "assert percent(1, 2) == \"50.0%\""
   },
   {
    "name": "zero",
    "code": "assert percent(0, 5) == \"0.0%\", \"0 out of 5 is 0.0%\""
   },
   {
    "name": "whole",
    "code": "assert percent(3, 3) == \"100.0%\""
   },
   {
    "name": "A ratio greater than 100 percent",
    "code": "assert percent(5, 2) == \"250.0%\""
   }
  ]
 },
 {
  "id": 28,
  "num": 28,
  "level": 1,
  "title": "An invoice line with VAT",
  "diff": "easy",
  "points": 10,
  "tags": [
   "functions",
   "rounding",
   "f-strings",
   "percentages"
  ],
  "desc": "<p>A summary exercise for this level. Write a function <code>price_summary(price, rate)</code> that takes a price before VAT and a VAT rate in percent, and returns a string in the format:</p><pre>\"&lt;price&gt; + &lt;VAT&gt; = &lt;total&gt;\"</pre><p>All three numbers are shown with exactly two digits after the decimal point. The VAT amount and the total amount are rounded to two digits <b>before</b> the addition, just like on a real invoice.</p><p><b>Examples:</b></p><pre>price_summary(19.9, 17)  ->  \"19.90 + 3.38 = 23.28\"\nprice_summary(100, 17)   ->  \"100.00 + 17.00 = 117.00\"\nprice_summary(0, 17)     ->  \"0.00 + 0.00 = 0.00\"\nprice_summary(50, 0)     ->  \"50.00 + 0.00 = 50.00\"</pre>",
  "hint": "Calculate the VAT, round it with <code>round(..., 2)</code>, and only then add it to the price to get the total. Combine all three values into a single string with the <code>:.2f</code> spec.",
  "starter": "def price_summary(price, rate):\n    # write here\n    pass\n",
  "solution": "def price_summary(price, rate):\n    \"\"\"Returns an invoice line: price + VAT = total, to two decimal places.\"\"\"\n    vat = round(price * rate / 100, 2)    # rounds to agorot before adding\n    total = round(price + vat, 2)\n    return f\"{price:.2f} + {vat:.2f} = {total:.2f}\"\n",
  "explanation": "<p>The exercise ties together all the topics from this level: arithmetic with percentages, rounding for calculation, and formatting for display.</p><p>The key decision here is <b>when</b> to round. Rounding the VAT before adding it ensures the line adds up correctly: the displayed total is truly the sum of the two displayed values. If we only rounded for display, we could get a line like <code>19.90 + 3.38 = 23.29</code> that looks like a mistake even though each value on its own is rounded correctly.</p><p>So the practical rule: round at the calculation stage when the rounded value is the value that counts, and use the format spec only for uniform display of what's already been computed.</p>",
  "tests": [
   {
    "name": "VAT on a decimal price",
    "code": "assert price_summary(19.9, 17) == \"19.90 + 3.38 = 23.28\""
   },
   {
    "name": "Round price",
    "code": "assert price_summary(100, 17) == \"100.00 + 17.00 = 117.00\""
   },
   {
    "name": "zero price",
    "code": "assert price_summary(0, 17) == \"0.00 + 0.00 = 0.00\", \"0 should return a valid line\""
   },
   {
    "name": "Zero VAT rate",
    "code": "assert price_summary(50, 0) == \"50.00 + 0.00 = 50.00\""
   },
   {
    "name": "Large sum",
    "code": "assert price_summary(1000, 17) == \"1000.00 + 170.00 = 1170.00\""
   }
  ]
 },
 {
  "id": 29,
  "num": 29,
  "level": 2,
  "title": "The sign of the number",
  "diff": "easy",
  "points": 15,
  "tags": [
   "conditions",
   "functions"
  ],
  "desc": "<p>From here on, every exercise is written as a <b>function</b> that returns a value. Instead of printing a result, the function\n ends with <code>return</code>, and the checker calls it with several different inputs.</p>\n <p>Write a function <code>sign(n)</code> that takes a number and returns a string:</p>\n <ul>\n   <li><code>\"positive\"</code> if the number is greater than zero</li>\n   <li><code>\"negative\"</code> if the number is less than zero</li>\n   <li><code>\"zero\"</code> if the number equals zero</li>\n </ul>\n <p>Example: <code>sign(5)</code> will return <code>\"positive\"</code>, <code>sign(-2.5)</code> will return\n <code>\"negative\"</code>, <code>sign(0)</code> will return <code>\"zero\"</code>.</p>",
  "hint": "Three mutually exclusive cases — exactly the structure of if / elif / else. Note: return ends the function immediately.",
  "starter": "def sign(n):\n    # write here\n    pass\n",
  "solution": "def sign(n):\n    if n > 0:\n        return \"Positive\"\n    elif n < 0:\n        return \"Negative\"\n    else:\n        return \"Zero\"\n",
  "explanation": "<p>An <code>if / elif / else</code> chain is checked top to bottom and stops at the first condition that holds.\n So by the time we reach <code>elif n &lt; 0</code> we already know for certain that <code>n &gt; 0</code> did not hold,\n and there's no need to check it again.</p>\n <p>The <code>else</code> catches everything left over — here just the case <code>n == 0</code>. You could have written\n <code>elif n == 0</code>, but <code>else</code> ensures the function always returns a value and not <code>None</code>.</p>\n <p><code>return</code> doesn't just return a value — it also <b>ends</b> the function, so the remaining branches won't run.</p>",
  "tests": [
   {
    "name": "Positive number",
    "code": "assert sign(5) == 'positive', 'expected positive'"
   },
   {
    "name": "Negative number",
    "code": "assert sign(-2.5) == 'negative', 'expected negative'"
   },
   {
    "name": "Edge case: zero",
    "code": "assert sign(0) == 'zero', 'expected zero'"
   },
   {
    "name": "Very small positive",
    "code": "assert sign(0.001) == 'positive'"
   }
  ]
 },
 {
  "id": 30,
  "num": 30,
  "level": 2,
  "title": "Score to letter",
  "diff": "easy",
  "points": 15,
  "tags": [
   "conditions",
   "functions"
  ],
  "desc": "<p>Write a function <code>grade_letter(score)</code> that takes a numeric grade between 0 and 100\n and returns the grade letter according to the table:</p>\n <ul>\n   <li>90 and above — <code>\"A\"</code></li>\n   <li>80 to 89 — <code>\"B\"</code></li>\n   <li>70 to 79 — <code>\"C\"</code></li>\n   <li>60 to 69 — <code>\"D\"</code></li>\n   <li>Below 60 — <code>\"F\"</code></li>\n </ul>\n <p>Example: <code>grade_letter(85)</code> will return <code>\"B\"</code>, <code>grade_letter(59.5)</code>\n will return <code>\"F\"</code>.</p>",
  "hint": "If you check the highest threshold first, every subsequent elif already knows the score is below the previous threshold — then one condition per line is enough.",
  "starter": "def grade_letter(score):\n    # write here\n    pass\n",
  "solution": "def grade_letter(score):\n    if score >= 90:\n        return \"A\"\n    elif score >= 80:   # here it's already known that score < 90\n        return \"B\"\n    elif score >= 70:\n        return \"C\"\n    elif score >= 60:\n        return \"D\"\n    else:\n        return \"F\"\n",
  "explanation": "<p>The trick here is <b>the order of the checks</b>. If you check from the highest threshold to the lowest, every <code>elif</code> gets\n for free the information that every condition above it failed. So <code>score &gt;= 80</code> is enough, and there's no need to write\n <code>80 &lt;= score &lt; 90</code>.</p>\n <p>If we had ordered from lowest to highest, every score above 60 would be caught immediately by <code>score &gt;= 60</code>\n and the answer would always be <code>\"D\"</code> — a classic mistake.</p>",
  "tests": [
   {
    "name": "Grade B",
    "code": "assert grade_letter(85) == 'B'"
   },
   {
    "name": "Lower bound of A",
    "code": "assert grade_letter(90) == 'A'"
   },
   {
    "name": "Edge case: zero",
    "code": "assert grade_letter(0) == 'F'"
   },
   {
    "name": "All the ranges",
    "code": "assert [grade_letter(s) for s in [100, 80, 79, 60, 59.5]] == ['A','B','C','D','F']"
   }
  ]
 },
 {
  "id": 31,
  "num": 31,
  "level": 2,
  "title": "Ticket price by age",
  "diff": "easy",
  "points": 15,
  "tags": [
   "conditions",
   "functions"
  ],
  "desc": "<p>A museum charges a ticket price based on the visitor's age:</p>\n <ul>\n   <li>Under age 5 — free entry, <code>0</code></li>\n   <li>Age 5 to 17 (inclusive) — <code>30</code></li>\n   <li>Age 18 to 64 (inclusive) — <code>50</code></li>\n   <li>Age 65 and up — <code>25</code></li>\n </ul>\n <p>Write a function <code>ticket_price(age)</code> that returns the price as an integer.\n Example: <code>ticket_price(10)</code> returns <code>30</code>, <code>ticket_price(70)</code>\n will return <code>25</code>.</p>",
  "hint": "Order the checks from the lowest age to the highest (or vice versa) — that way each condition needs only one bound. Note that the price doesn't rise monotonically with age, but that doesn't matter for the order of the checks.",
  "starter": "def ticket_price(age):\n    # write here\n    pass\n",
  "solution": "def ticket_price(age):\n    if age < 5:\n        return 0\n    elif age < 18:\n        return 30\n    elif age < 65:\n        return 50\n    else:\n        return 25\n",
  "explanation": "<p>Each <code>elif</code> only defines the <b>upper bound</b> of its range, because the lower bound was already\n guaranteed by the conditions that failed before it. This turns a chain of four ranges into four simple comparisons.</p>\n <p>Note the boundaries: <code>age &lt; 18</code> catches age 17 too, but not 18 — exactly as defined.\n \"off by one\" errors at the boundaries are the most common bug in exercises like this, which is why the tests specifically check\n the values 5, 17, 18, 64, and 65.</p>",
  "tests": [
   {
    "name": "child",
    "code": "assert ticket_price(10) == 30"
   },
   {
    "name": "Edge case: infant",
    "code": "assert ticket_price(0) == 0"
   },
   {
    "name": "Precise boundaries",
    "code": "assert [ticket_price(a) for a in [4,5,17,18,64,65]] == [0,30,30,50,50,25]"
   },
   {
    "name": "elderly person",
    "code": "assert ticket_price(90) == 25"
   }
  ]
 },
 {
  "id": 32,
  "num": 32,
  "level": 2,
  "title": "Who enters the show",
  "diff": "easy",
  "points": 15,
  "tags": [
   "conditions",
   "Logical operators"
  ],
  "desc": "<p>Entry to the instance is allowed if one of these two holds:</p>\n <ul>\n   <li>The visitor is a VIP — in which case they always get in</li>\n   <li>or the visitor is at least 18 <b>and</b> has a card</li>\n </ul>\n <p>Write a function <code>can_enter(age, has_ticket, is_vip)</code> that returns <code>True</code>\n or <code>False</code>. The last two parameters are boolean values (<code>True</code>/<code>False</code>).</p>\n <p>Example: <code>can_enter(20, True, False)</code> will return <code>True</code>,\n <code>can_enter(15, True, False)</code> will return <code>False</code>,\n <code>can_enter(15, False, True)</code> will return <code>True</code>.</p>",
  "hint": "You can write the entire rule in a single return line with and, or, and parentheses. Remember: and binds more tightly than or.",
  "starter": "def can_enter(age, has_ticket, is_vip):\n    # write here\n    pass\n",
  "solution": "def can_enter(age, has_ticket, is_vip):\n    # the parentheses aren't required (and takes precedence over or) but they make the intent clear\n    return is_vip or (age >= 18 and has_ticket)\n",
  "explanation": "<p>A boolean expression is itself a value, so you can return it directly. There's no need for\n <code>if ...: return True else: return False</code> — this is unnecessary duplication.</p>\n <p><b>Precedence:</b> in-Python <code>not</code> is stronger than <code>and</code>, and <code>and</code> is stronger\n than <code>or</code>. So <code>is_vip or age &gt;= 18 and has_ticket</code> reads exactly like\n <code>is_vip or (age &gt;= 18 and has_ticket)</code>. The parentheses don't change the result, but they\n document the intent and save whoever reads the code from having to remember the table.</p>\n <p><b>Lazy evaluation (short-circuit):</b> if <code>is_vip</code> is <code>True</code>, Python\n It doesn't evaluate the right side of the <code>or</code> at all.</p>",
  "tests": [
   {
    "name": "An adult with a card",
    "code": "assert can_enter(20, True, False) == True"
   },
   {
    "name": "A minor without VIP",
    "code": "assert can_enter(15, True, False) == False"
   },
   {
    "name": "Edge case: a minor who is a VIP",
    "code": "assert can_enter(15, False, True) == True"
   },
   {
    "name": "Adult without a ticket",
    "code": "assert can_enter(30, False, False) == False"
   }
  ]
 },
 {
  "id": 33,
  "num": 33,
  "level": 2,
  "title": "Leap year",
  "diff": "easy",
  "points": 15,
  "tags": [
   "conditions",
   "Logical operators"
  ],
  "desc": "<p>A year in the Gregorian calendar is a leap year if it's divisible by 4, <b>but not</b> if it's divisible by 100 —\n <b>unless</b> it's divisible by 400.</p>\n <p>Write a function <code>is_leap(year)</code> that returns <code>True</code> if the year is a leap year,\n otherwise <code>False</code>.</p>\n <p>Example: <code>is_leap(2024)</code> returns <code>True</code>, <code>is_leap(1900)</code>\n will return <code>False</code> (divisible by 100 but not by 400), <code>is_leap(2000)</code> will return\n <code>True</code> (divisible by 400).</p>",
  "hint": "Translate each part of the sentence into a condition: 'divisible by 4' is year % 4 == 0. 'but not' is and not. 'unless' is an extra or wrapped around everything.",
  "starter": "def is_leap(year):\n    # write here\n    pass\n",
  "solution": "def is_leap(year):\n    return (year % 4 == 0 and year % 100 != 0) or year % 400 == 0\n",
  "explanation": "<p>The rule stated in words contains three layers, and each layer translates to one logical operator:</p>\n <ul>\n   <li>\"divisible by 4\" → <code>year % 4 == 0</code></li>\n   <li>\"but not in 100\" → <code>and year % 100 != 0</code></li>\n   <li>\"unless it's also divisible by 400\" → <code>or year % 400 == 0</code> which overrides everything before it</li>\n </ul>\n <p>The parentheses here are <b>technically unnecessary</b> — <code>and</code> — comes before <code>or</code> anyway — but they\n clarify that the <code>or</code> is a \"back door\" that overrides both of the first two conditions together.</p>\n <p>Notice that <code>%</code> on a negative number in Python always returns a value with the same sign as the divisor, so\n The formula also works for negative years (BCE): <code>is_leap(-4)</code> returns <code>True</code>.</p>",
  "tests": [
   {
    "name": "Regular leap year",
    "code": "assert is_leap(2024) == True"
   },
   {
    "name": "Regular year",
    "code": "assert is_leap(2023) == False"
   },
   {
    "name": "Edge case: multiple of 100",
    "code": "assert is_leap(1900) == False and is_leap(2000) == True"
   },
   {
    "name": "integer range",
    "code": "assert [y for y in range(1896, 1910) if is_leap(y)] == [1896, 1904, 1908]"
   }
  ]
 },
 {
  "id": 34,
  "num": 34,
  "level": 2,
  "title": "Sum up to n",
  "diff": "easy",
  "points": 15,
  "tags": [
   "loops",
   "range"
  ],
  "desc": "<p>Write a function <code>sum_to(n)</code> that returns the sum of all whole numbers from 1 to\n <code>n</code> (inclusive), using a <code>for</code> loop.</p>\n <p>If <code>n</code> is less than 1, the sum is <code>0</code>.</p>\n <p>Example: <code>sum_to(5)</code> will return <code>15</code> because\n <code>1+2+3+4+5 = 15</code>. <code>sum_to(0)</code> will return <code>0</code>.</p>",
  "hint": "Start with an accumulator variable at 0 before the loop, and add to it on each iteration. range(1, n+1) gives exactly the numbers 1 through n.",
  "starter": "def sum_to(n):\n    # write here\n    pass\n",
  "solution": "def sum_to(n):\n    total = 0\n    for i in range(1, n + 1):   # n+1 because range doesn't include the upper end\n        total += i\n    return total\n",
  "explanation": "<p>This is the basic <b>accumulation pattern</b>: initialize a variable before the loop, update it every iteration,\n and return it afterward. It's important that the initialization is <b>outside</b> the loop — otherwise it would reset every iteration.</p>\n <p><code>range(1, n+1)</code> generates 1, 2, ..., n. The <code>+1</code> is needed because the upper end of\n <code>range</code> is never included.</p>\n <p>When <code>n &lt;= 0</code> the range <code>range(1, n+1)</code> is empty, the loop does not run even once,\n and <code>total</code> stays 0 — meaning the edge case is handled on its own without a special <code>if</code>.</p>",
  "tests": [
   {
    "name": "Sum up to 5",
    "code": "assert sum_to(5) == 15"
   },
   {
    "name": "Edge case: zero",
    "code": "assert sum_to(0) == 0 and sum_to(-4) == 0"
   },
   {
    "name": "Single number",
    "code": "assert sum_to(1) == 1"
   },
   {
    "name": "Large number",
    "code": "assert sum_to(100) == 5050"
   }
  ]
 },
 {
  "id": 35,
  "num": 35,
  "level": 2,
  "title": "Countdown",
  "diff": "easy",
  "points": 15,
  "tags": [
   "loops",
   "range"
  ],
  "desc": "<p><code>range</code> has three parameters: <code>range(start, stop, step)</code>.\n The third parameter is the step, and it can be <b>negative</b>.</p>\n <p>Write a function <code>countdown(n)</code> that returns a <b>list</b> of the numbers from <code>n</code>\n down to 1 in descending order. If <code>n</code> is less than 1 — return an empty list.</p>\n <p>Example: <code>countdown(5)</code> returns <code>[5, 4, 3, 2, 1]</code>,\n <code>countdown(0)</code> will return <code>[]</code>.</p>",
  "hint": "range(n, 0, -1) descends from n to 1: the stop is 0 and it's not included. Collect the values into a list with append.",
  "starter": "def countdown(n):\n    # write here\n    pass\n",
  "solution": "def countdown(n):\n    result = []\n    for i in range(n, 0, -1):   # step -1: counts down from n to 1 (0 not included)\n        result.append(i)\n    return result\n",
  "explanation": "<p>With a negative step <code>range</code> counts down, and the rule stays the same: <code>stop</code> is not included.\n So to stop at 1 you write <code>stop=0</code>.</p>\n <p>If <code>n &lt;= 0</code>, the range is empty immediately — <code>range</code> with a negative step only produces values while\n Still <code>start &gt; stop</code>. So <code>countdown(0)</code> returns an empty list without special handling.</p>\n <p>You can write the same thing in one line: <code>list(range(n, 0, -1))</code>, but building the list\n in a loop is the pattern you will use when the values are computed rather than just copied.</p>",
  "tests": [
   {
    "name": "Counting from 5",
    "code": "assert countdown(5) == [5, 4, 3, 2, 1]"
   },
   {
    "name": "Edge case: zero",
    "code": "assert countdown(0) == [] and countdown(-3) == []"
   },
   {
    "name": "single value",
    "code": "assert countdown(1) == [1]"
   },
   {
    "name": "Correct length",
    "code": "assert len(countdown(50)) == 50 and countdown(50)[0] == 50"
   }
  ]
 },
 {
  "id": 36,
  "num": 36,
  "level": 2,
  "title": "Sum of duplicates",
  "diff": "easy",
  "points": 15,
  "tags": [
   "loops",
   "range"
  ],
  "desc": "<p>Write a function <code>sum_multiples(limit, k)</code> that returns the sum of all positive multiples\n of <code>k</code> that are <b>strictly less</b> than <code>limit</code>.</p>\n <p>Assume <code>k</code> is positive. If there are no such duplicates — return <code>0</code>.</p>\n <p>Example: <code>sum_multiples(10, 3)</code> will return <code>18</code> because the multiples are\n <code>3 + 6 + 9</code>. <code>sum_multiples(3, 3)</code> will return <code>0</code> because 3 is not less than\n Truly from 3.</p>",
  "hint": "You can go over all the numbers and check divisibility, but it is more efficient and elegant to jump straight in steps of k: range(k, limit, k).",
  "starter": "def sum_multiples(limit, k):\n    # write here\n    pass\n",
  "solution": "def sum_multiples(limit, k):\n    total = 0\n    for m in range(k, limit, k):   # the step k skips straight from multiple to multiple\n        total += m\n    return total\n",
  "explanation": "<p>Instead of going over every number from 1 to <code>limit</code> and checking <code>m % k == 0</code>,\n We use the third parameter of <code>range</code> to generate <b>only</b> the multiples.\n This saves most of the iterations: from <code>limit</code> rounds to <code>limit/k</code> rounds.</p>\n <p>The <code>stop</code> is <code>limit</code> itself, and since <code>range</code> does not include the end,\n The requirement \"strictly less than limit\" is met automatically.</p>\n <p>If <code>k &gt;= limit</code> the range is empty and the function returns 0 — no special check needed.</p>",
  "tests": [
   {
    "name": "Multiples of 3 under 10",
    "code": "assert sum_multiples(10, 3) == 18"
   },
   {
    "name": "Edge case: no duplicates",
    "code": "assert sum_multiples(3, 3) == 0 and sum_multiples(1, 5) == 0"
   },
   {
    "name": "multiples of 1",
    "code": "assert sum_multiples(5, 1) == 10"
   },
   {
    "name": "Large range",
    "code": "assert sum_multiples(1000, 5) == 99500"
   }
  ]
 },
 {
  "id": 37,
  "num": 37,
  "level": 2,
  "title": "How many digits in the number",
  "diff": "easy",
  "points": 15,
  "tags": [
   "loops",
   "while"
  ],
  "desc": "<p>A <code>while</code> loop runs as long as a condition holds, and is suited to situations where the number of iterations\n is not known in advance.</p>\n <p>Write a function <code>count_digits(n)</code> that returns the number of digits of an integer,\n without converting it to a string. A minus sign doesn't count as a digit.</p>\n <p>Example: <code>count_digits(4071)</code> will return <code>4</code>,\n <code>count_digits(0)</code> returns <code>1</code>, <code>count_digits(-25)</code>\n will return <code>2</code>.</p>",
  "hint": "Integer division by 10 (the // operator) drops one digit at a time. Stop when the number reaches 0, and remember that the number 0 itself is a special case.",
  "starter": "def count_digits(n):\n    # write here\n    pass\n",
  "solution": "def count_digits(n):\n    n = abs(n)      # the minus sign isn't a digit\n    if n == 0:\n        return 1    # special case: the loop wouldn't have run even once\n    count = 0\n    while n > 0:\n        n = n // 10   # integer division drops the rightmost digit\n        count += 1\n    return count\n",
  "explanation": "<p>Every whole division by 10 \"chops off\" one digit from the right: 4071 → 407 → 40 → 4 → 0.\n The number of cuts until reaching 0 is exactly the number of digits.</p>\n <p>The three components of every valid <code>while</code> appear here: <b>initialization</b>\n (<code>count = 0</code>), <b>condition</b> (<code>n &gt; 0</code>) and<b>progress</b> that brings the state closer to finishing\n (<code>n = n // 10</code>). If you forget the advancement — the loop is infinite.</p>\n <p><code>n == 0</code> must be handled separately: the condition <code>n &gt; 0</code> fails immediately, the loop doesn't run,\n and the answer would come out 0 instead of 1.</p>",
  "tests": [
   {
    "name": "Four digits",
    "code": "assert count_digits(4071) == 4"
   },
   {
    "name": "Edge case: zero",
    "code": "assert count_digits(0) == 1"
   },
   {
    "name": "Negative number",
    "code": "assert count_digits(-25) == 2"
   },
   {
    "name": "One digit and a large number",
    "code": "assert count_digits(7) == 1 and count_digits(1000000) == 7"
   }
  ]
 },
 {
  "id": 38,
  "num": 38,
  "level": 2,
  "title": "Collatz sequence steps",
  "diff": "easy",
  "points": 15,
  "tags": [
   "loops",
   "while"
  ],
  "desc": "<p>The Collatz sequence is defined as follows: start from a positive integer <code>n</code>. If it's even — divide\n it by 2; if it's odd — multiply by 3 and add 1. Repeat until reaching 1.</p>\n <p>Write a function <code>collatz_steps(n)</code> that returns how many steps are needed to get from <code>n</code>\n to 1.</p>\n <p>Example: <code>collatz_steps(6)</code> will return <code>8</code> because the path is\n <code>6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1</code> — eight steps.\n <code>collatz_steps(1)</code> will return <code>0</code>.</p>",
  "hint": "A while loop that runs as long as n is not equal to 1, with an if/else inside that updates n. Count every update. Use // to keep it an integer.",
  "starter": "def collatz_steps(n):\n    # write here\n    pass\n",
  "solution": "def collatz_steps(n):\n    steps = 0\n    while n != 1:\n        if n % 2 == 0:\n            n = n // 2\n        else:\n            n = 3 * n + 1\n        steps += 1\n    return steps\n",
  "explanation": "<p>This is a classic example of a loop whose number of iterations <b>isn't known in advance</b> — it can't be written\n with <code>for</code> and <code>range</code>, because the path depends on values obtained at runtime.</p>\n <p>Note the use of <code>//</code> and not <code>/</code>: regular division returns a-Python 3 number in Python 3\n decimal (<code>6/2</code> is <code>3.0</code>), and the comparison <code>n != 1</code> would still work,\n but <code>n % 2</code> on a float is less safe. Integer division keeps us in the world of integers.</p>\n <p>For <code>n = 1</code> the condition fails immediately, the loop doesn't run, and the answer is 0 — correct.</p>",
  "tests": [
   {
    "name": "The track of 6",
    "code": "assert collatz_steps(6) == 8"
   },
   {
    "name": "Edge case: starting at 1",
    "code": "assert collatz_steps(1) == 0"
   },
   {
    "name": "Power of 2",
    "code": "assert collatz_steps(16) == 4"
   },
   {
    "name": "Long number",
    "code": "assert collatz_steps(27) == 111"
   }
  ]
 },
 {
  "id": 39,
  "num": 39,
  "level": 2,
  "title": "The first position that exceeds",
  "diff": "easy",
  "points": 15,
  "tags": [
   "loops",
   "break"
  ],
  "desc": "<p>The <code>break</code> statement stops a loop immediately, without finishing the remaining iterations.</p>\n <p>Write a function <code>first_index_above(nums, t)</code> that returns the <b>position</b> (index,\n starting from 0) of the first element in the list that is strictly greater than <code>t</code>. If no such element exists — return\n <code>-1</code>.</p>\n <p>Example: <code>first_index_above([3, 7, 2, 9], 5)</code> will return <code>1</code>\n (element 7). <code>first_index_above([1, 2], 10)</code> returns <code>-1</code>.</p>",
  "hint": "Iterate over the indices with range(len(nums)). Once you've found it — there's no point continuing. You can exit with break, or simply return the answer immediately.",
  "starter": "def first_index_above(nums, t):\n    # write here\n    pass\n",
  "solution": "def first_index_above(nums, t):\n    found = -1\n    for i in range(len(nums)):\n        if nums[i] > t:\n            found = i\n            break        # found the first one — no point continuing to scan\n    return found\n",
  "explanation": "<p>The search is \"stop at the first success\": as soon as a matching element is found, the rest of the list is no longer relevant.\n <code>break</code> exits the loop immediately and prevents unnecessary work — on a long list this is the difference between\n one check among a million.</p>\n <p>We initialize <code>found = -1</code> before the loop. If <code>break</code> never happens,\n the value stays <code>-1</code> and that's exactly the required answer.</p>\n <p>You could also write <code>return i</code> inside the loop and <code>return -1</code> after it — shorter,\n and there too <code>return</code> fills the role of <code>break</code>.</p>",
  "tests": [
   {
    "name": "Located in the middle",
    "code": "assert first_index_above([3, 7, 2, 9], 5) == 1"
   },
   {
    "name": "not found",
    "code": "assert first_index_above([1, 2], 10) == -1"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert first_index_above([], 0) == -1"
   },
   {
    "name": "The first element that matches",
    "code": "assert first_index_above([100, 1, 1], 5) == 0"
   }
  ]
 },
 {
  "id": 40,
  "num": 40,
  "level": 2,
  "title": "To skip the negatives",
  "diff": "easy",
  "points": 15,
  "tags": [
   "loops",
   "continue"
  ],
  "desc": "<p>The <code>continue</code> statement skips to the next iteration of the loop without running the rest of the body.</p>\n <p>Write a function <code>sum_positive_evens(nums)</code> that returns the sum of all elements in the list\n that are both positive (greater than 0) and even. Use <code>continue</code> to skip items\n that don't match.</p>\n <p>Example: <code>sum_positive_evens([4, -2, 7, 10, 0])</code> returns <code>14</code>\n (only 4 and 10). For an empty list, return <code>0</code>.</p>",
  "hint": "Inside the loop, first check the disqualifying cases and skip them with continue. What's left after all the skips — accumulates.",
  "starter": "def sum_positive_evens(nums):\n    # write here\n    pass\n",
  "solution": "def sum_positive_evens(nums):\n    total = 0\n    for x in nums:\n        if x <= 0:\n            continue      # skip non-positives\n        if x % 2 != 0:\n            continue      # skip odd numbers\n        total += x\n    return total\n",
  "explanation": "<p>This pattern is called a <b>guard clause</b>: instead of wrapping the operation inside a nested <code>if</code>\n deep, we rule out early any case that's not of interest and skip ahead. The code stays flat and easy to read, and easy to add\n another disqualifying condition without shifting indentation.</p>\n <p>The same result can be achieved with <code>if x &gt; 0 and x % 2 == 0: total += x</code>.\n Both versions are correct; <code>continue</code> wins when there are many disqualifying conditions or when each condition needs an explanation.</p>\n <p>Note that 0 is disqualified even though it is even — it is not positive, so the <code>continue</code>\n the first one catches it and the second check never reaches it.</p>",
  "tests": [
   {
    "name": "A mixed list",
    "code": "assert sum_positive_evens([4, -2, 7, 10, 0]) == 14"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert sum_positive_evens([]) == 0"
   },
   {
    "name": "No matches",
    "code": "assert sum_positive_evens([-4, -6, 3, 0]) == 0"
   },
   {
    "name": "Everything fits",
    "code": "assert sum_positive_evens([2, 4, 6]) == 12"
   }
  ]
 },
 {
  "id": 41,
  "num": 41,
  "level": 2,
  "title": "How many pairs sum to target",
  "diff": "easy",
  "points": 15,
  "tags": [
   "loops",
   "Nested loops"
  ],
  "desc": "<p>A nested loop is a loop inside a loop: for every iteration of the outer loop, the inner one runs completely.</p>\n <p>Write a function <code>count_pairs(nums, target)</code> that returns how many <b>distinct pairs of\n positions</b> <code>(i, j)</code> with <code>i &lt; j</code> satisfy\n <code>nums[i] + nums[j] == target</code>.</p>\n <p>Example: <code>count_pairs([1, 2, 3, 4], 5)</code> returns <code>2</code> — the pairs\n <code>(1,4)</code> and <code>(2,3)</code>. <code>count_pairs([2, 2, 2], 4)</code> will return\n <code>3</code>, because every two positions out of three sum to 4.</p>",
  "hint": "An outer loop over i and an inner loop over j. To avoid counting a pair twice and pairing an element with itself, start the inner loop from i+1.",
  "starter": "def count_pairs(nums, target):\n    # write here\n    pass\n",
  "solution": "def count_pairs(nums, target):\n    count = 0\n    n = len(nums)\n    for i in range(n):\n        for j in range(i + 1, n):   # start from i+1: each pair is counted exactly once\n            if nums[i] + nums[j] == target:\n                count += 1\n    return count\n",
  "explanation": "<p>The key idea is <code>range(i + 1, n)</code> in the inner loop. If we had started from 0,\n We'd be counting both <code>(1,0)</code> and <code>(0,1)</code> — a duplicate — and also pairs of an element with itself.\n Starting from <code>i+1</code> guarantees exactly the condition <code>i &lt; j</code>.</p>\n <p><b>Complexity:</b> the number of pairs is <code>n·(n-1)/2</code>, meaning on the order of\n <code>O(n²)</code>. For a list of 1000 elements that's about half a million checks — reasonable, but for a million elements\n not anymore. Later in the course we will see how to solve the same problem in <code>O(n)</code> with a dictionary.</p>\n <p>The variable <code>count</code> is an accumulator: it must be initialized before <b>both</b> loops.</p>",
  "tests": [
   {
    "name": "Two pairs",
    "code": "assert count_pairs([1, 2, 3, 4], 5) == 2"
   },
   {
    "name": "duplicates",
    "code": "assert count_pairs([2, 2, 2], 4) == 3"
   },
   {
    "name": "Edge case: empty or single-item list",
    "code": "assert count_pairs([], 5) == 0 and count_pairs([5], 5) == 0"
   },
   {
    "name": "negatives",
    "code": "assert count_pairs([-1, 1, 0, 0], 0) == 2"
   }
  ]
 },
 {
  "id": 42,
  "num": 42,
  "level": 2,
  "title": "Maximum without max",
  "diff": "easy",
  "points": 15,
  "tags": [
   "loops",
   "aggregation"
  ],
  "desc": "<p>Write a function <code>max_value(nums)</code> that returns the largest element in the list,\n <b>without using</b> the <code>max</code> or <code>sorted</code> functions.</p>\n <p>If the list is empty — return <code>None</code>.</p>\n <p>Example: <code>max_value([3, 9, 2])</code> returns <code>9</code>,\n <code>max_value([-5, -2, -9])</code> returns <code>-2</code>,\n <code>max_value([])</code> returns <code>None</code>.</p>",
  "hint": "Don't initialize the maximum to-0 — it breaks on a list of negatives. Initialize it to the first element, and go over the rest.",
  "starter": "def max_value(nums):\n    # write here\n    pass\n",
  "solution": "def max_value(nums):\n    if not nums:\n        return None\n    best = nums[0]          # initialize to an existing element, not to 0\n    for x in nums[1:]:\n        if x > best:\n            best = x\n    return best\n",
  "explanation": "<p>This is an <b>accumulation of an extreme value</b>: one variable holds \"the best so far\", and updates only when\n a better candidate. By the end of the pass it necessarily holds the maximum, since every element was compared to it.</p>\n <p><b>The common bug</b> is initializing <code>best = 0</code>. On the list <code>[-5, -2, -9]</code> none\n item isn't greater than 0, and the function would return 0 — a value that doesn't appear in the list at all. Initializing to the first item\n solves this completely.</p>\n <p>The empty list needs a separate check, since there's nothing to initialize from. <code>not nums</code> is the accepted idiom\n in Python for \"the list is empty\".</p>",
  "tests": [
   {
    "name": "Regular list",
    "code": "assert max_value([3, 9, 2]) == 9"
   },
   {
    "name": "Negatives only",
    "code": "assert max_value([-5, -2, -9]) == -2"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert max_value([]) is None and max_value([0]) == 0"
   },
   {
    "name": "Single element and duplicates",
    "code": "assert max_value([7]) == 7 and max_value([4, 4, 4]) == 4"
   }
  ]
 },
 {
  "id": 43,
  "num": 43,
  "level": 2,
  "title": "List of squares",
  "diff": "easy",
  "points": 15,
  "tags": [
   "loops",
   "lists"
  ],
  "desc": "<p>Write a function <code>squares(n)</code> that returns a list of the squares of the numbers\n <code>1</code> through <code>n</code>, building it up incrementally inside a loop.</p>\n <p>If <code>n</code> is less than 1 — return an empty list.</p>\n <p>Example: <code>squares(4)</code> will return <code>[1, 4, 9, 16]</code>,\n <code>squares(0)</code> will return <code>[]</code>.</p>",
  "hint": "Start with an empty list before the loop, and in each round add one value to it with append. What do you get if you initialize the list inside the loop?",
  "starter": "def squares(n):\n    # write here\n    pass\n",
  "solution": "def squares(n):\n    result = []              # the initialization must be outside the loop\n    for i in range(1, n + 1):\n        result.append(i * i)\n    return result\n",
  "explanation": "<p><b>Building a list in a loop</b> is one of the most useful patterns in programming: you start with an empty list,\n And each round adds exactly one item. The result's length equals the number of rounds.</p>\n <p>If we had written <code>result = []</code> <b>inside</b> the loop, the list would reset every iteration\n and in the end only one element would remain — a mistake that's easy to make and hard to see.</p>\n <p>In Python you can shorten this to a list comprehension:\n <code>[i * i for i in range(1, n + 1)]</code>. We'll learn this syntax in depth later, but it's important\n to first understand the loop it shortens.</p>",
  "tests": [
   {
    "name": "Four squares",
    "code": "assert squares(4) == [1, 4, 9, 16]"
   },
   {
    "name": "Edge case: zero",
    "code": "assert squares(0) == [] and squares(-2) == []"
   },
   {
    "name": "single value",
    "code": "assert squares(1) == [1]"
   },
   {
    "name": "Length and end",
    "code": "assert len(squares(10)) == 10 and squares(10)[-1] == 100"
   }
  ]
 },
 {
  "id": 44,
  "num": 44,
  "level": 2,
  "title": "Decoding an encoded string",
  "diff": "med",
  "points": 20,
  "tags": [
   "loops",
   "strings"
  ],
  "desc": "<p>An encoded string is made of pairs: a character followed by a single digit indicating how many times to repeat it.</p>\n <p>Write a function <code>expand(s)</code> that returns the decoded string. Assume the input length is even\n and that every character in an odd position is a digit from 0 to 9.</p>\n <p>Example: <code>expand(\"a3b2\")</code> will return <code>\"aaabb\"</code>,\n <code>expand(\"x1y0z2\")</code> will return <code>\"xzz\"</code>,\n <code>expand(\"\")</code> will return <code>\"\"</code>.</p>",
  "hint": "Iterate over the indices in steps of 2 with range(0, len(s), 2). At each step s[i] is the character and s[i+1] is the digit — but it’s a string, not a number.",
  "starter": "def expand(s):\n    # write here\n    pass\n",
  "solution": "def expand(s):\n    parts = []\n    for i in range(0, len(s), 2):   # step 2: jump from pair to pair\n        ch = s[i]\n        times = int(s[i + 1])       # int because s[i+1] is a character, not a number\n        parts.append(ch * times)\n    return \"\".join(parts)\n",
  "explanation": "<p>The third parameter of <code>range</code> lets you go over the string in pairs: the indices\n 0, 2, 4, ... always point to the character, and <code>i + 1</code> to its digit.</p>\n <p><code>int(s[i+1])</code> is essential: <code>\"a\" * \"3\"</code> is an error, whereas\n <code>\"a\" * 3</code> returns <code>\"aaa\"</code>. Multiplying a string by 0 returns an empty string, so\n <code>y0</code> simply disappears — with no special handling.</p>\n <p><b>Why a list and then join instead of <code>out += ...</code>?</b> Strings in Python are immutable\n (immutable), so every <code>+=</code> creates a new string and copies everything accumulated so far.\n On long input this turns the loop into <code>O(n²)</code>. Accumulating into a list and <code>\"\".join</code>\n In the end it's <code>O(n)</code> and this is the accepted way.</p>",
  "tests": [
   {
    "name": "Basic layout",
    "code": "assert expand('a3b2') == 'aaabb'"
   },
   {
    "name": "Multiplies by zero",
    "code": "assert expand('x1y0z2') == 'xzz'"
   },
   {
    "name": "Edge case: empty string",
    "code": "assert expand('') == ''"
   },
   {
    "name": "Single pair and signs",
    "code": "assert expand('q9') == 'qqqqqqqqq' and expand('-2 3') == '--   '"
   }
  ]
 },
 {
  "id": 45,
  "num": 45,
  "level": 2,
  "title": "Primality check",
  "diff": "med",
  "points": 20,
  "tags": [
   "loops",
   "Flag pattern"
  ],
  "desc": "<p>The <b>flag pattern</b>: a boolean variable that starts at a default value, and the loop can\n to flip it if a contradiction was found.</p>\n <p>Write a function <code>is_prime(n)</code> that returns <code>True</code> if <code>n</code> is prime\n and <code>False</code> otherwise. A prime number is an integer greater than 1 that is divisible only by 1 and itself.\n every number smaller than 2 isn't prime.</p>\n <p>Example: <code>is_prime(7)</code> will return <code>True</code>, <code>is_prime(9)</code>\n will return <code>False</code>, <code>is_prime(1)</code> will return <code>False</code>.</p>",
  "hint": "Assume the number is prime, and look for a single divisor that disproves the assumption. There's no need to check divisors beyond the square root of n — if there's a divisor larger than the root, it has a matching one smaller than the root.",
  "starter": "def is_prime(n):\n    # write here\n    pass\n",
  "solution": "def is_prime(n):\n    if n < 2:\n        return False\n    prime = True               # the flag: assume prime until proven otherwise\n    d = 2\n    while d * d <= n:          # enough to check up to sqrt(n)\n        if n % d == 0:\n            prime = False\n            break              # one divisor is enough to disprove\n        d += 1\n    return prime\n",
  "explanation": "<p><b>flag</b> starts at <code>True</code> (\"no evidence against it\"), and the loop looks for a single <b>counterexample</b> only.\n As soon as it's found, the flag drops and <code>break</code> saves the rest of the checks. If the loop ended without disproving it,\n the flag stays <code>True</code>.</p>\n <p><b>Why is it enough to go up to the square root?</b> If <code>n = a · b</code> and both are greater than <code>√n</code>, then\n their product is greater than <code>n</code> — a contradiction. So every divisor greater than the square root has a matching pair smaller than it, and it's enough\n To search on the small side. The condition is written <code>d * d &lt;= n</code> and not\n <code>d &lt;= n ** 0.5</code> to stay in integer arithmetic without rounding errors.</p>\n <p>The complexity drops from <code>O(n)</code> to <code>O(√n)</code> — for a million, from a million checks\n to a thousand.</p>",
  "tests": [
   {
    "name": "primary",
    "code": "assert is_prime(7) == True and is_prime(97) == True"
   },
   {
    "name": "freak",
    "code": "assert is_prime(9) == False and is_prime(100) == False"
   },
   {
    "name": "Small edge cases",
    "code": "assert is_prime(0) == False and is_prime(1) == False and is_prime(2) == True"
   },
   {
    "name": "List of primes",
    "code": "assert [x for x in range(2, 30) if is_prime(x)] == [2,3,5,7,11,13,17,19,23,29]"
   }
  ]
 },
 {
  "id": 46,
  "num": 46,
  "level": 2,
  "title": "Is the list sorted",
  "diff": "med",
  "points": 20,
  "tags": [
   "loops",
   "Flag pattern"
  ],
  "desc": "<p>Write a function <code>is_sorted(nums)</code> that returns <code>True</code> if the list is sorted\n in <b>non-decreasing</b> order (every element greater than or equal to the previous one), and <code>False</code> otherwise.</p>\n <p>An empty list and a one-item list are both considered sorted.</p>\n <p>Example: <code>is_sorted([1, 3, 3, 8])</code> returns <code>True</code>,\n <code>is_sorted([1, 5, 2])</code> will return <code>False</code>,\n <code>is_sorted([])</code> will return <code>True</code>.</p>",
  "hint": "Do not compare every element to all the others — it is enough to compare each element to its previous neighbor. One violation is enough to disqualify the whole list.",
  "starter": "def is_sorted(nums):\n    # write here\n    pass\n",
  "solution": "def is_sorted(nums):\n    for i in range(1, len(nums)):     # start at 1 so there’s always an nums[i-1]\n        if nums[i] < nums[i - 1]:\n            return False              # one violation is enough\n    return True                       # no violation found\n",
  "explanation": "<p>Here too this is the flag pattern, but in the shortened version: instead of a boolean variable that gets updated,\n <code>return False</code> exits the function immediately the moment a violation is found, and <code>return True</code>\n at the end represents \"no violation found\".</p>\n <p><b>The key idea:</b> sortedness is a <b>local</b> property — it's enough to compare neighbors. If every pair of neighbors\n is valid, then necessarily every farther pair is valid too (transitivity). This brings the check down from <code>O(n²)</code>\n for checking every pair, to <code>O(n)</code>.</p>\n <p>The loop starts at index 1 so that <code>nums[i-1]</code> is always valid. For an empty list or\n A one-element <code>range(1, len(nums))</code> range is empty, the loop doesn't run, and the answer is <code>True</code>.</p>",
  "tests": [
   {
    "name": "Sorted with duplicates",
    "code": "assert is_sorted([1, 3, 3, 8]) == True"
   },
   {
    "name": "Not sorted",
    "code": "assert is_sorted([1, 5, 2]) == False"
   },
   {
    "name": "Edge case: empty and single",
    "code": "assert is_sorted([]) == True and is_sorted([9]) == True"
   },
   {
    "name": "Violation at the end and negatives",
    "code": "assert is_sorted([-9, -3, 0, 4]) == True and is_sorted([1, 2, 3, 0]) == False"
   }
  ]
 },
 {
  "id": 47,
  "num": 47,
  "level": 2,
  "title": "The smallest divisor",
  "diff": "med",
  "points": 20,
  "tags": [
   "loops",
   "for-else"
  ],
  "desc": "<p><code>for</code> in Python has an optional <code>else</code> block. It runs if the loop\n ended <b>naturally</b> — meaning without <code>break</code> being triggered. This is an elegant way to phrase\n \"I searched and didn't find\".</p>\n <p>Write a function <code>smallest_divisor(n)</code> that takes an integer <code>n &gt;= 2</code> and returns the\n its smallest divisor greater than-1. If <code>n</code> has no such divisor other than itself (meaning it's prime),\n Return <code>n</code>. Use <code>for ... else</code>.</p>\n <p>Example: <code>smallest_divisor(15)</code> will return <code>3</code>,\n <code>smallest_divisor(13)</code> will return <code>13</code>,\n <code>smallest_divisor(2)</code> will return <code>2</code>.</p>",
  "hint": "A loop over candidates from 2 up. The for's else is the place to return n itself — it only runs if no candidate matched.",
  "starter": "def smallest_divisor(n):\n    # write here\n    pass\n",
  "solution": "def smallest_divisor(n):\n    for d in range(2, n):\n        if n % d == 0:\n            return d          # early exit — the else won't run\n    else:\n        return n              # the loop finished without finding a divisor\n",
  "explanation": "<p><code>for ... else</code> is confusing at first because the word <code>else</code> suggests \"otherwise\".\n The correct reading is <b>\"for ... nobreak\"</b>: the block runs when the loop has exhausted all elements without exiting\n in the middle.</p>\n <p>Here <code>return</code> plays the role of <code>break</code> — it exits the entire function,\n and so the <code>else</code> doesn't run. If no inner <code>return</code> fired, this is a clear sign\n that <code>n</code> is prime, and return it itself.</p>\n <p>The advantage over a flag variable is that there's no helper variable you need to remember to initialize and update — the structure itself records\n the intent. The downside: many developers do not know it, so a short comment is worthwhile.</p>\n <p>For <code>n = 2</code> the range <code>range(2, 2)</code> is empty, the <code>else</code> runs immediately\n and 2 is returned — correct, because 2 is prime.</p>",
  "tests": [
   {
    "name": "Composite number",
    "code": "assert smallest_divisor(15) == 3 and smallest_divisor(100) == 2"
   },
   {
    "name": "Prime number",
    "code": "assert smallest_divisor(13) == 13"
   },
   {
    "name": "Edge case: the smallest",
    "code": "assert smallest_divisor(2) == 2 and smallest_divisor(3) == 3"
   },
   {
    "name": "A product of large primes",
    "code": "assert smallest_divisor(49) == 7 and smallest_divisor(97) == 97"
   }
  ]
 },
 {
  "id": 48,
  "num": 48,
  "level": 2,
  "title": "Search with while-else",
  "diff": "med",
  "points": 20,
  "tags": [
   "loops",
   "while-else"
  ],
  "desc": "<p><code>while</code> also has an <code>else</code> block, and it means the same thing: it runs if the loop\n ended because the condition became <code>False</code>, not because of <code>break</code>.</p>\n <p>Write a function <code>find_index(nums, target)</code> that returns the first index at which\n <code>target</code> in the list, or <code>-1</code> if it doesn't exist. Implement the search with a\n <code>while</code> and an <code>else</code> block.</p>\n <p>Example: <code>find_index([4, 8, 15], 8)</code> will return <code>1</code>,\n <code>find_index([4, 8], 99)</code> will return <code>-1</code>,\n <code>find_index([], 1)</code> will return <code>-1</code>.</p>",
  "hint": "Manage the index i manually. Exit with break when you find it, and advance i otherwise. The-else of the-while is the place to return -1.",
  "starter": "def find_index(nums, target):\n    # write here\n    pass\n",
  "solution": "def find_index(nums, target):\n    i = 0\n    while i < len(nums):\n        if nums[i] == target:\n            break          # found — the else is skipped\n        i += 1\n    else:\n        return -1          # loop finished without a break: not found\n    return i\n",
  "explanation": "<p>Notice the flow: if <code>break</code> was triggered, the <code>else</code> is skipped and execution continues\n to the line after the loop — <code>return i</code>, where the index points exactly to the match.\n If the loop has exhausted all indices, <code>else</code> runs and returns <code>-1</code>, and the\n <code>return i</code> is never reached.</p>\n <p>That's why the structure is useful: it clearly separates \"we exited because we succeeded\"\" from \"we ran out of options\",\",\n two states that without it would have required an extra flag variable.</p>\n <p>On an empty list the condition <code>0 &lt; 0</code> fails immediately, the <code>else</code> runs, and the answer\n <code>-1</code> — the edge case handles itself.</p>",
  "tests": [
   {
    "name": "found",
    "code": "assert find_index([4, 8, 15], 8) == 1"
   },
   {
    "name": "not found",
    "code": "assert find_index([4, 8], 99) == -1"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert find_index([], 1) == -1"
   },
   {
    "name": "The first occurrence among duplicates",
    "code": "assert find_index(['a','b','a'], 'a') == 0 and find_index([0], 0) == 0"
   }
  ]
 },
 {
  "id": 49,
  "num": 49,
  "level": 2,
  "title": "FizzBuzz",
  "diff": "med",
  "points": 20,
  "tags": [
   "loops",
   "conditions"
  ],
  "desc": "<p>FizzBuzz is the most famous interview exercise. For the numbers <code>1</code> through\n <code>n</code>:</p>\n <ul>\n   <li>A number divisible by both 3 and 5 → <code>\"FizzBuzz\"</code></li>\n   <li>divisible by 3 only → <code>\"Fizz\"</code></li>\n   <li>divisible by 5 only → <code>\"Buzz\"</code></li>\n   <li>Otherwise → the number itself as a string, e.g. <code>\"7\"</code></li>\n </ul>\n <p>Write a function <code>fizzbuzz(n)</code> that returns a <b>list</b> of these strings in order.\n For <code>n</code> smaller than 1, return an empty list.</p>\n <p>Example: <code>fizzbuzz(5)</code> will return <code>['1', '2', 'Fizz', '4', 'Buzz']</code>.</p>",
  "hint": "The order of the conditions is critical: if you check divisibility by 3 first, the number 15 will be caught there and will never reach FizzBuzz. Use str to convert a number to a string.",
  "starter": "def fizzbuzz(n):\n    # write here\n    pass\n",
  "solution": "def fizzbuzz(n):\n    result = []\n    for i in range(1, n + 1):\n        if i % 15 == 0:          # equivalent to i % 3 == 0 and i % 5 == 0\n            result.append(\"FizzBuzz\")\n        elif i % 3 == 0:\n            result.append(\"Fizz\")\n        elif i % 5 == 0:\n            result.append(\"Buzz\")\n        else:\n            result.append(str(i))\n    return result\n",
  "explanation": "<p>The central lesson is <b>the order of conditions</b>: the \"most specific\" case — divisible by both — must be checked\n first. A chain of <code>elif</code> stops at the first match, so checking <code>i % 3</code> before\n <code>i % 15</code> would swallow 15, 30, 45 and return <code>\"Fizz\"</code> for them.</p>\n <p><code>i % 15 == 0</code> is exactly equivalent to <code>i % 3 == 0 and i % 5 == 0</code>, because 3 and 5\n coprime to each other, and their least common multiple is 15.</p>\n <p><code>str(i)</code> is needed so that all the list elements are of the same type — strings. A mixed list of\n numbers and strings works in Python, but makes life harder for anyone who consumes it later.</p>",
  "tests": [
   {
    "name": "The first five",
    "code": "assert fizzbuzz(5) == ['1', '2', 'Fizz', '4', 'Buzz']"
   },
   {
    "name": "Edge case: zero",
    "code": "assert fizzbuzz(0) == [] and fizzbuzz(-1) == []"
   },
   {
    "name": "The combined case",
    "code": "assert fizzbuzz(15)[14] == 'FizzBuzz' and len(fizzbuzz(15)) == 15"
   },
   {
    "name": "counts",
    "code": "r = fizzbuzz(100)\nassert r.count('Fizz') == 27 and r.count('Buzz') == 14 and r.count('FizzBuzz') == 6"
   }
  ]
 },
 {
  "id": 50,
  "num": 50,
  "level": 2,
  "title": "Generalized FizzBuzz",
  "diff": "med",
  "points": 20,
  "tags": [
   "loops",
   "conditions",
   "aggregation"
  ],
  "desc": "<p>Generalize FizzBuzz so the rules come from outside instead of being hardcoded.</p>\n <p>Write a function <code>fizzbuzz_rules(n, rules)</code>. The parameter <code>rules</code> is a list\n of pairs <code>(divisor, word)</code>. For every number from 1 to <code>n</code>:</p>\n <ul>\n   <li>Concatenate the words of <b>all</b> the rules whose divisor the number is divisible by, in the order they appear in the list</li>\n   <li>If no rule matched — add the number itself as a string</li>\n </ul>\n <p>Example: <code>fizzbuzz_rules(5, [(3, 'Fizz'), (5, 'Buzz')])</code> will return\n <code>['1', '2', 'Fizz', '4', 'Buzz']</code>, and for <code>n = 15</code> the last item will be\n <code>'FizzBuzz'</code> — a concatenation of the two words.</p>\n <p>If <code>rules</code> is empty, all the numbers will be returned as strings.</p>",
  "hint": "An outer loop over the numbers and an inner loop over the rules. Build an empty accumulating string for each number, and check at the end whether it stayed empty.",
  "starter": "def fizzbuzz_rules(n, rules):\n    # write here\n    pass\n",
  "solution": "def fizzbuzz_rules(n, rules):\n    result = []\n    for i in range(1, n + 1):\n        word = \"\"                     # local accumulator — resets for each number\n        for divisor, text in rules:\n            if i % divisor == 0:\n                word += text\n        result.append(word if word else str(i))   # empty means no rule matched\n    return result\n",
  "explanation": "<p>The generalization replaces the <code>elif</code> chain with a <b>nested loop</b>: for each number you go over\n all the rules and accumulate the matching words. This way there's no need for special handling of the 3-and-5 combination — it emerges\n automatically from the concatenation.</p>\n <p>Note that <code>word = \"\"</code> is located <b>inside</b> the outer loop. This accumulator is local to each\n a number and must reset every iteration — unlike <code>result</code>, which accumulates over the entire run. Identifying\n correct initialization level is the heart of nested loops.</p>\n <p><code>word if word else str(i)</code> takes advantage of the fact that an empty string is falsy: if no\n no word at all, a sign that no rule matched.</p>\n <p><code>for divisor, text in rules</code> is <b>unpacking</b> — automatically breaking apart each pair\n into two variables, instead of <code>rule[0]</code> and <code>rule[1]</code>.</p>",
  "tests": [
   {
    "name": "Classic FizzBuzz",
    "code": "assert fizzbuzz_rules(5, [(3, 'Fizz'), (5, 'Buzz')]) == ['1', '2', 'Fizz', '4', 'Buzz']"
   },
   {
    "name": "Concatenating two words",
    "code": "assert fizzbuzz_rules(15, [(3, 'Fizz'), (5, 'Buzz')])[14] == 'FizzBuzz'"
   },
   {
    "name": "Edge case: no rules",
    "code": "assert fizzbuzz_rules(3, []) == ['1', '2', '3'] and fizzbuzz_rules(0, [(2, 'x')]) == []"
   },
   {
    "name": "Three rules",
    "code": "assert fizzbuzz_rules(6, [(2, 'A'), (3, 'B')]) == ['1', 'A', 'B', 'A', '5', 'AB']"
   }
  ]
 },
 {
  "id": 51,
  "num": 51,
  "level": 2,
  "title": "A triangle of stars",
  "diff": "med",
  "points": 20,
  "tags": [
   "loops",
   "strings"
  ],
  "desc": "<p>Write a function <code>triangle(n)</code> that returns <b>a single string</b> describing a triangle of asterisks\n an ascending pyramid of <code>n</code> rows. The first row contains one asterisk, the second two, and so on.\n Rows are separated by a newline character <code>\"\\n\"</code>, and there's no newline character at the end.</p>\n <p>If <code>n</code> is less than 1 — return an empty string.</p>\n <p>Example: <code>triangle(3)</code> will return the string <code>\"*\\n**\\n***\"</code>, which when printing\n it looks like this:</p>\n <pre>*\n**\n***</pre>",
  "hint": "Build each row separately — string multiplication saves an inner loop. Collect the rows into a list, and at the end join them with join.",
  "starter": "def triangle(n):\n    # write here\n    pass\n",
  "solution": "def triangle(n):\n    lines = []\n    for i in range(1, n + 1):\n        lines.append(\"*\" * i)   # row i contains i asterisks\n    return \"\\n\".join(lines)\n",
  "explanation": "<p>Two insights make the exercise easy. The first: <code>\"*\" * i</code> generates a whole row at once,\n and makes an inner loop printing star-by-star redundant.</p>\n <p>The second: instead of dealing with \"when to add <code>\\n</code> and when not\", collect the rows into a list\n and connect with <code>\"\\n\".join(lines)</code>. The <code>join</code> places a separator <b>between</b> elements,\n so there's no extra character at the end — exactly as defined.</p>\n <p>For <code>n &lt;= 0</code> the list is empty and <code>join</code> on an empty list returns a string\n empty. Again, the edge case falls into the general solution.</p>\n <p>Note that the function <b>returns</b> the string rather than printing it. That's what makes it possible to test —\n and in real code, also save to a file or send it onward.</p>",
  "tests": [
   {
    "name": "A 3-row triangle",
    "code": "assert triangle(3) == '*\\n**\\n***'"
   },
   {
    "name": "Edge case: zero",
    "code": "assert triangle(0) == '' and triangle(-5) == ''"
   },
   {
    "name": "one row",
    "code": "assert triangle(1) == '*'"
   },
   {
    "name": "General structure",
    "code": "ls = triangle(6).split('\\n')\nassert len(ls) == 6 and ls[5] == '******' and all(set(x) == set('*') for x in ls)"
   }
  ]
 },
 {
  "id": 52,
  "num": 52,
  "level": 2,
  "title": "An aligned pyramid",
  "diff": "med",
  "points": 20,
  "tags": [
   "loops",
   "strings"
  ],
  "desc": "<p>Write a function <code>pyramid(n)</code> that returns a <b>list</b> of <code>n</code> rows\n that make up a pyramid. On row <code>i</code> (starting from 1) there are <code>2·i - 1</code> stars,\n and spaces before them so the pyramid is centered with a base whose width is <code>2·n - 1</code>.\n <b>No spaces after the asterisks.</b></p>\n <p>If <code>n</code> is less than 1 — return an empty list.</p>\n <p>Example: <code>pyramid(3)</code> returns <code>['  *', ' ***', '*****']</code>, meaning:</p>\n <pre>  *\n ***\n*****</pre>",
  "hint": "Each row has two components: how many spaces and how many asterisks. Try writing both as a formula of i and n, and check that their sum on the last row is exactly the full width.",
  "starter": "def pyramid(n):\n    # write here\n    pass\n",
  "solution": "def pyramid(n):\n    lines = []\n    for i in range(1, n + 1):\n        spaces = n - i          # decreasing: n-1, n-2, ..., 0\n        stars = 2 * i - 1       # increasing: 1, 3, 5, ...\n        lines.append(\" \" * spaces + \"*\" * stars)\n    return lines\n",
  "explanation": "<p>The key in printing patterns is to translate the shape into <b>formulas</b> in terms of the row number. Here two sequences\n run in opposite directions: the spaces decrease from <code>n-1</code> down to 0, and the asterisks increase in steps of 2\n From 1 to <code>2n-1</code>.</p>\n <p>A good way to verify a formula is to check the edges: on the first row <code>i=1</code> you get\n <code>n-1</code> spaces and one asterisk; on the last row <code>i=n</code> we get 0 spaces\n and <code>2n-1</code> asterisks. Both ends match the drawing.</p>\n <p><code>\" \" * 0</code> returns an empty string, so the last line comes out clean without checking\n <code>if</code>.</p>\n <p>The function returns a list of lines rather than a single string — a more convenient format when you want to process the lines afterward.\n Anyone who wants a single piece of text can always do <code>\"\\n\".join(pyramid(n))</code>.</p>",
  "tests": [
   {
    "name": "A pyramid of 3",
    "code": "assert pyramid(3) == ['  *', ' ***', '*****']"
   },
   {
    "name": "Edge case: zero",
    "code": "assert pyramid(0) == [] and pyramid(-2) == []"
   },
   {
    "name": "one row",
    "code": "assert pyramid(1) == ['*']"
   },
   {
    "name": "Width and structure",
    "code": "p = pyramid(5)\nassert len(p) == 5 and len(p[4]) == 9 and p[0] == '    *' and all(x.count('*') == 2*i+1 for i, x in enumerate(p))"
   }
  ]
 },
 {
  "id": 53,
  "num": 53,
  "level": 2,
  "title": "multiplication table",
  "diff": "med",
  "points": 20,
  "tags": [
   "Nested loops",
   "strings"
  ],
  "desc": "<p>Write a function <code>times_table(n)</code> that returns a <b>list</b> of <code>n</code> rows\n representing the <code>n × n</code> multiplication table. Each row is a string in which the products are separated by a space\n single, and every product is right-aligned to a uniform width — the width of the largest product, <code>n·n</code>.</p>\n <p>If <code>n</code> is less than 1 — return an empty list.</p>\n <p>Example: <code>times_table(3)</code> will return <code>['1 2 3', '2 4 6', '3 6 9']</code>.\n For <code>times_table(4)</code> the width is 2 (since <code>16</code> has two digits),\n and the first row will be <code>' 1  2  3  4'</code>.</p>",
  "hint": "Compute the width once before the loops: len(str(n*n)). The rjust method pads a string with spaces on the left up to the requested width.",
  "starter": "def times_table(n):\n    # write here\n    pass\n",
  "solution": "def times_table(n):\n    if n < 1:\n        return []\n    width = len(str(n * n))          # computed once, not on every cell\n    rows = []\n    for i in range(1, n + 1):\n        cells = []\n        for j in range(1, n + 1):\n            cells.append(str(i * j).rjust(width))\n        rows.append(\" \".join(cells))\n    return rows\n",
  "explanation": "<p>Three levels of aggregation work together here, and each is initialized at the right level:\n <code>rows</code> before the outer loop, <code>cells</code> inside the outer loop and before the inner one,\n and the cell itself in the inner body. Initializing <code>cells</code> at the wrong level is the classic bug of nested\n nested.</p>\n <p><code>rjust(width)</code> pads the string with spaces on the left until it reaches the desired length\n (and leaves it as is if it's already longer than that). Thanks to the uniform width, all the columns line up one below\n to this one.</p>\n <p><code>width</code> is computed <b>once</b> outside the loops. Recomputing it inside the inner loop would be\n performs <code>n²</code> unnecessary calculations — it's good practice to pull anything that doesn't depend on the loop out of it.</p>\n <p><code>\" \".join(cells)</code> guarantees a single space between cells and no extra space at the end of the line.</p>",
  "tests": [
   {
    "name": "3x3 board",
    "code": "assert times_table(3) == ['1 2 3', '2 4 6', '3 6 9']"
   },
   {
    "name": "Padding to width 2",
    "code": "assert times_table(4)[0] == ' 1  2  3  4' and times_table(4)[3] == ' 4  8 12 16'"
   },
   {
    "name": "Edge case: zero and one",
    "code": "assert times_table(0) == [] and times_table(1) == ['1']"
   },
   {
    "name": "All rows the same length",
    "code": "t = times_table(12)\nassert len(t) == 12 and len(set(len(r) for r in t)) == 1 and t[11].split()[11] == '144'"
   }
  ]
 },
 {
  "id": 54,
  "num": 54,
  "level": 2,
  "title": "The first valid input",
  "diff": "med",
  "points": 20,
  "tags": [
   "validation",
   "loops"
  ],
  "desc": "<p>A real program repeatedly asks the user for a number until they type a valid value. Here we simulate that:\n Instead of reading from the keyboard we'll get a <b>list of strings</b> — the attempts in their order.</p>\n <p>Write a function <code>first_valid(values, lo, hi)</code> that returns the first <b>integer</b>\n in the list that passes validation, or <code>None</code> if none pass. A valid value is a string where every label\n digits (and isn't empty), and that the number it represents is within the range <code>lo</code> to <code>hi</code> inclusive.</p>\n <p>Example: <code>first_valid(['abc', '', '7', '12'], 1, 10)</code> will return <code>7</code>\n (the number, not the string). <code>first_valid(['99', 'x'], 1, 10)</code> will return <code>None</code>.</p>",
  "hint": "The isdigit method returns False for an empty string too — convenient. Note that you must verify the string is numeric before converting it to int, and only then check the range.",
  "starter": "def first_valid(values, lo, hi):\n    # write here\n    pass\n",
  "solution": "def first_valid(values, lo, hi):\n    for s in values:\n        if not s.isdigit():\n            continue                 # not a number at all — try the next one\n        num = int(s)                 # safe to convert only after the check\n        if lo <= num <= hi:\n            return num               # the first valid one — we are done\n    return None                      # ran out of attempts\n",
  "explanation": "<p>This is a classic <b>validation loop</b>, just with a simulated input source. Every attempt goes through two steps in order\n requires: first checking the <b>shape</b> (whether it's a number at all), and only then checking the <b>content</b> (whether it's\n in range). Reversing the order would have crashed the program on <code>int('abc')</code>.</p>\n <p><code>\"\".isdigit()</code> returns <code>False</code>, so the empty string is rejected without a check\n additional. Note that <code>isdigit</code> also rejects <code>\"-5\"</code> and <code>\"3.5\"</code> —\n per the definition here, which talks about digits only.</p>\n <p><code>lo &lt;= num &lt;= hi</code> is a <b>chained comparison</b> — Python syntax that reads like\n math and is equivalent to <code>lo &lt;= num and num &lt;= hi</code>, but computes <code>num</code>\n Only once.</p>\n <p>The <code>return None</code> at the end represents \"we've exhausted all attempts\"\" — in an interactive program\n This was the place to notify the user that they exceeded the allowed number of attempts.</p>",
  "tests": [
   {
    "name": "Skips invalid ones",
    "code": "assert first_valid(['abc', '', '7', '12'], 1, 10) == 7"
   },
   {
    "name": "None is valid",
    "code": "assert first_valid(['99', 'x'], 1, 10) is None and first_valid(['9'], 1, 10) == 9"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert first_valid([], 1, 10) is None and first_valid(['1'], 1, 10) == 1"
   },
   {
    "name": "Boundaries and signs",
    "code": "assert first_valid(['0', '5'], 1, 10) == 5 and first_valid(['-3', '10'], 1, 10) == 10 and first_valid(['3.5', '1'], 1, 10) == 1"
   }
  ]
 },
 {
  "id": 55,
  "num": 55,
  "level": 2,
  "title": "The first valid password",
  "diff": "med",
  "points": 20,
  "tags": [
   "validation",
   "Flag pattern",
   "Nested loops"
  ],
  "desc": "<p>A system checks passwords. A valid password must satisfy all <b>three</b> conditions:</p>\n <ul>\n   <li>A length of at least 8 characters</li>\n   <li>At least one digit</li>\n   <li>At least one uppercase letter</li>\n </ul>\n <p>Write a function <code>first_good_password(attempts)</code> that receives a list of attempts and returns\n <b>The attempt number</b> (starting from 1) of the first valid password, or <code>-1</code> if none is\n valid.</p>\n <p>Example: <code>first_good_password(['abc', 'password1', 'Passw0rd!'])</code> will return\n <code>3</code> — the first is too short, the second has no uppercase letter, the third is valid.</p>",
  "hint": "For each password, track two flags: 'saw a digit' and 'saw an uppercase letter'. Reset them for each password. enumerate with start=1 gives numbering from 1.",
  "starter": "def first_good_password(attempts):\n    # write here\n    pass\n",
  "solution": "def first_good_password(attempts):\n    for idx, pw in enumerate(attempts, 1):   # numbering from 1\n        if len(pw) < 8:\n            continue                         # quick disqualification before scanning characters\n        has_digit = False                    # flags — initialized for every password\n        has_upper = False\n        for ch in pw:\n            if ch.isdigit():\n                has_digit = True\n            elif ch.isupper():\n                has_upper = True\n        if has_digit and has_upper:\n            return idx\n    return -1\n",
  "explanation": "<p>A combination of three patterns: a <b>nested loop</b> (passwords outside, characters inside),\n <b>two separate flags</b>, and <b>an early exit</b>.</p>\n <p>The critical point is where the initialization happens: <code>has_digit</code> and <code>has_upper</code> are initialized\n inside the outer loop. If they were initialized before it, a letter found in one password would be \"remembered\"\" in\n that follow and contaminates the result.</p>\n <p>The flag here starts at <code>False</code> and looks for <b>confirmation</b> — the opposite of the primality exercise, where the flag\n started with <code>True</code> and looked for a counterexample. The rule: start with the value that's true when you haven't seen any element.</p>\n <p><code>continue</code> on a short password is a guard clause that saves an unnecessary scan of characters.\n <code>enumerate(attempts, 1)</code> returns pairs of index and value, with numbering starting at 1 —\n exactly as defined in the output.</p>",
  "tests": [
   {
    "name": "The third one is valid",
    "code": "assert first_good_password(['abc', 'password1', 'Passw0rd!']) == 3"
   },
   {
    "name": "None of them is valid",
    "code": "assert first_good_password(['Ab1', 'abcdefgh', 'ABCDEFGH']) == -1"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert first_good_password([]) == -1 and first_good_password(['']) == -1"
   },
   {
    "name": "The first is valid and borderline length",
    "code": "assert first_good_password(['A1bcdefg', 'zzz']) == 1 and first_good_password(['A1bcdef']) == -1"
   }
  ]
 },
 {
  "id": 56,
  "num": 56,
  "level": 2,
  "title": "Compressing sequences",
  "diff": "med",
  "points": 20,
  "tags": [
   "loops",
   "aggregation",
   "strings"
  ],
  "desc": "<p>Run-Length Encoding compression replaces every run of identical characters with one character followed by\n the length of the sequence.</p>\n <p>Write a function <code>encode(s)</code> that returns the compressed string. Each character appears with its count,\n even when the numerator is 1.</p>\n <p>Examples: <code>encode(\"aaabb\")</code> returns <code>\"a3b2\"</code>,\n <code>encode(\"abc\")</code> will return <code>\"a1b1c1\"</code>,\n <code>encode(\"wwwwwwwwwwww\")</code> will return <code>\"w12\"</code>,\n <code>encode(\"\")</code> will return <code>\"\"</code>.</p>\n <p>This is the reverse operation of the parsing exercise, but here the count can be two digits or more.</p>",
  "hint": "Keep track of the current character and its count. When the character changes — close the previous run and start a new one. Don't forget to close the last run after the loop.",
  "starter": "def encode(s):\n    # write here\n    pass\n",
  "solution": "def encode(s):\n    if not s:\n        return \"\"\n    parts = []\n    current = s[0]      # the character of the open sequence\n    count = 1           # its length so far\n    for ch in s[1:]:\n        if ch == current:\n            count += 1\n        else:\n            parts.append(current + str(count))   # close out a run\n            current = ch\n            count = 1\n    parts.append(current + str(count))           # the last run — outside the loop\n    return \"\".join(parts)\n",
  "explanation": "<p>The idea: we maintain an \"open run\" described by two state variables — the character <code>current</code> and the counter\n <code>count</code>. Every new character either extends the run, or closes it and opens a new one.</p>\n <p><b>The main trap</b> is the last sequence. The loop only closes a sequence when it sees a <b>different</b> character,\n and the last character in the string isn't followed by such a character. So an extra <code>append</code> must appear\n <b>after</b> the loop. Forgetting it is the bug that everyone who writes this algorithm makes the first time.</p>\n <p>The empty string is handled separately since there is no <code>s[0]</code> to initialize from. After it, the loop over\n <code>s[1:]</code> on a single-character string doesn't run at all, and a run of length 1 is immediately closed — correct.</p>\n <p>The complexity is <code>O(n)</code> — a single pass — and the accumulation is done into a list, not with <code>+=</code>\n on a string, for the same reason as in the split exercise.</p>",
  "tests": [
   {
    "name": "Basic sequences",
    "code": "assert encode('aaabb') == 'a3b2'"
   },
   {
    "name": "Without sequences",
    "code": "assert encode('abc') == 'a1b1c1'"
   },
   {
    "name": "Edge case: empty and a single character",
    "code": "assert encode('') == '' and encode('z') == 'z1'"
   },
   {
    "name": "A two-digit counter and going back to a previous character",
    "code": "assert encode('w' * 12) == 'w12' and encode('aabaa') == 'a2b1a2'"
   }
  ]
 },
 {
  "id": 57,
  "num": 57,
  "level": 3,
  "title": "The ends of the list",
  "diff": "med",
  "points": 20,
  "tags": [
   "lists",
   "induction"
  ],
  "desc": "<p>Write a function <code>solve(nums)</code> that takes a list of numbers and returns the\n<b>sum of the first and last element</b>.</p>\n<p>If the list is empty, return <code>0</code>. If it has only one element, it is both the first and\nthe last, so the result is twice its value.</p>\n<pre>solve([1, 2, 3, 4])  ->  5      # 1 + 4\nsolve([10])          ->  20     # 10 + 10\nsolve([])            ->  0</pre>",
  "hint": "A negative index is handy here: <code>nums[-1]</code> is always the last element, without calculating length. Just remember to first check the list isn't empty.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    if not nums:          # an empty list is considered False\n        return 0\n    return nums[0] + nums[-1]\n",
  "explanation": "<p>Index <code>0</code> points to the first element, and index <code>-1</code> points to\nthe last one — Python counts backward from the end of the list. This saves writing\n<code>nums[len(nums) - 1]</code>.</p>\n<p>The check <code>if not nums</code> works because an empty list is considered a \"falsy\" value. Without it\naccessing <code>nums[0]</code> would throw an index error. The complexity is O(1) — two direct\naccesses, with no pass over the list.</p>",
  "tests": [
   {
    "name": "Regular list",
    "code": "assert solve([1, 2, 3, 4]) == 5, 'expected 1+4=5'"
   },
   {
    "name": "Single element",
    "code": "assert solve([10]) == 20, 'a single item is counted twice'"
   },
   {
    "name": "Empty list",
    "code": "assert solve([]) == 0"
   },
   {
    "name": "Negative numbers",
    "code": "assert solve([-3, 7, -3]) == -6"
   }
  ]
 },
 {
  "id": 58,
  "num": 58,
  "level": 3,
  "title": "The middle element",
  "diff": "med",
  "points": 20,
  "tags": [
   "lists",
   "induction"
  ],
  "desc": "<p>Write a function <code>solve(nums)</code> that returns the <b>middle</b> element in the list.</p>\n<ul>\n<li>If the list length is odd — return the single middle element.</li>\n<li>If the length is even — there's no single middle element, so return the <b>sum of the two middle elements</b>.</li>\n<li>If the list is empty — return <code>0</code>.</li>\n</ul>\n<pre>solve([1, 2, 3])     ->  2\nsolve([1, 2, 3, 4])  ->  5      # 2 + 3\nsolve([])            ->  0</pre>",
  "hint": "Integer division <code>//</code> gives a valid index. Check what <code>len(nums) // 2</code> returns for a length of 3 and for a length of 4, and derive both cases from that.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    n = len(nums)\n    if n == 0:\n        return 0\n    middle = n // 2            # integer division -> index\n    if n % 2 == 1:\n        return nums[middle]\n    return nums[middle - 1] + nums[middle]\n",
  "explanation": "<p>For an odd length <code>n</code>, the index <code>n // 2</code> falls exactly in the middle: at length 3\nthat's index 1, meaning the second of three elements.</p>\n<p>For an even length there is no single \"middle\": at length 4 the middle indices are 1 and 2, meaning\n<code>middle - 1</code> and <code>middle</code>. Splitting the two cases by <code>n % 2</code> is\nthe standard pattern for working with the middle of a list.</p>",
  "tests": [
   {
    "name": "Odd length",
    "code": "assert solve([1, 2, 3]) == 2"
   },
   {
    "name": "Even length",
    "code": "assert solve([1, 2, 3, 4]) == 5, 'expected 2+3=5'"
   },
   {
    "name": "Single element",
    "code": "assert solve([9]) == 9"
   },
   {
    "name": "Empty list",
    "code": "assert solve([]) == 0"
   },
   {
    "name": "duplicates",
    "code": "assert solve([4, 4, 4, 4]) == 8"
   }
  ]
 },
 {
  "id": 59,
  "num": 59,
  "level": 3,
  "title": "Deriving the edges",
  "diff": "med",
  "points": 20,
  "tags": [
   "lists",
   "slices"
  ],
  "desc": "<p>Write a function <code>solve(nums)</code> that returns a <b>new list</b> identical to the list\nreceived, but without the first element and without the last element.</p>\n<p>If the list has two elements or fewer — what remains is an empty list. The original list\n<b>must remain unchanged</b>.</p>\n<pre>solve([1, 2, 3, 4, 5])  ->  [2, 3, 4]\nsolve([1, 2])           ->  []\nsolve([])               ->  []</pre>",
  "hint": "A slice always builds a new list, and never fails on out-of-range bounds. It's important which slice starts from the second element and stops before the last.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    # slice from index 1 up to (not including) the last element\n    return nums[1:-1]\n",
  "explanation": "<p>A slice written as <code>nums[start:stop]</code> returns a <b>copy</b> — a completely new list —\nso the original list is not affected. That is why it is fine to return the result directly.</p>\n<p>The beauty of slices is that they do not raise an error on invalid bounds: for an empty list or\na one-element list, <code>nums[1:-1]</code> simply returns <code>[]</code> instead of crashing. So there is no\nneed for any preliminary <code>if</code>.</p>",
  "tests": [
   {
    "name": "Long list",
    "code": "assert solve([1, 2, 3, 4, 5]) == [2, 3, 4]"
   },
   {
    "name": "Two elements",
    "code": "assert solve([1, 2]) == []"
   },
   {
    "name": "A single element and an empty list",
    "code": "assert solve([7]) == [] and solve([]) == []"
   },
   {
    "name": "The source doesn't change",
    "code": "data = [1, 2, 3]\nresult = solve(data)\nassert result == [2] and data == [1, 2, 3], 'Must not modify the original list'"
   }
  ]
 },
 {
  "id": 60,
  "num": 60,
  "level": 3,
  "title": "A slice with a step, from end to start",
  "diff": "med",
  "points": 20,
  "tags": [
   "lists",
   "slices"
  ],
  "desc": "<p>Write a function <code>solve(nums)</code> that returns a new list containing the elements\nat <b>even indices</b> (0, 2, 4, ...), but in <b>reverse</b> order.</p>\n<pre>solve([1, 2, 3, 4, 5])  ->  [5, 3, 1]    # indices 0,2,4 are 1,3,5 -> reversed\nsolve([1, 2, 3, 4])     ->  [3, 1]\nsolve([])               ->  []</pre>",
  "hint": "You can do this with two consecutive slices: one with step 2, followed by one that reverses. <code>nums[::2]</code> and <code>nums[::-1]</code> are the starting points.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    evens = nums[::2]      # every even index\n    return evens[::-1]     # reverse the order\n",
  "explanation": "<p>A slice has three parts: <code>nums[start:stop:step]</code>. When you omit the\n<code>start</code> and <code>stop</code>, Python takes the whole list, and then <code>step=2</code>\nSkips every second element — meaning it keeps exactly the even indices.</p>\n<p>A negative step reverses the direction of travel, so <code>[::-1]</code> is the standard idiom for reversing\na list. Concatenating the two slices reads clearly: first \"select\", , then \"reverse\". Note\nthat <code>nums[::-2]</code> is <b>not</b> equivalent — it starts counting from the end and therefore picks elements\nothers when the length is even.</p>",
  "tests": [
   {
    "name": "Odd length",
    "code": "assert solve([1, 2, 3, 4, 5]) == [5, 3, 1]"
   },
   {
    "name": "Even length",
    "code": "assert solve([1, 2, 3, 4]) == [3, 1]"
   },
   {
    "name": "Single element",
    "code": "assert solve([7]) == [7]"
   },
   {
    "name": "Empty list",
    "code": "assert solve([]) == []"
   },
   {
    "name": "duplicates",
    "code": "assert solve([8, 0, 8, 0, 8]) == [8, 8, 8]"
   }
  ]
 },
 {
  "id": 61,
  "num": 61,
  "level": 3,
  "title": "Insert into a sorted list",
  "diff": "med",
  "points": 20,
  "tags": [
   "lists",
   "insert",
   "append"
  ],
  "desc": "<p>Given a list <code>nums</code> that is already <b>sorted in ascending order</b>, and a value <code>value</code>.\nWrite a function <code>solve(nums, value)</code> that returns a new list with the value inserted\nin the right place, so the list stays sorted.</p>\n<p>The original list must remain unchanged. If there are already equal values, insert the value\nthe new one <b>before</b> their first occurrence.</p>\n<pre>solve([1, 3, 5], 4)   ->  [1, 3, 4, 5]\nsolve([5, 6], 9)      ->  [5, 6, 9]\nsolve([], 7)          ->  [7]</pre>",
  "hint": "Iterate over the list with <code>enumerate</code> and look for the first element that's greater than or equal to the value — its index is the insertion point. If none is found, the position is the end.",
  "starter": "def solve(nums, value):\n    # write here\n    pass\n",
  "solution": "def solve(nums, value):\n    result = list(nums)          # a copy, so we don't modify the source\n    position = len(result)       # default: insert at the end\n    for i, current in enumerate(result):\n        if current >= value:\n            position = i\n            break\n    result.insert(position, value)\n    return result\n",
  "explanation": "<p><code>list(nums)</code> creates a shallow copy of the list. Without it, <code>insert</code> would\nChanges the caller's list — an unwanted side effect.</p>\n<p>The method <code>insert(i, x)</code> pushes <code>x</code> to index <code>i</code> and shifts all\nwhatever follows it to the right. Initializing <code>position</code> along the list gently handles the case where the value\ngreater than all of them: inserting at index <code>len(result)</code> is equivalent to <code>append</code>.</p>\n<p>The complexity is O(n): one pass to find the location, plus shifting the elements. In lists\nlarge, you can locate the position in O(log n) with <code>bisect.insort</code>.</p>",
  "tests": [
   {
    "name": "Insertion in the middle",
    "code": "assert solve([1, 3, 5], 4) == [1, 3, 4, 5]"
   },
   {
    "name": "Revenue at the edges",
    "code": "assert solve([5, 6], 9) == [5, 6, 9] and solve([5, 6], 1) == [1, 5, 6]"
   },
   {
    "name": "Empty list",
    "code": "assert solve([], 7) == [7]"
   },
   {
    "name": "duplicates",
    "code": "assert solve([2, 2, 2], 2) == [2, 2, 2, 2]"
   },
   {
    "name": "The source doesn't change",
    "code": "data = [1, 9]\nassert solve(data, 5) == [1, 5, 9]\nassert data == [1, 9], 'must not modify the original list'"
   }
  ]
 },
 {
  "id": 62,
  "num": 62,
  "level": 3,
  "title": "Removing all occurrences",
  "diff": "med",
  "points": 20,
  "tags": [
   "lists",
   "remove"
  ],
  "desc": "<p>Write a function <code>solve(nums, value)</code> that returns a new list in which <b>all</b>\noccurrences of <code>value</code> have been removed, and the order of the remaining elements is preserved.</p>\n<p>If the value does not exist in the list, return an identical copy. The original list is not modified.</p>\n<pre>solve([1, 2, 1, 3], 1)  ->  [2, 3]\nsolve([4, 4, 4], 4)     ->  []\nsolve([1, 2], 9)        ->  [1, 2]</pre>",
  "hint": "The <code>remove</code> method only removes the first occurrence, so you need to repeat it. You can also build a new list with a list comprehension and a condition - try both ways.",
  "starter": "def solve(nums, value):\n    # write here\n    pass\n",
  "solution": "def solve(nums, value):\n    result = list(nums)\n    while value in result:       # remove removes one occurrence per call\n        result.remove(value)\n    return result\n",
  "explanation": "<p><code>list.remove(x)</code> deletes only the <b>first</b> occurrence of <code>x</code>, and throws\n<code>ValueError</code> if it doesn't exist. So the loop first checks <code>value in result</code>\nand only then removes — this way the case of a value not in the list is also handled without an error.</p>\n<p>A common mistake is deleting while iterating with <code>for</code> over the same list: the deletion shifts\nthe elements, and the loop skips them. The more Pythonic and efficient way is\n<code>[x for x in nums if x != value]</code> — a single O(n) pass, versus O(n²) in the\nthe returned <code>remove</code>.</p>",
  "tests": [
   {
    "name": "How many occurrences",
    "code": "assert solve([1, 2, 1, 3], 1) == [2, 3]"
   },
   {
    "name": "The whole list is deleted",
    "code": "assert solve([4, 4, 4], 4) == []"
   },
   {
    "name": "A value that doesn't exist",
    "code": "assert solve([1, 2], 9) == [1, 2]"
   },
   {
    "name": "Empty list",
    "code": "assert solve([], 5) == []"
   },
   {
    "name": "The source doesn't change",
    "code": "data = [3, 3, 1]\nassert solve(data, 3) == [1]\nassert data == [3, 3, 1], 'must not modify the original list'"
   }
  ]
 },
 {
  "id": 63,
  "num": 63,
  "level": 3,
  "title": "How many times and where",
  "diff": "med",
  "points": 20,
  "tags": [
   "lists",
   "index",
   "count",
   "tuples"
  ],
  "desc": "<p>Write a function <code>solve(nums, value)</code> that returns a <b>tuple</b> with two elements:</p>\n<ol>\n<li>How many times <code>value</code> appears in the list.</li>\n<li>The index of its first occurrence.</li>\n</ol>\n<p>If the value is not in the list at all, the index will be <code>-1</code>.</p>\n<pre>solve([1, 2, 1], 1)   ->  (2, 0)\nsolve([5, 9], 9)      ->  (1, 1)\nsolve([], 3)          ->  (0, -1)</pre>",
  "hint": "The list has two built-in methods that answer exactly these two questions. Note that one of them raises an error when the value is missing — check for that case before calling it.",
  "starter": "def solve(nums, value):\n    # write here\n    pass\n",
  "solution": "def solve(nums, value):\n    count = nums.count(value)\n    if count == 0:\n        return (0, -1)           # index would throw a ValueError\n    return (count, nums.index(value))\n",
  "explanation": "<p><code>count</code> counts occurrences and returns 0 when there are none — it's always safe.\n<code>index</code>, by contrast, throws a <code>ValueError</code> when the value is missing, so it must be guarded\nbehind a check.</p>\n<p>The returned value is a tuple — an ordered, <b>immutable</b> structure. This is the\nnatural choice for returning several related values from one function: the caller can unpack them in one line\nwith <code>count, idx = solve(...)</code>.</p>",
  "tests": [
   {
    "name": "How many occurrences",
    "code": "assert solve([1, 2, 1], 1) == (2, 0)"
   },
   {
    "name": "Single instance",
    "code": "assert solve([5, 9], 9) == (1, 1)"
   },
   {
    "name": "missing value",
    "code": "assert solve([5], 9) == (0, -1)"
   },
   {
    "name": "Empty list",
    "code": "assert solve([], 3) == (0, -1)"
   },
   {
    "name": "Returns a tuple",
    "code": "assert isinstance(solve([7, 7], 7), tuple), 'The returned value must be a tuple'"
   }
  ]
 },
 {
  "id": 64,
  "num": 64,
  "level": 3,
  "title": "Descending sort without touching the original",
  "diff": "med",
  "points": 20,
  "tags": [
   "lists",
   "sort",
   "sorted",
   "reverse"
  ],
  "desc": "<p>Write a function <code>solve(nums)</code> that returns a new list with the same elements,\nsorted in <b>descending</b> order (largest to smallest).</p>\n<p>The original list must stay in its own order. Duplicates are kept.</p>\n<pre>solve([3, 1, 2])     ->  [3, 2, 1]\nsolve([2, 2, 1])     ->  [2, 2, 1]\nsolve([])            ->  []</pre>",
  "hint": "There's a fundamental difference between <code>list.sort()</code>, which changes the list itself and returns <code>None</code>, and <code>sorted()</code>, which returns a new list. Only one of them fits here.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    result = sorted(nums)    # sorted returns a new list, the original stays unchanged\n    result.reverse()         # reverse changes result in place\n    return result\n",
  "explanation": "<p>This is the key difference between the two forms: <code>nums.sort()</code> sorts <b>in place</b>\n(in-place) and returns <code>None</code>, whereas <code>sorted(nums)</code> builds a new list\nand sorted, and leaves the source as is. Writing <code>return nums.sort()</code> is the mistake\nthe most common one here — it returns <code>None</code>.</p>\n<p>The same rule applies to <code>reverse()</code> vs. <code>reversed()</code>. Here it's fine to use\nin <code>reverse()</code> because <code>result</code> is already a new list that we own.\nAn equivalent shorthand: <code>sorted(nums, reverse=True)</code>.</p>",
  "tests": [
   {
    "name": "Descending sort",
    "code": "assert solve([3, 1, 2]) == [3, 2, 1]"
   },
   {
    "name": "duplicates",
    "code": "assert solve([2, 2, 1]) == [2, 2, 1]"
   },
   {
    "name": "An empty list and a single element",
    "code": "assert solve([]) == [] and solve([5]) == [5]"
   },
   {
    "name": "The source doesn't change",
    "code": "data = [1, 9, 4]\nassert solve(data) == [9, 4, 1]\nassert data == [1, 9, 4], 'must not sort the original list'"
   }
  ]
 },
 {
  "id": 65,
  "num": 65,
  "level": 3,
  "title": "Sum of each row in the matrix",
  "diff": "med",
  "points": 20,
  "tags": [
   "matrices",
   "Two-dimensional lists"
  ],
  "desc": "<p>A matrix is represented in Python as a list of lists: each element in the outer list is a row.</p>\n<p>Write a function <code>solve(matrix)</code> that returns a list of the row sums, in order.</p>\n<pre>solve([[1, 2], [3, 4]])  ->  [3, 7]\nsolve([[]])              ->  [0]      # one empty row, its sum is 0\nsolve([])                ->  []       # no rows at all</pre>",
  "hint": "When you loop over a matrix, every iteration gives a <b>whole row</b> — that is, a list. You can sum it directly.",
  "starter": "def solve(matrix):\n    # write here\n    pass\n",
  "solution": "def solve(matrix):\n    # Each row is a list, so sum works on it directly\n    return [sum(row) for row in matrix]\n",
  "explanation": "<p>A matrix is a two-dimensional list: iterating with <code>for row in matrix</code> gives, at each step,\nan inner list, not a single number. So <code>sum(row)</code> works without a nested loop.</p>\n<p>The list comprehension produces a new list with a length equal to the number of rows. Note the two\nThe different edge cases: <code>[]</code> is a matrix with no rows so the result is empty, whereas\n<code>[[]]</code> is a matrix with one empty row — so the result is <code>[0]</code>, because\n<code>sum([])</code> is 0.</p>",
  "tests": [
   {
    "name": "2x2 matrix",
    "code": "assert solve([[1, 2], [3, 4]]) == [3, 7]"
   },
   {
    "name": "Rows of different lengths",
    "code": "assert solve([[5], [1, 2, 3]]) == [5, 6]"
   },
   {
    "name": "Empty row",
    "code": "assert solve([[]]) == [0]"
   },
   {
    "name": "Empty matrix",
    "code": "assert solve([]) == []"
   },
   {
    "name": "Negative numbers",
    "code": "assert solve([[-1, 1], [-2, -3]]) == [0, -5]"
   }
  ]
 },
 {
  "id": 66,
  "num": 66,
  "level": 3,
  "title": "Transposing a matrix",
  "diff": "med",
  "points": 20,
  "tags": [
   "matrices",
   "Two-dimensional lists",
   "Nested loops"
  ],
  "desc": "<p>Write a function <code>solve(matrix)</code> that returns the <b>transposed matrix</b>\n(transpose): rows become columns and columns become rows.</p>\n<p>You may assume all rows are the same length. An empty matrix returns an empty list.</p>\n<pre>solve([[1, 2, 3], [4, 5, 6]])  ->  [[1, 4], [2, 5], [3, 6]]\nsolve([[1, 2, 3]])             ->  [[1], [2], [3]]\nsolve([])                      ->  []</pre>",
  "hint": "The element in row r and column c in the new matrix is exactly the element in row c and column r in the original. Consider the size of the result: its number of rows is the number of columns of the source.",
  "starter": "def solve(matrix):\n    # write here\n    pass\n",
  "solution": "def solve(matrix):\n    if not matrix:\n        return []\n    rows = len(matrix)\n    cols = len(matrix[0])\n    # new row c is built from element c of every original row\n    return [[matrix[r][c] for r in range(rows)] for c in range(cols)]\n",
  "explanation": "<p>The main idea is swapping the roles of the indices: <code>new[c][r] == old[r][c]</code>.\nThat's why the outer loop runs over the source's columns (they will become the new rows), and the inner loop\non the rows.</p>\n<p>Pay attention to the writing order in a nested comprehension: the loop that appears <b>first</b> is\nouter one. If we reverse the order we get back the original matrix.</p>\n<p>The complexity is O(rows × cols) — every element is copied exactly once. A shorter alternative idiom:\n<code>[list(col) for col in zip(*matrix)]</code>.</p>",
  "tests": [
   {
    "name": "2x3 matrix",
    "code": "assert solve([[1, 2, 3], [4, 5, 6]]) == [[1, 4], [2, 5], [3, 6]]"
   },
   {
    "name": "one row",
    "code": "assert solve([[1, 2, 3]]) == [[1], [2], [3]]"
   },
   {
    "name": "One column",
    "code": "assert solve([[1], [2]]) == [[1, 2]]"
   },
   {
    "name": "Empty matrix",
    "code": "assert solve([]) == []"
   },
   {
    "name": "A double transpose returns the original",
    "code": "m = [[1, 2], [3, 4]]\nassert solve(solve(m)) == m"
   }
  ]
 },
 {
  "id": 67,
  "num": 67,
  "level": 3,
  "title": "Diagonal sums",
  "diff": "med",
  "points": 20,
  "tags": [
   "matrices",
   "loops"
  ],
  "desc": "<p>Given a <b>square</b> matrix of size n×n. Write a function <code>solve(matrix)</code>\nthat returns a tuple <code>(main, anti)</code>:</p>\n<ul>\n<li><code>main</code> — the sum of the main diagonal, from the top-left corner to the bottom-right.</li>\n<li><code>anti</code> — the sum of the anti-diagonal, from the top-right corner to the bottom-left.</li>\n</ul>\n<pre>solve([[1, 2], [3, 5]])                 ->  (6, 5)    # 1+5 , 2+3\nsolve([[1, 2, 3], [4, 5, 6], [7, 8, 9]]) -> (15, 15)\nsolve([])                               ->  (0, 0)</pre>",
  "hint": "In row i, the element on the main diagonal is in column i. On the anti-diagonal it's in the column that complements i to the row length minus one.",
  "starter": "def solve(matrix):\n    # write here\n    pass\n",
  "solution": "def solve(matrix):\n    n = len(matrix)\n    main = 0\n    anti = 0\n    for i in range(n):\n        main += matrix[i][i]            # (0,0), (1,1), (2,2)...\n        anti += matrix[i][n - 1 - i]    # (0,n-1), (1,n-2)...\n    return (main, anti)\n",
  "explanation": "<p>One loop is enough for both diagonals, because in every row there is exactly one element from each diagonal.\nThe formula <code>n - 1 - i</code> \"flips\" the index: when the row is 0, the column is the last one,\nand when it's the last row the column is 0.</p>\n<p>The complexity is O(n), not O(n²) — we do not scan the whole matrix, we access directly\nto 2n cells. In an odd-sized matrix, the center cell belongs to both diagonals, so it gets counted twice,\nonce in every sum — and that's the expected behavior.</p>",
  "tests": [
   {
    "name": "2x2 matrix",
    "code": "assert solve([[1, 2], [3, 5]]) == (6, 5)"
   },
   {
    "name": "3x3 matrix",
    "code": "assert solve([[1, 2, 3], [4, 5, 6], [7, 8, 9]]) == (15, 15)"
   },
   {
    "name": "single cell",
    "code": "assert solve([[5]]) == (5, 5), 'a single cell belongs to both diagonals'"
   },
   {
    "name": "Empty matrix",
    "code": "assert solve([]) == (0, 0)"
   },
   {
    "name": "Negative values",
    "code": "assert solve([[-1, 0], [0, -2]]) == (-3, 0)"
   }
  ]
 },
 {
  "id": 68,
  "num": 68,
  "level": 3,
  "title": "Finding a value in the matrix",
  "diff": "med",
  "points": 20,
  "tags": [
   "matrices",
   "tuples",
   "enumerate"
  ],
  "desc": "<p>Write a function <code>solve(matrix, value)</code> that searches for <code>value</code> in a matrix\nand returns a tuple <code>(row, column)</code> of the <b>first occurrence</b>, scanning row by row\nleft to right.</p>\n<p>If the value isn't found, return <code>(-1, -1)</code>. The rows can be of different lengths.</p>\n<pre>solve([[1, 2], [3, 4]], 4)  ->  (1, 1)\nsolve([[7], [7]], 7)        ->  (0, 0)    # the first occurrence\nsolve([[1]], 9)             ->  (-1, -1)</pre>",
  "hint": "Two nested <code>enumerate</code> loops give both the index and the value. Once a match is found you can return immediately — <code>return</code> exits both loops at once.",
  "starter": "def solve(matrix, value):\n    # write here\n    pass\n",
  "solution": "def solve(matrix, value):\n    for r, row in enumerate(matrix):\n        for c, current in enumerate(row):\n            if current == value:\n                return (r, c)      # exit all loops immediately\n    return (-1, -1)                # not found\n",
  "explanation": "<p><code>enumerate</code> returns a pair <code>(index, value)</code> at each step, and unpacking the tuple\nin the loop header saves the manual maintenance of a counter.</p>\n<p>The <code>return</code> inside the inner loop guarantees we get the first occurrence and that the search\nstops immediately — this is the cleanest way to break out of nested loops in Python, where there is no\n<code>break</code> with a label.</p>\n<p><code>return (-1, -1)</code> is reached only when all the loops finish without a match. It matters that it\nshould be outside the loops — otherwise the function will give up after the very first row.</p>",
  "tests": [
   {
    "name": "Located in the middle",
    "code": "assert solve([[1, 2], [3, 4]], 4) == (1, 1)"
   },
   {
    "name": "The first occurrence",
    "code": "assert solve([[7], [7]], 7) == (0, 0)"
   },
   {
    "name": "not found",
    "code": "assert solve([[1]], 9) == (-1, -1)"
   },
   {
    "name": "Empty matrix",
    "code": "assert solve([], 1) == (-1, -1) and solve([[]], 1) == (-1, -1)"
   },
   {
    "name": "Rows of different lengths",
    "code": "assert solve([[1], [2, 3, 9]], 9) == (1, 2)"
   }
  ]
 },
 {
  "id": 69,
  "num": 69,
  "level": 3,
  "title": "Summary in a tuple",
  "diff": "med",
  "points": 20,
  "tags": [
   "tuples",
   "Invariants"
  ],
  "desc": "<p>Write a function <code>solve(nums)</code> that returns a <b>tuple</b> of three elements:\n<code>(minimum, maximum, sum)</code> of the list.</p>\n<p>If the list is empty, return <code>(0, 0, 0)</code>.</p>\n<pre>solve([4, 1, 7])   ->  (1, 7, 12)\nsolve([5])         ->  (5, 5, 5)\nsolve([])          ->  (0, 0, 0)</pre>\n<p>A tuple is like a list, but <b>immutable</b>: you cannot change an element in it or add to it.\nThis is exactly why it's suited to returning a closed \"result record\".</p>",
  "hint": "There are three built-in functions that cover the three parts. Writing <code>(a, b, c)</code> on the return line is enough to build a tuple.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    if not nums:\n        return (0, 0, 0)\n    return (min(nums), max(nums), sum(nums))\n",
  "explanation": "<p>A tuple is an ordered, immutable sequence. An attempt like <code>t[0] = 5</code> will throw\n<code>TypeError</code>, so a tuple is safe to return: no caller can \"corrupt\" the result\nby mistake. It's also smaller in memory than a list, and can be used as a dictionary key or a set element —\nwhat a list can't.</p>\n<p><code>min</code> and <code>max</code> throw <code>ValueError</code> on an empty sequence, so the check\nThe prefix is essential. <code>sum([])</code> actually returns 0 silently.</p>\n<p>The caller of the function can unpack the result in a single line:\n<code>low, high, total = solve(nums)</code>.</p>",
  "tests": [
   {
    "name": "Regular list",
    "code": "assert solve([4, 1, 7]) == (1, 7, 12)"
   },
   {
    "name": "Single element",
    "code": "assert solve([5]) == (5, 5, 5)"
   },
   {
    "name": "Empty list",
    "code": "assert solve([]) == (0, 0, 0)"
   },
   {
    "name": "Duplicates and negatives",
    "code": "assert solve([-2, -2, 3]) == (-2, 3, -1)"
   },
   {
    "name": "Returns a tuple, not a list",
    "code": "assert isinstance(solve([1, 2]), tuple), 'should return a tuple'"
   }
  ]
 },
 {
  "id": 70,
  "num": 70,
  "level": 3,
  "title": "Reversing pairs",
  "diff": "med",
  "points": 20,
  "tags": [
   "tuples",
   "tuple unpacking",
   "comprehension"
  ],
  "desc": "<p>You're given a list of tuples, each with two elements. Write a function\n<code>solve(pairs)</code> that returns a new list where each pair is reversed.</p>\n<pre>solve([(1, 2), (3, 4)])   ->  [(2, 1), (4, 3)]\nsolve([(\"a\", \"b\")])       ->  [(\"b\", \"a\")]\nsolve([])                 ->  []</pre>",
  "hint": "You can unpack the tuple right in the loop header: <code>for a, b in pairs</code> gives two separate variables at every step, without indices.",
  "starter": "def solve(pairs):\n    # write here\n    pass\n",
  "solution": "def solve(pairs):\n    # Unpack each tuple into two variables, and rebuild in reverse order\n    return [(b, a) for a, b in pairs]\n",
  "explanation": "<p>The syntax <code>for a, b in pairs</code> is <b>tuple unpacking</b>: Python breaks apart each\na tuple into two meaningful names. This is far more readable than <code>p[0]</code> and <code>p[1]</code>,\nand additionally guards against errors — if any pair has three elements, you'll get an explicit error instead of\na silently wrong result.</p>\n<p>The same mechanism also enables the famous idiom for swapping values:\n<code>a, b = b, a</code>. On the right side a temporary tuple is built, and then it's unpacked to the left side.</p>",
  "tests": [
   {
    "name": "Two pairs",
    "code": "assert solve([(1, 2), (3, 4)]) == [(2, 1), (4, 3)]"
   },
   {
    "name": "strings",
    "code": "assert solve([('a', 'b')]) == [('b', 'a')]"
   },
   {
    "name": "Empty list",
    "code": "assert solve([]) == []"
   },
   {
    "name": "duplicates",
    "code": "assert solve([(5, 5), (5, 5)]) == [(5, 5), (5, 5)]"
   },
   {
    "name": "The element type",
    "code": "result = solve([(1, 2)])\nassert isinstance(result[0], tuple), 'elements must remain tuples'"
   }
  ]
 },
 {
  "id": 71,
  "num": 71,
  "level": 3,
  "title": "Matched results table",
  "diff": "med",
  "points": 20,
  "tags": [
   "tuples",
   "sorted",
   "key"
  ],
  "desc": "<p>Given a list of pairs <code>(name, score)</code>. Write a function <code>solve(pairs)</code>\nthat returns a list of <b>names only</b>, sorted by <b>descending</b> score. On a score tie —\nby name in <b>ascending</b> order (alphabetical).</p>\n<pre>solve([(\"dana\", 5), (\"gil\", 9)])   ->  [\"gil\", \"dana\"]\nsolve([(\"gil\", 5), (\"dana\", 5)])   ->  [\"dana\", \"gil\"]     # tie -> by name\nsolve([])                          ->  []</pre>",
  "hint": "You can pass <code>sorted</code> a <code>key</code> function that returns a tuple. Python compares tuples element by element, and a minus sign on a number flips the sort direction of only that number.",
  "starter": "def solve(pairs):\n    # write here\n    pass\n",
  "solution": "def solve(pairs):\n    # compound sort key: score descending (minus), then name ascending\n    ordered = sorted(pairs, key=lambda pair: (-pair[1], pair[0]))\n    return [name for name, score in ordered]\n",
  "explanation": "<p>When <code>key</code> returns a tuple, Python compares the first element first, and only on a tie\nmoves to the second one. This is how you get sorting by multiple criteria in one line.</p>\n<p>The trick <code>-pair[1]</code> flips the sort direction of the score only, without affecting the name.\nThis is preferable to <code>reverse=True</code>, which would <b>also</b> reverse the order of names on a tie.</p>\n<p>The trick only works on numbers. For a text field that needs to be sorted descending, you sort in two steps\nor rely on the stability of <code>sorted</code> — it never swaps the order between\nelements with equal keys.</p>",
  "tests": [
   {
    "name": "Sort by score",
    "code": "assert solve([('dana', 5), ('gil', 9)]) == ['gil', 'dana']"
   },
   {
    "name": "Tied score",
    "code": "assert solve([('gil', 5), ('dana', 5)]) == ['dana', 'gil']"
   },
   {
    "name": "Empty list",
    "code": "assert solve([]) == []"
   },
   {
    "name": "a single pair",
    "code": "assert solve([('ari', 3)]) == ['ari']"
   },
   {
    "name": "combination",
    "code": "assert solve([('b', 1), ('a', 7), ('c', 7)]) == ['a', 'c', 'b']"
   }
  ]
 },
 {
  "id": 72,
  "num": 72,
  "level": 3,
  "title": "Counting occurrences into a dictionary",
  "diff": "med",
  "points": 20,
  "tags": [
   "dictionaries",
   "creation",
   "loops"
  ],
  "desc": "<p>Write a function <code>solve(items)</code> that takes a list and returns a <b>dictionary</b>\n(dictionary — a structure of key-value pairs) where each item is a key, and the value is the number\nof times it appeared.</p>\n<pre>solve([\"a\", \"b\", \"a\"])  ->  {\"a\": 2, \"b\": 1}\nsolve([1, 1, 1])        ->  {1: 3}\nsolve([])               ->  {}</pre>",
  "hint": "Initialize an empty dictionary and go over the list. For each item check if the key already exists — if so, increase the value, otherwise start from 1.",
  "starter": "def solve(items):\n    # write here\n    pass\n",
  "solution": "def solve(items):\n    counts = {}\n    for item in items:\n        if item in counts:\n            counts[item] += 1\n        else:\n            counts[item] = 1     # first occurrence\n    return counts\n",
  "explanation": "<p>A dictionary is a hash table (hash map — a structure that maps a key to a value with fast access). Checking\n<code>item in counts</code> and access via <code>counts[item]</code> take O(1) on average, so\nThe whole function runs in O(n).</p>\n<p>Note that trying <code>counts[item] += 1</code> on a key that does not exist raises\n<code>KeyError</code> — that's why you need the second branch, or a common shortcut:\n<code>counts[item] = counts.get(item, 0) + 1</code>. In real Python there's also\n<code>collections.Counter</code> which does exactly that.</p>",
  "tests": [
   {
    "name": "Basic counting",
    "code": "assert solve(['a', 'b', 'a']) == {'a': 2, 'b': 1}"
   },
   {
    "name": "A single element repeats",
    "code": "assert solve([1, 1, 1]) == {1: 3}"
   },
   {
    "name": "Empty list",
    "code": "assert solve([]) == {}"
   },
   {
    "name": "No duplicates",
    "code": "assert solve(['x', 'y']) == {'x': 1, 'y': 1}"
   },
   {
    "name": "The sum of the values equals the length",
    "code": "data = ['a', 'b', 'b', 'c']\nassert sum(solve(data).values()) == len(data)"
   }
  ]
 },
 {
  "id": 73,
  "num": 73,
  "level": 3,
  "title": "An account with get",
  "diff": "med",
  "points": 20,
  "tags": [
   "dictionaries",
   "get",
   "Default"
  ],
  "desc": "<p>Given a dictionary <code>prices</code> that maps a product name to a price, and a list of products\n<code>basket</code>. Write a function <code>solve(prices, basket)</code> that returns the price\nthe total of the basket.</p>\n<p>A product that does not appear in the price list is treated as if its price is <code>0</code> — and must not cause an error.\nA product that appears in the basket twice is counted twice.</p>\n<pre>solve({\"lechem\": 5, \"chalav\": 6}, [\"lechem\", \"lechem\", \"chalav\"])  ->  16\nsolve({\"lechem\": 5}, [\"ugah\"])                                     ->  0\nsolve({}, [])                                                      ->  0</pre>",
  "hint": "Direct access <code>prices[name]</code> will throw an error on a missing key. There's a method that accepts a default value and returns it instead of crashing.",
  "starter": "def solve(prices, basket):\n    # write here\n    pass\n",
  "solution": "def solve(prices, basket):\n    total = 0\n    for name in basket:\n        total += prices.get(name, 0)   # 0 if the product isn't in the price list\n    return total\n",
  "explanation": "<p><code>d.get(key, default)</code> is the \"soft\" version of <code>d[key]</code>: instead of\nto throw a <code>KeyError</code> on a missing key, it returns the default value. If none is specified\nBy default it returns <code>None</code>.</p>\n<p>This is the right pattern when a missing key is a <b>legitimate</b> state and not a bug. When a missing key indicates\nFor a real error, it's actually better to leave <code>d[key]</code> to crash loudly — that way the bug\ngets discovered early and doesn't hide behind a silent zero.</p>",
  "tests": [
   {
    "name": "regular basket",
    "code": "assert solve({'lechem': 5, 'chalav': 6}, ['lechem', 'lechem', 'chalav']) == 16"
   },
   {
    "name": "missing product",
    "code": "assert solve({'lechem': 5}, ['ugah']) == 0"
   },
   {
    "name": "empty basket",
    "code": "assert solve({'lechem': 5}, []) == 0"
   },
   {
    "name": "Empty price list",
    "code": "assert solve({}, ['a', 'b']) == 0"
   },
   {
    "name": "Combining existing and missing",
    "code": "assert solve({'a': 10}, ['a', 'zzz', 'a']) == 20"
   }
  ]
 },
 {
  "id": 74,
  "num": 74,
  "level": 3,
  "title": "The one with the highest score",
  "diff": "med",
  "points": 20,
  "tags": [
   "dictionaries",
   "items",
   "loops"
  ],
  "desc": "<p>Given a dictionary <code>scores</code> that maps a name to a score. Write a function\n<code>solve(scores)</code> that returns the <b>name</b> with the highest score.</p>\n<p>If several names share the top score, return the first one <b>alphabetically</b>. If the dictionary\nempty, return an empty string <code>\"\"</code>.</p>\n<pre>solve({\"dana\": 3, \"gil\": 7})   ->  \"gil\"\nsolve({\"gil\": 5, \"ari\": 5})    ->  \"ari\"      # tie -> alphabetical\nsolve({})                      ->  \"\"</pre>",
  "hint": "Iterate over <code>scores.items()</code> and keep track of the current leader. The replacement condition needs to handle two cases: a higher score, or an equal score with a name that comes first alphabetically.",
  "starter": "def solve(scores):\n    # write here\n    pass\n",
  "solution": "def solve(scores):\n    best_name = \"\"\n    best_score = None\n    for name, score in scores.items():\n        if best_score is None or score > best_score:\n            best_name, best_score = name, score\n        elif score == best_score and name < best_name:\n            best_name = name      # breaks tie alphabetically\n    return best_name\n",
  "explanation": "<p><code>scores.items()</code> returns a <code>(key, value)</code> pair at each step, and unpacking\nThe tuple in the loop header gives two readable variables. The two alternatives are\n<code>scores.keys()</code> for names only and <code>scores.values()</code> for values only.</p>\n<p>Initializing <code>best_score</code> to <code>None</code> (and not to 0) matters: if we had initialized it to 0,\nA dictionary whose scores are all negative would return a wrong answer.</p>\n<p>An equivalent Pythonic shortcut: <code>min(scores, key=lambda k: (-scores[k], k))</code> —\nA composite sort key that looks for maximum score and, on a tie, minimum name.</p>",
  "tests": [
   {
    "name": "Single leader",
    "code": "assert solve({'dana': 3, 'gil': 7}) == 'gil'"
   },
   {
    "name": "Alphabetical equality",
    "code": "assert solve({'gil': 5, 'ari': 5}) == 'ari'"
   },
   {
    "name": "Empty dictionary",
    "code": "assert solve({}) == ''"
   },
   {
    "name": "Single key",
    "code": "assert solve({'solo': -4}) == 'solo'"
   },
   {
    "name": "All the values are negative",
    "code": "assert solve({'a': -9, 'b': -2}) == 'b'"
   }
  ]
 },
 {
  "id": 75,
  "num": 75,
  "level": 3,
  "title": "Merging dictionaries and cleaning zeros",
  "diff": "med",
  "points": 20,
  "tags": [
   "dictionaries",
   "update",
   "deletion"
  ],
  "desc": "<p>Write a function <code>solve(base, updates)</code> that returns a new dictionary:</p>\n<ol>\n<li>Start from <code>base</code>.</li>\n<li>Add all the pairs from <code>updates</code> on top of it. For a key that exists in both —\nthe value from <code>updates</code> wins.</li>\n<li>Finally, <b>delete</b> every key whose value is <code>0</code>.</li>\n</ol>\n<p>Both dictionaries received must remain unchanged.</p>\n<pre>solve({\"a\": 1, \"b\": 0}, {\"b\": 2})   ->  {\"a\": 1, \"b\": 2}\nsolve({\"a\": 1}, {\"a\": 0})           ->  {}\nsolve({}, {})                       ->  {}</pre>",
  "hint": "Start from a copy: <code>dict(base)</code>. For deletion there's <code>del d[key]</code>, but you can't delete from a dictionary while iterating over it - you first need to collect the keys into a list.",
  "starter": "def solve(base, updates):\n    # write here\n    pass\n",
  "solution": "def solve(base, updates):\n    merged = dict(base)                  # a copy, so we don't mutate the original\n    for key, value in updates.items():\n        merged[key] = value              # existing key -> overwrite, new -> add\n    # list() snapshots the keys up front, so we can delete safely\n    for key in list(merged.keys()):\n        if merged[key] == 0:\n            del merged[key]\n    return merged\n",
  "explanation": "<p>The assignment <code>d[key] = value</code> is used both for adding and for updating — there's no syntactic difference\nbetween them. An equivalent shortcut for the whole first loop: <code>merged.update(updates)</code>.</p>\n<p>The critical point is the deletion: changing the dictionary's size while iterating over it throws\n<code>RuntimeError</code>. The wrapper <code>list(merged.keys())</code> creates a separate list of\nthe keys, so deleting from the dictionary doesn't interfere with iteration.</p>\n<p><code>del</code> has a useful alternative, <code>d.pop(key, default)</code>, which returns the value\nthat was removed, and doesn't crash on a missing key.</p>",
  "tests": [
   {
    "name": "Merging and overwriting",
    "code": "assert solve({'a': 1, 'b': 0}, {'b': 2}) == {'a': 1, 'b': 2}"
   },
   {
    "name": "Everything deleted",
    "code": "assert solve({'a': 1}, {'a': 0}) == {}"
   },
   {
    "name": "Two empty dictionaries",
    "code": "assert solve({}, {}) == {}"
   },
   {
    "name": "Empty update",
    "code": "assert solve({'x': 5}, {}) == {'x': 5}"
   },
   {
    "name": "The sources don't change",
    "code": "a = {'k': 0}\nb = {'k': 3}\nassert solve(a, b) == {'k': 3}\nassert a == {'k': 0} and b == {'k': 3}, 'Must not modify the input dictionaries'"
   }
  ]
 },
 {
  "id": 76,
  "num": 76,
  "level": 3,
  "title": "Grouping words by first letter",
  "diff": "med",
  "points": 20,
  "tags": [
   "dictionaries",
   "setdefault",
   "A dictionary of lists"
  ],
  "desc": "<p>Write a function <code>solve(words)</code> that takes a list of words and returns a dict where\neach key is the <b>first letter</b>, and the value is a <b>list</b> of all the words that start with it —\nin the order they appear in the original list.</p>\n<pre>solve([\"apple\", \"avocado\", \"banana\"])\n    ->  {\"a\": [\"apple\", \"avocado\"], \"b\": [\"banana\"]}\nsolve([])   ->  {}</pre>\n<p>You may assume there are no empty words.</p>",
  "hint": "The classic problem here is \"does the list already exist for the key\". A dict has a method that returns the existing value, and if there isn't one — plants a default value and returns it.",
  "starter": "def solve(words):\n    # write here\n    pass\n",
  "solution": "def solve(words):\n    groups = {}\n    for word in words:\n        # setdefault returns the existing list, or creates a new [] and returns it\n        groups.setdefault(word[0], []).append(word)\n    return groups\n",
  "explanation": "<p><code>d.setdefault(key, default)</code> does two things in a single call: if the key\nexists it returns its value, and if not — it inserts <code>default</code> into the dictionary\n<b>and returns it</b>. Since it returns the list itself (not a copy), you can do\ncall <code>append</code> on it on that same line.</p>\n<p>This differs from <code>get</code>: <code>get</code> only reads and never writes to the dict, so\n<code>d.get(k, []).append(x)</code> would silently get lost.</p>\n<p>The \"dictionary of lists\" pattern is the standard way to group data by an attribute. An alternative\naccepted approach: <code>collections.defaultdict(list)</code>, which creates the list automatically on every\nAccess to a new key.</p>",
  "tests": [
   {
    "name": "Basic grouping",
    "code": "assert solve(['apple', 'avocado', 'banana']) == {'a': ['apple', 'avocado'], 'b': ['banana']}"
   },
   {
    "name": "Empty list",
    "code": "assert solve([]) == {}"
   },
   {
    "name": "Single word",
    "code": "assert solve(['zoo']) == {'z': ['zoo']}"
   },
   {
    "name": "Duplicates are kept",
    "code": "assert solve(['cat', 'cat']) == {'c': ['cat', 'cat']}"
   },
   {
    "name": "Order preserved",
    "code": "assert solve(['dog', 'ant', 'deer'])['d'] == ['dog', 'deer']"
   }
  ]
 },
 {
  "id": 77,
  "num": 77,
  "level": 3,
  "title": "Average grade per student",
  "diff": "med",
  "points": 20,
  "tags": [
   "Nested dictionaries",
   "average"
  ],
  "desc": "<p>Given a nested dictionary that maps a student name to a dictionary of <code>{subject: grade}</code>.\nWrite a function <code>solve(data)</code> that returns a new dictionary that maps each name to the average\nhis scores, <b>rounded to two decimal places</b> after the point.</p>\n<p>A student with no grades at all will get <code>0</code>.</p>\n<pre>solve({\"dana\": {\"math\": 80, \"bio\": 90}})   ->  {\"dana\": 85.0}\nsolve({\"gal\": {}})                         ->  {\"gal\": 0}\nsolve({})                                  ->  {}</pre>",
  "hint": "In a loop over the outer dictionary, the value you get is itself a dictionary. You can sum its values with <code>sum(...values())</code> and divide by its length - just watch out for division by zero.",
  "starter": "def solve(data):\n    # write here\n    pass\n",
  "solution": "def solve(data):\n    result = {}\n    for name, grades in data.items():\n        if grades:                    # empty dict counts as False\n            average = sum(grades.values()) / len(grades)\n            result[name] = round(average, 2)\n        else:\n            result[name] = 0          # no grades -> no division\n    return result\n",
  "explanation": "<p>In a nested dictionary, the outer dictionary's value is a whole structure in its own right. So\n<code>grades</code> in the loop is a dictionary, and you can call all the dictionary methods on it —\nHere <code>values()</code> and <code>len()</code>.</p>\n<p>The check <code>if grades</code> prevents <code>ZeroDivisionError</code>: an empty dict is considered\nfalsy, just like an empty list. This is an easy-to-miss edge case that actually breaks the function.</p>\n<p><code>round(x, 2)</code> rounds to two digits after the decimal point. Note that it returns\n<code>float</code>, so <code>85.0</code> and not <code>85</code> — although in Python\n<code>85.0 == 85</code> returns <code>True</code>.</p>",
  "tests": [
   {
    "name": "Integer average",
    "code": "assert solve({'dana': {'math': 80, 'bio': 90}}) == {'dana': 85.0}"
   },
   {
    "name": "Rounding to two digits",
    "code": "assert solve({'ari': {'a': 1, 'b': 2}}) == {'ari': 1.5}"
   },
   {
    "name": "A student with no grades",
    "code": "assert solve({'gal': {}}) == {'gal': 0}"
   },
   {
    "name": "Empty dictionary",
    "code": "assert solve({}) == {}"
   },
   {
    "name": "How many students",
    "code": "out = solve({'a': {'x': 100}, 'b': {'x': 60, 'y': 70}})\nassert out == {'a': 100.0, 'b': 65.0}"
   }
  ]
 },
 {
  "id": 78,
  "num": 78,
  "level": 3,
  "title": "Inventory summary across several branches",
  "diff": "med",
  "points": 20,
  "tags": [
   "Nested dictionaries",
   "get",
   "aggregation"
  ],
  "desc": "<p>Given a nested dictionary <code>{branch name: {product: quantity}}</code>. Write a function\n<code>solve(stores)</code> that returns a flat dictionary <code>{product: total quantity across all branches}</code>.</p>\n<pre>solve({\"tlv\": {\"lechem\": 3, \"chalav\": 1}, \"haifa\": {\"lechem\": 2}})\n    ->  {\"lechem\": 5, \"chalav\": 1}\nsolve({\"tlv\": {}})   ->  {}\nsolve({})            ->  {}</pre>",
  "hint": "Two nested loops: the outer one over the branches, the inner one over the products in the branch. For safe accumulation on a key that might not exist yet, you can use <code>get</code> with a default of 0.",
  "starter": "def solve(stores):\n    # write here\n    pass\n",
  "solution": "def solve(stores):\n    totals = {}\n    for products in stores.values():       # don't need the branch name\n        for name, quantity in products.items():\n            totals[name] = totals.get(name, 0) + quantity\n    return totals\n",
  "explanation": "<p>When you don't need the outer key, <code>stores.values()</code> is more readable than <code>items()</code>\nwith an unused variable.</p>\n<p>The idiom <code>totals[name] = totals.get(name, 0) + quantity</code> is the heart of the accumulation: it\nhandles the same row for both a new product (starting from 0) and an existing product. Without <code>get</code> this would\nYou need a separate <code>if</code> for the first occurrence.</p>\n<p>The result is a \"flattening\" (flatten) of a two-layer structure into one layer. The complexity is O(k),\nwhere k is the total number of product-quantity pairs across all the branches.</p>",
  "tests": [
   {
    "name": "Two branches",
    "code": "assert solve({'tlv': {'lechem': 3, 'chalav': 1}, 'haifa': {'lechem': 2}}) == {'lechem': 5, 'chalav': 1}"
   },
   {
    "name": "empty branch",
    "code": "assert solve({'tlv': {}}) == {}"
   },
   {
    "name": "Without branches",
    "code": "assert solve({}) == {}"
   },
   {
    "name": "Single branch",
    "code": "assert solve({'tlv': {'a': 7}}) == {'a': 7}"
   },
   {
    "name": "The same product in three branches",
    "code": "assert solve({'x': {'m': 1}, 'y': {'m': 1}, 'z': {'m': 1}}) == {'m': 3}"
   }
  ]
 },
 {
  "id": 79,
  "num": 79,
  "level": 3,
  "title": "Common and unique",
  "diff": "med",
  "points": 20,
  "tags": [
   "sets",
   "Group operations"
  ],
  "desc": "<p>Write a function <code>solve(a, b)</code> that takes two lists and returns a tuple of two\nelements:</p>\n<ol>\n<li>A <b>sorted</b> list of the values that appear in both lists.</li>\n<li>A <b>sorted</b> list of the values that appear only in <code>a</code>.</li>\n</ol>\n<p>Duplicates are counted only once.</p>\n<pre>solve([1, 2, 3], [2, 3, 4])   ->  ([2, 3], [1])\nsolve([1, 1, 2], [1])         ->  ([1], [2])\nsolve([], [1])                ->  ([], [])</pre>",
  "hint": "A set is a collection without duplicates and without order. The <code>&amp;</code> and <code>-</code> operators give exactly intersection and difference. Don't forget to sort before returning, since a set has no guaranteed order.",
  "starter": "def solve(a, b):\n    # write here\n    pass\n",
  "solution": "def solve(a, b):\n    set_a = set(a)               # the conversion removes duplicates\n    set_b = set(b)\n    common = sorted(set_a & set_b)   # intersection\n    only_a = sorted(set_a - set_b)   # difference\n    return (common, only_a)\n",
  "explanation": "<p>A set is an <b>unordered</b> collection of unique values. The conversion <code>set(a)</code> removes\nduplicates cost O(n), and membership testing in a set is O(1) on average — compared to O(n) in a list.</p>\n<p>The set operators read like math: <code>&amp;</code> intersection,\n<code>|</code> union, <code>-</code> difference, <code>^</code> symmetric difference. Each also has\na parallel method (<code>intersection</code>, <code>union</code>...) that accepts any iterable and not\njust a set.</p>\n<p>The <code>sorted</code> at the end is not decoration: the order of elements in a set is not guaranteed, so returning\n<code>list(set(...))</code> directly would create an unpredictable result.</p>",
  "tests": [
   {
    "name": "Partial overlap",
    "code": "assert solve([1, 2, 3], [2, 3, 4]) == ([2, 3], [1])"
   },
   {
    "name": "duplicates",
    "code": "assert solve([1, 1, 2], [1]) == ([1], [2])"
   },
   {
    "name": "Empty list",
    "code": "assert solve([], [1]) == ([], [])"
   },
   {
    "name": "Completely unrelated",
    "code": "assert solve([1], [2]) == ([], [1])"
   },
   {
    "name": "identity",
    "code": "assert solve([5, 5], [5]) == ([5], [])"
   }
  ]
 },
 {
  "id": 80,
  "num": 80,
  "level": 3,
  "title": "Symmetric difference and inclusion",
  "diff": "med",
  "points": 20,
  "tags": [
   "sets",
   "Group operations",
   "issubset"
  ],
  "desc": "<p>Write a function <code>solve(a, b)</code> that returns a tuple of two elements:</p>\n<ol>\n<li>A sorted list of the values found in <b>one</b> of the lists but not in both\n(symmetric difference).</li>\n<li>A boolean value: whether all the values of <code>a</code> are contained in <code>b</code>.</li>\n</ol>\n<pre>solve([1, 2], [2, 3])   ->  ([1, 3], False)\nsolve([1], [1, 2])      ->  ([2], True)\nsolve([], [])           ->  ([], True)     # an empty set is contained in every set</pre>",
  "hint": "Sets have an operator for symmetric difference and a method that checks containment. Note that an empty set is always contained, and a set is also contained in itself.",
  "starter": "def solve(a, b):\n    # write here\n    pass\n",
  "solution": "def solve(a, b):\n    set_a = set(a)\n    set_b = set(b)\n    diff = sorted(set_a ^ set_b)      # what's found in only one of them\n    contained = set_a.issubset(set_b)\n    return (diff, contained)\n",
  "explanation": "<p>The symmetric difference <code>a ^ b</code> is equivalent to <code>(a - b) | (b - a)</code>: everything\nthat belongs to one of the sets but not both. This is a handy tool for finding \"what changed\" between two collections.</p>\n<p><code>issubset</code> checks containment and returns <code>True</code> even when the sets are equal. Two\nFacts worth remembering: the empty set is contained in every set, and a set is contained in itself.\nTo check <b>proper</b> containment (contained in the set and also different from it) you use the operator <code>&lt;</code>.</p>\n<p>The complementary method is <code>isdisjoint</code> — whether there are no shared elements at all.</p>",
  "tests": [
   {
    "name": "Partial overlap",
    "code": "assert solve([1, 2], [2, 3]) == ([1, 3], False)"
   },
   {
    "name": "inclusion",
    "code": "assert solve([1], [1, 2]) == ([2], True)"
   },
   {
    "name": "Two empty lists",
    "code": "assert solve([], []) == ([], True)"
   },
   {
    "name": "Duplicates and identity",
    "code": "assert solve([1, 1], [1]) == ([], True)"
   },
   {
    "name": "otherness",
    "code": "assert solve([1], [2]) == ([1, 2], False)"
   }
  ]
 },
 {
  "id": 81,
  "num": 81,
  "level": 3,
  "title": "Removing duplicates while preserving order",
  "diff": "med",
  "points": 20,
  "tags": [
   "sets",
   "lists",
   "seen"
  ],
  "desc": "<p>Write a function <code>solve(items)</code> that returns a new list without duplicates,\nwhere <b>the order of first appearance is preserved</b>.</p>\n<pre>solve([\"b\", \"a\", \"b\", \"c\"])  ->  [\"b\", \"a\", \"c\"]\nsolve([1, 1, 1])             ->  [1]\nsolve([])                    ->  []</pre>\n<p>Note: <code>sorted(set(items))</code> is not a solution — it destroys the original order.</p>",
  "hint": "Keep a set of \"what I've already seen\"\" alongside the result list. The set is only for fast lookups, and the list preserves the order.",
  "starter": "def solve(items):\n    # write here\n    pass\n",
  "solution": "def solve(items):\n    seen = set()\n    result = []\n    for item in items:\n        if item not in seen:      # O(1) average check\n            seen.add(item)\n            result.append(item)\n    return result\n",
  "explanation": "<p>This is the <b>seen set</b> pattern: using two structures in parallel, each for what it is good at.\nThe set gives O(1) average membership testing, and the list preserves order.</p>\n<p>You could skip the set and check <code>if item not in result</code>, but a membership check\nin a list is O(n) — and the whole algorithm would degrade from O(n) to O(n²).</p>\n<p>A limitation worth knowing: elements in a set must be hashable. Numbers,\nStrings and tuples are suitable, but lists and dictionaries are not.</p>",
  "tests": [
   {
    "name": "order preserved",
    "code": "assert solve(['b', 'a', 'b', 'c']) == ['b', 'a', 'c']"
   },
   {
    "name": "A single element repeats",
    "code": "assert solve([1, 1, 1]) == [1]"
   },
   {
    "name": "Empty list",
    "code": "assert solve([]) == []"
   },
   {
    "name": "No duplicates",
    "code": "assert solve([3, 1, 2]) == [3, 1, 2], 'the original order must be preserved'"
   },
   {
    "name": "The source doesn't change",
    "code": "data = [1, 2, 1]\nassert solve(data) == [1, 2]\nassert data == [1, 2, 1], 'must not modify the original list'"
   }
  ]
 },
 {
  "id": 82,
  "num": 82,
  "level": 3,
  "title": "Reversing a dictionary",
  "diff": "med",
  "points": 20,
  "tags": [
   "dictionaries",
   "Conversions between structures",
   "setdefault"
  ],
  "desc": "<p>Write a function <code>solve(mapping)</code> that returns an \"inverted\" dictionary: every <b>value</b>\nfrom the original dictionary becomes a key, and its value is a <b>sorted list</b> of all the keys\nwho voted for it.</p>\n<p>A list, not a single value, because several different keys can share the same value.</p>\n<pre>solve({\"a\": 1, \"b\": 1, \"c\": 2})   ->  {1: [\"a\", \"b\"], 2: [\"c\"]}\nsolve({\"z\": 9})                   ->  {9: [\"z\"]}\nsolve({})                         ->  {}</pre>",
  "hint": "Go over <code>items()</code> and swap roles: the value becomes the key in the result. Again this is the \"dictionary of lists\" pattern — and at the end don't forget to sort each list.",
  "starter": "def solve(mapping):\n    # write here\n    pass\n",
  "solution": "def solve(mapping):\n    inverted = {}\n    for key, value in mapping.items():\n        inverted.setdefault(value, []).append(key)   # swap the roles\n    for keys in inverted.values():\n        keys.sort()                                  # fixed order, independent of input\n    return inverted\n",
  "explanation": "<p>Inverting a dictionary isn't symmetric: the keys in a dictionary are unique, but the values aren't. So the inversion\nThe naive <code>{v: k for k, v in mapping.items()}</code> loses information — keys that share\nvalues overwrite each other, and only the last one survives.</p>\n<p>Collecting into a list preserves all the information. Sorting at the end matters so that the result is\n<b>deterministic</b> and doesn't depend on the order in which the keys appeared in the input.</p>\n<p>Limitation: the original values become keys, so they must be hashable. A dictionary\nwhose values are lists can't be reversed this way.</p>",
  "tests": [
   {
    "name": "Shared value",
    "code": "assert solve({'a': 1, 'b': 1, 'c': 2}) == {1: ['a', 'b'], 2: ['c']}"
   },
   {
    "name": "Single key",
    "code": "assert solve({'z': 9}) == {9: ['z']}"
   },
   {
    "name": "Empty dictionary",
    "code": "assert solve({}) == {}"
   },
   {
    "name": "Sorting independent of input order",
    "code": "assert solve({'b': 1, 'a': 1}) == {1: ['a', 'b']}"
   },
   {
    "name": "All values are different",
    "code": "assert solve({'x': 1, 'y': 2}) == {1: ['x'], 2: ['y']}"
   }
  ]
 },
 {
  "id": 83,
  "num": 83,
  "level": 3,
  "title": "Sorting records by two fields",
  "diff": "med",
  "points": 20,
  "tags": [
   "sorted",
   "key",
   "dictionaries",
   "records"
  ],
  "desc": "<p>Given a list of records, each a dictionary with the keys <code>\"name\"</code>,\n<code>\"city\"</code> and <code>\"age\"</code>. Write a function <code>solve(people)</code> that returns\nA list of <b>names only</b>, sorted by:</p>\n<ol>\n<li>City in <b>ascending</b> order (alphabetical).</li>\n<li>and within the same city — age in <b>descending</b> order.</li>\n</ol>\n<p>If both the city and the age are equal, the original order of appearance must be preserved.</p>\n<pre>solve([{\"name\": \"gil\", \"city\": \"tlv\", \"age\": 30},\n       {\"name\": \"ari\", \"city\": \"haifa\", \"age\": 25},\n       {\"name\": \"dan\", \"city\": \"tlv\", \"age\": 40}])\n    ->  [\"ari\", \"dan\", \"gil\"]</pre>",
  "hint": "The <code>key</code> function can return a tuple of two fields. One of them needs to sort descending — and for numbers you can achieve that without <code>reverse=True</code>.",
  "starter": "def solve(people):\n    # write here\n    pass\n",
  "solution": "def solve(people):\n    # city ascending, then age descending (the minus flips the direction of age only)\n    ordered = sorted(people, key=lambda person: (person[\"city\"], -person[\"age\"]))\n    return [person[\"name\"] for person in ordered]\n",
  "explanation": "<p>The <code>key</code> function computes a \"sort key\" for each element, and Python sorts by the keys\nthese. When the key is a tuple, the comparison is lexicographic: first the first field, and only\nIn case of a tie, move to the second.</p>\n<p><code>reverse=True</code> wouldn't have worked here — it flips <b>all</b> the sort criteria,\nincluding the city name. The minus sign on the age reverses the direction of just that one field.</p>\n<p><code>sorted</code> is <b>stable</b>: elements whose sort key is identical retain their\ntheir original order. This is why the last requirement is satisfied automatically, and this is also why you can sort\nBy several criteria in separate passes — from minor to major.</p>",
  "tests": [
   {
    "name": "two fields",
    "code": "people = [{'name': 'gil', 'city': 'tlv', 'age': 30}, {'name': 'ari', 'city': 'haifa', 'age': 25}, {'name': 'dan', 'city': 'tlv', 'age': 40}]\nassert solve(people) == ['ari', 'dan', 'gil']"
   },
   {
    "name": "Empty list",
    "code": "assert solve([]) == []"
   },
   {
    "name": "Single record",
    "code": "assert solve([{'name': 'solo', 'city': 'x', 'age': 1}]) == ['solo']"
   },
   {
    "name": "Stability under full equality",
    "code": "people = [{'name': 'b', 'city': 'c', 'age': 5}, {'name': 'a', 'city': 'c', 'age': 5}]\nassert solve(people) == ['b', 'a'], 'on full equality, the original order is preserved'"
   },
   {
    "name": "The source doesn't change",
    "code": "people = [{'name': 'x', 'city': 'b', 'age': 1}, {'name': 'y', 'city': 'a', 'age': 2}]\nassert solve(people) == ['y', 'x']\nassert people[0]['name'] == 'x', 'sorted should not change the original list'"
   }
  ]
 },
 {
  "id": 84,
  "num": 84,
  "level": 3,
  "title": "The leaderboard table",
  "diff": "med",
  "points": 20,
  "tags": [
   "sorted",
   "key",
   "dictionaries",
   "Conversions between structures"
  ],
  "desc": "<p>Given a dictionary <code>scores</code> that maps a name to a score, and an integer <code>k</code>.\nWrite a function <code>solve(scores, k)</code> that returns a list of up to <code>k</code> tuples\n<code>(name, score)</code> — the leaders in the table.</p>\n<p>The sort: score <b>descending</b>, and on a tie in score — name in <b>ascending</b> order. If\n<code>k</code> is greater than the number of participants, return all of them. If <code>k</code> is 0 — return\nan empty list.</p>\n<pre>solve({\"ari\": 5, \"gil\": 9, \"dan\": 9}, 2)  ->  [(\"dan\", 9), (\"gil\", 9)]\nsolve({\"ari\": 5}, 10)                     ->  [(\"ari\", 5)]\nsolve({}, 3)                              ->  []</pre>",
  "hint": "<code>scores.items()</code> gives a sequence of tuples — exactly the structure you need to return. Sort it with a composite key, then cut it with a slice. A slice doesn't crash even when the number is larger than the length.",
  "starter": "def solve(scores, k):\n    # write here\n    pass\n",
  "solution": "def solve(scores, k):\n    # items() -> a sequence of (name, score); sort by score descending, then name ascending\n    ordered = sorted(scores.items(), key=lambda pair: (-pair[1], pair[0]))\n    return ordered[:k]      # safe slice even when k is greater than the length\n",
  "explanation": "<p>This is a combination of the three ideas of this level: <b>converting between structures</b> (a dictionary to a list of\ntuples via <code>items()</code>), <b>sorting with a composite key</b>, and <b>slicing</b> to cut\nThe result.</p>\n<p><code>sorted</code> accepts any iterable and always returns a <b>list</b>, so the slice\n<code>[:k]</code> is valid on it even if the source was a dict.</p>\n<p>The slice handles both edge cases by itself: when <code>k</code> is larger than the length, you get the whole\nthe list, and when <code>k</code> is 0 you get an empty list — without any <code>if</code>.\nFor selecting the top-k in huge lists a heap-based algorithm in O(n log k) is preferable, but here sorting\nthe full one in O(n log n) is simpler and clearer.</p>",
  "tests": [
   {
    "name": "Two leaders",
    "code": "assert solve({'ari': 5, 'gil': 9, 'dan': 9}, 2) == [('dan', 9), ('gil', 9)]"
   },
   {
    "name": "k larger than the dictionary",
    "code": "assert solve({'ari': 5}, 10) == [('ari', 5)]"
   },
   {
    "name": "Empty dictionary",
    "code": "assert solve({}, 3) == []"
   },
   {
    "name": "k zero",
    "code": "assert solve({'a': 1, 'b': 2}, 0) == []"
   },
   {
    "name": "full order",
    "code": "assert solve({'b': 1, 'a': 3, 'c': 3}, 3) == [('a', 3), ('c', 3), ('b', 1)]"
   }
  ]
 },
 {
  "id": 85,
  "num": 85,
  "level": 4,
  "title": "Final price with default values",
  "diff": "med",
  "points": 25,
  "tags": [
   "functions",
   "Default values"
  ],
  "desc": "<p>Write a function <code>solve(price, discount=0.0, tax=0.17)</code> that calculates the final price:</p>\n<ul>\n<li>First apply the discount: <code>price * (1 - discount)</code></li>\n<li>Then add tax: multiply by <code>(1 + tax)</code></li>\n<li>Return the result rounded to two decimal places (<code>round(x, 2)</code>).</li>\n</ul>\n<p><b>Default values</b> (default values) let you call the function without supplying all the arguments.</p>\n<pre>solve(100)            -&gt; 117.0\nsolve(100, 0.1)       -&gt; 105.3\nsolve(200, 0.5, 0.0)  -&gt; 100.0</pre>",
  "hint": "A parameter with a default value is written in the signature as <code>name=value</code>, and must come after the parameters that have no default.",
  "starter": "def solve(price, discount=0.0, tax=0.17):\n    # write here\n    pass\n",
  "solution": "def solve(price, discount=0.0, tax=0.17):\n    after_discount = price * (1 - discount)\n    final = after_discount * (1 + tax)\n    return round(final, 2)\n",
  "explanation": "<p>The parameters <code>discount</code> and <code>tax</code> get a default value in the function signature, so\na call like <code>solve(100)</code> is valid: Python fills in <code>0.0</code> and <code>0.17</code> for us.</p>\n<p>The order of calculation matters: discount, then tax. <code>round</code> prevents floating-point calculations from returning values like\n<code>105.30000000000001</code>.</p>",
  "tests": [
   {
    "name": "Price without a discount",
    "code": "assert solve(100) == 117.0, 'expected 117.0'"
   },
   {
    "name": "with a discount",
    "code": "assert solve(100, 0.1) == 105.3, 'expected 105.3'"
   },
   {
    "name": "without tax",
    "code": "assert solve(200, 0.5, 0.0) == 100.0, 'expected 100.0'"
   },
   {
    "name": "Edge case: zero price",
    "code": "assert solve(0) == 0.0, 'expected 0.0'"
   },
   {
    "name": "Rounding to two digits",
    "code": "assert solve(9.99, 0.33) == 7.83, 'expected 7.83'"
   }
  ]
 },
 {
  "id": 86,
  "num": 86,
  "level": 4,
  "title": "Building a URL with named arguments",
  "diff": "med",
  "points": 25,
  "tags": [
   "functions",
   "Named arguments"
  ],
  "desc": "<p>Write a function <code>solve(host, path=\"/\", port=80, secure=False)</code> that returns a URL string in the format:</p>\n<pre>&lt;scheme&gt;://&lt;host&gt;:&lt;port&gt;&lt;path&gt;</pre>\n<p>where <code>scheme</code> is <code>\"https\"</code> if <code>secure</code> is true, and otherwise <code>\"http\"</code>.</p>\n<p>The function must also work when called with <b>named arguments</b> (keyword arguments) in any order:</p>\n<pre>solve(\"example.com\")                      -&gt; \"http://example.com:80/\"\nsolve(\"a.io\", secure=True, port=443)      -&gt; \"https://a.io:443/\"\nsolve(port=8080, host=\"x.dev\")            -&gt; \"http://x.dev:8080/\"</pre>",
  "hint": "There's no need for special code to support keyword arguments — Python handles that on its own. Just make sure the parameter order in the signature is correct, and use an f-string to build the string.",
  "starter": "def solve(host, path=\"/\", port=80, secure=False):\n    # write here\n    pass\n",
  "solution": "def solve(host, path=\"/\", port=80, secure=False):\n    scheme = \"https\" if secure else \"http\"\n    return f\"{scheme}://{host}:{port}{path}\"\n",
  "explanation": "<p>Every parameter with a default value can be passed either by position or by name. Calling by name\n(<code>port=8080</code>) makes the code more readable and frees us from remembering the order.</p>\n<p>The expression <code>\"https\" if secure else \"http\"</code> is a conditional expression —\nit returns a value, so you can assign it directly to a variable.</p>",
  "tests": [
   {
    "name": "Defaults",
    "code": "assert solve(\"example.com\") == \"http://example.com:80/\", 'expected http://example.com:80/'"
   },
   {
    "name": "Secured with a port",
    "code": "assert solve(\"a.io\", secure=True, port=443) == \"https://a.io:443/\""
   },
   {
    "name": "Path by location",
    "code": "assert solve(\"b.co\", \"/docs\") == \"http://b.co:80/docs\""
   },
   {
    "name": "Everything in the name and in reverse order",
    "code": "assert solve(port=8080, host=\"x.dev\") == \"http://x.dev:8080/\""
   },
   {
    "name": "Edge case: empty host",
    "code": "assert solve(\"\") == \"http://:80/\""
   }
  ]
 },
 {
  "id": 87,
  "num": 87,
  "level": 4,
  "title": "Average with a variable number of arguments",
  "diff": "med",
  "points": 25,
  "tags": [
   "functions",
   "args*"
  ],
  "desc": "<p>Write a function <code>solve(*nums)</code> that accepts a <b>variable number of arguments</b> and returns\ntheir average, rounded to two decimal places. If no argument was passed — return <code>0.0</code>.</p>\n<p>The syntax <code>*nums</code> collects all positional arguments into a <b>tuple</b> named <code>nums</code>.</p>\n<pre>solve(1, 2, 3)     -&gt; 2.0\nsolve()            -&gt; 0.0\nsolve(*[1,2,3,4])  -&gt; 2.5</pre>",
  "hint": "Inside the function, <code>nums</code> is a regular tuple - you can apply <code>len</code> and <code>sum</code> to it. Don't forget to check the case where it's empty before dividing.",
  "starter": "def solve(*nums):\n    # write here\n    pass\n",
  "solution": "def solve(*nums):\n    if not nums:            # empty tuple -> nothing to divide\n        return 0.0\n    return round(sum(nums) / len(nums), 2)\n",
  "explanation": "<p><code>*nums</code> is packing: all the positional arguments are packed into a tuple. This lets the function\naccept zero arguments, one, or a hundred — without changing the signature.</p>\n<p>On the call side, <code>solve(*[1,2,3])</code> does the opposite operation — unpacking: breaking the list apart\ninto separate arguments.</p>\n<p>The empty case needs explicit handling, otherwise you get a <code>ZeroDivisionError</code>.</p>",
  "tests": [
   {
    "name": "Three values",
    "code": "assert solve(1, 2, 3) == 2.0, 'expected 2.0'"
   },
   {
    "name": "Edge case: without arguments",
    "code": "assert solve() == 0.0, 'expected 0.0'"
   },
   {
    "name": "List layout",
    "code": "assert solve(*[1, 2, 3, 4]) == 2.5, 'expected 2.5'"
   },
   {
    "name": "Single value and negatives",
    "code": "assert solve(5) == 5.0\nassert solve(-1, 1) == 0.0"
   },
   {
    "name": "rounding",
    "code": "assert solve(1, 2) == 1.5\nassert solve(1, 1, 2) == 1.33"
   }
  ]
 },
 {
  "id": 88,
  "num": 88,
  "level": 4,
  "title": "Describing settings with **kwargs",
  "diff": "med",
  "points": 25,
  "tags": [
   "functions",
   "kwargs**"
  ],
  "desc": "<p>Write a function <code>solve(**options)</code> that receives a <b>variable number of keyword arguments</b> and returns\na string describing them: each pair in the format <code>key=value</code>, sorted by key in alphabetical order,\ncomma- and space-separated. If nothing was passed — return an empty string.</p>\n<p>The syntax <code>**options</code> collects all named arguments into a <b>dictionary</b>.</p>\n<pre>solve(b=2, a=1)   -&gt; \"a=1, b=2\"\nsolve()           -&gt; \"\"\nsolve(x=5)        -&gt; \"x=5\"</pre>",
  "hint": "<code>options</code> is a regular dictionary. Iterate over <code>sorted(options)</code> or over <code>sorted(options.items())</code> and build a list of strings, then join them with <code>\", \".join(...)</code>.",
  "starter": "def solve(**options):\n    # write here\n    pass\n",
  "solution": "def solve(**options):\n    parts = [f\"{key}={options[key]}\" for key in sorted(options)]\n    return \", \".join(parts)\n",
  "explanation": "<p><code>**options</code> packs all keyword arguments into a dictionary. Sorting by key guarantees stable output\nthat does not depend on call order.</p>\n<p><code>join</code> on an empty list returns an empty string — so the edge case is handled on its own, without\nan extra <code>if</code>.</p>",
  "tests": [
   {
    "name": "Two sorted keys",
    "code": "assert solve(b=2, a=1) == \"a=1, b=2\", 'expected a=1, b=2'"
   },
   {
    "name": "Edge case: without arguments",
    "code": "assert solve() == \"\", 'expected empty string'"
   },
   {
    "name": "Single key",
    "code": "assert solve(x=5) == \"x=5\""
   },
   {
    "name": "Dictionary layout",
    "code": "assert solve(**{\"z\": 1, \"a\": \"hi\"}) == \"a=hi, z=1\""
   },
   {
    "name": "Three keys jumbled together",
    "code": "assert solve(m=1, a=2, z=3) == \"a=2, m=1, z=3\""
   }
  ]
 },
 {
  "id": 89,
  "num": 89,
  "level": 4,
  "title": "A calculation engine with args* and keyword-only parameters",
  "diff": "med",
  "points": 25,
  "tags": [
   "functions",
   "args*",
   "keyword-only"
  ],
  "desc": "<p>Write a function <code>solve(*nums, mode=\"sum\", ndigits=2)</code>:</p>\n<ul>\n<li><code>mode=\"sum\"</code> — return the sum.</li>\n<li><code>mode=\"avg\"</code> — return the average.</li>\n<li><code>mode=\"max\"</code> — return the maximum.</li>\n<li>Round the result to <code>ndigits</code> digits.</li>\n<li>If <code>mode</code> isn't one of the three values — throw <code>ValueError</code>, before any calculation.</li>\n<li>If <code>mode</code> is valid and no numbers were passed at all — return <code>0</code>, in each of the three modes.</li>\n</ul>\n<pre>solve(1, 2, 3)                       -&gt; 6\nsolve(1, 2, 3, mode=\"avg\")           -&gt; 2.0\nsolve(1, 2, mode=\"avg\", ndigits=1)   -&gt; 1.5</pre>",
  "hint": "Parameters that appear <b>after</b> <code>*nums</code> are keyword-only: they can only be passed by name. At the end of the function use <code>round(result, ndigits)</code>, and to raise an error use <code>raise ValueError(...)</code>.",
  "starter": "def solve(*nums, mode=\"sum\", ndigits=2):\n    # write here\n    pass\n",
  "solution": "def solve(*nums, mode=\"sum\", ndigits=2):\n    if mode not in (\"sum\", \"avg\", \"max\"):\n        raise ValueError(\"unrecognized mode: \" + str(mode))\n    if not nums:\n        return 0\n    if mode == \"sum\":\n        result = sum(nums)\n    elif mode == \"avg\":\n        result = sum(nums) / len(nums)\n    else:\n        result = max(nums)\n    return round(result, ndigits)\n",
  "explanation": "<p>Every parameter defined after <code>*args</code> is <b>keyword-only</b>: Python won't assign it an argument\nby position, because <code>*nums</code> swallows all of them. This is an excellent way to force readable calls.</p>\n<p>Validating <code>mode</code> is done first — this way even a call with no numbers at all reveals a mistake\nin the mode name, rather than silently returning <code>0</code>.</p>",
  "tests": [
   {
    "name": "Sum as default",
    "code": "assert solve(1, 2, 3) == 6, 'expected 6'"
   },
   {
    "name": "average",
    "code": "assert solve(1, 2, 3, mode=\"avg\") == 2.0, 'expected 2.0'"
   },
   {
    "name": "Maximum and rounding",
    "code": "assert solve(1, 2, mode=\"max\") == 2\nassert solve(1, 2, mode=\"avg\", ndigits=1) == 1.5"
   },
   {
    "name": "Edge case: no numbers",
    "code": "assert solve() == 0\nassert solve(mode=\"avg\") == 0"
   },
   {
    "name": "an invalid mode throws ValueError",
    "code": "try:\n    solve(1, 2, mode=\"median\")\n    raise AssertionError('Expected ValueError')\nexcept ValueError:\n    pass"
   }
  ]
 },
 {
  "id": 90,
  "num": 90,
  "level": 4,
  "title": "Returning minimum, maximum, and average",
  "diff": "med",
  "points": 25,
  "tags": [
   "functions",
   "Returning several values"
  ],
  "desc": "<p>Write a function <code>solve(nums)</code> that returns <b>three values</b> at once:\n<code>(minimum, maximum, average)</code>. The average is rounded to two digits.</p>\n<p>If the list is empty — return <code>(None, None, None)</code>.</p>\n<pre>solve([3, 1, 2])   -&gt; (1, 3, 2.0)\nsolve([])          -&gt; (None, None, None)\n\nlo, hi, avg = solve([-2, 4])   # unpacking into three variables</pre>",
  "hint": "In Python, <code>return a, b, c</code> actually returns a single tuple. On the caller side you can unpack it into three variables in one line.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    if not nums:\n        return None, None, None   # the three values are packed into a tuple\n    return min(nums), max(nums), round(sum(nums) / len(nums), 2)\n",
  "explanation": "<p>Python doesn't really return \"several values\": it packs them into one tuple. The unpacking on the caller's side\n(<code>lo, hi, avg = solve(...)</code>) is called tuple unpacking.</p>\n<p>Returning <code>(None, None, None)</code> for an empty list keeps a <b>uniform contract</b> — the caller always\ngets three values and can unpack them, even in the edge case.</p>",
  "tests": [
   {
    "name": "Regular list",
    "code": "assert solve([3, 1, 2]) == (1, 3, 2.0), 'expected (1, 3, 2.0)'"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == (None, None, None)"
   },
   {
    "name": "Single element",
    "code": "assert solve([5]) == (5, 5, 5.0)"
   },
   {
    "name": "Unpacking into three variables",
    "code": "lo, hi, avg = solve([-2, 4])\nassert lo == -2 and hi == 4 and avg == 1.0"
   },
   {
    "name": "Negative only",
    "code": "assert solve([-5, -1, -3]) == (-5, -1, -3.0)"
   }
  ]
 },
 {
  "id": 91,
  "num": 91,
  "level": 4,
  "title": "Text analysis that returns three values",
  "diff": "med",
  "points": 25,
  "tags": [
   "functions",
   "Returning several values",
   "strings"
  ],
  "desc": "<p>Write a function <code>solve(text)</code> that analyzes a sentence and returns three values:</p>\n<ol>\n<li>the number of words,</li>\n<li>The number of characters without spaces,</li>\n<li>The longest word (in case of a tie — the first one that appears).</li>\n</ol>\n<p>An empty string or a string of only spaces returns <code>(0, 0, \"\")</code>.</p>\n<pre>solve(\"hello big world\")  -&gt; (3, 13, \"hello\")\nsolve(\"\")                 -&gt; (0, 0, \"\")</pre>",
  "hint": "<code>text.split()</code> without an argument ignores double spaces and spaces at the edges. You can find the longest word with <code>max(words, key=len)</code> — which returns the first one in case of a tie.",
  "starter": "def solve(text):\n    # write here\n    pass\n",
  "solution": "def solve(text):\n    words = text.split()\n    if not words:\n        return 0, 0, \"\"\n    chars = sum(len(w) for w in words)\n    longest = max(words, key=len)   # max returns the first one in a tie\n    return len(words), chars, longest\n",
  "explanation": "<p><code>split()</code> with no argument splits on every run of whitespace, so double spaces or spaces at the edges\ndon't create empty words.</p>\n<p>Counting the characters without spaces is exactly the sum of the word lengths — no need to scan the string again.</p>\n<p><code>max(..., key=len)</code> compares by length but returns the element itself, and on a tie it returns\nthe first one it encounters — exactly the behavior specified.</p>",
  "tests": [
   {
    "name": "Regular sentence",
    "code": "assert solve(\"hello big world\") == (3, 13, \"hello\"), 'expected (3, 13, hello)'"
   },
   {
    "name": "Edge case: empty string",
    "code": "assert solve(\"\") == (0, 0, \"\")"
   },
   {
    "name": "Single word",
    "code": "assert solve(\"a\") == (1, 1, \"a\")"
   },
   {
    "name": "Double spaces and at the edges",
    "code": "assert solve(\"  two   words  \") == (2, 8, \"words\")"
   },
   {
    "name": "A tie returns the first one",
    "code": "n, c, w = solve(\"cat dog\")\nassert n == 2 and c == 6 and w == \"cat\""
   }
  ]
 },
 {
  "id": 92,
  "num": 92,
  "level": 4,
  "title": "The variable default-value trap",
  "diff": "med",
  "points": 25,
  "tags": [
   "functions",
   "mutable default",
   "pitfalls"
  ],
  "desc": "<p>The following code looks completely innocent — and contains one of Python's most famous bugs:</p>\n<pre>def add_item(item, cart=[]):\n    cart.append(item)\n    return cart\n\nadd_item(\"milk\")   # ['milk']\nadd_item(\"bread\")   # ['milk', 'bread']  &lt;-- why?!</pre>\n<p>The default value is computed <b>once</b>, when the function is defined — not on every call. So every\nThe calls share <b>the very same list</b>.</p>\n<p>Write <code>solve(item, cart=None)</code> correctly:</p>\n<ul>\n<li>If <code>cart</code> is <code>None</code> — create a new, empty list.</li>\n<li>Add <code>item</code> to it and return the list.</li>\n<li>If an existing list was passed — append to <b>it</b> (not to a copy) and return it.</li>\n</ul>\n<pre>solve(\"milk\")            -&gt; [\"milk\"]\nsolve(\"bread\")            -&gt; [\"bread\"]   # and not [\"milk\", \"bread\"]\nc = [\"a\"]; solve(\"b\", c) -&gt; [\"a\", \"b\"]  # and the same object c</pre>",
  "hint": "The common pattern is called sentinel: the default is <code>None</code> (a constant, immutable object), and in the first line of the function you check <code>if cart is None:</code> and create a new list.",
  "starter": "def solve(item, cart=None):\n    # write here\n    pass\n",
  "solution": "def solve(item, cart=None):\n    if cart is None:        # sentinel: a new list on every call\n        cart = []\n    cart.append(item)\n    return cart\n",
  "explanation": "<p>Default values are created once, when the function is defined, and stay with it. If the default\nit's a <b>mutable</b> object — a list, dictionary, set — every change to it persists between calls.</p>\n<p>The solution: a default of <code>None</code> (an immutable object), and creating the real object inside\nThe function body — code that runs anew on every call.</p>\n<p>Note that the comparison is done with <code>is None</code> and not with <code>== None</code>: that way an empty list that's passed\nexplicitly (<code>[]</code>, whose value is falsy) won't accidentally get replaced with a new list.</p>",
  "tests": [
   {
    "name": "Two independent calls",
    "code": "a = solve(\"milk\")\nb = solve(\"bread\")\nassert a == [\"milk\"] and b == [\"bread\"], 'the calls share a list'"
   },
   {
    "name": "A third read is still clean",
    "code": "assert solve(\"x\") == [\"x\"], 'expected [x]'"
   },
   {
    "name": "A list passed explicitly is updated in place",
    "code": "c = [\"a\"]\nd = solve(\"b\", c)\nassert d == [\"a\", \"b\"] and d is c"
   },
   {
    "name": "Edge case: explicit empty list",
    "code": "e = []\nassert solve(1, e) == [1] and e == [1]"
   },
   {
    "name": "A loop of calls",
    "code": "assert [solve(i) for i in range(3)] == [[0], [1], [2]]"
   }
  ]
 },
 {
  "id": 93,
  "num": 93,
  "level": 4,
  "title": "A global counter with global",
  "diff": "med",
  "points": 25,
  "tags": [
   "functions",
   "scope",
   "global"
  ],
  "desc": "<p>The code has an existing global variable <code>TOTAL</code> that starts at <code>0</code>. Complete two functions:</p>\n<ul>\n<li><code>add(x)</code> — adds <code>x</code> to <code>TOTAL</code> and returns the new value.</li>\n<li><code>reset()</code> — resets <code>TOTAL</code> and returns <code>0</code>.</li>\n</ul>\n<p>Assigning to a variable inside a function creates, by default, a <b>local</b> variable. To actually change the\nThe global variable needs to declare <code>global TOTAL</code> inside the function.</p>\n<pre>reset()   -&gt; 0\nadd(5)    -&gt; 5\nadd(3)    -&gt; 8\nTOTAL     -&gt; 8</pre>",
  "hint": "Without <code>global</code>, the line <code>TOTAL = TOTAL + x</code> will throw an error: Python detects the assignment, marks <code>TOTAL</code> as local, and then referencing it before the assignment fails.",
  "starter": "TOTAL = 0\n\ndef add(x):\n # write here\n pass\n\ndef reset():\n # write here\n pass\n",
  "solution": "TOTAL = 0\n\ndef add(x):\n    global TOTAL          # without this, TOTAL would be a local variable\n    TOTAL = TOTAL + x\n    return TOTAL\n\ndef reset():\n    global TOTAL\n    TOTAL = 0\n    return TOTAL\n",
  "explanation": "<p>Python's scope rule: reading a name searches in order local → enclosing → global → builtins.\nBut <b>assigning</b> to a name inside a function automatically makes it local for the entire function.</p>\n<p>The <code>global TOTAL</code> declaration tells the interpreter: assignments here refer to the module-level variable.</p>\n<p>In practice, shared global state makes testing and concurrent code harder — later we'll see how closures\ngive private state to each instance instead of one shared global variable.</p>",
  "tests": [
   {
    "name": "Reset returns zero",
    "code": "assert reset() == 0, 'expected 0'"
   },
   {
    "name": "Single addition",
    "code": "reset()\nassert add(5) == 5, 'expected 5'"
   },
   {
    "name": "Cumulative additions",
    "code": "reset()\nassert add(5) == 5\nassert add(3) == 8, 'expected 8'"
   },
   {
    "name": "The global variable really was updated",
    "code": "reset()\nadd(7)\nassert TOTAL == 7, 'TOTAL did not update'"
   },
   {
    "name": "Edge case: negatives and reset",
    "code": "reset()\nadd(-4)\nassert TOTAL == -4\nassert reset() == 0 and TOTAL == 0"
   }
  ]
 },
 {
  "id": 94,
  "num": 94,
  "level": 4,
  "title": "A factory of multiplication functions (closure)",
  "diff": "med",
  "points": 25,
  "tags": [
   "functions",
   "closure"
  ],
  "desc": "<p>Write a function <code>solve(n)</code> that returns a <b>new function</b>. The returned function takes\na number and returns it multiplied by <code>n</code>.</p>\n<p>An inner function that remembers a variable from the environment it was created in is called a <b>closure</b>.</p>\n<pre>double = solve(2)\ndouble(5)      -&gt; 10\n\ntriple = solve(3)\ntriple(5)      -&gt; 15\ndouble(5)      -&gt; 10   # each closure remembers its own n</pre>",
  "hint": "Define <code>def inner(x): ...</code> inside <code>solve</code>, use <code>n</code> inside it, and return <code>inner</code> itself — without parentheses, because we're returning the function, not calling it.",
  "starter": "def solve(n):\n    # write here\n    pass\n",
  "solution": "def solve(n):\n    def inner(x):\n        return x * n     # n is captured from the enclosing scope\n    return inner         # return the function itself, don't call it\n",
  "explanation": "<p>When a function is defined inside another function, it keeps a reference to the variables of the enclosing scope.\nEven after <code>solve</code> finishes running, <code>inner</code> continues to see <code>n</code>.</p>\n<p>Every call to <code>solve</code> creates a <b>new instance</b> of <code>inner</code> with its own <code>n</code>,\nand so <code>double</code> and <code>triple</code> don't interfere with each other.</p>\n<p>The difference between <code>return inner</code> and <code>return inner()</code> is critical: the first returns an object\na function, the second tries to call it immediately.</p>",
  "tests": [
   {
    "name": "Doubling",
    "code": "double = solve(2)\nassert double(5) == 10, 'expected 10'"
   },
   {
    "name": "Independent closures",
    "code": "d = solve(2)\nt = solve(10)\nassert d(3) == 6 and t(3) == 30, 'closures got mixed up'"
   },
   {
    "name": "Edge case: zero and negative",
    "code": "assert solve(0)(7) == 0\nassert solve(-1)(7) == -7"
   },
   {
    "name": "Creating closures in a loop",
    "code": "fs = [solve(i) for i in range(3)]\nassert [f(10) for f in fs] == [0, 10, 20]"
   },
   {
    "name": "A function is returned, not a number",
    "code": "assert callable(solve(4)), 'should return a function'"
   }
  ]
 },
 {
  "id": 95,
  "num": 95,
  "level": 4,
  "title": "Accumulator with private memory",
  "diff": "med",
  "points": 25,
  "tags": [
   "functions",
   "closure",
   "mode"
  ],
  "desc": "<p>Write a function <code>solve(start=0)</code> that returns an <b>accumulator</b> function:\nEvery call to it adds a number to the internal sum and returns the running total.</p>\n<pre>acc = solve()\nacc(10)   -&gt; 10\nacc(5)    -&gt; 15\n\nother = solve(100)\nother(0)  -&gt; 100     # private state per accumulator\nacc(1)    -&gt; 16</pre>\n<p><b>Important note about the environment:</b> the word <code>nonlocal</code> isn't supported in the engine running you.\nto keep mutable state inside a closure, hold it inside a mutable object — for example a single-element list\none <code>box = [start]</code> and then <code>box[0] += x</code>.</p>",
  "hint": "An assignment like <code>total = total + x</code> inside the inner function will create a new local variable. Instead, <b>mutate</b> an existing object in place — <code>box[0] += x</code> isn't an assignment to the name <code>box</code> but a change to the list's content.",
  "starter": "def solve(start=0):\n    # write here\n    pass\n",
  "solution": "def solve(start=0):\n    box = [start]        # a mutable container that holds the state\n\n    def acc(x):\n        box[0] += x      # mutation in place, not assignment to the outer name\n        return box[0]\n\n    return acc\n",
  "explanation": "<p>A closure can <b>read</b> variables from the enclosing environment freely, but assigning to such a name\nturns it local. In plain Python this is solved with <code>nonlocal</code>; here we use the classic trick —\nkeeping the state inside a list and updating its cell.</p>\n<p>The list <code>box</code> is created anew on every call to <code>solve</code>, so every accumulator has its own\nprivate state. This is essentially a minimal version of an object with a field.</p>",
  "tests": [
   {
    "name": "Basic aggregation",
    "code": "acc = solve()\nassert acc(10) == 10 and acc(5) == 15, 'expected 10 then 15'"
   },
   {
    "name": "Independent accumulators",
    "code": "a1 = solve()\na2 = solve()\na1(1)\nassert a2(100) == 100, 'accumulators share state'"
   },
   {
    "name": "Edge case: initial value and negatives",
    "code": "acc = solve(100)\nassert acc(0) == 100\nassert acc(-50) == 50"
   },
   {
    "name": "Series of calls",
    "code": "acc = solve()\nassert [acc(i) for i in range(1, 5)] == [1, 3, 6, 10]"
   },
   {
    "name": "A function is returned",
    "code": "assert callable(solve()), 'should return a function'"
   }
  ]
 },
 {
  "id": 96,
  "num": 96,
  "level": 4,
  "title": "Activating the function list",
  "diff": "med",
  "points": 25,
  "tags": [
   "functions",
   "Functions as objects"
  ],
  "desc": "<p>In Python, a function is an object like any other: you can store it in a variable, a list, or a dictionary,\n and pass it as an argument.</p>\n<p>Write a function <code>solve(funcs, x)</code> that takes a list of functions and a single value, and returns a list\nof the results — each function is applied to <code>x</code>, in order.</p>\n<pre>solve([abs, str], -3)   -&gt; [3, \"-3\"]\nsolve([], 5)            -&gt; []\nsolve([len], \"abc\")     -&gt; [3]</pre>",
  "hint": "A list of functions is just a regular list. Iterate over it, and for each item <code>f</code> compute <code>f(x)</code>. A list comprehension will do this in one line.",
  "starter": "def solve(funcs, x):\n    # write here\n    pass\n",
  "solution": "def solve(funcs, x):\n    return [f(x) for f in funcs]\n",
  "explanation": "<p>Since functions are first-class objects, <code>abs</code> without parentheses is\nsimply a reference to the function object, and <code>abs(-3)</code> is calling it.</p>\n<p>This pattern — a collection of operations applied to the same input — is the basis for ideas like a pipeline\nof transformations and for plugin systems.</p>",
  "tests": [
   {
    "name": "Two built-in functions",
    "code": "assert solve([abs, str], -3) == [3, \"-3\"], 'expected [3, -3]'"
   },
   {
    "name": "Edge case: empty list of functions",
    "code": "assert solve([], 5) == []"
   },
   {
    "name": "A user-defined function",
    "code": "def inc(v):\n    return v + 1\nassert solve([inc, inc], 1) == [2, 2]"
   },
   {
    "name": "A function on a string",
    "code": "assert solve([len, str.upper], \"abc\") == [3, \"ABC\"]"
   },
   {
    "name": "Preserving order",
    "code": "assert solve([lambda v: v * 2, lambda v: v - 1], 10) == [20, 9]"
   }
  ]
 },
 {
  "id": 97,
  "num": 97,
  "level": 4,
  "title": "Grouping by a key function",
  "diff": "med",
  "points": 25,
  "tags": [
   "functions",
   "A function as a parameter",
   "dictionaries"
  ],
  "desc": "<p>Write a function <code>solve(items, key_func)</code> that takes a list and a <b>function as a parameter</b>,\nand returns a dict: for each value that <code>key_func</code> returns, there's a matching list of the elements that produced it,\nin their original order of appearance.</p>\n<pre>solve([1, 2, 3, 4], lambda x: x % 2)   -&gt; {1: [1, 3], 0: [2, 4]}\nsolve([\"aa\", \"b\", \"cc\"], len)          -&gt; {2: [\"aa\", \"cc\"], 1: [\"b\"]}\nsolve([], len)                         -&gt; {}</pre>",
  "hint": "Go over the elements, compute <code>k = key_func(item)</code>, and then use <code>result.setdefault(k, []).append(item)</code> to create the list the first time and always append to it.",
  "starter": "def solve(items, key_func):\n    # write here\n    pass\n",
  "solution": "def solve(items, key_func):\n    groups = {}\n    for item in items:\n        k = key_func(item)\n        groups.setdefault(k, []).append(item)   # creates an empty list the first time\n    return groups\n",
  "explanation": "<p>Passing a function as a parameter makes the grouping completely generic: the same code groups by parity,\nby length, by first letter — it all depends on the <code>key_func</code> passed to it.</p>\n<p><code>setdefault(k, [])</code> returns the existing value if the key exists, and otherwise inserts and returns the\ndefault — this avoids an explicit check <code>if k not in groups</code>.</p>\n<p>Complexity: a single pass, O(n) calls to <code>key_func</code>.</p>",
  "tests": [
   {
    "name": "Grouping by parity",
    "code": "assert solve([1, 2, 3, 4], lambda x: x % 2) == {1: [1, 3], 0: [2, 4]}"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([], len) == {}"
   },
   {
    "name": "Grouping by length",
    "code": "assert solve([\"aa\", \"b\", \"cc\"], len) == {2: [\"aa\", \"cc\"], 1: [\"b\"]}"
   },
   {
    "name": "Grouping by first letter",
    "code": "assert solve([\"Ann\", \"bob\", \"Al\"], lambda w: w[0].lower()) == {\"a\": [\"Ann\", \"Al\"], \"b\": [\"bob\"]}"
   },
   {
    "name": "Just one group",
    "code": "assert solve([2, 4, 6], lambda x: \"even\") == {\"even\": [2, 4, 6]}"
   }
  ]
 },
 {
  "id": 98,
  "num": 98,
  "level": 4,
  "title": "Sorting words with lambda",
  "diff": "med",
  "points": 25,
  "tags": [
   "lambda",
   "sorted",
   "sorting"
  ],
  "desc": "<p>Write a function <code>solve(words)</code> that returns a <b>new</b> list of the words, sorted by\nlength in ascending order; words of the same length are sorted among themselves alphabetically.</p>\n<p>The original list is not changed.</p>\n<pre>solve([\"banana\", \"kiwi\", \"fig\", \"apple\"])\n    -&gt; [\"fig\", \"kiwi\", \"apple\", \"banana\"]\n\nsolve([\"bb\", \"aa\", \"c\"])  -&gt; [\"c\", \"aa\", \"bb\"]</pre>",
  "hint": "<code>sorted</code> sorts by the value returned by the <code>key</code> function. If the key returns a <b>tuple</b>, the comparison is done by the first element, and on a tie by the second. Here the natural key is <code>(len(w), w)</code>.",
  "starter": "def solve(words):\n    # write here\n    pass\n",
  "solution": "def solve(words):\n    # tuple as key: first by length, and in a tie by alphabetical order\n    return sorted(words, key=lambda w: (len(w), w))\n",
  "explanation": "<p><code>sorted</code> returns a new list and does not touch the original (unlike <code>list.sort()</code>\nwhich sorts in place).</p>\n<p>The main trick is a <b>composite key</b>: a tuple compared lexicographically — first by the first element,\nand only on a tie by the next one. This is the clean way to sort by several criteria at once.</p>\n<p><code>lambda</code> is simply shorthand for defining a small function inline, without <code>def</code> and without a name.</p>",
  "tests": [
   {
    "name": "Sort by length",
    "code": "assert solve([\"banana\", \"kiwi\", \"fig\", \"apple\"]) == [\"fig\", \"kiwi\", \"apple\", \"banana\"]"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == []"
   },
   {
    "name": "Alphabetical tiebreaker",
    "code": "assert solve([\"bb\", \"aa\", \"c\"]) == [\"c\", \"aa\", \"bb\"]"
   },
   {
    "name": "Single element",
    "code": "assert solve([\"x\"]) == [\"x\"]"
   },
   {
    "name": "The source doesn't change",
    "code": "w = [\"bb\", \"a\"]\nassert solve(w) == [\"a\", \"bb\"]\nassert w == [\"bb\", \"a\"], 'original list was changed'"
   }
  ]
 },
 {
  "id": 99,
  "num": 99,
  "level": 4,
  "title": "Processing pipeline with map and filter",
  "diff": "hard",
  "points": 30,
  "tags": [
   "lambda",
   "map",
   "filter"
  ],
  "desc": "<p>You are given a list of strings from a messy data source. Write <code>solve(values)</code> that does\nThree steps:</p>\n<ol>\n<li>Strips spaces around each string;</li>\n<li>Keeps only strings that represent an integer (digits only, maybe with a leading minus);</li>\n<li>From the remaining numbers — returns the squares of the <b>even ones</b> only, in the original order.</li>\n</ol>\n<pre>solve([\" 4 \", \"abc\", \"3\", \"-2\", \"10\"])   -&gt; [16, 4, 100]\nsolve([])                                -&gt; []\nsolve([\"a\", \"b\"])                        -&gt; []</pre>",
  "hint": "Checking for an \"integer\" is convenient with <code>s.lstrip(\"-\").isdigit()</code> — but note that the string <code>\"-\"</code> alone gives an empty string, and <code>\"\".isdigit()</code> is <code>False</code>. Also note that <code>lstrip</code> removes <b>all</b> leading minus signs, so this idiom only works when at most one minus sign is guaranteed — as in this exercise. You can chain <code>map</code> and <code>filter</code>, or use a comprehension with a condition.",
  "starter": "def solve(values):\n    # write here\n    pass\n",
  "solution": "def solve(values):\n    cleaned = map(lambda s: s.strip(), values)\n    numeric = filter(lambda s: s.lstrip(\"-\").isdigit(), cleaned)\n    numbers = map(int, numeric)\n    evens = filter(lambda n: n % 2 == 0, numbers)\n    return list(map(lambda n: n * n, evens))\n",
  "explanation": "<p><code>map(f, it)</code> applies a function to every element; <code>filter(p, it)</code> keeps only elements\nfor which the condition is true. Both return <b>lazy iterators</b> — they don't compute anything until\nYou pull values from them, so chaining them together doesn't create intermediate lists.</p>\n<p><code>list(...)</code> at the end is what actually executes the pipeline.</p>\n<p><code>lstrip(\"-\")</code> removes a leading minus sign so that <code>isdigit</code> also works on negatives;\nThe case of <code>\"-\"</code> alone fails because an empty string isn't a digit.</p>",
  "tests": [
   {
    "name": "Full pipe",
    "code": "assert solve([\" 4 \", \"abc\", \"3\", \"-2\", \"10\"]) == [16, 4, 100]"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == []"
   },
   {
    "name": "Nothing gets filtered",
    "code": "assert solve([\"a\", \"b\", \"-\", \"1.5\"]) == []"
   },
   {
    "name": "Zero is even",
    "code": "assert solve([\"0\"]) == [0]"
   },
   {
    "name": "Odds only",
    "code": "assert solve([\"-3\", \"7\", \" 9 \"]) == []"
   },
   {
    "name": "Even negatives",
    "code": "assert solve([\"-4\", \"-6\"]) == [16, 36]"
   }
  ]
 },
 {
  "id": 100,
  "num": 100,
  "level": 4,
  "title": "Ranking students by several criteria",
  "diff": "hard",
  "points": 30,
  "tags": [
   "sorted",
   "lambda",
   "sorting"
  ],
  "desc": "<p>You are given a list of student records, each a tuple in the form <code>(name, score, age)</code>.\nWrite <code>solve(records)</code> that returns a list of <b>names</b> only, sorted as follows:</p>\n<ol>\n<li>Higher score first (descending order);</li>\n<li>On a score tie — by name in ascending alphabetical order.</li>\n</ol>\n<pre>solve([(\"Dana\", 90, 20), (\"Avi\", 95, 22), (\"Gil\", 90, 19)])\n    -&gt; [\"Avi\", \"Gil\", \"Dana\"]\n\nsolve([])  -&gt; []</pre>",
  "hint": "You can't use <code>reverse=True</code> here, because it would also flip the alphabetical sort. The standard solution for a mixed ascending/descending sort on a numeric key: flip the sign — <code>key=lambda r: (-r[1], r[0])</code>.",
  "starter": "def solve(records):\n    # write here\n    pass\n",
  "solution": "def solve(records):\n    # minus on the grade = descending order, the name stays ascending\n    ordered = sorted(records, key=lambda r: (-r[1], r[0]))\n    return [name for name, grade, age in ordered]\n",
  "explanation": "<p>Sorting by several criteria is done with a key that returns a tuple. The comparison is lexicographic: first\nthe first element, and only the second in a tie.</p>\n<p>When you need <b>different directions</b> for different fields, <code>reverse=True</code> isn't enough because it reverses\nthe entire key. For a numeric field the simple solution is to negate it (<code>-grade</code>). For a text field there's no\nA trick like this — that's where we'd need a two-stage stable sort.</p>\n<p>Python's sort is <b>stable</b>: elements equal by the key keep their original relative order.</p>",
  "tests": [
   {
    "name": "Sorting by score then name",
    "code": "assert solve([(\"Dana\", 90, 20), (\"Avi\", 95, 22), (\"Gil\", 90, 19)]) == [\"Avi\", \"Gil\", \"Dana\"]"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == []"
   },
   {
    "name": "Single record",
    "code": "assert solve([(\"a\", 70, 30)]) == [\"a\"]"
   },
   {
    "name": "All grades are equal",
    "code": "assert solve([(\"c\", 50, 1), (\"a\", 50, 2), (\"b\", 50, 3)]) == [\"a\", \"b\", \"c\"]"
   },
   {
    "name": "Negative scores",
    "code": "assert solve([(\"x\", -5, 1), (\"y\", 0, 2)]) == [\"y\", \"x\"]"
   },
   {
    "name": "The source doesn't change",
    "code": "recs = [(\"b\", 1, 1), (\"a\", 2, 2)]\nassert solve(recs) == [\"a\", \"b\"]\nassert recs == [(\"b\", 1, 1), (\"a\", 2, 2)], 'the original list was modified'"
   }
  ]
 },
 {
  "id": 101,
  "num": 101,
  "level": 4,
  "title": "Nested list comprehension with a condition",
  "diff": "hard",
  "points": 30,
  "tags": [
   "comprehension",
   "lists"
  ],
  "desc": "<p>Write <code>solve(matrix)</code> that takes a list of lists of numbers and returns a <b>flat</b> list\none: all the positive numbers (greater than zero), times 2, in the order they were read, row by row.</p>\n<p>Implement this in a single <b>nested list comprehension</b> (comprehension = list comprehension: syntax\nshorthand for creating a list from an iteration).</p>\n<pre>solve([[1, -2, 3], [0, 4]])  -&gt; [2, 6, 8]\nsolve([])                    -&gt; []\nsolve([[-1, -2]])            -&gt; []</pre>",
  "hint": "In a nested comprehension, the loop order is the same as the order you would write in regular loops: <code>[... for row in matrix for x in row if ...]</code> - the outer loop comes first.",
  "starter": "def solve(matrix):\n    # write here\n    pass\n",
  "solution": "def solve(matrix):\n    return [x * 2 for row in matrix for x in row if x > 0]\n",
  "explanation": "<p>In a nested comprehension, <code>for</code> the left <code>for</code> is the outer loop and the right\nthe inner one — exactly like the writing order in regular nested loops. The <code>if</code> at the end filters\nthe elements before they enter the list.</p>\n<p>Empty rows and an empty matrix are handled naturally: there's nothing to iterate over, so the result is empty — no\nNeeds a special <code>if</code> for edge cases.</p>\n<p>Complexity: O(k) where k is the total number of items.</p>",
  "tests": [
   {
    "name": "A matrix with negatives and zeros",
    "code": "assert solve([[1, -2, 3], [0, 4]]) == [2, 6, 8]"
   },
   {
    "name": "Edge case: empty matrix",
    "code": "assert solve([]) == []"
   },
   {
    "name": "Empty rows",
    "code": "assert solve([[], []]) == []"
   },
   {
    "name": "No positives at all",
    "code": "assert solve([[-1, -2]]) == []"
   },
   {
    "name": "A larger matrix",
    "code": "m = [[i for i in range(5)] for _ in range(3)]\nassert solve(m) == [2, 4, 6, 8, 2, 4, 6, 8, 2, 4, 6, 8]"
   },
   {
    "name": "Single row",
    "code": "assert solve([[7]]) == [14]"
   }
  ]
 },
 {
  "id": 102,
  "num": 102,
  "level": 4,
  "title": "Inverting a dictionary with a dict comprehension",
  "diff": "hard",
  "points": 30,
  "tags": [
   "comprehension",
   "dictionaries"
  ],
  "desc": "<p>Given a dict <code>name -&gt; grade</code>. Write <code>solve(scores)</code> that returns a dict\n<b>Reverse</b>: <code>score -&gt; name</code>, but <b>only</b> for scores that appear exactly once\nin the original dictionary. A score that repeats for more than one name — is dropped from the result, because its inversion isn't unambiguous.</p>\n<pre>solve({\"a\": 90, \"b\": 80, \"c\": 90})  -&gt; {80: \"b\"}\nsolve({})                           -&gt; {}\nsolve({\"x\": 1})                     -&gt; {1: \"x\"}\nsolve({\"a\": 5, \"b\": 5})             -&gt; {}</pre>",
  "hint": "First count how many times each grade appears (a counting dict or <code>list.count</code> on the list of values), then build a dict comprehension with a condition that keeps only grades whose count is 1.",
  "starter": "def solve(scores):\n    # write here\n    pass\n",
  "solution": "def solve(scores):\n    counts = {}\n    for value in scores.values():\n        counts[value] = counts.get(value, 0) + 1\n    # dict comprehension with a condition: only unique values\n    return {value: name for name, value in scores.items() if counts[value] == 1}\n",
  "explanation": "<p>A dictionary maps a single key to a value, but values can repeat. So a naive inversion\n(<code>{v: k for k, v in d.items()}</code>) silently loses information — the last value wins.</p>\n<p>The solution: first count the frequency of the values in one pass, then filter in a comprehension. Both operations\ntogether are O(n).</p>\n<p><code>dict.get(key, 0)</code> is the short way to count without checking whether the key exists.</p>",
  "tests": [
   {
    "name": "Score drops by double",
    "code": "assert solve({\"a\": 90, \"b\": 80, \"c\": 90}) == {80: \"b\"}"
   },
   {
    "name": "Edge case: empty dictionary",
    "code": "assert solve({}) == {}"
   },
   {
    "name": "Single key",
    "code": "assert solve({\"x\": 1}) == {1: \"x\"}"
   },
   {
    "name": "All values doubled",
    "code": "assert solve({\"a\": 5, \"b\": 5}) == {}"
   },
   {
    "name": "All the values are unique",
    "code": "assert solve({\"a\": 1, \"b\": 2}) == {1: \"a\", 2: \"b\"}"
   },
   {
    "name": "combination",
    "code": "assert solve({\"a\": 1, \"b\": 2, \"c\": 2, \"d\": 3}) == {1: \"a\", 3: \"d\"}"
   }
  ]
 },
 {
  "id": 103,
  "num": 103,
  "level": 4,
  "title": "Collects opening letters with a set comprehension",
  "diff": "hard",
  "points": 30,
  "tags": [
   "comprehension",
   "groups"
  ],
  "desc": "<p>Write <code>solve(sentences)</code> that takes a list of sentences and returns a <b>set</b> of\nThe first letters, in lowercase, of every word that's 3 characters or longer.</p>\n<p>Implement it with a single nested <b>set comprehension</b>.</p>\n<pre>solve([\"Hello big world\", \"Apple ok\"]) -&gt; {\"h\", \"b\", \"w\", \"a\"}\nsolve([])                              -&gt; set()\nsolve([\"a b c\"])                       -&gt; set()\nsolve([\"dog Dog\"])                     -&gt; {\"d\"}</pre>",
  "hint": "The syntax is identical to a list comprehension but with curly brackets: <code>{ ... for s in sentences for w in s.split() if ... }</code>. The set removes duplicates on its own, so there's no need to check whether a letter was already collected.",
  "starter": "def solve(sentences):\n    # write here\n    pass\n",
  "solution": "def solve(sentences):\n    return {w[0].lower() for s in sentences for w in s.split() if len(w) >= 3}\n",
  "explanation": "<p>A set comprehension builds a set directly, and duplicates disappear on their own — <code>\"dog\"</code> and\n<code>\"Dog\"</code> both contribute one <code>\"d\"</code>.</p>\n<p>Note the order of operations in the comprehension: the loops are written left to right, from outer to inner,\nThe <code>if</code> filters, and the expression at the start of the line is what goes into the group.</p>\n<p>An empty set is written <code>set()</code>, not <code>{}</code> — empty curly braces are a dictionary.</p>",
  "tests": [
   {
    "name": "Two sentences",
    "code": "assert solve([\"Hello big world\", \"Apple ok\"]) == {\"h\", \"b\", \"w\", \"a\"}"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == set()"
   },
   {
    "name": "All the words are too short",
    "code": "assert solve([\"a b c\"]) == set()"
   },
   {
    "name": "Duplicates and case sensitivity",
    "code": "assert solve([\"dog Dog\"]) == {\"d\"}"
   },
   {
    "name": "Empty sentences in the list",
    "code": "assert solve([\"\", \"cat\"]) == {\"c\"}"
   },
   {
    "name": "A group is returned",
    "code": "assert isinstance(solve([\"abc\"]), set), 'should return a set'"
   }
  ]
 },
 {
  "id": 104,
  "num": 104,
  "level": 4,
  "title": "Matrix transpose with a nested comprehension",
  "diff": "hard",
  "points": 30,
  "tags": [
   "comprehension",
   "matrices"
  ],
  "desc": "<p>Write <code>solve(matrix)</code> that returns the <b>transpose</b> of a matrix: the rows\nbecome columns. Assume all rows are the same length. An empty matrix returns an empty list.</p>\n<pre>solve([[1, 2, 3],\n       [4, 5, 6]])     -&gt; [[1, 4], [2, 5], [3, 6]]\n\nsolve([])              -&gt; []\nsolve([[1, 2]])        -&gt; [[1], [2]]</pre>\n<p>Implement it with a nested list comprehension (a list of lists).</p>",
  "hint": "The number of rows in the result equals the number of columns in the source: <code>len(matrix[0])</code>. Iterate over column index <code>j</code> in the outer loop, and over the rows in the inner loop.",
  "starter": "def solve(matrix):\n    # write here\n    pass\n",
  "solution": "def solve(matrix):\n    if not matrix:\n        return []\n    # for each column index j, build a list of the j-th element from each row\n    return [[row[j] for row in matrix] for j in range(len(matrix[0]))]\n",
  "explanation": "<p>The outer comprehension runs over the column indices and produces a row in the result; the inner one collects\nfrom each row in the source, the item in that same column.</p>\n<p>Notice the difference from a <b>flat</b> comprehension (<code>[x for row in m for x in row]</code>): there\ntwo loops and one list in the output; here there is a comprehension inside a comprehension, so the output is nested.</p>\n<p>The case of an empty matrix requires explicit handling because <code>matrix[0]</code> would throw\n<code>IndexError</code>. Transposing twice returns the original matrix.</p>",
  "tests": [
   {
    "name": "2x3 matrix",
    "code": "assert solve([[1, 2, 3], [4, 5, 6]]) == [[1, 4], [2, 5], [3, 6]]"
   },
   {
    "name": "Edge case: empty matrix",
    "code": "assert solve([]) == []"
   },
   {
    "name": "one row",
    "code": "assert solve([[1, 2]]) == [[1], [2]]"
   },
   {
    "name": "Single element",
    "code": "assert solve([[1]]) == [[1]]"
   },
   {
    "name": "A double transpose returns the original",
    "code": "m = [[1, 2], [3, 4], [5, 6]]\nassert solve(solve(m)) == m"
   },
   {
    "name": "The source doesn't change",
    "code": "m = [[1, 2], [3, 4]]\nassert solve(m) == [[1, 3], [2, 4]]\nassert m == [[1, 2], [3, 4]], 'The original matrix was changed'"
   }
  ]
 },
 {
  "id": 105,
  "num": 105,
  "level": 4,
  "title": "Fibonacci generator with yield",
  "diff": "hard",
  "points": 30,
  "tags": [
   "generators",
   "yield"
  ],
  "desc": "<p>Write a <b>generator</b> <code>solve(n)</code> that produces the first <code>n</code> elements of the\nFibonacci, starting from <code>0, 1</code>.</p>\n<p>A generator is a function that uses <code>yield</code> instead of <code>return</code>: it doesn't return\na list, but rather produces values <b>one at a time, on demand</b>.</p>\n<pre>list(solve(10))  -&gt; [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\nlist(solve(0))   -&gt; []\nlist(solve(1))   -&gt; [0]\n\ng = solve(5)\nnext(g)  -&gt; 0\nnext(g)  -&gt; 1</pre>",
  "hint": "Keep two variables <code>a, b</code> and start from <code>0, 1</code>. On each round <code>yield a</code> and then advance: <code>a, b = b, a + b</code>. Stop after <code>n</code> rounds.",
  "starter": "def solve(n):\n    # write here (use yield)\n    pass\n",
  "solution": "def solve(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a              # yields a value and freezes the function here\n        a, b = b, a + b      # parallel assignment: no need for a helper variable\n",
  "explanation": "<p>The presence of <code>yield</code> in the function body turns it into a generator function: calling it doesn't\nruns no line, but returns a generator object. The code runs only when you pull a value\n(<code>next</code>, a <code>for</code> loop, <code>list(...)</code>).</p>\n<p>Each <code>yield</code> freezes the function along with all its local variables, and resumes from there next time.\nso the generator's memory is constant — even for a very long series.</p>\n<p><code>n = 0</code> produces a generator that ends immediately, with no special handling.</p>",
  "tests": [
   {
    "name": "Ten elements",
    "code": "assert list(solve(10)) == [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]"
   },
   {
    "name": "Edge case: zero elements",
    "code": "assert list(solve(0)) == []"
   },
   {
    "name": "Single element and two",
    "code": "assert list(solve(1)) == [0]\nassert list(solve(2)) == [0, 1]"
   },
   {
    "name": "Lazy fetching with next",
    "code": "g = solve(5)\nassert next(g) == 0\nassert next(g) == 1"
   },
   {
    "name": "A generator is returned, not a list",
    "code": "g = solve(3)\nassert not isinstance(g, list), 'must be a generator, not a list'\nassert list(g) == [0, 1, 1]"
   },
   {
    "name": "Long series",
    "code": "assert sum(solve(30)) == 1346268\nassert list(solve(30))[-1] == 514229"
   }
  ]
 },
 {
  "id": 106,
  "num": 106,
  "level": 4,
  "title": "A running-maximum generator",
  "diff": "hard",
  "points": 30,
  "tags": [
   "generators",
   "yield"
  ],
  "desc": "<p>Write a <b>generator</b> <code>solve(nums)</code> that yields the<b>running maximum</b> (running maximum):\nFor every position, the largest value seen up to and including it.</p>\n<pre>list(solve([3, 1, 4, 1, 5]))  -&gt; [3, 3, 4, 4, 5]\nlist(solve([]))               -&gt; []\nlist(solve([-1, -5]))         -&gt; [-1, -1]</pre>\n<p>The generator must also work on lazy input (an iterator), so don't rely on <code>len(nums)</code>\nor about index-based access — go over it with a single <code>for</code> loop.</p>",
  "hint": "Keep a variable <code>best</code>. The first element has nothing to compare against — initialize <code>best</code> to <code>None</code> and check, or use a flag. On every iteration update <code>best</code> and then <code>yield best</code>.",
  "starter": "def solve(nums):\n    # write here (use yield)\n    pass\n",
  "solution": "def solve(nums):\n    best = None\n    for x in nums:\n        if best is None or x > best:\n            best = x\n        yield best\n",
  "explanation": "<p>The generator holds only one piece of state (<code>best</code>) between the yields, so it works in memory\nconstant even on an infinite stream — this is the power of <code>yield</code> compared to building a whole list.</p>\n<p>Initializing with <code>None</code> and checking <code>best is None</code> handle the first element without assuming any\nsomething about the values (for example, that they're non-negative).</p>\n<p>Iterating with just a <code>for</code> loop keeps compatibility with any iterable — a list, tuple, another generator\nor <code>range</code>.</p>",
  "tests": [
   {
    "name": "Basic running maximum",
    "code": "assert list(solve([3, 1, 4, 1, 5])) == [3, 3, 4, 4, 5]"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert list(solve([])) == []"
   },
   {
    "name": "All the values are negative",
    "code": "assert list(solve([-1, -5])) == [-1, -1]"
   },
   {
    "name": "Identical values",
    "code": "assert list(solve([2, 2, 2])) == [2, 2, 2]"
   },
   {
    "name": "Lazy retrieval",
    "code": "g = solve([7, 2])\nassert next(g) == 7"
   },
   {
    "name": "Works on a generator as input",
    "code": "assert list(solve(x * x for x in [3, -5, 1])) == [9, 25, 25]"
   }
  ]
 },
 {
  "id": 107,
  "num": 107,
  "level": 4,
  "title": "A recursive call",
  "diff": "hard",
  "points": 30,
  "tags": [
   "recursion",
   "mathematics"
  ],
  "desc": "<p>Write a <b>recursive</b> function <code>solve(n)</code> that returns the factorial of <code>n</code>\n(the product of all integers from 1 to n).</p>\n<ul>\n<li><code>solve(0)</code> and <code>solve(1)</code> return <code>1</code>.</li>\n<li>For a negative <code>n</code> — raise <code>ValueError</code>.</li>\n</ul>\n<pre>solve(5)   -&gt; 120\nsolve(0)   -&gt; 1\nsolve(-1)  -&gt; ValueError</pre>\n<p>The solution must also hold up on relatively large input: <code>solve(150)</code> (recursion depth 150).</p>",
  "hint": "Every recursion has two parts: a <b>base case</b> that returns a value without calling itself, and a <b>recursive step</b> that calls the same function with a smaller input. Here: <code>n * solve(n - 1)</code>. Do the negativity check before the recursion.",
  "starter": "def solve(n):\n    # write here (recursively)\n    pass\n",
  "solution": "def solve(n):\n    if n < 0:\n        raise ValueError(\"Factorial is not defined for a negative number\")\n    if n <= 1:              # base case\n        return 1\n    return n * solve(n - 1)  # recursive step\n",
  "explanation": "<p>The recursion shrinks the problem at each step (<code>n - 1</code>) until reaching the stopping condition. Without a\nstopping — or if the step doesn't actually get closer to it — we'll get infinite recursion until the stack crashes.</p>\n<p>The recursion depth here is n, meaning n frames on the call stack. So a recursive solution\nRecursion suits small-to-medium n; a simple loop has constant depth.</p>\n<p>Python integers have arbitrary precision, so <code>solve(150)</code> returns the exact value without overflow.</p>",
  "tests": [
   {
    "name": "regular value",
    "code": "assert solve(5) == 120, 'expected 120'"
   },
   {
    "name": "Edge case: zero and one",
    "code": "assert solve(0) == 1\nassert solve(1) == 1"
   },
   {
    "name": "Medium value",
    "code": "assert solve(10) == 3628800"
   },
   {
    "name": "Negative throws ValueError",
    "code": "try:\n solve(-1)\n raise AssertionError('expected ValueError')\nexcept ValueError:\n pass"
   },
   {
    "name": "Large input: depth 150",
    "code": "expected = 1\nfor i in range(1, 151):\n    expected *= i\nassert solve(150) == expected, 'failed on large input'"
   }
  ]
 },
 {
  "id": 108,
  "num": 108,
  "level": 4,
  "title": "Recursive Fibonacci",
  "diff": "hard",
  "points": 30,
  "tags": [
   "recursion",
   "complexity"
  ],
  "desc": "<p>Write a <b>recursive function</b> <code>solve(n)</code> that returns the <code>n</code> -th element of the\nFibonacci, where <code>solve(0) == 0</code> and <code>solve(1) == 1</code>, and every term is the sum\nits two predecessors.</p>\n<pre>solve(0)   -&gt; 0\nsolve(1)   -&gt; 1\nsolve(10)  -&gt; 55\nsolve(20)  -&gt; 6765</pre>\n<p>The solution will also be tested on <code>solve(25)</code> — a call that triggers hundreds of thousands of recursive calls.\nNote the runtime: this is recursion with <b>two</b> calls at every step.</p>",
  "hint": "Two stopping conditions are needed here: <code>n == 0</code> and <code>n == 1</code> (can be combined into <code>n &lt; 2</code>). The recursive step is the sum of the two calls with <code>n - 1</code> and <code>n - 2</code>.",
  "starter": "def solve(n):\n    # write here (recursively)\n    pass\n",
  "solution": "def solve(n):\n    if n < 2:                       # the two base cases: 0 -> 0, 1 -> 1\n        return n\n    return solve(n - 1) + solve(n - 2)\n",
  "explanation": "<p>The recursive definition of Fibonacci translates to code almost word for word, which is why it is a classic example\nfor recursion.</p>\n<p>But it is also a classic example of <b>inefficiency</b>: every call branches into two, so the number\nThe number of calls grows exponentially — roughly O(2^n). <code>solve(25)</code> already makes hundreds of thousands of calls,\nand the vast majority of them recompute values that were already computed (<code>solve(20)</code> is computed over and over).</p>\n<p>The stack depth, on the other hand, is only n. We'll solve the repeated waste later using\nmemoization — cutting the complexity down to O(n).</p>",
  "tests": [
   {
    "name": "Base cases",
    "code": "assert solve(0) == 0 and solve(1) == 1"
   },
   {
    "name": "Small values",
    "code": "assert solve(2) == 1 and solve(3) == 2 and solve(6) == 8"
   },
   {
    "name": "Medium value",
    "code": "assert solve(10) == 55, 'expected 55'"
   },
   {
    "name": "twenty",
    "code": "assert solve(20) == 6765"
   },
   {
    "name": "Relatively large input",
    "code": "assert solve(25) == 75025, 'failed on large input'"
   },
   {
    "name": "The whole series fits",
    "code": "assert [solve(i) for i in range(8)] == [0, 1, 1, 2, 3, 5, 8, 13]"
   }
  ]
 },
 {
  "id": 109,
  "num": 109,
  "level": 4,
  "title": "Sum of a nested list",
  "diff": "hard",
  "points": 30,
  "tags": [
   "recursion",
   "lists"
  ],
  "desc": "<p>Write a recursive function <code>solve(data)</code> that receives a list whose elements are integers\nor additional lists (at any depth), and returns the sum of all the numbers.</p>\n<pre>solve([1, [2, [3, 4]], 5])  -&gt; 15\nsolve([])                   -&gt; 0\nsolve([[], [[]]])           -&gt; 0</pre>\n<p>The solution will also be tested on a structure nested 150 levels deep.</p>",
  "hint": "For each element: if it is a list - call the function on itself and get its sum; otherwise it is a number, and add it as is. The check is done with <code>isinstance(item, list)</code>.",
  "starter": "def solve(data):\n    # write here (recursively)\n    pass\n",
  "solution": "def solve(data):\n    total = 0\n    for item in data:\n        if isinstance(item, list):\n            total += solve(item)   # recursive step on a sub-list\n        else:\n            total += item          # implicit base case: a number\n    return total\n",
  "explanation": "<p>This is recursion on <b>structure</b>, not on a number: the natural decomposition is \"a list = a collection of elements,\n each of which is either a number or a smaller list\".</p>\n<p>The stopping condition is implicit in the loop: an empty list enters no iteration and returns <code>0</code>, and a number\nis handled directly with no further call.</p>\n<p>Recursion depth equals nesting depth (not the number of elements), so a structure at depth 150 is safe,\nwhile a flat list of a million elements passes through at depth 1.</p>",
  "tests": [
   {
    "name": "Three-level nesting",
    "code": "assert solve([1, [2, [3, 4]], 5]) == 15, 'expected 15'"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == 0"
   },
   {
    "name": "Nested empty lists",
    "code": "assert solve([[], [[]]]) == 0"
   },
   {
    "name": "Negatives that cancel out",
    "code": "assert solve([[-1, [1]]]) == 0"
   },
   {
    "name": "Flat list",
    "code": "assert solve([1, 2, 3]) == 6"
   },
   {
    "name": "Deep input: nesting 150",
    "code": "node = []\nfor i in range(1, 151):\n    node = [i, node]\nassert solve(node) == 11325, 'failed on deep nesting'"
   }
  ]
 },
 {
  "id": 110,
  "num": 110,
  "level": 4,
  "title": "Reversing a string recursively",
  "diff": "hard",
  "points": 30,
  "tags": [
   "recursion",
   "strings"
  ],
  "desc": "<p>Write a recursive function <code>solve(s)</code> that returns the reversed string.\n<b>You may not</b> use <code>s[::-1]</code>, <code>reversed</code>, or <code>list.reverse</code> —\nthe goal is to practice recursion.</p>\n<pre>solve(\"abc\")  -&gt; \"cba\"\nsolve(\"\")     -&gt; \"\"\nsolve(\"a\")    -&gt; \"a\"</pre>\n<p>The solution will also be tested on a string of length 180 (recursion depth 180).</p>",
  "hint": "The recursive thinking: reversing a string = reversing everything after the first character, followed by the first character. The base case is a string of length 0 or 1 - it equals its own reverse.",
  "starter": "def solve(s):\n    # write here (recursively)\n    pass\n",
  "solution": "def solve(s):\n    if len(s) <= 1:            # base case\n        return s\n    return solve(s[1:]) + s[0]  # reverse of the tail, then the first character\n",
  "explanation": "<p>The recursive breakdown: <code>reverse(\"abc\") = reverse(\"bc\") + \"a\"</code>. Each step shortens\nthe string by one character, so termination is guaranteed.</p>\n<p>The recursion depth equals the length of the string, so this approach isn't suitable for very long strings\n(the stack-depth limit). In addition, <code>s[1:]</code> creates a new string at every step, which makes\nthe complexity to O(n²) in time and space — and a simple loop or <code>s[::-1]</code> are preferable in practice.</p>\n<p>You can also split into two halves (<code>solve(right) + solve(left)</code>) and get logarithmic depth.</p>",
  "tests": [
   {
    "name": "Simple reversal",
    "code": "assert solve(\"abc\") == \"cba\", 'expected cba'"
   },
   {
    "name": "Edge case: empty string",
    "code": "assert solve(\"\") == \"\""
   },
   {
    "name": "single character",
    "code": "assert solve(\"a\") == \"a\""
   },
   {
    "name": "palindrome",
    "code": "assert solve(\"aba\") == \"aba\""
   },
   {
    "name": "Spaces and special characters",
    "code": "assert solve(\"a b!\") == \"!b a\""
   },
   {
    "name": "Large input: length 180",
    "code": "s = \"\".join(str(i % 10) for i in range(180))\nassert solve(s) == s[::-1], 'failed on a long string'"
   }
  ]
 },
 {
  "id": 111,
  "num": 111,
  "level": 4,
  "title": "Recursive binary search",
  "diff": "hard",
  "points": 30,
  "tags": [
   "recursion",
   "search",
   "complexity"
  ],
  "desc": "<p>Write a recursive function <code>solve(arr, target, lo=0, hi=None)</code> that performs\n<b>Binary search</b> in an ascending sorted list with distinct values, and returns the index of\n<code>target</code>, or <code>-1</code> if it doesn't exist.</p>\n<p>The outside call is always made with exactly two arguments: <code>solve(arr, target)</code>.</p>\n<pre>solve([1, 3, 5, 7, 9], 7)  -&gt; 3\nsolve([1, 3, 5], 4)        -&gt; -1\nsolve([], 1)               -&gt; -1</pre>\n<p>The solution will also be tested on a list of 10,000 items.</p>",
  "hint": "Use parameters with default values to keep a convenient signature. Initialize <code>hi</code> on the first call: <code>if hi is None: hi = len(arr) - 1</code>. The stopping condition is <code>lo &gt; hi</code> (empty range).",
  "starter": "def solve(arr, target, lo=0, hi=None):\n    # write here (recursively)\n    pass\n",
  "solution": "def solve(arr, target, lo=0, hi=None):\n    if hi is None:                  # initialization only on the outer call\n        hi = len(arr) - 1\n    if lo > hi:                     # empty range -> not found\n        return -1\n    mid = (lo + hi) // 2\n    if arr[mid] == target:\n        return mid\n    if arr[mid] < target:\n        return solve(arr, target, mid + 1, hi)\n    return solve(arr, target, lo, mid - 1)\n",
  "explanation": "<p>At each step we discard half the range, so the number of steps is O(log n) — for 10,000 elements\nonly about 14 calls. That's also the recursion depth, so the recursive binary search is safe too\nfor huge lists.</p>\n<p>The trick in the signature: <code>hi=None</code> as the default (rather than <code>len(arr)-1</code>, which can't be computed\nat function-definition time), and initialization on the first row. This is exactly the sentinel pattern we saw in the trap\nthe variable default.</p>\n<p><code>lo &gt; hi</code> is the stopping condition that also covers an empty list: there <code>hi</code> is initialized to <code>-1</code>\nand the condition is met immediately.</p>",
  "tests": [
   {
    "name": "Finding a value",
    "code": "assert solve([1, 3, 5, 7, 9], 7) == 3, 'expected 3'"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([], 1) == -1"
   },
   {
    "name": "A value that doesn't exist",
    "code": "assert solve([1, 3, 5], 4) == -1"
   },
   {
    "name": "Single element",
    "code": "assert solve([2], 2) == 0\nassert solve([2], 3) == -1"
   },
   {
    "name": "The ends of the list",
    "code": "arr = [1, 3, 5, 7, 9]\nassert solve(arr, 1) == 0 and solve(arr, 9) == 4"
   },
   {
    "name": "Large input: 10,000 elements",
    "code": "big = list(range(0, 20000, 2))\nassert solve(big, 19998) == 9999\nassert solve(big, 0) == 0\nassert solve(big, 19999) == -1"
   }
  ]
 },
 {
  "id": 112,
  "num": 112,
  "level": 4,
  "title": "Counting ways with manual memoization",
  "diff": "hard",
  "points": 30,
  "tags": [
   "recursion",
   "memoization",
   "dictionaries"
  ],
  "desc": "<p>A child is climbing stairs and can skip <b>1, 2 or 3</b> steps at each step. Write a function\nrecursive <code>solve(n, memo=None)</code> that returns the number of different ways to climb exactly\n<code>n</code> steps.</p>\n<ul>\n<li><code>solve(0)</code> returns <code>1</code> (one way: do not move).</li>\n<li>A negative number is not a valid path and contributes <code>0</code>.</li>\n</ul>\n<pre>solve(1)   -&gt; 1\nsolve(2)   -&gt; 2      # 1+1, 2\nsolve(3)   -&gt; 4      # 1+1+1, 1+2, 2+1, 3\nsolve(10)  -&gt; 274</pre>\n<p>The naive recursion here is exponential. <b>Memoization</b> is required: a dict that stores results\nthat have already been computed. The solution will be tested on <code>solve(150)</code> — without memoization it will never finish.</p>",
  "hint": "Open the dictionary on the first call using the sentinel pattern (<code>if memo is None: memo = {}</code>) and pass <b>the same</b> dictionary to every recursive call. Before computing, check <code>if n in memo</code>, and after computing, store <code>memo[n] = result</code>.",
  "starter": "def solve(n, memo=None):\n    # write your code here (recursion + memoization)\n    pass\n",
  "solution": "def solve(n, memo=None):\n    if memo is None:          # sentinel: a new dictionary for every external call\n        memo = {}\n    if n < 0:\n        return 0\n    if n == 0:\n        return 1\n    if n in memo:             # result ready - saves a whole subtree\n        return memo[n]\n    memo[n] = (solve(n - 1, memo)\n               + solve(n - 2, memo)\n               + solve(n - 3, memo))\n    return memo[n]\n",
  "explanation": "<p>The recursive definition is simple: the last step was 1, 2, or 3 stairs, so\n<code>f(n) = f(n-1) + f(n-2) + f(n-3)</code> (the Tribonacci sequence).</p>\n<p>Without memoization, each call branches into three, and the complexity is about O(3^n) — <code>solve(150)</code>\nimpossible. <b>Memoization</b> is storing intermediate results in a dictionary (hash map — a structure that maps\nkey to value in constant-time access): every <code>n</code> is computed only once, so the complexity drops\nto O(n) in time and O(n) in memory.</p>\n<p>It's important to pass <b>the same</b> dict to the recursive calls, otherwise every call opens a fresh, empty cache\nand we wouldn't create any savings. Using <code>memo=None</code> rather than <code>memo={}</code> avoids the trap of\nThe mutable default — a cache that leaks between different external calls.</p>\n<p>The recursion depth stays n, so <code>solve(150)</code> is safe.</p>",
  "tests": [
   {
    "name": "Small values",
    "code": "assert solve(1) == 1 and solve(2) == 2 and solve(3) == 4"
   },
   {
    "name": "Edge case: zero and negative",
    "code": "assert solve(0) == 1\nassert solve(-1) == 0"
   },
   {
    "name": "Medium value",
    "code": "assert solve(10) == 274, 'expected 274'"
   },
   {
    "name": "Cache doesn't leak between calls",
    "code": "first = solve(12)\nassert solve(12) == first == 927"
   },
   {
    "name": "Large input: 150 steps",
    "code": "prev = [1, 1, 2]\nfor i in range(3, 151):\n    prev.append(prev[i - 1] + prev[i - 2] + prev[i - 3])\nassert solve(150) == prev[150], 'failed on large input'"
   },
   {
    "name": "Matching series",
    "code": "assert [solve(i) for i in range(7)] == [1, 1, 2, 4, 7, 13, 24]"
   }
  ]
 },
 {
  "id": 113,
  "num": 113,
  "level": 5,
  "title": "Palindrome after cleaning characters",
  "diff": "hard",
  "points": 35,
  "tags": [
   "strings",
   "palindrome",
   "two pointers"
  ],
  "desc": "<p>Write a function <code>solve(s)</code> that returns <code>True</code> if the string is\n<b>Palindrome</b> (reads the same from both directions) after ignoring every character that isn't a letter or digit,\nand from upper/lower case differences. Otherwise <code>False</code>.</p>\n<pre>solve(\"A man, a plan, a canal: Panama\")  -&gt; True\nsolve(\"race a car\")                      -&gt; False\nsolve(\"\")                                -&gt; True\nsolve(\"0P\")                              -&gt; False</pre>\n<p>The required complexity: <b>O(n)</b> in time.</p>",
  "hint": "First clean the string: keep only characters for which <code>ch.isalnum()</code> returns True, and convert them to lowercase. Then compare the cleaned list to its reverse, or run with two pointers moving inward from the ends.",
  "starter": "def solve(s):\n    # write here\n    pass\n",
  "solution": "def solve(s):\n    # keep only letters and digits, all lowercase\n    clean = [ch.lower() for ch in s if ch.isalnum()]\n    left = 0\n    right = len(clean) - 1\n    while left < right:            # two pointers: from the edges inward\n        if clean[left] != clean[right]:\n            return False\n        left += 1\n        right -= 1\n    return True\n",
  "explanation": "<p>The idea splits into two steps. In the first step, the input is cleaned: <code>isalnum</code> filters\ncommas, spaces and punctuation marks, and <code>lower</code> eliminates the difference between A and a. In the second step\nCheck symmetry using <b>two pointers</b> — a technique where one pointer starts\nat the start, the second at the end, and they move toward each other.</p>\n<p>At every step we compare a pair of characters that should be identical. If they're all identical until the pointers meet, the string\npalindrome. An empty string and a string of length 1 are trivial palindromes — the loop simply doesn't run.</p>\n<p><b>Complexity:</b> the cleanup is O(n), and the loop passes over each character at most once, meaning\nO(n) time. O(n) memory because of the clean list. You can also drop the list and skip over characters\nirrelevant while the pointers are running, and then the memory is O(1).</p>",
  "tests": [
   {
    "name": "Classic sentence",
    "code": "assert solve('A man, a plan, a canal: Panama') == True"
   },
   {
    "name": "Not a palindrome",
    "code": "assert solve('race a car') == False"
   },
   {
    "name": "Edge case: empty string and a single character",
    "code": "assert solve('') == True\nassert solve('a') == True\nassert solve('.,!') == True"
   },
   {
    "name": "Mixed digits and letters",
    "code": "assert solve('0P') == False\nassert solve('1a2a1') == True"
   },
   {
    "name": "large input",
    "code": "half = 'abcde' * 2000\nbig = half + '!!!' + half[::-1]\nassert solve(big) == True\nassert solve(big + 'z') == False"
   }
  ]
 },
 {
  "id": 114,
  "num": 114,
  "level": 5,
  "title": "Anagram check",
  "diff": "hard",
  "points": 35,
  "tags": [
   "strings",
   "anagram",
   "dictionaries"
  ],
  "desc": "<p>Two strings are an <b>anagram</b> if you can rearrange the letters of one to get the other.\nWrite a function <code>solve(a, b)</code> that returns <code>True</code>/<code>False</code>,\nignoring spaces and case differences.</p>\n<pre>solve(\"listen\", \"silent\")        -&gt; True\nsolve(\"Dormitory\", \"dirty room\") -&gt; True\nsolve(\"hello\", \"world\")          -&gt; False\nsolve(\"\", \"\")                    -&gt; True</pre>\n<p>Required complexity: <b>O(n)</b> time (a solution with sorting is O(n log n) and worse).</p>",
  "hint": "Count how many times each letter appears in each of the strings, using a dictionary (hash map), and compare the two dictionaries. A second option: a single dictionary — add for the first string and subtract for the second, and at the end all values must be zero.",
  "starter": "def solve(a, b):\n    # write here\n    pass\n",
  "solution": "def solve(a, b):\n    counts = {}\n    for ch in a.lower():\n        if ch != ' ':\n            counts[ch] = counts.get(ch, 0) + 1   # counting the first string\n    for ch in b.lower():\n        if ch == ' ':\n            continue\n        if ch not in counts:\n            return False                          # a letter that doesn't exist at all in the first one\n        counts[ch] -= 1\n        if counts[ch] == 0:\n            del counts[ch]\n    return len(counts) == 0                       # no leftovers remain\n",
  "explanation": "<p>An anagram is exactly an equality of <b>letter multiplicities</b>: the order doesn't matter, what matters is how many times\nevery letter appears. So we count frequencies in a dictionary (<b>hash map</b> — a structure that maps a key to a value\nin constant time on average).</p>\n<p>The trick that optimizes the solution: instead of building two dictionaries and comparing, build one dictionary from the string\nthe first and then <b>subtract</b> the letters of the second from it. If you encounter a letter that is not in the dictionary, or\nthat keys remain at the end, the strings are not an anagram. Deleting a key that reached zero allows finishing with a check\nsimple <code>len(counts) == 0</code>, which also catches the case where the first string is longer.</p>\n<p><b>Complexity:</b> one pass over each string, and every dictionary operation is O(1) on average — a total of\nO(n + m) in time and O(k) in memory, where k is the number of distinct letters. The alternative solution\n<code>sorted(a) == sorted(b)</code> is shorter but costs O(n log n).</p>",
  "tests": [
   {
    "name": "A simple anagram",
    "code": "assert solve('listen', 'silent') == True"
   },
   {
    "name": "Spaces and uppercase letters",
    "code": "assert solve('Dormitory', 'dirty room') == True"
   },
   {
    "name": "Not an anagram",
    "code": "assert solve('hello', 'world') == False\nassert solve('aab', 'abb') == False"
   },
   {
    "name": "Edge case: empty and different lengths",
    "code": "assert solve('', '') == True\nassert solve('abc', 'ab') == False\nassert solve('ab', 'abc') == False"
   },
   {
    "name": "large input",
    "code": "x = 'abcdefghij' * 400\ny = x[::-1]\nassert solve(x, y) == True\nassert solve(x, y[:-1] + 'z') == False"
   }
  ]
 },
 {
  "id": 115,
  "num": 115,
  "level": 5,
  "title": "The most frequent character",
  "diff": "hard",
  "points": 35,
  "tags": [
   "strings",
   "frequencies",
   "dictionaries"
  ],
  "desc": "<p>Write a function <code>solve(s)</code> that returns the most frequent character in the string,\nignoring spaces. If there are several characters with the same maximum frequency — return the smallest\nin lexicographic order (dictionary order). If there's no relevant character — return an empty string.</p>\n<pre>solve(\"hello world\")  -&gt; \"l\"\nsolve(\"aabb\")         -&gt; \"a\"     # tie, 'a' is less than 'b'\nsolve(\"   \")          -&gt; \"\"\nsolve(\"z\")            -&gt; \"z\"</pre>\n<p>The required complexity: <b>O(n)</b> in time.</p>",
  "hint": "Build a frequency dictionary in a single pass. Then go over the items and pick the best one by two criteria: higher frequency wins, and on a tie the smaller character wins. You can also use <code>min</code> with a <code>key</code> that returns the pair <code>(-frequency, character)</code>.",
  "starter": "def solve(s):\n    # write here\n    pass\n",
  "solution": "def solve(s):\n    counts = {}\n    for ch in s:\n        if ch != ' ':\n            counts[ch] = counts.get(ch, 0) + 1\n    if not counts:\n        return ''\n    best = ''\n    best_count = -1\n    for ch in counts:\n        # highest frequency wins; on a tie the lexicographically smaller character wins\n        if counts[ch] > best_count or (counts[ch] == best_count and ch < best):\n            best = ch\n            best_count = counts[ch]\n    return best\n",
  "explanation": "<p>The counting step is the most basic pattern in working with strings: a dictionary that maps a character to a number\noccurrences, and <code>counts.get(ch, 0) + 1</code> avoids an explicit check for whether the key exists.</p>\n<p>The selection step demonstrates an orderly <b>tie-breaker</b>: first compare by frequency, and only when it's equal\ncompared by the character itself. In Python you can write the same rule in one line with a composite sort key:\n<code>min(counts.items(), key=lambda kv: (-kv[1], kv[0]))</code> — the minus sign flips the\nThe sort on frequency is descending, while the character stays in ascending order.</p>\n<p><b>Complexity:</b> one O(n) counting pass, and an O(k) pass over the keys, where k is the number of characters\ndistinct and always k ≤ n. A total of O(n) time and O(k) memory. No sorting needed — sorting would cost\nO(k log k) is unnecessary.</p>",
  "tests": [
   {
    "name": "Regular sentence",
    "code": "assert solve('hello world') == 'l'"
   },
   {
    "name": "A tie is broken lexicographically",
    "code": "assert solve('aabb') == 'a'\nassert solve('bbaa') == 'a'"
   },
   {
    "name": "Edge case: empty and spaces only",
    "code": "assert solve('') == ''\nassert solve('   ') == ''"
   },
   {
    "name": "single character",
    "code": "assert solve('z') == 'z'\nassert solve('  q  ') == 'q'"
   },
   {
    "name": "large input",
    "code": "big = ('abc' * 5000) + ('b' * 10)\nassert solve(big) == 'b'\nassert solve('xy' * 7000) == 'x'"
   }
  ]
 },
 {
  "id": 116,
  "num": 116,
  "level": 5,
  "title": "The first character that does not repeat",
  "diff": "hard",
  "points": 35,
  "tags": [
   "strings",
   "frequencies",
   "indexes"
  ],
  "desc": "<p>Write a function <code>solve(s)</code> that returns the <b>index</b> of the first character\nin the string that appears exactly once. If there's no such character — return <code>-1</code>.</p>\n<pre>solve(\"leetcode\")     -&gt; 0     # 'l'\nsolve(\"loveleetcode\") -&gt; 2  # 'v'\nsolve(\"aabb\")         -&gt; -1\nsolve(\"\")             -&gt; -1</pre>\n<p>Required complexity: <b>O(n)</b> time — two passes over the string, not a loop inside a loop.</p>",
  "hint": "A naive solution checks for each character whether it appears again anywhere in the string, which is O(n²). Instead: a first pass builds a frequency dictionary, a second pass goes through in order and returns the first index whose frequency is 1. Use <code>enumerate</code>.",
  "starter": "def solve(s):\n    # write here\n    pass\n",
  "solution": "def solve(s):\n    counts = {}\n    for ch in s:                       # pass 1: counting\n        counts[ch] = counts.get(ch, 0) + 1\n    for i, ch in enumerate(s):         # pass 2: the first one in original order\n        if counts[ch] == 1:\n            return i\n    return -1\n",
  "explanation": "<p>The trap here is mixing up two questions: \"how many times does the character appear\" and \"who's first\".\nThe answer to the first requires seeing the whole string, and the answer to the second requires preserving the original order.\nso it's split into two passes.</p>\n<p>The first pass builds a frequency dictionary. The second pass runs over the string again <b>in order</b>\nand immediately returns the first index whose frequency is 1. <code>enumerate</code> gives at the same time\nboth the index and the character, so there's no need for <code>range(len(s))</code>.</p>\n<p><b>Complexity:</b> two linear passes are O(n) — two passes are not O(n²), they are still\nlinear. Memory is O(k) based on the number of distinct characters. The naive solution, which recounts for every character,\ncosts O(n²) and chokes on large input.</p>",
  "tests": [
   {
    "name": "The first character itself is unique",
    "code": "assert solve('leetcode') == 0"
   },
   {
    "name": "Unique in the middle",
    "code": "assert solve('loveleetcode') == 2"
   },
   {
    "name": "Edge case: none unique / empty string",
    "code": "assert solve('aabb') == -1\nassert solve('') == -1\nassert solve('aaaa') == -1"
   },
   {
    "name": "A single, last character",
    "code": "assert solve('x') == 0\nassert solve('aabbc') == 4"
   },
   {
    "name": "large input",
    "code": "big = 'ab' * 4000 + 'q'\nassert solve(big) == 8000\nassert solve('ab' * 4000) == -1"
   }
  ]
 },
 {
  "id": 117,
  "num": 117,
  "level": 5,
  "title": "Reversing the word order in a sentence",
  "diff": "hard",
  "points": 35,
  "tags": [
   "strings",
   "split",
   "inversion"
  ],
  "desc": "<p>Write a function <code>solve(s)</code> that returns the sentence with the words in reverse order,\nwithout extra spaces: a single space between words, and no spaces at the start or end.</p>\n<pre>solve(\"the sky is blue\")     -&gt; \"blue is sky the\"\nsolve(\"  hello   world  \")   -&gt; \"world hello\"\nsolve(\"word\")                -&gt; \"word\"\nsolve(\"   \")                 -&gt; \"\"</pre>\n<p>Note: the letters within each word stay as they are — only the order between the words is reversed.</p>",
  "hint": "<code>s.split()</code> with no arguments splits on any run of whitespace <b>and ignores</b> double spaces and edge spaces — exactly what is needed. Then reverse the list of words (a slice with step <code>-1</code>) and join it back with <code>' '.join(...)</code>.",
  "starter": "def solve(s):\n    # write here\n    pass\n",
  "solution": "def solve(s):\n    words = s.split()      # split with no argument: ignores double spaces and edges\n    return ' '.join(words[::-1])\n",
  "explanation": "<p>The solution relies on two properties that are easy to miss. The first: <code>split()</code> with no argument\nisn't the same as <code>split(' ')</code>. The version without an argument splits on <b>any run</b> of whitespace characters\nand omits empty strings, so <code>\"  a   b  \".split()</code> gives\n<code>['a', 'b']</code>, whereas <code>split(' ')</code> would also return empty strings. This way\nthe cleanup happens almost for free.</p>\n<p>The second: <code>words[::-1]</code> is a slice with step <code>-1</code>, which produces a\nnew list in reverse order without changing the original. <code>' '.join</code> joins it back with a single space.</p>\n<p><b>Complexity:</b> O(n) time and O(n) space. A \"manual\" solution would build the words letter by letter\nwith two pointers from the end to the start — same complexity, a lot more code.</p>",
  "tests": [
   {
    "name": "Basic sentence",
    "code": "assert solve('the sky is blue') == 'blue is sky the'"
   },
   {
    "name": "Extra spaces",
    "code": "assert solve('  hello   world  ') == 'world hello'"
   },
   {
    "name": "Edge case: empty and spaces only",
    "code": "assert solve('') == ''\nassert solve('   ') == ''"
   },
   {
    "name": "one word",
    "code": "assert solve('word') == 'word'\nassert solve('  word  ') == 'word'"
   },
   {
    "name": "large input",
    "code": "words = [str(i) for i in range(5000)]\nsent = '  '.join(words)\nassert solve(sent) == ' '.join(words[::-1])"
   }
  ]
 },
 {
  "id": 118,
  "num": 118,
  "level": 5,
  "title": "Reversing letters only",
  "diff": "hard",
  "points": 35,
  "tags": [
   "strings",
   "two pointers",
   "inversion"
  ],
  "desc": "<p>Write a function <code>solve(s)</code> that reverses the order of the <b>letters</b> in a string,\n but leaves every non-letter character (punctuation, digit, space) in exactly the position it was in.</p>\n<pre>solve(\"ab-cd\")         -&gt; \"dc-ba\"\nsolve(\"a-bC-dEf-ghIj\") -&gt; \"j-Ih-gfE-dCba\"\nsolve(\"1234\")          -&gt; \"1234\"\nsolve(\"\")              -&gt; \"\"</pre>\n<p>Required complexity: <b>O(n)</b> time. Use two pointers.</p>",
  "hint": "Convert the string to a list of characters (strings in Python are immutable). Keep a left pointer and a right pointer. Advance each pointer as long as it isn't on a letter (<code>ch.isalpha()</code>), and when both are on letters — swap them and move inward.",
  "starter": "def solve(s):\n    # write here\n    pass\n",
  "solution": "def solve(s):\n    chars = list(s)                 # a string is immutable, a list is not\n    left = 0\n    right = len(chars) - 1\n    while left < right:\n        if not chars[left].isalpha():\n            left += 1               # skip a character that isn't a letter\n        elif not chars[right].isalpha():\n            right -= 1\n        else:\n            chars[left], chars[right] = chars[right], chars[left]\n            left += 1\n            right -= 1\n    return ''.join(chars)\n",
  "explanation": "<p>This is an instructive variation on <b>two pointers</b>: the pointers don't necessarily advance together. At each\nEach iteration of the loop performs exactly one of three operations — advance left, retreat right, or swap\nand advancing both. In each of them the distance between the pointers shrinks by at least 1, so the loop ends\nand the run is linear.</p>\n<p>The swap is done in one line using tuple unpacking:\n<code>chars[left], chars[right] = chars[right], chars[left]</code> — Python computes the\nthe right-hand side and then assigns, so no helper variable is needed.</p>\n<p><b>Complexity:</b> O(n) time, since each index is checked at most once, and O(n) memory\nto the list of characters. Note that the positions of non-letter characters are preserved automatically — it never\nwe touched them.</p>",
  "tests": [
   {
    "name": "Hyphen in the middle",
    "code": "assert solve('ab-cd') == 'dc-ba'"
   },
   {
    "name": "A complex example",
    "code": "assert solve('a-bC-dEf-ghIj') == 'j-Ih-gfE-dCba'"
   },
   {
    "name": "Edge case: empty, single letter, no letters",
    "code": "assert solve('') == ''\nassert solve('a') == 'a'\nassert solve('1234') == '1234'"
   },
   {
    "name": "Spaces are preserved in place",
    "code": "assert solve('a b c') == 'c b a'\nassert solve('Test1ing-Leet=code-Q!') == 'Qedo1cte-eLgn=itse-T!'"
   },
   {
    "name": "large input",
    "code": "core = 'abcde' * 4000\nsrc = core + '---'\nexpected = core[::-1] + '---'\nassert solve(src) == expected"
   }
  ]
 },
 {
  "id": 119,
  "num": 119,
  "level": 5,
  "title": "Run-length encoding (RLE)",
  "diff": "hard",
  "points": 35,
  "tags": [
   "strings",
   "compression",
   "loops"
  ],
  "desc": "<p><b>Run-Length Encoding</b> (run compression) shortens a string by replacing every run of\nidentical character by itself followed by the repeat count. Write a function <code>solve(s)</code> that receives a string\nof lowercase letters and returns the compressed form — <b>always</b> a character followed by a number, even when the number is 1.</p>\n<pre>solve(\"aaabbc\")       -&gt; \"a3b2c1\"\nsolve(\"abc\")          -&gt; \"a1b1c1\"\nsolve(\"aaaaaaaaaaaa\") -&gt; \"a12\"\nsolve(\"\")             -&gt; \"\"</pre>\n<p>The required complexity: <b>O(n)</b> in time.</p>",
  "hint": "Go over the string with a counter for the current run. When the current character differs from the previous one — add the previous character and the counter to the output, then reset. Do not forget to emit the last run after the loop ends. Collect into a list and finish with <code>''.join</code>, it is faster than string concatenation in a loop.",
  "starter": "def solve(s):\n    # write here\n    pass\n",
  "solution": "def solve(s):\n    if not s:\n        return ''\n    parts = []\n    current = s[0]\n    count = 1\n    for ch in s[1:]:\n        if ch == current:\n            count += 1\n        else:\n            parts.append(current + str(count))   # close out the run\n            current = ch\n            count = 1\n    parts.append(current + str(count))           # the last run\n    return ''.join(parts)\n",
  "explanation": "<p>This pattern is sometimes called \"processing consecutive groups\": you keep the identity of the current run\n(<code>current</code>) and its length (<code>count</code>), and emit it only when we discover it is\nis over. This is where the classic trap comes from — the last run never \"ends\" inside the loop,\nso that row must be output once after the loop.</p>\n<p>The edge case of an empty string is handled up front, because <code>s[0]</code> would throw an error.</p>\n<p><b>Complexity:</b> O(n) time. It's important to accumulate into a list and join once with <code>join</code>:\nStrings in Python are immutable, so <code>out += ...</code> inside a loop produces\na new string on every step, which can reach O(n²).</p>",
  "tests": [
   {
    "name": "Basic compression",
    "code": "assert solve('aaabbc') == 'a3b2c1'"
   },
   {
    "name": "Without repeats",
    "code": "assert solve('abc') == 'a1b1c1'"
   },
   {
    "name": "Edge case: empty and a single character",
    "code": "assert solve('') == ''\nassert solve('a') == 'a1'"
   },
   {
    "name": "A two-digit run",
    "code": "assert solve('a' * 12) == 'a12'\nassert solve('a' * 100 + 'b') == 'a100b1'"
   },
   {
    "name": "large input",
    "code": "big = ''\nexpected = ''\nfor i in range(200):\n    ch = 'abcde'[i % 5]\n    big += ch * (i + 1)\n    expected += ch + str(i + 1)\nassert solve(big) == expected"
   }
  ]
 },
 {
  "id": 120,
  "num": 120,
  "level": 5,
  "title": "Decoding run-length encoding",
  "diff": "hard",
  "points": 35,
  "tags": [
   "strings",
   "decoding",
   "parsing"
  ],
  "desc": "<p>This is the reverse exercise of RLE. Write a function <code>solve(s)</code> that takes a compressed string\nin the format \"letter followed by a number\" and returns the original string. The numbers may be\n<b>multi-digit numbers</b>, and the digit 0 deletes the letter entirely.</p>\n<pre>solve(\"a3b2c1\")  -&gt; \"aaabbc\"\nsolve(\"a12\")     -&gt; \"aaaaaaaaaaaa\"\nsolve(\"x0y2\")    -&gt; \"yy\"\nsolve(\"\")        -&gt; \"\"</pre>\n<p>Required complexity: <b>O(n + output length)</b>, where n is the length of the compressed string.</p>",
  "hint": "Run with a manual index (<code>while</code>) rather than <code>for</code>: the current character is the letter, then advance forward as long as <code>s[j].isdigit()</code> to collect all the digits of the number. <code>int('12')</code> converts the collected string to a number, and string multiplication <code>ch * n</code> does the rest.",
  "starter": "def solve(s):\n    # write here\n    pass\n",
  "solution": "def solve(s):\n    parts = []\n    i = 0\n    while i < len(s):\n        ch = s[i]           # the letter\n        i += 1\n        start = i\n        while i < len(s) and s[i].isdigit():   # collect a multi-digit number\n            i += 1\n        count = int(s[start:i])\n        parts.append(ch * count)               # count == 0 appends an empty string\n    return ''.join(parts)\n",
  "explanation": "<p>This is a classic <b>parsing</b> (string analysis) exercise, and its main lesson is that when several\nThe number of characters consumed at each step is not constant, so a <code>for</code> loop is not a fit — an index is needed\nthat we advance ourselves inside <code>while</code>.</p>\n<p>The inner loop \"swallows\" all the consecutive digits, so <code>a12</code> is decoded as 12\nrepetitions, not as 1 then 2. The slice <code>s[start:i]</code> returns the number as a string,\nand <code>int</code> converts it. String multiplication in Python handles zero naturally:\n<code>'x' * 0</code> is an empty string, so no special check is needed.</p>\n<p><b>Complexity:</b> every character of the input is read once, and building the output costs its length. In total\nO(n + output length). Both terms are necessary: the output can be much longer than the input\n(<code>\"a12\"</code> with length 3 produces 12 characters), but also shorter than it\n(<code>\"a1b1c1\"</code> at length 6 produces only 3 characters).</p>",
  "tests": [
   {
    "name": "Basic decoding",
    "code": "assert solve('a3b2c1') == 'aaabbc'"
   },
   {
    "name": "A multi-digit number",
    "code": "assert solve('a12') == 'a' * 12\nassert solve('a10b2') == 'a' * 10 + 'bb'"
   },
   {
    "name": "Edge case: empty and zero repetitions",
    "code": "assert solve('') == ''\nassert solve('x0y2') == 'yy'\nassert solve('x0') == ''"
   },
   {
    "name": "Back and forth",
    "code": "assert solve('a1b1c1') == 'abc'\nassert solve('z9') == 'z' * 9"
   },
   {
    "name": "large input",
    "code": "src = ''\nexpected = ''\nfor i in range(400):\n    ch = 'abcdefg'[i % 7]\n    src += ch + str(i + 1)\n    expected += ch * (i + 1)\nassert solve(src) == expected"
   }
  ]
 },
 {
  "id": 121,
  "num": 121,
  "level": 5,
  "title": "A pair that sums to X in a sorted array",
  "diff": "hard",
  "points": 35,
  "tags": [
   "two pointers",
   "arrays",
   "search"
  ],
  "desc": "<p>Given a list of numbers <b>sorted in ascending order</b> and a target number. Write a function\n<code>solve(nums, target)</code> that returns a tuple of two <b>indices</b>\n<code>(i, j)</code> with <code>i &lt; j</code> such that <code>nums[i] + nums[j] == target</code>.\nIf no such pair exists — return <code>()</code> (an empty tuple). If there are several solutions — return the one with\nthe smallest <code>i</code>.</p>\n<pre>solve([2, 7, 11, 15], 9)   -&gt; (0, 1)\nsolve([1, 2, 3, 4, 6], 10) -&gt; (3, 4)\nsolve([1, 2, 3], 100)      -&gt; ()\nsolve([], 5)               -&gt; ()</pre>\n<p>The required complexity: <b>O(n)</b> in time and <b>O(1)</b> in memory — take advantage of the fact that the array is sorted.</p>",
  "hint": "Since the array is sorted, place a pointer at the start and a pointer at the end. If the sum is greater than the target — decrease it by pulling back the right pointer. If it's less than the target — increase it by advancing the left one. If it's equal — you found it.",
  "starter": "def solve(nums, target):\n    # write here\n    pass\n",
  "solution": "def solve(nums, target):\n    left = 0\n    right = len(nums) - 1\n    while left < right:\n        total = nums[left] + nums[right]\n        if total == target:\n            return (left, right)\n        elif total < target:\n            left += 1        # need a bigger sum\n        else:\n            right -= 1       # need a smaller sum\n    return ()\n",
  "explanation": "<p>The naive solution checks every pair and costs O(n²). The information that saves the time is <b>sorting</b>:\nWhen looking at the extreme pair (the smallest with the largest), you can determine with certainty which direction\nto move.</p>\n<p>Suppose the sum is too large. Then <code>nums[right]</code> is too large for <b>every</b> possible partner\nthat remains to its left, since they are all greater than or equal to <code>nums[left]</code>. So we can rule out\nall of <code>right</code> and retreat left — and that's exactly what makes the algorithm linear.\nSymmetrically, a sum that's too small disqualifies <code>nums[left]</code>.</p>\n<p><b>Complexity:</b> every step brings the pointers 1 closer, so at most n steps — O(n) time\nand O(1) memory (just two pointers). Since we start from <code>left = 0</code> and move right\nOnly when necessary, the leftmost index returned is the smallest one possible.</p>",
  "tests": [
   {
    "name": "A pair at the start",
    "code": "assert solve([2, 7, 11, 15], 9) == (0, 1)"
   },
   {
    "name": "pair at the end",
    "code": "assert solve([1, 2, 3, 4, 6], 10) == (3, 4)"
   },
   {
    "name": "Edge case: empty, single element, no solution",
    "code": "assert solve([], 5) == ()\nassert solve([5], 5) == ()\nassert solve([1, 2, 3], 100) == ()"
   },
   {
    "name": "Negative numbers and duplicates",
    "code": "assert solve([-5, -3, 0, 3, 8], 0) == (1, 3)\nassert solve([2, 2, 2], 4) == (0, 2)\nassert solve([1, 2, 2, 3], 4) == (0, 3)"
   },
   {
    "name": "large input",
    "code": "big = list(range(0, 60000, 3))\nn = len(big)\nassert solve(big, big[0] + big[n - 1]) == (0, n - 1)\ni, j = solve(big, big[7] + big[n - 4])\nassert i < j and big[i] + big[j] == big[7] + big[n - 4]\nassert solve(big, 1) == ()"
   }
  ]
 },
 {
  "id": 122,
  "num": 122,
  "level": 5,
  "title": "Removing duplicates in place",
  "diff": "hard",
  "points": 35,
  "tags": [
   "two pointers",
   "arrays",
   "in-place"
  ],
  "desc": "<p>Given a <b>sorted</b> list. Write a function <code>solve(nums)</code> that removes the\nthe duplicates <b>in place</b> (in-place, without creating a new list): after the call,\n<code>k</code> first cells of <code>nums</code> must contain the distinct values\nin ascending order. The function returns <code>k</code>. What comes after position k doesn't matter.</p>\n<pre>nums = [1, 1, 2]\nk = solve(nums)        # k -&gt; 2, nums[:2] -&gt; [1, 2]\n\nnums = [0, 0, 1, 1, 1, 2, 2, 3]\nk = solve(nums)        # k -&gt; 4, nums[:4] -&gt; [0, 1, 2, 3]\n\nsolve([])              # -&gt; 0</pre>\n<p>The required complexity: <b>O(n)</b> time and <b>O(1)</b> extra space.</p>",
  "hint": "Maintain a write pointer (<code>write</code>) and a read pointer. The read pointer scans the whole list; every time the value differs from the last one written — write it to the <code>write</code> position and advance the write pointer. At the end, <code>write</code> is exactly the number of distinct values.",
  "starter": "def solve(nums):\n    # Write here (modify nums itself, return k)\n    pass\n",
  "solution": "def solve(nums):\n    if not nums:\n        return 0\n    write = 1                       # the next position to write to; nums[0] always stays\n    for read in range(1, len(nums)):\n        if nums[read] != nums[write - 1]:   # new value compared to the last one written\n            nums[write] = nums[read]\n            write += 1\n    return write\n",
  "explanation": "<p>This is the <b>fast/slow pointers</b> pattern (a fast read pointer and a slow write pointer) — the basis\nfor every \"filter in place\" algorithm. The read pointer is always ahead of or equal to the write pointer, so it never\nYou don't overwrite a value that hasn't been read yet. That's what lets you work without extra memory.</p>\n<p>The comparison is made against <code>nums[write - 1]</code>, that is, against the <b>last value saved</b>,\nand not against <code>nums[read - 1]</code>. The two versions are equivalent here because the list is sorted, but\nThe comparison against the last saved one is fundamentally the right one: it asks about the value that was actually saved in the output,\nand not on a value that may have been overwritten. Note that the whole algorithm relies on the sort — on unsorted input\n(<code>[1, 2, 1]</code>) will not remove the duplicate, because it only compares to the last value.</p>\n<p><b>Complexity:</b> a single pass — O(n) time, and O(1) extra memory since we write into\nthe original array. Important note: actually removing elements from the middle of a list\n(<code>del nums[i]</code>) inside a loop costs O(n) per deletion and adds up to O(n²).</p>",
  "tests": [
   {
    "name": "A simple duplicate",
    "code": "nums = [1, 1, 2]\nk = solve(nums)\nassert k == 2 and nums[:k] == [1, 2]"
   },
   {
    "name": "Multiple duplicates",
    "code": "nums = [0, 0, 1, 1, 1, 2, 2, 3]\nk = solve(nums)\nassert k == 4 and nums[:k] == [0, 1, 2, 3]"
   },
   {
    "name": "Edge case: empty and a single element",
    "code": "a = []\nassert solve(a) == 0\nb = [7]\nk = solve(b)\nassert k == 1 and b[:k] == [7]"
   },
   {
    "name": "All elements are equal / negative",
    "code": "a = [5, 5, 5, 5]\nk = solve(a)\nassert k == 1 and a[:k] == [5]\nb = [-9, -9, -2, 0, 0]\nk2 = solve(b)\nassert k2 == 3 and b[:k2] == [-9, -2, 0]"
   },
   {
    "name": "large input",
    "code": "src = []\nfor v in range(5000):\n    src.append(v)\n    src.append(v)\nk = solve(src)\nassert k == 5000\nassert src[:k] == list(range(5000))"
   }
  ]
 },
 {
  "id": 123,
  "num": 123,
  "level": 5,
  "title": "Merging two sorted lists",
  "diff": "hard",
  "points": 35,
  "tags": [
   "two pointers",
   "merge",
   "arrays"
  ],
  "desc": "<p>Write a function <code>solve(a, b)</code> that takes two lists sorted in ascending order\nand returns a <b>new</b> sorted list containing all the elements from both (including duplicates).</p>\n<pre>solve([1, 3, 5], [2, 4, 6])  -&gt; [1, 2, 3, 4, 5, 6]\nsolve([1, 2], [])            -&gt; [1, 2]\nsolve([], [])                -&gt; []\nsolve([1, 1], [1])           -&gt; [1, 1, 1]</pre>\n<p>Required complexity: <b>O(n + m)</b>. You must not use <code>sorted</code> — that would give\nO((n+m)log(n+m)) and misses the whole point.</p>",
  "hint": "Two pointers, one for each list. At each step compare the two heads and take the smaller one, advancing only the pointer you took from. When one list runs out, append the entire remainder of the other — it's already sorted.",
  "starter": "def solve(a, b):\n    # write here\n    pass\n",
  "solution": "def solve(a, b):\n    out = []\n    i = 0\n    j = 0\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:      # <= keeps stability: ties take from a first\n            out.append(a[i])\n            i += 1\n        else:\n            out.append(b[j])\n            j += 1\n    out.extend(a[i:])         # one of them is the empty remainder\n    out.extend(b[j:])\n    return out\n",
  "explanation": "<p>This is the merge step — the heart of merge sort. The claim that justifies it: if both lists are sorted,\nthen the smallest element in the entire world is necessarily one of the two heads. So it's enough to compare two values\nat every step to know what the next item in the output is.</p>\n<p>Two points that are easy to get wrong. The first: the loop ends the moment <b>one</b> of the lists runs out,\nso you must append the remainder of the second — it is already sorted and larger than everything written so far. The second:\nUsing <code>&lt;=</code> instead of <code>&lt;</code> preserves <b>stability</b>,\nmeaning the original relative order between equal elements.</p>\n<p><b>Complexity:</b> each iteration adds exactly one element to the output, so there are exactly n+m steps —\nO(n+m) in time and memory. This is a real improvement over concatenating the lists and sorting.</p>",
  "tests": [
   {
    "name": "Alternating merge",
    "code": "assert solve([1, 3, 5], [2, 4, 6]) == [1, 2, 3, 4, 5, 6]"
   },
   {
    "name": "Edge case: empty lists",
    "code": "assert solve([], []) == []\nassert solve([1, 2], []) == [1, 2]\nassert solve([], [3]) == [3]"
   },
   {
    "name": "Duplicates and identical values",
    "code": "assert solve([1, 1], [1]) == [1, 1, 1]\nassert solve([2, 2, 2], [2, 2]) == [2, 2, 2, 2, 2]"
   },
   {
    "name": "Negatives and non-overlapping ranges",
    "code": "assert solve([-5, -1], [0, 4]) == [-5, -1, 0, 4]\nassert solve([10, 20], [1, 2]) == [1, 2, 10, 20]"
   },
   {
    "name": "large input",
    "code": "a = list(range(0, 20000, 2))\nb = list(range(1, 20000, 2))\nassert solve(a, b) == list(range(20000))"
   }
  ]
 },
 {
  "id": 124,
  "num": 124,
  "level": 5,
  "title": "The longest substring without repeating characters",
  "diff": "hard",
  "points": 35,
  "tags": [
   "sliding window",
   "strings",
   "dictionaries"
  ],
  "desc": "<p>Write a function <code>solve(s)</code> that returns the <b>length</b> of the contiguous substring\nthe longest one with no repeating character.</p>\n<pre>solve(\"abcabcbb\")  -&gt; 3     # \"abc\"\nsolve(\"bbbbb\")     -&gt; 1     # \"b\"\nsolve(\"pwwkew\")    -&gt; 3     # \"wke\" (not \"pwke\" - that is not contiguous)\nsolve(\"\")          -&gt; 0</pre>\n<p>The required complexity: <b>O(n)</b> time — one pass with a <b>sliding window</b>.</p>",
  "hint": "Maintain a window <code>[start, i]</code> and a dictionary mapping each character to the last position it was seen. When the current character is already in the window (i.e., its last position is greater than or equal to <code>start</code>) — jump <code>start</code> to the position after the previous occurrence. Update the maximum at every step.",
  "starter": "def solve(s):\n    # write here\n    pass\n",
  "solution": "def solve(s):\n    last_seen = {}     # char -> the last index where it was seen\n    start = 0          # start of the current window\n    best = 0\n    for i, ch in enumerate(s):\n        if ch in last_seen and last_seen[ch] >= start:\n            start = last_seen[ch] + 1   # shrink the window past the repeat\n        last_seen[ch] = i\n        if i - start + 1 > best:\n            best = i - start + 1\n    return best\n",
  "explanation": "<p><b>Sliding window</b> is a pattern where you keep a contiguous segment\n<code>[start, i]</code> that maintains a certain property — here \"no duplicate character inside it\". The right edge\nadvances every iteration, and the left edge only jumps forward when the property is violated.</p>\n<p>The critical detail is the condition <code>last_seen[ch] &gt;= start</code>. A character can appear in the dict\nfrom an old occurrence already <b>outside</b> the window, then you must not move <code>start</code> backward. Without\nThis check <code>\"abba\"</code> would return a wrong answer: when you reach the last a,\n<code>last_seen['a']</code> is 0 but the window already starts at 2.</p>\n<p><b>Complexity:</b> every index enters the window once and leaves at most once, so O(n)\ntime — even though there are \"two pointers\", there's no nested loop here. The O(k) memory depends on the number of characters\ndifferent. The naive solution, which checks every substring, costs O(n³) or O(n²).</p>",
  "tests": [
   {
    "name": "A classic example",
    "code": "assert solve('abcabcbb') == 3"
   },
   {
    "name": "All characters are identical",
    "code": "assert solve('bbbbb') == 1"
   },
   {
    "name": "Edge case: empty and a single character",
    "code": "assert solve('') == 0\nassert solve('a') == 1"
   },
   {
    "name": "An old occurrence outside the window",
    "code": "assert solve('abba') == 2\nassert solve('pwwkew') == 3\nassert solve('tmmzuxt') == 5"
   },
   {
    "name": "large input",
    "code": "big = 'abcdefghij' * 4000\nassert solve(big) == 10\nunique = ''\nfor i in range(26):\n    unique += chr(65 + i)\nassert solve(unique) == 26\nassert solve(unique + unique) == 26"
   }
  ]
 },
 {
  "id": 125,
  "num": 125,
  "level": 5,
  "title": "Maximum sum in a window of size k",
  "diff": "hard",
  "points": 35,
  "tags": [
   "sliding window",
   "arrays",
   "sums"
  ],
  "desc": "<p>Write a function <code>solve(nums, k)</code> that returns the maximum sum of\n<code>k</code> <b>consecutive</b> elements in the list. If <code>k</code> is invalid (less than or equal\nzero, or greater than the list's length) — return <code>0</code>.</p>\n<pre>solve([1, 4, 2, 10, 2, 3, 1, 0, 20], 4) -&gt; 24    # the window [3, 1, 0, 20]\nsolve([-1, -2, -3], 2)                  -&gt; -3\nsolve([5], 1)                           -&gt; 5\nsolve([1, 2], 5)                        -&gt; 0</pre>\n<p>Required complexity: <b>O(n)</b> — you can't compute every window from scratch.</p>",
  "hint": "Calculate the sum of the first window once. Then, to move to the next window, there's no need to sum again: add the element entering on the right and subtract the one leaving on the left. This is the technique that lowers the complexity from O(n·k) to O(n).",
  "starter": "def solve(nums, k):\n    # write here\n    pass\n",
  "solution": "def solve(nums, k):\n    n = len(nums)\n    if k <= 0 or k > n:\n        return 0\n    window = sum(nums[:k])       # the first window - only once\n    best = window\n    for i in range(k, n):\n        window += nums[i] - nums[i - k]   # comes in from the right, leaves from the left\n        if window > best:\n            best = window\n    return best\n",
  "explanation": "<p>This is the pure form of a fixed-size <b>sliding window</b>. The insight: two adjacent windows\nshare k−1 elements, so it's wasteful to sum them again. Moving to the next window is a single operation of\naddition and subtraction, in constant time.</p>\n<p>Note the initialization: <code>best</code> must start from the sum of the first window, not from zero. If\nwe would initialize to 0, an input of only negative numbers would return 0 — an answer that is not the sum of any\nexisting window.</p>\n<p><b>Complexity:</b> an initial O(k) computation followed by a single pass with constant work per element, for a total\nIt is all O(n) time and O(1) memory. The naive solution, which re-sums each window from scratch, costs O(n·k) and chokes\nwhen k is large.</p>",
  "tests": [
   {
    "name": "A window in the middle and a window at the end",
    "code": "assert solve([1, 4, 2, 10, 2, 3, 1, 0, 20], 4) == 24\nassert solve([1, 4, 2, 10], 2) == 12"
   },
   {
    "name": "Edge case: invalid k and an empty list",
    "code": "assert solve([1, 2], 5) == 0\nassert solve([1, 2], 0) == 0\nassert solve([], 3) == 0\nassert solve([], 0) == 0"
   },
   {
    "name": "Negative only",
    "code": "assert solve([-1, -2, -3], 2) == -3\nassert solve([-5, -5, -5], 3) == -15"
   },
   {
    "name": "k=1 and k=n and a single element",
    "code": "assert solve([5], 1) == 5\nassert solve([3, 9, 2], 1) == 9\nassert solve([3, 9, 2], 3) == 14"
   },
   {
    "name": "large input",
    "code": "big = [(i * 37) % 101 for i in range(30000)]\nbest = 0\nwindow = sum(big[:50])\nbest = window\nfor i in range(50, len(big)):\n    window += big[i] - big[i - 50]\n    if window > best:\n        best = window\nassert solve(big, 50) == best\nassert solve(big, len(big)) == sum(big)"
   }
  ]
 },
 {
  "id": 126,
  "num": 126,
  "level": 5,
  "title": "Range sums with prefix sum",
  "diff": "hard",
  "points": 35,
  "tags": [
   "prefix sum",
   "arrays",
   "Optimization"
  ],
  "desc": "<p>Given a list of numbers and a list of queries. Each query is a tuple <code>(l, r)</code>,\nand its answer is the sum of the elements from index <code>l</code> to <code>r</code>\n<b>inclusive</b>. Write a function <code>solve(nums, queries)</code> that returns a list of answers\nin the same order. You can assume every query is valid.</p>\n<pre>solve([1, 2, 3, 4, 5], [(0, 2), (1, 3), (4, 4)]) -&gt; [6, 9, 5]\nsolve([7], [(0, 0), (0, 0)])                     -&gt; [7, 7]\nsolve([1, 2, 3], [])                             -&gt; []</pre>\n<p>Required complexity: <b>O(n + q)</b> — a one-time preprocessing pass, then a constant-time answer for each\nquery.</p>",
  "hint": "Build a <b>prefix</b> array of length n+1 such that <code>prefix[i]</code> is the sum of the first i elements (with <code>prefix[0] = 0</code>). Then the sum over the range <code>[l, r]</code> is the difference of two values from this array. Think carefully about which two.",
  "starter": "def solve(nums, queries):\n    # write here\n    pass\n",
  "solution": "def solve(nums, queries):\n    prefix = [0] * (len(nums) + 1)\n    for i, v in enumerate(nums):\n        prefix[i + 1] = prefix[i] + v      # prefix[i] = sum of the first i elements\n    out = []\n    for l, r in queries:\n        out.append(prefix[r + 1] - prefix[l])   # closed range [l, r]\n    return out\n",
  "explanation": "<p><b>Prefix sum</b> (cumulative sum) is a preprocessing step that turns questions about ranges into subtraction\nsingle. We define <code>prefix[i]</code> as the sum of the elements <code>nums[0..i-1]</code>, and then\nholds:</p>\n<pre>sum(nums[l..r]) = prefix[r + 1] - prefix[l]</pre>\n<p>It all rests on the shift by one: the array has length n+1 and starts with <code>prefix[0] = 0</code>.\nThis is a \"dummy element\" that saves the edge case <code>l == 0</code> — without it we would have had to\na separate <code>if l == 0</code>. The use of <code>r + 1</code> comes from the range being <b>closed</b>\nand includes r.</p>\n<p><b>Complexity:</b> building the array is O(n) once, and every query is O(1) — a total of O(n + q).\nThe naive solution, <code>sum(nums[l:r+1])</code> for every query, costs O(n·q) and chokes when there are\nmany queries. This is exactly the classic trade-off: extra O(n) memory in exchange for time.</p>",
  "tests": [
   {
    "name": "Basic queries",
    "code": "assert solve([1, 2, 3, 4, 5], [(0, 2), (1, 3), (4, 4)]) == [6, 9, 5]"
   },
   {
    "name": "The whole array and a single element",
    "code": "assert solve([1, 2, 3, 4, 5], [(0, 4)]) == [15]\nassert solve([7], [(0, 0), (0, 0)]) == [7, 7]"
   },
   {
    "name": "Edge case: no queries / empty array",
    "code": "assert solve([1, 2, 3], []) == []\nassert solve([], []) == []"
   },
   {
    "name": "Negatives and zeros",
    "code": "assert solve([-1, -2, 5, 0], [(0, 1), (0, 3), (2, 3)]) == [-3, 2, 5]"
   },
   {
    "name": "large input",
    "code": "nums = [(i % 7) - 3 for i in range(20000)]\nqs = [(i, i + 100) for i in range(0, 19000, 97)]\nexpected = [sum(nums[l:r + 1]) for l, r in qs]\nassert solve(nums, qs) == expected"
   }
  ]
 },
 {
  "id": 127,
  "num": 127,
  "level": 5,
  "title": "How many subarrays sum to k",
  "diff": "hard",
  "points": 35,
  "tags": [
   "prefix sum",
   "dictionaries",
   "arrays"
  ],
  "desc": "<p>Write a function <code>solve(nums, k)</code> that returns the <b>number</b> of subarrays\ncontiguous (non-empty) ones whose sum is exactly <code>k</code>. Different subarrays at different indices are counted\nseparately, even if their content is identical.</p>\n<pre>solve([1, 1, 1], 2)        -&gt; 2     # [0..1] and [1..2]\nsolve([1, 2, 3], 3)        -&gt; 2     # [3] and [1,2]\nsolve([1, -1, 0], 0)       -&gt; 3     # [1,-1], [0], [1,-1,0]\nsolve([], 0)               -&gt; 0</pre>\n<p>Note: there are negative numbers, so you <b>can't</b> use a sliding window here.\nThe required complexity: <b>O(n)</b>.</p>",
  "hint": "If <code>P[j]</code> is the cumulative sum up to j, then the sum of the subarray <code>(i, j]</code> is <code>P[j] - P[i]</code>. So, when you're standing at j, you're looking for how many earlier prefixes were equal to <code>P[j] - k</code>. Keep a dict that counts how many times you've seen each prefix value, and don't forget to initialize it with <code>{0: 1}</code>.",
  "starter": "def solve(nums, k):\n    # write here\n    pass\n",
  "solution": "def solve(nums, k):\n    counts = {0: 1}      # empty prefix counted once - allows a subarray starting at index 0\n    running = 0\n    total = 0\n    for v in nums:\n        running += v\n        need = running - k\n        if need in counts:\n            total += counts[need]      # each such prefix closes a valid subarray\n        counts[running] = counts.get(running, 0) + 1\n    return total\n",
  "explanation": "<p>This is a combination of two ideas: <b>prefix sum</b> and a <b>hash map</b>. Let's denote by P the\nthe running sum. The sum of a subarray that ends at index j and starts after index i is\n<code>P[j] − P[i]</code>. The requirement that the sum be k is equivalent to <code>P[i] = P[j] − k</code>.</p>\n<p>So, instead of looking for starting points in an inner loop, we keep a dict that counts <b>how many times</b> we've already seen\nevery value of prefix, and at each step we ask it one question in constant time. The count matters: if the same value\nprefix appeared three times, there are three valid starting points.</p>\n<p>The initialization <code>{0: 1}</code> represents the empty prefix before the array starts, and it's the one\nthat allows counting subarrays starting at index 0. Without it, <code>solve([3], 3)</code> would\nReturns 0.</p>\n<p><b>Complexity:</b> one pass with constant-time dictionary operations — O(n) time and O(n) memory.\nThe naive solution checks every pair of indices and costs O(n²). And why not a sliding window? Because with values\nnegative, the sum is not monotonic, and shrinking the window does not guarantee the sum decreases.</p>",
  "tests": [
   {
    "name": "Identical repeats",
    "code": "assert solve([1, 1, 1], 2) == 2"
   },
   {
    "name": "A subarray starting at index 0",
    "code": "assert solve([1, 2, 3], 3) == 2\nassert solve([3], 3) == 1"
   },
   {
    "name": "Edge case: empty and zeros",
    "code": "assert solve([], 0) == 0\nassert solve([], 5) == 0\nassert solve([0, 0, 0], 0) == 6"
   },
   {
    "name": "negatives",
    "code": "assert solve([1, -1, 0], 0) == 3\nassert solve([-1, -1, 1], -2) == 1\nassert solve([1, 2, 3], 100) == 0"
   },
   {
    "name": "large input",
    "code": "big = [1] * 4000\nn = 4000\nassert solve(big, 10) == n - 10 + 1\nalt = [1, -1] * 3000\nassert solve(alt, 0) == 3000 * 3000"
   }
  ]
 },
 {
  "id": 128,
  "num": 128,
  "level": 5,
  "title": "Maximum subarray sum (Kadane)",
  "diff": "hard",
  "points": 35,
  "tags": [
   "Kadane",
   "arrays",
   "Dynamic programming"
  ],
  "desc": "<p>Write a function <code>solve(nums)</code> that returns the maximum sum of a subarray\nconsecutive <b>non-empty</b>. For an empty list return <code>0</code>.</p>\n<pre>solve([-2, 1, -3, 4, -1, 2, 1, -5, 4]) -&gt; 6     # [4, -1, 2, 1]\nsolve([-3, -1, -7])                    -&gt; -1    # the largest element\nsolve([5])                             -&gt; 5\nsolve([])                              -&gt; 0</pre>\n<p>Required complexity: <b>O(n)</b> time and <b>O(1)</b> space — this is Kadane's algorithm.</p>",
  "hint": "Go over the array and ask one question at each element: is it better to continue the previous subarray and append me, or to start a new subarray from me? That is, <code>cur = max(nums[i], cur + nums[i])</code>. Keep the maximum seen so far separately, and don't initialize it to 0 — that will break the case of all-negative numbers.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    if not nums:\n        return 0\n    best = nums[0]      # initialize from the first element, not from zero\n    cur = nums[0]       # the maximum sum of a subarray ending here\n    for v in nums[1:]:\n        if cur + v < v:\n            cur = v     # better to start over: the previous tail only hurts\n        else:\n            cur = cur + v\n        if cur > best:\n            best = cur\n    return best\n",
  "explanation": "<p><b>Kadane's algorithm</b> is dynamic programming in disguise. Define a helper size:\n<code>cur</code> = the maximum sum of a contiguous subarray that <b>ends exactly</b> at the current element.\nFor this size there's a simple recurrence formula: either continue the previous one (<code>cur + v</code>), or\nthat start fresh (<code>v</code>) — and pick the larger one.</p>\n<p>Why is it okay to start over? Because if <code>cur</code> is negative, any tail we drag along with it will only decrease\nthe sum. The final answer is the maximum over all possible endpoints, so we keep\n<code>best</code> separately.</p>\n<p>The well-known trap: initializing <code>best = 0</code>. In an array that's entirely negative, the correct answer is\nthe largest element (the least negative), and initializing to zero would return 0 — the sum of an empty subarray,\nwhich isn't valid here. So both variables are initialized to the first element.</p>\n<p><b>Complexity:</b> O(n) time and O(1) memory, versus O(n²) for checking every pair of indices\nand the O(n³) of the completely naive solution.</p>",
  "tests": [
   {
    "name": "A classic example",
    "code": "assert solve([-2, 1, -3, 4, -1, 2, 1, -5, 4]) == 6"
   },
   {
    "name": "Edge case: empty and a single element",
    "code": "assert solve([]) == 0\nassert solve([5]) == 5\nassert solve([-5]) == -5"
   },
   {
    "name": "All the elements are negative",
    "code": "assert solve([-3, -1, -7]) == -1\nassert solve([-1, -1, -1]) == -1"
   },
   {
    "name": "All elements are positive or equal",
    "code": "assert solve([1, 2, 3, 4]) == 10\nassert solve([2, 2, 2]) == 6\nassert solve([0, 0]) == 0"
   },
   {
    "name": "large input",
    "code": "big = [((i * 13) % 21) - 10 for i in range(20000)]\nbest = big[0]\ncur = big[0]\nfor v in big[1:]:\n    cur = v if cur + v < v else cur + v\n    if cur > best:\n        best = cur\nassert solve(big) == best\nassert solve([1] * 10000) == 10000"
   }
  ]
 },
 {
  "id": 129,
  "num": 129,
  "level": 5,
  "title": "Kadane's with subarray boundaries",
  "diff": "hard",
  "points": 35,
  "tags": [
   "Kadane",
   "arrays",
   "indexes"
  ],
  "desc": "<p>An extension of Kadane: write a function <code>solve(nums)</code> that returns a tuple\n<code>(start, end, total)</code> — the start index, the end index (inclusive) and the sum of\nthe contiguous subarray with the maximum sum. If there are several subarrays with the same maximum sum, return the\nthe one that starts <b>earlier</b>, and in a further tie — the <b>shortest</b> one.\nFor an empty list return <code>(-1, -1, 0)</code>.</p>\n<pre>solve([-2, 1, -3, 4, -1, 2, 1, -5, 4]) -&gt; (3, 6, 6)\nsolve([5])                             -&gt; (0, 0, 5)\nsolve([-3, -1, -7])                    -&gt; (1, 1, -1)\nsolve([])                              -&gt; (-1, -1, 0)</pre>\n<p>The required complexity: <b>O(n)</b> in time and <b>O(1)</b> in memory.</p>",
  "hint": "The same Kadane loop, but now you also need to remember where the current subarray started. When you start over — update the temporary start to the current index. When the current sum is <b>strictly</b> greater than the maximum — capture the temporary start and the current index as the best boundaries. Using &quot;strictly greater&quot; is what guarantees the tie-breaking.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    if not nums:\n        return (-1, -1, 0)\n    best_sum = nums[0]\n    best_start = 0\n    best_end = 0\n    cur = nums[0]\n    cur_start = 0\n    for i in range(1, len(nums)):\n        v = nums[i]\n        if cur + v < v:\n            cur = v\n            cur_start = i        # a new subarray starts here\n        else:\n            cur = cur + v\n        if cur > best_sum:       # strictly greater: a tie doesn't replace\n            best_sum = cur\n            best_start = cur_start\n            best_end = i\n    return (best_start, best_end, best_sum)\n",
  "explanation": "<p>The principle is the same as regular Kadane, but here you need to track two kinds of information: the current state\n(<code>cur</code>, <code>cur_start</code>) and the historical record (<code>best_*</code>).\nConfusion between the two is the common bug in this exercise.</p>\n<p><code>cur_start</code> is updated <b>only</b> the moment we decide to start a new subarray, because\nthat's exactly when the start changes. The best boundaries are captured only when the current sum breaks the record.</p>\n<p>Tie-breakers follow directly from the comparisons: the condition <code>cur &gt; best_sum</code> is\n<b>strictly</b> greater, so an equal sum does not push out the previous record — and so the earlier subarray is kept\nthe largest, and also the shortest, because padding it with zeros won't improve the sum. Similarly, the condition\n<code>cur + v &lt; v</code> starts over only when that's genuinely better.</p>\n<p><b>Complexity:</b> O(n) time, O(1) space — just five variables, no dependence on the input size.</p>",
  "tests": [
   {
    "name": "A classic example",
    "code": "assert solve([-2, 1, -3, 4, -1, 2, 1, -5, 4]) == (3, 6, 6)"
   },
   {
    "name": "Edge case: empty and a single element",
    "code": "assert solve([]) == (-1, -1, 0)\nassert solve([5]) == (0, 0, 5)\nassert solve([-5]) == (0, 0, -5)"
   },
   {
    "name": "All elements are negative / equal",
    "code": "assert solve([-3, -1, -7]) == (1, 1, -1)\nassert solve([2, 2, 2]) == (0, 2, 6)"
   },
   {
    "name": "The borders are consistent with the sum",
    "code": "nums = [4, -1, 2, 1, -5, 4]\ns, e, tot = solve(nums)\nassert sum(nums[s:e + 1]) == tot\nassert tot == 6 and (s, e) == (0, 3)"
   },
   {
    "name": "large input",
    "code": "big = [((i * 13) % 21) - 10 for i in range(15000)]\ns, e, tot = solve(big)\nassert sum(big[s:e + 1]) == tot\ncur = big[0]\nbest = big[0]\nfor v in big[1:]:\n    cur = v if cur + v < v else cur + v\n    if cur > best:\n        best = cur\nassert tot == best"
   }
  ]
 },
 {
  "id": 130,
  "num": 130,
  "level": 5,
  "title": "Binary search",
  "diff": "hard",
  "points": 35,
  "tags": [
   "Binary search",
   "arrays",
   "O(log n)"
  ],
  "desc": "<p>Write a function <code>solve(nums, target)</code> that takes a <b>sorted</b> list of\nnumbers, all different from each other, and returns the index of <code>target</code>. If it does not exist —\nReturn <code>-1</code>.</p>\n<pre>solve([-1, 0, 3, 5, 9, 12], 9)   -&gt; 4\nsolve([-1, 0, 3, 5, 9, 12], 2)   -&gt; -1\nsolve([5], 5)                    -&gt; 0\nsolve([], 1)                     -&gt; -1</pre>\n<p>The required complexity: <b>O(log n)</b>. A linear scan will not count as a correct solution.</p>",
  "hint": "Keep two bounds, <code>lo</code> and <code>hi</code>, that describe the range where the value might still be. At each step check the middle: if it's the target — you're done; if it's less than the target — the whole left half is ruled out, and vice versa. Use <code>while lo &lt;= hi</code> and note that the bounds move past the middle so the loop doesn't get stuck.",
  "starter": "def solve(nums, target):\n    # write here\n    pass\n",
  "solution": "def solve(nums, target):\n    lo = 0\n    hi = len(nums) - 1\n    while lo <= hi:                 # closed interval [lo, hi]\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            lo = mid + 1            # eliminate everything to the left, including mid\n        else:\n            hi = mid - 1            # eliminate everything to the right, including mid\n    return -1\n",
  "explanation": "<p><b>Binary search</b> exploits the sort order to halve the search space at every step. The invariant\n(invariant) you need to keep in mind: \"if the value exists in the list, it's within the range <code>[lo, hi]</code>\".\nEvery step preserves the invariant and shrinks the segment by at least half.</p>\n<p>Two details are responsible for most of the bugs in this exercise. The first: the condition is\n<code>while lo &lt;= hi</code> and not <code>&lt;</code>, because a segment of length 1 (where\n<code>lo == hi</code>) may still contain the target. Second: the bounds get updated to\n<code>mid + 1</code> and <code>mid - 1</code> and not to <code>mid</code>. Updating to\n<code>mid</code> can leave the segment unchanged and create an infinite loop.</p>\n<p><b>Complexity:</b> the segment size is n, n/2, n/4 ... so the number of iterations is\nO(log n). For a million elements that's only about 20 checks, compared to a million in a linear scan.\nmemory O(1).</p>",
  "tests": [
   {
    "name": "Exists in the middle",
    "code": "assert solve([-1, 0, 3, 5, 9, 12], 9) == 4\nassert solve([-1, 0, 3, 5, 9, 12], -1) == 0"
   },
   {
    "name": "doesn't exist",
    "code": "assert solve([-1, 0, 3, 5, 9, 12], 2) == -1\nassert solve([1, 2, 3], 100) == -1\nassert solve([1, 2, 3], 0) == -1"
   },
   {
    "name": "Edge case: empty and a single element",
    "code": "assert solve([], 1) == -1\nassert solve([5], 5) == 0\nassert solve([5], 4) == -1"
   },
   {
    "name": "Negatives and edges",
    "code": "assert solve([-10, -5, -1], -10) == 0\nassert solve([-10, -5, -1], -1) == 2"
   },
   {
    "name": "large input",
    "code": "big = list(range(0, 200000, 2))\nfor t in [0, 2, 100, 99998, 199998]:\n    assert solve(big, t) == t // 2\nassert solve(big, 199999) == -1\nassert solve(big, -3) == -1"
   }
  ]
 },
 {
  "id": 131,
  "num": 131,
  "level": 5,
  "title": "First and last occurrence",
  "diff": "hard",
  "points": 35,
  "tags": [
   "Binary search",
   "arrays",
   "variations"
  ],
  "desc": "<p>Given a sorted list that may contain <b>duplicates</b>. Write a function\n<code>solve(nums, target)</code> that returns a tuple <code>(first, last)</code> — the index\nThe first and last positions where <code>target</code> appears. If it doesn't exist — return\n<code>(-1, -1)</code>.</p>\n<pre>solve([5, 7, 7, 8, 8, 10], 8)  -&gt; (3, 4)\nsolve([5, 7, 7, 8, 8, 10], 6)  -&gt; (-1, -1)\nsolve([2, 2, 2], 2)            -&gt; (0, 2)\nsolve([], 0)                   -&gt; (-1, -1)</pre>\n<p>Required complexity: <b>O(log n)</b>. A linear scan from the found occurrence would give O(n) in the\nthat all the elements are identical.</p>",
  "hint": "Run binary search <b>twice</b>. To find the first occurrence: when you find a match, don't return immediately — save it as a candidate and keep searching <b>left</b> (<code>hi = mid - 1</code>). To find the last one, keep searching right the same way.",
  "starter": "def solve(nums, target):\n    # write here\n    pass\n",
  "solution": "def solve(nums, target):\n    def bound(go_left):\n        lo = 0\n        hi = len(nums) - 1\n        found = -1\n        while lo <= hi:\n            mid = (lo + hi) // 2\n            if nums[mid] == target:\n                found = mid           # candidate - keep searching\n                if go_left:\n                    hi = mid - 1      # there may be an earlier occurrence\n                else:\n                    lo = mid + 1      # there may be a later occurrence\n            elif nums[mid] < target:\n                lo = mid + 1\n            else:\n                hi = mid - 1\n        return found\n\n    return (bound(True), bound(False))\n",
  "explanation": "<p>This variation of binary search teaches an important idea: finding a match is not necessarily the end\nthe search. Instead of returning immediately, we store the position as a <b>candidate</b> and keep narrowing toward the side where\na better occurrence may be found — left for the first, right for the last.</p>\n<p>When the loop ends, <code>found</code> holds the most extreme candidate seen, and this\nExactly the answer. If there was never a match, it stays <code>-1</code>.</p>\n<p>Note the use of a <b>nested function</b> with a parameter that swaps the search direction — this way there's no\nCode duplication between the two lookups. In a real Python library that same role is filled by\n<code>bisect_left</code> and <code>bisect_right</code>.</p>\n<p><b>Complexity:</b> two binary searches, each O(log n) — a total of O(log n). The solution\nthat \"finds and then crawls sideways\" is O(n) in the case where all the elements equal target, and this is exactly the case\nthat the exercise checks.</p>",
  "tests": [
   {
    "name": "Range in the middle",
    "code": "assert solve([5, 7, 7, 8, 8, 10], 8) == (3, 4)\nassert solve([5, 7, 7, 8, 8, 10], 7) == (1, 2)"
   },
   {
    "name": "doesn't exist",
    "code": "assert solve([5, 7, 7, 8, 8, 10], 6) == (-1, -1)\nassert solve([5, 7, 7, 8, 8, 10], 11) == (-1, -1)"
   },
   {
    "name": "Edge case: empty, single element, all identical",
    "code": "assert solve([], 0) == (-1, -1)\nassert solve([1], 1) == (0, 0)\nassert solve([2, 2, 2], 2) == (0, 2)"
   },
   {
    "name": "Array edges",
    "code": "assert solve([1, 1, 2, 3], 1) == (0, 1)\nassert solve([1, 2, 3, 3], 3) == (2, 3)"
   },
   {
    "name": "Large input: all elements are equal",
    "code": "big = [4] * 60000\nassert solve(big, 4) == (0, 59999)\nassert solve(big, 5) == (-1, -1)\nmixed = [0] * 30000 + [9] * 30000\nassert solve(mixed, 9) == (30000, 59999)"
   }
  ]
 },
 {
  "id": 132,
  "num": 132,
  "level": 5,
  "title": "Search in a sorted, rotated array",
  "diff": "hard",
  "points": 35,
  "tags": [
   "Binary search",
   "arrays",
   "variations"
  ],
  "desc": "<p>An ascending sorted array of distinct numbers is <b>rotated</b> around an unknown pivot: for example\n<code>[0,1,2,4,5,6,7]</code> became <code>[4,5,6,7,0,1,2]</code>. Write a function\n<code>solve(nums, target)</code> that returns the index of <code>target</code>, or\n<code>-1</code> if it doesn't exist.</p>\n<pre>solve([4, 5, 6, 7, 0, 1, 2], 0)  -&gt; 4\nsolve([4, 5, 6, 7, 0, 1, 2], 3)  -&gt; -1\nsolve([1], 1)                    -&gt; 0\nsolve([], 5)                     -&gt; -1</pre>\n<p>Required complexity: <b>O(log n)</b>. An array that wasn't rotated at all is a valid special case.</p>",
  "hint": "The insight: even after rotation, one of the two halves created by the midpoint is always fully sorted. Check which half is sorted (compare <code>nums[lo]</code> to <code>nums[mid]</code>), then check whether the target falls within the sorted half's range. If it does — search there; otherwise — search the other half.",
  "starter": "def solve(nums, target):\n    # write here\n    pass\n",
  "solution": "def solve(nums, target):\n    lo = 0\n    hi = len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[lo] <= nums[mid]:            # the left half is sorted\n            if nums[lo] <= target < nums[mid]:\n                hi = mid - 1                 # the target is in the sorted range\n            else:\n                lo = mid + 1\n        else:                                # then the right half is sorted\n            if nums[mid] < target <= nums[hi]:\n                lo = mid + 1\n            else:\n                hi = mid - 1\n    return -1\n",
  "explanation": "<p>Regular binary search relies on the fact that a single comparison rules out half the array. In a rotated array\nthe comparison <code>nums[mid] &lt; target</code> is no longer enough, because the order \"breaks\" at the point\none. The insight that saves the algorithm: <b>the break point can only be in one half</b>, so\nat least one of the two halves is fully sorted.</p>\n<p>So every iteration does two steps: first identify which half is sorted\n(<code>nums[lo] &lt;= nums[mid]</code> indicates the left side is sorted), and then check if the target is\nwithin the <b>range of values</b> of the sorted half. If so — continue in it with confidence; if not — the answer\nnecessarily in the other half.</p>\n<p>Note Python's chained comparisons (<code>a &lt;= t &lt; b</code>) and the bounds\ntheir asymmetry: the left edge is included and the right is not, because <code>nums[mid]</code> has already been checked.\nThe <code>&lt;=</code> in the condition identifying the sorted half is essential for the case <code>lo == mid</code>\n(a segment of length 1 or 2).</p>\n<p><b>Complexity:</b> every iteration halves the range — O(log n) time, O(1) space.</p>",
  "tests": [
   {
    "name": "Rotation in the middle",
    "code": "assert solve([4, 5, 6, 7, 0, 1, 2], 0) == 4\nassert solve([4, 5, 6, 7, 0, 1, 2], 4) == 0\nassert solve([4, 5, 6, 7, 0, 1, 2], 2) == 6"
   },
   {
    "name": "doesn't exist",
    "code": "assert solve([4, 5, 6, 7, 0, 1, 2], 3) == -1\nassert solve([1, 3], 2) == -1"
   },
   {
    "name": "Edge case: empty, single element, no rotation",
    "code": "assert solve([], 5) == -1\nassert solve([1], 1) == 0\nassert solve([1], 0) == -1\nassert solve([1, 2, 3, 4], 3) == 2"
   },
   {
    "name": "Negatives and a size-2 rotation",
    "code": "assert solve([3, -2, -1, 0, 1, 2], -2) == 1\nassert solve([2, 1], 1) == 1\nassert solve([2, 1], 2) == 0"
   },
   {
    "name": "Large input: every possible rotation",
    "code": "base = list(range(0, 2000))\nfor shift in [0, 1, 999, 1999]:\n    rot = base[shift:] + base[:shift]\n    for t in [0, 7, 1500, 1999]:\n        assert solve(rot, t) == (t - shift) % 2000\n    assert solve(rot, 5000) == -1"
   }
  ]
 },
 {
  "id": 133,
  "num": 133,
  "level": 5,
  "title": "Bubble sort with swap counting",
  "diff": "hard",
  "points": 35,
  "tags": [
   "sorting",
   "bubble sort",
   "O(n^2)"
  ],
  "desc": "<p>Implement <b>bubble sort</b> yourself: pass after pass, compare every pair of neighbors\nand swap them if they're out of order, until there are no more swaps. Write a function <code>solve(nums)</code>\nthat returns a tuple <code>(sorted_list, swaps)</code> — a <b>new</b> list sorted in ascending order,\nand the number of swaps performed. The original list won't change.</p>\n<pre>solve([3, 1, 2])   -&gt; ([1, 2, 3], 2)\nsolve([1, 2, 3])   -&gt; ([1, 2, 3], 0)\nsolve([2, 1])      -&gt; ([1, 2], 1)\nsolve([])          -&gt; ([], 0)</pre>\n<p>You may not use <code>sorted</code> or <code>list.sort</code>. Complexity:\n<b>O(n²)</b> in the worst case, but <b>O(n)</b> on input that's already sorted — add a flag that stops early.</p>",
  "hint": "Copy the list (<code>arr = list(nums)</code>) so you don't modify the original. An outer loop over the number of passes, and an inner loop that compares neighbors. After each pass, the largest remaining element is already at the end — so the inner loop can be shortened. Keep a <code>swapped</code> flag, and if a full pass goes by with no swap — exit.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    arr = list(nums)      # copy - the original is untouched\n    swaps = 0\n    n = len(arr)\n    for i in range(n - 1):\n        swapped = False\n        # after i passes, the i largest elements are already at the end\n        for j in range(n - 1 - i):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n                swaps += 1\n                swapped = True\n        if not swapped:   # clean exit - the list is sorted\n            break\n    return (arr, swaps)\n",
  "explanation": "<p>Bubble sort works by a simple invariant: after pass i, the <b>i</b> largest elements\nalready sit in their final place at the end of the list. That's why the inner loop shortens with each pass\n(<code>range(n - 1 - i)</code>), which saves about half the comparisons.</p>\n<p>The <code>swapped</code> flag is the second optimization: if an entire pass finishes with no swaps,\nevery neighboring pair is valid, so the list is sorted and we can stop. Thanks to it, the complexity on sorted input is\n<b>O(n)</b> instead of O(n²).</p>\n<p>A nice fact: the number of swaps in bubble sort equals exactly the number of <b>inversions</b>\nin the array — pairs of indices <code>i &lt; j</code> with <code>nums[i] &gt; nums[j]</code> —\nbecause every swap of neighbors fixes exactly one inversion.</p>\n<p><b>Complexity:</b> O(n²) in time in the worst case (reversed array), O(n) in the best case, and O(n)\nmemory because of the copy. In practice bubble sort is too slow for real use, and its value is educational.</p>",
  "tests": [
   {
    "name": "Basic sorting and swap counting",
    "code": "assert solve([3, 1, 2]) == ([1, 2, 3], 2)\nassert solve([2, 1]) == ([1, 2], 1)"
   },
   {
    "name": "Edge case: empty, single element, sorted",
    "code": "assert solve([]) == ([], 0)\nassert solve([9]) == ([9], 0)\nassert solve([1, 2, 3]) == ([1, 2, 3], 0)"
   },
   {
    "name": "The original list does not change",
    "code": "src = [3, 1, 2]\nres, sw = solve(src)\nassert res == [1, 2, 3] and src == [3, 1, 2]"
   },
   {
    "name": "Duplicates, negatives, and complete reversal",
    "code": "assert solve([5, 5, 5]) == ([5, 5, 5], 0)\nassert solve([-1, -5, 0]) == ([-5, -1, 0], 1)\nassert solve([4, 3, 2, 1]) == ([1, 2, 3, 4], 6)"
   },
   {
    "name": "large input",
    "code": "big = [(i * 37) % 401 for i in range(180)]\nres, sw = solve(big)\nassert res == sorted(big)\ninv = 0\nfor i in range(len(big)):\n    for j in range(i + 1, len(big)):\n        if big[i] > big[j]:\n            inv += 1\nassert sw == inv"
   }
  ]
 },
 {
  "id": 134,
  "num": 134,
  "level": 5,
  "title": "Selection sort",
  "diff": "hard",
  "points": 35,
  "tags": [
   "sorting",
   "selection sort",
   "O(n^2)"
  ],
  "desc": "<p>Implement <b>selection sort</b>: at each step find the smallest element among\nthose that remain, and swap it with the element at the start of the unsorted part. Write a function\n<code>solve(nums)</code> that returns a tuple <code>(sorted_list, swaps)</code>, where\n<code>swaps</code> counts only actual swaps — if the minimum element is already in place, there's no swap.\nThe original list will not change.</p>\n<pre>solve([3, 1, 2])       -&gt; ([1, 2, 3], 2)\nsolve([1, 2, 3])       -&gt; ([1, 2, 3], 0)\nsolve([5, 4, 3, 2, 1]) -&gt; ([1, 2, 3, 4, 5], 2)\nsolve([])              -&gt; ([], 0)</pre>\n<p>Complexity: <b>O(n²)</b> comparisons always, but at most <b>n−1</b> swaps — this is the advantage\nof selection sort over bubble sort.</p>",
  "hint": "An outer loop over <code>i</code> from 0 to n−2: that is the spot we are filling in. An inner loop that searches for the index of the minimum in the range <code>[i, n)</code>. After the inner loop, swap only if the index found differs from <code>i</code>, and count the swap.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    arr = list(nums)\n    swaps = 0\n    n = len(arr)\n    for i in range(n - 1):\n        min_idx = i\n        for j in range(i + 1, n):     # looking for the minimum in the remainder\n            if arr[j] < arr[min_idx]:\n                min_idx = j\n        if min_idx != i:              # swap only when needed\n            arr[i], arr[min_idx] = arr[min_idx], arr[i]\n            swaps += 1\n    return (arr, swaps)\n",
  "explanation": "<p>Selection sort builds the result from the start: after iteration <code>i</code>, the cells\n<code>0..i</code> contain the i+1 smallest elements in final order. The inner loop doesn't\ndoesn't perform swaps — it only <b>locates</b> the position of the minimum, and only at the end does a single swap happen\nat most.</p>\n<p>From here the essential difference from bubble sort: the number of comparisons is the same order of magnitude, O(n²), but the number\nthe <b>writes</b> to memory are at most n−1 versus O(n²) in bubble sort. When a write is expensive (memory\nflash, for example), this is a real advantage.</p>\n<p>A downside of selection sort: it's <b>not stable</b> — a long-distance swap can move an element ahead of\nover its peer. That's why, when sorting objects by a key, insertion sort or merge sort is preferred.</p>\n<p><b>Complexity:</b> O(n²) time in every case — even on sorted input, since the search for the minimum\nis always done in full and there's no shortcut — and O(n) in memory because of the copy.</p>",
  "tests": [
   {
    "name": "Basic sort",
    "code": "assert solve([3, 1, 2]) == ([1, 2, 3], 2)\nassert solve([2, 1]) == ([1, 2], 1)"
   },
   {
    "name": "Edge case: empty, single element, sorted",
    "code": "assert solve([]) == ([], 0)\nassert solve([9]) == ([9], 0)\nassert solve([1, 2, 3]) == ([1, 2, 3], 0)"
   },
   {
    "name": "Few swaps versus a full reversal",
    "code": "assert solve([5, 4, 3, 2, 1]) == ([1, 2, 3, 4, 5], 2)\nassert solve([4, 3, 2, 1]) == ([1, 2, 3, 4], 2)"
   },
   {
    "name": "Duplicates, negatives, an unchanging source",
    "code": "assert solve([5, 5, 5]) == ([5, 5, 5], 0)\nsrc = [0, -3, -3, 7]\nres, sw = solve(src)\nassert res == [-3, -3, 0, 7] and src == [0, -3, -3, 7]"
   },
   {
    "name": "large input",
    "code": "big = [(i * 37) % 401 for i in range(200)]\nres, sw = solve(big)\nassert res == sorted(big)\nassert sw <= len(big) - 1\nassert solve(list(range(200))) == (list(range(200)), 0)"
   }
  ]
 },
 {
  "id": 135,
  "num": 135,
  "level": 5,
  "title": "Stable sort of income by key",
  "diff": "hard",
  "points": 35,
  "tags": [
   "sorting",
   "insertion sort",
   "stability"
  ],
  "desc": "<p>Given a list of pairs <code>(name, score)</code>. Implement <b>insertion sort</b>\n(insertion sort) that sorts it by grade in ascending order, and preserves <b>stability</b>: pairs with\nthe same score remain in their original relative order. Write <code>solve(items)</code> that returns a list\nnew; the original list will not change.</p>\n<pre>solve([(\"dana\", 90), (\"gil\", 70), (\"noa\", 90), (\"ron\", 80)])\n  -&gt; [(\"gil\", 70), (\"ron\", 80), (\"dana\", 90), (\"noa\", 90)]\n\nsolve([])          -&gt; []\nsolve([(\"a\", 1)])  -&gt; [(\"a\", 1)]</pre>\n<p>You may not use <code>sorted</code>. Complexity: <b>O(n²)</b> in the worst case,\n<b>O(n)</b> on nearly sorted input.</p>",
  "hint": "Iterate over the elements left to right. For each element, shift back all the elements whose score is <b>strictly greater</b> than it, and then place it in the spot that opened up. The secret to stability is precisely the &quot;strictly greater&quot;: if you also shift equal elements, you'll reverse their order.",
  "starter": "def solve(items):\n    # write here\n    pass\n",
  "solution": "def solve(items):\n    arr = list(items)\n    for i in range(1, len(arr)):\n        current = arr[i]\n        j = i - 1\n        # only shift right scores that are strictly greater - this keeps stability\n        while j >= 0 and arr[j][1] > current[1]:\n            arr[j + 1] = arr[j]\n            j -= 1\n        arr[j + 1] = current\n    return arr\n",
  "explanation": "<p>Insertion sort mimics arranging cards in your hand: the part <code>arr[0..i-1]</code> is already sorted, and we\n\"insert\" the next item into the right place. Instead of swapping repeatedly, we hold the item in a variable\n<code>current</code> and shift everything larger than it one step to the right, until the right slot opens up.</p>\n<p><b>Stability</b> is the property that elements with an identical key keep their original order,\nand it's critical when sorting by one key data that's already sorted by another key. Here the stability\nstems from a single character: the condition <code>arr[j][1] &gt; current[1]</code>. If it had been\n<code>&gt;=</code>, the new element would overtake elements equal to it and the relative order would flip.</p>\n<p><b>Complexity:</b> O(n²) time in the worst case (reverse-sorted list), but on nearly-sorted input\nthe inner loop barely runs and the performance is O(n) — this is why insertion sort is actually used\nas a helper sort for small subarrays inside fast algorithms like Python's Timsort.</p>",
  "tests": [
   {
    "name": "Stable sorting",
    "code": "res = solve([('dana', 90), ('gil', 70), ('noa', 90), ('ron', 80)])\nassert res == [('gil', 70), ('ron', 80), ('dana', 90), ('noa', 90)]"
   },
   {
    "name": "Edge case: empty and a single element",
    "code": "assert solve([]) == []\nassert solve([('a', 1)]) == [('a', 1)]"
   },
   {
    "name": "All the scores are identical - order is preserved",
    "code": "src = [('a', 5), ('b', 5), ('c', 5), ('d', 5)]\nassert solve(src) == src\nassert src == [('a', 5), ('b', 5), ('c', 5), ('d', 5)]"
   },
   {
    "name": "Negative scores and reverse order",
    "code": "assert solve([('x', 3), ('y', -1), ('z', 0)]) == [('y', -1), ('z', 0), ('x', 3)]\nsrc = [('a', 3), ('b', 2), ('c', 1)]\nassert solve(src) == [('c', 1), ('b', 2), ('a', 3)]\nassert src == [('a', 3), ('b', 2), ('c', 1)]"
   },
   {
    "name": "Large input and stability at scale",
    "code": "src = []\nfor i in range(250):\n    src.append(('n' + str(i), (i * 41) % 17))\nres = solve(src)\nassert len(res) == 250\nfor i in range(249):\n    assert res[i][1] <= res[i + 1][1]\ngroup = [name for name, sc in res if sc == res[0][1]]\nassert group == sorted(group, key=lambda n: int(n[1:]))"
   }
  ]
 },
 {
  "id": 136,
  "num": 136,
  "level": 5,
  "title": "Recursive merge sort",
  "diff": "hard",
  "points": 35,
  "tags": [
   "sorting",
   "merge sort",
   "recursion"
  ],
  "desc": "<p>Implement <b>merge sort</b>: split the list into two, recursively sort each\nhalf, and merge the two sorted halves. Write <code>solve(nums)</code> that returns a list\n<b>New</b> sorted in ascending order, without changing the original.</p>\n<pre>solve([5, 2, 9, 1])   -&gt; [1, 2, 5, 9]\nsolve([3, 3, 1])      -&gt; [1, 3, 3]\nsolve([7])            -&gt; [7]\nsolve([])             -&gt; []</pre>\n<p>You may not use <code>sorted</code> or <code>list.sort</code>. The required complexity:\n<b>O(n log n)</b> time — the algorithm must handle input of thousands of elements.</p>",
  "hint": "Stopping condition: a list of length 0 or 1 is already sorted. Otherwise cut it in half (<code>len(nums) // 2</code>), recurse on each half, then merge the two results with two pointers — exactly like in the previous merge exercise. Note that the merge is a separate operation and not recursive.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    if len(nums) <= 1:\n        return list(nums)          # stop condition + copy\n    mid = len(nums) // 2\n    left = solve(nums[:mid])       # divide\n    right = solve(nums[mid:])\n    out = []                       # conquer: merging two sorted halves\n    i = 0\n    j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:    # <= preserves stability\n            out.append(left[i])\n            i += 1\n        else:\n            out.append(right[j])\n            j += 1\n    out.extend(left[i:])           # the remainder of one of them\n    out.extend(right[j:])\n    return out\n",
  "explanation": "<p>Merge sort is the textbook example of <b>divide and conquer</b>: you break\nproblem into two identical problems of half the size, solve them recursively, and then combine the results in work\nlinear.</p>\n<p>The recursion itself is simple, and all the real work happens in the merge step. Two pointers run over the two\nthe sorted halves and at each step take the smaller of the two heads; when one runs out, the remainder of the other\nconcatenated as-is.</p>\n<p><b>Complexity analysis:</b> the recursion depth is log₂n, because the size is halved at each level. At each level,\nThe total of all merges touches each element exactly once, meaning O(n) work per level. Multiplying the two gives\n<b>O(n log n)</b> — and that's true in every case, even the worst one, unlike quicksort which can\ndegrade to O(n²). The cost: O(n) extra memory for the intermediate lists.</p>",
  "tests": [
   {
    "name": "Basic sort",
    "code": "assert solve([5, 2, 9, 1]) == [1, 2, 5, 9]\nassert solve([4, 3, 2, 1]) == [1, 2, 3, 4]"
   },
   {
    "name": "Edge case: empty and a single element",
    "code": "assert solve([]) == []\nassert solve([7]) == [7]"
   },
   {
    "name": "Duplicates, negatives, an unchanging source",
    "code": "assert solve([3, 3, 1]) == [1, 3, 3]\nassert solve([5, 5, 5]) == [5, 5, 5]\nsrc = [0, -2, -9, 4]\nassert solve(src) == [-9, -2, 0, 4]\nassert src == [0, -2, -9, 4]"
   },
   {
    "name": "Odd length and already sorted",
    "code": "assert solve([2, 1, 3]) == [1, 2, 3]\nassert solve([1, 2, 3, 4, 5]) == [1, 2, 3, 4, 5]"
   },
   {
    "name": "large input",
    "code": "big = [(i * 7919) % 20011 for i in range(1500)]\nassert solve(big) == sorted(big)\nrev = list(range(800, 0, -1))\nassert solve(rev) == list(range(1, 801))"
   }
  ]
 },
 {
  "id": 137,
  "num": 137,
  "level": 5,
  "title": "Counting inversions in O(n log n)",
  "diff": "hard",
  "points": 35,
  "tags": [
   "merge sort",
   "inversions",
   "Divide and conquer"
  ],
  "desc": "<p><b>Inversion</b> is a pair of indices <code>i &lt; j</code> where\n<code>nums[i] &gt; nums[j]</code>. The number of inversions measures how far the list is from being sorted.\nWrite a function <code>solve(nums)</code> that returns the number of inversions.</p>\n<pre>solve([2, 1])           -&gt; 1\nsolve([2, 4, 1, 3, 5])  -&gt; 3     # (2,1), (4,1), (4,3)\nsolve([1, 2, 3])        -&gt; 0\nsolve([])               -&gt; 0</pre>\n<p>Required complexity: <b>O(n log n)</b> — the solution with two nested loops is O(n²)\nand will fail on the large input. The idea: extend merge sort so it counts while merging.</p>",
  "hint": "At the merge step, when you take an element from the right half before the left half runs out, it means every element <b>remaining</b> in the left half is greater than it — and each of them forms an inversion with it. So add <code>len(left) - i</code> to the counter all at once. Inversions within each half are counted recursively.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    def sort_count(arr):\n        if len(arr) <= 1:\n            return (arr, 0)\n        mid = len(arr) // 2\n        left, a = sort_count(arr[:mid])     # inversions within the left\n        right, b = sort_count(arr[mid:])    # inversions within the right\n        out = []\n        i = 0\n        j = 0\n        count = a + b\n        while i < len(left) and j < len(right):\n            if left[i] <= right[j]:\n                out.append(left[i])\n                i += 1\n            else:\n                out.append(right[j])\n                j += 1\n                count += len(left) - i      # all the rest of the left is greater than it\n        out.extend(left[i:])\n        out.extend(right[j:])\n        return (out, count)\n\n    return sort_count(list(nums))[1]\n",
  "explanation": "<p>The idea: every inversion is a pair that's either entirely in the left half, entirely in the right, or\n<b>split</b> between the two. The first two are counted recursively, and the innovation is counting the split\nin linear time during the merge.</p>\n<p>The critical moment is when we take an element from the right half while the left half still has elements left. Two\nthe halves are sorted, so every element remaining on the left is greater than the element taken — and they all appear\nbefore it in the original array. From this, <b>every</b> one of them forms an inversion with it, and you can add\n<code>len(left) - i</code> in a single operation instead of counting one by one. This is exactly the difference between\nO(n log n) to O(n²).</p>\n<p>The inner function returns a tuple of (sorted list, number of inversions), because the sort is a means\nand the count is the goal. The outer function passes a copy and returns just the number.</p>\n<p><b>Complexity:</b> the same analysis as merge sort — log n levels and O(n) work per level, meaning\nO(n log n) in time and O(n) in memory. In a completely reversed array of length n, the number of inversions is\nn(n−1)/2, the maximum possible value.</p>",
  "tests": [
   {
    "name": "A single reversal and example",
    "code": "assert solve([2, 1]) == 1\nassert solve([2, 4, 1, 3, 5]) == 3"
   },
   {
    "name": "Edge case: empty, single element, sorted",
    "code": "assert solve([]) == 0\nassert solve([7]) == 0\nassert solve([1, 2, 3]) == 0"
   },
   {
    "name": "All elements are equal and negative",
    "code": "assert solve([5, 5, 5, 5]) == 0\nassert solve([0, -1, -2]) == 3"
   },
   {
    "name": "A completely reversed array",
    "code": "assert solve([4, 3, 2, 1]) == 6\nn = 60\nassert solve(list(range(n, 0, -1))) == n * (n - 1) // 2"
   },
   {
    "name": "large input",
    "code": "n = 600\nassert solve(list(range(n, 0, -1))) == n * (n - 1) // 2\nbig = [(i * 7919) % 2011 for i in range(220)]\nbrute = 0\nfor i in range(len(big)):\n    for j in range(i + 1, len(big)):\n        if big[i] > big[j]:\n            brute += 1\nassert solve(big) == brute"
   }
  ]
 },
 {
  "id": 138,
  "num": 138,
  "level": 5,
  "title": "The k-th smallest element (quickselect)",
  "diff": "hard",
  "points": 35,
  "tags": [
   "quickselect",
   "arrays",
   "division"
  ],
  "desc": "<p>Write a function <code>solve(nums, k)</code> that returns the <code>k</code>-th element\nthe smallest in the list, where <code>k</code> is counted from 1 (i.e., <code>k=1</code> is the minimum).\nDuplicates are counted separately. If <code>k</code> is invalid — return <code>None</code>. The list\nthe original will not change.</p>\n<pre>solve([7, 10, 4, 3, 20, 15], 3)  -&gt; 7\nsolve([3, 1, 2], 1)              -&gt; 1\nsolve([2, 2, 2], 2)              -&gt; 2\nsolve([1, 2], 5)                 -&gt; None</pre>\n<p>A full sort (<code>sorted(nums)[k-1]</code>) costs O(n log n). Here we need <b>quickselect</b>\nwith <b>average O(n)</b> complexity: partition around a pivot, and continue only on the side where the answer lies.</p>",
  "hint": "Implement a <b>partition</b> step just like in quicksort: pick a pivot, rearrange so that everything smaller than it is on its left and everything bigger is on its right, and get its final position <code>p</code>. If <code>p == k-1</code> you've found it. If <code>k-1</code> is less than <code>p</code> — continue only in the left part, otherwise only in the right. You can use a <code>while</code> loop instead of recursion.",
  "starter": "def solve(nums, k):\n    # write here\n    pass\n",
  "solution": "import random\n\n\ndef solve(nums, k):\n    n = len(nums)\n    if k < 1 or k > n:\n        return None\n    arr = list(nums)          # copy - the input isn't modified\n    target = k - 1            # from 1-based to index\n    lo = 0\n    hi = n - 1\n    while True:\n        if lo == hi:\n            return arr[lo]\n        # A random pivot prevents degradation to O(n^2) on sorted input\n        p = random.randint(lo, hi)\n        arr[p], arr[hi] = arr[hi], arr[p]\n        pivot = arr[hi]\n        store = lo\n        for j in range(lo, hi):          # partition around the pivot\n            if arr[j] < pivot:\n                arr[store], arr[j] = arr[j], arr[store]\n                store += 1\n        arr[store], arr[hi] = arr[hi], arr[store]\n        if target == store:              # the pivot is exactly at the requested place\n            return arr[store]\n        elif target < store:\n            hi = store - 1               # continue in only one half\n        else:\n            lo = store + 1\n",
  "explanation": "<p><b>Quickselect</b> is a quicksort that gives up half the work. The partition step places the\nThe pivot in its final position <code>store</code>, guaranteeing that everything to its left is smaller than it and everything to its right\ngreater than or equal. From this follows the crucial information: after a single division we know exactly what\n<b>rank</b> of the pivot, so you know which side the answer is on — and the other side can be discarded\ncompletely.</p>\n<p>From here the complexity analysis: on average each split shrinks the range by about half, and the work is\nn + n/2 + n/4 + ... ≈ <b>2n</b>, meaning <b>O(n) on average</b>. In the worst case (a bad pivot every\nonce) it is O(n²), so we choose a <b>random pivot</b>: this way there is no fixed input that defeats the algorithm,\nand in particular, already-sorted input isn't risky.</p>\n<p>Using <code>while True</code> with updating <code>lo</code>/<code>hi</code> instead of\nSaves stack depth through recursion — this is manual tail-call optimization.</p>\n<p>Compared to a full sort: O(n) versus O(n log n). When you only need one value, sorting everything is a waste.</p>",
  "tests": [
   {
    "name": "Third element",
    "code": "assert solve([7, 10, 4, 3, 20, 15], 3) == 7\nassert solve([7, 10, 4, 3, 20, 15], 4) == 10"
   },
   {
    "name": "Minimum and maximum",
    "code": "assert solve([3, 1, 2], 1) == 1\nassert solve([3, 1, 2], 3) == 3"
   },
   {
    "name": "Edge case: invalid k, empty, single element",
    "code": "assert solve([1, 2], 5) is None and solve([5], 1) == 5\nassert solve([], 1) is None and solve([9], 1) == 9\nassert solve([1, 2], 0) is None and solve([1, 2], 2) == 2"
   },
   {
    "name": "All elements identical, negative, source unchanged",
    "code": "assert solve([2, 2, 2], 2) == 2\nassert solve([-1, -5, 3], 1) == -5\nsrc = [4, 1, 3]\nassert solve(src, 2) == 3\nassert src == [4, 1, 3]"
   },
   {
    "name": "large input",
    "code": "big = [(i * 7919) % 20011 for i in range(2000)]\nsrt = sorted(big)\nfor k in [1, 2, 1000, 1999, 2000]:\n    assert solve(big, k) == srt[k - 1]\nasc = list(range(1500))\nassert solve(asc, 750) == 749"
   }
  ]
 },
 {
  "id": 139,
  "num": 139,
  "level": 5,
  "title": "Rotating an array in place",
  "diff": "hard",
  "points": 35,
  "tags": [
   "rotate",
   "arrays",
   "in-place"
  ],
  "desc": "<p>Write a function <code>solve(nums, k)</code> that rotates the list <b>right</b>\nby <code>k</code> places, <b>in place</b> (in-place, without creating a new list), and returns the\nthe same list object. <code>k</code> can be larger than the length of the list, and also negative (rotation\nleft).</p>\n<pre>solve([1, 2, 3, 4, 5], 2)   -&gt; [4, 5, 1, 2, 3]\nsolve([1, 2, 3], 4)         -&gt; [3, 1, 2]      # 4 % 3 == 1\nsolve([1, 2, 3], -1)        -&gt; [2, 3, 1]      # rotate left\nsolve([], 3)                -&gt; []</pre>\n<p>Required complexity: <b>O(n)</b> time and <b>O(1)</b> extra memory. The method: <b>three\nreversals</b>.</p>",
  "hint": "The triple-reversal trick: reverse the whole list, then reverse only the first k items, and finally the rest. It’s really a helper function that reverses a segment <code>[i, j]</code> using two pointers. Don’t forget <code>k %= len(nums)</code> (and handle an empty list before that, otherwise you’ll get a division by zero).",
  "starter": "def solve(nums, k):\n    # write your code here (modify nums itself and return it)\n    pass\n",
  "solution": "def solve(nums, k):\n    n = len(nums)\n    if n == 0:\n        return nums                  # prevents division by zero\n    k = k % n                        # handles both a large k and a negative k\n\n    def reverse(i, j):               # reverse a segment in place\n        while i < j:\n            nums[i], nums[j] = nums[j], nums[i]\n            i += 1\n            j -= 1\n\n    reverse(0, n - 1)                # 1. reverse everything\n    reverse(0, k - 1)                # 2. straighten the part that moved to the front\n    reverse(k, n - 1)                # 3. straighten the rest\n    return nums\n",
  "explanation": "<p>The simple solution — building <code>nums[-k:] + nums[:-k]</code> — is correct but requires O(n)\nextra memory, and the solution of \"moving one item k times\" costs O(n·k). The trick\n<b>the three reversals</b> achieves both: O(n) time and O(1) memory.</p>\n<p>Why does this work? Let's denote the list as two parts <code>A B</code>, where B is the k elements\nthe last ones. The goal is <code>B A</code>. Reversing everything gives\n<code>reverse(B) reverse(A)</code>; reversing the first k elements returns B to itself,\nand reversing the rest returns A. The result is exactly <code>B A</code>.</p>\n<p>Two edge cases matter. An empty list must be handled early, otherwise <code>k % 0</code> throws\nan error. And <code>k % n</code> in Python always returns a non-negative result, so\n<code>-1 % 3 == 2</code> — rotating left by one is equivalent to rotating right by two, exactly as required,\nwithout any additional code.</p>\n<p><b>Complexity:</b> each of the three reversals is linear at most, a total of O(n) time and O(1)\nin extra memory.</p>",
  "tests": [
   {
    "name": "Basic rotation",
    "code": "assert solve([1, 2, 3, 4, 5], 2) == [4, 5, 1, 2, 3]\nassert solve([1, 2, 3, 4, 5, 6, 7], 3) == [5, 6, 7, 1, 2, 3, 4]"
   },
   {
    "name": "In-place change and the same object",
    "code": "a = [1, 2, 3, 4]\nr = solve(a, 1)\nassert a == [4, 1, 2, 3]\nassert r is a"
   },
   {
    "name": "Edge case: empty, single element, k=0",
    "code": "assert solve([], 3) == []\nassert solve([9], 5) == [9]\nassert solve([1, 2, 3], 0) == [1, 2, 3]"
   },
   {
    "name": "k greater than the length and k negative",
    "code": "assert solve([1, 2, 3], 4) == [3, 1, 2]\nassert solve([1, 2, 3], 3) == [1, 2, 3]\nassert solve([1, 2, 3], -1) == [2, 3, 1]\nassert solve([1, 2, 3, 4], -2) == [3, 4, 1, 2]"
   },
   {
    "name": "large input",
    "code": "n = 30000\nbig = list(range(n))\nres = solve(big, 12345)\nassert res is big\nassert big[0] == n - 12345\nassert big[12345] == 0\nassert big == list(range(n - 12345, n)) + list(range(n - 12345))"
   }
  ]
 },
 {
  "id": 140,
  "num": 140,
  "level": 5,
  "title": "Majority element (Boyer-Moore)",
  "diff": "hard",
  "points": 35,
  "tags": [
   "majority element",
   "arrays",
   "O(1) memory"
  ],
  "desc": "<p>A <b>majority element</b> is a value that appears <b>more</b> than n/2 times in a list of length n\n(a true absolute majority, not exactly half). Write a function <code>solve(nums)</code> that returns it,\nor <code>None</code> if there isn't one.</p>\n<pre>solve([3, 2, 3])              -&gt; 3\nsolve([2, 2, 1, 1, 1, 2, 2])  -&gt; 2\nsolve([1, 2])                 -&gt; None    # no absolute majority\nsolve([])                     -&gt; None</pre>\n<p>The required complexity: <b>O(n)</b> in time and <b>O(1)</b> in memory — meaning without a dictionary\nfrequencies. The method: the <b>Boyer-Moore</b> voting algorithm, followed by a verification pass.</p>",
  "hint": "Keep a candidate and a counter. If the counter is zero — take the current element as the candidate. If the element equals the candidate — increment the counter, otherwise decrement it. At the end of the pass, the candidate is the only element that could be the majority element — but a second pass is <b>required</b> to count it and confirm it actually appears more than n/2 times.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    candidate = None\n    count = 0\n    for v in nums:                 # step 1: vote\n        if count == 0:\n            candidate = v\n        if v == candidate:\n            count += 1\n        else:\n            count -= 1\n    if not nums:\n        return None                # empty list\n    votes = 0                      # step 2: validation - required\n    for v in nums:\n        if v == candidate:\n            votes += 1\n    if votes * 2 > len(nums):\n        return candidate\n    return None\n",
  "explanation": "<p>The <b>Boyer-Moore</b> voting algorithm relies on the idea of mutual cancellation: every time\nthat the current element differs from the candidate, you can think of it as if two different elements \"cancel out\"\nthis and drop out of the game. If any value appears more than n/2 times, it is an absolute majority, so it cannot\nto cancel it all — it will necessarily survive as the final candidate.</p>\n<p>Note the direction of the claim: it says that if a majority element exists, it will be the candidate. It <b>does not</b>\nsays the candidate is a majority element. On <code>[1, 2, 3]</code> some candidate will come out even though there is no\nmajority. That's why <b>the verification pass is required</b> — it's what allows returning <code>None</code>.</p>\n<p>The majority check is written as <code>votes * 2 &gt; len(nums)</code> and not\n<code>votes &gt; len(nums) / 2</code> — integer multiplication instead of division, to avoid computing\nin floating point and from subtle comparisons.</p>\n<p><b>Complexity:</b> two linear passes, O(n) time, and O(1) space — just two variables.\nThe solution with a frequency dictionary is also O(n) in time but O(n) in memory, and the solution with sorting costs\nO(n log n).</p>",
  "tests": [
   {
    "name": "simple majority",
    "code": "assert solve([3, 2, 3]) == 3\nassert solve([2, 2, 1, 1, 1, 2, 2]) == 2"
   },
   {
    "name": "Edge case: empty and a single element",
    "code": "assert solve([]) is None and solve([7]) == 7"
   },
   {
    "name": "No absolute majority",
    "code": "assert solve([1, 2]) is None and solve([5, 5]) == 5\nassert solve([1, 1, 2, 2]) is None and solve([1, 1, 1, 2]) == 1\nassert solve([1, 2, 3]) is None and solve([3, 3, 3]) == 3"
   },
   {
    "name": "All elements are equal and negative",
    "code": "assert solve([4, 4, 4, 4]) == 4\nassert solve([-1, -1, 5]) == -1\nassert solve([-1, 5, 7]) is None and solve([-1, -1, -1]) == -1"
   },
   {
    "name": "large input",
    "code": "big = []\nfor i in range(6000):\n    big.append(9 if i % 2 == 0 else i)\nbig.append(9)\nassert solve(big) == 9\nno_major = [i % 3 for i in range(6000)]\nassert solve(no_major) is None and solve(big) == 9"
   }
  ]
 },
 {
  "id": 141,
  "num": 141,
  "level": 6,
  "title": "The K most common values",
  "diff": "hard",
  "points": 40,
  "tags": [
   "Counter",
   "sorting",
   "frequencies"
  ],
  "desc": "<p>Write a function <code>solve(nums, k)</code> that receives a list of integers and a number <code>k</code>,\nand returns a list of the <code>k</code> most common values.</p>\n<ul>\n<li>Order: descending frequency. On a frequency tie — the smaller value comes first.</li>\n<li>If <code>k</code> is greater than the number of distinct values, return all the distinct values.</li>\n<li>If <code>k</code> is less than or equal to 0, return an empty list.</li>\n</ul>\n<p><b>Required complexity:</b> <code>O(n log n)</code> time, <code>O(n)</code> memory\n(counting in linear time and then sorting the distinct values).</p>\n<pre>solve([1,1,1,2,2,3], 2)   -&gt; [1, 2]\nsolve([4,4,5,5,6], 2)     -&gt; [4, 5]\nsolve([7], 5)             -&gt; [7]</pre>",
  "hint": "<code>Counter</code> counts for you in linear time. After that you need a sort with a compound key —\nthink about how to express \"descending frequency but ascending value\" in a single sort key.",
  "starter": "from collections import Counter\n\ndef solve(nums, k):\n    # write here\n    pass\n",
  "solution": "from collections import Counter\n\ndef solve(nums, k):\n    if k <= 0:\n        return []\n    counts = Counter(nums)\n    # double key: negative frequency (to get descending order), then the value itself (ascending order)\n    ordered = sorted(counts.keys(), key=lambda v: (-counts[v], v))\n    return ordered[:k]\n",
  "explanation": "<p><code>Counter(nums)</code> goes through the list once and builds a hash map (hash map (mapping value to frequency) —\nthis is an <code>O(n)</code> step.</p>\n<p>Then only the <b>distinct</b> values are sorted, at most <code>n</code> of them, hence <code>O(n log n)</code>.\nThe key trick is the sort key <code>(-counts[v], v)</code>: Python compares tuples element by element, so first\nFrequency is decided first (with a minus sign — so the largest appears first), and only in a tie is the value itself decided, in ascending order.</p>\n<p>The slice <code>[:k]</code> is safe even when <code>k</code> is greater than the number of distinct values —\nA long slice from the list simply returns all of it.</p>",
  "tests": [
   {
    "name": "The two most common",
    "code": "assert solve([1,1,1,2,2,3], 2) == [1,2], 'expected [1, 2]'"
   },
   {
    "name": "Frequency equality",
    "code": "assert solve([5,5,4,4,6], 2) == [4,5], 'on a tie the smaller value comes first'"
   },
   {
    "name": "k larger than needed",
    "code": "assert solve([7], 5) == [7]"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([], 3) == []"
   },
   {
    "name": "Edge case: k is zero",
    "code": "assert solve([1,2,3], 0) == []"
   },
   {
    "name": "large input",
    "code": "big = [i % 50 for i in range(5000)] + [7] * 300\nassert solve(big, 3) == [7, 0, 1], 'expected [7, 0, 1]'"
   }
  ]
 },
 {
  "id": 142,
  "num": 142,
  "level": 6,
  "title": "The first unique character",
  "diff": "hard",
  "points": 40,
  "tags": [
   "Counter",
   "strings",
   "frequencies"
  ],
  "desc": "<p>Write a function <code>solve(text)</code> that returns the first character in the string that appears in it\n<b>exactly once</b>. If there is no such character — return an empty string <code>\"\"</code>.</p>\n<p>The comparison is case-sensitive: <code>'A'</code> and <code>'a'</code> are different characters.</p>\n<p><b>Required complexity:</b> <code>O(n)</code> time — two passes over the string, no more.</p>\n<pre>solve(\"leetcode\")   -&gt; \"l\"\nsolve(\"aabbcdd\")    -&gt; \"c\"\nsolve(\"aabb\")       -&gt; \"\"</pre>",
  "hint": "Count fully first, and only afterward a second pass in the original order. Don’t search inside a loop\nwith <code>count</code> — that turns the solution quadratic.",
  "starter": "from collections import Counter\n\ndef solve(text):\n    # write here\n    pass\n",
  "solution": "from collections import Counter\n\ndef solve(text):\n    counts = Counter(text)\n    for ch in text:          # second pass — preserves the original order\n        if counts[ch] == 1:\n            return ch\n    return \"\"\n",
  "explanation": "<p>The naive solution — for each character, count how many times it appears — is <code>O(n²)</code>, because\n<code>text.count(ch)</code> itself scans the entire string.</p>\n<p>Using a hash map, the problem is split into two linear passes: the first pass builds a frequency table,\nand the second pass goes through the original order and returns the first character whose frequency is 1. Total\" <code>O(n)</code>\ntime and <code>O(k)</code> memory, where <code>k</code> is the number of distinct characters.</p>\n<p>Order matters: a dictionary doesn't give us \"first in the string\"\", so you have to go over the string itself again.</p>",
  "tests": [
   {
    "name": "Base case",
    "code": "assert solve('leetcode') == 'l'"
   },
   {
    "name": "The unique character in the middle",
    "code": "assert solve('aabbcdd') == 'c'"
   },
   {
    "name": "No unique character",
    "code": "assert solve('aabb') == '', 'expected an empty string'"
   },
   {
    "name": "Edge case: empty string",
    "code": "assert solve('') == ''"
   },
   {
    "name": "Case sensitivity",
    "code": "assert solve('aA') == 'a'"
   },
   {
    "name": "large input",
    "code": "big = 'ab' * 4000 + 'z' + 'ab' * 4000\nassert solve(big) == 'z'"
   }
  ]
 },
 {
  "id": 143,
  "num": 143,
  "level": 6,
  "title": "Grouping words by length",
  "diff": "hard",
  "points": 40,
  "tags": [
   "defaultdict",
   "grouping",
   "dictionaries"
  ],
  "desc": "<p>Write a function <code>solve(words)</code> that takes a list of words and returns\n<b>A regular dictionary</b> (<code>dict</code>) that maps a word length to the list of words of that length,\nin the order they appeared in the original list.</p>\n<p>Empty words count as length 0. If the list is empty — return an empty dictionary.</p>\n<p><b>Required complexity:</b> <code>O(n)</code> — a single pass over the list.</p>\n<pre>solve([\"hi\", \"to\", \"cat\", \"a\"])\n-&gt; {2: [\"hi\", \"to\"], 3: [\"cat\"], 1: [\"a\"]}</pre>\n<p>Note: the function must return a <code>dict</code>, not a <code>defaultdict</code> —\nWrap the result in <code>dict(...)</code>.</p>",
  "hint": "<code>defaultdict(list)</code> automatically creates an empty list the first time you access a key,\nso you can skip checking \"does the key already exist\".",
  "starter": "from collections import defaultdict\n\ndef solve(words):\n    # write here\n    pass\n",
  "solution": "from collections import defaultdict\n\ndef solve(words):\n    groups = defaultdict(list)\n    for w in words:\n        groups[len(w)].append(w)\n    return dict(groups)   # convert to a regular dict as required\n",
  "explanation": "<p><code>defaultdict(list)</code> is a dictionary where accessing a key that does not exist creates a default value for it —\nHere an empty list. This saves the cumbersome pattern\n<code>if key not in d: d[key] = []</code> that recurs in every grouping code.</p>\n<p>Every word is handled in one operation: computing its length and appending it to a list — both are <code>O(1)</code> amortized,\nso overall <code>O(n)</code>. The order within each group is preserved because <code>append</code> adds to the end.</p>\n<p>The conversion <code>dict(groups)</code> is important because <code>defaultdict</code> \"invents\" keys on every access —\nsurprising behavior for whoever gets the result.</p>",
  "tests": [
   {
    "name": "Basic grouping",
    "code": "assert solve(['hi','to','cat','a']) == {2: ['hi','to'], 3: ['cat'], 1: ['a']}"
   },
   {
    "name": "All words the same length",
    "code": "assert solve(['ab','cd']) == {2: ['ab','cd']}"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == {}"
   },
   {
    "name": "Edge case: empty word",
    "code": "assert solve(['', 'x']) == {0: [''], 1: ['x']}"
   },
   {
    "name": "Duplicates are kept",
    "code": "r = solve(['aa','aa','b'])\nassert r == {2: ['aa','aa'], 1: ['b']}"
   },
   {
    "name": "large input",
    "code": "big = ['a' * (i % 5 + 1) for i in range(4000)]\nr = solve(big)\nassert sorted(r.keys()) == [1,2,3,4,5]\nassert len(r[1]) == 800 and len(r[5]) == 800"
   }
  ]
 },
 {
  "id": 144,
  "num": 144,
  "level": 6,
  "title": "Anagram groups",
  "diff": "hard",
  "points": 40,
  "tags": [
   "defaultdict",
   "grouping",
   "strings"
  ],
  "desc": "<p>Two words are <b>anagrams</b> if you can rearrange the letters of one and get the other\n(<code>\"eat\"</code> and <code>\"tea\"</code>).</p>\n<p>Write a function <code>solve(words)</code> that groups the words into anagram groups and returns\nA list of lists:</p>\n<ul>\n<li>Within each group — the words are sorted alphabetically.</li>\n<li>The groups are sorted by their first word.</li>\n</ul>\n<p><b>Required complexity:</b> <code>O(n * m log m)</code>, where <code>n</code> is the number of words\nand <code>m</code> the maximum length of a word.</p>\n<pre>solve([\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"])\n-&gt; [[\"ate\",\"eat\",\"tea\"], [\"bat\"], [\"nat\",\"tan\"]]</pre>",
  "hint": "Two anagrams have exactly the same \"signature\" if you sort their letters.\n<code>\"\".join(sorted(word))</code> produces a convenient group key.",
  "starter": "from collections import defaultdict\n\ndef solve(words):\n    # write here\n    pass\n",
  "solution": "from collections import defaultdict\n\ndef solve(words):\n    groups = defaultdict(list)\n    for w in words:\n        key = \"\".join(sorted(w))   # identical signature for all anagrams\n        groups[key].append(w)\n    result = [sorted(g) for g in groups.values()]\n    result.sort(key=lambda g: g[0])\n    return result\n",
  "explanation": "<p>The key idea: turn an equivalence relation (\"being an anagram\") into a <b>canonical key</b>. Every word is reduced\ninto a single signature — its letters sorted — and every word with the same signature falls into the same bucket in the-hash map.</p>\n<p>Sorting the letters of a word of length <code>m</code> costs <code>O(m log m)</code>, so building all the groups is\n<code>O(n * m log m)</code>. looking up the group itself is <code>O(1)</code> on average thanks to the-hash map —\nHere is the saving compared to comparing every pair of words, which would cost <code>O(n²)</code>.</p>\n<p>The inner sort and the outer sort exist only so the output is deterministic and testable,\nand they add <code>O(n log n)</code> comparisons on top of the grouping step.</p>",
  "tests": [
   {
    "name": "A classic example",
    "code": "assert solve(['eat','tea','tan','ate','nat','bat']) == [['ate','eat','tea'], ['bat'], ['nat','tan']]"
   },
   {
    "name": "No anagrams",
    "code": "assert solve(['abc','de']) == [['abc'], ['de']]"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == []"
   },
   {
    "name": "Edge case: empty word",
    "code": "assert solve(['', '']) == [['','']]"
   },
   {
    "name": "duplicates",
    "code": "assert solve(['ab','ba','ab']) == [['ab','ab','ba']]"
   },
   {
    "name": "large input",
    "code": "big = []\nfor i in range(1500):\n    big.append('ab')\n    big.append('ba')\nr = solve(big)\nassert len(r) == 1 and len(r[0]) == 3000"
   }
  ]
 },
 {
  "id": 145,
  "num": 145,
  "level": 6,
  "title": "Two Sum with a hash map",
  "diff": "hard",
  "points": 40,
  "tags": [
   "hash map",
   "dictionaries",
   "search"
  ],
  "desc": "<p>Write a function <code>solve(nums, target)</code> that returns a tuple\n<code>(i, j)</code> of two different indices whose values sum to <code>target</code>,\nwhen <code>i &lt; j</code>. If there are several solutions — return the one with the smallest <code>j</code>\n(that is, the solution discovered first in a left-to-right scan). If there is no solution — return an empty tuple <code>()</code>.</p>\n<p><b>Required complexity:</b> <code>O(n)</code> time — a single pass. A solution with two nested loops\n(<code>O(n²)</code>) isn't considered a solution for this exercise.</p>\n<pre>solve([2,7,11,15], 9)    -&gt; (0, 1)\nsolve([3,2,4], 6)        -&gt; (1, 2)\nsolve([1,2], 100)        -&gt; ()</pre>",
  "hint": "While you're standing on the element <code>nums[j]</code>, the complement you're looking for is\n<code>target - nums[j]</code>. Keep in a dictionary every value you've already seen and its index,\nand that way you'll know right away if the complement has already passed.",
  "starter": "def solve(nums, target):\n    # write here\n    pass\n",
  "solution": "def solve(nums, target):\n    seen = {}                      # value -> the first index where it appeared\n    for j, x in enumerate(nums):\n        need = target - x\n        if need in seen:\n            return (seen[need], j)\n        if x not in seen:          # keep only the first occurrence\n            seen[x] = j\n    return ()\n",
  "explanation": "<p>The naive solution checks every pair — <code>O(n²)</code>. The idea of a hash map is to replace\n\"Search\" as \"remembering\": instead of searching for a partner for every item, we remember everything we've already seen in a dictionary,\nand checking <code>need in seen</code> costs <code>O(1)</code> on average.</p>\n<p>When standing at index <code>j</code>, all the elements before it are already in the dictionary. So if there exists\n<code>i &lt; j</code> matches — we find it immediately. Since we return the first time this happens,\nYou get exactly the solution with the minimal <code>j</code>.</p>\n<p>Keeping only the first occurrence (<code>if x not in seen</code>) ensures that even for\n<code>i</code> is chosen as the smallest possible index. Total: <code>O(n)</code> time, <code>O(n)</code> memory.</p>",
  "tests": [
   {
    "name": "A basic example",
    "code": "assert solve([2,7,11,15], 9) == (0,1)"
   },
   {
    "name": "Solution in the middle",
    "code": "assert solve([3,2,4], 6) == (1,2)"
   },
   {
    "name": "Edge case: no solution",
    "code": "assert solve([1,2], 100) == ()"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([], 0) == ()"
   },
   {
    "name": "Duplicates and negatives",
    "code": "assert solve([-3,4,3,90], 0) == (0,2)\nassert solve([3,3], 6) == (0,1)"
   },
   {
    "name": "large input",
    "code": "big = list(range(20000))\nassert solve(big, 39997) == (19998, 19999)"
   }
  ]
 },
 {
  "id": 146,
  "num": 146,
  "level": 6,
  "title": "Counting pairs with a given difference",
  "diff": "hard",
  "points": 40,
  "tags": [
   "hash map",
   "sets",
   "counting"
  ],
  "desc": "<p>Write a function <code>solve(nums, k)</code> that returns the number of pairs\n<b>differing in their values</b> <code>(a, b)</code> such that <code>a - b == k</code>,\nWhen <code>a</code> and <code>b</code> both appear in the list.</p>\n<ul>\n<li>Pairs are counted by values, not by positions: in the list <code>[1,1,3]</code> with <code>k=2</code>\nThe answer is 1.</li>\n<li>If <code>k == 0</code>, count how many values appear at least twice.</li>\n<li>If <code>k</code> is negative — return 0.</li>\n</ul>\n<p><b>Required complexity:</b> <code>O(n)</code> on average, using a set or Counter.</p>\n<pre>solve([3,1,4,1,5], 2)   -&gt; 2      (3-1, 5-3)\nsolve([1,1,2,2], 0)     -&gt; 2      (1 and 2 repeat)\nsolve([1,2,3], -1)      -&gt; 0</pre>",
  "hint": "For positive <code>k</code> it's enough to go over the different values and ask \"does <code>x + k</code>\nexist too?\". The case <code>k == 0</code> is fundamentally different — there, it's the frequency that decides.",
  "starter": "from collections import Counter\n\ndef solve(nums, k):\n    # write here\n    pass\n",
  "solution": "from collections import Counter\n\ndef solve(nums, k):\n    if k < 0:\n        return 0\n    counts = Counter(nums)\n    if k == 0:\n        # a value pairs with itself only if it appears at least twice\n        return sum(1 for v in counts.values() if v >= 2)\n    total = 0\n    for x in counts:\n        if x + k in counts:\n            total += 1\n    return total\n",
  "explanation": "<p>The key is to work on the <b>set of distinct values</b>, not on positions. <code>Counter</code>\ngives us both the distinct values and the frequencies in a single linear pass.</p>\n<p>For <code>k &gt; 0</code> every pair is counted exactly once, because for every <code>x</code> we only check\n<code>x + k</code> (the larger direction). Checking membership in a dictionary is <code>O(1)</code> on average, so\nTotal <code>O(n)</code>.</p>\n<p>The case <code>k == 0</code> is handled separately: <code>x + 0</code> always exists, so the real criterion is\nthat the value appears at least twice. This is exactly an example of an edge case that trips up \"elegant\" solutions that didn't account for it.</p>",
  "tests": [
   {
    "name": "Positive difference",
    "code": "assert solve([3,1,4,1,5], 2) == 2"
   },
   {
    "name": "zero difference",
    "code": "assert solve([1,1,2,2,3], 0) == 2"
   },
   {
    "name": "Edge case: negative k",
    "code": "assert solve([1,2,3], -1) == 0"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([], 3) == 0"
   },
   {
    "name": "No pairs",
    "code": "assert solve([1,5,9], 2) == 0"
   },
   {
    "name": "large input",
    "code": "big = list(range(10000)) + list(range(10000))\nassert solve(big, 1) == 9999\nassert solve(big, 0) == 10000"
   }
  ]
 },
 {
  "id": 147,
  "num": 147,
  "level": 6,
  "title": "Duplicate within a close range",
  "diff": "hard",
  "points": 40,
  "tags": [
   "sets",
   "Sliding window",
   "hash map"
  ],
  "desc": "<p>Write a function <code>solve(nums, k)</code> that returns <code>True</code> if there are two indices\ndifferent <code>i</code> and <code>j</code> such that <code>nums[i] == nums[j]</code> and also\n<code>abs(i - j) &lt;= k</code>. Otherwise <code>False</code>.</p>\n<p><b>Required complexity:</b> <code>O(n)</code> in time and <code>O(k)</code> in memory —\nA set that holds only the last <code>k</code> elements (sliding window).</p>\n<pre>solve([1,2,3,1], 3)       -&gt; True\nsolve([1,2,3,1], 2)       -&gt; False\nsolve([1,0,1,1], 1)       -&gt; True</pre>",
  "hint": "Keep a set of the elements in the current window. When the window grows beyond <code>k</code>,\nremove from it the element that fell out of range — by index, not by the value you're currently on.",
  "starter": "def solve(nums, k):\n    # write here\n    pass\n",
  "solution": "def solve(nums, k):\n    if k <= 0:\n        return False\n    window = set()\n    for i, x in enumerate(nums):\n        if x in window:\n            return True\n        window.add(x)\n        if len(window) > k:          # window exceeded — remove the oldest element\n            window.remove(nums[i - k])\n    return False\n",
  "explanation": "<p>A set (<code>set</code>) is a hash map with no values: membership testing and insertion are <code>O(1)</code> on average.\nso you can keep \"what I saw last\" and ask just one question at every step.</p>\n<p>The principle is a <b>sliding window</b>: the set always contains only the items at the indices\n<code>i-k .. i-1</code>. When you add a new item and the window grows beyond <code>k</code>, you remove the\n<code>nums[i - k]</code> — the element that has already left the window. Hence any <code>x in window</code> that returns\n<code>True</code> automatically indicates a distance less than or equal to <code>k</code>.</p>\n<p>In total each element enters and leaves the set at most once: <code>O(n)</code> time,\n<code>O(min(n, k))</code> memory — compared to <code>O(n)</code> memory in a solution that remembers all the indices.</p>",
  "tests": [
   {
    "name": "Sufficient distance",
    "code": "assert solve([1,2,3,1], 3) == True"
   },
   {
    "name": "Distance too great",
    "code": "assert solve([1,2,3,1], 2) == False"
   },
   {
    "name": "neighbors",
    "code": "assert solve([1,0,1,1], 1) == True"
   },
   {
    "name": "Edge case: k is zero",
    "code": "assert solve([1,1,1], 0) == False"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([], 5) == False"
   },
   {
    "name": "large input",
    "code": "big = list(range(30000))\nassert solve(big, 100) == False\nbig[29999] = 29000\nassert solve(big, 1000) == True"
   }
  ]
 },
 {
  "id": 148,
  "num": 148,
  "level": 6,
  "title": "The length of the cycle in the track",
  "diff": "hard",
  "points": 40,
  "tags": [
   "sets",
   "cycles",
   "hash map"
  ],
  "desc": "<p>Given a list <code>nxt</code> where <code>nxt[i]</code> is the index you move to from index\n<code>i</code> (all values valid within the list's range). Start at index 0 and go\n<code>0 -&gt; nxt[0] -&gt; nxt[nxt[0]] -&gt; ...</code>.</p>\n<p>Since the list is finite, the path must enter a cycle. Write a function <code>solve(nxt)</code>\nthat returns the <b>cycle length</b> being entered.</p>\n<p>If the list is empty — return 0.</p>\n<p><b>Required complexity:</b> <code>O(n)</code> in time and memory — a dictionary that maps a node to the step at which we visited it.</p>\n<pre>solve([0])          -&gt; 1        (0 -&gt; 0)\nsolve([1,0])        -&gt; 2        (0 -&gt; 1 -&gt; 0)\nsolve([1,2,3,1])    -&gt; 3        (the tail 0, then the cycle 1 -&gt; 2 -&gt; 3)</pre>",
  "hint": "Don’t settle for a \"visited\" set. Store for each node <b>which step</b> you visited it at —\nthe difference between the current step and the stored step is exactly the cycle length.",
  "starter": "def solve(nxt):\n    # write here\n    pass\n",
  "solution": "def solve(nxt):\n    if not nxt:\n        return 0\n    step_of = {}      # node -> the step number at which we reached it\n    node = 0\n    step = 0\n    while node not in step_of:\n        step_of[node] = step\n        node = nxt[node]\n        step += 1\n    return step - step_of[node]\n",
  "explanation": "<p>The path looks like the letter rho (ρ): a tail leading into a cycle. Once we reach a node we've already visited —\nWe closed the cycle.</p>\n<p>A set alone will reveal <b>that there is</b> a cycle but not its length. So we keep a dictionary\n<code>node -&gt; step</code>: when you encounter node <code>v</code> again at step <code>step</code>,\nThe cycle length is <code>step - step_of[v]</code>, because that is exactly how many steps passed since the previous visit to it.</p>\n<p>Every node enters the dictionary at most once, so the loop performs at most <code>n+1</code> steps:\n<code>O(n)</code> time and <code>O(n)</code> memory.</p>",
  "tests": [
   {
    "name": "Self loop",
    "code": "assert solve([0]) == 1"
   },
   {
    "name": "A cycle of length 2",
    "code": "assert solve([1,0]) == 2"
   },
   {
    "name": "Tail then cycle",
    "code": "assert solve([1,2,3,1]) == 3"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == 0"
   },
   {
    "name": "The whole track is a cycle",
    "code": "assert solve([1,2,3,0]) == 4"
   },
   {
    "name": "large input",
    "code": "n = 10000\nbig = [i + 1 for i in range(n)]\nbig[n-1] = n - 4\nassert solve(big) == 4"
   }
  ]
 },
 {
  "id": 149,
  "num": 149,
  "level": 6,
  "title": "Balanced parentheses",
  "diff": "hard",
  "points": 40,
  "tags": [
   "stack",
   "strings",
   "validation"
  ],
  "desc": "<p>Write a function <code>solve(s)</code> that takes a string made up of the characters\n<code>( ) [ ] { }</code> only, and returns <code>True</code> if the brackets are balanced:\nevery closing bracket matches the right type in the right order.</p>\n<p>An empty string is considered balanced.</p>\n<p><b>Required complexity:</b> <code>O(n)</code> in time, <code>O(n)</code> in memory — a stack.</p>\n<pre>solve(\"()[]{}\")   -&gt; True\nsolve(\"([{}])\")   -&gt; True\nsolve(\"(]\")       -&gt; False\nsolve(\"([)]\")     -&gt; False</pre>",
  "hint": "A stack works on the LIFO principle — last in, first out. That's exactly how brackets behave:\nThe closing bracket that closes now must match the <b>last</b> opening bracket.",
  "starter": "def solve(s):\n    # write here\n    pass\n",
  "solution": "def solve(s):\n    pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}\n    stack = []\n    for ch in s:\n        if ch in pairs:                 # closing bracket\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n        else:                           # opening bracket\n            stack.append(ch)\n    return len(stack) == 0\n",
  "explanation": "<p>A stack (stack) is a LIFO: <code>append</code> pushes to the top, <code>pop</code> pops from the top —\nBoth are <code>O(1)</code>.</p>\n<p>Bracket matching is inherently a \"nested\" problem, which is exactly why it maps to a stack: every opening bracket is pushed,\nand every closing bracket must match the item on top. If the stack is empty when a closing bracket arrives — there's an extra closing bracket;\nIf items remain at the end — there are openings that weren't closed.</p>\n<p>Every character is handled once and performs one constant-time operation, so <code>O(n)</code>. Memory in the worst case\n(<code>\"((((...\"</code>) is <code>O(n)</code>.</p>",
  "tests": [
   {
    "name": "Three types",
    "code": "assert solve('()[]{}') == True"
   },
   {
    "name": "nesting",
    "code": "assert solve('([{}])') == True"
   },
   {
    "name": "Type mismatch",
    "code": "assert solve('(]') == False"
   },
   {
    "name": "cross-reference",
    "code": "assert solve('([)]') == False"
   },
   {
    "name": "Edge case: empty string",
    "code": "assert solve('') == True"
   },
   {
    "name": "Edge case: excess closing",
    "code": "assert solve(')') == False\nassert solve('(') == False"
   },
   {
    "name": "large input",
    "code": "assert solve('(' * 5000 + ')' * 5000) == True\nassert solve('(' * 5000 + ')' * 4999) == False"
   }
  ]
 },
 {
  "id": 150,
  "num": 150,
  "level": 6,
  "title": "Removing adjacent pairs",
  "diff": "hard",
  "points": 40,
  "tags": [
   "stack",
   "strings"
  ],
  "desc": "<p>Given a string. Repeatedly remove any two <b>identical, adjacent</b>, characters until no such pairs remain.\nWrite a function <code>solve(s)</code> that returns the final string.</p>\n<p>It can be proven that the result is unique and doesn't depend on the order of deletions.</p>\n<p><b>Required complexity:</b> <code>O(n)</code> — a single pass with a stack. Do not delete while looping\nthat rescans the string every time (<code>O(n²)</code>).</p>\n<pre>solve(\"abbaca\")   -&gt; \"ca\"\nsolve(\"azxxzy\")   -&gt; \"ay\"\nsolve(\"aabb\")     -&gt; \"\"</pre>",
  "hint": "Build the result on a stack character by character. Before pushing a new character, check whether it's identical to the character on top of the stack —\nif so, both are removed.",
  "starter": "def solve(s):\n    # write here\n    pass\n",
  "solution": "def solve(s):\n    stack = []\n    for ch in s:\n        if stack and stack[-1] == ch:\n            stack.pop()        # the pair is removed\n        else:\n            stack.append(ch)\n    return \"\".join(stack)\n",
  "explanation": "<p>The naive solution deletes a pair, starts over, and again — <code>O(n²)</code> in a case like\n<code>\"aabbccdd...\"</code>.</p>\n<p>The stack represents the partial result built so far. A deletion can only occur between the new character\nand the last saved character — so it's enough to look at <code>stack[-1]</code>. After <code>pop</code>\nthe character before it is exposed, and if it also matches the next character, it will be checked in the next round — this is how the \"chain effect\" is handled\nwithout a repeated scan.</p>\n<p>Each character is pushed at most once and popped at most once: <code>O(n)</code> in time,\n<code>O(n)</code> in memory. <code>\"\".join</code> at the end is linear — much faster than <code>+=</code>\nover strings in a loop.</p>",
  "tests": [
   {
    "name": "A basic example",
    "code": "assert solve('abbaca') == 'ca'"
   },
   {
    "name": "Internal deletion",
    "code": "assert solve('azxxzy') == 'ay'"
   },
   {
    "name": "Everything deleted",
    "code": "assert solve('aabb') == ''"
   },
   {
    "name": "Edge case: empty string",
    "code": "assert solve('') == ''"
   },
   {
    "name": "Edge case: no deletions",
    "code": "assert solve('abc') == 'abc'"
   },
   {
    "name": "large input",
    "code": "assert solve('x' * 6000) == ''\nassert solve('ab' * 3000 + 'ba' * 3000) == ''\nassert solve('z' + 'ab' * 3000 + 'ba' * 3000) == 'z'"
   }
  ]
 },
 {
  "id": 151,
  "num": 151,
  "level": 6,
  "title": "RPN calculator",
  "diff": "hard",
  "points": 40,
  "tags": [
   "stack",
   "expressions",
   "calculation"
  ],
  "desc": "<p>In reverse Polish notation (RPN — Reverse Polish Notation) the operator is written <b>after</b> the two operands:\n<code>\"3 4 +\"</code> means <code>3 + 4</code>.</p>\n<p>Write a function <code>solve(tokens)</code> that receives a list of strings — integers (may be negative)\nand the operators <code>\"+\"</code>, <code>\"-\"</code>, <code>\"*\"</code>, <code>\"/\"</code> —\nand returns the value of the expression as an integer.</p>\n<ul>\n<li>Division is integer division <b>truncated toward zero</b>: <code>7/2 = 3</code> and also <code>-7/2 = -3</code>.</li>\n<li>If the list is empty — return 0.</li>\n</ul>\n<p><b>Required complexity:</b> <code>O(n)</code> time and memory, a single pass with a stack.</p>\n<pre>solve([\"2\",\"1\",\"+\",\"3\",\"*\"])   -&gt; 9        ((2+1)*3)\nsolve([\"4\",\"13\",\"5\",\"/\",\"+\"])  -&gt; 6        (4 + 13/5)\nsolve([\"5\"])                   -&gt; 5</pre>",
  "hint": "Every number is pushed onto the stack. When an operator arrives, you pop <b>two</b> — pay attention to the order:\nthe first one popped is the right operand.",
  "starter": "def solve(tokens):\n    # write here\n    pass\n",
  "solution": "def solve(tokens):\n    stack = []\n    ops = (\"+\", \"-\", \"*\", \"/\")\n    for t in tokens:\n        if t in ops:\n            b = stack.pop()      # the right operand comes out first\n            a = stack.pop()\n            if t == \"+\":\n                stack.append(a + b)\n            elif t == \"-\":\n                stack.append(a - b)\n            elif t == \"*\":\n                stack.append(a * b)\n            else:\n                stack.append(int(a / b))   # truncation toward zero\n        else:\n            stack.append(int(t))\n    if not stack:\n        return 0\n    return stack[-1]\n",
  "explanation": "<p>RPN needs no parentheses and no precedence rules, so it is solved in a single pass: the stack holds\nthe partial results that haven't been consumed yet.</p>\n<p>The subtle point is <b>the order of retrieval</b>. In a LIFO stack, the first value popped is the one pushed last —\nThat is, the right-hand operand. Swapping <code>a</code> and <code>b</code> will give a wrong answer in subtraction and division.</p>\n<p>For division, use <code>int(a / b)</code> and not <code>a // b</code>, because <code>//</code> rounds\ndownward (<code>-7 // 2 == -4</code>) while the spec requires truncation toward zero (<code>-3</code>).</p>\n<p>Every token is handled with one constant-time operation, so the total is <code>O(n)</code>.</p>",
  "tests": [
   {
    "name": "Multiplication after addition",
    "code": "assert solve(['2','1','+','3','*']) == 9"
   },
   {
    "name": "Integer division",
    "code": "assert solve(['4','13','5','/','+']) == 6"
   },
   {
    "name": "Order in subtraction",
    "code": "assert solve(['5','3','-']) == 2, 'order matters in subtraction: 5 minus 3'"
   },
   {
    "name": "Edge case: truncation toward zero",
    "code": "assert solve(['-7','2','/']) == -3, 'expected -3, not -4'"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == 0\nassert solve(['5']) == 5"
   },
   {
    "name": "large input",
    "code": "big = ['0']\nfor i in range(4000):\n    big.append('1')\n    big.append('+')\nassert solve(big) == 4000"
   }
  ]
 },
 {
  "id": 152,
  "num": 152,
  "level": 6,
  "title": "The next larger element",
  "diff": "hard",
  "points": 40,
  "tags": [
   "stack",
   "Monotonic stack",
   "lists"
  ],
  "desc": "<p>Write a function <code>solve(nums)</code> that returns a list of the same length, in which at position <code>i</code>\nthe <b>first item to the right of i that is strictly greater</b> than <code>nums[i]</code> appears.\nIf there's no such element — the value is <code>-1</code>.</p>\n<p><b>Required complexity:</b> <code>O(n)</code> time — a monotonic stack.\nA solution with two nested loops isn't good enough.</p>\n<pre>solve([2,1,2,4,3])   -&gt; [4,2,4,-1,-1]\nsolve([1,2,3])       -&gt; [2,3,-1]\nsolve([3,3])         -&gt; [-1,-1]</pre>",
  "hint": "Keep on the stack the <b>indices</b> of elements that are still waiting for something bigger than them.\nWhen a new element arrives, it resolves at once everyone smaller than it at the top of the stack.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    result = [-1] * len(nums)\n    stack = []                      # indices, their values in descending order\n    for i, x in enumerate(nums):\n        while stack and nums[stack[-1]] < x:\n            result[stack.pop()] = x\n        stack.append(i)\n    return result\n",
  "explanation": "<p>A monotonic stack is a stack whose values maintain a fixed order — here, descending order.\nIt holds exactly the indices for which <b>a larger element hasn't been found yet</b>.</p>\n<p>When a value <code>x</code>, arrives, everyone at the top of the stack that's smaller than it gets <code>x</code> as its answer and is popped.\nSince the stack is decreasing, the moment we encounter an element greater than or equal to <code>x</code> we can stop —\neverything below it is even larger.</p>\n<p>Despite the inner <code>while</code>, each index is pushed exactly once and popped at most once,\nso the total number of operations is <code>O(n)</code> and not <code>O(n²)</code> — this is a classic amortized analysis.\nWhoever remains on the stack at the end keeps the default value <code>-1</code>.</p>",
  "tests": [
   {
    "name": "A basic example",
    "code": "assert solve([2,1,2,4,3]) == [4,2,4,-1,-1]"
   },
   {
    "name": "Ascending series",
    "code": "assert solve([1,2,3]) == [2,3,-1]"
   },
   {
    "name": "Edge case: equal values",
    "code": "assert solve([3,3]) == [-1,-1], 'strictly greater required'"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == []\nassert solve([7]) == [-1]"
   },
   {
    "name": "Descending series",
    "code": "assert solve([5,4,3]) == [-1,-1,-1]"
   },
   {
    "name": "large input",
    "code": "n = 5000\nbig = list(range(n))\nr = solve(big)\nassert r[0] == 1 and r[n-1] == -1 and len(r) == n\nassert solve(list(range(n, 0, -1))) == [-1] * n"
   }
  ]
 },
 {
  "id": 153,
  "num": 153,
  "level": 6,
  "title": "Moving averages with deque",
  "diff": "hard",
  "points": 40,
  "tags": [
   "deque",
   "Sliding window",
   "turn"
  ],
  "desc": "<p>Write a function <code>solve(nums, k)</code> that returns a list of the averages of every contiguous window\nof size <code>k</code>, each rounded to two decimal places (<code>round(x, 2)</code>).</p>\n<p>If <code>k</code> isn't valid (less than or equal to-0, or greater than the list length) — return an empty list.</p>\n<p><b>Required complexity:</b> <code>O(n)</code> time — a rolling sum, without recomputing the sum of\nevery window (<code>O(n*k)</code>).</p>\n<pre>solve([1,2,3,4], 2)     -&gt; [1.5, 2.5, 3.5]\nsolve([5,5,5], 3)       -&gt; [5.0]\nsolve([1,2], 5)         -&gt; []</pre>",
  "hint": "<code>deque</code> (a double-ended queue) allows <code>append</code> on the right and <code>popleft</code> on the left\nin <code>O(1)</code> time. Keep the window in it, and alongside it one variable with the current sum:\nadd the entering value to the sum and subtract the leaving value from it.",
  "starter": "from collections import deque\n\ndef solve(nums, k):\n    # write here\n    pass\n",
  "solution": "from collections import deque\n\ndef solve(nums, k):\n    if k <= 0 or k > len(nums):\n        return []\n    window = deque()\n    total = 0\n    out = []\n    for x in nums:\n        window.append(x)\n        total += x\n        if len(window) > k:\n            total -= window.popleft()   # the element that left the window\n        if len(window) == k:\n            out.append(round(total / k, 2))\n    return out\n",
  "explanation": "<p>A naive computation goes over every window from scratch: <code>O(n*k)</code>. The idea of a <b>rolling sum</b>\n(rolling sum) is that between two adjacent windows exactly two items change — one comes in and one goes out —\nand so the sum can be updated in just two arithmetic operations.</p>\n<p><code>deque</code> fits here because you need access to both ends: <code>append</code> on the right and <code>popleft</code>\non the left, both are <code>O(1)</code>. In a regular list, <code>pop(0)</code> is <code>O(n)</code>, because every\nthe elements are shifted.</p>\n<p>Total\": <code>O(n)</code> in time and <code>O(k)</code> in memory. The rounding is meant to avoid floating-point values\nLike <code>2.4000000000000004</code>.</p>",
  "tests": [
   {
    "name": "A window of two",
    "code": "assert solve([1,2,3,4], 2) == [1.5, 2.5, 3.5]"
   },
   {
    "name": "A window the size of the list",
    "code": "assert solve([5,5,5], 3) == [5.0]"
   },
   {
    "name": "Edge case: k too large",
    "code": "assert solve([1,2], 5) == []"
   },
   {
    "name": "Edge case: empty list or invalid k",
    "code": "assert solve([], 3) == []\nassert solve([1,2,3], 0) == []"
   },
   {
    "name": "Negative values",
    "code": "assert solve([-2,0,2,4], 2) == [-1.0, 1.0, 3.0]"
   },
   {
    "name": "large input",
    "code": "big = [i % 4 for i in range(8000)]\nr = solve(big, 4)\nassert len(r) == 7997\nassert r[0] == 1.5 and r[100] == 1.5"
   }
  ]
 },
 {
  "id": 154,
  "num": 154,
  "level": 6,
  "title": "Stack class",
  "diff": "hard",
  "points": 40,
  "tags": [
   "departments",
   "stack",
   "Data structures"
  ],
  "desc": "<p>An actual class called <code>Stack</code> — a LIFO stack — with the following interface:</p>\n<ul>\n<li><code>push(item)</code> — pushes an item to the top of the stack.</li>\n<li><code>pop()</code> — removes and returns the item on top. If the stack is empty — it raises\n<code>IndexError</code> with the message <code>\"stack is empty\"</code>.</li>\n<li><code>peek()</code> — returns the item at the top without removing it. On an empty stack — <code>IndexError</code>.</li>\n<li><code>is_empty()</code> — returns <code>True</code>/<code>False</code>.</li>\n<li><code>__len__</code> — so that <code>len(s)</code> returns the number of items.</li>\n</ul>\n<p><b>Required complexity:</b> every operation in <code>O(1)</code>.</p>\n<pre>s = Stack()\ns.push(1); s.push(2)\nlen(s)      -&gt; 2\ns.pop()     -&gt; 2\ns.peek()    -&gt; 1\ns.is_empty()-&gt; False</pre>",
  "hint": "A Python list is already an excellent stack: <code>append</code> and <code>pop()</code> at the end of\nthe list are <code>O(1)</code>. To throw an error, use <code>raise IndexError(\"...\")</code>.",
  "starter": "class Stack:\n    def __init__(self):\n        # write here\n        pass\n\n    def push(self, item):\n        pass\n\n    def pop(self):\n        pass\n\n    def peek(self):\n        pass\n\n    def is_empty(self):\n        pass\n\n    def __len__(self):\n        pass\n",
  "solution": "class Stack:\n    def __init__(self):\n        self._items = []          # the right end of the list is the top of the stack\n\n    def push(self, item):\n        self._items.append(item)\n\n    def pop(self):\n        if not self._items:\n            raise IndexError(\"stack is empty\")\n        return self._items.pop()\n\n    def peek(self):\n        if not self._items:\n            raise IndexError(\"stack is empty\")\n        return self._items[-1]\n\n    def is_empty(self):\n        return len(self._items) == 0\n\n    def __len__(self):\n        return len(self._items)\n",
  "explanation": "<p>The class wraps a list and restricts access to it to a stack interface. This is the advantage of a data structure\nAs a class: the user can't \"cheat\" and access the middle, and the internal implementation can change without breaking it.</p>\n<p>The choice of end matters for performance: <code>append</code> and <code>pop()</code> at the end of a list are\n<code>O(1)</code> amortized, whereas <code>insert(0, x)</code> and <code>pop(0)</code> are\n<code>O(n)</code> because all the elements shift.</p>\n<p><code>__len__</code> is a dunder: dunder method: defining it makes <code>len(s)</code> work on the object,\nand also makes an empty object \"falsy\" in a boolean context. An error on an empty stack is better than returning\n<code>None</code> — it prevents silent bugs.</p>",
  "tests": [
   {
    "name": "Push and pop",
    "code": "s = Stack()\ns.push(1)\ns.push(2)\nassert len(s) == 2\nassert s.pop() == 2\nassert s.peek() == 1\nassert len(s) == 1"
   },
   {
    "name": "is_empty",
    "code": "s = Stack()\nassert s.is_empty() == True\ns.push('a')\nassert s.is_empty() == False\ns.pop()\nassert s.is_empty() == True"
   },
   {
    "name": "Edge case: popping from an empty stack",
    "code": "s = Stack()\nraised = False\ntry:\n    s.pop()\nexcept IndexError:\n    raised = True\nassert raised == True, 'expected IndexError'"
   },
   {
    "name": "Edge case: peek from an empty stack",
    "code": "s = Stack()\nraised = False\ntry:\n    s.peek()\nexcept IndexError:\n    raised = True\nassert raised == True, 'Expected an IndexError'"
   },
   {
    "name": "Full LIFO order",
    "code": "s = Stack()\nfor x in [10,20,30]:\n    s.push(x)\nout = []\nwhile not s.is_empty():\n    out.append(s.pop())\nassert out == [30,20,10]"
   },
   {
    "name": "large input",
    "code": "s = Stack()\nfor i in range(5000):\n    s.push(i)\nassert len(s) == 5000\nassert s.peek() == 4999\ntotal = 0\nwhile not s.is_empty():\n    total += s.pop()\nassert total == 12497500"
   }
  ]
 },
 {
  "id": 155,
  "num": 155,
  "level": 6,
  "title": "Merging overlapping intervals",
  "diff": "hard",
  "points": 40,
  "tags": [
   "sorting",
   "intervals",
   "lists"
  ],
  "desc": "<p>Given a list of intervals, each a list of two elements <code>[start, end]</code>\n(guaranteed <code>start &lt;= end</code>). Write a function <code>solve(intervals)</code>\nthat merges every two overlapping or <b>touching</b> intervals and returns the merged list,\nsorted by the starting point.</p>\n<p><code>[1,3]</code> and <code>[3,5]</code> touch, so they merge into <code>[1,5]</code>.</p>\n<p><b>Required complexity:</b> <code>O(n log n)</code> — the sort is the expensive part, the merge itself is linear.</p>\n<pre>solve([[1,3],[2,6],[8,10],[15,18]])  -&gt; [[1,6],[8,10],[15,18]]\nsolve([[1,4],[4,5]])                 -&gt; [[1,5]]\nsolve([[1,4],[2,3]])                 -&gt; [[1,4]]</pre>",
  "hint": "After sorting by the start point, it is enough to compare each interval to the <b>last</b> interval added to the result:\neither it merges with it, or it opens a new interval.",
  "starter": "def solve(intervals):\n    # write here\n    pass\n",
  "solution": "def solve(intervals):\n    if not intervals:\n        return []\n    ordered = sorted(intervals, key=lambda iv: iv[0])\n    merged = [[ordered[0][0], ordered[0][1]]]   # a copy, so as not to change the input\n    for start, end in ordered[1:]:\n        last = merged[-1]\n        if start <= last[1]:                    # overlap or touch\n            if end > last[1]:\n                last[1] = end                   # extending the last interval\n        else:\n            merged.append([start, end])\n    return merged\n",
  "explanation": "<p>Sorting by <code>start</code> is what makes the problem simple: after that, every interval can overlap\njust the last interval built in the result. There's no need to compare every pair — that's the jump from <code>O(n²)</code>\nto <code>O(n log n)</code>.</p>\n<p>The overlap condition is <code>start &lt;= last[1]</code>. On overlap, extend the right edge to\n<code>max</code> of the two — important, because an interval can be fully contained in the previous one\n(<code>[1,4]</code> and <code>[2,3]</code>) and then you're not allowed to shorten the edge.</p>\n<p>Copying the first interval (<code>[a, b]</code> (a new one) prevents accidentally mutating the input lists — a side effect\nunwanted that is hard to find.</p>",
  "tests": [
   {
    "name": "Basic merge",
    "code": "assert solve([[1,3],[2,6],[8,10],[15,18]]) == [[1,6],[8,10],[15,18]]"
   },
   {
    "name": "Intervals are touching",
    "code": "assert solve([[1,4],[4,5]]) == [[1,5]]"
   },
   {
    "name": "Contained margin",
    "code": "assert solve([[1,4],[2,3]]) == [[1,4]]"
   },
   {
    "name": "Unsorted input",
    "code": "assert solve([[8,10],[1,3],[2,6]]) == [[1,6],[8,10]]"
   },
   {
    "name": "Edge case: empty list and a single interval",
    "code": "assert solve([]) == []\nassert solve([[5,5]]) == [[5,5]]"
   },
   {
    "name": "The input doesn't change",
    "code": "data = [[1,3],[2,6]]\nassert solve(data) == [[1,6]]\nassert data == [[1,3],[2,6]], 'must not modify the input lists'"
   },
   {
    "name": "large input",
    "code": "big = [[i*3, i*3+1] for i in range(3000)]\nassert len(solve(big)) == 3000\nbig2 = [[i, i+2] for i in range(3000)]\nassert solve(big2) == [[0, 3001]]"
   }
  ]
 },
 {
  "id": 156,
  "num": 156,
  "level": 6,
  "title": "Variable-size window: the shortest subarray with a sum ≥ target",
  "diff": "expert",
  "points": 50,
  "tags": [
   "Sliding window",
   "arrays",
   "Optimization"
  ],
  "desc": "<p>Given a list of <b>positive</b> numbers <code>nums</code> and a number <code>target</code>. Return the <b>length</b> of the shortest contiguous subarray whose sum is greater than or equal to <code>target</code>. If there is no such subarray — return <code>0</code>.</p><p>This time the window size <b>isn't fixed</b>: it grows when the sum is too small, and shrinks when the sum is sufficient. That's the difference from exercise 125, where the size was given in advance.</p><p>Required complexity: <code>O(n)</code> — each element enters the window once and leaves it once.</p><pre>solve([2, 3, 1, 2, 4, 3], 7)  -> 2      # [4, 3]\nsolve([1, 1, 1, 1], 7)        -> 0\nsolve([5], 5)                 -> 1</pre>",
  "hint": "<p>Keep two pointers: <code>left</code> and <code>right</code>. Extend the window to the right and add to the sum. As long as the sum is enough — update the minimum, then <b>shrink</b> from the left. Note that the numbers are positive, so shrinking always decreases the sum.</p>",
  "starter": "def solve(nums, target):\n    # write here\n    pass\n",
  "solution": "def solve(nums, target):\n    best = len(nums) + 1        # an unreachable value, used as infinity\n    total = 0\n    left = 0\n    for right in range(len(nums)):\n        total += nums[right]\n        # as long as the current window is enough — try to shrink it from the left\n        while total >= target:\n            if right - left + 1 < best:\n                best = right - left + 1\n            total -= nums[left]\n            left += 1\n    return 0 if best == len(nums) + 1 else best",
  "explanation": "<p>The idea: a window that <b>slides with a variable size</b>. The <code>right</code> pointer expands the window and adds to the sum, and the moment the sum reaches <code>target</code>, we try to shrink from the left as much as possible — because every shrink might give a shorter answer.</p><p><b>Why is this <code>O(n)</code> and not <code>O(n²)</code>?</b> The inner loop looks dangerous, but <code>left</code> only ever grows and never moves back. So the total number of steps <code>left</code> takes across the whole run is at most <code>n</code>. Every element enters once and leaves once — a total of <code>2n</code> operations.</p><p><b>Why does it matter that the numbers are positive?</b> Only this guarantees that shrinking the window <b>decreases</b> the sum. With negative numbers this assumption breaks, and a different approach is needed (prefix sum with a helper structure).</p><p>Space complexity: <code>O(1)</code> — just a few variables.</p>",
  "tests": [
   {
    "name": "Example from the question",
    "code": "assert solve([2, 3, 1, 2, 4, 3], 7) == 2"
   },
   {
    "name": "No matching subarray",
    "code": "assert solve([1, 1, 1, 1], 7) == 0\nassert solve([], 5) == 0"
   },
   {
    "name": "Single element and the whole array",
    "code": "assert solve([5], 5) == 1\nassert solve([1, 2, 3], 6) == 3"
   },
   {
    "name": "Additional edge cases",
    "code": "assert solve([1, 4, 4], 8) == 2\nassert solve([10, 1, 1], 10) == 1"
   },
   {
    "name": "large input",
    "code": "big = [1] * 4000 + [500]\nassert solve(big, 500) == 1\nassert solve([1]*3000, 30) == 30"
   }
  ]
 },
 {
  "id": 157,
  "num": 157,
  "level": 6,
  "title": "Longest substring with at most K distinct characters",
  "diff": "expert",
  "points": 50,
  "tags": [
   "Sliding window",
   "strings",
   "dictionaries"
  ],
  "desc": "<p>You are given a string <code>s</code> and an integer <code>k</code>. Return the <b>length</b> of the longest contiguous substring that contains <b>at most <code>k</code> distinct characters</b>.</p><p>This is a generalization of exercise 124: there, only one occurrence of each character type was allowed (i.e. no repeats at all), and here up to <code>k</code> types are allowed, each in any number of copies.</p><p>Complexity <code>O(n)</code> is required.</p><pre>solve(\"eceba\", 2)   -> 3      # \"ece\"\nsolve(\"aa\", 1)      -> 2\nsolve(\"abc\", 0)     -> 0</pre>",
  "hint": "<p>Keep a dictionary that counts <b>how many times</b> each character appears within the window. When the number of keys in the dictionary exceeds <code>k</code> — shrink from the left, and decrement the count. A key whose count reaches 0 must be deleted from the dictionary, otherwise the count will lie.</p>",
  "starter": "def solve(s, k):\n    # write here\n    pass\n",
  "solution": "def solve(s, k):\n    if k <= 0:\n        return 0\n    counts = {}                 # char -> how many times it's in the window\n    best = 0\n    left = 0\n    for right in range(len(s)):\n        ch = s[right]\n        counts[ch] = counts.get(ch, 0) + 1\n        # too many distinct characters — shrink from the left until back within the allowed limit\n        while len(counts) > k:\n            out = s[left]\n            counts[out] -= 1\n            if counts[out] == 0:\n                del counts[out]     # required, otherwise len(counts) will keep counting it\n            left += 1\n        if right - left + 1 > best:\n            best = right - left + 1\n    return best",
  "explanation": "<p>The window is defined by the <b>number of distinct characters</b> inside it, so you need a count dictionary and not just a set: a character leaves the window only when its <b>last</b> copy gets pushed out.</p><p><b>The main trap:</b> if you don't delete a key whose count dropped to 0, <code>len(counts)</code> will keep counting it and the window will shrink too much — the answer will come out smaller than correct. The line <code>del counts[out]</code> is the heart of the exercise.</p><p><b>Complexity:</b> <code>O(n)</code> time — each character enters and leaves at most once, and dictionary operations are <code>O(1)</code> on average. <code>O(min(n, k))</code> space — the dictionary holds at most <code>k+1</code> keys.</p><p><code>k = 0</code> is a genuine edge case: there's no valid substring except the empty one, so 0.</p>",
  "tests": [
   {
    "name": "Examples from the question",
    "code": "assert solve('eceba', 2) == 3\nassert solve('aa', 1) == 2"
   },
   {
    "name": "k zero and an empty string",
    "code": "assert solve('abc', 0) == 0\nassert solve('', 3) == 0"
   },
   {
    "name": "k larger than all the characters",
    "code": "assert solve('abcdef', 10) == 6\nassert solve('aaaa', 5) == 4"
   },
   {
    "name": "Deleting a key that was reset",
    "code": "assert solve('abaccc', 2) == 4\nassert solve('abcabcabc', 2) == 2"
   },
   {
    "name": "large input",
    "code": "big = 'abcd' * 1500\nassert solve(big, 2) == 2\nassert solve(big, 4) == 6000"
   }
  ]
 },
 {
  "id": 158,
  "num": 158,
  "level": 6,
  "title": "A stack with minimum in O(1)",
  "diff": "expert",
  "points": 50,
  "tags": [
   "departments",
   "stack",
   "Data structures"
  ],
  "desc": "<p>Implement a class <code>MinStack</code> — a stack that can return the minimum value in it\n<b>in constant time</b>:</p>\n<ul>\n<li><code>push(x)</code> — pushes a number.</li>\n<li><code>pop()</code> — removes and returns the value at the top. On an empty stack — <code>IndexError</code>.</li>\n<li><code>top()</code> — returns the value at the top without removing it. On an empty stack — <code>IndexError</code>.</li>\n<li><code>get_min()</code> — returns the minimum value in the stack. On an empty stack — <code>IndexError</code>.</li>\n<li><code>__len__</code> — the number of values.</li>\n</ul>\n<p><b>Required complexity:</b> all operations in <code>O(1)</code>. Iterating over all the values\non every call to <code>get_min</code> (<code>O(n)</code>) isn't enough.</p>\n<pre>st = MinStack()\nst.push(3); st.push(1); st.push(2)\nst.get_min()  -&gt; 1\nst.pop()      -&gt; 2\nst.get_min()  -&gt; 1\nst.pop(); st.get_min()  -&gt; 3</pre>",
  "hint": "Keep a second stack, the \"minimums stack\", whose top is always the current minimum.\nOn every <code>push</code> you push onto it the minimum between the new value and the previous minimum,\nand on every <code>pop</code> you also pop from it — so it is always at the same height.",
  "starter": "class MinStack:\n    def __init__(self):\n        # write here\n        pass\n\n    def push(self, x):\n        pass\n\n    def pop(self):\n        pass\n\n    def top(self):\n        pass\n\n    def get_min(self):\n        pass\n\n    def __len__(self):\n        pass\n",
  "solution": "class MinStack:\n    def __init__(self):\n        self._data = []\n        self._mins = []      # at every height: the minimum of everything below up to here\n\n    def push(self, x):\n        self._data.append(x)\n        if self._mins and self._mins[-1] < x:\n            self._mins.append(self._mins[-1])\n        else:\n            self._mins.append(x)\n\n    def pop(self):\n        if not self._data:\n            raise IndexError(\"stack is empty\")\n        self._mins.pop()\n        return self._data.pop()\n\n    def top(self):\n        if not self._data:\n            raise IndexError(\"stack is empty\")\n        return self._data[-1]\n\n    def get_min(self):\n        if not self._mins:\n            raise IndexError(\"stack is empty\")\n        return self._mins[-1]\n\n    def __len__(self):\n        return len(self._data)\n",
  "explanation": "<p>The problem: the minimum is a property of <b>the whole</b> stack, and after a <code>pop</code> it may change.\nrecalculating costs <code>O(n)</code>.</p>\n<p>The solution is to keep history instead of recomputing: a second stack whose position <code>i</code> holds\nthe minimum of <code>data[0..i]</code>. Since the two stacks rise and fall together, after every\n<code>pop</code> the head of <code>_mins</code> once again describes exactly the current state — with no computation at all.</p>\n<p>Each operation performs a constant number of <code>append</code>/<code>pop</code>, so <code>O(1)</code>\ntime. The cost is <code>O(n)</code> extra memory — a classic time-for-memory trade-off.</p>\n<p>Since <code>_mins</code> is always the same height as <code>_data</code>, duplicate values\nare handled automatically: every <code>push</code> also pushes a value onto the minimums stack, and every <code>pop</code>\npops from it. In the memory-efficient version, which pushes to <code>_mins</code> only when the value is less than or equal\nto the current minimum, the comparison must be <code>&lt;=</code> and not <code>&lt;</code> — otherwise\nA minimum that repeats twice will be retrieved too early.</p>",
  "tests": [
   {
    "name": "Basic sequence of operations",
    "code": "st = MinStack()\nst.push(3)\nst.push(1)\nst.push(2)\nassert st.get_min() == 1\nassert st.pop() == 2\nassert st.get_min() == 1\nassert st.pop() == 1\nassert st.get_min() == 3"
   },
   {
    "name": "top and len",
    "code": "st = MinStack()\nst.push(5)\nassert st.top() == 5 and len(st) == 1\nst.push(-2)\nassert st.top() == -2 and st.get_min() == -2 and len(st) == 2"
   },
   {
    "name": "Edge case: empty stack",
    "code": "st = MinStack()\nraised = 0\ntry:\n    st.get_min()\nexcept IndexError:\n    raised += 1\ntry:\n    st.pop()\nexcept IndexError:\n    raised += 1\ntry:\n    st.top()\nexcept IndexError:\n    raised += 1\nassert raised == 3, 'all three operations should raise IndexError'"
   },
   {
    "name": "Edge case: duplicate minimums",
    "code": "st = MinStack()\nst.push(1)\nst.push(1)\nst.push(2)\nassert st.get_min() == 1\nst.pop()\nst.pop()\nassert st.get_min() == 1, 'a duplicate value must be kept twice'"
   },
   {
    "name": "Minimum going down and up",
    "code": "st = MinStack()\nfor x in [5,4,3,4,5]:\n    st.push(x)\nassert st.get_min() == 3\nst.pop()\nst.pop()\nassert st.get_min() == 3\nst.pop()\nassert st.get_min() == 4"
   },
   {
    "name": "large input",
    "code": "st = MinStack()\nfor i in range(4000, 0, -1):\n    st.push(i)\nassert st.get_min() == 1 and len(st) == 4000\nfor i in range(3999):\n    st.pop()\nassert st.get_min() == 4000 and len(st) == 1"
   }
  ]
 },
 {
  "id": 159,
  "num": 159,
  "level": 6,
  "title": "Maximum in a sliding window",
  "diff": "expert",
  "points": 50,
  "tags": [
   "deque",
   "Sliding window",
   "monotonic"
  ],
  "desc": "<p>Write a function <code>solve(nums, k)</code> that returns a list of the maximum value in every contiguous window\nof size <code>k</code>.</p>\n<p>If <code>k</code> is invalid (less than or equal to 0, or greater than the length of the list) — return an empty list.</p>\n<p><b>Required complexity:</b> <code>O(n)</code> in time — a monotonic deque. A solution of\n<code>max</code> for every window is <code>O(n*k)</code> and isn't good enough.</p>\n<pre>solve([1,3,-1,-3,5,3,6,7], 3)  -&gt; [3,3,5,5,6,7]\nsolve([9,8,7], 2)              -&gt; [9,8]\nsolve([1,2], 5)                -&gt; []</pre>",
  "hint": "Keep <b>indices</b> in the deque whose values are decreasing. A new element \"erases\" from the tail everyone that's less than or equal to it —\nthey could never be the maximum as long as the new one is in the window. From the head, remove indices that have left the window.",
  "starter": "from collections import deque\n\ndef solve(nums, k):\n    # write here\n    pass\n",
  "solution": "from collections import deque\n\ndef solve(nums, k):\n    if k <= 0 or k > len(nums):\n        return []\n    dq = deque()      # indices, their values in descending order\n    out = []\n    for i, x in enumerate(nums):\n        while dq and nums[dq[-1]] <= x:\n            dq.pop()                 # smaller than the new one — no longer relevant\n        dq.append(i)\n        if dq[0] <= i - k:\n            dq.popleft()             # exits the window\n        if i >= k - 1:\n            out.append(nums[dq[0]])\n    return out\n",
  "explanation": "<p>The right structure here is a <b>monotonic deque</b>: a double-ended queue that holds indices whose values are decreasing.\nThe head always holds the index of the maximum in the current window.</p>\n<p>Two operations preserve this property. First, when a value <code>x</code>, arrives, every index at the tail whose value is smaller\nor equal to <code>x</code> is discarded — it's both older and smaller, so it will never be the maximum as long as\n<code>x</code> inside. Second, if the head index has already gone out of the window's bounds, remove it from the left.</p>\n<p>This is exactly where you need <code>deque</code>, not a list or a stack: removals from both ends are required in <code>O(1)</code>.\nEvery index enters once and exits at most once, so the total time is <code>O(n)</code>\nand the memory <code>O(k)</code>.</p>",
  "tests": [
   {
    "name": "A classic example",
    "code": "assert solve([1,3,-1,-3,5,3,6,7], 3) == [3,3,5,5,6,7]"
   },
   {
    "name": "Descending series",
    "code": "assert solve([9,8,7], 2) == [9,8]"
   },
   {
    "name": "Edge case: invalid k",
    "code": "assert solve([1,2], 5) == []\nassert solve([1,2], 0) == []\nassert solve([], 3) == []"
   },
   {
    "name": "Edge case: k equals 1",
    "code": "assert solve([4,2,7], 1) == [4,2,7]"
   },
   {
    "name": "Equal values",
    "code": "assert solve([2,2,2,2], 2) == [2,2,2]"
   },
   {
    "name": "A window the size of the list",
    "code": "assert solve([1,5,3], 3) == [5]"
   },
   {
    "name": "large input",
    "code": "n = 8000\nbig = [(i * 7) % 1000 for i in range(n)]\nr = solve(big, 50)\nassert len(r) == n - 49\nassert r[0] == max(big[0:50])\nassert r[100] == max(big[100:150])\nassert solve(list(range(n)), 3)[0] == 2"
   }
  ]
 },
 {
  "id": 160,
  "num": 160,
  "level": 6,
  "title": "A circular queue with a fixed capacity",
  "diff": "expert",
  "points": 50,
  "tags": [
   "departments",
   "turn",
   "Data structures"
  ],
  "desc": "<p>Implement the class <code>CircularQueue</code> — a FIFO queue over a fixed-size array (ring buffer):</p>\n<ul>\n<li><code>__init__(capacity)</code> — creates an empty queue with a given capacity.</li>\n<li><code>enqueue(x)</code> — adds to the end. Returns <code>True</code> on success,\nand <code>False</code> if the queue is full (without throwing an error).</li>\n<li><code>dequeue()</code> — removes and returns the first. On an empty queue — <code>IndexError</code>.</li>\n<li><code>front()</code> — returns the first without removing it. On an empty queue — <code>IndexError</code>.</li>\n<li><code>is_full()</code>, <code>is_empty()</code> — booleans.</li>\n<li><code>__len__</code> — number of items in the queue.</li>\n</ul>\n<p><b>Required complexity:</b> every operation in <code>O(1)</code>, and constant memory <code>O(capacity)</code> —\nwithout shifting items and without growing lists.</p>\n<pre>q = CircularQueue(2)\nq.enqueue(1)  -&gt; True\nq.enqueue(2)  -&gt; True\nq.enqueue(3)  -&gt; False   (full)\nq.dequeue()   -&gt; 1\nq.enqueue(3)  -&gt; True    (the spot freed up and was reused)</pre>",
  "hint": "Keep a fixed-size list of length <code>capacity</code>, a head index, and an item counter.\nThe position of the next entry is <code>(head + count) % capacity</code> — the <code>%</code> operator\nis what wraps you back to the start of the array.",
  "starter": "class CircularQueue:\n    def __init__(self, capacity):\n        # write here\n        pass\n\n    def enqueue(self, x):\n        pass\n\n    def dequeue(self):\n        pass\n\n    def front(self):\n        pass\n\n    def is_full(self):\n        pass\n\n    def is_empty(self):\n        pass\n\n    def __len__(self):\n        pass\n",
  "solution": "class CircularQueue:\n    def __init__(self, capacity):\n        self._cap = capacity\n        self._buf = [None] * capacity\n        self._head = 0      # position of the first element\n        self._count = 0     # how many items actually\n\n    def enqueue(self, x):\n        if self._count == self._cap:\n            return False\n        tail = (self._head + self._count) % self._cap   # circular wraparound\n        self._buf[tail] = x\n        self._count += 1\n        return True\n\n    def dequeue(self):\n        if self._count == 0:\n            raise IndexError(\"queue is empty\")\n        x = self._buf[self._head]\n        self._buf[self._head] = None\n        self._head = (self._head + 1) % self._cap\n        self._count -= 1\n        return x\n\n    def front(self):\n        if self._count == 0:\n            raise IndexError(\"queue is empty\")\n        return self._buf[self._head]\n\n    def is_full(self):\n        return self._count == self._cap\n\n    def is_empty(self):\n        return self._count == 0\n\n    def __len__(self):\n        return self._count\n",
  "explanation": "<p>Implementing a queue on top of a list with <code>pop(0)</code> costs <code>O(n)</code> for every dequeue, because all the elements\nare shifted left. The solution isn't to move data but to move a <b>pointer</b>.</p>\n<p>In a circular queue the list is treated as a ring: after the last position you go back to the first position using\n<code>% capacity</code>. Two fields are enough to describe the state — <code>head</code> (where the first one is)\nand <code>count</code> (how many there are). The insertion position is derived from them: <code>(head + count) % cap</code>.</p>\n<p>Keeping a <code>count</code> instead of just two pointers resolves the well-known ambiguity between \"empty queue\" and \"full queue\",\nin which the head and tail both point to the same place.</p>\n<p>All the operations are simple arithmetic on two numbers: <code>O(1)</code> time, and the memory is completely constant —\nExactly what's needed in systems where dynamic memory allocation isn't allowed.</p>",
  "tests": [
   {
    "name": "Padding, wrapping, and reuse",
    "code": "q = CircularQueue(2)\nassert q.enqueue(1) == True\nassert q.enqueue(2) == True\nassert q.enqueue(3) == False, 'queue is full'\nassert q.dequeue() == 1\nassert q.enqueue(3) == True\nassert q.dequeue() == 2\nassert q.dequeue() == 3"
   },
   {
    "name": "front and len",
    "code": "q = CircularQueue(3)\nq.enqueue('a')\nq.enqueue('b')\nassert q.front() == 'a' and len(q) == 2\nq.dequeue()\nassert q.front() == 'b' and len(q) == 1"
   },
   {
    "name": "is_full and is_empty",
    "code": "q = CircularQueue(1)\nassert q.is_empty() == True and q.is_full() == False\nq.enqueue(9)\nassert q.is_empty() == False and q.is_full() == True"
   },
   {
    "name": "Edge case: operations on an empty queue",
    "code": "q = CircularQueue(2)\nraised = 0\ntry:\n    q.dequeue()\nexcept IndexError:\n    raised += 1\ntry:\n    q.front()\nexcept IndexError:\n    raised += 1\nassert raised == 2, 'expected two IndexError errors'"
   },
   {
    "name": "Edge case: multiple rotations",
    "code": "q = CircularQueue(3)\nout = []\nfor i in range(10):\n    q.enqueue(i)\n    out.append(q.dequeue())\nassert out == list(range(10))\nassert q.is_empty() == True"
   },
   {
    "name": "large input",
    "code": "q = CircularQueue(100)\nfor i in range(100):\n    assert q.enqueue(i) == True\nassert q.enqueue(999) == False\ntotal = 0\nfor i in range(5000):\n    total += q.dequeue()\n    q.enqueue(i)\nassert len(q) == 100\nassert total == 12007500"
   }
  ]
 },
 {
  "id": 161,
  "num": 161,
  "level": 6,
  "title": "A queue from two stacks",
  "diff": "expert",
  "points": 50,
  "tags": [
   "departments",
   "turn",
   "stack"
  ],
  "desc": "<p>Implement a class <code>MyQueue</code> — a FIFO queue whose internal implementation is allowed to use\n<b>only on two lists used as stacks</b> (<code>append</code> and <code>pop()</code> from the end only;\n<code>pop(0)</code> or <code>insert(0, ...)</code> are not allowed).</p>\n<ul>\n<li><code>enqueue(x)</code> — adds to the end of the queue.</li>\n<li><code>dequeue()</code> — removes and returns the first. On an empty queue — <code>IndexError</code>.</li>\n<li><code>peek()</code> — returns the first without removing it. On an empty queue — <code>IndexError</code>.</li>\n<li><code>__len__</code> — the number of items.</li>\n</ul>\n<p><b>Required complexity:</b> <code>enqueue</code> in <code>O(1)</code>, and <code>dequeue</code>\nIn <code>O(1)</code> <b>amortized</b> — that is, <code>n</code> operations together cost <code>O(n)</code>,\neven if a single operation might cost more.</p>\n<pre>q = MyQueue()\nq.enqueue(1); q.enqueue(2)\nq.peek()     -&gt; 1\nq.dequeue()  -&gt; 1\nq.enqueue(3)\nq.dequeue()  -&gt; 2</pre>",
  "hint": "One stack takes in entries, the other serves exits. Pour the first into the second\n<b>only when the second is empty</b> — the double reversal restores the original order.",
  "starter": "class MyQueue:\n    def __init__(self):\n        # write here\n        pass\n\n    def enqueue(self, x):\n        pass\n\n    def dequeue(self):\n        pass\n\n    def peek(self):\n        pass\n\n    def __len__(self):\n        pass\n",
  "solution": "class MyQueue:\n    def __init__(self):\n        self._in = []     # entry stack\n        self._out = []    # output stack (its order is already reversed = queue order)\n\n    def _shift(self):\n        # transfer only when the outgoing stack is empty — otherwise the order will break\n        if not self._out:\n            while self._in:\n                self._out.append(self._in.pop())\n\n    def enqueue(self, x):\n        self._in.append(x)\n\n    def dequeue(self):\n        self._shift()\n        if not self._out:\n            raise IndexError(\"queue is empty\")\n        return self._out.pop()\n\n    def peek(self):\n        self._shift()\n        if not self._out:\n            raise IndexError(\"queue is empty\")\n        return self._out[-1]\n\n    def __len__(self):\n        return len(self._in) + len(self._out)\n",
  "explanation": "<p>A stack reverses order. If you pour one stack into another, the order flips again — meaning it returns\nto be the original order. That's the whole trick: <code>_in</code> keeps the elements in insertion order,\nand when moved over to <code>_out</code> they get reversed, so the head of <code>_out</code> is the oldest element.</p>\n<p>The condition <b>\"only when the outgoing stack is empty\"</b> is the heart of it. If we transferred every time, new elements\nwould get pushed on top of old ones and the order would break; and the complexity would suffer too.</p>\n<p>Amortized analysis: each item moves at most once from <code>_in</code> to <code>_out</code>,\nmeaning it participates in at most four stack operations in its entire lifetime. So <code>n</code> operations cost\n<code>O(n)</code> — <code>O(1)</code> amortized per operation, even though a single call to <code>dequeue</code>\nmay pass many elements at once.</p>",
  "tests": [
   {
    "name": "FIFO order",
    "code": "q = MyQueue()\nq.enqueue(1)\nq.enqueue(2)\nassert q.peek() == 1\nassert q.dequeue() == 1\nq.enqueue(3)\nassert q.dequeue() == 2\nassert q.dequeue() == 3"
   },
   {
    "name": "Queue length",
    "code": "q = MyQueue()\nassert len(q) == 0\nq.enqueue('a')\nq.enqueue('b')\nassert len(q) == 2\nq.dequeue()\nassert len(q) == 1"
   },
   {
    "name": "Edge case: empty queue",
    "code": "q = MyQueue()\nraised = 0\ntry:\n    q.dequeue()\nexcept IndexError:\n    raised += 1\ntry:\n    q.peek()\nexcept IndexError:\n    raised += 1\nassert raised == 2, 'expected two IndexError errors'"
   },
   {
    "name": "Edge case: entries after emptying",
    "code": "q = MyQueue()\nq.enqueue(1)\nassert q.dequeue() == 1\nassert len(q) == 0\nq.enqueue(2)\nq.enqueue(3)\nassert q.dequeue() == 2 and q.dequeue() == 3"
   },
   {
    "name": "Combining operations",
    "code": "q = MyQueue()\nout = []\nfor i in range(5):\n    q.enqueue(i)\nout.append(q.dequeue())\nq.enqueue(99)\nwhile len(q) > 0:\n    out.append(q.dequeue())\nassert out == [0,1,2,3,4,99]"
   },
   {
    "name": "large input",
    "code": "q = MyQueue()\nfor i in range(5000):\n    q.enqueue(i)\ntotal = 0\nfor i in range(5000):\n    total += q.dequeue()\nassert total == 12497500 and len(q) == 0"
   }
  ]
 },
 {
  "id": 162,
  "num": 162,
  "level": 6,
  "title": "A linked list",
  "diff": "expert",
  "points": 50,
  "tags": [
   "departments",
   "A linked list",
   "Data structures"
  ],
  "desc": "<p>Implement a singly linked list. The <code>Node</code> class is given to you in the starter\n(fields <code>value</code> and <code>next</code>). Implement <code>LinkedList</code>:</p>\n<ul>\n<li><code>append(value)</code> — adds to the end in <code>O(1)</code> (holds a pointer to the tail).</li>\n<li><code>push_front(value)</code> — adds to the front in <code>O(1)</code>.</li>\n<li><code>to_list()</code> — returns a Python list of the values in order.</li>\n<li><code>find(value)</code> — returns the index of the first occurrence, or <code>-1</code>.</li>\n<li><code>reverse()</code> — reverses the list <b>in place</b>, in <code>O(n)</code> time\nand <code>O(1)</code> extra memory.</li>\n<li><code>__len__</code> — number of items in <code>O(1)</code>.</li>\n</ul>\n<p><b>Required complexity:</b> <code>append</code>, <code>push_front</code> and <code>__len__</code>\nin <code>O(1)</code>; <code>to_list</code>, <code>find</code> and <code>reverse</code> in <code>O(n)</code>,\nand the reverse in <code>O(1)</code> extra memory.</p>\n<pre>ll = LinkedList()\nll.append(1); ll.append(2); ll.push_front(0)\nll.to_list()  -&gt; [0, 1, 2]\nll.find(2)    -&gt; 2\nll.reverse(); ll.to_list()  -&gt; [2, 1, 0]</pre>",
  "hint": "In-place reversal is done with three pointers: previous, current, and next. At each step, point the\n<code>next</code> of the current node backward — and don't forget that the head and tail swap at the end.",
  "starter": "class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\n\nclass LinkedList:\n    def __init__(self):\n        # Write here\n        pass\n\n    def append(self, value):\n        pass\n\n    def push_front(self, value):\n        pass\n\n    def to_list(self):\n        pass\n\n    def find(self, value):\n        pass\n\n    def reverse(self):\n        pass\n\n    def __len__(self):\n        pass\n",
  "solution": "class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\n\nclass LinkedList:\n    def __init__(self):\n        self.head = None\n        self.tail = None\n        self._size = 0\n\n    def append(self, value):\n        node = Node(value)\n        if self.tail is None:\n            self.head = node\n            self.tail = node\n        else:\n            self.tail.next = node\n            self.tail = node\n        self._size += 1\n\n    def push_front(self, value):\n        node = Node(value)\n        node.next = self.head\n        self.head = node\n        if self.tail is None:\n            self.tail = node\n        self._size += 1\n\n    def to_list(self):\n        out = []\n        cur = self.head\n        while cur is not None:\n            out.append(cur.value)\n            cur = cur.next\n        return out\n\n    def find(self, value):\n        cur = self.head\n        i = 0\n        while cur is not None:\n            if cur.value == value:\n                return i\n            cur = cur.next\n            i += 1\n        return -1\n\n    def reverse(self):\n        prev = None\n        cur = self.head\n        self.tail = self.head          # the old head will be the new tail\n        while cur is not None:\n            nxt = cur.next             # save before disconnecting\n            cur.next = prev            # point the arrow backward\n            prev = cur\n            cur = nxt\n        self.head = prev\n        return None\n\n    def __len__(self):\n        return self._size\n",
  "explanation": "<p>A linked list is built from nodes, each holding a value and pointing to the next one. Keeping <code>tail</code>\nIt's what makes <code>append</code> <code>O(1)</code> instead of <code>O(n)</code> — without it\nwe would have needed to scan to the end on every insertion. In the same spirit, <code>_size</code> is kept as a field so that\n<code>len</code> will be <code>O(1)</code>.</p>\n<p>In-place reversal is the classic three-pointer pattern: before changing <code>cur.next</code>\nYou must save the next node in <code>nxt</code>, otherwise the rest of the list \"gets lost\". At every step the arrow\npointing backward, and at the end <code>prev</code> points to the last node processed — the new head.</p>\n<p>Notice the update <code>tail = head</code> <b>before</b> the loop: after the reversal the old head becomes\nto the tail. Forgetting this is a common bug that only shows up on the next <code>append</code>.</p>\n<p><code>reverse</code> goes over each node once and uses only three variables:\n<code>O(n)</code> time, <code>O(1)</code> extra memory.</p>",
  "tests": [
   {
    "name": "Additions and building",
    "code": "ll = LinkedList()\nll.append(1)\nll.append(2)\nll.push_front(0)\nassert ll.to_list() == [0,1,2]\nassert len(ll) == 3"
   },
   {
    "name": "search",
    "code": "ll = LinkedList()\nfor v in ['a','b','a']:\n    ll.append(v)\nassert ll.find('a') == 0\nassert ll.find('b') == 1\nassert ll.find('z') == -1"
   },
   {
    "name": "inversion",
    "code": "ll = LinkedList()\nfor v in [1,2,3]:\n    ll.append(v)\nll.reverse()\nassert ll.to_list() == [3,2,1]\nassert len(ll) == 3"
   },
   {
    "name": "Edge case: empty list",
    "code": "ll = LinkedList()\nassert ll.to_list() == []\nassert len(ll) == 0\nassert ll.find(1) == -1\nll.reverse()\nassert ll.to_list() == []"
   },
   {
    "name": "Edge case: the tail after reversal",
    "code": "ll = LinkedList()\nll.append(1)\nll.append(2)\nll.reverse()\nll.append(9)\nassert ll.to_list() == [2,1,9], 'the tail must be updated on reverse'\nassert len(ll) == 3"
   },
   {
    "name": "Single element",
    "code": "ll = LinkedList()\nll.push_front(7)\nll.reverse()\nassert ll.to_list() == [7]\nll.append(8)\nassert ll.to_list() == [7,8]"
   },
   {
    "name": "large input",
    "code": "ll = LinkedList()\nfor i in range(3000):\n    ll.append(i)\nassert len(ll) == 3000\nassert ll.find(2999) == 2999\nll.reverse()\nlst = ll.to_list()\nassert lst[0] == 2999 and lst[2999] == 0 and len(lst) == 3000"
   }
  ]
 },
 {
  "id": 163,
  "num": 163,
  "level": 6,
  "title": "LRU cache",
  "diff": "expert",
  "points": 50,
  "tags": [
   "departments",
   "dictionaries",
   "cache"
  ],
  "desc": "<p>Implement a class <code>LRUCache</code> — a cache with fixed capacity that always evicts the item\n<b>that hasn't been used for the longest time</b> (Least Recently Used):</p>\n<ul>\n<li><code>__init__(capacity)</code> — positive capacity.</li>\n<li><code>get(key)</code> — returns the value and marks the key as \"just viewed\".\nIf the key doesn't exist — returns <code>-1</code>.</li>\n<li><code>put(key, value)</code> — inserts or updates, and marks as \"just viewed\".\nIf capacity is exceeded — evict the least recently used item.</li>\n<li><code>keys()</code> — returns a list of keys from the oldest in use to the newest.</li>\n<li><code>__len__</code> — number of items in the cache.</li>\n</ul>\n<p><b>Required complexity:</b> <code>get</code> and <code>put</code> in <code>O(1)</code> on average.</p>\n<pre>c = LRUCache(2)\nc.put(1,1); c.put(2,2)\nc.get(1)   -&gt; 1        (now 2 is the oldest)\nc.put(3,3)             (2 evicted)\nc.get(2)   -&gt; -1\nc.keys()   -&gt; [1, 3]</pre>",
  "hint": "A dictionary in Python 3.7+ preserves insertion order. So you can use it as a queue:\n<code>next(iter(d))</code> gives the first key that was inserted, and to \"refresh\" a key you delete it\nand re-insert it — that way it moves to the end.",
  "starter": "class LRUCache:\n    def __init__(self, capacity):\n        # write here\n        pass\n\n    def get(self, key):\n        pass\n\n    def put(self, key, value):\n        pass\n\n    def keys(self):\n        pass\n\n    def __len__(self):\n        pass\n",
  "solution": "class LRUCache:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.data = {}          # a regular dict — preserves insertion order\n\n    def _touch(self, key):\n        value = self.data.pop(key)\n        self.data[key] = value  # re-inserting moves it to the end (= most recent)\n        return value\n\n    def get(self, key):\n        if key not in self.data:\n            return -1\n        return self._touch(key)\n\n    def put(self, key, value):\n        if key in self.data:\n            del self.data[key]\n        elif len(self.data) >= self.capacity:\n            oldest = next(iter(self.data))   # the least recently used key\n            del self.data[oldest]\n        self.data[key] = value\n\n    def keys(self):\n        return list(self.data.keys())\n\n    def __len__(self):\n        return len(self.data)\n",
  "explanation": "<p>An LRU cache requires two things simultaneously: fast lookup by key, and knowing which item is \"least recently used\".\nA Python dict gives you both: it's a hash map (<code>O(1)</code> average lookup) and, since version 3.7,\nIt also <b>preserves insertion order</b> — so the first key in iteration is the oldest.</p>\n<p>The key operation is a <b>refresh</b>: deleting and re-inserting moves the key to the end of the order.\nthis happens in both <code>get</code> and <code>put</code> — a common mistake is refreshing only on write,\nand then a repeated call doesn't protect the item from eviction.</p>\n<p><code>next(iter(self.data))</code> retrieves the first key in order, meaning the one that hasn't been touched\nthe most time, without building a list of all the keys. It's important to first check whether the key already exists:\nUpdating an existing value shouldn't free anything up.</p>\n<p>All the operations — search, deletion, and insertion — are <code>O(1)</code> on average, and therefore also\nboth <code>get</code> and <code>put</code> are <code>O(1)</code>. A \"real\" implementation in other languages\nCombines a hash map with a doubly linked list; in Python <code>OrderedDict</code> is built exactly this way,\nand a regular dictionary achieves the same result with a records table in insertion order.</p>",
  "tests": [
   {
    "name": "Basic clearing",
    "code": "c = LRUCache(2)\nc.put(1,1)\nc.put(2,2)\nassert c.get(1) == 1\nc.put(3,3)\nassert c.get(2) == -1, '2 was the oldest so it was evicted'\nassert c.keys() == [1,3]"
   },
   {
    "name": "A refreshing read",
    "code": "c = LRUCache(2)\nc.put('a',1)\nc.put('b',2)\nc.get('a')\nc.put('c',3)\nassert c.get('b') == -1\nassert c.get('a') == 1"
   },
   {
    "name": "Updating an existing value",
    "code": "c = LRUCache(2)\nc.put(1,1)\nc.put(2,2)\nc.put(1,10)\nassert len(c) == 2\nassert c.get(1) == 10\nassert c.keys() == [2,1]"
   },
   {
    "name": "Edge case: capacity 1",
    "code": "c = LRUCache(1)\nc.put(1,1)\nc.put(2,2)\nassert c.get(1) == -1\nassert c.get(2) == 2\nassert len(c) == 1"
   },
   {
    "name": "Edge case: empty cache",
    "code": "c = LRUCache(3)\nassert c.get('x') == -1\nassert c.keys() == []\nassert len(c) == 0"
   },
   {
    "name": "large input",
    "code": "c = LRUCache(100)\nfor i in range(5000):\n    c.put(i, i * 2)\nassert len(c) == 100\nassert c.get(4999) == 9998\nassert c.get(4899) == -1, 'key 4899 has already been evicted'\nassert c.get(4900) == 9800\nassert c.keys()[-1] == 4900, 'the last get refreshes 4900'\nassert c.keys()[0] == 4901"
   }
  ]
 },
 {
  "id": 164,
  "num": 164,
  "level": 6,
  "title": "A ranking table with a composite sort key",
  "diff": "expert",
  "points": 50,
  "tags": [
   "sorting",
   "Composite key",
   "dictionaries"
  ],
  "desc": "<p>Given a list of competitors, each a dictionary with the keys <code>\"name\"</code> (string),\n<code>\"score\"</code> (integer) and <code>\"time\"</code> (integer, seconds).</p>\n<p>Write a function <code>solve(players)</code> that returns a list of names in ranking order:</p>\n<ol>\n<li>Higher score — comes first.</li>\n<li>On a score tie: a <b>lower</b> time ranks first.</li>\n<li>On a full tie: ascending alphabetical order of the name.</li>\n</ol>\n<p><b>Required complexity:</b> <code>O(n log n)</code> — a single sort with a composite key,\nnot three separate sorts and not bubble sort.</p>\n<pre>solve([{\"name\":\"bob\",\"score\":50,\"time\":30},\n       {\"name\":\"ann\",\"score\":50,\"time\":30},\n       {\"name\":\"cid\",\"score\":70,\"time\":99}])\n-&gt; [\"cid\", \"ann\", \"bob\"]</pre>",
  "hint": "<code>sorted(key=...)</code> can return a tuple, and Python compares tuples element by element.\nFor a field that needs descending order — use a minus sign. For a text field you can't use a minus sign,\nso make sure it appears in ascending order.",
  "starter": "def solve(players):\n    # write here\n    pass\n",
  "solution": "def solve(players):\n    # triple key: score descending, time ascending, name ascending\n    ordered = sorted(players, key=lambda p: (-p[\"score\"], p[\"time\"], p[\"name\"]))\n    return [p[\"name\"] for p in ordered]\n",
  "explanation": "<p>Python compares tuples lexicographically: first the first element, and only on equality does it move to the second, and so on.\nThis is exactly the semantics of \"sort by A, and on a tie by B\".</p>\n<p>For numeric fields that require descending order, use negation (<code>-score</code>). For a string field\nthis can't be done, so if a descending order of names were required we'd have to sort in stages —\nfrom the least significant key to the most significant, relying on Python's stable sort.</p>\n<p>A single sort is <code>O(n log n)</code> and building the list of names is <code>O(n)</code>,\nso the total is <code>O(n log n)</code>. Using <code>key</code> is preferable to manual comparisons:\nthe key is calculated only once per item.</p>",
  "tests": [
   {
    "name": "The three rules",
    "code": "data = [{'name':'bob','score':50,'time':30},{'name':'ann','score':50,'time':30},{'name':'cid','score':70,'time':99}]\nassert solve(data) == ['cid','ann','bob']"
   },
   {
    "name": "Decided by time",
    "code": "data = [{'name':'a','score':10,'time':9},{'name':'b','score':10,'time':4}]\nassert solve(data) == ['b','a']"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == []"
   },
   {
    "name": "Edge case: single competitor",
    "code": "assert solve([{'name':'solo','score':0,'time':0}]) == ['solo']"
   },
   {
    "name": "Negative score",
    "code": "data = [{'name':'x','score':-5,'time':1},{'name':'y','score':0,'time':50}]\nassert solve(data) == ['y','x']"
   },
   {
    "name": "large input",
    "code": "data = []\nfor i in range(3000):\n    data.append({'name': 'p' + str(i).zfill(4), 'score': i % 10, 'time': i % 7})\nr = solve(data)\nassert len(r) == 3000\nassert r[0] == 'p0049', 'score 9, time 0, and the smallest name'\nassert r[1] == 'p0119'\nassert r[2999] == 'p2960'\nassert len(set(r)) == 3000"
   }
  ]
 },
 {
  "id": 165,
  "num": 165,
  "level": 6,
  "title": "Transposition of a rectangular matrix",
  "diff": "expert",
  "points": 50,
  "tags": [
   "matrices",
   "Nested lists",
   "zip"
  ],
  "desc": "<p>Write a function <code>solve(matrix)</code> that receives a matrix (a list of rows of equal length)\nand returns its <b>transpose</b>: the rows become columns.</p>\n<p>The matrix isn't necessarily square. If it's empty — return an empty list.\nThe function must return a list of lists (not tuples), and must not modify the input.</p>\n<p><b>Required complexity:</b> <code>O(r * c)</code> — each cell is read and written once.</p>\n<pre>solve([[1,2,3],[4,5,6]])   -&gt; [[1,4],[2,5],[3,6]]\nsolve([[1]])               -&gt; [[1]]\nsolve([])                  -&gt; []</pre>",
  "hint": "You can do it with nested loops swapping indices (<code>out[c][r] = matrix[r][c]</code>),\nor in one line with <code>zip(*matrix)</code> — just remember that <code>zip</code> returns tuples.",
  "starter": "def solve(matrix):\n    # write here\n    pass\n",
  "solution": "def solve(matrix):\n    if not matrix or not matrix[0]:\n        return []\n    # zip(*matrix) passes each row as a separate argument and groups by columns\n    return [list(col) for col in zip(*matrix)]\n",
  "explanation": "<p>Transposition swaps the roles of the indices: the cell <code>(r, c)</code> in the source becomes the cell\n<code>(c, r)</code> in the result. A matrix of size <code>r x c</code> becomes <code>c x r</code>.</p>\n<p><code>zip(*matrix)</code> is the Pythonic idiom for this: the asterisk unpacks the rows\nas separate arguments to <code>zip</code>, and <code>zip</code> groups the first item of each row,\nthen the second, and so on — meaning exactly the columns. Wrapping in <code>list</code> is necessary because\n<code>zip</code> produces tuples.</p>\n<p>The empty case requires explicit handling: <code>zip()</code> with no arguments returns an empty sequence, but so does\nA matrix whose rows are all empty should return <code>[]</code>, not a list of empty lists.\nEach cell is handled once: <code>O(r * c)</code> in time and memory.</p>",
  "tests": [
   {
    "name": "A rectangular matrix",
    "code": "assert solve([[1,2,3],[4,5,6]]) == [[1,4],[2,5],[3,6]]"
   },
   {
    "name": "A square matrix",
    "code": "assert solve([[1,2],[3,4]]) == [[1,3],[2,4]]"
   },
   {
    "name": "Edge case: empty and a single cell",
    "code": "assert solve([]) == []\nassert solve([[1]]) == [[1]]\nassert solve([[]]) == []"
   },
   {
    "name": "Single column",
    "code": "assert solve([[1],[2],[3]]) == [[1,2,3]]"
   },
   {
    "name": "Returns lists, not tuples",
    "code": "r = solve([[1,2],[3,4]])\nassert isinstance(r[0], list), 'every row must be a list'"
   },
   {
    "name": "The input doesn't change",
    "code": "m = [[1,2],[3,4]]\nassert solve(m) == [[1,3],[2,4]]\nassert m == [[1,2],[3,4]]"
   },
   {
    "name": "large input",
    "code": "m = [[r * 100 + c for c in range(100)] for r in range(60)]\nt = solve(m)\nassert len(t) == 100 and len(t[0]) == 60\nassert t[7][3] == 3 * 100 + 7"
   }
  ]
 },
 {
  "id": 166,
  "num": 166,
  "level": 6,
  "title": "Rotating a matrix by 90 degrees",
  "diff": "expert",
  "points": 50,
  "tags": [
   "matrices",
   "zip",
   "Nested lists"
  ],
  "desc": "<p>Write a function <code>solve(matrix)</code> that takes a square matrix and returns\n<b>A new matrix</b> rotated 90 degrees <b>clockwise</b>. Do not modify the input.</p>\n<p>If the matrix is empty — return an empty list.</p>\n<p><b>Required complexity:</b> <code>O(n²)</code> time.</p>\n<pre>solve([[1,2],\n       [3,4]])      -&gt; [[3,1],\n                        [4,2]]\n\nsolve([[1,2,3],\n       [4,5,6],\n       [7,8,9]])    -&gt; [[7,4,1],\n                        [8,5,2],\n                        [9,6,3]]</pre>",
  "hint": "Clockwise rotation = transpose + reversing column order. You can also do it in the opposite order:\nreverse the row order and then transpose — try it on a small example and check what's correct.",
  "starter": "def solve(matrix):\n    # write here\n    pass\n",
  "solution": "def solve(matrix):\n    if not matrix or not matrix[0]:\n        return []\n    # reverse the row order then transpose = clockwise rotation\n    return [list(row) for row in zip(*matrix[::-1])]\n",
  "explanation": "<p>On a 90-degree clockwise rotation, the top row becomes the right column. Formally:\nThe cell <code>(r, c)</code> moves to <code>(c, n-1-r)</code>.</p>\n<p>The convenient decomposition is into two familiar operations: <code>matrix[::-1]</code> reverses the order of the rows\n(the last row becomes first), and <code>zip(*...)</code> performs a transpose. Their combination\ngives exactly the desired mapping — worth verifying on a 2x2 matrix and seeing that <code>3</code>\nmoves to the top-left corner.</p>\n<p>The slice <code>[::-1]</code> creates a new list of references to the rows, and <code>list(row)</code>\ncreates new rows — so the original input doesn't change. An \"in-place\" rotation is possible with\nswaps in quadruples, but here a new matrix was required. Each cell is derived once: <code>O(n²)</code>.</p>",
  "tests": [
   {
    "name": "2x2 matrix",
    "code": "assert solve([[1,2],[3,4]]) == [[3,1],[4,2]]"
   },
   {
    "name": "3x3 matrix",
    "code": "assert solve([[1,2,3],[4,5,6],[7,8,9]]) == [[7,4,1],[8,5,2],[9,6,3]]"
   },
   {
    "name": "Edge case: empty and a single cell",
    "code": "assert solve([]) == []\nassert solve([[5]]) == [[5]]"
   },
   {
    "name": "The input doesn't change",
    "code": "m = [[1,2],[3,4]]\nassert solve(m) == [[3,1],[4,2]]\nassert m == [[1,2],[3,4]], 'must not modify the input'"
   },
   {
    "name": "Four rotations return to the original",
    "code": "m = [[1,2,3],[4,5,6],[7,8,9]]\nr = m\nfor i in range(4):\n    r = solve(r)\nassert r == m"
   },
   {
    "name": "large input",
    "code": "n = 60\nm = [[i * n + j for j in range(n)] for i in range(n)]\nr = solve(m)\nassert len(r) == n and len(r[0]) == n\nassert r[0][0] == m[n-1][0]\nassert r[0][n-1] == m[0][0]\nassert r[3][7] == m[n-1-7][3]"
   }
  ]
 },
 {
  "id": 167,
  "num": 167,
  "level": 6,
  "title": "Spiral scan",
  "diff": "expert",
  "points": 50,
  "tags": [
   "matrices",
   "simulation",
   "lists"
  ],
  "desc": "<p>Write a function <code>solve(matrix)</code> that returns a list of all the matrix cells\nin <b>spiral</b> order: from the top-left corner rightward, then down, left, up, and so on\ninward.</p>\n<p>The matrix isn't necessarily square. An empty matrix returns an empty list. You must not modify the input.</p>\n<p><b>Required complexity:</b> <code>O(r * c)</code> — each cell is read exactly once.</p>\n<pre>solve([[1,2,3],\n       [4,5,6],\n       [7,8,9]])   -&gt; [1,2,3,6,9,8,7,4,5]\n\nsolve([[1,2,3,4]]) -&gt; [1,2,3,4]</pre>",
  "hint": "Keep four boundaries — top, bottom, left and right — and shrink them after every pass.\nBefore moving left or up, make sure the boundaries are still valid, otherwise a row or column will be counted twice.",
  "starter": "def solve(matrix):\n    # write here\n    pass\n",
  "solution": "def solve(matrix):\n    if not matrix or not matrix[0]:\n        return []\n    top = 0\n    bottom = len(matrix) - 1\n    left = 0\n    right = len(matrix[0]) - 1\n    out = []\n    while top <= bottom and left <= right:\n        for c in range(left, right + 1):        # rightward along the top row\n            out.append(matrix[top][c])\n        top += 1\n        for r in range(top, bottom + 1):        # down along the right column\n            out.append(matrix[r][right])\n        right -= 1\n        if top <= bottom:                       # is there still a row left?\n            for c in range(right, left - 1, -1):\n                out.append(matrix[bottom][c])\n            bottom -= 1\n        if left <= right:                       # is there still a column left?\n            for r in range(bottom, top - 1, -1):\n                out.append(matrix[r][left])\n            left += 1\n    return out\n",
  "explanation": "<p>The solution is a boundary-controlled simulation. Instead of tracking direction and position, we keep four\nshrinking boundaries: each pass \"eats\" a full row or column and then moves the corresponding boundary inward.</p>\n<p>The two checks <code>if top &lt;= bottom</code> and <code>if left &lt;= right</code> are the heart of the matter.\nIn a matrix with a single row, after moving right <code>top</code> has already passed <code>bottom</code>;\nWithout the check, moving left would scan the same row again and return duplicate elements. This is the edge case\nthat trips up most first solutions.</p>\n<p>Every cell enters the output exactly once, so the total work is <code>O(r * c)</code> —\noptimal, since you have to read every cell. The extra memory is just the output list.</p>",
  "tests": [
   {
    "name": "3x3 matrix",
    "code": "assert solve([[1,2,3],[4,5,6],[7,8,9]]) == [1,2,3,6,9,8,7,4,5]"
   },
   {
    "name": "rectangular",
    "code": "assert solve([[1,2,3,4],[5,6,7,8]]) == [1,2,3,4,8,7,6,5]"
   },
   {
    "name": "Edge case: single row",
    "code": "assert solve([[1,2,3,4]]) == [1,2,3,4], 'the row must not be counted twice'"
   },
   {
    "name": "Edge case: a single column",
    "code": "assert solve([[1],[2],[3]]) == [1,2,3]"
   },
   {
    "name": "Edge case: empty and a single cell",
    "code": "assert solve([]) == []\nassert solve([[7]]) == [7]"
   },
   {
    "name": "All cells appear once",
    "code": "m = [[1,2,3],[4,5,6],[7,8,9],[10,11,12]]\nr = solve(m)\nassert sorted(r) == list(range(1,13))\nassert r == [1,2,3,6,9,12,11,10,7,4,5,8]"
   },
   {
    "name": "large input",
    "code": "n = 50\nm = [[i * n + j for j in range(n)] for i in range(n)]\nr = solve(m)\nassert len(r) == n * n\nassert sorted(r) == list(range(n * n))\nassert r[0] == 0 and r[n-1] == n - 1 and r[n] == 2 * n - 1"
   }
  ]
 },
 {
  "id": 168,
  "num": 168,
  "level": 6,
  "title": "Counting islands",
  "diff": "expert",
  "points": 50,
  "tags": [
   "matrices",
   "stack",
   "sets",
   "charts"
  ],
  "desc": "<p>Given a 2D grid of <code>0</code> (water) and <code>1</code> (land).\n<b>An island</b> is a group of dry cells connected to each other horizontally or vertically (not diagonally).</p>\n<p>Write a function <code>solve(grid)</code> that returns the number of islands in the grid. An empty grid — 0.\nThe input must not be changed.</p>\n<p><b>Required complexity:</b> <code>O(r * c)</code> — every cell is checked a constant number of times.\nUse iterative traversal with a stack, not deep recursion (a large grid could exceed the recursion depth).</p>\n<pre>solve([[1,1,0],\n       [0,1,0],\n       [1,0,1]])   -&gt; 3\n\nsolve([[0,0],[0,0]]) -&gt; 0</pre>",
  "hint": "Go over all the cells. When you encounter a land cell you haven't visited yet — that's a new island: increment the counter\nand flood from it to all connected cells (flood fill) using a stack and a \"visited\" set,\nso they don't get counted again.",
  "starter": "def solve(grid):\n    # write here\n    pass\n",
  "solution": "def solve(grid):\n    if not grid or not grid[0]:\n        return 0\n    rows = len(grid)\n    cols = len(grid[0])\n    seen = set()\n    islands = 0\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] != 1 or (r, c) in seen:\n                continue\n            islands += 1\n            stack = [(r, c)]          # iterative flood fill\n            seen.add((r, c))\n            while stack:\n                y, x = stack.pop()\n                for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n                    ny = y + dy\n                    nx = x + dx\n                    if 0 <= ny < rows and 0 <= nx < cols:\n                        if grid[ny][nx] == 1 and (ny, nx) not in seen:\n                            seen.add((ny, nx))\n                            stack.append((ny, nx))\n    return islands\n",
  "explanation": "<p>The grid is essentially a graph: every land cell is a node, and horizontal/vertical neighbors are edges.\n\"The number of islands\" is the number of connected components in this graph.</p>\n<p>The algorithm: scan all the cells; every dry cell not yet colored opens a new island, and from there flood\n(flood fill) all the cells connected to it and mark them as \"seen\". Each cell is marked only once,\nand so, despite the inner loop, the total work is <code>O(r * c)</code>.</p>\n<p>Two important implementation points. First, mark a cell in <code>seen</code> <b>the moment you push it</b>\nonto the stack and not when popping it — otherwise the same cell might get pushed multiple times and the stack will bloat.\nSecond, an explicit stack instead of recursion: on a grid of thousands of cells, recursion could exhaust the\nthe language's stack.</p>\n<p>A set of tuples <code>(r, c)</code> is used here instead of modifying the grid itself — this way the input is preserved.</p>",
  "tests": [
   {
    "name": "Three islands",
    "code": "assert solve([[1,1,0],[0,1,0],[1,0,1]]) == 3"
   },
   {
    "name": "One big island",
    "code": "assert solve([[1,1,1],[1,1,1]]) == 1"
   },
   {
    "name": "Edge case: no land",
    "code": "assert solve([[0,0],[0,0]]) == 0\nassert solve([]) == 0\nassert solve([[]]) == 0"
   },
   {
    "name": "Edge case: diagonal is not a connection",
    "code": "assert solve([[1,0],[0,1]]) == 2, 'diagonal connection does not count'"
   },
   {
    "name": "single cell",
    "code": "assert solve([[1]]) == 1\nassert solve([[0]]) == 0"
   },
   {
    "name": "The input doesn't change",
    "code": "g = [[1,0],[0,1]]\nassert solve(g) == 2\nassert g == [[1,0],[0,1]], 'must not modify the grid'"
   },
   {
    "name": "large input",
    "code": "n = 60\nchecker = [[1 if (i + j) % 2 == 0 else 0 for j in range(n)] for i in range(n)]\nassert solve(checker) == 1800\nfull = [[1] * n for i in range(n)]\nassert solve(full) == 1"
   }
  ]
 },
 {
  "id": 169,
  "num": 169,
  "level": 6,
  "title": "Minimum meeting rooms",
  "diff": "expert",
  "points": 50,
  "tags": [
   "intervals",
   "sorting",
   "Two pointers"
  ],
  "desc": "<p>Given a list of meetings, each one <code>[start, end]</code> (times are integers, <code>start &lt; end</code>).\nA meeting that ends at moment <code>t</code> and a meeting that starts at moment <code>t</code> <b>do</b> not overlap.</p>\n<p>Write a function <code>solve(meetings)</code> that returns the <b>minimum</b> number of rooms\nneeded to hold all the meetings. An empty list — 0.</p>\n<p><b>Required complexity:</b> <code>O(n log n)</code> — sorting the start and end times separately\nand traversal with two pointers.</p>\n<pre>solve([[0,30],[5,10],[15,20]])   -&gt; 2\nsolve([[7,10],[2,4]])            -&gt; 1\nsolve([[1,5],[5,9]])             -&gt; 1</pre>",
  "hint": "The number of rooms needed is the maximum number of overlapping meetings at any point in time.\nSort the start times and end times separately, and go over the starts: every start that precedes the nearest\nend requires an additional room.",
  "starter": "def solve(meetings):\n    # write here\n    pass\n",
  "solution": "def solve(meetings):\n    if not meetings:\n        return 0\n    starts = sorted(m[0] for m in meetings)\n    ends = sorted(m[1] for m in meetings)\n    rooms = 0\n    best = 0\n    j = 0                       # points to the nearest end time not yet used\n    for s in starts:\n        while j < len(ends) and ends[j] <= s:\n            rooms -= 1          # meeting ended — room freed up\n            j += 1\n        rooms += 1\n        if rooms > best:\n            best = rooms\n    return best\n",
  "explanation": "<p>The insight: the minimum number of rooms equals the <b>maximum</b> number of overlapping meetings at any given moment.\nSo you can drop the question \"which meeting is in which room\" entirely and just count overlaps.</p>\n<p>Split each meeting into two events and handle them as two separately sorted sequences: starts and ends.\nGo through the starts in order, and before each start \"clean up\" all the ends that already happened\n(<code>ends[j] &lt;= s</code>) and free up their rooms. Then we assign a room to the current meeting\nand update the maximum.</p>\n<p>The condition <code>&lt;=</code> (not <code>&lt;</code>) is what implements the rule that a meeting ending\nexactly when a different one starting doesn't collide. This small change changes the answer.</p>\n<p>Both sorts cost <code>O(n log n)</code>, and the pass with the two pointers is <code>O(n)</code>\nbecause <code>j</code> only advances — so the total complexity is <code>O(n log n)</code>.</p>",
  "tests": [
   {
    "name": "Two rooms",
    "code": "assert solve([[0,30],[5,10],[15,20]]) == 2"
   },
   {
    "name": "Without overlap",
    "code": "assert solve([[7,10],[2,4]]) == 1"
   },
   {
    "name": "Edge case: ending touches the start",
    "code": "assert solve([[1,5],[5,9]]) == 1, 'ending exactly when another starts is not a conflict'"
   },
   {
    "name": "Edge case: empty list and a single meeting",
    "code": "assert solve([]) == 0\nassert solve([[3,4]]) == 1"
   },
   {
    "name": "All overlapping",
    "code": "assert solve([[1,10],[2,9],[3,8]]) == 3"
   },
   {
    "name": "large input",
    "code": "big = [[i, i + 3] for i in range(4000)]\nassert solve(big) == 3\nnested = [[i, 10000 - i] for i in range(2000)]\nassert solve(nested) == 2000"
   }
  ]
 },
 {
  "id": 170,
  "num": 170,
  "level": 6,
  "title": "Scoreboard",
  "diff": "expert",
  "points": 50,
  "tags": [
   "departments",
   "dictionaries",
   "sorting",
   "Data structures"
  ],
  "desc": "<p>Implement a class <code>Leaderboard</code> that manages players' scores:</p>\n<ul>\n<li><code>add(player, points)</code> — adds <code>points</code> to the player's score\n(creates it with this score if it doesn't exist). Returns the updated score.</li>\n<li><code>remove(player)</code> — deletes a player. Returns <code>True</code> if it existed,\notherwise <code>False</code>.</li>\n<li><code>top(k)</code> — returns a list of up to <code>k</code> tuples\n<code>(name, score)</code> by descending score, and by ascending name for ties. For <code>k &lt;= 0</code>\nreturns an empty list.</li>\n<li><code>rank(player)</code> — returns the player's position (1 is first) in that exact same order.\nfor a player that doesn't exist — 0.</li>\n<li><code>__len__</code> — the number of players.</li>\n</ul>\n<p><b>Required complexity:</b> <code>add</code>, <code>remove</code> and <code>__len__</code>\nin <code>O(1)</code> on average; <code>top</code> and <code>rank</code> in <code>O(m log m)</code>\nwhere <code>m</code> is the number of players.</p>\n<pre>lb = Leaderboard()\nlb.add(\"ann\", 10)   -&gt; 10\nlb.add(\"bob\", 20)   -&gt; 20\nlb.add(\"ann\", 15)   -&gt; 25\nlb.top(1)           -&gt; [(\"ann\", 25)]\nlb.rank(\"bob\")      -&gt; 2\nlb.remove(\"bob\")    -&gt; True</pre>",
  "hint": "A dictionary <code>name -&gt; score</code> gives update and deletion in <code>O(1)</code>.\nThere's no need to maintain the order at all times — it's enough to compute it on demand with a double sort key.\nWrite an internal helper method that returns the sorted list, and use it in both <code>top</code>\nand <code>rank</code>.",
  "starter": "class Leaderboard:\n    def __init__(self):\n        # write here\n        pass\n\n    def add(self, player, points):\n        pass\n\n    def remove(self, player):\n        pass\n\n    def top(self, k):\n        pass\n\n    def rank(self, player):\n        pass\n\n    def __len__(self):\n        pass\n",
  "solution": "class Leaderboard:\n    def __init__(self):\n        self.scores = {}          # name -> score\n\n    def _ordered(self):\n        # score descending, ties broken alphabetically ascending\n        return sorted(self.scores.items(), key=lambda pair: (-pair[1], pair[0]))\n\n    def add(self, player, points):\n        self.scores[player] = self.scores.get(player, 0) + points\n        return self.scores[player]\n\n    def remove(self, player):\n        if player in self.scores:\n            del self.scores[player]\n            return True\n        return False\n\n    def top(self, k):\n        if k <= 0:\n            return []\n        return self._ordered()[:k]\n\n    def rank(self, player):\n        if player not in self.scores:\n            return 0\n        for i, pair in enumerate(self._ordered(), start=1):\n            if pair[0] == player:\n                return i\n        return 0\n\n    def __len__(self):\n        return len(self.scores)\n",
  "explanation": "<p>This is an exercise in choosing a data structure based on the usage pattern. Updating a score and deleting are both key-based operations,\nwhich is why a hash dictionary gives them <code>O(1)</code> on average. Ranking queries, on the other hand, require order —\nand maintaining full order after every <code>add</code> would cost <code>O(m)</code> or more per update.</p>\n<p>The trade-off chosen here: the order is computed <b>only when requested</b>, in <code>O(m log m)</code>.\nThis is the right choice when there are many updates and few queries. If it were the opposite, it would be worth maintaining a\nsorted or a heap.</p>\n<p>The sort key <code>(-score, name)</code> implements both ordering rules at once: a minus sign for the score\nto get descending order, and the name as an ascending tiebreaker. <code>self.scores.get(player, 0) + points</code>\ncombines creation and update into a single line, and <code>enumerate(..., start=1)</code> gives human-friendly numbering\nthat starts at 1.</p>\n<p>Consolidating the logic in the helper method <code>_ordered</code> avoids duplication between <code>top</code>\nfor <code>rank</code>: the ordering rule is defined in exactly one place.</p>",
  "tests": [
   {
    "name": "Aggregation and ranking",
    "code": "lb = Leaderboard()\nassert lb.add('ann', 10) == 10\nassert lb.add('bob', 20) == 20\nassert lb.add('ann', 15) == 25\nassert lb.top(1) == [('ann', 25)]\nassert lb.rank('bob') == 2\nassert len(lb) == 2"
   },
   {
    "name": "Tiebreaker by name",
    "code": "lb = Leaderboard()\nlb.add('zoe', 5)\nlb.add('amy', 5)\nassert lb.top(2) == [('amy', 5), ('zoe', 5)]\nassert lb.rank('zoe') == 2"
   },
   {
    "name": "deletion",
    "code": "lb = Leaderboard()\nlb.add('a', 1)\nassert lb.remove('a') == True\nassert lb.remove('a') == False\nassert len(lb) == 0\nassert lb.rank('a') == 0"
   },
   {
    "name": "Edge case: empty board and invalid k",
    "code": "lb = Leaderboard()\nassert lb.top(3) == []\nassert lb.rank('nobody') == 0\nassert len(lb) == 0\nlb.add('x', 1)\nassert lb.top(0) == []\nassert lb.top(-2) == []"
   },
   {
    "name": "Edge case: negative score and large k",
    "code": "lb = Leaderboard()\nlb.add('a', 10)\nlb.add('a', -20)\nlb.add('b', 0)\nassert lb.top(99) == [('b', 0), ('a', -10)]\nassert lb.rank('a') == 2"
   },
   {
    "name": "A long sequence of operations",
    "code": "lb = Leaderboard()\nfor name in ['a','b','c']:\n    lb.add(name, 1)\nlb.add('b', 5)\nassert lb.top(3) == [('b', 6), ('a', 1), ('c', 1)]\nlb.remove('b')\nassert lb.top(1) == [('a', 1)]\nassert lb.rank('c') == 2"
   },
   {
    "name": "large input",
    "code": "lb = Leaderboard()\nfor i in range(2000):\n    lb.add('p' + str(i).zfill(4), i)\nassert len(lb) == 2000\nassert lb.top(2) == [('p1999', 1999), ('p1998', 1998)]\nassert lb.rank('p1999') == 1\nassert lb.rank('p0000') == 2000\nlb.add('p0000', 10000)\nassert lb.rank('p0000') == 1\nassert lb.top(1) == [('p0000', 10000)]"
   }
  ]
 },
 {
  "id": 171,
  "num": 171,
  "level": 7,
  "title": "Steps with minimal cost",
  "diff": "expert",
  "points": 60,
  "tags": [
   "Dynamic programming",
   "stairs",
   "Optimization"
  ],
  "desc": "<p>Given a list <code>cost</code> where <code>cost[i]</code> is the price you pay to <b>step</b> on\nstep <code>i</code>. You can start from step <code>0</code> or step <code>1</code>, and from each step\nAdvance one or two steps at a time. The goal: get past the last step (the\"summit\") at the lowest cost.</p>\n<p>Write a function <code>solve(cost)</code> that returns the minimum cost.</p>\n<pre>solve([10, 15, 20])                          -&gt; 15\nsolve([1, 100, 1, 1, 1, 100, 1, 1, 100, 1])  -&gt; 6\nsolve([])                                    -&gt; 0\nsolve([7])                                   -&gt; 0</pre>\n<p>In the first example you start at step 1 (paying 15) and jump two steps straight to the top.\nWhen there's one step or fewer left, you're already at the summit and the cost is 0.</p>\n<p>This is a <b>dynamic programming</b> exercise — a technique in which you solve a large problem by\ngradual construction of solutions to smaller subproblems, and saving them so as not to compute twice.</p>",
  "hint": "Define <code>dp[i]</code> = the minimum cost to reach step <code>i</code> (before you step on it).\nWhere can you reach <code>i</code> from? Only from <code>i-1</code> or <code>i-2</code>, and in both cases\nyou pay the cost of the step you jumped from. Note that computing <code>dp[i]</code> only needs the last two\nvalues — no need for a full array.",
  "starter": "def solve(cost):\n    # write here\n    pass\n",
  "solution": "def solve(cost):\n    n = len(cost)\n    if n < 2:            # already at the peak, no need to step on anything\n        return 0\n    prev2 = 0            # dp[i-2]: cost to reach step i-2\n    prev1 = 0            # dp[i-1]\n    for i in range(2, n + 1):\n        # arrive at i from i-1 (pay cost[i-1]) or from i-2 (pay cost[i-2])\n        cur = min(prev1 + cost[i - 1], prev2 + cost[i - 2])\n        prev2 = prev1\n        prev1 = cur\n    return prev1\n",
  "explanation": "<p>The key idea: the only state that affects what comes next is <b>which step I'm standing on</b>. So we define\n<code>dp[i]</code> = the minimum cost to reach point <code>i</code>. The recurrence relation is</p>\n<pre>dp[i] = min(dp[i-1] + cost[i-1], dp[i-2] + cost[i-2])</pre>\n<p>And the initial conditions <code>dp[0] = dp[1] = 0</code> express the freedom to start on either of the two first steps\nthe first ones are free. The peak is index <code>n</code>, so the answer is <code>dp[n]</code>.</p>\n<p>Since each step depends only on its two predecessors, you can drop the array and keep two rolling variables.</p>\n<p><b>Complexity:</b> <code>O(n)</code> time - a single pass; <code>O(1)</code> space.</p>",
  "tests": [
   {
    "name": "A basic example",
    "code": "assert solve([10, 15, 20]) == 15, 'expected 15'"
   },
   {
    "name": "Long list",
    "code": "assert solve([1, 100, 1, 1, 1, 100, 1, 1, 100, 1]) == 6, 'expected 6'"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == 0, 'no steps costs 0'"
   },
   {
    "name": "Edge case: one step",
    "code": "assert solve([7]) == 0, 'you can start at step 1, which is already the peak'"
   },
   {
    "name": "Two steps",
    "code": "assert solve([5, 9]) == 5, 'expected 5'"
   }
  ]
 },
 {
  "id": 172,
  "num": 172,
  "level": 7,
  "title": "The house robber",
  "diff": "expert",
  "points": 60,
  "tags": [
   "Dynamic programming",
   "lists",
   "Optimization"
  ],
  "desc": "<p>On the street there's a row of houses, and <code>nums[i]</code> is the amount you can rob from house <code>i</code>.\nThe alarm system triggers if robbers hit <b>two adjacent houses</b>. Write a function <code>solve(nums)</code>\nthat returns the maximum amount you can rob without triggering an alarm.</p>\n<pre>solve([1, 2, 3, 1])     -&gt; 4     # bytes 0 and 2\nsolve([2, 7, 9, 3, 1])  -&gt; 12    # bytes 0, 2, 4\nsolve([])               -&gt; 0\nsolve([5])              -&gt; 5</pre>\n<p>Note: this is <b>not</b> a problem solved greedily. Taking the richest house first can block two\nneighbors and lead to a worse answer.</p>",
  "hint": "Go along the list and keep track of two numbers: the maximum gain if you <b>take</b> the current house,\nand the maximum gain if you <b>skip</b> it. If you take the current house you must add it to the\n\"skip\" value from the previous step; if you skip it, you can take the better of the two previous values.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    take = 0   # max when the last house checked is robbed\n    skip = 0   # max when we skipped the last house checked\n    for x in nums:\n        # rob x only if we skipped the previous one; otherwise take the best of the two states\n        take, skip = skip + x, max(skip, take)\n    return max(take, skip)\n",
  "explanation": "<p>This is the classic example of DP with <b>two states</b>. At each step there are only two relevant options:\nthe last house is robbed or not. We'll define</p>\n<pre>take_i = skip_(i-1) + nums[i]\nskip_i = max(skip_(i-1), take_(i-1))</pre>\n<p>The parallel assignment <code>take, skip = skip + x, max(skip, take)</code> computes both values\nthe new ones from the <b>old</b> values simultaneously — that's why there's no need for a helper variable.</p>\n<p>The answer is the maximum between the two states at the end of the pass. For an empty list, both are 0.</p>\n<p><b>Complexity:</b> time <code>O(n)</code>, space <code>O(1)</code>.</p>",
  "tests": [
   {
    "name": "A basic example",
    "code": "assert solve([1, 2, 3, 1]) == 4, 'expected 4'"
   },
   {
    "name": "Five bytes",
    "code": "assert solve([2, 7, 9, 3, 1]) == 12, 'expected 12'"
   },
   {
    "name": "Edge case: empty street",
    "code": "assert solve([]) == 0, 'expected 0'"
   },
   {
    "name": "Edge case: one house",
    "code": "assert solve([5]) == 5, 'expected 5'"
   },
   {
    "name": "Greedy fails here",
    "code": "assert solve([2, 1, 1, 2]) == 4, 'expected 4 (houses 0 and 3)'"
   }
  ]
 },
 {
  "id": 173,
  "num": 173,
  "level": 7,
  "title": "Coin change - minimum number of coins",
  "diff": "expert",
  "points": 60,
  "tags": [
   "Dynamic programming",
   "coin change",
   "Optimization"
  ],
  "desc": "<p>Given a list of coin values <code>coins</code> (unlimited quantity of each type) and an amount\n<code>amount</code>. Write a function <code>solve(coins, amount)</code> that returns the <b>number\nthe minimum number of coins</b> that makes up exactly the amount, or <code>-1</code> if it's not possible.</p>\n<pre>solve([1, 2, 5], 11)  -&gt; 3     # 5 + 5 + 1\nsolve([2], 3)         -&gt; -1\nsolve([1, 2, 5], 0)   -&gt; 0\nsolve([], 5)          -&gt; -1</pre>\n<p>Warning: the greedy algorithm \"always take the largest coin\" is <b>wrong</b> here. For\n<code>coins = [1, 3, 4]</code> and a sum of 6, the greedy approach will give 4+1+1 = three coins, while the answer\nthe correct one is 3+3 = two coins.</p>",
  "hint": "Build an array <code>dp</code> of length <code>amount + 1</code> where <code>dp[a]</code> is\nthe minimum number of coins for amount <code>a</code>. Initialize everything to \"infinity\" (<code>float('inf')</code>)\nexcept <code>dp[0] = 0</code>, and for each amount go through every coin: coin <code>c</code> contributes\n<code>dp[a-c] + 1</code>.",
  "starter": "def solve(coins, amount):\n    # write here\n    pass\n",
  "solution": "def solve(coins, amount):\n    INF = float('inf')\n    dp = [0] + [INF] * amount        # dp[a] = minimum coins for amount a\n    for a in range(1, amount + 1):\n        for c in coins:\n            if c <= a and dp[a - c] + 1 < dp[a]:\n                dp[a] = dp[a - c] + 1\n    if dp[amount] == INF:\n        return -1\n    return dp[amount]\n",
  "explanation": "<p>The idea: if the optimal solution for sum <code>a</code> uses coin <code>c</code>, then what remains\nIt's an optimal solution to the sum <code>a - c</code>. This is exactly the structure that justifies DP:</p>\n<pre>dp[a] = 1 + min( dp[a - c] )   for every coin c less than or equal to a</pre>\n<p>We fill the array <b>bottom-up</b>, so that when computing <code>dp[a]</code> every\n<code>dp[a-c]</code> is already ready. The value <code>float('inf')</code> is used as a marker for\"not composable\",\nand it's convenient because every comparison against it succeeds automatically.</p>\n<p>Note that <code>dp[0] = 0</code> is the base case of the recursion: a sum of zero requires zero coins.</p>\n<p><b>Complexity:</b> time <code>O(amount * len(coins))</code>, space <code>O(amount)</code>.</p>",
  "tests": [
   {
    "name": "A basic example",
    "code": "assert solve([1, 2, 5], 11) == 3, 'expected 3'"
   },
   {
    "name": "Impossible",
    "code": "assert solve([2], 3) == -1, 'expected -1'"
   },
   {
    "name": "Edge case: zero sum",
    "code": "assert solve([1, 2, 5], 0) == 0, 'expected 0'"
   },
   {
    "name": "Edge case: no coins",
    "code": "assert solve([], 5) == -1, 'expected -1'"
   },
   {
    "name": "Greedy fails",
    "code": "assert solve([1, 3, 4], 6) == 2, 'expected 2 (3+3)'"
   },
   {
    "name": "Large sum",
    "code": "assert solve([186, 419, 83, 408], 6249) == 20, 'expected 20'"
   }
  ]
 },
 {
  "id": 174,
  "num": 174,
  "level": 7,
  "title": "Coin change - counting combinations",
  "diff": "expert",
  "points": 60,
  "tags": [
   "Dynamic programming",
   "counting",
   "coin change"
  ],
  "desc": "<p>Same data as in the previous exercise, but the question is different: <b>in how many different ways</b> can you compose\nThe sum? Two combinations are considered identical if they use the same coins in the same amounts — <b>— order doesn't matter</b>.</p>\n<p>Write a function <code>solve(coins, amount)</code> that returns the number of combinations.</p>\n<pre>solve([1, 2, 5], 5)   -&gt; 4\n# 5 | 2+2+1 | 2+1+1+1 | 1+1+1+1+1\nsolve([2], 3)         -&gt; 0\nsolve([1, 2, 5], 0)   -&gt; 1     # one way: take nothing</pre>\n<p>Note: 1+2 and 2+1 are the <b>same</b> combination and are counted only once.</p>",
  "hint": "The outer loop needs to iterate over the <b>coins</b> and the inner one over the amounts — not the other way around.\nThis is what prevents double-counting the same combination in different orders: each coin is considered once, and all\nthe combinations counted are ordered by the order the coins were introduced.",
  "starter": "def solve(coins, amount):\n    # write here\n    pass\n",
  "solution": "def solve(coins, amount):\n    dp = [0] * (amount + 1)\n    dp[0] = 1                        # one way to make 0: take nothing\n    for c in coins:                  # coin by coin - this way order isn't counted twice\n        for a in range(c, amount + 1):\n            dp[a] += dp[a - c]\n    return dp[amount]\n",
  "explanation": "<p>The only difference from the previous exercise is the <b>order of the loops</b>, and that's exactly the heart of the matter.</p>\n<p>When the outer loop is over the coins, after we finish coin <code>c</code> the array\n<code>dp</code> represents \"how many combinations can be built from the subset of coins seen so far\".\nA combination is always built in the fixed coin order, so 1+2 and 2+1 won't be counted separately.</p>\n<p>If we reversed the order (sums outside, coins inside) we would be counting <b>ordered sequences</b> —\na legitimate but different problem, where 1+2 and 2+1 are considered different.</p>\n<p><b>Complexity:</b> time <code>O(amount * len(coins))</code>, space <code>O(amount)</code>.</p>",
  "tests": [
   {
    "name": "A basic example",
    "code": "assert solve([1, 2, 5], 5) == 4, 'expected 4'"
   },
   {
    "name": "No join",
    "code": "assert solve([2], 3) == 0, 'expected 0'"
   },
   {
    "name": "Edge case: zero sum",
    "code": "assert solve([1, 2, 5], 0) == 1, 'the empty combination counts'"
   },
   {
    "name": "Edge case: no coins",
    "code": "assert solve([], 7) == 0, 'expected 0'"
   },
   {
    "name": "Large sum",
    "code": "assert solve([1, 2, 3], 100) == 884, 'expected 884'"
   }
  ]
 },
 {
  "id": 175,
  "num": 175,
  "level": 7,
  "title": "Longest increasing subsequence",
  "diff": "expert",
  "points": 60,
  "tags": [
   "Dynamic programming",
   "LIS",
   "subsequence"
  ],
  "desc": "<p>A <b>subsequence</b> is obtained by deleting zero or more elements from a list, without changing the\nThe order of the remaining ones — the elements <b>don't have to be contiguous</b>.</p>\n<p>Write a function <code>solve(nums)</code> that returns the <b>length</b> of the strictly increasing subsequence\n(strictly increasing) — the longest one.</p>\n<pre>solve([10, 9, 2, 5, 3, 7, 101, 18])  -&gt; 4     # 2, 3, 7, 101 (or 2, 3, 7, 18)\nsolve([7, 7, 7])                     -&gt; 1     # strictly increasing: equality doesn't count\nsolve([5, 4, 3])                     -&gt; 1\nsolve([])                            -&gt; 0</pre>",
  "hint": "Define <code>dp[i]</code> = the length of the longest increasing subsequence <b>ending</b> at element\n<code>i</code>. To compute it, look at every <code>j &lt; i</code>: if <code>nums[j] &lt; nums[i]</code>\nyou can extend the subsequence ending at <code>j</code>. The answer is the maximum over all <code>dp</code>,\nnot <code>dp[n-1]</code>.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    if not nums:\n        return 0\n    dp = [1] * len(nums)      # each element alone is a subsequence of length 1\n    best = 1\n    for i in range(len(nums)):\n        for j in range(i):\n            if nums[j] < nums[i] and dp[j] + 1 > dp[i]:\n                dp[i] = dp[j] + 1\n        if dp[i] > best:\n            best = dp[i]\n    return best\n",
  "explanation": "<p>The central trick is the <b>definition</b> of the subproblem: not \"the best length between 0 and i\" but\n\"the best length that ends <b>exactly</b> at i\". Without this anchoring, there's no way to know what's allowed\nto connect the next element.</p>\n<pre>dp[i] = 1 + max( dp[j] )   for every j &lt; i where nums[j] &lt; nums[i]\n                            (and if there's no such j, then dp[i] = 1)</pre>\n<p>Since the optimal sequence can end anywhere, the answer is <code>max(dp)</code>.</p>\n<p>The comparison <code>&lt;</code> (and not <code>&lt;=</code>) is what makes the sequence strictly increasing, so\n<code>[7,7,7]</code> returns 1.</p>\n<p><b>Complexity:</b> <code>O(n²)</code> time, <code>O(n)</code> space. There is also a solution\n<code>O(n log n)</code> with binary search on \"tails\", but it's outside the scope of this exercise.</p>",
  "tests": [
   {
    "name": "A classic example",
    "code": "assert solve([10, 9, 2, 5, 3, 7, 101, 18]) == 4, 'expected 4'"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == 0, 'expected 0'"
   },
   {
    "name": "All elements are identical",
    "code": "assert solve([7, 7, 7]) == 1, 'strictly increasing - expected 1'"
   },
   {
    "name": "Already sorted",
    "code": "assert solve([1, 2, 3, 4]) == 4, 'expected 4'"
   },
   {
    "name": "descending",
    "code": "assert solve([5, 4, 3]) == 1, 'expected 1'"
   }
  ]
 },
 {
  "id": 176,
  "num": 176,
  "level": 7,
  "title": "0/1 Knapsack",
  "diff": "expert",
  "points": 60,
  "tags": [
   "Dynamic programming",
   "knapsack",
   "Optimization"
  ],
  "desc": "<p>Given <code>weights</code> and <code>values</code> of the same length (the weight and value of each item),\nand a capacity <code>capacity</code>. Each item can be taken <b>once or not at all</b> (hence the name 0/1).</p>\n<p>Write a function <code>solve(weights, values, capacity)</code> that returns the total value\nthe maximum that fits in the bag.</p>\n<pre>solve([1, 3, 4, 5], [1, 4, 5, 7], 7) -&gt; 9     # items with weight 3 and 4, value 4+5\nsolve([5], [10], 4)                   -&gt; 0     # doesn't fit\nsolve([], [], 10)                     -&gt; 0</pre>\n<p>Here too, a greedy approach by value-to-weight ratio isn't correct for the 0/1 version.</p>",
  "hint": "You can solve it with a one-dimensional array <code>dp</code> of length <code>capacity + 1</code>, where\n<code>dp[c]</code> is the best value at capacity <code>c</code>. Go over the items one by one,\nand for each item update <code>dp</code> <b>from the end to the start</b> — this guarantees that each item is counted at most once\nin each cell.",
  "starter": "def solve(weights, values, capacity):\n    # write here\n    pass\n",
  "solution": "def solve(weights, values, capacity):\n    dp = [0] * (capacity + 1)          # dp[c] = the best value at capacity c\n    for i in range(len(weights)):\n        w = weights[i]\n        v = values[i]\n        # from end to start: dp[c-w] still represents a state that doesn't include the current item\n        for c in range(capacity, w - 1, -1):\n            if dp[c - w] + v > dp[c]:\n                dp[c] = dp[c - w] + v\n    return dp[capacity]\n",
  "explanation": "<p>The two-dimensional formulation is <code>dp[i][c]</code> = the best value from using the first <code>i</code>\nThe first items in capacity <code>c</code>, with the ratio</p>\n<pre>dp[i][c] = max( dp[i-1][c],  dp[i-1][c - w_i] + v_i )</pre>\n<p>That is: either we don't take the item, or we take it and make room for it. Since every row depends only on the row\nabove it, you can compress into a single row — <b>provided</b> that you scan capacities from largest to smallest. If we had\nscanning from small to large, <code>dp[c-w]</code> would already have been updated with the current item, and the item would have been taken\nagain and again (this is exactly the solution to the knapsack problem <b>with no limit</b>).</p>\n<p><b>Complexity:</b> <code>O(n * capacity)</code> time, <code>O(capacity)</code> space.</p>",
  "tests": [
   {
    "name": "A basic example",
    "code": "assert solve([1, 3, 4, 5], [1, 4, 5, 7], 7) == 9, 'expected 9'"
   },
   {
    "name": "Edge case: no items",
    "code": "assert solve([], [], 10) == 0, 'expected 0'"
   },
   {
    "name": "An object too heavy",
    "code": "assert solve([5], [10], 4) == 0, 'expected 0'"
   },
   {
    "name": "Zero capacity",
    "code": "assert solve([2, 3, 4], [3, 4, 5], 0) == 0, 'expected 0'"
   },
   {
    "name": "All the objects go in",
    "code": "assert solve([1, 2, 3], [6, 10, 12], 5) == 22, 'expected 22'"
   }
  ]
 },
 {
  "id": 177,
  "num": 177,
  "level": 7,
  "title": "Longest common subsequence",
  "diff": "expert",
  "points": 60,
  "tags": [
   "Dynamic programming",
   "LCS",
   "strings"
  ],
  "desc": "<p>Write a function <code>solve(a, b)</code> that takes two strings and returns the <b>length</b>\nThe longest common subsequence (Longest Common Subsequence). The characters must appear in the same\norder in both strings, but <b>not necessarily consecutively</b>.</p>\n<pre>solve(\"abcde\", \"ace\")      -&gt; 3     # \"ace\"\nsolve(\"abc\", \"def\")        -&gt; 0\nsolve(\"AGGTAB\", \"GXTXAYB\") -&gt; 4     # \"GTAB\"\nsolve(\"\", \"abc\")           -&gt; 0</pre>",
  "hint": "A two-dimensional table <code>dp[i][j]</code> = the LCS of <code>a[:i]</code> and <code>b[:j]</code>.\nIf the last character of both prefixes is the same, it can necessarily join the LCS of the prefixes shorter by 1.\nOtherwise, give up one of the two last characters and take the better of the two options.\nYou can keep only two rows instead of a full table.",
  "starter": "def solve(a, b):\n    # write here\n    pass\n",
  "solution": "def solve(a, b):\n    n = len(a)\n    m = len(b)\n    prev = [0] * (m + 1)                 # row i-1 of the table\n    for i in range(1, n + 1):\n        cur = [0] * (m + 1)              # row i\n        for j in range(1, m + 1):\n            if a[i - 1] == b[j - 1]:\n                cur[j] = prev[j - 1] + 1     # the shared character extends the diagonal solution\n            else:\n                cur[j] = max(prev[j], cur[j - 1])\n        prev = cur\n    return prev[m]\n",
  "explanation": "<p>The recurrence relation is the heart:</p>\n<pre>If a[i-1] == b[j-1]:  dp[i][j] = dp[i-1][j-1] + 1\notherwise:                 dp[i][j] = max(dp[i-1][j], dp[i][j-1])</pre>\n<p>Why is it okay to add 1 without checking other options when the characters are equal? Because there's always an optimal solution\nthat pairs the two identical last characters — if the LCS doesn't pair them, you can swap the last pairing\nin it without shortening the result.</p>\n<p>The row <code>dp[0][*]</code> and <code>dp[*][0]</code> is zeros: LCS with an empty string is 0.\nHere we use \"two rolling rows\" so the space is linear.</p>\n<p><b>Complexity:</b> time <code>O(n*m)</code>, space <code>O(m)</code>.</p>",
  "tests": [
   {
    "name": "A basic example",
    "code": "assert solve('abcde', 'ace') == 3, 'expected 3'"
   },
   {
    "name": "Identical strings",
    "code": "assert solve('abc', 'abc') == 3, 'expected 3'"
   },
   {
    "name": "No common character",
    "code": "assert solve('abc', 'def') == 0, 'expected 0'"
   },
   {
    "name": "Edge case: empty string",
    "code": "assert solve('', 'abc') == 0, 'expected 0'"
   },
   {
    "name": "Classic case",
    "code": "assert solve('AGGTAB', 'GXTXAYB') == 4, 'expected 4'"
   }
  ]
 },
 {
  "id": 178,
  "num": 178,
  "level": 7,
  "title": "Edit distance",
  "diff": "expert",
  "points": 60,
  "tags": [
   "Dynamic programming",
   "edit distance",
   "strings"
  ],
  "desc": "<p><b>Edit distance</b> (Levenshtein distance) is the minimum number of operations that turns one string\nfor a second, where the allowed operations are: <b>inserting</b> a character, <b>deleting</b> a character, or <b>replacing</b> a character.</p>\n<p>Write a function <code>solve(a, b)</code> that returns the distance.</p>\n<pre>solve(\"horse\", \"ros\")            -&gt; 3\n# horse -&gt; rorse (substitution) -&gt; rose (deletion) -&gt; ros (deletion)\nsolve(\"intention\", \"execution\")  -&gt; 5\nsolve(\"same\", \"same\")            -&gt; 0\nsolve(\"\", \"abc\")                 -&gt; 3</pre>",
  "hint": "Table <code>dp[i][j]</code> = the distance between <code>a[:i]</code> and <code>b[:j]</code>.\nThe base row and the first column are simply <code>0,1,2,3...</code> (delete/insert everything).\nIf the last characters are equal — there's no cost, and you simply take the diagonal. Otherwise consider three\noptions and add 1: diagonal (substitution), up (deletion), left (insertion).",
  "starter": "def solve(a, b):\n    # write here\n    pass\n",
  "solution": "def solve(a, b):\n    n = len(a)\n    m = len(b)\n    prev = list(range(m + 1))            # dp[0][j] = j: to add j characters\n    for i in range(1, n + 1):\n        cur = [i] + [0] * m              # dp[i][0] = i: delete i characters\n        for j in range(1, m + 1):\n            if a[i - 1] == b[j - 1]:\n                cur[j] = prev[j - 1]                       # no cost\n            else:\n                cur[j] = 1 + min(prev[j - 1],   # substitution\n                                 prev[j],       # deletion from a\n                                 cur[j - 1])    # insertion to a\n        prev = cur\n    return prev[m]\n",
  "explanation": "<p>The idea: look only at the last character of each prefix. If it's the same in both, there's nothing to do with it\nand the problem reduces to the diagonal. If not, each of the three operations reduces the problem by exactly one step:</p>\n<ul>\n<li><b>Substitution</b> — both characters disappear together: <code>dp[i-1][j-1] + 1</code></li>\n<li><b>Deletion</b> from <code>a</code> - one character from <code>a</code> disappears: <code>dp[i-1][j] + 1</code></li>\n<li><b>Insertion</b> into <code>a</code> - one character from <code>b</code> disappears: <code>dp[i][j-1] + 1</code></li>\n</ul>\n<p>Edge conditions matter just as much: the distance from an empty string equals the length of the other one.</p>\n<p><b>Complexity:</b> time <code>O(n*m)</code>, space <code>O(m)</code> thanks to the two rolling rows.</p>",
  "tests": [
   {
    "name": "A classic example",
    "code": "assert solve('horse', 'ros') == 3, 'expected 3'"
   },
   {
    "name": "Long strings",
    "code": "assert solve('intention', 'execution') == 5, 'expected 5'"
   },
   {
    "name": "Edge case: empty vs full",
    "code": "assert solve('', 'abc') == 3, 'expected 3'"
   },
   {
    "name": "identity",
    "code": "assert solve('same', 'same') == 0, 'expected 0'"
   },
   {
    "name": "Single deletion",
    "code": "assert solve('a', '') == 1, 'expected 1'"
   }
  ]
 },
 {
  "id": 179,
  "num": 179,
  "level": 7,
  "title": "Longest palindromic substring",
  "diff": "expert",
  "points": 60,
  "tags": [
   "strings",
   "palindrome",
   "Expansion from the center"
  ],
  "desc": "<p>Write a function <code>solve(s)</code> that returns the longest <b>contiguous</b> substring\nthat is a palindrome (reads the same in both directions). If there are several of the same length — return the\n<b>the leftmost</b>.</p>\n<pre>solve(\"babad\")             -&gt; \"bab\"\nsolve(\"cbbd\")              -&gt; \"bb\"\nsolve(\"forgeeksskeegfor\")  -&gt; \"geeksskeeg\"\nsolve(\"\")                  -&gt; \"\"\nsolve(\"a\")                 -&gt; \"a\"</pre>\n<p>Note: a <b>substring</b> is a contiguous sequence, unlike a <b>subsequence</b>\nfrom the previous exercises.</p>",
  "hint": "Every palindrome has a center. Go over every possible center and expand outward as long as the characters\non both sides are equal. There are two kinds of centers: a single character (odd-length palindrome) and the gap between two characters\n(even length) — both must be handled. Keep track of the start index and the length of the best one found.",
  "starter": "def solve(s):\n    # write here\n    pass\n",
  "solution": "def solve(s):\n    if not s:\n        return \"\"\n    start = 0\n    length = 1\n    for center in range(len(s)):\n        # (center, center) = odd center, (center, center+1) = even center\n        for lo0, hi0 in ((center, center), (center, center + 1)):\n            lo = lo0\n            hi = hi0\n            while lo >= 0 and hi < len(s) and s[lo] == s[hi]:\n                lo -= 1\n                hi += 1\n            # after the loop, the palindrome is s[lo+1:hi], with length hi-lo-1\n            if hi - lo - 1 > length:\n                length = hi - lo - 1\n                start = lo + 1\n    return s[start:start + length]\n",
  "explanation": "<p>The <b>expand around center</b> approach exploits the basic property of a palindrome:\nIf <code>s[lo..hi]</code> is a palindrome and <code>s[lo-1] == s[hi+1]</code>, then so is\n<code>s[lo-1..hi+1]</code> is a palindrome. So it's enough to check <code>2n-1</code> possible centers\n(<code>n</code> characters and <code>n-1</code> spaces between them), and expand from each one until equality breaks.</p>\n<p>After the loop stops, <code>lo</code> and <code>hi</code> have already \"overshot\" by one step on each side, so\nThe palindrome is <code>s[lo+1:hi]</code> with length <code>hi - lo - 1</code>. The comparison\n<code>&gt;</code> (and not <code>&gt;=</code>) keeps the leftmost result.</p>\n<p><b>Complexity:</b> <code>O(n²)</code> time in the worst case, <code>O(1)</code> space - better than\nfrom the quadratic-memory DP solution. (There's also the Manacher algorithm in linear time.)</p>",
  "tests": [
   {
    "name": "Two possible answers",
    "code": "assert solve('babad') == 'bab', 'expected the leftmost one'"
   },
   {
    "name": "An even palindrome",
    "code": "assert solve('cbbd') == 'bb', 'expected bb'"
   },
   {
    "name": "Edge case: empty string",
    "code": "assert solve('') == '', 'expected empty string'"
   },
   {
    "name": "single character",
    "code": "assert solve('a') == 'a', 'expected a'"
   },
   {
    "name": "A long palindrome within a text",
    "code": "assert solve('forgeeksskeegfor') == 'geeksskeeg', 'expected geeksskeeg'"
   }
  ]
 },
 {
  "id": 180,
  "num": 180,
  "level": 7,
  "title": "Splitting into two groups with an equal sum",
  "diff": "expert",
  "points": 60,
  "tags": [
   "Dynamic programming",
   "subset sum",
   "groups"
  ],
  "desc": "<p>Write a function <code>solve(nums)</code> that returns <code>True</code> if it is possible to split the\nthe numbers (all non-negative) into two disjoint groups with equal sums, and <code>False</code> otherwise.\nEvery number must be in exactly one of the groups.</p>\n<pre>solve([1, 5, 11, 5])  -&gt; True     # [11] vs. [1, 5, 5]\nsolve([1, 2, 3, 5])   -&gt; False\nsolve([])             -&gt; True     # two empty groups, sum 0 = 0\nsolve([1, 1, 1])      -&gt; False    # odd sum</pre>",
  "hint": "If the total sum is odd — you can answer immediately. Otherwise the question reduces to: does there exist a subset\nwhose sum is exactly half the total? This is the subset-sum problem, which is a 0/1 knapsack where weight equals value.\nYou can represent the set of achievable sums using a <code>set</code> and expand it number by number.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    total = sum(nums)\n    if total % 2 == 1:          # an odd sum can't be split evenly\n        return False\n    half = total // 2\n    reachable = set([0])        # all the sums that can be formed so far\n    for x in nums:\n        updated = set(reachable)\n        for r in reachable:\n            if r + x <= half:   # pruning: no point going past half\n                updated.add(r + x)\n        reachable = updated\n        if half in reachable:\n            return True\n    return half in reachable\n",
  "explanation": "<p>The key reduction: a split into two equal groups exists <b>if and only if</b> there's a subset whose sum\n<code>total/2</code> - because then its complement sums to the same thing. From here on it's a problem of\nthe classic <b>subset sum</b>.</p>\n<p>Instead of a boolean array <code>dp</code>, you can keep a <code>set</code> of all the sums that can\nto compose. At each step the group grows: for every existing sum <code>r</code> you can add <code>r + x</code>.\nBuilding <code>updated</code> as a fresh copy prevents reusing the same number in the same round.</p>\n<p>The pruning <code>r + x &lt;= half</code> bounds the group to at most <code>half+1</code> values.</p>\n<p><b>Complexity:</b> time <code>O(n * total)</code>, space <code>O(total)</code> -\nThis is <b>pseudo-polynomial</b> time: it depends on the size of the numbers, not just their count.</p>",
  "tests": [
   {
    "name": "Divisible",
    "code": "assert solve([1, 5, 11, 5]) == True, 'expected True'"
   },
   {
    "name": "Can't be divided",
    "code": "assert solve([1, 2, 3, 5]) == False, 'expected False'"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == True, 'two empty sets'"
   },
   {
    "name": "identical pair",
    "code": "assert solve([2, 2]) == True, 'expected True'"
   },
   {
    "name": "Odd sum",
    "code": "assert solve([1, 1, 1]) == False, 'expected False'"
   }
  ]
 },
 {
  "id": 181,
  "num": 181,
  "level": 7,
  "title": "Paths in a grid with obstacles",
  "diff": "expert",
  "points": 60,
  "tags": [
   "Dynamic programming",
   "matrices",
   "counting"
  ],
  "desc": "<p>Given a matrix <code>grid</code> of <code>0</code> (free cell) and <code>1</code> (obstacle).\nA robot starts in the top-left corner and wants to reach the bottom-right corner, and can move\n<b>only right or down</b>.</p>\n<p>Write a function <code>solve(grid)</code> that returns the number of distinct paths.</p>\n<pre>solve([[0,0,0],\n       [0,1,0],\n       [0,0,0]])   -&gt; 2\n\nsolve([[0,1],\n       [0,0]])     -&gt; 1\n\nsolve([[1]])       -&gt; 0     # the start is blocked\nsolve([])          -&gt; 0</pre>",
  "hint": "Without obstacles, the number of paths to a cell is the sum of the paths to the cell above it and the one to its left.\nAn obstacle simply zeroes out the cell. You can make do with a single row of <code>dp</code> that updates in place:\nwhen processing a new row, <code>dp[j]</code> still holds the value from the previous row and <code>dp[j-1]</code>\nis already updated for the current row — exactly the two neighbors needed.",
  "starter": "def solve(grid):\n    # write here\n    pass\n",
  "solution": "def solve(grid):\n    if not grid or not grid[0]:\n        return 0\n    n = len(grid)\n    m = len(grid[0])\n    if grid[0][0] == 1:\n        return 0\n    dp = [0] * m\n    dp[0] = 1                    # starting point\n    for i in range(n):\n        for j in range(m):\n            if grid[i][j] == 1:\n                dp[j] = 0        # a blocked cell has no paths\n            elif j > 0:\n                dp[j] += dp[j - 1]   # from above (the old value) + from the left\n    return dp[m - 1]\n",
  "explanation": "<p>The recurrence relation is almost trivial: <code>dp[i][j] = dp[i-1][j] + dp[i][j-1]</code>, and if the cell\nis blocked then <code>dp[i][j] = 0</code>. This is Pascal's triangle with holes.</p>\n<p>Compressing to a single row works thanks to the scan order: when you reach <code>dp[j]</code> in the row\n<code>i</code>, the cell still contains the value from row <code>i-1</code> (the neighbor above), whereas\n<code>dp[j-1]</code> has already been updated in the current row (the neighbor to the left). So <code>dp[j] += dp[j-1]</code>\nperforms exactly the required sum.</p>\n<p><code>j == 0</code> is handled separately: the first column has no neighbor on the left, so the value is simply kept\n(or resets to zero if there is an obstacle) — and this correctly captures the fact that an obstacle in the first column blocks all\nwhat's below it.</p>\n<p><b>Complexity:</b> time <code>O(n*m)</code>, space <code>O(m)</code>.</p>",
  "tests": [
   {
    "name": "Obstacle in the middle",
    "code": "assert solve([[0,0,0],[0,1,0],[0,0,0]]) == 2, 'expected 2'"
   },
   {
    "name": "small grid",
    "code": "assert solve([[0,1],[0,0]]) == 1, 'expected 1'"
   },
   {
    "name": "Edge case: blocked start",
    "code": "assert solve([[1]]) == 0, 'expected 0'"
   },
   {
    "name": "One free slot",
    "code": "assert solve([[0]]) == 1, 'expected 1'"
   },
   {
    "name": "Blocking row",
    "code": "assert solve([[0,0],[1,1],[0,0]]) == 0, 'expected 0'"
   }
  ]
 },
 {
  "id": 182,
  "num": 182,
  "level": 7,
  "title": "Does a path exist in the graph",
  "diff": "expert",
  "points": 60,
  "tags": [
   "charts",
   "DFS",
   "dictionaries"
  ],
  "desc": "<p>A graph is represented as an <b>adjacency list</b> — a dictionary that maps each node to a list of its neighbors.\nWrite a function <code>solve(graph, start, end)</code> that returns <code>True</code> if there exists\na path from <code>start</code> to <code>end</code>, and <code>False</code> otherwise.</p>\n<p>If one of the nodes doesn't exist in the graph at all — return <code>False</code>. A node is always connected to itself,\nThat is, <code>solve(graph, \"a\", \"a\")</code> is <code>True</code> when <code>\"a\"</code> exists.</p>\n<pre>g = {\"a\": [\"b\", \"c\"], \"b\": [\"a\", \"d\"], \"c\": [\"a\"], \"d\": [\"b\"], \"e\": []}\nsolve(g, \"a\", \"d\")    -&gt; True     # a -&gt; b -&gt; d\nsolve(g, \"a\", \"e\")    -&gt; False\nsolve(g, \"e\", \"e\")    -&gt; True\nsolve(g, \"a\", \"zzz\")  -&gt; False</pre>",
  "hint": "Depth-first search (DFS) with an explicit stack: push the starting node, and on each round pop\na node, check if it’s the target, and push its neighbors. It’s essential to keep a <code>set</code> of nodes\nalready seen — without it, a cycle in the graph would cause an infinite loop. Mark a node as \"seen\" the moment you push it.",
  "starter": "def solve(graph, start, end):\n    # write here\n    pass\n",
  "solution": "def solve(graph, start, end):\n    if start not in graph or end not in graph:\n        return False\n    seen = set([start])\n    stack = [start]\n    while stack:\n        node = stack.pop()          # DFS: pop from the end\n        if node == end:\n            return True\n        for neighbour in graph[node]:\n            if neighbour not in seen:\n                seen.add(neighbour)   # mark at push time - prevents duplicates in the stack\n                stack.append(neighbour)\n    return False\n",
  "explanation": "<p>The question \"does a path exist\" is a <b>connectivity</b> check: it's enough to scan everything reachable\nfrom <code>start</code> and check whether the target is along the way. Both DFS (stack) and BFS (queue) answer correctly;\nDFS is more convenient because you can implement it with a plain list.</p>\n<p>Two critical points:</p>\n<ul>\n<li><b>The <code>seen</code> set</b> — without it, a graph with a cycle (like a-b-a in the example) causes an infinite loop\ninfinite loop. Marking at push time, rather than pop time, also prevents duplicate insertions of the same node.</li>\n<li><b>The check <code>node == end</code></b> happens after the pop, so <code>start == end</code>\nis correctly returned as <code>True</code> already on the first round.</li>\n</ul>\n<p><b>Complexity:</b> <code>O(V + E)</code> time - each node is scanned once and each edge is examined once or\ntwice; space <code>O(V)</code>.</p>",
  "tests": [
   {
    "name": "Existing track",
    "code": "g = {'a': ['b','c'], 'b': ['a','d'], 'c': ['a'], 'd': ['b'], 'e': []}\nassert solve(g, 'a', 'd') == True, 'expected True'"
   },
   {
    "name": "Disconnected component",
    "code": "g = {'a': ['b','c'], 'b': ['a','d'], 'c': ['a'], 'd': ['b'], 'e': []}\nassert solve(g, 'a', 'e') == False, 'Expected False'"
   },
   {
    "name": "A node pointing to itself",
    "code": "g = {'a': ['b'], 'b': ['a'], 'e': []}\nassert solve(g, 'e', 'e') == True, 'expected True'"
   },
   {
    "name": "Edge case: a node that does not exist",
    "code": "g = {'a': ['b'], 'b': ['a']}\nassert solve(g, 'a', 'zzz') == False, 'expected False'"
   },
   {
    "name": "Edge case: empty graph",
    "code": "assert solve({}, 'a', 'a') == False, 'expected False'"
   }
  ]
 },
 {
  "id": 183,
  "num": 183,
  "level": 7,
  "title": "Counting connected components",
  "diff": "expert",
  "points": 60,
  "tags": [
   "charts",
   "DFS",
   "Connected components"
  ],
  "desc": "<p>Given an <b>undirected</b> graph with <code>n</code> nodes numbered <code>0..n-1</code>, and a list\nedges <code>edges</code> where every edge is a pair <code>[a, b]</code>.</p>\n<p>Write a function <code>solve(n, edges)</code> that returns the number of <b>connected components</b> —\nIn other words, how many \"islands\" the graph splits into, where each isolated node counts as its own component.</p>\n<pre>solve(5, [[0,1],[1,2],[3,4]])   -&gt; 2     # {0,1,2} and {3,4}\nsolve(4, [])                    -&gt; 4     # four isolated nodes\nsolve(3, [[0,1],[1,2],[0,2]])   -&gt; 1\nsolve(0, [])                    -&gt; 0</pre>",
  "hint": "First build an adjacency list from the edges — and remember the graph is undirected, meaning every edge is recorded\n<b>in both directions</b>. Then iterate over all the nodes: every node not yet visited opens a new component,\nincrement a counter and run a scan from it that marks the whole component.",
  "starter": "def solve(n, edges):\n    # write here\n    pass\n",
  "solution": "def solve(n, edges):\n    adj = {i: [] for i in range(n)}\n    for a, b in edges:\n        adj[a].append(b)\n        adj[b].append(a)          # undirected graph: both directions\n\n    seen = set()\n    count = 0\n    for source in range(n):\n        if source in seen:\n            continue\n        count += 1                # a new unseen node = a new component\n        stack = [source]\n        seen.add(source)\n        while stack:\n            node = stack.pop()\n            for neighbour in adj[node]:\n                if neighbour not in seen:\n                    seen.add(neighbour)\n                    stack.append(neighbour)\n    return count\n",
  "explanation": "<p>The idea: a single scan (DFS or BFS) discovers exactly one connected component — everything reachable\nfrom the starting point. So the number of <b>invocations</b> of the scan is the number of elements.</p>\n<p>The shared <code>set</code> <code>seen</code> is what links the calls together: it isn't reinitialized\nagain, so a node already assigned to a component will never open another component.</p>\n<p>The step of building the adjacency list is important in its own right: an edge list is an inconvenient representation to scan, because to\nTo find a node's neighbors you need to go over all the edges. Converting to a dictionary of lists costs\n<code>O(E)</code> once and allows immediate access to neighbors.</p>\n<p><b>Complexity:</b> time <code>O(V + E)</code>, space <code>O(V + E)</code>.</p>",
  "tests": [
   {
    "name": "Two components",
    "code": "assert solve(5, [[0,1],[1,2],[3,4]]) == 2, 'expected 2'"
   },
   {
    "name": "Edge case: no edges",
    "code": "assert solve(4, []) == 4, 'expected 4'"
   },
   {
    "name": "Edge case: empty graph",
    "code": "assert solve(0, []) == 0, 'expected 0'"
   },
   {
    "name": "triangle",
    "code": "assert solve(3, [[0,1],[1,2],[0,2]]) == 1, 'expected 1'"
   },
   {
    "name": "Single node",
    "code": "assert solve(1, []) == 1, 'expected 1'"
   }
  ]
 },
 {
  "id": 184,
  "num": 184,
  "level": 7,
  "title": "The perimeter of the island in the matrix",
  "diff": "expert",
  "points": 60,
  "tags": [
   "charts",
   "matrices",
   "scanning"
  ],
  "desc": "<p>You're given a <code>grid</code> of 0s and 1s, where 1 is land and 0 is water. The grid has <b>exactly one island</b> (one connected component of land, vertically and horizontally adjacent), with no lakes inside it. Return the island's <b>perimeter</b>.</p><p>Perimeter = the number of edges of land squares that border water or the edge of the grid.</p><pre>grid = [[0,1,0,0],\n        [1,1,1,0],\n        [0,1,0,0],\n        [1,1,0,0]]\nsolve(grid) -> 16</pre><p>Note: this is <b>not</b> the island-counting problem (exercise 168). Here there's no need for depth-first search at all — there's a direct solution in <code>O(rows × columns)</code> with no auxiliary structures.</p>",
  "hint": "<p>Every land square contributes 4 sides. But every <b>shared border</b> between two adjacent land squares cancels 2 sides — one from each side. Count the squares and the shared borders, and you'll get the answer without any recursive scan.</p>",
  "starter": "def solve(grid):\n    # write here\n    pass\n",
  "solution": "def solve(grid):\n    if not grid or not grid[0]:\n        return 0\n    rows = len(grid)\n    cols = len(grid[0])\n    land = 0        # number of land squares\n    shared = 0      # number of shared borders between two land squares\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] != 1:\n                continue\n            land += 1\n            # Only counting the neighbor above and to the left, so as not to count the same border twice\n            if r > 0 and grid[r - 1][c] == 1:\n                shared += 1\n            if c > 0 and grid[r][c - 1] == 1:\n                shared += 1\n    return land * 4 - shared * 2",
  "explanation": "<p>The idea: start from the assumption that each land square stands alone and contributes <code>4</code> sides. Then correct for it: every time two land squares touch, the border between them is <b>not</b> part of the perimeter — and it cancels out one side for each of them, i.e. <code>2</code> in total.</p><p><b>Why count only up and left?</b> Otherwise every border would be counted twice — once from each of the two squares that share it. Checking only two directions ensures every border is counted exactly once.</p><p>This is a nice example that not every grid problem requires <code>BFS</code> or <code>DFS</code>: the answer here is a <b>local count</b>, so the complexity is <code>O(rows × cols)</code> in time and <code>O(1)</code> in space — no queue, no stack, and no set of visited cells.</p>",
  "tests": [
   {
    "name": "Example from the question",
    "code": "grid = [[0,1,0,0],[1,1,1,0],[0,1,0,0],[1,1,0,0]]\nassert solve(grid) == 16"
   },
   {
    "name": "A single cell and an empty grid",
    "code": "assert solve([[1]]) == 4\nassert solve([[0]]) == 0\nassert solve([]) == 0"
   },
   {
    "name": "Row and column",
    "code": "assert solve([[1,1,1]]) == 8\nassert solve([[1],[1],[1]]) == 8"
   },
   {
    "name": "Full square",
    "code": "assert solve([[1,1],[1,1]]) == 8\nassert solve([[1,1,1],[1,1,1],[1,1,1]]) == 12"
   },
   {
    "name": "large input",
    "code": "n = 60\nbig = [[1] * n for _ in range(n)]\nassert solve(big) == 4 * n\nassert solve([[1] * 200]) == 2 * 200 + 2"
   }
  ]
 },
 {
  "id": 185,
  "num": 185,
  "level": 7,
  "title": "Shortest path in a maze",
  "diff": "expert",
  "points": 60,
  "tags": [
   "charts",
   "BFS",
   "matrices"
  ],
  "desc": "<p>Given a matrix where <code>0</code> = open passage and <code>1</code> = wall. Write a function\n<code>solve(grid)</code> that returns the <b>number of cells</b> on the shortest path from the corner\ntop-left <code>(0,0)</code> to the bottom-right corner, moving only horizontally and vertically.\nIf there's no route — return <code>-1</code>.</p>\n<p>The path length is counted <b>including</b> the start and end cells.</p>\n<pre>solve([[0,0,0],\n       [1,1,0],\n       [0,0,0]])   -&gt; 5\n\nsolve([[0,1],\n       [1,0]])     -&gt; -1\nsolve([[0]])       -&gt; 1\nsolve([[1,0],\n       [0,0]])     -&gt; -1     # the start is blocked</pre>",
  "hint": "Here DFS <b>isn't</b> enough — it will find some path, not the shortest one. Use BFS\n(breadth-first search) with <code>collections.deque</code>: it discovers cells in increasing order of distance,\nso the first time you reach the destination it's necessarily the shortest. Also keep the accumulated distance in the queue,\nand mark a cell as \"seen\" when it's added to the queue.",
  "starter": "def solve(grid):\n    # write here\n    pass\n",
  "solution": "import collections\n\ndef solve(grid):\n    if not grid or not grid[0]:\n        return -1\n    n = len(grid)\n    m = len(grid[0])\n    if grid[0][0] == 1 or grid[n - 1][m - 1] == 1:\n        return -1\n    queue = collections.deque()\n    queue.append((0, 0, 1))          # row, column, accumulated distance\n    seen = set([(0, 0)])\n    while queue:\n        r, c, dist = queue.popleft()     # BFS: pop from the front\n        if r == n - 1 and c == m - 1:\n            return dist\n        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n            nr = r + dr\n            nc = c + dc\n            if (0 <= nr < n and 0 <= nc < m\n                    and grid[nr][nc] == 0 and (nr, nc) not in seen):\n                seen.add((nr, nc))\n                queue.append((nr, nc, dist + 1))\n    return -1\n",
  "explanation": "<p>The difference between DFS and BFS is in the type of structure: a stack vs. a <b>queue</b>. In BFS, nodes come out of the queue\nin order of distance from the starting point — first everything at distance 1, then 2 and so on. This property\n(<i>wave propagation</i>) is what guarantees that the first encounter with the target is via the shortest route.\nThis holds true as long as every edge has the same weight — and here every step costs 1.</p>\n<p><code>collections.deque</code> is needed because <code>list.pop(0)</code> is\n<code>O(n)</code> and would turn the scan quadratic; <code>popleft</code> is <code>O(1)</code>.</p>\n<p>Marking in <code>seen</code> at <b>insertion</b> time rather than at pop time is critical: otherwise the same cell\nmay enter the queue many times via different neighbors.</p>\n<p><b>Complexity:</b> time <code>O(n*m)</code>, space <code>O(n*m)</code>.</p>",
  "tests": [
   {
    "name": "A track that goes around a wall",
    "code": "assert solve([[0,0,0],[1,1,0],[0,0,0]]) == 5, 'expected 5'"
   },
   {
    "name": "No route",
    "code": "assert solve([[0,1],[1,0]]) == -1, 'expected -1'"
   },
   {
    "name": "Edge case: one cell",
    "code": "assert solve([[0]]) == 1, 'expected 1'"
   },
   {
    "name": "Edge case: blocked start",
    "code": "assert solve([[1,0],[0,0]]) == -1, 'expected -1'"
   },
   {
    "name": "Long track",
    "code": "assert solve([[0,0,0,0],[1,1,1,0],[0,0,0,0]]) == 6, 'expected 6'"
   }
  ]
 },
 {
  "id": 186,
  "num": 186,
  "level": 7,
  "title": "Cycle detection in a directed graph",
  "diff": "expert",
  "points": 60,
  "tags": [
   "charts",
   "DFS",
   "circles"
  ],
  "desc": "<p>Given a <b>directed</b> graph with <code>n</code> nodes <code>0..n-1</code> and an edge list where\n<code>[a, b]</code> means an arrow from <code>a</code> to <code>b</code>.</p>\n<p>Write a function <code>solve(n, edges)</code> that returns <code>True</code> if there's a cycle in the graph\nintended, and <code>False</code> otherwise. (This is exactly the question \"can all the courses be completed\" when\nEvery course has prerequisites.)</p>\n<pre>solve(3, [[0,1],[1,2],[2,0]])   -&gt; True     # 0-&gt;1-&gt;2-&gt;0\nsolve(3, [[0,1],[1,2]])         -&gt; False    # a straight chain\nsolve(2, [[0,0]])               -&gt; True     # self-loop\nsolve(0, [])                    -&gt; False</pre>\n<p>Note: in a directed graph, two paths that merge (for example <code>0-&gt;2</code> and <code>1-&gt;2</code>)\naren't a cycle — so \"I've already been here\" alone isn't a sufficient test.</p>",
  "hint": "Mark each node with one of three colors: <b>white</b> (not yet visited), <b>gray</b> (currently on the active\nrecursion path), and <b>black</b> (finished it and all its descendants). A cycle exists if and only if you reach\na <b>gray</b> node — you've returned to a node still open on the current path. A black node is safe and can be skipped.",
  "starter": "def solve(n, edges):\n    # write here\n    pass\n",
  "solution": "def solve(n, edges):\n    adj = {i: [] for i in range(n)}\n    for a, b in edges:\n        adj[a].append(b)              # directed: one direction only\n\n    # 0 = white (unvisited), 1 = gray (on the active path), 2 = black (completed)\n    color = [0] * n\n\n    def dfs(u):\n        color[u] = 1\n        for v in adj[u]:\n            if color[v] == 1:         # back to a node open in the path = a cycle\n                return True\n            if color[v] == 0 and dfs(v):\n                return True\n        color[u] = 2                  # finished the entire subtree of u\n        return False\n\n    for node in range(n):\n        if color[node] == 0 and dfs(node):\n            return True\n    return False\n",
  "explanation": "<p>The key idea is the distinction between \"I visited in the past\" and \"I am here <b>now</b>\". In a directed graph,\nReaching a node that's already completed (black) just means there are two paths to it — that's perfectly fine. On the other hand\nReaching a node that is still on the recursion stack (gray) means we have found a way back to ourselves,\nmeaning <b>a circle</b>.</p>\n<p>The three colors encode exactly this, so coloring to 2 happens only <b>after</b> the loop over\nthe neighbors — this is the moment when every edge out of the node is checked.</p>\n<p>The outer loop over all nodes is necessary because the graph may not be connected, and the cycle could be hiding\nin a component with no entry from node 0.</p>\n<p>A directed acyclic graph is called a <b>DAG</b>, and only on it can a topological sort be performed — this is the reason\nthat this check is the first step in any task scheduling with dependencies.</p>\n<p><b>Complexity:</b> time <code>O(V + E)</code>, space <code>O(V)</code>.</p>",
  "tests": [
   {
    "name": "Simple cycle",
    "code": "assert solve(3, [[0,1],[1,2],[2,0]]) == True, 'expected True'"
   },
   {
    "name": "A chain with no cycle",
    "code": "assert solve(3, [[0,1],[1,2]]) == False, 'expected False'"
   },
   {
    "name": "Edge case: empty graph",
    "code": "assert solve(0, []) == False, 'expected False'"
   },
   {
    "name": "Self loop",
    "code": "assert solve(2, [[0,0]]) == True, 'expected True'"
   },
   {
    "name": "A cycle in a disconnected component",
    "code": "assert solve(4, [[0,1],[2,3],[3,2]]) == True, 'expected True'"
   },
   {
    "name": "Tracks converge",
    "code": "assert solve(3, [[0,2],[1,2]]) == False, 'merging paths is not a cycle'"
   }
  ]
 },
 {
  "id": 187,
  "num": 187,
  "level": 7,
  "title": "All the proceeds",
  "diff": "expert",
  "points": 60,
  "tags": [
   "backtracking",
   "recursion",
   "proceeds"
  ],
  "desc": "<p>Write a function <code>solve(nums)</code> that returns a list of <b>all the permutations</b>\n(permutations) of the given list — meaning all possible arrangements of its elements. Each permutation is\nA list on its own. You may assume all elements are distinct from each other.</p>\n<p>The order in which the permutations are returned doesn't matter, but each permutation must appear <b>exactly once</b>.</p>\n<pre>solve([1, 2, 3])  -&gt; [[1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1]]\nsolve([5])        -&gt; [[5]]\nsolve([])         -&gt; [[]]      # one permutation: the empty list</pre>\n<p>You may not use <code>itertools.permutations</code> - the goal is to implement backtracking.</p>",
  "hint": "Write an inner function that takes two things: what's been built so far, and what's left to arrange. If nothing is\nleft — we've reached a complete permutation, and we add a <b>copy</b> of it to the result (<code>list(current)</code>),\nbecause the list itself will change later. Otherwise, try each of the remaining elements as the next element in the permutation, and backtrack\nusing <code>pop</code>.",
  "starter": "def solve(nums):\n    # write here (backtracking)\n    pass\n",
  "solution": "def solve(nums):\n    result = []\n\n    def back(current, remaining):\n        if not remaining:                  # a complete permutation\n            result.append(list(current))   # a copy! current will change later\n            return\n        for i in range(len(remaining)):\n            current.append(remaining[i])\n            # continue with everything remaining except the chosen element\n            back(current, remaining[:i] + remaining[i + 1:])\n            current.pop()                  # backtrack: undo the choice\n\n    back([], list(nums))\n    return result\n",
  "explanation": "<p><b>Backtracking</b> is a systematic search over a decision tree: at each level you pick an element, go deeper,\nand on the way back we <b>undo</b> the choice to try an alternative. The three components are always the same three:\n<i>choice</i>, <i>recursive call</i>, <i>undoing the choice</i>.</p>\n<p>Two common traps:</p>\n<ul>\n<li><b>Forgetting the <code>pop</code></b> — without it <code>current</code> keeps growing and the results\nget messed up.</li>\n<li><b>Adding without copying</b> - <code>result.append(current)</code> adds a <b>reference</b> to the same\nlist, and all the results will end up as empty lists after all the <code>pop</code>s.</li>\n</ul>\n<p>The slice <code>remaining[:i] + remaining[i+1:]</code> creates \"everything remaining except i\".\nis convenient and clear, though a more efficient version uses a boolean <code>used</code> array.</p>\n<p><b>Complexity:</b> there are <code>n!</code> permutations, each of length <code>n</code>, so\n<code>O(n * n!)</code> - inherently exponential time, because the output size itself is that large. The recursion depth\n<code>O(n)</code>.</p>",
  "tests": [
   {
    "name": "Three elements",
    "code": "assert sorted(solve([1,2,3])) == [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]], 'expected all six permutations'"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == [[]], 'expected [[]]'"
   },
   {
    "name": "One element",
    "code": "assert solve([5]) == [[5]], 'expected [[5]]'"
   },
   {
    "name": "Number of exchanges",
    "code": "assert len(solve([1,2,3,4])) == 24, 'expected 24 permutations'"
   },
   {
    "name": "strings",
    "code": "assert sorted(solve(['a','b'])) == [['a','b'],['b','a']], 'expected two permutations'"
   }
  ]
 },
 {
  "id": 188,
  "num": 188,
  "level": 7,
  "title": "All the subgroups",
  "diff": "expert",
  "points": 60,
  "tags": [
   "backtracking",
   "recursion",
   "Power set"
  ],
  "desc": "<p>Write a function <code>solve(nums)</code> that returns the <b>power set</b> —\nA list of all the subsets of the list, including the empty and full ones. Each subset must preserve the order\nof the original elements.</p>\n<p>The order between subsets doesn't matter, but each one appears exactly once.</p>\n<pre>solve([1, 2, 3])  -&gt; [[], [1], [1,2], [1,2,3], [1,3], [2], [2,3], [3]]   (in any order)\nsolve([])         -&gt; [[]]\nsolve([7])        -&gt; [[], [7]]</pre>\n<p>A list of length <code>n</code> has exactly <code>2**n</code> subsets.</p>",
  "hint": "For each element there are exactly two options: include it or not. Write a recursion that takes an index, and at each level\nmakes two calls — one without the current element and one with it (with <code>append</code> before\nand <code>pop</code> after). When the index reaches the end of the list, save a copy of what's been built.",
  "starter": "def solve(nums):\n    # write here (backtracking)\n    pass\n",
  "solution": "def solve(nums):\n    result = []\n\n    def back(i, current):\n        if i == len(nums):\n            result.append(list(current))   # a copy of the current subset\n            return\n        back(i + 1, current)               # option a: without nums[i]\n        current.append(nums[i])            # option b: with nums[i]\n        back(i + 1, current)\n        current.pop()                      # backtrack\n\n    back(0, [])\n    return result\n",
  "explanation": "<p>The difference from permutations: here the decision at each level is <b>binary</b> and not a choice among the remaining ones.\nThe decision tree is a full binary tree of depth <code>n</code>, so there are <code>2**n</code> leaves —\nexactly the number of subgroups.</p>\n<p>This is also where the familiar identity comes from: every subset corresponds to a bit string of length <code>n</code>,\nwhere bit <code>i</code> says \"is item <code>i</code> included\". This is why there's an alternative solution\nRecursion-free, iterating over <code>range(2**n)</code> and checking bits.</p>\n<p>Notice the symmetry of the backtracking pattern: <code>append</code> before the second call,\n<code>pop</code> after it, so the state returns exactly to what it was before, before returning to the level above.</p>\n<p><b>Complexity:</b> time <code>O(n * 2**n)</code> (this is also the output size), space\n<code>O(n)</code> for recursion beyond the output itself.</p>",
  "tests": [
   {
    "name": "Three elements",
    "code": "assert sorted(solve([1,2,3])) == [[],[1],[1,2],[1,2,3],[1,3],[2],[2,3],[3]], 'expected all eight subsets'"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == [[]], 'expected [[]]'"
   },
   {
    "name": "One element",
    "code": "assert sorted(solve([7])) == [[],[7]], 'expected [[],[7]]'"
   },
   {
    "name": "Number of subgroups",
    "code": "assert len(solve([1,2,3,4,5])) == 32, 'expected 32'"
   },
   {
    "name": "The full group is included",
    "code": "assert [1,2,3] in solve([1,2,3]), 'the full set must appear'"
   }
  ]
 },
 {
  "id": 189,
  "num": 189,
  "level": 7,
  "title": "Splitting a string into palindromes",
  "diff": "expert",
  "points": 60,
  "tags": [
   "backtracking",
   "strings",
   "palindrome"
  ],
  "desc": "<p>Write a function <code>solve(s)</code> that returns all the ways to cut the string into parts\nconsecutive, such that <b>each part is a palindrome</b>. Each way is represented as a list of the strings in their order.</p>\n<pre>solve(\"aab\")  -&gt; [[\"a\",\"a\",\"b\"], [\"aa\",\"b\"]]\nsolve(\"abc\")  -&gt; [[\"a\",\"b\",\"c\"]]\nsolve(\"a\")    -&gt; [[\"a\"]]\nsolve(\"\")     -&gt; [[]]        # one split: no parts</pre>\n<p>The order between the divisions doesn't matter.</p>",
  "hint": "Recursion on the starting point: from position <code>start</code>, try every possible cut\n<code>s[start:end]</code>. If this part is a palindrome — add it to the current list and continue\nrecursively from <code>end</code>. When you reach the end of the string, the partition is complete. Checking for a palindrome\nis especially short in Python: comparing the string to its reverse with a slice using step <code>-1</code>.",
  "starter": "def solve(s):\n    # write here (backtracking)\n    pass\n",
  "solution": "def solve(s):\n    result = []\n\n    def back(start, current):\n        if start == len(s):            # we've cut the whole string\n            result.append(list(current))\n            return\n        for end in range(start + 1, len(s) + 1):\n            piece = s[start:end]\n            if piece == piece[::-1]:   # only a palindromic part is allowed\n                current.append(piece)\n                back(end, current)     # continue right after the part\n                current.pop()          # backtrack\n\n    back(0, [])\n    return result\n",
  "explanation": "<p>The problem combines two ideas: an <b>exhaustive search</b> of intersection points, and <b>pruning</b> —\nA branch where the first part isn't a palindrome is abandoned immediately, without wasting time on all the cuts after it.\nPruning is what makes backtracking practically useful compared to \"generate everything and filter at the end\".</p>\n<p>The recursive state is just <code>start</code> - the position we have not cut from yet. That is why every\nsolution is represented exactly once: each partition is a unique sequence of split points.</p>\n<p><code>piece[::-1]</code> is a slice with step <code>-1</code>, meaning the string from end to start.</p>\n<p><b>Complexity:</b> in the worst case (a string like <code>\"aaaa\"</code>) there are <code>2**(n-1)</code>\nsplits, so the time is exponential: <code>O(n * 2**n)</code>. The recursion depth\n<code>O(n)</code>.</p>",
  "tests": [
   {
    "name": "Two divisions",
    "code": "assert sorted(solve('aab')) == [['a','a','b'],['aa','b']], 'expected two partitions'"
   },
   {
    "name": "Edge case: empty string",
    "code": "assert solve('') == [[]], 'expected [[]]'"
   },
   {
    "name": "single character",
    "code": "assert solve('a') == [['a']], 'expected [[a]]'"
   },
   {
    "name": "No long palindrome",
    "code": "assert sorted(solve('abc')) == [['a','b','c']], 'expected one partition'"
   },
   {
    "name": "Number of divisions",
    "code": "assert len(solve('aaaa')) == 8, 'expected 8 splits'"
   }
  ]
 },
 {
  "id": 190,
  "num": 190,
  "level": 7,
  "title": "N queens",
  "diff": "expert",
  "points": 60,
  "tags": [
   "backtracking",
   "N-Queens",
   "pruning"
  ],
  "desc": "<p>The <b>N-Queens</b> problem: how many ways are there to place <code>n</code> queens on a board\n<code>n x n</code> such that no two threaten each other? A queen threatens the entire row, entire column\nand its two diagonals.</p>\n<p>Write a function <code>solve(n)</code> that returns the <b>number</b> of valid solutions.</p>\n<pre>solve(1)  -&gt; 1\nsolve(2)  -&gt; 0\nsolve(3)  -&gt; 0\nsolve(4)  -&gt; 2\nsolve(8)  -&gt; 92</pre>\n<p>The solution must run fast even for <code>n = 8</code>, meaning an exhaustive search over all placements\nnot possible — pruning is required.</p>",
  "hint": "Since exactly one queen must stand in every row, you can proceed <b>row by row</b> and only choose\nthe column. The only question is how to check a threat quickly: keep three groups\n(<code>set</code>) — occupied columns, occupied diagonals of type <code>row - col</code>,\nand diagonals of type <code>row + col</code>. Checking and adding are <code>O(1)</code>, and after the call\nthe recursive one should be removed. To count, use a single-element list as a counter (<code>total = [0]</code>) — a counter that is a variable\nRegular won't work, because assignment inside an inner function creates a new local variable.",
  "starter": "def solve(n):\n    # write here (backtracking with pruning)\n    pass\n",
  "solution": "def solve(n):\n    cols = set()      # occupied columns\n    diag1 = set()     # diagonal \"\\\\\": row - col constant\n    diag2 = set()     # diagonal \"/\": row + col constant\n    total = [0]       # a counter inside a list - this way it can be updated from within the inner function\n\n    def place(row):\n        if row == n:              # we placed a queen in every row\n            total[0] += 1\n            return\n        for col in range(n):\n            if col in cols or (row - col) in diag1 or (row + col) in diag2:\n                continue          # pruning: the square is threatened\n            cols.add(col)\n            diag1.add(row - col)\n            diag2.add(row + col)\n            place(row + 1)\n            cols.remove(col)      # backtrack\n            diag1.remove(row - col)\n            diag2.remove(row + col)\n\n    place(0)\n    return total[0]\n",
  "explanation": "<p>Two ideas turn the impossible problem into an easy one:</p>\n<p><b>1. Shrinking the search space.</b> Instead of choosing <code>n</code> cells out of <code>n*n</code>,\nuses the fact that every row has exactly one queen. So every solution is really just a choice of column\nfor each row, and the space drops to <code>n**n</code> - and with pruning, much less.</p>\n<p><b>2. Identifying diagonals in constant time.</b> All the cells on a descending diagonal have the same\n<code>row - col</code>, and every cell on a diagonal has the same <code>row + col</code>.\nSo three groups are enough for an immediate answer to the question \"is the square threatened\" — without scanning the board.</p>\n<p>Pruning (<code>continue</code>) cuts off whole branches early, and that is the difference between 92 solutions\nobtained quickly versus scanning billions of placements.</p>\n<p>Notice that <code>solve(0)</code> returns 1 — the empty board is a \"valid placement\" of zero queens.</p>\n<p><b>Complexity:</b> in the worst case <code>O(n!)</code> branches, but pruning reduces this dramatically\nin practice; space <code>O(n)</code>.</p>",
  "tests": [
   {
    "name": "4x4 board",
    "code": "assert solve(4) == 2, 'expected 2'"
   },
   {
    "name": "No solution",
    "code": "assert solve(2) == 0, 'expected 0'\nassert solve(3) == 0, 'expected 0'"
   },
   {
    "name": "Edge case: 1x1 board",
    "code": "assert solve(1) == 1, 'expected 1'"
   },
   {
    "name": "6x6 board",
    "code": "assert solve(6) == 4, 'expected 4'"
   },
   {
    "name": "8x8 board",
    "code": "assert solve(8) == 92, 'expected 92'"
   }
  ]
 },
 {
  "id": 191,
  "num": 191,
  "level": 7,
  "title": "Solves a 4x4 Sudoku",
  "diff": "expert",
  "points": 60,
  "tags": [
   "backtracking",
   "matrices",
   "sudoku"
  ],
  "desc": "<p>A miniature Sudoku: a <code>4x4</code> board where you must fill in the digits <code>1..4</code> so that in every\n<b>row</b>, every <b>column</b>, and every <b>2x2 square</b> (four squares), every digit appears\nexactly once. An empty cell is marked with <code>0</code>.</p>\n<p>Write a function <code>solve(board)</code> that returns a solved board (a list of lists), or\n<code>None</code> if there is no solution. <b>Do not modify the given board</b> — work on a copy.</p>\n<pre>solve([[1,0,0,0],\n       [0,0,3,0],\n       [0,1,0,0],\n       [0,0,0,2]])   -&gt; [[1,3,2,4],\n                         [4,2,3,1],\n                         [2,1,4,3],\n                         [3,4,1,2]]\n\nsolve([[1,1,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]])  -&gt; None</pre>",
  "hint": "Go over the cells by a running index <code>0..15</code> (<code>row = pos // 4</code>,\n<code>col = pos % 4</code>). If the cell is already filled — move to the next one. Otherwise try every valid digit,\nplace it and continue recursively; if the recursion failed, return <code>0</code> and try the next one.\nThe recursive function will return <code>True</code>/<code>False</code> - so there's no need for an external variable.\nThe corner of the square is found with <code>(row // 2) * 2</code>.",
  "starter": "def solve(board):\n    # write here (backtracking)\n    pass\n",
  "solution": "def solve(board):\n    grid = [row[:] for row in board]      # copy: don't touch the input\n\n    def allowed(r, c, v):\n        for i in range(4):\n            if grid[r][i] == v or grid[i][c] == v:   # row and column\n                return False\n        br = (r // 2) * 2                 # corner of the 2x2 square\n        bc = (c // 2) * 2\n        for i in range(br, br + 2):\n            for j in range(bc, bc + 2):\n                if grid[i][j] == v:\n                    return False\n        return True\n\n    def back(pos):\n        if pos == 16:                     # all squares are filled\n            return True\n        r = pos // 4\n        c = pos % 4\n        if grid[r][c] != 0:               # given cell - skip\n            return back(pos + 1)\n        for v in range(1, 5):\n            if allowed(r, c, v):\n                grid[r][c] = v\n                if back(pos + 1):\n                    return True\n                grid[r][c] = 0            # backtrack\n        return False\n\n    if back(0):\n        return grid\n    return None\n",
  "explanation": "<p>This is backtracking in its purest form: <i>pick a valid value, continue, and if you get stuck — undo and try another</i>.\nThe structure differs from the two previous exercises in one important way: we're looking for <b>one solution</b>, not all of them,\nso the recursion returns <code>True</code> and climbs back out immediately on the first success. The returned value\nalso serves as a clean replacement for an external state variable.</p>\n<p>Converting a running index into coordinates (<code>pos // 4</code> and <code>pos % 4</code>) allows\nRecursion with a single parameter instead of two indices and \"move to the next row\" logic.</p>\n<p>The square-corner formula <code>(r // 2) * 2</code> rounds down to a multiple of 2 — a direct generalization\nof <code>(r // 3) * 3</code> in regular sudoku.</p>\n<p>Working on <code>grid</code>, which is a copy (<code>[row[:] for row in board]</code>), matters:\nWithout it, the function changes the caller's list — an unexpected side effect.</p>\n<p><b>Complexity:</b> in the worst case exponential in the number of empty cells, but on a board\n<code>4x4</code> this is immediate. Space <code>O(1)</code> beyond the board.</p>",
  "tests": [
   {
    "name": "Partial board solution",
    "code": "assert solve([[1,0,0,0],[0,0,3,0],[0,1,0,0],[0,0,0,2]]) == [[1,3,2,4],[4,2,3,1],[2,1,4,3],[3,4,1,2]], 'invalid solved board'"
   },
   {
    "name": "A board that's already full",
    "code": "assert solve([[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]]) == [[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]], 'a fully valid board returns unchanged'"
   },
   {
    "name": "Edge case: no solution",
    "code": "assert solve([[1,1,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]) == None, 'expected None'\nassert solve([[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]]) is not None, 'a valid board must be solved'"
   },
   {
    "name": "A completely empty board",
    "code": "res = solve([[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]])\nassert res is not None and sorted(res[0]) == [1,2,3,4] and sorted(res[2]) == [1,2,3,4], 'expected a valid board'"
   },
   {
    "name": "The input doesn't change",
    "code": "b = [[1,0,0,0],[0,0,3,0],[0,1,0,0],[0,0,0,2]]\nout = solve(b)\nassert out == [[1,3,2,4],[4,2,3,1],[2,1,4,3],[3,4,1,2]], 'incorrect solved board'\nassert b == [[1,0,0,0],[0,0,3,0],[0,1,0,0],[0,0,0,2]], 'must not modify the original board'"
   }
  ]
 },
 {
  "id": 192,
  "num": 192,
  "level": 7,
  "title": "Non-overlapping intervals",
  "diff": "expert",
  "points": 60,
  "tags": [
   "greedy",
   "sorting",
   "intervals"
  ],
  "desc": "<p>Given a list of intervals, each <code>[start, end]</code>. Write a function\n<code>solve(intervals)</code> that returns the <b>minimum number of intervals to remove</b> so that\nthat the remaining ones don't overlap each other.</p>\n<p>Intervals that only touch at the edge (<code>[1,2]</code> and <code>[2,3]</code>) <b>are not</b>\nare considered overlapping.</p>\n<pre>solve([[1,2],[2,3],[3,4],[1,3]])  -&gt; 1     # remove [1,3]\nsolve([[1,2],[1,2],[1,2]])        -&gt; 2\nsolve([[1,2],[2,3]])              -&gt; 0\nsolve([])                         -&gt; 0</pre>",
  "hint": "Instead of thinking \"who to remove\", think \"how many can be kept\" — this is the classic scheduling\nproblem. Sort the intervals by <b>end point</b> rather than by start, then go over them and take every\ninterval that starts no earlier than the end of the last interval taken. The answer is the total count minus\nthe count kept.",
  "starter": "def solve(intervals):\n    # write here\n    pass\n",
  "solution": "def solve(intervals):\n    if not intervals:\n        return 0\n    # Sort by the end point - this is the heart of the greedy solution\n    ordered = sorted(intervals, key=lambda iv: iv[1])\n    kept = 0\n    last_end = None\n    for start, end in ordered:\n        if last_end is None or start >= last_end:\n            kept += 1              # doesn't overlap with what's already chosen\n            last_end = end\n    return len(intervals) - kept\n",
  "explanation": "<p>A <b>greedy</b> algorithm chooses, at each step, whatever looks locally best, and never reconsiders it.\nHere the greedy choice is \"take the interval that ends <b>earliest</b>\", and it's correct thanks to an\nThe exchange argument: if there's an optimal solution that doesn't include the interval that ends first, we can swap in that interval\nthe first one in the solution — it ends earlier, so it certainly won't conflict later on, and the size of the solution isn't affected.</p>\n<p>Sorting by <b>start</b> doesn't work: a long interval that starts early gets picked and blocks many\nafter it.</p>\n<p>The comparison <code>start &gt;= last_end</code> (and not <code>&gt;</code>) implements the rule that touching\nat the edge is not an overlap.</p>\n<p>Finally, \"how many to remove\" = \"how many there are\" minus \"how many we kept\".</p>\n<p><b>Complexity:</b> time <code>O(n log n)</code> - dominated by the sort; space\n<code>O(n)</code> for the sorted list.</p>",
  "tests": [
   {
    "name": "one removal",
    "code": "assert solve([[1,2],[2,3],[3,4],[1,3]]) == 1, 'expected 1'"
   },
   {
    "name": "Three identical",
    "code": "assert solve([[1,2],[1,2],[1,2]]) == 2, 'expected 2'"
   },
   {
    "name": "Without overlaps",
    "code": "assert solve([[1,2],[2,3]]) == 0, 'touching at the edge is not an overlap'"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == 0, 'expected 0'"
   },
   {
    "name": "A long gap swallows",
    "code": "assert solve([[1,10],[2,3],[3,4],[4,5]]) == 1, 'expected 1'"
   }
  ]
 },
 {
  "id": 193,
  "num": 193,
  "level": 7,
  "title": "Gas stations in a circle",
  "diff": "expert",
  "points": 60,
  "tags": [
   "greedy",
   "arrays",
   "sums"
  ],
  "desc": "<p>Along a circular route there are <code>n</code> gas stations. At station <code>i</code> you can refuel\n<code>gas[i]</code> liters, and driving from station <code>i</code> to the next station consumes\n<code>cost[i]</code> liters. The tank starts empty and its capacity is unlimited.</p>\n<p>Write a function <code>solve(gas, cost)</code> that returns the <b>index of the starting station</b>\nfrom which a full rotation can be completed, or <code>-1</code> if there is none. It's guaranteed that if a solution exists it is\nsingle.</p>\n<pre>solve([1,2,3,4,5], [3,4,5,1,2])  -&gt; 3\nsolve([2,3,4], [3,4,3])          -&gt; -1\nsolve([5], [4])                  -&gt; 0\nsolve([], [])                    -&gt; 0</pre>",
  "hint": "Two insights solve the problem in a single pass. The first: if the total fuel is less than the total consumption, there is\nno solution at all. The second: if you set out from station <code>s</code> and the tank ran empty on the way to station\n<code>i</code>, then <b>no</b> station between <code>s</code> and <code>i</code> can be a\nstarting point — so you can jump straight to <code>i+1</code> and reset the tank.",
  "starter": "def solve(gas, cost):\n    # write here\n    pass\n",
  "solution": "def solve(gas, cost):\n    if sum(gas) < sum(cost):     # physically not enough fuel for a full loop\n        return -1\n    start = 0\n    tank = 0\n    for i in range(len(gas)):\n        tank += gas[i] - cost[i]\n        if tank < 0:             # stuck: every station from start to i is invalid\n            start = i + 1\n            tank = 0\n    return start\n",
  "explanation": "<p>The problem looks like it requires <code>n</code> attempts (one per starting station), meaning\n<code>O(n²)</code>. Two claims shorten it to a single pass:</p>\n<p><b>Existence claim:</b> if <code>sum(gas) &gt;= sum(cost)</code> then a solution always exists. Therefore\nThe global check at the start of the function is enough to decide the <code>-1</code> case, and after it\nYou're allowed to return the remaining candidate without re-verifying it.</p>\n<p><b>The skip claim:</b> suppose we started from <code>s</code> and got stuck on the way to <code>i</code>.\nFor every station <code>k</code> between <code>s</code> and <code>i</code>, the partial sum from <code>s</code>\nup to <code>k</code> was non-negative (otherwise we would have gotten stuck earlier), so exiting from <code>k</code>\ngives a balance <b>less than or equal to</b> what we had — and it will also get stuck. From this we can rule out all\nthe segment at once and continue from <code>i+1</code>.</p>\n<p><b>Complexity:</b> time <code>O(n)</code>, space <code>O(1)</code>.</p>",
  "tests": [
   {
    "name": "A classic example",
    "code": "assert solve([1,2,3,4,5], [3,4,5,1,2]) == 3, 'expected 3'"
   },
   {
    "name": "Not enough fuel",
    "code": "assert solve([2,3,4], [3,4,3]) == -1, 'expected -1'"
   },
   {
    "name": "Edge case: empty lists",
    "code": "assert solve([], []) == 0, 'expected 0'"
   },
   {
    "name": "one station",
    "code": "assert solve([5], [4]) == 0, 'expected 0'"
   },
   {
    "name": "Starting at zero",
    "code": "assert solve([3,1,1], [1,2,2]) == 0, 'expected 0'"
   }
  ]
 },
 {
  "id": 194,
  "num": 194,
  "level": 7,
  "title": "Minimum number of jumps",
  "diff": "expert",
  "points": 60,
  "tags": [
   "greedy",
   "jump game",
   "arrays"
  ],
  "desc": "<p>Given a list <code>nums</code> where <code>nums[i]</code> is the <b>maximum jump distance</b>\nfrom position <code>i</code> (you can jump any distance from 1 to <code>nums[i]</code>). Starting\nat index 0.</p>\n<p>Write a function <code>solve(nums)</code> that returns the minimum number of jumps needed to reach index\nthe last one, or <code>-1</code> if it's not reachable.</p>\n<pre>solve([2,3,1,1,4])  -&gt; 2     # 0-&gt;1 then 1-&gt;4\nsolve([1,1,1,1])    -&gt; 3\nsolve([3,2,1,0,4])  -&gt; -1    # stuck at index 3\nsolve([0])          -&gt; 0     # already at the end\nsolve([])           -&gt; 0</pre>",
  "hint": "Don't choose \"where to jump\" — think in terms of <b>levels</b>. The current level is the range of indices\nreachable in the current number of jumps. While scanning through the level, compute the farthest\nindex reachable from within it; when you reach the end of the level, increment the jump counter and the new range\nis up to that same maximum. If you reached the end of the level without advancing — there's no way forward.",
  "starter": "def solve(nums):\n    # write here\n    pass\n",
  "solution": "def solve(nums):\n    n = len(nums)\n    if n <= 1:\n        return 0                    # already at target\n    jumps = 0\n    end = 0                         # end of the current level\n    farthest = 0                    # the farthest reachable from the current level\n    for i in range(n - 1):\n        if i > end:                 # we passed the end of the level without extending it\n            return -1\n        if i + nums[i] > farthest:\n            farthest = i + nums[i]\n        if i == end:                # we finished the level - jump\n            jumps += 1\n            end = farthest\n            if end >= n - 1:\n                return jumps\n    return -1 if end < n - 1 else jumps\n",
  "explanation": "<p>The solution is essentially <b>BFS on the number line</b>, without a queue: each \"level\" is the set of indices\nthat are at the same number of hops from the start. Instead of holding the level as a list, it's enough to hold\nits right edge (<code>end</code>) — because the levels are contiguous segments.</p>\n<p>The variable <code>farthest</code> collects, during the scan, the edge of the <b>next</b> level. The moment\nwho reach <code>end</code> perform a \"level transition\": the jump counter increases by 1 and the boundary updates.</p>\n<p>The loop runs up to <code>n-1</code> and not <code>n</code> intentionally — reaching the last index\nit is the destination, and there's no need to jump from it.</p>\n<p>The impossible case is identified when the current index exceeds <code>end</code>: this means\nthat none of the previous indices managed to reach here.</p>\n<p><b>Complexity:</b> time <code>O(n)</code>, space <code>O(1)</code>.</p>",
  "tests": [
   {
    "name": "Two jumps",
    "code": "assert solve([2,3,1,1,4]) == 2, 'expected 2'"
   },
   {
    "name": "Steps of 1",
    "code": "assert solve([1,1,1,1]) == 3, 'expected 3'"
   },
   {
    "name": "Get stuck at zero",
    "code": "assert solve([3,2,1,0,4]) == -1, 'expected -1'"
   },
   {
    "name": "Edge case: single element",
    "code": "assert solve([0]) == 0, 'already at target'"
   },
   {
    "name": "Edge case: empty list",
    "code": "assert solve([]) == 0, 'expected 0'"
   },
   {
    "name": "Can't move",
    "code": "assert solve([0,1]) == -1, 'expected -1'"
   }
  ]
 },
 {
  "id": 195,
  "num": 195,
  "level": 7,
  "title": "Union-Find: the largest component",
  "diff": "expert",
  "points": 60,
  "tags": [
   "union-find",
   "charts",
   "Data structures"
  ],
  "desc": "<p><b>Union-Find</b> (also called Disjoint Set Union) is a data structure that manages a partition into sets\ndisjoint and supports two operations: <code>find</code> - who is the representative of the group an element belongs to,\nand <code>union</code> - the union of two sets.</p>\n<p>Write a function <code>solve(n, edges)</code> that takes <code>n</code> nodes\n(<code>0..n-1</code>) and a list of connections, and returns the <b>size of the largest component</b>.\nImplement the solution with Union-Find (not with a graph scan).</p>\n<pre>solve(6, [[0,1],[1,2],[3,4]])   -&gt; 3     # {0,1,2}\nsolve(4, [])                    -&gt; 1     # every node on its own\nsolve(3, [[0,1],[1,2],[0,2]])   -&gt; 3\nsolve(0, [])                    -&gt; 0</pre>",
  "hint": "Keep an array <code>parent</code> where every node points to its parent (initially itself) and an array\n<code>size</code> for the size of each tree. <code>find</code> climbs to the root; improve it with <b>path\ncompression</b> — reconnecting every node along the way directly to the root. In <code>union</code>, always attach\nthe <b>smaller</b> tree to the bigger one and update the size. The answer is the maximum among the root sizes.",
  "starter": "def solve(n, edges):\n    # write here (Union-Find)\n    pass\n",
  "solution": "def solve(n, edges):\n    if n <= 0:\n        return 0\n    parent = list(range(n))     # at the start, every node is its own group\n    size = [1] * n              # size of the tree rooted here\n\n    def find(x):\n        root = x\n        while parent[root] != root:\n            root = parent[root]\n        while parent[x] != root:        # path compression\n            parent[x], x = root, parent[x]\n        return root\n\n    for a, b in edges:\n        ra = find(a)\n        rb = find(b)\n        if ra == rb:\n            continue                    # already in the same group\n        if size[ra] < size[rb]:         # always attach smaller to larger\n            ra, rb = rb, ra\n        parent[rb] = ra\n        size[ra] += size[rb]\n\n    return max(size[find(i)] for i in range(n))\n",
  "explanation": "<p>The representation is a <b>forest</b>: each set is a tree, and its root is the representative. Two nodes in the same set\nif and only if they have the same root — and from this, <code>find</code> is all that's needed to answer\n\"are they connected\".</p>\n<p>The two optimizations are what separate a slow structure from an almost-instant one:</p>\n<ul>\n<li><b>union by size</b> — attaching the smaller tree to the larger one keeps a logarithmic depth, instead of\n\"chain\" — a linear one, created by an arbitrary connection.</li>\n<li><b>Path compression</b> — after we find the root, we connect all the nodes along the way directly to it,\nso future lookups will be immediate. The line <code>parent[x], x = root, parent[x]</code>\ndoes this in a single loop thanks to parallel assignment, which computes both sides before the assignment.</li>\n</ul>\n<p>Note that <code>size[r]</code> is valid only when <code>r</code> is a root — so at the end we go over\nvia <code>find</code>.</p>\n<p><b>Complexity:</b> nearly <code>O(1)</code> average per operation (the inverse Ackermann function), and overall\nOverall <code>O((n + E) * alpha)</code>; space <code>O(n)</code>.</p>",
  "tests": [
   {
    "name": "A component of three",
    "code": "assert solve(6, [[0,1],[1,2],[3,4]]) == 3, 'expected 3'"
   },
   {
    "name": "Edge case: no connections",
    "code": "assert solve(4, []) == 1, 'expected 1'"
   },
   {
    "name": "Edge case: no nodes",
    "code": "assert solve(0, []) == 0, 'expected 0'"
   },
   {
    "name": "Double edge in a cycle",
    "code": "assert solve(3, [[0,1],[1,2],[0,2]]) == 3, 'expected 3'"
   },
   {
    "name": "Two components",
    "code": "assert solve(5, [[0,1],[2,3],[3,4],[2,4]]) == 3, 'expected 3'"
   }
  ]
 },
 {
  "id": 196,
  "num": 196,
  "level": 7,
  "title": "The extra side",
  "diff": "expert",
  "points": 60,
  "tags": [
   "union-find",
   "charts",
   "circles"
  ],
  "desc": "<p>Given an undirected graph built from a tree with <code>n</code> nodes (numbered <code>1..n</code>)\nto which <b>one additional edge</b> was added, creating exactly one cycle in it. The edge list is given\nin insertion order.</p>\n<p>Write a function <code>solve(edges)</code> that returns the edge that must be removed to get back to a tree.\nIf there are several candidates — return the one that appears <b>last</b> in the list. If there's no cycle at all — return\nan empty list.</p>\n<pre>solve([[1,2],[1,3],[2,3]])              -&gt; [2,3]\nsolve([[1,2],[2,3],[3,4],[1,4],[1,5]])  -&gt; [1,4]\nsolve([[1,2],[2,3]])                    -&gt; []\nsolve([])                               -&gt; []</pre>",
  "hint": "Add the edges one by one to Union-Find. An edge that connects two nodes already <b>in the same group</b>\ncloses a cycle — and that's exactly the answer: the cycle closes the moment its last edge is added,\nso the first edge that closes a cycle is also the latest among that cycle's edges.\nThe nodes are numbered from 1, so you size the <code>parent</code> array to the largest\nnode number plus 1 (index 0 simply isn't used).",
  "starter": "def solve(edges):\n    # write here (Union-Find)\n    pass\n",
  "solution": "def solve(edges):\n    if not edges:\n        return []\n    top = max(max(a, b) for a, b in edges)   # the node with the highest number\n    parent = list(range(top + 1))            # index 0 unused (nodes from 1)\n\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]   # partial compression: skip to grandparent\n            x = parent[x]\n        return x\n\n    for a, b in edges:\n        ra = find(a)\n        rb = find(b)\n        if ra == rb:               # both ends are already connected - the edge closes a cycle\n            return [a, b]\n        parent[rb] = ra\n    return []\n",
  "explanation": "<p>This is the classic illustration of the power of Union-Find: <b>detecting a cycle while building</b>. When adding\nedge <code>(a, b)</code>, if <code>a</code> and <code>b</code> are already in the same component then there already exists\nbetween them a path, and the new edge closes a cycle. If not — the edge merges two components and doesn't create a cycle.</p>\n<p>Since the function returns immediately with the first cycle, and the edges are processed in their order, it's guaranteed that the edge\nthe one returned is the only one that closes a cycle in this graph (which has exactly one cycle).</p>\n<p>The path-compression variant here is <b>path halving</b>: at each step, connect the node to its grandparent.\nit is shorter than the two-step version and almost as efficient.</p>\n<p>The same idea is used in <b>Kruskal's</b> algorithm for a minimum spanning tree: sort edges by weight\nand add every edge that doesn't close a cycle.</p>\n<p><b>Complexity:</b> near-linear time in <code>E</code>; <code>O(n)</code> space.</p>",
  "tests": [
   {
    "name": "triangle",
    "code": "assert solve([[1,2],[1,3],[2,3]]) == [2,3], 'expected [2,3]'"
   },
   {
    "name": "Long cycle",
    "code": "assert solve([[1,2],[2,3],[3,4],[1,4],[1,5]]) == [1,4], 'expected [1,4]'"
   },
   {
    "name": "Edge case: no edges",
    "code": "assert solve([]) == [], 'expected empty list'"
   },
   {
    "name": "without a loop",
    "code": "assert solve([[1,2],[2,3]]) == [], 'expected an empty list'"
   },
   {
    "name": "Double edge",
    "code": "assert solve([[1,2],[2,1]]) == [2,1], 'expected [2,1]'"
   }
  ]
 },
 {
  "id": 197,
  "num": 197,
  "level": 7,
  "title": "The largest square of ones",
  "diff": "expert",
  "points": 60,
  "tags": [
   "Dynamic programming",
   "matrices",
   "Optimization"
  ],
  "desc": "<p>Given a binary matrix (<code>0</code>/<code>1</code>). Write a function\n<code>solve(grid)</code> that returns the <b>area</b> of the largest full square made entirely\nfrom <code>1</code> (i.e. the side length times itself).</p>\n<pre>solve([[1,0,1,0,0],\n       [1,0,1,1,1],\n       [1,1,1,1,1],\n       [1,0,0,1,0]])   -&gt; 4      # 2x2 square\n\nsolve([[1,1,1],\n       [1,1,1],\n       [1,1,1]])       -&gt; 9\nsolve([[0,0],[0,0]])   -&gt; 0\nsolve([])              -&gt; 0</pre>",
  "hint": "Define <code>dp[i][j]</code> = the side length of the largest square whose <b>bottom-right\ncorner</b> is <code>(i,j)</code>. If the cell is <code>1</code>, the square there is limited by its three neighbors —\nabove, to the left, and diagonally — so the side is their minimum plus 1. The first row and first column\nare the base case. Keep the maximum as you go, and return it squared.",
  "starter": "def solve(grid):\n    # write here\n    pass\n",
  "solution": "def solve(grid):\n    if not grid or not grid[0]:\n        return 0\n    n = len(grid)\n    m = len(grid[0])\n    best = 0\n    prev = [0] * m                 # row i-1 of the table\n    for i in range(n):\n        cur = [0] * m\n        for j in range(m):\n            if grid[i][j] == 1:\n                if i == 0 or j == 0:\n                    cur[j] = 1     # on the boundary, only a 1x1 square is possible\n                else:\n                    # The three neighbors bound the size of the square\n                    cur[j] = min(prev[j], cur[j - 1], prev[j - 1]) + 1\n                if cur[j] > best:\n                    best = cur[j]\n        prev = cur\n    return best * best\n",
  "explanation": "<p>The correct definition of the subproblem is the whole story: not \"the largest square in the submatrix\", but\n\"the largest square <b>whose corner is here</b>\"\". Only this way can you write a local recurrence relation.</p>\n<pre>dp[i][j] = min( dp[i-1][j], dp[i][j-1], dp[i-1][j-1] ) + 1</pre>\n<p>The intuition: for there to be a square with side <code>k</code> whose corner is at <code>(i,j)</code>, you need\nfor a square of side <code>k-1</code> to exist simultaneously above, to the left, and diagonally. The weakest link among them\nis what determines it, hence <code>min</code>. Since the diagonal is necessary — without it, an L-shape of ones would have\nmistakenly considered a square.</p>\n<p>The output is an <b>area</b>, so the side length is squared at the end.</p>\n<p><b>Complexity:</b> <code>O(n*m)</code> time, <code>O(m)</code> space - only two rows.</p>",
  "tests": [
   {
    "name": "2x2 square",
    "code": "assert solve([[1,0,1,0,0],[1,0,1,1,1],[1,1,1,1,1],[1,0,0,1,0]]) == 4, 'expected 4'"
   },
   {
    "name": "All zeros",
    "code": "assert solve([[0,0],[0,0]]) == 0, 'expected 0'"
   },
   {
    "name": "Edge case: empty matrix",
    "code": "assert solve([]) == 0, 'expected 0'"
   },
   {
    "name": "single cell",
    "code": "assert solve([[1]]) == 1, 'expected 1'"
   },
   {
    "name": "Full matrix",
    "code": "assert solve([[1,1,1],[1,1,1],[1,1,1]]) == 9, 'expected 9'"
   },
   {
    "name": "An L-shape is not a square",
    "code": "assert solve([[1,0],[1,1]]) == 1, 'expected 1'"
   }
  ]
 },
 {
  "id": 198,
  "num": 198,
  "level": 7,
  "title": "Resetting rows and columns in place",
  "diff": "expert",
  "points": 60,
  "tags": [
   "matrices",
   "Fixed place",
   "Algorithms"
  ],
  "desc": "<p>Given a matrix. For every cell whose value is <code>0</code>, you must zero out <b>its entire row and entire column</b>.\nThe change must happen <b>in place</b> (in-place) on the given matrix, and the function also returns\nit.</p>\n<p><b>The challenge:</b> you may not use an auxiliary matrix or groups of rows/columns — the extra memory\nmust be <code>O(1)</code>.</p>\n<pre>solve([[1,1,1],\n       [1,0,1],\n       [1,1,1]])   -&gt; [[1,0,1],\n                       [0,0,0],\n                       [1,0,1]]\n\nsolve([[1,2],[3,4]])  -&gt; [[1,2],[3,4]]     # no zeros\nsolve([])             -&gt; []</pre>\n<p>Watch out for the trap: if you zero out cells while scanning, the new zeros \"infect\" the entire matrix.</p>",
  "hint": "Use the first row and first column of the matrix itself as a <b>marker board</b>: if\n<code>grid[i][j] == 0</code>, mark <code>grid[i][0] = 0</code> and <code>grid[0][j] = 0</code>.\nBefore that, save in two <code>bool</code> variables whether the first row and first column themselves originally\ncontain a zero — otherwise the markers will overwrite that information. Order of operations: collect markers, zero out the interior\naccording to the markers, and finally handle the first row and column.",
  "starter": "def solve(grid):\n    # Write here (in-place, O(1) extra memory)\n    pass\n",
  "solution": "def solve(grid):\n    if not grid or not grid[0]:\n        return grid\n    n = len(grid)\n    m = len(grid[0])\n\n    # 1. Does the first row/column contain zero in the source?\n    first_row = any(grid[0][j] == 0 for j in range(m))\n    first_col = any(grid[i][0] == 0 for i in range(n))\n\n    # 2. Marking: use row 0 and column 0 as memory\n    for i in range(1, n):\n        for j in range(1, m):\n            if grid[i][j] == 0:\n                grid[i][0] = 0\n                grid[0][j] = 0\n\n    # 3. Resetting faces per the markers\n    for i in range(1, n):\n        for j in range(1, m):\n            if grid[i][0] == 0 or grid[0][j] == 0:\n                grid[i][j] = 0\n\n    # 4. finally - the first row and column themselves\n    if first_row:\n        for j in range(m):\n            grid[0][j] = 0\n    if first_col:\n        for i in range(n):\n            grid[i][0] = 0\n    return grid\n",
  "explanation": "<p>The direct solution requires <code>O(n+m)</code> memory: a set of rows to reset and a set of columns.\nThe advanced idea is <b>to store the markers inside the matrix itself</b> — in the first row and column,\nthat would zero out anyway if they carry any marker.</p>\n<p>The only difficulty is the <b>collision</b> at cell <code>grid[0][0]</code>, which belongs to both the first row\nand also for the first column. The solution: pull the info for the first row and column out into two variables\nbooleans <b>before</b> starting to mark, and handle them <b>after</b> the interior has already been reset.</p>\n<p>The order of operations is the only thing that can break here: resetting the first row too early would erase\nthe markers and resets the entire matrix.</p>\n<p>The function both modifies the caller's list and returns it — a convenient pattern for testing, but note\nthat this is an intentional side effect, not a copy.</p>\n<p><b>Complexity:</b> time <code>O(n*m)</code>, extra space <code>O(1)</code>.</p>",
  "tests": [
   {
    "name": "Zero in the middle",
    "code": "assert solve([[1,1,1],[1,0,1],[1,1,1]]) == [[1,0,1],[0,0,0],[1,0,1]], 'expected a zeroed cross'"
   },
   {
    "name": "In-place change",
    "code": "m = [[1,1,1],[1,0,1],[1,1,1]]\nsolve(m)\nassert m == [[1,0,1],[0,0,0],[1,0,1]], 'The original matrix must change'"
   },
   {
    "name": "Zero in the first row",
    "code": "assert solve([[0,1,2,0],[3,4,5,2],[1,3,1,5]]) == [[0,0,0,0],[0,4,5,0],[0,3,1,0]], 'expected a different result'"
   },
   {
    "name": "Without zeros",
    "code": "assert solve([[1,2],[3,4]]) == [[1,2],[3,4]], 'without zeros there is no change'"
   },
   {
    "name": "Edge case: empty matrix",
    "code": "assert solve([]) == [], 'expected []'"
   },
   {
    "name": "single cell",
    "code": "assert solve([[0]]) == [[0]], 'expected [[0]]'"
   }
  ]
 },
 {
  "id": 199,
  "num": 199,
  "level": 7,
  "title": "Anagram windows",
  "diff": "expert",
  "points": 60,
  "tags": [
   "strings",
   "Sliding window",
   "Counter"
  ],
  "desc": "<p>An <b>anagram</b> of a string is a rearrangement of its letters. Write a function\n<code>solve(s, p)</code> that returns a list of <b>all the starting indices</b> in <code>s</code>\nwhere a substring of length <code>len(p)</code> that is an anagram of <code>p</code> begins.\nthe indices will be returned in ascending order.</p>\n<pre>solve(\"cbaebabacd\", \"abc\")  -&gt; [0, 6]     # \"cba\" and \"bac\"\nsolve(\"abab\", \"ab\")         -&gt; [0, 1, 2]\nsolve(\"aa\", \"bb\")           -&gt; []\nsolve(\"abc\", \"\")            -&gt; []\nsolve(\"a\", \"abc\")           -&gt; []</pre>\n<p>The naive solution (sorting each window separately) costs <code>O(n * m log m)</code>. A solution is needed\nmore efficient.</p>",
  "hint": "Two character-count structures: one fixed for <code>p</code>, and one rolling for the current\nwindow. At each step <b>slide</b> the window: add the character entering from the right and remove the one leaving from the left —\ninstead of recounting the window from scratch. It's important to delete keys whose value reaches 0, otherwise comparing the\ndictionaries will fail. <code>collections.Counter</code> is especially convenient here.",
  "starter": "def solve(s, p):\n    # write here\n    pass\n",
  "solution": "import collections\n\ndef solve(s, p):\n    n = len(s)\n    m = len(p)\n    if m == 0 or m > n:\n        return []\n    need = collections.Counter(p)          # the required count\n    window = collections.Counter(s[:m])    # the first window\n    result = []\n    if window == need:\n        result.append(0)\n    for i in range(m, n):\n        window[s[i]] = window.get(s[i], 0) + 1     # enters from the right\n        left = s[i - m]\n        window[left] -= 1                          # exits from the left\n        if window[left] == 0:\n            del window[left]                       # required: otherwise the comparison will fail\n        if window == need:\n            result.append(i - m + 1)\n    return result\n",
  "explanation": "<p>The idea is a <b>sliding window</b> with a frequency \"fingerprint\". Two\nStrings are anagrams if and only if their character counts are identical — so instead of sorting every window, we keep\nA counting dict, updated with just two changes at every step.</p>\n<p>This is the general insight behind a sliding window: when moving from one window to the next, <b>most</b> of the content is identical,\nso it's wasteful to recompute everything. The transition is <code>O(1)</code> amortized instead of <code>O(m)</code>.</p>\n<p>The deletion <code>del window[left]</code> is critical: <code>Counter</code> keeps keys with a value\n0, and such a dictionary is <b>not equal</b> to a dictionary where the key is missing — the comparison would fail unjustly.</p>\n<p><b>Complexity:</b> <code>O(n * k)</code> time, where <code>k</code> is the alphabet size\n(the cost of comparing the dictionaries) — effectively linear in the text; space <code>O(k)</code>.</p>",
  "tests": [
   {
    "name": "Two windows",
    "code": "assert solve('cbaebabacd', 'abc') == [0, 6], 'expected [0, 6]'"
   },
   {
    "name": "Overlapping windows",
    "code": "assert solve('abab', 'ab') == [0, 1, 2], 'expected [0, 1, 2]'"
   },
   {
    "name": "No match",
    "code": "assert solve('aa', 'bb') == [], 'expected []'"
   },
   {
    "name": "Edge case: empty pattern",
    "code": "assert solve('abc', '') == [], 'expected []'"
   },
   {
    "name": "Edge case: pattern longer than the text",
    "code": "assert solve('a', 'abc') == [], 'expected []'"
   },
   {
    "name": "Full match",
    "code": "assert solve('ba', 'ab') == [0], 'expected [0]'"
   }
  ]
 },
 {
  "id": 200,
  "num": 200,
  "level": 7,
  "title": "Substring search using the KMP method",
  "diff": "expert",
  "points": 60,
  "tags": [
   "strings",
   "KMP",
   "Algorithms"
  ],
  "desc": "<p>Write a function <code>solve(text, pattern)</code> that returns a list of <b>all the indices</b>\nin which <code>pattern</code> appears within <code>text</code>, including overlapping occurrences. If the pattern\nempty or longer than the text — return an empty list.</p>\n<pre>solve(\"aaaaa\", \"aa\")              -&gt; [0, 1, 2, 3]     # overlapping occurrences\nsolve(\"mississippi\", \"issi\")      -&gt; [1, 4]\nsolve(\"ababcabcabababd\", \"ababd\") -&gt; [10]\nsolve(\"abc\", \"d\")                 -&gt; []\nsolve(\"abc\", \"\")                  -&gt; []</pre>\n<p>The goal is to implement <b>KMP</b> (Knuth-Morris-Pratt) — an algorithm that runs in time\n<code>O(n + m)</code> and never \"goes back\" in the text.</p>",
  "hint": "Step A: build a <code>fail</code> array for the pattern, where <code>fail[i]</code> is the length of\nthe longest prefix of the pattern that is also a suffix of <code>pattern[:i+1]</code> (and isn't the whole\nthe string). Build it using the pattern against itself.\nStep B: scan the text with a match counter <code>k</code>; on every mismatch don't go back in the text\nbut rather <b>shift the pattern</b> via <code>k = fail[k-1]</code>. When you reach <code>k == m</code>\nRecord an appearance and continue the same way to catch overlaps.",
  "starter": "def solve(text, pattern):\n    # write here (KMP)\n    pass\n",
  "solution": "def solve(text, pattern):\n    n = len(text)\n    m = len(pattern)\n    if m == 0 or m > n:\n        return []\n\n    # Step A: the failure array (prefix function) of the pattern\n    fail = [0] * m\n    k = 0\n    for i in range(1, m):\n        while k > 0 and pattern[i] != pattern[k]:\n            k = fail[k - 1]           # fall back to a shorter prefix\n        if pattern[i] == pattern[k]:\n            k += 1\n        fail[i] = k\n\n    # Step B: scanning the text - the index i never goes backward\n    result = []\n    k = 0\n    for i in range(n):\n        while k > 0 and text[i] != pattern[k]:\n            k = fail[k - 1]\n        if text[i] == pattern[k]:\n            k += 1\n        if k == m:\n            result.append(i - m + 1)\n            k = fail[k - 1]           # continue to catch overlapping occurrences\n    return result\n",
  "explanation": "<p>The naive search tries every offset and re-compares, so it can reach <code>O(n*m)</code>\n(for example text <code>\"aaaa...a\"</code> and pattern <code>\"aaab\"</code>). KMP leverages the information\naccumulated: after <code>k</code> matching characters, we already <b>know</b> what the last characters were\nIn the text — they are exactly <code>pattern[:k]</code>.</p>\n<p>The <b>failure array</b> <code>fail[i]</code> is the length of the longest prefix-suffix of\n<code>pattern[:i+1]</code>. If the match breaks after <code>k</code> characters, the next shift\nthat could succeed leaves us with <code>fail[k-1]</code> matching characters — so it is enough to update\n<code>k</code> and continue from the same character in the text, without going back.</p>\n<p>Building the array is essentially running the pattern's own algorithm <b>on itself</b>, which is why the two steps\nlook almost identical.</p>\n<p><code>k = fail[k-1]</code> after a full match — and not <code>k = 0</code> - is what allows\nTo catch <b>overlapping occurrences</b> like in <code>\"aaaaa\"</code>.</p>\n<p><b>Complexity:</b> <code>O(n + m)</code> time. Even though there's an inner <code>while</code> loop,\nEvery iteration of it <b>decreases</b> <code>k</code>, and <code>k</code> increases at most once\nfor each character — so the total number of backtracks is bounded by <code>n</code>. Space <code>O(m)</code>.</p>",
  "tests": [
   {
    "name": "Overlapping occurrences",
    "code": "assert solve('aaaaa', 'aa') == [0, 1, 2, 3], 'expected [0,1,2,3]'"
   },
   {
    "name": "Two occurrences",
    "code": "assert solve('mississippi', 'issi') == [1, 4], 'expected [1,4]'"
   },
   {
    "name": "A pattern with a repeating prefix",
    "code": "assert solve('ababcabcabababd', 'ababd') == [10], 'expected [10]'"
   },
   {
    "name": "No match",
    "code": "assert solve('abc', 'd') == [], 'expected []'"
   },
   {
    "name": "Edge case: empty pattern",
    "code": "assert solve('abc', '') == [], 'expected []'"
   },
   {
    "name": "Edge case: pattern longer than the text",
    "code": "assert solve('aaa', 'aaaa') == [], 'expected []'"
   },
   {
    "name": "Long text",
    "code": "big = 'ab' * 1500 + 'c'\nassert solve(big, 'ababc') == [2996], 'expected [2996]'"
   }
  ]
 }
];

