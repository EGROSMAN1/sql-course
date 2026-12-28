/* English text for the 30 daily challenges. Loaded after daily-challenges.js, which holds the shared logic. */
(function () {
  var T = {
    1: {"title": "First print", "desc": "An easy start: hello world!", "q": "Print the string <code>\"Hello, Python!\"</code>", "starter": "# Print the message:\n", "solution": "print(\"Hello, Python!\")", "hint": "Use the print() function"},
    2: {"title": "A simple calculation", "desc": "Variables and addition", "q": "Define two variables: <code>a = 25</code> and <code>b = 17</code>. Print their sum.", "starter": "a = 25\nb = 17\n\n# Print the sum:\n"},
    3: {"title": "String length", "desc": "len(), the most useful function", "q": "Given <code>name = \"Eliran Grossman\"</code>, print the number of characters.", "starter": "name = \"Eliran Grossman\"\n\n# Print the length:\n", "solution": "name = \"Eliran Grossman\"\nprint(len(name))"},
    4: {"title": "Counting words", "desc": "count() on strings", "q": "In the sentence \"to be or not to be, that is what to ask\", how many times does the word \"to\" appear?", "starter": "sentence = \"to be or not to be, that is what to ask\"\n\n# Count:\n", "solution": "sentence = \"to be or not to be, that is what to ask\"\nprint(sentence.count(\"to\"))", "hint": "sentence.count(\"to\")"},
    5: {"title": "Your first list", "desc": "Creating and printing a list", "q": "Create a list of 3 cities: \"Tel Aviv\", \"Jerusalem\", \"Haifa\". Print the list and then its first item.", "starter": "# Create the list:\ncities = \n\n# Print:\n", "solution": "cities = [\"Tel Aviv\", \"Jerusalem\", \"Haifa\"]\nprint(cities)\nprint(cities[0])", "hint": "cities = [\"Tel Aviv\", \"Jerusalem\", \"Haifa\"], then cities[0]"},
    6: {"title": "Average of numbers", "desc": "sum() and len()", "q": "Given the grades [88, 76, 92, 84, 70, 95], compute and print the average, rounded to a whole number.", "starter": "scores = [88, 76, 92, 84, 70, 95]\n\n# Compute the average:\n", "hint": "sum(scores) / len(scores), then round()"},
    7: {"title": "An if condition", "desc": "Basic conditions", "q": "Given <code>age = 17</code>: if the age is below 18 print \"Minor\", otherwise print \"Adult\".", "starter": "age = 17\n\n# Condition:\n", "solution": "age = 17\nif age < 18:\n    print(\"Minor\")\nelse:\n    print(\"Adult\")"},
    8: {"title": "A for loop", "desc": "range() and loops", "q": "Print the numbers from 1 to 5 (inclusive), each on its own line.", "starter": "# Loop:\nfor i in range(1, 6):\n    \n", "hint": "range(1, 6): note that 6 is not included"},
    9: {"title": "A dictionary", "desc": "A dictionary maps key to value", "q": "Create a dictionary of city to population: Tel Aviv=460000, Jerusalem=920000, Haifa=280000. Print the population of Jerusalem.", "starter": "cities = {\"Tel Aviv\": 460000, \"Jerusalem\": 920000, \"Haifa\": 280000}\n\n# Print Jerusalem:\n", "solution": "cities = {\"Tel Aviv\": 460000, \"Jerusalem\": 920000, \"Haifa\": 280000}\nprint(cities[\"Jerusalem\"])", "hint": "cities[\"Jerusalem\"]"},
    10: {"title": "Your first function", "desc": "def + return", "q": "Write a function <code>square(x)</code> that returns x squared. Test it with <code>print(square(7))</code>.", "starter": "# Define the function:\ndef square(x):\n    \n\n# Test:\nprint(square(7))"},
    11: {"title": "Maximum of a list", "desc": "max() and min()", "q": "From the temperatures [24, 19, 23, 27, 31, 17], find and print <b>the highest, the lowest and the difference</b>.", "starter": "temps = [24, 19, 23, 27, 31, 17]\n\n# Calculations:\n", "solution": "temps = [24, 19, 23, 27, 31, 17]\nhi = max(temps)\nlo = min(temps)\nprint(\"High:\", hi)\nprint(\"Low:\", lo)\nprint(\"Difference:\", hi - lo)", "hint": "max(temps), min(temps), and the subtraction"},
    12: {"title": "Filtering even numbers", "q": "From [1,2,3,4,5,6,7,8,9,10], print a list of the even numbers only.", "starter": "nums = [1,2,3,4,5,6,7,8,9,10]\n\n# Keep the even ones:\n"},
    13: {"title": "Load a DataFrame", "q": "Load <code>cities-weather</code> and print the table.", "starter": "# Load:\n"},
    14: {"title": "The shape of a DataFrame", "desc": "shape and columns", "q": "Load <code>real-estate</code> and print its <b>shape</b> (rows x columns) and its <b>columns</b>.", "starter": "df = data.load(\"real-estate\")\n\n# Print:\n"},
    15: {"title": "Filtering a DataFrame", "q": "Load <code>students</code> and keep only students with <code>math &gt; 85</code>. Print the result.", "starter": "df = data.load(\"students\")\n\n# Filter:\n"},
    16: {"title": "Sorting by a column", "q": "Load <code>salaries</code> and sort from the highest salary to the lowest. Print the top 3.", "starter": "df = data.load(\"salaries\")\n\n# Sort:\n"},
    17: {"title": "GroupBy and average", "q": "Load <code>salaries</code>, group by <code>department</code> and compute the <b>average salary</b> of each department.", "starter": "df = data.load(\"salaries\")\n\n# Group:\n"},
    18: {"title": "Adding a computed column", "desc": "A new column from a calculation", "q": "Load <code>cities-weather</code>. Add a column <code>feels_like</code> computed as temp + humidity/10. Print the table.", "hint": "Loop over the rows and compute"},
    19: {"title": "value_counts", "desc": "Counting by value", "q": "Load <code>telecom-churn</code>. Count how many customers are on each <code>plan</code>.", "starter": "df = data.load(\"telecom-churn\")\n\n# Count:\n"},
    20: {"title": "A compound condition", "q": "Load <code>telecom-churn</code>. Keep customers with <code>monthly_bill > 100</code> and <code>tenure_months > 40</code>. Print them.", "starter": "df = data.load(\"telecom-churn\")\n\n# Filter:\nresult = df.where(lambda r: r[\"monthly_bill\"] > 100 and r[\"tenure_months\"] > 40)\nprint(result)"},
    21: {"title": "Counting churned customers", "desc": "A real analysis task", "q": "From <code>telecom-churn</code>: what percentage of customers churned (churn=1)? Print it as \"X%\".", "starter": "df = data.load(\"telecom-churn\")\n\n# Compute the percentage:\n"},
    22: {"title": "An inverted dictionary", "q": "Given <code>cities = {\"TA\": 460000, \"JR\": 920000, \"HF\": 280000}</code>, invert it so that the numbers are the keys and the names are the values.", "starter": "cities = {\"TA\": 460000, \"JR\": 920000, \"HF\": 280000}\n\n# Invert:\n"},
    23: {"title": "Palindrome", "q": "Write a function <code>is_palindrome(s)</code> that returns True if the string reads the same in both directions. Test it on \"level\", \"python\" and \"abba\"."},
    24: {"title": "Fibonacci", "desc": "The Fibonacci sequence", "q": "Print the first 10 numbers of the Fibonacci sequence, where each number is the sum of the previous two. Start with 0, 1.", "starter": "# Fibonacci sequence:\na, b = 0, 1\nfor _ in range(10):\n    print(a)\n    a, b = b, a + b"},
    25: {"title": "Top N customers", "q": "From <code>telecom-churn</code>: find the 3 customers with the highest <code>monthly_bill</code>. Print their id and bill."},
    26: {"title": "The best-paid department", "q": "From <code>salaries</code>: find the <b>name of the department</b> with the highest average salary. Print only the name.", "starter": "df = data.load(\"salaries\")\n\n# Find:\n"},
    27: {"title": "Percentage growth", "desc": "Computing a growth rate", "q": "From <code>sales</code>: compute the percentage growth in revenue from January (revenue[0]) to December (revenue[-1]). Print it as \"X%\".", "starter": "df = data.load(\"sales\")\n\n# Compute growth:\njan = df[\"revenue\"][0]\ndec = df[\"revenue\"][11]\ngrowth = round((dec - jan) / jan * 100, 1)\nprint(f\"{growth}%\")"},
    28: {"title": "Goal ratio in the league", "q": "From <code>football</code>: add a column <code>goal_ratio</code> = goals_for / goals_against, rounded to 2 digits. Find the team with the highest ratio."},
    29: {"title": "Joining 2 tables", "q": "Join 2 tables on dept_id: employees={name:[\"Avi\",\"Bni\"], dept_id:[1,2]} and departments={dept_id:[1,2], dept_name:[\"Sales\",\"R&D\"]}. Print the result.", "starter": "employees = DataFrame({\n    \"name\": [\"Avi\", \"Bni\"],\n    \"dept_id\": [1, 2]\n})\ndepartments = DataFrame({\n    \"dept_id\": [1, 2],\n    \"dept_name\": [\"Sales\", \"R&D\"]\n})\n\n# Join:\n"},
    30: {"title": "🏆 Final challenge: the full analysis", "desc": "Putting all the tools together", "q": "From <code>telecom-churn</code>: 1) keep the customers who churned 2) group by plan 3) print the plan with <b>the most churned customers</b>.", "starter": "df = data.load(\"telecom-churn\")\n\n# 3 steps:\nchurners = df.filter(\"churn\", \"==\", 1)\ncounts = churners.groupby(\"plan\").count()\nsorted_counts = counts.sort_values(\"customer_id\", ascending=False)\nprint(sorted_counts[\"plan\"].iloc[0])"},
  };
  var C = {
    1: (output) => output.includes('Hello') && output.includes('Python'),
    3: (output) => output.trim() === '15',
    4: (output) => output.trim() === '3',
    5: (output) => output.includes('Tel Aviv') && output.includes('Jerusalem'),
    7: (output) => output.includes('Minor'),
    13: (output) => output.includes('Tel Aviv') && (output.includes('temp') || output.includes('humidity')),
    15: (output) => output.includes('Yael') && output.includes('Maya'),
    28: (output) => output.includes('Maccabi Tel Aviv') || output.includes('2.5'),
  };
  (window.DAILY_CHALLENGES || []).forEach(function (c) {
    Object.assign(c, T[c.day] || {});
    if (C[c.day]) c.check = C[c.day];
  });
})();
