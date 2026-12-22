
/* The 200 exercises — a plain script, no compression and no eval.
   Embedded browsers sometimes block eval, so the data must
   arrive as regular code that the browser runs itself. */
window.SQL200_EXERCISES = [
 {
  "num": 1,
  "level": 1,
  "title": "All customers in the table",
  "points": 10,
  "tags": [
   "SELECT",
   "*"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show <b>all</b> the columns of <b>all</b> the rows in the <code>customers</code> table.</p><p>There's no need to filter rows and no need to sort.</p><p><b>Expected output:</b></p><p>12 rows, 6 columns.</p>",
  "hint": "The asterisk <code>*</code> after <code>SELECT</code> brings back all the columns of the table.",
  "starter": "",
  "solution": "SELECT * FROM customers;",
  "explanation": "<p>A <code>SELECT</code> query is built from two basic parts: what to fetch, and from where. The asterisk <code>*</code> tells the database to return all columns of the table, and <code>FROM customers</code> says which table to take the rows from.</p><p>Since we didn't write a <code>WHERE</code>, we didn't filter out any rows, so all 12 rows of the table come back. The order of the returned columns is the order they were defined in the schema: <code>customer_id</code>, <code>name</code>, <code>city</code>, <code>country</code>, <code>signup_date</code>, <code>is_active</code>.</p><p>A common beginner mistake is forgetting the word <code>FROM</code> and writing just <code>SELECT *</code>. Without <code>FROM</code> the database doesn't know which table to read from, and returns a syntax error.</p>",
  "checkNames": false,
  "id": 1
 },
 {
  "num": 2,
  "level": 1,
  "title": "All the products",
  "points": 10,
  "tags": [
   "SELECT",
   "*"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show all columns and all rows from the <code>products</code> table.</p><p><b>Expected output:</b></p><p>15 rows, 5 columns.</p>",
  "hint": "Same structure as the previous exercise, only the table name after <code>FROM</code> changes.",
  "starter": "",
  "solution": "SELECT * FROM products;",
  "explanation": "<p>The <code>products</code> table contains 15 products, and each product has five columns: <code>product_id</code>, <code>name</code>, <code>category</code>, <code>price</code> and <code>stock</code>. The asterisk returns all of them.</p><p>Note that the number of columns in the output is determined by the table, not by you: when using <code>*</code>, if someone adds a column to the table in the future, the query will return it too.</p><p>Common mistake: writing the table name in the singular, for example <code>FROM product</code>. Table names in this database are exactly as they appear in the schema, and any change to them will cause an error.</p>",
  "checkNames": false,
  "id": 2
 },
 {
  "num": 3,
  "level": 1,
  "title": "All the orders",
  "points": 10,
  "tags": [
   "SELECT",
   "*"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>Show all columns and all rows from the <code>orders</code> table.</p><p><b>Expected output:</b></p><p>25 rows, 5 columns.</p>",
  "hint": "<code>SELECT *</code> followed by <code>FROM</code> and the table name.",
  "starter": "",
  "solution": "SELECT * FROM orders;",
  "explanation": "<p>The <code>orders</code> table is the orders table: every order has an id <code>order_id</code>, the id of the customer who placed it <code>customer_id</code>, a date, a status and a total amount.</p><p>Running <code>SELECT *</code> on a new table is the fastest way to get to know it: you see which columns exist and what the values actually look like, for example that status is one of the values <code>completed</code>, <code>pending</code> or <code>cancelled</code>.</p><p>Common mistake: thinking you need to write out the column names to see them. When you want everything, <code>*</code> is enough, and there's no need to list them.</p>",
  "checkNames": false,
  "id": 3
 },
 {
  "num": 4,
  "level": 1,
  "title": "All order items",
  "points": 10,
  "tags": [
   "SELECT",
   "*"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>Show all the columns and all the rows from the <code>order_items</code> table.</p><p><b>Expected output:</b></p><p>40 rows, 4 columns.</p>",
  "hint": "The table name contains an underscore: <code>order_items</code>.",
  "starter": "",
  "solution": "SELECT * FROM order_items;",
  "explanation": "<p>The <code>order_items</code> table details the line items within each order: which product was bought, how many units, and at what price per unit. So it has more rows than the <code>orders</code> table itself.</p><p>This is the only table here without a single-column primary key: the same order can appear in several rows, one per product. For example, order <code>101</code> has three rows.</p><p>Common mistake: writing <code>FROM order items</code> with a space instead of an underscore. Names with a space aren't valid as a table name, and the database will return an error.</p>",
  "checkNames": false,
  "id": 4
 },
 {
  "num": 5,
  "level": 1,
  "title": "All the employees",
  "points": 10,
  "tags": [
   "SELECT",
   "*"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Show all columns and all rows from the <code>employees</code> table.</p><p><b>Expected output:</b></p><p>12 rows, 6 columns.</p>",
  "hint": "Like in the previous exercises, just on the employees table.",
  "starter": "",
  "solution": "SELECT * FROM employees;",
  "explanation": "<p>The <code>employees</code> table has 12 employees, and each row contains an id, name, department, salary, start date, and the id of the direct manager.</p><p>Notice the first employee's row: the value in the <code>manager_id</code> column is empty. Such an empty value is called <code>NULL</code>, and it means this employee has no manager — they're the head of the organization.</p><p>Common mistake: thinking that <code>NULL</code> is zero or an empty string. <code>NULL</code> is the absence of a value, and it behaves completely differently in comparisons, as we'll see later in the course.</p>",
  "checkNames": false,
  "id": 5
 },
 {
  "num": 6,
  "level": 1,
  "title": "Only the product names",
  "points": 10,
  "tags": [
   "SELECT",
   "One column"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show <b>only</b> the <code>name</code> column from the <code>products</code> table.</p><p><b>Expected output:</b></p><p>15 rows, one column.</p>",
  "hint": "Instead of <code>*</code>, write the desired column name.",
  "starter": "",
  "solution": "SELECT name FROM products;",
  "explanation": "<p>When you write a column name after <code>SELECT</code> instead of an asterisk, the database returns only that column. The number of rows doesn't change — all 15 rows of the table still come back — but the output narrows to a single column.</p><p>Choosing specific columns is a good habit: the output is more readable, and the query is faster when the table is large.</p><p>Common mistake: putting quotes around the column name, e.g. <code>SELECT 'name'</code>. Single quotes denote a string literal, so you'll get 15 rows that all say <code>name</code> instead of the product names.</p>",
  "checkNames": false,
  "id": 6
 },
 {
  "num": 7,
  "level": 1,
  "title": "Customer cities",
  "points": 10,
  "tags": [
   "SELECT",
   "NULL"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show only the <code>city</code> column from the <code>customers</code> table, for all customers.</p><p>Do not filter any rows — even a customer with no city should appear.</p><p><b>Expected output:</b></p><p>12 rows, one column (one of them empty).</p>",
  "hint": "Select only one column; don't add <code>WHERE</code>.",
  "starter": "",
  "solution": "SELECT city FROM customers;",
  "explanation": "<p>The output includes 12 rows, one for each customer. The row for customer <code>Yuval Peled</code> returns <code>NULL</code>, meaning he has no city on record, but it's still a row in the output.</p><p>Notice that values repeat: <code>Tel Aviv</code> and <code>London</code> each appear twice. A plain <code>SELECT</code> doesn't remove duplicates — that's what <code>DISTINCT</code> is for, which we'll learn later.</p><p>Common mistake: thinking the database automatically skips rows with <code>NULL</code>. It doesn't. A row with a missing value is a row like any other, unless you filtered it out explicitly.</p>",
  "checkNames": false,
  "id": 7
 },
 {
  "num": 8,
  "level": 1,
  "title": "Name and country of each customer",
  "points": 10,
  "tags": [
   "SELECT",
   "columns"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show two columns only from the <code>customers</code> table: <code>name</code> first, then <code>country</code>.</p><p><b>Expected output:</b></p><p>12 rows, 2 columns.</p>",
  "hint": "Separate the column names with a comma.",
  "starter": "",
  "solution": "SELECT name, country FROM customers;",
  "explanation": "<p>To select several columns, write them after <code>SELECT</code> and separate them with commas. The order in which you write them is the order in which they'll come back in the output.</p><p>Note that the order in the query doesn't have to match the order the columns are defined in the table — you decide it.</p><p>Common mistake: adding a comma after the last column, for example <code>SELECT name, country, FROM customers</code>. An extra comma before <code>FROM</code> will cause a syntax error.</p>",
  "checkNames": false,
  "id": 8
 },
 {
  "num": 9,
  "level": 1,
  "title": "Three columns from the products",
  "points": 10,
  "tags": [
   "SELECT",
   "columns"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, show three columns in this order: <code>name</code>, <code>category</code>, <code>price</code>.</p><p><b>Expected output:</b></p><p>15 rows, 3 columns.</p>",
  "hint": "Three column names separated by commas, in the order required by the question.",
  "starter": "",
  "solution": "SELECT name, category, price FROM products;",
  "explanation": "<p>There's no limit on the number of columns you can select: just keep listing them separated by commas. Here we asked for three out of five, so <code>product_id</code> and <code>stock</code> don't appear in the output.</p><p>This output is easy to read: for each product you see the name, category, and price, without the technical id and without the stock count.</p><p>Common mistake: writing the columns in a different order than required. As far as the database is concerned the query is valid, but the result is considered different, because column order is part of the result.</p>",
  "checkNames": false,
  "id": 9
 },
 {
  "num": 10,
  "level": 1,
  "title": "Four columns from the orders",
  "points": 10,
  "tags": [
   "SELECT",
   "columns"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>From the <code>orders</code> table, show four columns in this order: <code>order_id</code>, <code>customer_id</code>, <code>order_date</code>, <code>status</code>.</p><p>The <code>total</code> column should not appear.</p><p><b>Expected output:</b></p><p>25 rows, 4 columns.</p>",
  "hint": "Explicitly choose four columns instead of <code>*</code>.",
  "starter": "",
  "solution": "SELECT order_id, customer_id, order_date, status FROM orders;",
  "explanation": "<p>Here we chose four out of five columns. This is exactly the difference between <code>SELECT *</code> and an explicit selection: <code>*</code> brings everything, and a column list brings exactly what you asked for, in the order you asked for.</p><p>In real work it's almost always better to spell out columns. That way you control the output, and a future change to the table's structure won't break your report.</p><p>Common mistake: writing <code>SELECT *, order_id</code> thinking it highlights a column. It only adds a duplicate column, and certainly doesn't narrow the output.</p>",
  "checkNames": false,
  "id": 10
 },
 {
  "num": 11,
  "level": 1,
  "title": "Column order determines",
  "points": 10,
  "tags": [
   "SELECT",
   "Column order"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Show two columns from the <code>employees</code> table, but in the <b>reverse</b> order to how they appear in the schema: first <code>department</code>, then <code>name</code>.</p><p><b>Expected output:</b></p><p>12 rows, 2 columns — the department in the first column and the name in the second.</p>",
  "hint": "Write <code>department</code> before <code>name</code> in the column list.",
  "starter": "",
  "solution": "SELECT department, name FROM employees;",
  "explanation": "<p>In the table itself, <code>name</code> is defined before <code>department</code>, but that doesn't bind you. The order in the output is determined solely by the order in which you listed the columns after <code>SELECT</code>.</p><p>This is an important point: two queries that return the same columns in a different order produce different results, even if the data is identical.</p><p>Common mistake: relying on <code>SELECT *</code> when you want a specific order. <code>*</code> always returns the schema's order, so when column order matters you have to spell the columns out.</p>",
  "checkNames": false,
  "id": 11
 },
 {
  "num": 12,
  "level": 1,
  "title": "The same column twice",
  "points": 10,
  "tags": [
   "SELECT",
   "columns"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show the <code>name</code> column from the <code>customers</code> table <b>twice</b>, side by side.</p><p><b>Expected output:</b></p><p>12 rows, 2 identical columns.</p>",
  "hint": "You can list the same column name more than once in the list after <code>SELECT</code>.",
  "starter": "",
  "solution": "SELECT name, name FROM customers;",
  "explanation": "<p>The list of columns after <code>SELECT</code> is a list of expressions to return, not a set of unique columns. So it's completely fine to request the same column twice, and the output will contain two columns with the same content.</p><p>This looks strange, but it illustrates a principle: the database computes your list for each row, one item at a time, and doesn't check whether you asked for something twice.</p><p>Common mistake: thinking <code>DISTINCT</code> will remove the duplicate column. <code>DISTINCT</code> removes duplicate rows, not duplicate columns — those are two completely different things.</p>",
  "checkNames": false,
  "id": 12
 },
 {
  "num": 13,
  "level": 1,
  "title": "A fixed value column",
  "points": 10,
  "tags": [
   "SELECT",
   "constant"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>From the <code>customers</code> table, show the <code>name</code> column, and next to it another column where every row shows the fixed text <code>VIP</code> (exactly like that, in uppercase).</p><p><b>Expected output:</b></p><p>12 rows, 2 columns — the name followed by <code>VIP</code>.</p>",
  "hint": "A literal string is written in single quotes, for example <code>'ABC'</code>, and you can put it in the column list.",
  "starter": "",
  "solution": "SELECT name, 'VIP' FROM customers;",
  "explanation": "<p>After <code>SELECT</code> you can write not just column names but also constant values. A string in single quotes is a constant value, and the database returns it as a full column — the same value in every one of the 12 rows.</p><p>This technique is useful when you want to tag rows in a report, for example adding a fixed label to every row coming from a certain source.</p><p>Common mistake: writing <code>\"VIP\"</code> with double quotes. In SQL, double quotes are meant for column and table names, so in some cases the database will look for a column named <code>VIP</code> instead of returning text.</p>",
  "checkNames": false,
  "id": 13
 },
 {
  "num": 14,
  "level": 1,
  "title": "Double price",
  "points": 10,
  "tags": [
   "SELECT",
   "calculation"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, show three columns in this order: <code>name</code>, <code>price</code>, and a third column that is <code>price</code> times 2.</p><p><b>Expected output:</b></p><p>15 rows, 3 columns.</p>",
  "hint": "You can write an arithmetic calculation directly in the column list, for example <code>price * 2</code>.",
  "starter": "",
  "solution": "SELECT name, price, price * 2 FROM products;",
  "explanation": "<p>A column in the output doesn't have to be a column that exists in the table. You can write an arithmetic expression, and the database will recompute it for every row: for <code>Laptop Pro</code> you'd get 9000, for <code>USB Hub</code> you'd get 190, and so on.</p><p>It's important to understand that the calculation doesn't change anything in the table itself. <code>SELECT</code> is a read-only operation; the prices in the database stay as they were.</p><p>Common mistake: writing <code>price x 2</code> or <code>price^2</code>. The multiplication sign in SQL is <code>*</code>, and the same sign is also used for \"all columns\" — context is what determines it.</p>",
  "checkNames": false,
  "id": 14
 },
 {
  "num": 15,
  "level": 1,
  "title": "Sum per item row",
  "points": 10,
  "tags": [
   "SELECT",
   "calculation"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>From the <code>order_items</code> table, show three columns in this order: <code>order_id</code>, <code>product_id</code>, and a third column that is <code>quantity</code> times <code>unit_price</code>.</p><p><b>Expected output:</b></p><p>40 rows, 3 columns.</p>",
  "hint": "You can multiply two columns by each other within the <code>SELECT</code> list.",
  "starter": "",
  "solution": "SELECT order_id, product_id, quantity * unit_price FROM order_items;",
  "explanation": "<p>The expression <code>quantity * unit_price</code> is calculated separately for each row and gives the total for that line item. For example, a row of 3 units at a price of 95 gives 285.</p><p>Note that there's no summing across rows here: each row gets only its own value. Summing several rows together is done with <code>SUM</code>, which is a separate topic.</p><p>Common mistake: looking in the table for a ready-made column called <code>total</code>. The <code>order_items</code> table has no such column — it exists only in <code>orders</code>, at the level of the whole order.</p>",
  "checkNames": false,
  "id": 15
 },
 {
  "num": 16,
  "level": 1,
  "title": "All columns except one",
  "points": 10,
  "tags": [
   "SELECT",
   "columns"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>From the <code>employees</code> table, show all columns <b>except</b> <code>department</code>, in the order they appear in the schema: <code>employee_id</code>, <code>name</code>, <code>salary</code>, <code>hire_date</code>, <code>manager_id</code>.</p><p><b>Expected output:</b></p><p>12 rows, 5 columns.</p>",
  "hint": "In SQL there's no way to say \"everything except\"; just list the five columns you do want.",
  "starter": "",
  "solution": "SELECT employee_id, name, salary, hire_date, manager_id FROM employees;",
  "explanation": "<p>In standard SQL there's no syntax for \"all columns except...\". When you want to omit one column, you give up on <code>*</code> and explicitly list the columns you do want — here five out of six.</p><p>That's why it's important to know how to read the schema: it tells you which columns exist and exactly how they're written, and from it you build the list.</p><p>Common mistake: writing <code>SELECT * EXCEPT department</code>. This syntax doesn't exist in SQLite and will cause an error.</p>",
  "checkNames": false,
  "id": 16
 },
 {
  "num": 17,
  "level": 1,
  "title": "Name and country in one column",
  "points": 10,
  "tags": [
   "SELECT",
   "||"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show a single column only: the customer's name, followed by a comma and a space, followed by their country. For example <code>Dana Levi, Israel</code>.</p><p>The separator must be exactly a comma followed by a space: <code>', '</code>.</p><p><b>Expected output:</b></p><p>12 rows, one column.</p>",
  "hint": "The <code>||</code> operator concatenates strings together.",
  "starter": "",
  "solution": "SELECT name || ', ' || country FROM customers;",
  "explanation": "<p>The <code>||</code> operator is string concatenation in SQLite. It joins the value of <code>name</code>, the constant <code>', '</code>, and the value of <code>country</code> into a single string, so the output is one column, not three.</p><p>You can concatenate as many parts as you want, and mix columns with constants, as long as you separate them with <code>||</code>.</p><p>Common mistake: trying to join strings with <code>+</code>, like in programming languages. In SQLite the <code>+</code> sign is numeric addition, and concatenating text with it will usually return 0 instead of what you expected.</p>",
  "checkNames": false,
  "id": 17
 },
 {
  "num": 18,
  "level": 1,
  "title": "The first five products",
  "points": 10,
  "tags": [
   "SELECT",
   "LIMIT",
   "ORDER BY"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show all the columns from the <code>products</code> table, but only the <b>first five</b> rows the database returns.</p><p><b>Expected output:</b></p><p>5 rows, 5 columns.</p><p><b>Important:</b> sort by <code>product_id</code> in ascending order, and show the first five rows. Without explicit sorting, the database doesn't guarantee which rows come back.</p>",
  "hint": "The word <code>LIMIT</code> at the end of the query limits the number of rows returned. For the result to be consistent, you need to add <code>ORDER BY</code> before <code>LIMIT</code>.",
  "starter": "",
  "solution": "SELECT * FROM products ORDER BY product_id LIMIT 5;",
  "explanation": "<p><code>LIMIT 5</code> tells the database to stop after five rows. This is very useful when you just want to peek at a large table without pulling all of it.</p><p>Note that <code>LIMIT</code> comes at the end of the query, after <code>FROM</code> (and after <code>WHERE</code> and <code>ORDER BY</code> if they exist).</p><p>Common mistake: assuming that <code>LIMIT</code> alone returns \"the first ones\" in some logical order, like the cheapest. Without <code>ORDER BY</code> there's no guaranteed order — to get the five cheapest you must sort first.</p>",
  "checkNames": false,
  "id": 18
 },
 {
  "num": 19,
  "level": 1,
  "title": "Three rows, two columns",
  "points": 10,
  "tags": [
   "SELECT",
   "LIMIT",
   "ORDER BY"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>From the <code>customers</code> table, show the columns <code>name</code> and <code>city</code> in this order, but only three rows.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns.</p><p><b>Important:</b> sort by <code>customer_id</code> in ascending order, and show the first three rows. Without explicit sorting, the database makes no guarantee about which rows come back.</p>",
  "hint": "Combine a list of columns with <code>LIMIT</code> at the end. For the result to be consistent, add <code>ORDER BY</code> before <code>LIMIT</code>.",
  "starter": "",
  "solution": "SELECT name, city FROM customers ORDER BY customer_id LIMIT 3;",
  "explanation": "<p>You can combine selecting columns with limiting rows: the column list determines the output's width, and <code>LIMIT</code> determines its height. Here we got a 3-by-2 table.</p><p>The number after <code>LIMIT</code> is the maximum number of rows. If the table had only two rows, we'd get two — <code>LIMIT</code> doesn't invent rows.</p><p>Common mistake: writing <code>LIMIT 0, 3</code> in MySQL style. In SQLite, the correct form for skipping is <code>LIMIT 3 OFFSET 0</code>.</p>",
  "checkNames": false,
  "id": 19
 },
 {
  "num": 20,
  "level": 1,
  "title": "Reading the schema",
  "points": 10,
  "tags": [
   "SELECT",
   "schema"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>Per the schema, the <code>order_items</code> table has two ID columns: one for the order and one for the product.</p><p>Show just these two ID columns, the order's first and then the product's.</p><p><b>Expected output:</b></p><p>40 rows, 2 columns.</p>",
  "hint": "The exact names appear in the schema: they end with <code>_id</code>.",
  "starter": "",
  "solution": "SELECT order_id, product_id FROM order_items;",
  "explanation": "<p>Before writing a query you need to know which columns exist and exactly what they're called. The schema of <code>order_items</code> defines four columns, two of which are ids: <code>order_id</code> and <code>product_id</code>.</p><p>These columns are the connection to the other tables: <code>order_id</code> points to the <code>orders</code> table, and <code>product_id</code> points to the <code>products</code> table. The <code>JOIN</code> you'll learn later is built on this connection.</p><p>Common mistake: guessing column names, for example <code>orderid</code> or <code>id_order</code>. A name that doesn't exist in the schema will cause a <code>no such column</code> error.</p>",
  "checkNames": false,
  "id": 20
 },
 {
  "num": 21,
  "level": 2,
  "title": "Customers from Israel",
  "points": 10,
  "tags": [
   "WHERE",
   "="
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show all the columns of customers whose value in the <code>country</code> column is exactly <code>Israel</code>.</p><p><b>Expected output:</b></p><p>5 rows, 6 columns.</p>",
  "hint": "Add <code>WHERE</code> after the table name, and compare with <code>=</code> to a string in single quotes.",
  "starter": "",
  "solution": "SELECT * FROM customers WHERE country = 'Israel';",
  "explanation": "<p><code>WHERE</code> filters rows: the database goes row by row, checks the condition, and returns only the rows for which the condition is true. Here, five customers meet the condition, so 5 rows out of 12 come back.</p><p>The number of columns doesn't change because of <code>WHERE</code>: it only affects rows. The asterisk still returns all six columns.</p><p>Common mistake: ignoring letter case. In SQLite, string comparison is case-sensitive, so <code>'israel'</code> in lowercase won't match any row.</p>",
  "checkNames": false,
  "id": 21
 },
 {
  "num": 22,
  "level": 2,
  "title": "An employee with a certain salary",
  "points": 10,
  "tags": [
   "WHERE",
   "numbers"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Show the <code>name</code> and <code>department</code> of employees whose salary (<code>salary</code>) equals exactly <code>18000</code>.</p><p><b>Expected output:</b></p><p>One row, 2 columns.</p>",
  "hint": "Numbers are written in a condition without quotes.",
  "starter": "",
  "solution": "SELECT name, department FROM employees WHERE salary = 18000;",
  "explanation": "<p>When comparing to a numeric column, write the number as it is, without quotes and without separating commas. Only one employee has a salary of 18000, so a single row is returned.</p><p>You can select different columns than the ones in the condition: we filtered by <code>salary</code> but displayed <code>name</code> and <code>department</code>. There's no requirement that the column in the condition appear in the output.</p><p>Common mistake: writing <code>WHERE salary = '18000'</code> with quotes, or <code>18,000</code> with a comma. The first compares text to a number, and the second is a syntax error.</p>",
  "checkNames": false,
  "id": 22
 },
 {
  "num": 23,
  "level": 2,
  "title": "Customers not from Israel",
  "points": 10,
  "tags": [
   "WHERE",
   "!="
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show the <code>name</code> and <code>country</code> of all customers whose country <b>is not</b> <code>Israel</code>. Use the <code>!=</code> operator.</p><p><b>Expected output:</b></p><p>7 rows, 2 columns.</p>",
  "hint": "<code>!=</code> means \"not equal\".",
  "starter": "",
  "solution": "SELECT name, country FROM customers WHERE country != 'Israel';",
  "explanation": "<p>The <code>!=</code> operator returns true when the values differ. Of the 12 customers, five are from Israel, so 7 rows remain.</p><p>Note that the filter works on the value of each row, not on anything global: every row is checked separately against the string <code>'Israel'</code>.</p><p>Common mistake: expecting <code>!=</code> to also return rows where the value is <code>NULL</code>. A comparison against <code>NULL</code> is never true, so such rows fall out of the filter. Here it's not noticeable because <code>country</code> is never empty, but in a column like <code>city</code> it would make a difference.</p>",
  "checkNames": false,
  "id": 23
 },
 {
  "num": 24,
  "level": 2,
  "title": "Orders that weren't completed",
  "points": 10,
  "tags": [
   "WHERE",
   "<>"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>Show the <code>order_id</code> and <code>status</code> of all orders whose status is different from <code>completed</code>. Use the <code>&lt;&gt;</code> operator.</p><p><b>Expected output:</b></p><p>7 rows, 2 columns.</p>",
  "hint": "<code>&lt;&gt;</code> and <code>!=</code> are the exact same thing in SQLite.",
  "starter": "",
  "solution": "SELECT order_id, status FROM orders WHERE status <> 'completed';",
  "explanation": "<p>\"Not equal\" has two forms in SQL: <code>&lt;&gt;</code>, which is the older standard form, and <code>!=</code>, which came from programming languages. In SQLite the two are completely identical.</p><p>The orders that remain are those whose status is <code>pending</code> or <code>cancelled</code> — together 7 rows out of 25.</p><p>Common mistake: writing <code>=&lt;</code> or <code>&gt;&lt;</code>. The valid forms are <code>&lt;&gt;</code>, <code>&lt;=</code>, and <code>&gt;=</code>, always with the comparison sign before the equals sign.</p>",
  "checkNames": false,
  "id": 24
 },
 {
  "num": 25,
  "level": 2,
  "title": "Expensive products",
  "points": 10,
  "tags": [
   "WHERE",
   ">"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show the <code>name</code> and <code>price</code> of the products whose price is <b>greater</b> than <code>1000</code>.</p><p>A product priced at exactly 1000 shouldn't appear (there is no such product in this database).</p><p><b>Expected output:</b></p><p>3 rows, 2 columns.</p>",
  "hint": "The <code>&gt;</code> operator checks \"greater than\" and does not include the value itself.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE price > 1000;",
  "explanation": "<p>Comparison operators work on numeric columns exactly as in math. Three products pass the threshold: <code>Laptop Pro</code>, <code>Monitor 27</code>, and <code>Standing Desk</code>.</p><p>The <code>price</code> column is defined as <code>REAL</code>, meaning a decimal number, so you can also compare it to non-integer numbers like <code>999.99</code>.</p><p>Common mistake: confusing <code>&gt;</code> with <code>&gt;=</code>. If the intent is \"1000 and above\", <code>&gt;</code> will miss exactly the product priced at 1000.</p>",
  "checkNames": false,
  "id": 25
 },
 {
  "num": 26,
  "level": 2,
  "title": "Cheap products",
  "points": 10,
  "tags": [
   "WHERE",
   "<"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show the <code>name</code> and <code>price</code> of products whose price is <b>less</b> than <code>100</code>.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns.</p>",
  "hint": "The operator <code>&lt;</code> checks \"less than\".",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE price < 100;",
  "explanation": "<p>The condition <code>price &lt; 100</code> returns the five cheap products: <code>USB Hub</code>, <code>Notebook A4</code>, <code>Pen Set</code>, <code>Sticky Notes</code>, and <code>Water Bottle</code>.</p><p>Notice that the product priced at 120 isn't included, even though it looks relatively cheap compared to the rest. The filter is exactly what you wrote, not what you meant.</p><p>Common mistake: comparing a number to a string, for example <code>WHERE price &lt; '100'</code>. In that case SQLite compares the different types according to internal rules, and the result can be empty or surprising.</p>",
  "checkNames": false,
  "id": 26
 },
 {
  "num": 27,
  "level": 2,
  "title": "Salary of 18000 and up",
  "points": 10,
  "tags": [
   "WHERE",
   ">="
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Show the <code>name</code> and <code>salary</code> of employees earning <code>18000</code> or more.</p><p>Note: an employee earning exactly 18000 <b>is</b> included.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns.</p>",
  "hint": "<code>&gt;=</code> also includes the value itself.",
  "starter": "",
  "solution": "SELECT name, salary FROM employees WHERE salary >= 18000;",
  "explanation": "<p>The difference between <code>&gt;</code> and <code>&gt;=</code> is exactly one row here: the employee <code>David Katz</code>, whose salary is exactly 18000. With <code>&gt;</code>, 4 rows would come back, and with <code>&gt;=</code>, 5 rows come back.</p><p>So it's important to read the question's wording carefully: \"more than\" is <code>&gt;</code>, while \"at least\" or \"and up\" is <code>&gt;=</code>.</p><p>Common mistake: writing the signs in reverse order, <code>=&gt;</code> instead of <code>&gt;=</code>. This is a syntax error in SQL.</p>",
  "checkNames": false,
  "id": 27
 },
 {
  "num": 28,
  "level": 2,
  "title": "Low inventory",
  "points": 10,
  "tags": [
   "WHERE",
   "<="
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show the <code>name</code> and <code>stock</code> of products whose stock is <code>20</code> or less.</p><p><b>Expected output:</b></p><p>4 rows, 2 columns.</p>",
  "hint": "\"20 or less\" is <code>&lt;=</code>.",
  "starter": "",
  "solution": "SELECT name, stock FROM products WHERE stock <= 20;",
  "explanation": "<p>Four products meet the condition: <code>Laptop Pro</code> with 12, <code>Monitor 27</code> with 18, <code>Standing Desk</code> with 8 and <code>Bookshelf</code> with 14. A query like this is exactly what a warehouse manager would run to know what to order.</p><p>The <code>stock</code> column is <code>INTEGER</code>, meaning a whole number, so the comparison here is simple and exact.</p><p>Common mistake: writing the condition in the opposite direction, for example <code>WHERE 20 &lt;= stock</code>, without noticing that this actually means \"stock greater than or equal to 20\" — the exact opposite of what we usually wanted.</p>",
  "checkNames": false,
  "id": 28
 },
 {
  "num": 29,
  "level": 2,
  "title": "Active Israelis",
  "points": 10,
  "tags": [
   "WHERE",
   "AND"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show the <code>name</code> and <code>city</code> of customers who meet <b>both</b> conditions: <code>country</code> equals <code>Israel</code> and <code>is_active</code> equals <code>1</code>.</p><p><b>Expected output:</b></p><p>4 rows, 2 columns.</p>",
  "hint": "Connecting two conditions with <code>AND</code> inside the same <code>WHERE</code>.",
  "starter": "",
  "solution": "SELECT name, city FROM customers WHERE country = 'Israel' AND is_active = 1;",
  "explanation": "<p><code>AND</code> requires both conditions to hold together. Of the five customers from Israel, one is not active, so 4 rows remain.</p><p>One of the returned rows is <code>Yuval Peled</code>, who has no city. His <code>city</code> column value is <code>NULL</code> — the condition didn't touch <code>city</code>, so the row passes the filter and is simply displayed with an empty cell.</p><p>Common mistake: writing two separate <code>WHERE</code> clauses. In SQL there is only one <code>WHERE</code> per query, and all conditions are combined inside it with <code>AND</code> or <code>OR</code>.</p>",
  "checkNames": false,
  "id": 29
 },
 {
  "num": 30,
  "level": 2,
  "title": "Customers from the UK or Germany",
  "points": 10,
  "tags": [
   "WHERE",
   "OR"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show the <code>name</code> and <code>country</code> of the customers whose country is <code>UK</code> <b>or</b> <code>Germany</code>.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns.</p>",
  "hint": "<code>OR</code> it's enough for one of the conditions to hold; you need to write the column name on both sides of the <code>OR</code>.",
  "starter": "",
  "solution": "SELECT name, country FROM customers WHERE country = 'UK' OR country = 'Germany';",
  "explanation": "<p><code>OR</code> returns a row if at least one condition is true. Three customers from the UK and two from Germany — 5 rows together.</p><p>Note that you have to repeat the column name: <code>country = 'UK' OR country = 'Germany'</code>. You can't shorten it to <code>country = 'UK' OR 'Germany'</code>, because then the second part isn't a condition, just a plain string.</p><p>Common mistake: using <code>AND</code> instead of <code>OR</code>. The combination <code>country = 'UK' AND country = 'Germany'</code> would require the same row to be from two countries at once, so it will always return zero rows.</p>",
  "checkNames": false,
  "id": 30
 },
 {
  "num": 31,
  "level": 2,
  "title": "Inactive customers with NOT",
  "points": 10,
  "tags": [
   "WHERE",
   "NOT"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show the <code>name</code> and <code>is_active</code> of the customers who are not active, but phrase the condition with the word <code>NOT</code> on the comparison <code>is_active = 1</code>.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns.</p>",
  "hint": "<code>NOT</code> is written before the condition and flips it: <code>WHERE NOT ...</code>.",
  "starter": "",
  "solution": "SELECT name, is_active FROM customers WHERE NOT is_active = 1;",
  "explanation": "<p><code>NOT</code> flips the truth value of the condition that follows it: rows for which <code>is_active = 1</code> was true are dropped, and everything else remains. The result is the same as <code>is_active = 0</code> or <code>is_active != 1</code>.</p><p>Three customers are marked inactive, so 3 rows come back. The <code>is_active</code> column only contains 0 or 1 — a common way to represent \"yes/no\" in a database.</p><p>Common mistake: writing <code>WHERE is_active NOT 1</code>. <code>NOT</code> isn't a comparison operator on its own; it negates a whole condition, so it must come before it.</p>",
  "checkNames": false,
  "id": 31
 },
 {
  "num": 32,
  "level": 2,
  "title": "Price range",
  "points": 10,
  "tags": [
   "WHERE",
   "AND"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show the <code>name</code> and <code>price</code> of products whose price is <code>100</code> or more <b>and</b> <code>500</code> or less.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns.</p>",
  "hint": "Two conditions on the same column, joined with <code>AND</code>: one with <code>&gt;=</code> and one with <code>&lt;=</code>.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE price >= 100 AND price <= 500;",
  "explanation": "<p>To describe a closed range you need two conditions on the same column: a lower bound and an upper bound, joined with <code>AND</code>. Five products fall in the range 100 to 500.</p><p>The exact same range can also be written using <code>BETWEEN 100 AND 500</code>, a shorthand we'll learn later that behaves identically — including both endpoints.</p><p>Common mistake: writing <code>WHERE price &gt;= 100 AND &lt;= 500</code> without repeating the column name. Every condition has to be complete on its own.</p>",
  "checkNames": false,
  "id": 32
 },
 {
  "num": 33,
  "level": 2,
  "title": "Parentheses change the meaning",
  "points": 10,
  "tags": [
   "WHERE",
   "parentheses"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show <code>name</code>, <code>country</code> and <code>is_active</code> of the customers who are <b>both</b> active (<code>is_active</code> equals <code>1</code>) <b>and</b> whose country is <code>UK</code> or <code>Germany</code>.</p><p>Note: to get this meaning you must use parentheses around the <code>OR</code> condition.</p><p><b>Expected output:</b></p><p>4 rows, 3 columns.</p>",
  "hint": "Write <code>(country = ... OR country = ...) AND is_active = 1</code>.",
  "starter": "",
  "solution": "SELECT name, country, is_active FROM customers WHERE (country = 'UK' OR country = 'Germany') AND is_active = 1;",
  "explanation": "<p><code>AND</code> has higher precedence than <code>OR</code>, exactly the way multiplication has precedence over addition. Without parentheses, the expression <code>country = 'UK' OR country = 'Germany' AND is_active = 1</code> is read as <code>country = 'UK' OR (country = 'Germany' AND is_active = 1)</code> — meaning all UK customers would get in, even inactive ones.</p><p>With the parentheses in the right place, the country question is checked first, and only those who pass it are also checked for activity. Five customers are from the UK or Germany, one of them is inactive, so 4 rows remain.</p><p>Common mistake: relying on precedence order from memory. Even when the parentheses are technically redundant, it's worth writing them — they make the intent clear to anyone reading the query.</p>",
  "checkNames": false,
  "id": 33
 },
 {
  "num": 34,
  "level": 2,
  "title": "Orders from June onward",
  "points": 10,
  "tags": [
   "WHERE",
   "dates"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>Show the <code>order_id</code> and <code>order_date</code> of the orders whose date is <code>2024-06-01</code> or later.</p><p><b>Expected output:</b></p><p>9 rows, 2 columns.</p>",
  "hint": "The dates are stored as text in <code>YYYY-MM-DD</code> format, and you can compare them with <code>&gt;=</code> like a regular string.",
  "starter": "",
  "solution": "SELECT order_id, order_date FROM orders WHERE order_date >= '2024-06-01';",
  "explanation": "<p>SQLite has no separate date type, and dates here are stored as text in the format <code>YYYY-MM-DD</code>. This format was chosen deliberately: when comparing such strings alphabetically, the order comes out exactly the same as chronological order.</p><p>So <code>order_date &gt;= '2024-06-01'</code> returns all orders from June 1st onward — 9 orders.</p><p>Common mistake: writing the date in a different format, like <code>'01/06/2024'</code>. Such a comparison won't match any row, because the strings are simply different.</p>",
  "checkNames": false,
  "id": 34
 },
 {
  "num": 35,
  "level": 2,
  "title": "Long-standing customers",
  "points": 10,
  "tags": [
   "WHERE",
   "dates"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show the <code>name</code> and <code>signup_date</code> of customers who signed up <b>before</b> <code>2023-04-01</code>.</p><p><b>Expected output:</b></p><p>4 rows, 2 columns.</p>",
  "hint": "\"Before\" is <code>&lt;</code>, and the date is written as a string in single quotes.",
  "starter": "",
  "solution": "SELECT name, signup_date FROM customers WHERE signup_date < '2023-04-01';",
  "explanation": "<p>Four customers signed up before April 2023. Using <code>&lt;</code> explicitly excludes the date itself, so a customer who signed up on <code>2023-04-01</code> would not have been included.</p><p>Useful trick: to get \"everything before a certain month\" it's convenient to compare against the first date of that month with <code>&lt;</code>, instead of trying to guess what the last day of the previous month was.</p><p>Common mistake: forgetting the quotes around the date. <code>signup_date &lt; 2023-04-01</code> without quotes would be treated as an arithmetic calculation (2023 minus 4 minus 1) and the result would be completely wrong.</p>",
  "checkNames": false,
  "id": 35
 },
 {
  "num": 36,
  "level": 2,
  "title": "Active customers only",
  "points": 10,
  "tags": [
   "WHERE",
   "flag 0/1"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show the <code>customer_id</code> and <code>name</code> of the customers whose <code>is_active</code> column equals <code>1</code>.</p><p><b>Expected output:</b></p><p>9 rows, 2 columns.</p>",
  "hint": "The column contains the numbers 0 or 1, so you compare against it without quotes.",
  "starter": "",
  "solution": "SELECT customer_id, name FROM customers WHERE is_active = 1;",
  "explanation": "<p>In many databases, \"yes/no\" values are stored as a number: <code>1</code> for true and <code>0</code> for false. Here nine customers are active and three are not.</p><p>Since the column is defined as <code>INTEGER</code>, the comparison is written without quotes. Quotes would turn the value into the string <code>'1'</code>, which is not the same type.</p><p>Common mistake: writing <code>WHERE is_active = true</code>. Old SQLite has no built-in boolean constant in every version, and the safe way is to compare to <code>1</code>.</p>",
  "checkNames": false,
  "id": 36
 },
 {
  "num": 37,
  "level": 2,
  "title": "Furniture products",
  "points": 10,
  "tags": [
   "WHERE",
   "text"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show the <code>name</code> and <code>category</code> of the products whose category is <code>Furniture</code>.</p><p><b>Expected output:</b></p><p>4 rows, 2 columns.</p>",
  "hint": "Filtering on a text column: <code>=</code> and a string in single quotes, exactly as it's written in the data.",
  "starter": "",
  "solution": "SELECT name, category FROM products WHERE category = 'Furniture';",
  "explanation": "<p>The products table has four categories: <code>Electronics</code>, <code>Furniture</code>, <code>Stationery</code> and <code>Accessories</code>. Filtering on <code>Furniture</code> returns four products.</p><p>Filtering on a text column requires an exact match: the same spelling, the same case, and no extra spaces at the edges.</p><p>Common mistake: confusing <code>=</code> with <code>LIKE</code>. <code>=</code> requires a full match, while <code>LIKE</code> allows patterns with <code>%</code>. When looking for an exact value, <code>=</code> is the correct and faster choice.</p>",
  "checkNames": false,
  "id": 37
 },
 {
  "num": 38,
  "level": 2,
  "title": "Pending orders",
  "points": 10,
  "tags": [
   "WHERE",
   "status"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>Show the <code>order_id</code>, <code>customer_id</code> and <code>total</code> of the orders whose status is <code>pending</code>.</p><p><b>Expected output:</b></p><p>4 rows, 3 columns.</p>",
  "hint": "The <code>status</code> column contains the values <code>completed</code>, <code>pending</code> and <code>cancelled</code>.",
  "starter": "",
  "solution": "SELECT order_id, customer_id, total FROM orders WHERE status = 'pending';",
  "explanation": "<p>A status column with a small, fixed set of values is one of the most common cases for filtering. Here four orders are pending processing.</p><p>The output includes the customer id, so you can tell who each pending order belongs to, and the amount, to know how much money is \"stuck\".</p><p>Common mistake: writing the status with a capital letter, for example <code>'Pending'</code>. The data in the database is written in lowercase, and the comparison is case-sensitive, so the result will be empty.</p>",
  "checkNames": false,
  "id": 38
 },
 {
  "num": 39,
  "level": 2,
  "title": "Cheap electronics",
  "points": 10,
  "tags": [
   "WHERE",
   "AND"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show the <code>name</code> and <code>price</code> of products whose category is <code>Electronics</code> <b>and</b> whose price is less than <code>500</code>.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns.</p>",
  "hint": "One condition on a text column and one condition on a numeric column, combined with <code>AND</code>.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE category = 'Electronics' AND price < 500;",
  "explanation": "<p>There's no problem combining conditions on columns of different types. Here one condition checks text and the other a number, and only a row that satisfies both is returned: <code>Wireless Mouse</code>, <code>Mechanical Keyboard</code> and <code>USB Hub</code>.</p><p>Of the five electronics products, two cost more than 500 and so are dropped. This is exactly the logic of <code>AND</code>: every additional condition can only shrink the number of rows.</p><p>Common mistake: expecting <code>AND</code> to expand the result, like \"and also show me...\" in everyday language. In SQL <code>AND</code> always narrows, and <code>OR</code> is what expands.</p>",
  "checkNames": false,
  "id": 39
 },
 {
  "num": 40,
  "level": 2,
  "title": "Line items with a high amount",
  "points": 10,
  "tags": [
   "WHERE",
   "calculation"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>From the <code>order_items</code> table, show <code>order_id</code>, <code>product_id</code>, and the amount <code>quantity * unit_price</code> (in this order), for rows where this amount is <code>1000</code> or more.</p><p>Note: the condition is written on the calculation itself, not on an existing column.</p><p><b>Expected output:</b></p><p>8 rows, 3 columns.</p>",
  "hint": "You can write a whole expression on the left side of the comparison in <code>WHERE</code>.",
  "starter": "",
  "solution": "SELECT order_id, product_id, quantity * unit_price FROM order_items WHERE quantity * unit_price >= 1000;",
  "explanation": "<p>In <code>WHERE</code> you're allowed to compare not just a column but any expression. The database computes <code>quantity * unit_price</code> for every row and then checks whether the result reaches 1000. Eight item rows meet the condition.</p><p>Notice that the calculation appears twice: once in the <code>SELECT</code> list, to display it, and once in <code>WHERE</code>, to filter by it. This duplication is intentional and correct.</p><p>Common mistake: giving the calculation an alias with <code>AS</code> and then using the alias inside <code>WHERE</code>. That doesn't work: <code>WHERE</code> is executed before the <code>SELECT</code> aliases exist, so you need to repeat the full expression.</p>",
  "checkNames": false,
  "id": 40
 },
 {
  "num": 41,
  "level": 3,
  "title": "Products in alphabetical order",
  "points": 10,
  "tags": [
   "ORDER BY",
   "Ascending sort"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show the <code>name</code> and <code>price</code> of all products, and <b>sort</b> the rows by <code>name</code> in <b>ascending</b> order (A to Z).</p><p><b>Expected output:</b></p><p>15 rows, 2 columns, with <code>Backpack</code> as the first row.</p>",
  "hint": "Add <code>ORDER BY</code> followed by the column name at the end of the query. Ascending order is the default.",
  "starter": "",
  "solution": "SELECT name, price FROM products ORDER BY name;",
  "explanation": "<p><code>ORDER BY name</code> sorts the result rows by the value in the <code>name</code> column. When you write nothing after the column name, the database sorts in ascending order, i.e. <code>ASC</code> — that's the default, so <code>ORDER BY name</code> and <code>ORDER BY name ASC</code> are exactly identical.</p><p>Sorting happens last, after it's already been decided which rows come back. That's why <code>ORDER BY</code> is always written at the end of the query, after <code>FROM</code> and after <code>WHERE</code> if there is one.</p><p>Common mistake: assuming that without <code>ORDER BY</code> the rows come back in some sensible order anyway. A database is free to return rows in whatever order is convenient for it, so if order matters to you — you must request it explicitly.</p>",
  "checkNames": false,
  "id": 41
 },
 {
  "num": 42,
  "level": 3,
  "title": "From the cheapest product to the most expensive",
  "points": 10,
  "tags": [
   "ORDER BY",
   "numbers"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show the <code>name</code> and <code>price</code> of all products, and sort the rows by <code>price</code> in <b>ascending</b> order — from lowest price to highest.</p><p><b>Expected output:</b></p><p>15 rows, 2 columns, with the first row being <code>Notebook A4</code> at price <code>15</code>.</p>",
  "hint": "The same <code>ORDER BY</code> as in the previous exercise, only this time sorting by a numeric column.",
  "starter": "",
  "solution": "SELECT name, price FROM products ORDER BY price;",
  "explanation": "<p>Sorting a numeric column works by numeric value: <code>15</code> before <code>22</code> and before <code>4500</code>. This seems obvious, but it's different from sorting text: if those same numbers were stored as text, the order would be character by character, and then <code>15</code> would come after <code>1250</code>.</p><p>The <code>price</code> column is defined in the schema as <code>REAL</code>, meaning a number, so the sort here is a genuine numeric sort.</p><p>Common mistake: writing <code>ORDER BY 'price'</code> with quotes. A quoted string is a constant value, not a column name, and every row gets the same sort value — meaning the sort simply doesn't happen.</p>",
  "checkNames": false,
  "id": 42
 },
 {
  "num": 43,
  "level": 3,
  "title": "Salary from highest to lowest",
  "points": 10,
  "tags": [
   "ORDER BY",
   "DESC"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Show the <code>name</code> and <code>salary</code> of all employees, and sort them by <code>salary</code> in <b>descending</b> order — from highest to lowest salary.</p><p><b>Expected output:</b></p><p>12 rows, 2 columns, with <code>Rachel Adams</code> appearing in the first row.</p>",
  "hint": "The word <code>DESC</code> after the column name reverses the sort direction.",
  "starter": "",
  "solution": "SELECT name, salary FROM employees ORDER BY salary DESC;",
  "explanation": "<p><code>DESC</code> is short for descending. It's written after the column name being sorted by and only affects that column.</p><p>Descending sort is the standard way to answer questions like biggest, most expensive, or newest: the row you're interested in rises to the top of the table.</p><p>Common mistake: writing <code>ORDER DESC BY salary</code> or <code>DESC ORDER BY salary</code>. The order is fixed: first <code>ORDER BY</code>, then the column name, and only at the end <code>ASC</code> or <code>DESC</code>.</p>",
  "checkNames": false,
  "id": 43
 },
 {
  "num": 44,
  "level": 3,
  "title": "Orders from newest to oldest",
  "points": 10,
  "tags": [
   "ORDER BY",
   "dates"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>Show the <code>order_id</code> and <code>order_date</code> of all orders, and sort by <code>order_date</code> in <b>descending</b> order — the most recent order first.</p><p><b>Expected output:</b></p><p>25 rows, 2 columns, with the first row being order <code>125</code> from <code>2024-09-23</code>.</p>",
  "hint": "The dates are stored as text in <code>YYYY-MM-DD</code> format, so you can sort them directly with <code>ORDER BY ... DESC</code>.",
  "starter": "",
  "solution": "SELECT order_id, order_date FROM orders ORDER BY order_date DESC;",
  "explanation": "<p>SQLite has no separate date type, and dates here are stored as text in the <code>YYYY-MM-DD</code> format. This format is chosen deliberately: sorting it alphabetically gives exactly the same result as sorting it chronologically, because the year comes first and each part has a fixed number of digits.</p><p>So <code>ORDER BY order_date DESC</code> returns orders from newest to oldest without any special conversion.</p><p>Common mistake: storing dates in a format like <code>10/01/2024</code> and then trying to sort them. In that case the sort would order by the day rather than the year, and the result would be nonsensical.</p>",
  "checkNames": false,
  "id": 44
 },
 {
  "num": 45,
  "level": 3,
  "title": "Sort by a column that isn't displayed",
  "points": 10,
  "tags": [
   "ORDER BY",
   "Hidden column"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show <b>only</b> the <code>name</code> column from the <code>products</code> table, but sort the rows by <code>price</code> in <b>descending</b> order.</p><p>The price column shouldn't appear in the output — it's used only for sorting.</p><p><b>Expected output:</b></p><p>15 rows, one column, with the first row being <code>Laptop Pro</code>.</p>",
  "hint": "You are allowed to sort by a column that was not selected in <code>SELECT</code>, as long as it exists in the table in <code>FROM</code>.",
  "starter": "",
  "solution": "SELECT name FROM products ORDER BY price DESC;",
  "explanation": "<p>The database first reads all the rows from the table, sorts them, and only at the end decides which columns to display. So you can sort by <code>price</code> even when that column isn't in the <code>SELECT</code> list.</p><p>The result is a list of names ordered from most expensive to cheapest, without exposing the prices themselves — a common pattern when you want a ranking without displaying the value it was ranked by.</p><p>Common mistake: assuming you can only sort by what's displayed. That's true in queries with <code>DISTINCT</code> or <code>GROUP BY</code>, where sorting is limited to what remains in the result, but in a plain query like this one there's no such limitation.</p>",
  "checkNames": false,
  "id": 45
 },
 {
  "num": 46,
  "level": 3,
  "title": "by department and then by salary",
  "points": 10,
  "tags": [
   "ORDER BY",
   "Two columns"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Show <code>name</code>, <code>department</code>, and <code>salary</code> for all employees.</p><p>Sort first by <code>department</code> in <b>ascending</b> order, and within each department sort by <code>salary</code> in <b>descending</b> order.</p><p><b>Expected output:</b></p><p>12 rows, 3 columns, with the first department being <code>IT</code>.</p>",
  "hint": "You can list multiple columns after <code>ORDER BY</code>, separated by commas, each with its own direction.",
  "starter": "",
  "solution": "SELECT name, department, salary FROM employees ORDER BY department, salary DESC;",
  "explanation": "<p>When there are several sort columns, the database sorts by the first one first. Only when two rows have the same value in the first column does it turn to the second column to decide between them. Here that means: first the departments in alphabetical order, and within each department the employees from highest salary to lowest.</p><p>The direction is set for each column separately. <code>ORDER BY department, salary DESC</code> sorts <code>department</code> in ascending order (the default) and <code>salary</code> in descending order.</p><p>Common mistake: thinking that the <code>DESC</code> at the end applies to every column in the list. It applies only to the column right before it, and if you want both columns descending you need to write <code>DESC</code> after each one.</p>",
  "checkNames": false,
  "id": 46
 },
 {
  "num": 47,
  "level": 3,
  "title": "By country and then by name",
  "points": 10,
  "tags": [
   "ORDER BY",
   "Two columns"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show the <code>name</code> and <code>country</code> of all customers, sorted by <code>country</code> in ascending order, and within each country by <code>name</code> in ascending order.</p><p><b>Expected output:</b></p><p>12 rows, 2 columns, with the first country being <code>Germany</code>.</p>",
  "hint": "Two columns after <code>ORDER BY</code>, separated by a comma, both in ascending order.",
  "starter": "",
  "solution": "SELECT name, country FROM customers ORDER BY country, name;",
  "explanation": "<p>The double sort creates a visual grouping: all customers from the same country appear consecutively, and within that run the names are alphabetized. Note that there's no <code>GROUP BY</code> here — no row merges with another, they're just arranged next to each other.</p><p>You can think of the second column as a tiebreaker: it kicks in only when the country is the same, for example among the five customers from <code>Israel</code>.</p><p>Common mistake: settling for <code>ORDER BY country</code> and expecting the names to also be sorted. Within the same country the order will be completely arbitrary unless you requested an additional sort column.</p>",
  "checkNames": false,
  "id": 47
 },
 {
  "num": 48,
  "level": 3,
  "title": "Product names in reverse order",
  "points": 10,
  "tags": [
   "ORDER BY",
   "text"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show the <code>name</code> and <code>category</code> of all products, sorted by <code>name</code> in <b>descending</b> order — from Z to A.</p><p><b>Expected output:</b></p><p>15 rows, 2 columns, with the first row being <code>Wireless Mouse</code>.</p>",
  "hint": "<code>DESC</code> also works on text columns, not just numbers.",
  "starter": "",
  "solution": "SELECT name, category FROM products ORDER BY name DESC;",
  "explanation": "<p>Text sorting compares character by character according to character code. That is why <code>Wireless Mouse</code> comes before <code>Water Bottle</code>: both names start with <code>W</code>, and the decision falls to the second character, where <code>i</code> is greater than <code>a</code>. In <code>DESC</code> order, the greater one comes first.</p><p>In this text comparison, uppercase letters are greater than lowercase letters, so a name starting with an uppercase letter would appear before one starting with a lowercase letter. In this table all the names start with an uppercase letter, so the point does not affect the result.</p><p>A common mistake: expecting text sorting to behave like numeric sorting when there are digits inside the string. The value <code>Monitor 27</code> is sorted by its characters, and if there had been two products named <code>Monitor 9</code> and <code>Monitor 27</code>, the <code>9</code> would have come after the <code>27</code>.</p>",
  "checkNames": false,
  "id": 48
 },
 {
  "num": 49,
  "level": 3,
  "title": "Employees by tenure",
  "points": 10,
  "tags": [
   "ORDER BY",
   "dates"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Show the <code>name</code> and <code>hire_date</code> of all employees, and sort by <code>hire_date</code> in <b>ascending</b> order — the most senior first.</p><p><b>Expected output:</b></p><p>12 rows, 2 columns, with the first row being <code>Rachel Adams</code> from <code>2019-03-01</code>.</p>",
  "hint": "Ascending sort on a text date column in <code>YYYY-MM-DD</code> format gives chronological order.",
  "starter": "",
  "solution": "SELECT name, hire_date FROM employees ORDER BY hire_date;",
  "explanation": "<p>Seniority is really just an earlier hire date, so an ascending sort of <code>hire_date</code> orders employees from most senior to newest. No calculation of number of years is needed.</p><p>The resulting order is completely different from the <code>employee_id</code> order, even though in many cases a low ID seems to suggest seniority. These are two separate pieces of data, and you should sort by what you were actually asked about.</p><p>Common mistake: thinking the most senior employee requires <code>DESC</code> because it's the largest. The most senior employee has the <b>smallest</b> date, so an ascending sort is exactly what puts them first.</p>",
  "checkNames": false,
  "id": 49
 },
 {
  "num": 50,
  "level": 3,
  "title": "Sorting by inventory value",
  "points": 10,
  "tags": [
   "ORDER BY",
   "Calculated expression"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show two columns: <code>name</code>, followed by the product's inventory value, i.e. <code>price * stock</code>.</p><p>Sort the rows by inventory value in <b>descending</b> order.</p><p><b>Expected output:</b></p><p>15 rows, 2 columns, with the first row being <code>Laptop Pro</code> with <code>54000</code>.</p>",
  "hint": "You can write the expression <code>price * stock</code> after <code>ORDER BY</code> too, exactly like in <code>SELECT</code>.",
  "starter": "",
  "solution": "SELECT name, price * stock FROM products ORDER BY price * stock DESC;",
  "explanation": "<p>After <code>ORDER BY</code> you can write not just a column name but any computed expression. The database computes <code>price * stock</code> for each row and then sorts by the result, without that computation having to appear in the output.</p><p>Here we chose to display the expression and also sort by it, so it appears twice. That's valid and common duplication in simple queries.</p><p>Common mistake: sorting by <code>price</code> alone and assuming that's the same thing. The most expensive product isn't necessarily the one with the highest inventory value — <code>Pen Set</code> costs only 45, but 300 units in stock push it high up the list.</p>",
  "checkNames": false,
  "id": 50
 },
 {
  "num": 51,
  "level": 3,
  "title": "Three electronics products",
  "points": 10,
  "tags": [
   "LIMIT",
   "WHERE",
   "ORDER BY"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show <code>name</code> and <code>price</code> of products from the category <code>Electronics</code>, but <b>limit</b> the output to three rows only.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns.</p><p><b>Important:</b> sort by <code>product_id</code> in ascending order, and show the first three rows. Without an explicit sort, the database makes no guarantee about which rows will come back.</p>",
  "hint": "<code>LIMIT</code> is written at the end, after <code>WHERE</code>. For the result to be consistent, you need to add <code>ORDER BY</code> before <code>LIMIT</code>.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE category = 'Electronics' ORDER BY product_id LIMIT 3;",
  "explanation": "<p>The writing order in the query is <code>SELECT</code>, <code>FROM</code>, <code>WHERE</code> and then <code>LIMIT</code>, and that's also the order of operations: first the five electronics products are filtered, and only from the filtered result are three rows cut.</p><p>So <code>LIMIT</code> can never return a row that didn't pass <code>WHERE</code>, and you can't get a product from a different category here.</p><p>Common mistake: thinking that <code>LIMIT 3</code> brings the three cheapest or most expensive products. Without <code>ORDER BY</code> these are simply three rows from the filtered group, in whatever order the database chose.</p>",
  "checkNames": false,
  "id": 51
 },
 {
  "num": 52,
  "level": 3,
  "title": "Skipping the first five rows",
  "points": 10,
  "tags": [
   "LIMIT",
   "OFFSET",
   "ORDER BY"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show <code>product_id</code> and <code>name</code> from the <code>products</code> table, but <b>skip</b> the first five rows and return the five rows after them.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns, starting with product <code>6</code>.</p><p><b>Important:</b> Sort by <code>product_id</code> in ascending order, skip the first five rows and show the next five. Without explicit sorting, the database does not guarantee which rows will be returned.</p>",
  "hint": "<code>LIMIT 5 OFFSET 5</code> — first how many rows are returned, then how many are skipped. For the result to be consistent, you need to add <code>ORDER BY</code> before <code>LIMIT</code>.",
  "starter": "",
  "solution": "SELECT product_id, name FROM products ORDER BY product_id LIMIT 5 OFFSET 5;",
  "explanation": "<p><code>OFFSET</code> tells the database how many rows to skip from the start of the result before it starts counting the <code>LIMIT</code>. <code>LIMIT 5 OFFSET 5</code> means: ignore rows 1 through 5 and return rows 6 through 10.</p><p>This is the mechanism behind pagination on websites: the first page is <code>LIMIT 5 OFFSET 0</code>, the second page <code>LIMIT 5 OFFSET 5</code>, and so on.</p><p>Common mistake: writing <code>LIMIT 5, 5</code> in MySQL style. In SQLite the syntax is <code>LIMIT ... OFFSET ...</code>, and it's also worth remembering that <code>OFFSET</code> alone, without <code>LIMIT</code>, isn't valid syntax.</p>",
  "checkNames": false,
  "id": 52
 },
 {
  "num": 53,
  "level": 3,
  "title": "The second page of the expensive ones",
  "points": 10,
  "tags": [
   "ORDER BY",
   "OFFSET"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Sort the products by <code>price</code> in <b>descending</b> order, skip the three most expensive, and show the next three after them.</p><p>Show the columns <code>name</code> and <code>price</code>.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns, with the first row being <code>Office Chair</code>.</p>",
  "hint": "Combine <code>ORDER BY ... DESC</code> with <code>LIMIT 3 OFFSET 3</code>.",
  "starter": "",
  "solution": "SELECT name, price FROM products ORDER BY price DESC LIMIT 3 OFFSET 3;",
  "explanation": "<p>Here the three parts work together: <code>ORDER BY price DESC</code> sets the ranking, <code>OFFSET 3</code> skips places 1 through 3, and <code>LIMIT 3</code> takes places 4 through 6.</p><p>Only combined with <code>ORDER BY</code> does <code>OFFSET</code> have stable meaning. Without sorting, the database makes no commitment about which row counts as first, so it's also unclear exactly what you skipped.</p><p>Common mistake: swapping the word order and writing <code>LIMIT 3 OFFSET 3 ORDER BY price DESC</code>. <code>ORDER BY</code> must come before <code>LIMIT</code>, otherwise you get a syntax error.</p>",
  "checkNames": false,
  "id": 53
 },
 {
  "num": 54,
  "level": 3,
  "title": "The three most expensive products",
  "points": 10,
  "tags": [
   "ORDER BY",
   "LIMIT"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show the <code>name</code> and <code>price</code> of the <b>three</b> most expensive products, from priciest to cheapest.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns, with the first being <code>Laptop Pro</code>.</p>",
  "hint": "First sort in descending order, then cut with <code>LIMIT 3</code>.",
  "starter": "",
  "solution": "SELECT name, price FROM products ORDER BY price DESC LIMIT 3;",
  "explanation": "<p>The combination <code>ORDER BY ... DESC</code> together with <code>LIMIT n</code> is the standard recipe for \"the biggest N\" type questions. The sort brings the highest values to the top, and <code>LIMIT</code> cuts it off after the number of rows you asked for.</p><p>The order of execution matters: the database sorts all 15 products and only then takes three rows, so the result is truly the three most expensive in the entire table.</p><p>Common mistake: trying <code>SELECT TOP 3</code> like in SQL Server. SQLite has no <code>TOP</code>, and the only way is <code>LIMIT</code> at the end of the query.</p>",
  "checkNames": false,
  "id": 54
 },
 {
  "num": 55,
  "level": 3,
  "title": "The three smallest orders",
  "points": 10,
  "tags": [
   "ORDER BY",
   "LIMIT"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>Show the <code>order_id</code> and <code>total</code> of the <b>three</b> orders with the lowest amount, and sort them by <code>total</code> in ascending order — from lowest to highest.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns, with the first being order <code>112</code> for <code>75</code>.</p>",
  "hint": "Ascending sort brings the smallest to the top, then <code>LIMIT 3</code>.",
  "starter": "",
  "solution": "SELECT order_id, total FROM orders ORDER BY total LIMIT 3;",
  "explanation": "<p>To get the smallest ones, sort in ascending order and take the first rows. This is exactly the same technique as in the previous exercise, just in the opposite direction.</p><p>Note that there's no <code>WHERE</code> here: we didn't filter orders, only sorted and trimmed them. Cancelled orders are included too, since we didn't ask to exclude them.</p><p>Common mistake: writing <code>ORDER BY total DESC LIMIT 3</code> out of habit. When looking for the lowest, you need ascending sort — that is, without <code>DESC</code>, or with an explicit <code>ASC</code>.</p>",
  "checkNames": false,
  "id": 55
 },
 {
  "num": 56,
  "level": 3,
  "title": "The five highest salaries",
  "points": 10,
  "tags": [
   "ORDER BY",
   "LIMIT"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Show the <code>name</code> and <code>salary</code> of the <b>five</b> highest-paid employees, sorted by <code>salary</code> in descending order — from highest to lowest.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns, with the last one being <code>David Katz</code>.</p>",
  "hint": "<code>ORDER BY salary DESC</code> followed by <code>LIMIT 5</code>.",
  "starter": "",
  "solution": "SELECT name, salary FROM employees ORDER BY salary DESC LIMIT 5;",
  "explanation": "<p>A top-five query is always built from the same two parts: sort descending by the metric you care about, followed by <code>LIMIT</code> with the number of rows you want.</p><p>Since this table has no two employees with the same salary, the result is unambiguous. If two had been tied for fifth place, <code>LIMIT 5</code> would have picked only one of them arbitrarily — a point worth remembering with real tables.</p><p>Common mistake: using <code>MAX(salary)</code> to get a list of the highest earners. <code>MAX</code> returns a single number, not five rows with names; for a ranked list you need <code>ORDER BY</code> with <code>LIMIT</code>.</p>",
  "checkNames": false,
  "id": 56
 },
 {
  "num": 57,
  "level": 3,
  "title": "List of countries",
  "points": 10,
  "tags": [
   "DISTINCT"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show the list of countries that appear in the <code>customers</code> table, with each country appearing <b>only once</b>.</p><p>Show only the <code>country</code> column, and don't sort.</p><p><b>Expected output:</b></p><p>5 rows, one column.</p>",
  "hint": "The word <code>DISTINCT</code> comes right after <code>SELECT</code>.",
  "starter": "",
  "solution": "SELECT DISTINCT country FROM customers;",
  "explanation": "<p><code>DISTINCT</code> removes duplicate rows from the result. The table has 12 customers, but only five distinct country values, so five rows are returned.</p><p>It's important to understand that <code>DISTINCT</code> is not a column function but a keyword that applies to the whole result row. It's written once, right after <code>SELECT</code>, not before each column separately.</p><p>Common mistake: writing <code>SELECT DISTINCT(country), name</code> and thinking the uniqueness applies only to the country. The parentheses here are meaningless, and the entire row — including <code>name</code> — is what's checked for duplicates.</p>",
  "checkNames": false,
  "id": 57
 },
 {
  "num": 58,
  "level": 3,
  "title": "Unique cities, sorted",
  "points": 10,
  "tags": [
   "DISTINCT",
   "ORDER BY"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show the list of cities from the <code>customers</code> table without duplicates, and sort them by <code>city</code> in <b>ascending</b> order.</p><p>Show only the <code>city</code> column. Note that a <code>NULL</code> value also counts as one value in the list.</p><p><b>Expected output:</b></p><p>10 rows, one column, with <code>NULL</code> appearing in the first row.</p>",
  "hint": "You can combine <code>DISTINCT</code> with <code>ORDER BY</code> in the same query; the <code>ORDER BY</code> goes last.",
  "starter": "",
  "solution": "SELECT DISTINCT city FROM customers ORDER BY city;",
  "explanation": "<p>The database first removes duplicates and only then sorts what remains. <code>Tel Aviv</code> and <code>London</code> each appear twice in the table and collapse to one row each, so only ten rows remain.</p><p><code>DISTINCT</code> treats <code>NULL</code> as a value like any other for the purpose of comparing duplicates: all the <code>NULL</code> values merge into one row, and it is counted in the result. In SQLite's sort order a <code>NULL</code> value is considered smaller than any other value, so it appears first in ascending order.</p><p>Common mistake: expecting <code>DISTINCT</code> to hide the <code>NULL</code>. If you want a list of real cities only, you need to explicitly add <code>WHERE city IS NOT NULL</code>.</p>",
  "checkNames": false,
  "id": 58
 },
 {
  "num": 59,
  "level": 3,
  "title": "Country and activity combinations",
  "points": 10,
  "tags": [
   "DISTINCT",
   "Two columns"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show all distinct <b>combinations</b> of values of <code>country</code> and <code>is_active</code> that appear in the <code>customers</code> table, without duplicates and in this order.</p><p>Do not sort.</p><p><b>Expected output:</b></p><p>7 rows, 2 columns.</p>",
  "hint": "A single <code>DISTINCT</code> at the start of the <code>SELECT</code> applies to the combination of all the columns in the list.",
  "starter": "",
  "solution": "SELECT DISTINCT country, is_active FROM customers;",
  "explanation": "<p>When two columns appear after <code>DISTINCT</code>, the database checks for duplicates on <b>the combination</b>, not on each column separately. <code>Israel</code> appears in the result twice — once with <code>1</code> and once with <code>0</code> — because those are two different combinations.</p><p>This is a fast way to answer questions like which combinations even exist in the data: the 12 rows shrink to seven combinations.</p><p>Common mistake: expecting to get five rows, one per country. The number of rows of <code>DISTINCT</code> on two columns is always greater than or equal to the number of rows of <code>DISTINCT</code> on just one of them.</p>",
  "checkNames": false,
  "id": 59
 },
 {
  "num": 60,
  "level": 3,
  "title": "How many different categories",
  "points": 10,
  "tags": [
   "DISTINCT",
   "COUNT"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Return a single number: how many <b>distinct</b> categories exist in the <code>products</code> table.</p><p><b>Expected output:</b></p><p>One row, one column, and its value is <code>4</code>.</p>",
  "hint": "You can write <code>DISTINCT</code> inside <code>COUNT</code>: <code>COUNT(DISTINCT ...)</code>.",
  "starter": "",
  "solution": "SELECT COUNT(DISTINCT category) FROM products;",
  "explanation": "<p><code>COUNT(DISTINCT category)</code> counts how many different values are in the column, not how many rows. The table has 15 products, but only four categories: <code>Electronics</code>, <code>Furniture</code>, <code>Stationery</code>, and <code>Accessories</code>.</p><p>You can think of it as two steps: first the list of unique categories, then counting them. The difference from <code>SELECT DISTINCT category</code> is that here you get a single number instead of a list.</p><p>Common mistake: writing <code>COUNT(*)</code> and getting 15, or trying <code>DISTINCT COUNT(category)</code>. The word <code>DISTINCT</code> must be inside the parentheses, right before the name of the column being counted.</p>",
  "checkNames": false,
  "id": 60
 },
 {
  "num": 61,
  "level": 4,
  "title": "Customers from two countries",
  "points": 10,
  "tags": [
   "IN",
   "text"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show the <code>name</code> and <code>country</code> of customers whose country is <code>UK</code> or <code>Germany</code>, using the <code>IN</code> operator.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns.</p>",
  "hint": "<code>WHERE country IN ('UK', 'Germany')</code> — the values inside parentheses, separated by commas.",
  "starter": "",
  "solution": "SELECT name, country FROM customers WHERE country IN ('UK', 'Germany');",
  "explanation": "<p><code>IN</code> checks whether the column's value is in a given list of values. It's exactly equivalent to <code>country = 'UK' OR country = 'Germany'</code>, but shorter and more readable, especially when the list is long.</p><p>Text values must be in single quotes, and they're case-sensitive: <code>'UK'</code> won't match the value <code>'uk'</code>.</p><p>Common mistake: writing the list as a single string, for example <code>IN ('UK, Germany')</code>. This is a list with a single element, the text <code>UK, Germany</code>, and no row will match it.</p>",
  "checkNames": false,
  "id": 61
 },
 {
  "num": 62,
  "level": 4,
  "title": "Orders from three customers",
  "points": 10,
  "tags": [
   "IN",
   "numbers"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>Show the <code>order_id</code>, <code>customer_id</code> and <code>total</code> of orders belonging to customers <code>1</code>, <code>5</code> or <code>9</code>.</p><p><b>Expected output:</b></p><p>10 rows, 3 columns.</p>",
  "hint": "<code>IN</code> also works on numbers, in which case quotes aren't needed.",
  "starter": "",
  "solution": "SELECT order_id, customer_id, total FROM orders WHERE customer_id IN (1, 5, 9);",
  "explanation": "<p>In an <code>IN</code> list of numbers you write the values without quotes: <code>IN (1, 5, 9)</code>. Quotes would turn them into strings, and although SQLite will often manage fine with that, it's confusing to write and better avoided.</p><p>These three customers together placed ten orders, so ten rows are returned — <code>IN</code> doesn't limit you to one row per value in the list.</p><p>Common mistake: thinking the order of the numbers in the list affects the order of the results. The list is only a filter condition; without <code>ORDER BY</code> the order is determined by the database.</p>",
  "checkNames": false,
  "id": 62
 },
 {
  "num": 63,
  "level": 4,
  "title": "Products from the rest of the categories",
  "points": 10,
  "tags": [
   "NOT IN"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show the <code>name</code> and <code>category</code> of products that don't belong to the categories <code>Electronics</code> and <code>Furniture</code>.</p><p><b>Expected output:</b></p><p>6 rows, 2 columns.</p>",
  "hint": "<code>NOT IN</code> is the opposite of <code>IN</code> — it returns what's not in the list.",
  "starter": "",
  "solution": "SELECT name, category FROM products WHERE category NOT IN ('Electronics', 'Furniture');",
  "explanation": "<p><code>NOT IN</code> returns the rows whose value <b>does not</b> appear in the list. Of the 15 products, nine belong to the two categories in the list, so six rows remain from the <code>Stationery</code> and <code>Accessories</code> categories.</p><p>You can write the same condition as <code>category != 'Electronics' AND category != 'Furniture'</code>. Note that here you need <code>AND</code> and not <code>OR</code>: a condition with <code>OR</code> would hold for every row in the world.</p><p>Common mistake: using <code>NOT IN</code> on a column that might contain <code>NULL</code>. If one of the values in the list or the column is <code>NULL</code>, the result can surprisingly come back empty, because comparing to <code>NULL</code> never returns true.</p>",
  "checkNames": false,
  "id": 63
 },
 {
  "num": 64,
  "level": 4,
  "title": "Orders from the rest of the customers",
  "points": 10,
  "tags": [
   "NOT IN",
   "numbers"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>Show the <code>order_id</code> and <code>customer_id</code> of all orders <b>that are not</b> from customers <code>1</code>, <code>2</code>, and <code>4</code>.</p><p><b>Expected output:</b></p><p>15 rows, 2 columns.</p>",
  "hint": "A list of numbers after <code>NOT IN</code>, without quotes.",
  "starter": "",
  "solution": "SELECT order_id, customer_id FROM orders WHERE customer_id NOT IN (1, 2, 4);",
  "explanation": "<p>The three customers in the list placed ten orders together, so out of 25 orders, 15 remain. This is a convenient way to exclude a small set of values without writing a long chain of <code>!=</code>.</p><p>You can also write <code>WHERE NOT customer_id IN (1, 2, 4)</code> — the meaning is identical, only the position of the word <code>NOT</code> changes.</p><p>Common mistake: expecting the result to include rows for customers who have no orders at all. The query runs on the <code>orders</code> table alone, and a customer without an order simply doesn't appear in it.</p>",
  "checkNames": false,
  "id": 64
 },
 {
  "num": 65,
  "level": 4,
  "title": "A price range with BETWEEN",
  "points": 10,
  "tags": [
   "BETWEEN",
   "numbers"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show the <code>name</code> and <code>price</code> of products priced between <code>100</code> and <code>500</code>, inclusive of both ends, using <code>BETWEEN</code>.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns.</p>",
  "hint": "<code>WHERE price BETWEEN 100 AND 500</code> — the smaller value first, then the larger.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE price BETWEEN 100 AND 500;",
  "explanation": "<p><code>BETWEEN a AND b</code> is exactly equivalent to <code>price >= a AND price <= b</code>. The range <b>includes</b> both endpoints, so a product priced at exactly <code>100</code> or exactly <code>500</code> will be included in the result.</p><p>The word <code>AND</code> inside <code>BETWEEN</code> isn't a regular logical operator but part of the expression's syntax, so it isn't counted as an extra condition.</p><p>Common mistake: reversing the order of the values and writing <code>BETWEEN 500 AND 100</code>. In that case the condition says greater than 500 and also less than 100, so zero rows come back, with no error message.</p>",
  "checkNames": false,
  "id": 65
 },
 {
  "num": 66,
  "level": 4,
  "title": "salary range",
  "points": 10,
  "tags": [
   "BETWEEN",
   "numbers"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Show the <code>name</code> and <code>salary</code> of the employees whose salary is in the range between <code>15000</code> and <code>20000</code> inclusive.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns.</p>",
  "hint": "<code>BETWEEN</code> on the <code>salary</code> column.",
  "starter": "",
  "solution": "SELECT name, salary FROM employees WHERE salary BETWEEN 15000 AND 20000;",
  "explanation": "<p>Five employees are within this range. Note who <b>doesn't</b> make it in: <code>Roni Shapira</code> with 20500 is too high, and <code>Nadav Sela</code> with 14000 is too low.</p><p>When describing a range to a user it's always worth clarifying whether the endpoints are included. In SQL, <code>BETWEEN</code> always includes them, and if you want an open range you need to write the conditions explicitly with <code>&gt;</code> and <code>&lt;</code>.</p><p>Common mistake: writing numbers with commas like <code>15,000</code>. In a query this will be read as two separate values and cause an error — numbers are always written without thousands separators.</p>",
  "checkNames": false,
  "id": 66
 },
 {
  "num": 67,
  "level": 4,
  "title": "Orders within a date range",
  "points": 10,
  "tags": [
   "BETWEEN",
   "dates"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>Show the <code>order_id</code> and <code>order_date</code> of orders placed between <code>2024-03-01</code> and <code>2024-05-31</code> inclusive.</p><p><b>Expected output:</b></p><p>10 rows, 2 columns.</p>",
  "hint": "The dates are text, so the values inside <code>BETWEEN</code> are written in single quotes.",
  "starter": "",
  "solution": "SELECT order_id, order_date FROM orders WHERE order_date BETWEEN '2024-03-01' AND '2024-05-31';",
  "explanation": "<p>Since the dates are stored in <code>YYYY-MM-DD</code> format, text comparison behaves exactly like date comparison, so <code>BETWEEN</code> works on them naturally.</p><p>Both endpoints are inclusive, so an order from exactly <code>2024-03-01</code> would have been included in the result. Here the first order in range is from <code>2024-03-02</code>.</p><p>Common mistake: writing the date without quotes, for example <code>BETWEEN 2024-03-01 AND 2024-05-31</code>. Without quotes the database computes a numeric subtraction and gets a meaningless condition instead of a date comparison.</p>",
  "checkNames": false,
  "id": 67
 },
 {
  "num": 68,
  "level": 4,
  "title": "Registered in spring and summer",
  "points": 10,
  "tags": [
   "BETWEEN",
   "dates"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show the <code>name</code> and <code>signup_date</code> of customers who signed up between <code>2023-04-01</code> and <code>2023-07-31</code>, inclusive.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns.</p>",
  "hint": "Same structure as the previous exercise, on the <code>signup_date</code> column.",
  "starter": "",
  "solution": "SELECT name, signup_date FROM customers WHERE signup_date BETWEEN '2023-04-01' AND '2023-07-31';",
  "explanation": "<p>The range covers four full months, and within it five customers registered. Note that the upper edge is written as the last day of July; if we had written <code>2023-07-30</code>, the customer <code>Tom Wilson</code>, who registered on that exact day, would still be included, but anyone who registered on the 31st of the month would fall outside the range.</p><p>When working with dates that also include a time, the safer technique is <code>&gt;= '2023-04-01' AND &lt; '2023-08-01'</code>. Here, with date-only values, <code>BETWEEN</code> is enough.</p><p>Common mistake: writing a date in a different format, for example <code>'01-04-2023'</code>. The comparison would be done as text and give a wrong result, because the format differs from what's stored in the table.</p>",
  "checkNames": false,
  "id": 68
 },
 {
  "num": 69,
  "level": 4,
  "title": "Outside the price range",
  "points": 10,
  "tags": [
   "NOT BETWEEN"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show the <code>name</code> and <code>price</code> of the products whose price is <b>outside</b> the range <code>100</code> to <code>1000</code>, that is, cheaper than 100 or more expensive than 1000.</p><p><b>Expected output:</b></p><p>8 rows, 2 columns.</p>",
  "hint": "<code>NOT BETWEEN</code> returns exactly what <code>BETWEEN</code> leaves out.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE price NOT BETWEEN 100 AND 1000;",
  "explanation": "<p><code>NOT BETWEEN a AND b</code> is equivalent to <code>price &lt; a OR price &gt; b</code>. Since <code>BETWEEN</code> includes the endpoints, <code>NOT BETWEEN</code> excludes them: a product priced at exactly 100 won't appear here.</p><p>Seven products fall inside the range, so eight remain outside it — the sum of the two groups always returns all 15 rows, as long as there are no <code>NULL</code> values in the column.</p><p>Common mistake: translating the negation into <code>price &lt; 100 AND price &gt; 1000</code> with <code>AND</code>. No number is both less than 100 and greater than 1000, so a condition like this will always return zero rows.</p>",
  "checkNames": false,
  "id": 69
 },
 {
  "num": 70,
  "level": 4,
  "title": "Names that start with Laptop",
  "points": 10,
  "tags": [
   "LIKE",
   "%"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show the <code>name</code> and <code>price</code> of products whose name <b>starts with</b> the word <code>Laptop</code>.</p><p><b>Expected output:</b></p><p>2 rows, 2 columns.</p>",
  "hint": "<code>LIKE 'Laptop%'</code> — the <code>%</code> sign represents any sequence of characters, even empty.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE name LIKE 'Laptop%';",
  "explanation": "<p><code>LIKE</code> compares text to a pattern. The <code>%</code> sign represents any sequence of characters of any length, so <code>'Laptop%'</code> matches any name that starts with <code>Laptop</code> and continues with something — here <code>Laptop Pro</code> and <code>Laptop Stand</code>.</p><p>In SQLite, <code>LIKE</code> is case-insensitive for Latin characters, so <code>'laptop%'</code> would return exactly the same result.</p><p>Common mistake: using <code>=</code> instead of <code>LIKE</code>: the condition <code>name = 'Laptop%'</code> looks for a name that is exactly the characters <code>Laptop%</code>, percent sign included, and finds nothing.</p>",
  "checkNames": false,
  "id": 70
 },
 {
  "num": 71,
  "level": 4,
  "title": "Names that end with the letter n",
  "points": 10,
  "tags": [
   "LIKE",
   "%"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show the <code>name</code> and <code>country</code> of customers whose name <b>ends</b> with the letter <code>n</code>.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns.</p>",
  "hint": "When <code>%</code> is at the start, it represents everything that comes before the suffix.",
  "starter": "",
  "solution": "SELECT name, country FROM customers WHERE name LIKE '%n';",
  "explanation": "<p>In the pattern <code>'%n'</code>, the <code>%</code> sign swallows everything before it, and the last character must be <code>n</code>. Three customers match this: <code>Omer Cohen</code>, <code>Emma Brown</code>, and <code>Tom Wilson</code>.</p><p>Notice the pattern is checked against the whole string, not part of it. So there must be a match from the first character to the last, which is why matching a suffix requires <code>%</code> at the start.</p><p>Common mistake: writing <code>LIKE 'n%'</code> out of confusion between prefix and suffix. This pattern would return names starting with n, namely <code>Noa Shalev</code>, not what was requested.</p>",
  "checkNames": false,
  "id": 71
 },
 {
  "num": 72,
  "level": 4,
  "title": "Products containing 'Desk'",
  "points": 10,
  "tags": [
   "LIKE",
   "%"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show the <code>name</code> and <code>category</code> of products whose name <b>contains</b> the word <code>Desk</code> anywhere — at the start, in the middle, or at the end.</p><p><b>Expected output:</b></p><p>2 rows, 2 columns.</p>",
  "hint": "Put <code>%</code> on both sides of the word.",
  "starter": "",
  "solution": "SELECT name, category FROM products WHERE name LIKE '%Desk%';",
  "explanation": "<p>The pattern <code>'%Desk%'</code> allows characters before and after the word, so it also finds <code>Desk Lamp</code>, where the word is at the start, and <code>Standing Desk</code>, where it's at the end. This is the most common pattern for free-text search.</p><p>If we had written <code>'Desk%'</code> we'd get only one row, and <code>'%Desk'</code> would return a different row. <code>%</code> on both sides covers every case.</p><p>Common mistake: thinking <code>%</code> requires at least one character. It also matches an empty sequence, so <code>'%Desk%'</code> would also find a product whose name is exactly <code>Desk</code>.</p>",
  "checkNames": false,
  "id": 72
 },
 {
  "num": 73,
  "level": 4,
  "title": "A three-letter first name",
  "points": 10,
  "tags": [
   "LIKE",
   "_"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show the <code>name</code> of customers whose first name is <b>exactly three letters</b> long, i.e. three characters followed by a space and then the last name.</p><p>Use the wildcard character <code>_</code>.</p><p><b>Expected output:</b></p><p>2 rows, one column.</p>",
  "hint": "Each <code>_</code> represents a single character. Three underscores, a space, then <code>%</code>.",
  "starter": "",
  "solution": "SELECT name FROM customers WHERE name LIKE '___ %';",
  "explanation": "<p>The <code>_</code> symbol represents exactly one character, unlike <code>%</code>, which represents a sequence of any length. The pattern <code>'___ %'</code> requires three characters, followed by a space, followed by anything — in other words, a first name of exactly three letters.</p><p>The customers who meet this condition are <code>Noa Shalev</code> and <code>Tom Wilson</code>. A name like <code>Dana Levi</code> is disqualified because its first name has four letters, so the space doesn't land in the fourth position.</p><p>Common mistake: miscounting the number of underscores, or forgetting the <code>%</code> at the end. Without the <code>%</code>, the pattern would require the string to end right after the space.</p>",
  "checkNames": false,
  "id": 73
 },
 {
  "num": 74,
  "level": 4,
  "title": "Departments that don't start with S",
  "points": 10,
  "tags": [
   "NOT LIKE"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Show the <code>name</code> and <code>department</code> of employees whose department does <b>not</b> start with the letter <code>S</code>.</p><p><b>Expected output:</b></p><p>6 rows, 2 columns.</p>",
  "hint": "<code>NOT LIKE</code> with the pattern <code>'S%'</code>.",
  "starter": "",
  "solution": "SELECT name, department FROM employees WHERE department NOT LIKE 'S%';",
  "explanation": "<p><code>NOT LIKE</code> returns the rows that don't match the pattern. The two departments starting with <code>S</code> are <code>Sales</code> and <code>Support</code>, with six employees between them, so the six employees of <code>Management</code>, <code>IT</code>, and <code>Marketing</code> remain.</p><p>You can also write <code>WHERE NOT department LIKE 'S%'</code>; the two forms are equivalent, and choosing between them is a matter of readability.</p><p>Common mistake: forgetting that <code>NOT LIKE</code> also filters out rows whose value is <code>NULL</code>. In a column like <code>city</code>, which has <code>NULL</code>s, such a row won't appear in the result even though it supposedly doesn't match the pattern.</p>",
  "checkNames": false,
  "id": 74
 },
 {
  "num": 75,
  "level": 4,
  "title": "The customer who has no city",
  "points": 10,
  "tags": [
   "IS NULL"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show the <code>customer_id</code> and <code>name</code> of customers for whom the <code>city</code> column is empty, meaning it contains <code>NULL</code>.</p><p><b>Expected output:</b></p><p>One row, 2 columns.</p>",
  "hint": "Check for emptiness with <code>IS NULL</code>, not with an equals sign.",
  "starter": "",
  "solution": "SELECT customer_id, name FROM customers WHERE city IS NULL;",
  "explanation": "<p><code>NULL</code> isn't a regular value but a marker for the absence of a value — not an empty string and not zero. So it's checked with a dedicated operator, <code>IS NULL</code>, which returns true only when there's no value at all.</p><p>The customers table has exactly one such customer, <code>Yuval Peled</code>, for whom no city was recorded.</p><p>Common mistake: looking for <code>WHERE city = ''</code>. An empty string is an existing value of zero length, and it's completely different from <code>NULL</code>; such a condition will return zero rows in this table.</p>",
  "checkNames": false,
  "id": 75
 },
 {
  "num": 76,
  "level": 4,
  "title": "Customers who have a city",
  "points": 10,
  "tags": [
   "IS NOT NULL"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show the <code>name</code> and <code>city</code> of all customers for whom a value exists in the <code>city</code> column.</p><p><b>Expected output:</b></p><p>11 rows, 2 columns.</p>",
  "hint": "<code>IS NOT NULL</code> is the opposite of <code>IS NULL</code>.",
  "starter": "",
  "solution": "SELECT name, city FROM customers WHERE city IS NOT NULL;",
  "explanation": "<p><code>IS NOT NULL</code> keeps only rows where the column contains some value. Out of 12 customers, only one is missing a city, so 11 rows come back.</p><p>Such filtering is very common before calculations or reports, to make sure that every row entering the result contains data that can be displayed or compared.</p><p>Common mistake: writing <code>WHERE city != NULL</code>. Any comparison with <code>NULL</code>, including <code>!=</code>, returns unknown, not true, so such a query will return zero rows.</p>",
  "checkNames": false,
  "id": 76
 },
 {
  "num": 77,
  "level": 4,
  "title": "The employee who has no manager",
  "points": 10,
  "tags": [
   "IS NULL",
   "= NULL"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Show the <code>employee_id</code> and <code>name</code> of employees who have no manager, i.e. whose <code>manager_id</code> is <code>NULL</code>.</p><p>First try <code>manager_id = NULL</code> and see what happens, then write the correct version.</p><p><b>Expected output:</b></p><p>One row, 2 columns.</p>",
  "hint": "The equals sign doesn't work against <code>NULL</code>. There's a different operator exactly for this purpose.",
  "starter": "",
  "solution": "SELECT employee_id, name FROM employees WHERE manager_id IS NULL;",
  "explanation": "<p>The condition <code>manager_id = NULL</code> isn't a syntax error, which makes it especially dangerous: the query runs successfully and simply returns zero rows. The reason is that <code>NULL</code> represents an unknown value, and any comparison with it returns an unknown result — neither true nor false — and a row only enters the result when the condition is true.</p><p><code>IS NULL</code> is a different kind of check: it doesn't compare values but asks whether the value is missing. So it returns true and brings back <code>Rachel Adams</code>, the company's manager, who is the only one without a manager above her.</p><p>Another common mistake: assuming that if <code>= NULL</code> doesn't work, then <code>&lt;&gt; NULL</code> will bring back everyone else. It also returns unknown for every row, so the result will be empty. To negate, use <code>IS NOT NULL</code>.</p>",
  "checkNames": false,
  "id": 77
 },
 {
  "num": 78,
  "level": 4,
  "title": "Text instead of NULL",
  "points": 10,
  "tags": [
   "COALESCE",
   "NULL"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show two columns for <b>all</b> customers: <code>name</code>, followed by the city — but if <code>city</code> is <code>NULL</code>, return the exact text <code>Unknown</code> in its place.</p><p><b>Expected output:</b></p><p>12 rows, 2 columns, with <code>Unknown</code> shown for <code>Yuval Peled</code>.</p>",
  "hint": "<code>COALESCE(city, 'Unknown')</code> returns the first value that is not <code>NULL</code>.",
  "starter": "",
  "solution": "SELECT name, COALESCE(city, 'Unknown') FROM customers;",
  "explanation": "<p><code>COALESCE</code> takes several values and returns the first one that isn't <code>NULL</code>. When there's a city, that's what's returned; when there isn't, the fallback value <code>'Unknown'</code> is returned. The function <code>IFNULL(city, 'Unknown')</code> would give exactly the same result here.</p><p>Note that there's no <code>WHERE</code> here: all 12 rows come back, and only the content of the second column changes in one row. The operation affects only the display, not the data stored in the table.</p><p>Common mistake: trying functions from other systems like <code>ISNULL</code> or <code>NVL</code>. In SQLite only <code>COALESCE</code> and <code>IFNULL</code> exist, and any other name will cause an error.</p>",
  "checkNames": false,
  "id": 78
 },
 {
  "num": 79,
  "level": 4,
  "title": "Zero instead of NULL",
  "points": 10,
  "tags": [
   "IFNULL",
   "NULL"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Show two columns for all employees: <code>name</code>, followed by <code>manager_id</code> — but when it's <code>NULL</code>, return the number <code>0</code>.</p><p><b>Expected output:</b></p><p>12 rows, 2 columns, with <code>Rachel Adams</code> showing <code>0</code>.</p>",
  "hint": "<code>IFNULL(manager_id, 0)</code>, or alternatively <code>COALESCE</code> with the same two arguments.",
  "starter": "",
  "solution": "SELECT name, IFNULL(manager_id, 0) FROM employees;",
  "explanation": "<p><code>IFNULL</code> takes only two arguments: the value to check and the fallback value. Here every employee gets their manager's id, and only <code>Rachel Adams</code>, who has no one above her, gets <code>0</code>.</p><p>The fallback value's type should match the column: here <code>manager_id</code> is a number, so we chose <code>0</code> rather than a string. A fallback of a different type would produce a mixed column that's hard to compare or sort.</p><p>Common mistake: treating the returned <code>0</code> as if it were an actual employee id. No employee has an <code>employee_id</code> equal to 0 - it's purely a display value meant to stand in for the absence.</p>",
  "checkNames": false,
  "id": 79
 },
 {
  "num": 80,
  "level": 4,
  "title": "IN together with an additional condition",
  "points": 10,
  "tags": [
   "IN",
   "AND"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show the <code>name</code> and <code>country</code> of customers whose country is <code>Israel</code> or <code>UK</code>, <b>and</b> who are active (<code>is_active</code> equals <code>1</code>).</p><p><b>Expected output:</b></p><p>7 rows, 2 columns.</p>",
  "hint": "One <code>IN</code> condition, followed by <code>AND</code> with the activity condition.",
  "starter": "",
  "solution": "SELECT name, country FROM customers WHERE country IN ('Israel', 'UK') AND is_active = 1;",
  "explanation": "<p><code>IN</code> is a single condition in every respect, so it can be combined with <code>AND</code> without extra parentheses. Eight customers are from <code>Israel</code> or <code>UK</code>, one of them is inactive, so seven rows remain.</p><p>This is a practical advantage of <code>IN</code>: if we'd written the condition with <code>OR</code>, we'd have had to wrap it in parentheses, otherwise <code>AND</code> would bind only to the last condition and change the meaning.</p><p>Common mistake: trying to cram both conditions into the <code>IN</code> list, for example <code>IN ('Israel', 'UK', 1)</code>. An <code>IN</code> list always checks one column against its possible values, and a condition on a different column must be written separately.</p>",
  "checkNames": false,
  "id": 80
 },
 {
  "num": 81,
  "level": 5,
  "title": "Price including VAT",
  "points": 10,
  "tags": [
   "calculations",
   "multiplication",
   "ROUND"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show <code>name</code>, <code>price</code> and the price including VAT for all products. The price including VAT is <code>price</code> times <code>1.17</code>, rounded to two decimal places using <code>ROUND</code>.</p><p><b>Expected output:</b></p><p>15 rows, 3 columns. In the row for <code>Wireless Mouse</code> the computed value is <code>140.4</code>.</p>",
  "hint": "You can write a calculation directly in the <code>SELECT</code> list, for example <code>price * 1.17</code>, and wrap it in <code>ROUND(..., 2)</code>.",
  "starter": "",
  "solution": "SELECT name, price, ROUND(price * 1.17, 2) FROM products;",
  "explanation": "<p>The <code>SELECT</code> list does not have to contain only column names. You can also write an arithmetic expression in it, and the database will recompute it for every row. <code>price * 1.17</code> takes the price of that same row and multiplies it, producing a third column with a different value in every row.</p><p>Multiplying decimal prices sometimes produces long results like <code>140.39999999999998</code>. <code>ROUND(expression, 2)</code> rounds to two digits after the decimal point and returns a clean number, so it is worth using in any calculation involving multiplication or division by percentages.</p><p>A common mistake: thinking the calculation changes the data in the table. A <code>SELECT</code> query does not touch the table at all — it only displays a computed column in the result, and the <code>products</code> table keeps exactly the same <code>price</code> as before.</p>",
  "checkNames": false,
  "id": 81
 },
 {
  "num": 82,
  "level": 5,
  "title": "Column names with AS",
  "points": 10,
  "tags": [
   "AS",
   "Column alias"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show the <code>name</code> and <code>price</code> of all products, but give the columns new display names: the <code>name</code> column should be called <code>product_name</code> and the <code>price</code> column should be called <code>price_nis</code>.</p><p>In this exercise the column names are checked, so you must use exactly the names <code>product_name</code> and <code>price_nis</code>.</p><p><b>Expected output:</b></p><p>15 rows, 2 columns.</p>",
  "hint": "After each column you write <code>AS</code> followed by the desired name, for example <code>name AS product_name</code>.",
  "starter": "",
  "solution": "SELECT name AS product_name, price AS price_nis FROM products;",
  "explanation": "<p>The word <code>AS</code> gives the column in the result a different display name. The data itself doesn't change — only the header shown above the column. This is useful when the original name is too short, too technical, or when the column is a computed expression that has no natural name.</p><p>The alias applies only to the result of the current query. In the table itself the columns are still called <code>name</code> and <code>price</code>, and in the next query you write you'll need to refer to them by their original names again.</p><p>Common mistake: writing the alias in Hebrew or with a space in the middle, for example <code>AS product name</code>. A column name containing a space must be quoted, so it's better to stick to English names with an underscore — exactly as required here.</p>",
  "checkNames": true,
  "id": 82
 },
 {
  "num": 83,
  "level": 5,
  "title": "Monthly payment using ROUND",
  "points": 10,
  "tags": [
   "calculations",
   "division",
   "ROUND",
   "AS"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>For products whose price is higher than <code>1000</code>, show <code>name</code> and the price divided into <code>12</code> installments, rounded to two decimal places.</p><p>The computed column must be named exactly <code>monthly_payment</code>. The other columns keep their original names, without <code>AS</code>.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns. For <code>Monitor 27</code> the value is <code>104.17</code>.</p>",
  "hint": "Divide <code>price</code> by <code>12</code>, wrap it in <code>ROUND(..., 2)</code> and add <code>AS monthly_payment</code>.",
  "starter": "",
  "solution": "SELECT name, ROUND(price / 12, 2) AS monthly_payment FROM products WHERE price > 1000;",
  "explanation": "<p><code>ROUND</code> takes two arguments: the expression to round and the number of digits after the decimal point. <code>ROUND(price / 12, 2)</code> computes the division first and only then rounds, so you get a payment amount that looks like a real sum of money.</p><p>Note that the calculation happens after the <code>WHERE</code> filtering: first the rows whose price is greater than <code>1000</code> are selected, and only those get the calculation applied. Even if we were filtering out many values, the database wouldn't compute them for nothing.</p><p>Common mistake: dividing two integers and expecting a fraction. In SQLite <code>7 / 2</code> returns <code>3</code>, because both sides are integers. Here <code>price</code> is a decimal number so the division works fine, but for integer columns it's worth writing <code>/ 12.0</code>.</p>",
  "checkNames": true,
  "id": 83
 },
 {
  "num": 84,
  "level": 5,
  "title": "Line total in an order",
  "points": 10,
  "tags": [
   "calculations",
   "Column multiplication",
   "AS"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>For the order items of order <code>101</code>, show <code>product_id</code>, <code>quantity</code>, <code>unit_price</code>, and the line total — that is, <code>quantity</code> times <code>unit_price</code>.</p><p>The computed column must be named exactly <code>line_total</code>. The other columns keep their original names, without <code>AS</code>.</p><p><b>Expected output:</b></p><p>3 rows, 4 columns. In the row for <code>product_id</code> number <code>10</code>, the line total is <code>30</code>.</p>",
  "hint": "You can multiply two columns together: <code>quantity * unit_price</code>. Don't forget the filter on <code>order_id</code>.",
  "starter": "",
  "solution": "SELECT product_id, quantity, unit_price, quantity * unit_price AS line_total FROM order_items WHERE order_id = 101;",
  "explanation": "<p>A computed expression can involve two columns from the same row. In each row the database takes the quantity and unit price of that exact row and multiplies them, so <code>2</code> units at a price of <code>15</code> gives <code>30</code>.</p><p>This is the most basic calculation in the order items table: the table only stores quantity and unit price, because the line total can always be derived from them. Storing a value that can be computed would cause inconsistencies as soon as one of the components changes.</p><p>Common mistake: computing <code>quantity * unit_price</code> and assuming the result equals the order's <code>total</code>. <code>orders.total</code> is the sum of all the order's line items together, whereas here you get a separate row for each product.</p>",
  "checkNames": true,
  "id": 84
 },
 {
  "num": 85,
  "level": 5,
  "title": "Price after discount",
  "points": 10,
  "tags": [
   "calculations",
   "discount",
   "AS"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Furniture products are going on a <code>15%</code> discount sale. For the products where <code>category</code> is <code>Furniture</code>, show <code>name</code>, <code>price</code>, and the price after the discount — that is, <code>price</code> times <code>0.85</code>, rounded to two decimal places.</p><p>The computed column must be named exactly <code>price_after_discount</code>. The other columns keep their original names, without <code>AS</code>.</p><p><b>Expected output:</b></p><p>4 rows, 3 columns. For <code>Office Chair</code> the price after the discount is <code>756.5</code>.</p>",
  "hint": "A <code>15%</code> discount leaves <code>85%</code> of the price, i.e., multiplying by <code>0.85</code>.",
  "starter": "",
  "solution": "SELECT name, price, ROUND(price * 0.85, 2) AS price_after_discount FROM products WHERE category = 'Furniture';",
  "explanation": "<p>Calculating a discount is done with one multiplication: if the discount is <code>15%</code>, <code>85%</code> of the price remains, so you multiply by <code>0.85</code>. You can also write <code>price - price * 0.15</code> and get exactly the same value, but the shorter form is more readable.</p><p>The original <code>price</code> column stays in the result alongside the computed column, so you can compare the price before and after. This is a good way to check yourself: if the price after the discount is greater than the original price, you probably multiplied by the wrong number.</p><p>Common mistake: multiplying by <code>0.15</code> instead of <code>0.85</code>. <code>price * 0.15</code> is the size of the discount itself, not the price to pay, so it's important to read carefully exactly what was asked.</p>",
  "checkNames": true,
  "id": 85
 },
 {
  "num": 86,
  "level": 5,
  "title": "The discount amount in shekels",
  "points": 10,
  "tags": [
   "calculations",
   "percentages"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>For products where <code>category</code> is <code>Electronics</code>, show <code>name</code> and the discount amount in shekels if a <code>15%</code> discount is given — that is, <code>price</code> times <code>0.15</code>, rounded to two decimal places.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns. For <code>Laptop Pro</code> the discount is <code>675</code>.</p>",
  "hint": "To calculate a percentage of a value, multiply by the corresponding decimal fraction: <code>15%</code> is <code>0.15</code>.",
  "starter": "",
  "solution": "SELECT name, ROUND(price * 0.15, 2) FROM products WHERE category = 'Electronics';",
  "explanation": "<p>A percent is simply a part out of a hundred, so computing <code>15%</code> of a value is multiplying by <code>15/100</code>, i.e. by <code>0.15</code>. SQL has no percent operator — the <code>%</code> sign is reserved for <code>LIKE</code> patterns, and the two must not be confused.</p><p>Note that the exercise asks for the discount amount, not the price to be paid. The two questions look similar but the answers are completely different, so it's always worth confirming exactly which number is being asked for before writing the expression.</p><p>Common mistake: writing <code>price * 15%</code> or <code>price % 15</code>. The first form isn't valid, and the second computes a division remainder — a result that has nothing to do with the discount.</p>",
  "checkNames": false,
  "id": 86
 },
 {
  "num": 87,
  "level": 5,
  "title": "Percent of the highest salary",
  "points": 10,
  "tags": [
   "calculations",
   "percentages",
   "AS"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>The highest salary in the company is <code>32000</code>. For <code>IT</code> department employees, show <code>name</code> and their salary as a percentage of <code>32000</code>, rounded to two decimal places.</p><p>The computed column must be named exactly <code>percent_of_top</code>. The other columns keep their original names, without <code>AS</code>.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns. For <code>Tal Erez</code> the value is <code>68.75</code>.</p>",
  "hint": "Percentage is calculated like this: the value times <code>100.0</code> divided by the full value. Note the decimal point in <code>100.0</code>.",
  "starter": "",
  "solution": "SELECT name, ROUND(salary * 100.0 / 32000, 2) AS percent_of_top FROM employees WHERE department = 'IT';",
  "explanation": "<p>The formula for a percentage is part divided by whole, times a hundred. Here <code>salary * 100.0 / 32000</code> computes what percentage of the company's highest salary each employee earns, and <code>ROUND(..., 2)</code> shortens the result to two decimal places.</p><p>The decimal point in <code>100.0</code> matters: <code>salary</code> is an integer column, and if the whole expression consists only of integers SQLite performs integer division and loses the decimal part. A single decimal number in the expression turns the whole calculation into a decimal one.</p><p>Common mistake: writing <code>salary / 32000 * 100</code>. The division happens first, returns <code>0</code> under integer division, and the entire result becomes zero. Multiplying by a hundred before dividing solves the problem.</p>",
  "checkNames": true,
  "id": 87
 },
 {
  "num": 88,
  "level": 5,
  "title": "annual salary",
  "points": 10,
  "tags": [
   "calculations",
   "multiplication"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>For employees in the <code>Sales</code> department, show <code>name</code> and the annual salary — that is, <code>salary</code> multiplied by <code>12</code>.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns. For <code>David Katz</code> the value is <code>216000</code>.</p>",
  "hint": "Multiplying by a constant is written directly in the <code>SELECT</code> list, and there's no need for <code>ROUND</code> because the result is a whole number.",
  "starter": "",
  "solution": "SELECT name, salary * 12 FROM employees WHERE department = 'Sales';",
  "explanation": "<p>When you multiply a column of integers by an integer, the result stays an integer and no rounding is needed. <code>ROUND</code> is only necessary when decimal fractions appear, like in percentage calculations or division.</p><p>The computed column gets an ugly default name — the expression itself. Here that's not a problem since no particular name was required, but in a real query we'd almost always add <code>AS annual_salary</code> so the result is readable.</p><p>Common mistake: assuming you can filter by the computed expression using its alias in the same <code>WHERE</code>, for example <code>WHERE annual_salary &gt; 200000</code>. <code>WHERE</code> runs before the <code>SELECT</code> list is computed, so the alias doesn't exist yet there.</p>",
  "checkNames": false,
  "id": 88
 },
 {
  "num": 89,
  "level": 5,
  "title": "Inventory value per product",
  "points": 10,
  "tags": [
   "calculations",
   "Column multiplication"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>For the products where <code>category</code> is <code>Accessories</code>, show <code>name</code> and the inventory value — that is, <code>price</code> times <code>stock</code>.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns. For <code>Backpack</code> the value is <code>12800</code>.</p>",
  "hint": "Just like the order line total, here too we multiply two columns from the same row.",
  "starter": "",
  "solution": "SELECT name, price * stock FROM products WHERE category = 'Accessories';",
  "explanation": "<p>A product's inventory value is its price multiplied by the quantity in stock. Here too, the database recalculates the expression for every row, using only that row's own values.</p><p>The <code>price</code> and <code>stock</code> columns continue to exist in the table as usual; the multiplication happens only when the result is displayed. If the stock is updated tomorrow, the exact same query will return new numbers without changing anything in it.</p><p>Common mistake: thinking the result is the category's total inventory value. Here you get a separate row for each product; to get a single number you'd need an aggregate function like <code>SUM</code>.</p>",
  "checkNames": false,
  "id": 89
 },
 {
  "num": 90,
  "level": 5,
  "title": "Converting price to another currency",
  "points": 10,
  "tags": [
   "calculations",
   "division",
   "AS"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>The exchange rate is <code>3.7</code> shekels to the dollar. For products where <code>category</code> is <code>Electronics</code>, show <code>name</code> and the price in dollars — that is, <code>price</code> divided by <code>3.7</code>, rounded to two decimal places.</p><p>The computed column must be named exactly <code>price_usd</code>. The other columns keep their original names, without <code>AS</code>.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns. For <code>Laptop Pro</code> the value is <code>1216.22</code>.</p>",
  "hint": "Division is written with <code>/</code>. Wrap the calculation in <code>ROUND(..., 2)</code> and add <code>AS price_usd</code>.",
  "starter": "",
  "solution": "SELECT name, ROUND(price / 3.7, 2) AS price_usd FROM products WHERE category = 'Electronics';",
  "explanation": "<p>Currency conversion is simple division by an exchange rate. Since the result almost always comes out with many digits after the decimal point, <code>ROUND(..., 2)</code> is an integral part of the calculation, not decoration.</p><p>The alias <code>price_usd</code> tells the reader what the number represents. Without an alias, the column header would be <code>ROUND(price / 3.7, 2)</code> — technically correct, but hard to read in any report or table.</p><p>Common mistake: writing the rate as a whole number, for example <code>price / 4</code>, and then wondering why the result differs from what was expected. Exchange rates are decimal numbers, and the decimal point is always written with a period, not a comma.</p>",
  "checkNames": true,
  "id": 90
 },
 {
  "num": 91,
  "level": 5,
  "title": "Concatenating name and country",
  "points": 10,
  "tags": [
   "||",
   "concatenation",
   "AS"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show a single column for each customer, concatenating <code>name</code>, a space, an opening parenthesis, <code>country</code>, and a closing parenthesis — for example <code>Dana Levi (Israel)</code>.</p><p>The column must be named exactly <code>customer_label</code>.</p><p><b>Expected output:</b></p><p>12 rows, one column.</p>",
  "hint": "The operator <code>||</code> concatenates strings. A fixed string is written in single quotes, for example <code>' ('</code>.",
  "starter": "",
  "solution": "SELECT name || ' (' || country || ')' AS customer_label FROM customers;",
  "explanation": "<p>In SQLite the <code>||</code> operator concatenates strings. You can concatenate columns and fixed strings in any order and any number, and each <code>||</code> joins what's to its left with what's to its right.</p><p>The spaces and parentheses are part of the fixed strings. If you forget the space inside <code>' ('</code>, the result will be <code>Dana Levi(Israel)</code> — so it's worth building the fixed string exactly as it should look in the output.</p><p>Common mistake: concatenating a column that can be <code>NULL</code>, for example <code>city</code>. Concatenation with <code>NULL</code> returns <code>NULL</code> for the whole row, so the customer without a city would disappear from the result as an empty row. Here <code>country</code> is always filled in, so there's no problem.</p>",
  "checkNames": true,
  "id": 91
 },
 {
  "num": 92,
  "level": 5,
  "title": "Label for order",
  "points": 10,
  "tags": [
   "||",
   "concatenation",
   "numbers"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>For orders whose status is <code>pending</code>, show a single column that concatenates the word <code>Order</code>, a space, <code>order_id</code>, the string <code> - </code>, and <code>status</code> — for example <code>Order 105 - pending</code>.</p><p><b>Expected output:</b></p><p>4 rows, one column.</p>",
  "hint": "You can also concatenate a number: <code>||</code> automatically converts <code>order_id</code> to a string.",
  "starter": "",
  "solution": "SELECT 'Order ' || order_id || ' - ' || status FROM orders WHERE status = 'pending';",
  "explanation": "<p>When you concatenate a number to a string, SQLite converts it to text on its own. So <code>'Order ' || order_id</code> works with no conversion function at all, and returns one continuous piece of text.</p><p>Concatenation like this is handy when you want to build a readable description for each row — for example to export to a file or display in an interface. Notice the spaces have to be written inside the literal strings, because the database doesn't add spaces on its own.</p><p>Common mistake: writing a comma instead of <code>||</code>, for example <code>SELECT 'Order ', order_id</code>. A comma creates two separate columns in the result, whereas <code>||</code> creates one merged column - and here only one column was requested.</p>",
  "checkNames": false,
  "id": 92
 },
 {
  "num": 93,
  "level": 5,
  "title": "Names in uppercase letters",
  "points": 10,
  "tags": [
   "UPPER",
   "strings",
   "AS"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>For customers where <code>country</code> is <code>Israel</code>, show a single column with <code>name</code> in uppercase.</p><p>The column must be named exactly <code>name_upper</code>.</p><p><b>Expected output:</b></p><p>5 rows, one column. The first row is <code>DANA LEVI</code>.</p>",
  "hint": "The function <code>UPPER</code> takes a string and returns it in uppercase letters.",
  "starter": "",
  "solution": "SELECT UPPER(name) AS name_upper FROM customers WHERE country = 'Israel';",
  "explanation": "<p><code>UPPER</code> is a string function: it takes a text value and returns an uppercase copy of it. Like any other computation, it operates on each row separately and doesn't change the data in the table.</p><p>A common use of <code>UPPER</code> is consistency in comparisons: if you're not sure how the data was entered, you can compare <code>UPPER(city) = 'LONDON'</code> and get a match regardless of the original casing.</p><p>Common mistake: expecting <code>UPPER</code> to also affect the column name. The column name is set only by <code>AS</code>, and without it the header will be <code>UPPER(name)</code> — which is why in this exercise the alias is part of the answer.</p>",
  "checkNames": true,
  "id": 93
 },
 {
  "num": 94,
  "level": 5,
  "title": "Category in lowercase letters",
  "points": 10,
  "tags": [
   "LOWER",
   "strings"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>For the products priced below <code>100</code>, show <code>name</code> and <code>category</code> written entirely in lowercase.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns. In the <code>USB Hub</code> row, the second value is <code>electronics</code>.</p>",
  "hint": "The function <code>LOWER</code> is the opposite of <code>UPPER</code>.",
  "starter": "",
  "solution": "SELECT name, LOWER(category) FROM products WHERE price < 100;",
  "explanation": "<p><code>LOWER</code> returns the string in lowercase letters. Together with <code>UPPER</code> this is the basic pair for normalizing text, and both ignore characters that aren't letters — digits, spaces and symbols stay as they are.</p><p>The function is applied only to the column written inside the parentheses. <code>name</code> stays exactly as stored, since we didn't ask to change it.</p><p>Common mistake: using <code>LOWER</code> inside <code>WHERE</code> on a large column and expecting the query to stay fast. Applying a function to a column prevents using an index, so when filtering it's better to compare against the original value when possible.</p>",
  "checkNames": false,
  "id": 94
 },
 {
  "num": 95,
  "level": 5,
  "title": "Length of the product name",
  "points": 10,
  "tags": [
   "LENGTH",
   "strings",
   "AS"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>For the products where <code>category</code> is <code>Electronics</code>, show <code>name</code> and the number of characters in the product name.</p><p>The computed column must be named exactly <code>name_length</code>. The other columns keep their original names, without <code>AS</code>.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns. For <code>Laptop Pro</code> the value is <code>10</code>.</p>",
  "hint": "The <code>LENGTH</code> function returns the number of characters in a string, including spaces.",
  "starter": "",
  "solution": "SELECT name, LENGTH(name) AS name_length FROM products WHERE category = 'Electronics';",
  "explanation": "<p><code>LENGTH</code> counts all the characters in a string, including spaces and symbols. So <code>Laptop Pro</code> returns <code>10</code>: nine letters and one space in the middle.</p><p>The function is useful for data quality checks — for example, finding values that are too short or too long, or checking that an id number is stored at the correct length.</p><p>Common mistake: applying <code>LENGTH</code> to a column that can be <code>NULL</code> and expecting <code>0</code>. <code>LENGTH(NULL)</code> returns <code>NULL</code>, not zero, because nothing can be said about a missing value — not even its length.</p>",
  "checkNames": true,
  "id": 95
 },
 {
  "num": 96,
  "level": 5,
  "title": "An alias for a table with AS",
  "points": 10,
  "tags": [
   "AS",
   "Table alias"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Write a query on the table <code>customers</code> and give it the alias <code>c</code> using <code>AS</code>. Show <code>c.name</code> and <code>c.city</code> only for customers who have a city (i.e. <code>city</code> is not <code>NULL</code>).</p><p>The columns must be named exactly <code>customer_name</code> and <code>customer_city</code>.</p><p><b>Expected output:</b></p><p>11 rows, 2 columns.</p>",
  "hint": "Write <code>FROM customers AS c</code>, and then you can reference columns as <code>c.name</code>.",
  "starter": "",
  "solution": "SELECT c.name AS customer_name, c.city AS customer_city FROM customers AS c WHERE c.city IS NOT NULL;",
  "explanation": "<p><code>AS</code> also works on tables: <code>FROM customers AS c</code> defines a short name for the table, and from that point on you can write <code>c.name</code> instead of <code>customers.name</code>. In a query on a single table this is mostly a typing saver, but in queries that join tables it becomes essential.</p><p>Note the difference: a table alias doesn't change anything about the column names returned in the result. For the columns to be called <code>customer_name</code> and <code>customer_city</code>, you need a separate alias for each column, and that's exactly what's done here.</p><p>Common mistake: defining an alias for a table and then continuing to write its full name, e.g. <code>customers.name</code>. Once an alias is defined, the original name is no longer available in that query, and the database will return an error.</p>",
  "checkNames": true,
  "id": 96
 },
 {
  "num": 97,
  "level": 5,
  "title": "The first letter in the name",
  "points": 10,
  "tags": [
   "SUBSTR",
   "strings",
   "AS"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>For employees in the <code>Support</code> department, show <code>name</code> and only the first letter of the name.</p><p>The computed column must be named exactly <code>first_letter</code>. The other columns keep their original names, without <code>AS</code>.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns. For <code>Eitan Golan</code> the value is <code>E</code>.</p>",
  "hint": "<code>SUBSTR(text, position, length)</code> returns part of a string. The first position is <code>1</code>.",
  "starter": "",
  "solution": "SELECT name, SUBSTR(name, 1, 1) AS first_letter FROM employees WHERE department = 'Support';",
  "explanation": "<p><code>SUBSTR</code> cuts out part of a string. The second argument is the position to start from, and the third is the number of characters wanted. <code>SUBSTR(name, 1, 1)</code> starts at the first character and takes one character — that is, the first letter.</p><p>In SQL, position counting within a string starts at <code>1</code>, not <code>0</code>, unlike many programming languages. If you write <code>SUBSTR(name, 0, 1)</code> you'll get an empty string, because position <code>0</code> doesn't exist.</p><p>Common mistake: forgetting the third argument. <code>SUBSTR(name, 1)</code> returns the entire string from the first character onward, i.e. the full name, not the single letter that was requested.</p>",
  "checkNames": true,
  "id": 97
 },
 {
  "num": 98,
  "level": 5,
  "title": "The order month from the date",
  "points": 10,
  "tags": [
   "SUBSTR",
   "dates"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>Dates are stored as text in the format <code>YYYY-MM-DD</code>, so the month is the two characters starting at position six. For orders whose status is <code>cancelled</code>, show <code>order_id</code> and the month from <code>order_date</code>.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns. For order <code>113</code> the value is <code>04</code>.</p>",
  "hint": "Use <code>SUBSTR(order_date, 6, 2)</code>. Count the characters: four digits for the year, a dash, then the month.",
  "starter": "",
  "solution": "SELECT order_id, SUBSTR(order_date, 6, 2) FROM orders WHERE status = 'cancelled';",
  "explanation": "<p>Since dates in SQLite are stored as text in a fixed format, you can extract parts of them using <code>SUBSTR</code>. In the string <code>2024-04-19</code> the characters are: four for the year, a dash at position five, and the two month characters at positions six and seven.</p><p>The uniform <code>YYYY-MM-DD</code> format is what makes this trick reliable. Had the dates been stored in different formats, slicing by position would have returned garbage, so storing dates in one consistent format is an iron rule.</p><p>Common mistake: expecting the result to be a number. <code>SUBSTR</code> always returns text, so the month comes back as the string <code>04</code> rather than the number <code>4</code>. For numeric comparisons you can add a cast, but for display this is exactly what you need.</p>",
  "checkNames": false,
  "id": 98
 },
 {
  "num": 99,
  "level": 5,
  "title": "Cleaning spaces with TRIM",
  "points": 10,
  "tags": [
   "TRIM",
   "LENGTH",
   "strings"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Suppose the names came from another system with three spaces before and after, i.e. <code>'   ' || name || '   '</code>. For employees in the <code>Marketing</code> department, show <code>name</code>, the length of the string with the spaces, and the length of that same string after cleaning with <code>TRIM</code>.</p><p>The two computed columns must be named exactly <code>padded_length</code> and <code>clean_length</code>. The rest of the columns keep their original names, without <code>AS</code>.</p><p><b>Expected output:</b></p><p>2 rows, 3 columns. For <code>Yael Doron</code> the values are <code>16</code> and <code>10</code>.</p>",
  "hint": "Build the padded string with <code>||</code>, measure it with <code>LENGTH</code>, and then repeat the same expression inside <code>TRIM</code>.",
  "starter": "",
  "solution": "SELECT name, LENGTH('   ' || name || '   ') AS padded_length, LENGTH(TRIM('   ' || name || '   ')) AS clean_length FROM employees WHERE department = 'Marketing';",
  "explanation": "<p><code>TRIM</code> removes spaces from the start and end of a string. The result is hard to see with the naked eye when looking at a table, so here we measure the length before and after: <code>16</code> characters become <code>10</code>, meaning the six extra spaces are gone.</p><p>Cleaning up spaces is a routine step when working with data that came from files or forms. A trailing space at the end of a value causes a comparison like <code>name = 'Yael Doron'</code> to fail, even though the values look completely identical on screen.</p><p>Common mistake: expecting <code>TRIM</code> to also remove spaces in the middle of the string. It only works at the edges, and the space between the first and last name stays put — to replace characters inside the string, use <code>REPLACE</code>.</p>",
  "checkNames": true,
  "id": 99
 },
 {
  "num": 100,
  "level": 5,
  "title": "Replacing spaces with an underscore",
  "points": 10,
  "tags": [
   "REPLACE",
   "strings",
   "AS"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>For the customers where <code>country</code> is <code>UK</code>, show <code>name</code> alongside the same name with every space replaced by an underscore <code>_</code> — for example <code>John_Smith</code>.</p><p>The computed column must be named exactly <code>name_no_spaces</code>. The other columns keep their original names, without <code>AS</code>.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns.</p>",
  "hint": "<code>REPLACE(text, what to find, what to replace with)</code> takes three arguments.",
  "starter": "",
  "solution": "SELECT name, REPLACE(name, ' ', '_') AS name_no_spaces FROM customers WHERE country = 'UK';",
  "explanation": "<p><code>REPLACE</code> replaces every occurrence of one string with another. Here it looks for a single space <code>' '</code> and replaces it with an underscore <code>'_'</code>, so <code>John Smith</code> becomes <code>John_Smith</code>.</p><p>The replacement is global: if a name had two spaces, both would be replaced. If the string being searched for doesn't appear at all, <code>REPLACE</code> simply returns the original value with no error.</p><p>Common mistake: mixing up the order of the arguments and writing <code>REPLACE(name, '_', ' ')</code>. That's a replacement in the opposite direction, and since there are no underscores in the names, the result will be identical to the original and look like the function didn't work.</p>",
  "checkNames": true,
  "id": 100
 },
 {
  "num": 101,
  "level": 6,
  "title": "How many customers are there",
  "points": 10,
  "tags": [
   "COUNT",
   "aggregation"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show a single number: how many rows are in the <code>customers</code> table.</p><p><b>Expected output:</b></p><p>One row, one column, with the value <code>12</code>.</p>",
  "hint": "<code>COUNT(*)</code> counts all the rows returned from the query.",
  "starter": "",
  "solution": "SELECT COUNT(*) FROM customers;",
  "explanation": "<p><code>COUNT(*)</code> is an aggregate function: it doesn't return a value for each row, but summarizes all the rows into a single value. That's why the result is always a single row with a single column, even if the table has thousands of records.</p><p>The asterisk inside <code>COUNT</code> has nothing to do with <code>SELECT *</code>. It simply means count whole rows, without caring about the content of any particular column and without regard for missing values.</p><p>Common mistake: writing <code>SELECT name, COUNT(*) FROM customers</code> and expecting a list. When you mix a regular column with an aggregate function without <code>GROUP BY</code>, the result is a single row with some arbitrary name — almost never what you intended.</p>",
  "checkNames": false,
  "id": 101
 },
 {
  "num": 102,
  "level": 6,
  "title": "Count of completed orders",
  "points": 10,
  "tags": [
   "COUNT",
   "WHERE",
   "aggregation"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>Show a single number: how many orders in the <code>orders</code> table are in <code>completed</code> status.</p><p><b>Expected output:</b></p><p>One row, one column, with the value <code>18</code>.</p>",
  "hint": "First filter with <code>WHERE</code>, and only then count with <code>COUNT(*)</code>.",
  "starter": "",
  "solution": "SELECT COUNT(*) FROM orders WHERE status = 'completed';",
  "explanation": "<p>The order of operations in the database is clear: <code>WHERE</code> runs first and keeps only the rows that meet the condition, and only on them is the aggregate function applied. So <code>COUNT(*)</code> here counts only completed orders.</p><p>This is the most common pattern in reports: a question like how many, how much, or what's the total, is almost always accompanied by a filter condition. Adding <code>WHERE</code> doesn't change the shape of the output at all - you still get a single row.</p><p>Common mistake: writing the condition after the aggregation using <code>HAVING</code>. <code>HAVING</code> is meant to filter groups after <code>GROUP BY</code>, and when you're filtering individual rows by a column value, the right place is <code>WHERE</code>.</p>",
  "checkNames": false,
  "id": 102
 },
 {
  "num": 103,
  "level": 6,
  "title": "Counting a column skips NULL",
  "points": 10,
  "tags": [
   "COUNT",
   "NULL"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show a single number: in how many rows in the <code>customers</code> table does the <code>city</code> column have a value. Use <code>COUNT</code> on the column itself, without <code>WHERE</code>.</p><p><b>Expected output:</b></p><p>One row, one column, with the value <code>11</code>.</p>",
  "hint": "<code>COUNT(city)</code> only counts values that aren't <code>NULL</code>.",
  "starter": "",
  "solution": "SELECT COUNT(city) FROM customers;",
  "explanation": "<p>When you write a column name inside <code>COUNT</code>, the database counts only the rows where that column has a value. Rows where the value is <code>NULL</code> aren't counted, so the result here is <code>11</code> and not <code>12</code> — customer number <code>10</code> has no city.</p><p>This behavior turns <code>COUNT(column)</code> into a handy diagnostic tool: you can compare it to the total row count and immediately know how many missing values a column has.</p><p>Common mistake: thinking <code>NULL</code> is an empty string or zero, and trying to count it with <code>WHERE city = ''</code>. <code>NULL</code> isn't equal to anything, not even itself, so the only check that works on it is <code>IS NULL</code>.</p>",
  "checkNames": false,
  "id": 103
 },
 {
  "num": 104,
  "level": 6,
  "title": "Comparison between two counts",
  "points": 10,
  "tags": [
   "COUNT",
   "NULL",
   "aggregation"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>In a single query, show two numbers: first the total number of rows in the <code>customers</code> table, then the number of rows where <code>city</code> is not empty.</p><p><b>Expected output:</b></p><p>One row, 2 columns, with the values <code>12</code> and <code>11</code>.</p>",
  "hint": "You can write two aggregate functions side by side, separated by a comma, in the same query.",
  "starter": "",
  "solution": "SELECT COUNT(*), COUNT(city) FROM customers;",
  "explanation": "<p>The difference between <code>COUNT(*)</code> and <code>COUNT(city)</code> is exactly the difference between counting rows and counting values. The first counts every row that passed the filter, the second counts only rows where the column is filled in, and the gap between them is the number of <code>NULL</code>s in the column.</p><p>You can put several aggregate functions in the same <code>SELECT</code> list, and they're all computed over the same group of rows. The result stays a single row, and only the number of columns grows.</p><p>Common mistake: concluding from the gap that there's a data problem. Sometimes <code>NULL</code> is legitimate information — here it simply means it isn't known which city the customer lives in, which is different from a customer who lives in a city whose name is an empty string.</p>",
  "checkNames": false,
  "id": 104
 },
 {
  "num": 105,
  "level": 6,
  "title": "How many different cities",
  "points": 10,
  "tags": [
   "COUNT",
   "DISTINCT",
   "NULL"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>Show a single number: how many <b>distinct</b> cities appear in the <code>city</code> column of the <code>customers</code> table.</p><p>Note that one customer has no city at all — their value is <code>NULL</code>.</p><p><b>Expected output:</b></p><p>one row, one column, with the value <code>9</code>.</p>",
  "hint": "You can write <code>DISTINCT</code> inside the parentheses of <code>COUNT</code>. Something to think about: what happens to <code>NULL</code>?",
  "starter": "",
  "solution": "SELECT COUNT(DISTINCT city) FROM customers;",
  "explanation": "<p><code>COUNT(DISTINCT city)</code> first removes duplicates and only then counts. There are <code>12</code> customers, but some of them share a city — so you get <code>9</code>.</p><p><code>NULL</code> has a role here: <code>COUNT</code> on a column ignores rows where the value is <code>NULL</code>, so the customer without a city isn't counted at all — not as a separate value and not as a group.</p><p>Common mistake: writing <code>SELECT DISTINCT COUNT(city)</code>. There, <code>DISTINCT</code> operates on the count result, a single number that has no duplicates anyway, so you get <code>11</code> instead of <code>9</code>.</p>",
  "checkNames": false,
  "id": 105
 },
 {
  "num": 106,
  "level": 6,
  "title": "How many customers actually ordered",
  "points": 10,
  "tags": [
   "COUNT",
   "DISTINCT"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>Show a single number: how many distinct customers appear in the <code>orders</code> table, based on the <code>customer_id</code> column.</p><p><b>Expected output:</b></p><p>One row, one column, with the value <code>8</code>.</p>",
  "hint": "A customer who placed five orders appears five times in the table — <code>DISTINCT</code> neutralizes the duplication.",
  "starter": "",
  "solution": "SELECT COUNT(DISTINCT customer_id) FROM orders;",
  "explanation": "<p>The orders table has <code>25</code> rows, but the same customer can appear in several of them. <code>COUNT(DISTINCT customer_id)</code> counts each customer id only once and returns <code>8</code> — meaning eight of the twelve customers placed at least one order.</p><p>Notice the difference between the questions: how many orders there are is <code>COUNT(*)</code>, while how many customers ordered is <code>COUNT(DISTINCT customer_id)</code>. Same table, two completely different questions.</p><p>Common mistake: inferring from this number how many customers have no orders. To answer that you also need to look at the <code>customers</code> table, because anyone with no order at all doesn't appear in <code>orders</code> even once.</p>",
  "checkNames": false,
  "id": 106
 },
 {
  "num": 107,
  "level": 6,
  "title": "Sum of all orders",
  "points": 10,
  "tags": [
   "SUM",
   "ROUND"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>Show a single number: the sum of all values in the <code>total</code> column in the <code>orders</code> table, rounded to two decimal places.</p><p><b>Expected output:</b></p><p>One row, one column, with the value <code>28810</code>.</p>",
  "hint": "<code>SUM</code> takes a numeric column name. Wrap the entire expression in <code>ROUND(..., 2)</code>.",
  "starter": "",
  "solution": "SELECT ROUND(SUM(total), 2) FROM orders;",
  "explanation": "<p><code>SUM</code> adds up all the values in a column into one value. Like every aggregate function, it collapses all the rows into a single row, so the result is a single number, not a list of totals.</p><p>Rounding with <code>ROUND</code> matters when summing decimal numbers: adding floating-point values can produce a long tail of digits, and rounding ensures the total looks like a sum of money.</p><p>Common mistake: using <code>SUM</code> on a non-numeric column, for example <code>SUM(status)</code>. SQLite won't throw an error but will return <code>0</code>, and that's a misleading result that's easy to miss in a shallow check.</p>",
  "checkNames": false,
  "id": 107
 },
 {
  "num": 108,
  "level": 6,
  "title": "Revenue from completed orders",
  "points": 10,
  "tags": [
   "SUM",
   "WHERE"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>Show a single number: the sum of the <code>total</code> column for orders whose status is <code>completed</code> only, rounded to two decimal places.</p><p><b>Expected output:</b></p><p>One row, one column, with the value <code>22370</code>.</p>",
  "hint": "Add <code>WHERE status = 'completed'</code> to the <code>SUM</code> query.",
  "starter": "",
  "solution": "SELECT ROUND(SUM(total), 2) FROM orders WHERE status = 'completed';",
  "explanation": "<p>The combination of <code>SUM</code> with <code>WHERE</code> is the basis of every revenue report: first filter the relevant rows, then sum only those. Orders that were cancelled or are still pending don't enter the calculation.</p><p>Notice that the difference between the total sum and the filtered sum is exactly the money sitting in orders that aren't <code>completed</code>. A comparison like this is a good way to confirm the filter did what you expected.</p><p>Common mistake: thinking the database sums everything and then filters. In practice filtering happens first, so rows excluded by <code>WHERE</code> never participate in the aggregation at all — and that's also the fundamental difference between <code>WHERE</code> and <code>HAVING</code>.</p>",
  "checkNames": false,
  "id": 108
 },
 {
  "num": 109,
  "level": 6,
  "title": "Total units sold",
  "points": 10,
  "tags": [
   "SUM",
   "aggregation"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>Show a single number: the sum of all the values in the <code>quantity</code> column in the <code>order_items</code> table.</p><p><b>Expected output:</b></p><p>One row, one column, with the value <code>61</code>.</p>",
  "hint": "Here there's no need for <code>ROUND</code>, because <code>quantity</code> is an integer column.",
  "starter": "",
  "solution": "SELECT SUM(quantity) FROM order_items;",
  "explanation": "<p>The <code>order_items</code> table contains <code>40</code> rows, but in some of them more than one unit was sold. <code>SUM(quantity)</code> adds up the quantities and returns <code>61</code> — the number of units actually sold, not the number of rows.</p><p>The difference between <code>COUNT(*)</code> and <code>SUM(quantity)</code> here is substantial: the first answers how many item rows exist, the second answers how many physical items left the warehouse.</p><p>Common mistake: answering a quantity question using <code>COUNT</code>. If each row can have a quantity greater than one, counting rows will give a number lower than the truth.</p>",
  "checkNames": false,
  "id": 109
 },
 {
  "num": 110,
  "level": 6,
  "title": "Average price of a product",
  "points": 10,
  "tags": [
   "AVG",
   "ROUND"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show a single number: the average price of all products, rounded to two decimal places.</p><p><b>Expected output:</b></p><p>One row, one column, with the value <code>724.13</code>.</p>",
  "hint": "<code>AVG</code> computes the average. Wrap it in <code>ROUND(..., 2)</code> to get a readable number.",
  "starter": "",
  "solution": "SELECT ROUND(AVG(price), 2) FROM products;",
  "explanation": "<p><code>AVG</code> computes the arithmetic mean: the sum of the values divided by their count. Since the result almost always comes out with a long fraction, <code>ROUND(AVG(price), 2)</code> is the standard combination in every report.</p><p>Without <code>ROUND</code> the result would come back as <code>724.1333333333333</code>. That's the same number mathematically, but when displaying it to a user, two decimal places is almost always what you want.</p><p>Common mistake: expecting <code>AVG</code> to treat rows with <code>NULL</code> as if they were zero. <code>AVG</code> ignores <code>NULL</code> entirely — both in the numerator and the denominator — so the average is computed only over the values that exist.</p>",
  "checkNames": false,
  "id": 110
 },
 {
  "num": 111,
  "level": 6,
  "title": "Average salary in the sales department",
  "points": 10,
  "tags": [
   "AVG",
   "WHERE",
   "ROUND"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Show a single number: the average salary of the employees of the <code>Sales</code> department, rounded to two decimal places.</p><p><b>Expected output:</b></p><p>One row, one column, with the value <code>16500</code>.</p>",
  "hint": "Filter the department in <code>WHERE</code>, then compute <code>AVG</code> on <code>salary</code>.",
  "starter": "",
  "solution": "SELECT ROUND(AVG(salary), 2) FROM employees WHERE department = 'Sales';",
  "explanation": "<p>The average is computed only on the rows that survived <code>WHERE</code>. The three sales employees earn <code>18000</code>, <code>16500</code>, and <code>15000</code>, and their average is exactly <code>16500</code>.</p><p>Notice that <code>AVG</code> on a column of integers still returns a decimal number, because the division is done precisely. So <code>ROUND</code> remains useful here too, even though in this case the result happened to be round.</p><p>Common mistake: computing the average of one department and comparing it to the overall average without noticing that the employee earning <code>32000</code> pulls the overall average up. An average is very sensitive to extreme values, and in small groups that sensitivity is amplified.</p>",
  "checkNames": false,
  "id": 111
 },
 {
  "num": 112,
  "level": 6,
  "title": "The lowest price",
  "points": 10,
  "tags": [
   "MIN",
   "aggregation"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>Show a single number: the lowest price among all products.</p><p><b>Expected output:</b></p><p>One row, one column, with the value <code>15</code>.</p>",
  "hint": "<code>MIN</code> returns the smallest value in the column.",
  "starter": "",
  "solution": "SELECT MIN(price) FROM products;",
  "explanation": "<p><code>MIN</code> goes over all the values in a column and returns the smallest one. It too is an aggregate function, so the result is a single row with a single number.</p><p>You can reach the same number with <code>ORDER BY price LIMIT 1</code> as well, but <code>MIN</code> is clearer and shorter when all you want is the value itself.</p><p>Common mistake: writing <code>SELECT name, MIN(price) FROM products</code> and expecting to get the name of the cheap product. Without <code>GROUP BY</code>, the name returned isn't guaranteed to be from that same row; to get the actual product, use <code>ORDER BY price LIMIT 1</code>.</p>",
  "checkNames": false,
  "id": 112
 },
 {
  "num": 113,
  "level": 6,
  "title": "The highest salary",
  "points": 10,
  "tags": [
   "MAX",
   "aggregation"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Show a single number: the highest salary in the <code>employees</code> table.</p><p><b>Expected output:</b></p><p>One row, one column, with the value <code>32000</code>.</p>",
  "hint": "<code>MAX</code> is the opposite of <code>MIN</code>.",
  "starter": "",
  "solution": "SELECT MAX(salary) FROM employees;",
  "explanation": "<p><code>MAX</code> returns the largest value in a column. Together with <code>MIN</code> it's the pair that describes the range of values, and it works on numbers, text, and dates alike.</p><p>The function ignores <code>NULL</code> values, so a column with some missing values still returns a valid result — the maximum among the existing values.</p><p>Common mistake: confusing <code>MAX(salary)</code> with <code>COUNT(salary)</code>. The first answers what the highest salary is, the second how many employees have a salary on record, and those are two completely different questions.</p>",
  "checkNames": false,
  "id": 113
 },
 {
  "num": 114,
  "level": 6,
  "title": "The price range in the store",
  "points": 10,
  "tags": [
   "MIN",
   "MAX",
   "aggregation"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>In a single query, show the lowest price and the highest price among all the products — first the minimum, then the maximum.</p><p><b>Expected output:</b></p><p>One row, 2 columns, with the values <code>15</code> and <code>4500</code>.</p>",
  "hint": "Two aggregation functions in the same <code>SELECT</code> list, separated by a comma.",
  "starter": "",
  "solution": "SELECT MIN(price), MAX(price) FROM products;",
  "explanation": "<p>You can compute several aggregate functions in one query, and they all refer to the same group of rows. Here the database scans the table once and computes the minimum and maximum in parallel.</p><p>Notice that the result remains a single row: aggregate functions always collapse all the rows, so the number of columns grows but the number of rows doesn't. That's also the advantage — instead of two separate queries you get one tidy answer.</p><p>Common mistake: assuming both columns come from the same row in the table. The minimum and maximum are taken from completely different products, and the result describes a range, not a single record.</p>",
  "checkNames": false,
  "id": 114
 },
 {
  "num": 115,
  "level": 6,
  "title": "The first and last date",
  "points": 10,
  "tags": [
   "MIN",
   "MAX",
   "dates"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>In a single query, show the earliest and latest order dates from <code>order_date</code> — first the earliest, then the latest.</p><p><b>Expected output:</b></p><p>One row, 2 columns, with the values <code>2024-01-10</code> and <code>2024-09-23</code>.</p>",
  "hint": "<code>MIN</code> and <code>MAX</code> also work on dates stored as text in the <code>YYYY-MM-DD</code> format.",
  "starter": "",
  "solution": "SELECT MIN(order_date), MAX(order_date) FROM orders;",
  "explanation": "<p>Dates are stored as text, but the <code>YYYY-MM-DD</code> format was chosen precisely so that a text comparison gives the same result as a date comparison. The year comes first, then the month, then the day, so alphabetical order matches chronological order.</p><p>That's why <code>MIN(order_date)</code> returns the earliest order and <code>MAX(order_date)</code> the latest, with no need for special date functions.</p><p>Common mistake: storing dates in a format like <code>10/01/2024</code>. In such a format the textual comparison breaks — <code>02/01/2025</code> would be considered smaller than <code>10/01/2024</code> — so the <code>YYYY-MM-DD</code> format is an iron rule when working with SQLite.</p>",
  "checkNames": false,
  "id": 115
 },
 {
  "num": 116,
  "level": 6,
  "title": "The last employee hired",
  "points": 10,
  "tags": [
   "MAX",
   "WHERE",
   "dates"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Show a single value: the latest hire date among the employees of the <code>Support</code> department.</p><p><b>Expected output:</b></p><p>One row, one column, with the value <code>2023-04-10</code>.</p>",
  "hint": "Filter the department in <code>WHERE</code> and apply <code>MAX</code> to <code>hire_date</code>.",
  "starter": "",
  "solution": "SELECT MAX(hire_date) FROM employees WHERE department = 'Support';",
  "explanation": "<p><code>MAX</code> can also be applied to a date column together with filtering. The database first selects employees in the <code>Support</code> department, and among them returns the largest date — that is, the most recent hire.</p><p>The result is a single value, not an employee's row. If we also wanted the name, we'd write <code>ORDER BY hire_date DESC LIMIT 1</code> and get that employee's full row.</p><p>Common mistake: thinking that <code>MAX</code> on a date returns the oldest one. A later date is the larger value, so <code>MAX</code> is the most recent in time and <code>MIN</code> is the earliest.</p>",
  "checkNames": false,
  "id": 116
 },
 {
  "num": 117,
  "level": 6,
  "title": "Aggregation over a calculated expression",
  "points": 10,
  "tags": [
   "SUM",
   "calculations",
   "ROUND"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>Show a single number: the total sum of all order-item rows, i.e. the sum of <code>quantity</code> times <code>unit_price</code>, rounded to two decimal places.</p><p><b>Expected output:</b></p><p>one row, one column, with the value <code>30669</code>.</p>",
  "hint": "You can put a whole expression inside <code>SUM</code>, for example <code>SUM(quantity * unit_price)</code>.",
  "starter": "",
  "solution": "SELECT ROUND(SUM(quantity * unit_price), 2) FROM order_items;",
  "explanation": "<p>An aggregate function can take not just a column name but a full expression. The database first computes <code>quantity * unit_price</code> for each row separately, and only then adds up all the results into one number.</p><p>This is the calculation behind every sales report: each row's value is multiplied and then summed. The combination of a per-row calculation with aggregation over all of them is the pattern that recurs in every commercial database.</p><p>Common mistake: writing <code>SUM(quantity) * SUM(unit_price)</code>. This multiplies the total quantities by the total prices and returns a huge, meaningless number — the multiplication must happen within each row, before the summation.</p>",
  "checkNames": false,
  "id": 117
 },
 {
  "num": 118,
  "level": 6,
  "title": "Average over a calculated expression",
  "points": 10,
  "tags": [
   "AVG",
   "calculations",
   "WHERE"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>Show a single number: the average of <code>quantity</code> times <code>unit_price</code>, only for the rows where <code>quantity</code> is greater than <code>1</code>, rounded to two decimal places.</p><p><b>Expected output:</b></p><p>one row, one column, with the value <code>185.36</code>.</p>",
  "hint": "The same expression as in <code>SUM</code>, but inside <code>AVG</code>, and with <code>WHERE</code> on <code>quantity</code>.",
  "starter": "",
  "solution": "SELECT ROUND(AVG(quantity * unit_price), 2) FROM order_items WHERE quantity > 1;",
  "explanation": "<p><code>AVG</code> can also take an expression. Here the value of every row is computed, only the rows where more than one unit was sold are kept, and the average is computed from them.</p><p>The average is divided by the number of rows that passed the filter, not by the number of rows in the whole table. So changing the <code>WHERE</code> condition changes both the numerator and the denominator, and a different result isn't a sign of an error.</p><p>Common mistake: thinking you can filter by the computed expression inside <code>WHERE</code> using the alias given to it in <code>SELECT</code>. The alias doesn't exist yet at the <code>WHERE</code> stage, so you need to write out the full expression there.</p>",
  "checkNames": false,
  "id": 118
 },
 {
  "num": 119,
  "level": 6,
  "title": "Two aggregations in one query",
  "points": 10,
  "tags": [
   "COUNT",
   "AVG",
   "WHERE"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>For the orders whose status is <code>completed</code>, show two values in a single query: first the number of orders, then the average of <code>total</code> rounded to two decimal places.</p><p><b>Expected output:</b></p><p>One row, 2 columns, with the values <code>18</code> and <code>1242.78</code>.</p>",
  "hint": "<code>COUNT(*)</code> and <code>AVG(total)</code> can live in the same query, with a shared <code>WHERE</code>.",
  "starter": "",
  "solution": "SELECT COUNT(*), ROUND(AVG(total), 2) FROM orders WHERE status = 'completed';",
  "explanation": "<p>Both functions operate on the same set of rows — those that passed <code>WHERE</code>. The database counts them and computes their average in a single pass, so this is a more efficient query than two separate ones.</p><p>Combining a count with an average is almost mandatory in reports: the average alone is misleading if you don't know how many rows it's based on. An average of eighteen orders is far more reliable than an average of two.</p><p>Common mistake: adding a regular column like <code>order_id</code> to the query to see which order this is. Aggregate functions describe the whole group, and there's no single order that can be attached to them.</p>",
  "checkNames": false,
  "id": 119
 },
 {
  "num": 120,
  "level": 6,
  "title": "Full summary of the products",
  "points": 10,
  "tags": [
   "COUNT",
   "MIN",
   "MAX",
   "AVG"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>In a single query on the <code>products</code> table, show four values in this order: the number of products, the lowest price, the highest price, and the average price rounded to two decimal places.</p><p><b>Expected output:</b></p><p>One row, 4 columns, with the values <code>15</code>, <code>15</code>, <code>4500</code>, and <code>724.13</code>.</p>",
  "hint": "Four aggregation functions side by side, separated by commas, in the order required by the question.",
  "starter": "",
  "solution": "SELECT COUNT(*), MIN(price), MAX(price), ROUND(AVG(price), 2) FROM products;",
  "explanation": "<p>This is a classic statistical summary of a single column: how many values there are, what the smallest is, what the largest is, and what the average is. All four functions are computed over the same <code>15</code> rows, and the entire result is compressed into one row.</p><p>Notice that the value <code>15</code> appears twice for completely different reasons: once as the number of products in the table and once as the price of <code>Notebook A4</code>. A coincidence like this is a good reminder to read the column headers and not just the numbers.</p><p>Common mistake: expecting the number of columns to affect the number of rows. An aggregate query without <code>GROUP BY</code> always returns exactly one row — whether it has one column or ten.</p>",
  "checkNames": false,
  "id": 120
 },
 {
  "num": 121,
  "level": 7,
  "title": "Order count by status",
  "points": 10,
  "tags": [
   "GROUP BY",
   "COUNT"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>From the <code>orders</code> table, show for each value of <code>status</code> the status and the number of orders it has. Two columns: first <code>status</code>, then <code>COUNT(*)</code>.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns: <code>cancelled</code> with <code>3</code>, <code>completed</code> with <code>18</code>, and <code>pending</code> with <code>4</code>.</p>",
  "hint": "<code>GROUP BY status</code> merges all rows with the same status into one group, and <code>COUNT(*)</code> counts how many rows are in each group.",
  "starter": "",
  "solution": "SELECT status, COUNT(*) FROM orders GROUP BY status;",
  "explanation": "<p><code>GROUP BY status</code> tells the database: do not give me back 25 rows, split them into piles according to the value in the <code>status</code> column. In our data there are only three distinct values, so three piles are formed and the result has three rows.</p><p>After the split, every aggregate function we write in the <code>SELECT</code> list operates separately on each pile. <code>COUNT(*)</code> does not count the whole table, only the rows of the current group, so <code>18</code> appears next to <code>completed</code> and <code>4</code> appears next to <code>pending</code>.</p><p>A common mistake: writing <code>SELECT status, COUNT(*) FROM orders</code> without <code>GROUP BY</code>. Without splitting into groups you get only one row, with the count of the entire table and an arbitrary status next to it — not what was intended.</p>",
  "checkNames": false,
  "id": 121
 },
 {
  "num": 122,
  "level": 7,
  "title": "How many products in each category",
  "points": 10,
  "tags": [
   "GROUP BY",
   "COUNT",
   "products"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, show <code>category</code> and the number of products in each category, in two columns in this order.</p><p><b>Expected output:</b></p><p>4 rows, 2 columns: <code>Accessories</code> with <code>3</code>, <code>Electronics</code> with <code>5</code>, <code>Furniture</code> with <code>4</code>, and <code>Stationery</code> with <code>3</code>.</p>",
  "hint": "The same structure as counting by status, only this time the group-by column is <code>category</code>.",
  "starter": "",
  "solution": "SELECT category, COUNT(*) FROM products GROUP BY category;",
  "explanation": "<p>The <code>products</code> table contains 15 products, but only four distinct values in the <code>category</code> column. <code>GROUP BY category</code> groups the 15 rows into four groups, and <code>COUNT(*)</code> reports the size of each group.</p><p>Note that the numbers in the result sum to <code>3 + 5 + 4 + 3 = 15</code> — exactly the number of rows in the table. That's a good sanity check: grouping doesn't add or remove rows, it only reorganizes them.</p><p>Common mistake: thinking you need to write <code>DISTINCT</code> to get each category once. <code>GROUP BY</code> already guarantees that each group appears in a single row, so <code>DISTINCT</code> is unnecessary here.</p>",
  "checkNames": false,
  "id": 122
 },
 {
  "num": 123,
  "level": 7,
  "title": "Number of employees in each department",
  "points": 10,
  "tags": [
   "GROUP BY",
   "COUNT",
   "employees"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>From the <code>employees</code> table, show <code>department</code> and the number of employees in each department, in two columns in this order.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns. For example <code>IT</code> with <code>3</code> and <code>Management</code> with <code>1</code>.</p>",
  "hint": "Group by <code>department</code> and count the rows in each group with <code>COUNT(*)</code>.",
  "starter": "",
  "solution": "SELECT department, COUNT(*) FROM employees GROUP BY department;",
  "explanation": "<p>There are 12 employees in the company, divided into five departments. <code>GROUP BY department</code> creates a group for each department name, even if the group has a single employee — <code>Management</code> gets its own row with the value <code>1</code>.</p><p>This is an important point: a group of a single row is a perfectly legitimate group. <code>GROUP BY</code> doesn't filter anything, it only organizes. Filtering out groups that are too small is done later with <code>HAVING</code>.</p><p>Common mistake: adding to the <code>SELECT</code> list a column that isn't in the grouping, for example <code>name</code>. In that case SQLite will pick some arbitrary name from within the group, and the result will look correct but be misleading.</p>",
  "checkNames": false,
  "id": 123
 },
 {
  "num": 124,
  "level": 7,
  "title": "Order total by status",
  "points": 10,
  "tags": [
   "GROUP BY",
   "SUM"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>From the <code>orders</code> table, show for each <code>status</code> the status and the sum of all <code>total</code> values with that status. Two columns in this order.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns: <code>cancelled</code> with <code>950</code>, <code>completed</code> with <code>22370</code>, and <code>pending</code> with <code>5490</code>.</p>",
  "hint": "The same grouping as in counting, but instead of <code>COUNT(*)</code> you use <code>SUM(total)</code>.",
  "starter": "",
  "solution": "SELECT status, SUM(total) FROM orders GROUP BY status;",
  "explanation": "<p>After <code>GROUP BY status</code> splits the orders into three groups, <code>SUM(total)</code> computes the sum within each group separately. This lets you see at a glance how much money came in from completed orders, how much is pending, and how much fell through.</p><p>Notice the difference between <code>COUNT</code> and <code>SUM</code>: the former counts rows and doesn't look at the values at all, the latter adds up numeric values from a particular column. The <code>cancelled</code> group has 3 rows but a sum of <code>950</code> — two completely different numbers.</p><p>Common mistake: writing <code>SUM(*)</code>. The asterisk is only allowed in <code>COUNT</code>; every other aggregate function requires you to supply a column name or an expression.</p>",
  "checkNames": false,
  "id": 124
 },
 {
  "num": 125,
  "level": 7,
  "title": "Total inventory by category",
  "points": 10,
  "tags": [
   "GROUP BY",
   "SUM",
   "products"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, show <code>category</code> and the total units in stock in that category, i.e. the sum of the <code>stock</code> column. Two columns in this order.</p><p><b>Expected output:</b></p><p>4 rows, 2 columns: <code>Accessories</code> with <code>245</code>, <code>Electronics</code> with <code>265</code>, <code>Furniture</code> with <code>107</code>, and <code>Stationery</code> with <code>1250</code>.</p>",
  "hint": "<code>GROUP BY category</code> and then <code>SUM(stock)</code> within the <code>SELECT</code> list.",
  "starter": "",
  "solution": "SELECT category, SUM(stock) FROM products GROUP BY category;",
  "explanation": "<p>An inventory question is a classic example of aggregation by group: we're not interested in how many units each product has individually, but how many there are in total in each category. <code>SUM(stock)</code> adds up the inventory of the products that belong to the same category.</p><p>The result reveals something interesting: <code>Stationery</code> has only three products but the largest inventory, while <code>Furniture</code> has four products and the smallest inventory. The number of rows in a group and the number of units in it are two different things.</p><p>Common mistake: using <code>COUNT(stock)</code> when you mean sum. <code>COUNT</code> would return the number of products in the category, not the number of units in stock.</p>",
  "checkNames": false,
  "id": 125
 },
 {
  "num": 126,
  "level": 7,
  "title": "Average price in each category",
  "points": 10,
  "tags": [
   "GROUP BY",
   "AVG",
   "ROUND"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, show <code>category</code> and the average price in the category, rounded to two decimal places using <code>ROUND</code>. Two columns in this order.</p><p><b>Expected output:</b></p><p>4 rows, 2 columns: <code>Accessories</code> with <code>201.67</code>, <code>Electronics</code> with <code>1271</code>, <code>Furniture</code> with <code>955</code>, and <code>Stationery</code> with <code>27.33</code>.</p>",
  "hint": "Wrap the aggregation function in a round: <code>ROUND(AVG(price), 2)</code>.",
  "starter": "",
  "solution": "SELECT category, ROUND(AVG(price), 2) FROM products GROUP BY category;",
  "explanation": "<p><code>AVG(price)</code> computes an average within each group: it adds up the prices of the category's products and divides by their count. Since this is a division, the result often comes out with an endless fraction like <code>201.66666666666666</code>, which is why rounding is essential.</p><p>You can wrap the aggregate in an ordinary function — <code>ROUND</code> takes the number that <code>AVG</code> returned and rounds it. The order matters: first the average is computed over the whole group, and only afterward is the final result rounded.</p><p>Common mistake: writing <code>AVG(ROUND(price, 2))</code>. This rounds every price individually before the calculation and may give a slightly different number, and also doesn't guarantee that the final result will be rounded.</p>",
  "checkNames": false,
  "id": 126
 },
 {
  "num": 127,
  "level": 7,
  "title": "Average salary by department",
  "points": 10,
  "tags": [
   "GROUP BY",
   "AVG",
   "employees"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>From the <code>employees</code> table, show <code>department</code> and the average salary in the department, rounded to two decimal places. Two columns in this order.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns. For example, <code>Support</code> with <code>11500</code> and <code>Marketing</code> with <code>15500</code>.</p>",
  "hint": "<code>GROUP BY department</code>, and in the <code>SELECT</code> list <code>ROUND(AVG(salary), 2)</code>.",
  "starter": "",
  "solution": "SELECT department, ROUND(AVG(salary), 2) FROM employees GROUP BY department;",
  "explanation": "<p>Comparing average salary between departments is exactly the kind of question <code>GROUP BY</code> is meant for. Instead of running five separate queries with <code>WHERE department = ...</code>, one query returns the whole picture.</p><p>The <code>Management</code> department has only one employee, so its average equals exactly that employee's salary. The average of a single-member group is the member itself — logical behavior worth remembering when reading reports.</p><p>Common mistake: expecting the average of the averages to equal the overall average of all employees. Since the departments aren't the same size, the two numbers differ from each other.</p>",
  "checkNames": false,
  "id": 127
 },
 {
  "num": 128,
  "level": 7,
  "title": "Minimum and maximum salary in the department",
  "points": 10,
  "tags": [
   "GROUP BY",
   "MIN",
   "MAX"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>From the <code>employees</code> table, show three columns per department in this order: <code>department</code>, the lowest salary in the department, and the highest salary in the department.</p><p><b>Expected output:</b></p><p>5 rows, 3 columns. For example, the <code>Sales</code> row will show <code>15000</code> and <code>18000</code>.</p>",
  "hint": "You can write several aggregate functions side by side on the same group: <code>MIN(salary), MAX(salary)</code>.",
  "starter": "",
  "solution": "SELECT department, MIN(salary), MAX(salary) FROM employees GROUP BY department;",
  "explanation": "<p>You can compute more than one value per group. Here <code>MIN(salary)</code> and <code>MAX(salary)</code> operate on exactly the same grouping, so the two numbers in each row belong to the same department and describe its range.</p><p>For <code>Management</code> the two values are identical and equal <code>32000</code>, because only one person works in that department. In other departments the gap between the minimum and maximum tells you about the salary structure within the team.</p><p>Common mistake: thinking the result shows the name of the highest-paid employee. <code>MAX(salary)</code> returns just a number; if you add <code>name</code> to the list, the name displayed won't necessarily belong to that same employee.</p>",
  "checkNames": false,
  "id": 128
 },
 {
  "num": 129,
  "level": 7,
  "title": "How many orders per customer",
  "points": 10,
  "tags": [
   "GROUP BY",
   "COUNT",
   "orders"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>From the <code>orders</code> table, show <code>customer_id</code> and the number of orders for that customer, in two columns in this order.</p><p><b>Expected output:</b></p><p>8 rows, 2 columns. Customer <code>1</code> has <code>4</code> orders, and every other listed customer has <code>3</code>.</p>",
  "hint": "Group by <code>customer_id</code>. Note that only customers with at least one order will appear.",
  "starter": "",
  "solution": "SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id;",
  "explanation": "<p>The <code>orders</code> table has 25 orders, but only eight distinct values in the <code>customer_id</code> column. So the grouping returns eight rows — one for each customer who placed at least one order.</p><p>Important point: customers who have no orders at all don't appear in the result. They simply don't exist in the <code>orders</code> table, so they have no group. To see them too, with <code>0</code>, we'd need a <code>LEFT JOIN</code> to the customers table — a topic we'll cover later.</p><p>Common mistake: expecting 12 rows, matching the number of customers in the <code>customers</code> table. The grouping only considers rows that exist in the table you're running it on.</p>",
  "checkNames": false,
  "id": 129
 },
 {
  "num": 130,
  "level": 7,
  "title": "Quantity sold per product",
  "points": 10,
  "tags": [
   "GROUP BY",
   "SUM",
   "order_items"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>From the <code>order_items</code> table, show <code>product_id</code> and the total quantity ordered of that product, that is, the sum of the <code>quantity</code> column. Two columns in this order.</p><p><b>Expected output:</b></p><p>15 rows, 2 columns. Product <code>10</code> sold <code>11</code> units, and product <code>7</code> sold <code>2</code>.</p>",
  "hint": "Every product may appear in several orders; <code>GROUP BY product_id</code> merges them and <code>SUM(quantity)</code> adds up the quantities.",
  "starter": "",
  "solution": "SELECT product_id, SUM(quantity) FROM order_items GROUP BY product_id;",
  "explanation": "<p>The <code>order_items</code> table contains 40 rows, each with one product within one order. The same product can appear in several different rows, so to know how many units of it were sold in total you have to add up all of that product's rows.</p><p><code>GROUP BY product_id</code> groups the rows by product and <code>SUM(quantity)</code> sums the quantities within each group. In our case all 15 products appear at least once, so 15 rows result.</p><p>Common mistake: counting instead of summing. <code>COUNT(*)</code> would return how many different orders the product appears in, not how many units of it were sold — for example product <code>10</code> has only four rows but <code>11</code> units.</p>",
  "checkNames": false,
  "id": 130
 },
 {
  "num": 131,
  "level": 7,
  "title": "Grouping by two columns",
  "points": 10,
  "tags": [
   "GROUP BY",
   "Two columns",
   "COUNT"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>From the <code>customers</code> table, show three columns in this order: <code>country</code>, <code>is_active</code>, and the number of customers who have exactly that same combination of country and active status.</p><p><b>Expected output:</b></p><p>7 rows, 3 columns. For example <code>Israel</code> with <code>1</code> and <code>4</code>, and also <code>Israel</code> with <code>0</code> and <code>1</code>.</p>",
  "hint": "You can list several columns after <code>GROUP BY</code>, separated by commas. Every distinct combination of values becomes a separate group.",
  "starter": "",
  "solution": "SELECT country, is_active, COUNT(*) FROM customers GROUP BY country, is_active;",
  "explanation": "<p>When you write <code>GROUP BY country, is_active</code>, the database doesn't create a group for each country and a group for each status separately, but a group for every <b>combination</b> of the two. <code>Israel</code> appears twice: once with <code>is_active = 1</code> and once with <code>0</code>.</p><p>The number of groups depends solely on the data. In theory there could be ten groups (five countries times two statuses), but in practice only seven appear — combinations with no rows simply don't exist in the result.</p><p>Common mistake: thinking that the order <code>GROUP BY country, is_active</code> also determines the order of the rows in the output. It only determines how the groups are defined; if you want a particular order in the result, you need an explicit <code>ORDER BY</code>.</p>",
  "checkNames": false,
  "id": 131
 },
 {
  "num": 132,
  "level": 7,
  "title": "Orders by customer and status",
  "points": 10,
  "tags": [
   "GROUP BY",
   "Two columns",
   "orders"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>From the <code>orders</code> table, show three columns in this order: <code>customer_id</code>, <code>status</code>, and the number of orders that customer has with that status.</p><p><b>Expected output:</b></p><p>15 rows, 3 columns. Customer <code>1</code> has three rows — one per status — and customer <code>2</code> has just one row.</p>",
  "hint": "Group by the two columns together: <code>GROUP BY customer_id, status</code>.",
  "starter": "",
  "solution": "SELECT customer_id, status, COUNT(*) FROM orders GROUP BY customer_id, status;",
  "explanation": "<p>Grouping by two columns gives a cross-tabulation: for each customer we'll see separately how many orders were completed, how many are pending, and how many were cancelled. A customer whose orders were all completed gets just one row, and a more varied customer gets up to three.</p><p>The sum of all the count values in the result is <code>25</code> — every order is counted exactly once, in the group matching its combination. No row is lost and no row is counted twice.</p><p>Common mistake: writing two separate <code>GROUP BY</code> clauses, or grouping by only one column and adding the second to <code>SELECT</code>. Every column that isn't inside an aggregate function must appear in the grouping list.</p>",
  "checkNames": false,
  "id": 132
 },
 {
  "num": 133,
  "level": 7,
  "title": "Filtering before grouping",
  "points": 10,
  "tags": [
   "WHERE",
   "GROUP BY",
   "COUNT"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, consider only products with a price less than <code>500</code>, and count them by category. Two columns: <code>category</code> followed by the number of cheap products in the category.</p><p><b>Expected output:</b></p><p>4 rows, 2 columns: <code>Accessories</code> with <code>3</code>, <code>Electronics</code> with <code>3</code>, <code>Furniture</code> with <code>1</code>, and <code>Stationery</code> with <code>3</code>.</p>",
  "hint": "<code>WHERE</code> is written before <code>GROUP BY</code> and filters individual rows before the groups are even created.",
  "starter": "",
  "solution": "SELECT category, COUNT(*) FROM products WHERE price < 500 GROUP BY category;",
  "explanation": "<p>The order of operations in the database is fixed: first <code>FROM</code>, then <code>WHERE</code>, and only then <code>GROUP BY</code>. This means the expensive products are thrown out before the groups are formed, and the count only reflects what remains.</p><p>That's why <code>Electronics</code> drops from <code>5</code> to <code>3</code> and <code>Furniture</code> drops from <code>4</code> to <code>1</code>. The categories themselves still appear, because each one still has at least one cheap product left.</p><p>Common mistake: trying to write <code>WHERE</code> after <code>GROUP BY</code>. That's a syntax error; after grouping, filtering is done with <code>HAVING</code> only.</p>",
  "checkNames": false,
  "id": 133
 },
 {
  "num": 134,
  "level": 7,
  "title": "Sorting by the aggregate value",
  "points": 10,
  "tags": [
   "GROUP BY",
   "MAX",
   "ORDER BY"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, show <code>category</code> and the highest price in the category, and sort the result by the highest price from largest to smallest.</p><p><b>Expected output:</b></p><p>4 rows, 2 columns, in order: <code>Electronics</code> with <code>4500</code>, <code>Furniture</code> with <code>2100</code>, <code>Accessories</code> with <code>320</code>, <code>Stationery</code> with <code>45</code>.</p>",
  "hint": "You're also allowed to write the aggregate function inside <code>ORDER BY</code>, for example <code>ORDER BY MAX(price) DESC</code>.",
  "starter": "",
  "solution": "SELECT category, MAX(price) FROM products GROUP BY category ORDER BY MAX(price) DESC;",
  "explanation": "<p><code>ORDER BY</code> operates at the end of the process, after the groups have already been computed. So you can sort by the computed value itself and not just by the grouping column — here, by the highest price in each category.</p><p>The result ranks the categories by their most expensive product, and immediately shows that <code>Electronics</code> contains the priciest item in the store while <code>Stationery</code> is entirely cheap.</p><p>Common mistake: thinking the sort happens before the grouping and therefore affects the results. Changing <code>ORDER BY</code> never changes the computed values, only the order in which they're displayed.</p>",
  "checkNames": false,
  "id": 134
 },
 {
  "num": 135,
  "level": 7,
  "title": "Orders every month",
  "points": 10,
  "tags": [
   "GROUP BY",
   "strftime",
   "dates"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>From the table <code>orders</code>, show for each month the month and the number of orders in it. Derive the month from the column <code>order_date</code> using <code>strftime('%Y-%m', order_date)</code>. Two columns in this order.</p><p><b>Expected output:</b></p><p>9 rows, 2 columns: <code>2024-01</code> with <code>3</code>, <code>2024-03</code> with <code>4</code>, <code>2024-09</code> with <code>2</code>, and so on.</p>",
  "hint": "You can group by an expression, not just by a column — write the same <code>strftime(...)</code> in both <code>SELECT</code> and <code>GROUP BY</code>.",
  "starter": "",
  "solution": "SELECT strftime('%Y-%m', order_date), COUNT(*) FROM orders GROUP BY strftime('%Y-%m', order_date);",
  "explanation": "<p>Grouping by <code>order_date</code> itself would be useless: almost every order has a unique date, so we'd get 25 groups of one row each. <code>strftime('%Y-%m', order_date)</code> strips the day and leaves only year and month, creating meaningful groups.</p><p>This is the idea of grouping by a computed expression: we invent a new column that doesn't exist in the table, and build the groups from it. The same expression must appear both in <code>SELECT</code> and in <code>GROUP BY</code> for the result to be consistent.</p><p>Common mistake: forgetting the quotes around <code>'%Y-%m'</code> or using lowercase letters. Uppercase <code>%Y</code> returns a four-digit year, while lowercase <code>%m</code> returns the month — the case distinction matters.</p>",
  "checkNames": false,
  "id": 135
 },
 {
  "num": 136,
  "level": 7,
  "title": "The largest category",
  "points": 10,
  "tags": [
   "GROUP BY",
   "ORDER BY",
   "LIMIT"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, find the category with the most products. Show two columns — <code>category</code> and the number of products — and only the top row.</p><p><b>Expected output:</b></p><p>one row, 2 columns: <code>Electronics</code> with <code>5</code>.</p>",
  "hint": "Group, sort by the count in descending order, and then <code>LIMIT 1</code> to keep only the first one.",
  "starter": "",
  "solution": "SELECT category, COUNT(*) FROM products GROUP BY category ORDER BY COUNT(*) DESC LIMIT 1;",
  "explanation": "<p>The combination of <code>GROUP BY</code> followed by <code>ORDER BY ... DESC LIMIT 1</code> is the standard recipe for a \"which is the biggest\" question. First a value is computed for each group, then the groups are sorted from largest to smallest, and finally you cut down and keep just one.</p><p>The order of execution is exactly as written: <code>LIMIT</code> runs last, on the sorted result. If we skipped the sorting, <code>LIMIT 1</code> would return an arbitrary group, not necessarily the largest.</p><p>Common mistake: trying <code>MAX(COUNT(*))</code>. Nesting aggregate functions inside one another isn't valid in SQLite, and the simple way to achieve the same goal is sorting and cutting.</p>",
  "checkNames": false,
  "id": 136
 },
 {
  "num": 137,
  "level": 7,
  "title": "Departments with more than two employees",
  "points": 10,
  "tags": [
   "HAVING",
   "COUNT",
   "GROUP BY"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>From the <code>employees</code> table, show only the departments that have more than two employees. Two columns: <code>department</code> followed by the employee count.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns: <code>IT</code>, <code>Sales</code> and <code>Support</code>, each with <code>3</code>.</p>",
  "hint": "After <code>GROUP BY</code> you can filter groups with <code>HAVING COUNT(*) &gt; 2</code>.",
  "starter": "",
  "solution": "SELECT department, COUNT(*) FROM employees GROUP BY department HAVING COUNT(*) > 2;",
  "explanation": "<p><code>HAVING</code> is the <code>WHERE</code> of groups. It runs after grouping has finished and every group already has its computed value, and it keeps only the groups that satisfy the condition.</p><p>Here the condition is <code>COUNT(*) &gt; 2</code>, so <code>Management</code> with one employee and <code>Marketing</code> with two employees disappear from the result, leaving the three largest departments.</p><p>Common mistake: trying <code>WHERE COUNT(*) &gt; 2</code>. At the stage where <code>WHERE</code> runs, the groups haven't been created yet and the count value doesn't exist, so the database will return an error.</p>",
  "checkNames": false,
  "id": 137
 },
 {
  "num": 138,
  "level": 7,
  "title": "Countries with more than one customer",
  "points": 10,
  "tags": [
   "HAVING",
   "COUNT",
   "customers"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>From the <code>customers</code> table, show only the countries that have more than one customer. Two columns: <code>country</code> followed by the number of customers in that country.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns: <code>Germany</code> with <code>2</code>, <code>Israel</code> with <code>5</code>, and <code>UK</code> with <code>3</code>.</p>",
  "hint": "Group by <code>country</code> and add <code>HAVING COUNT(*) &gt; 1</code>.",
  "starter": "",
  "solution": "SELECT country, COUNT(*) FROM customers GROUP BY country HAVING COUNT(*) > 1;",
  "explanation": "<p>This is a very common use of <code>HAVING</code>: finding values that repeat. The grouping prepares a count for each country, and <code>HAVING COUNT(*) &gt; 1</code> removes the countries that appear only once.</p><p><code>Italy</code> and <code>India</code> drop out of the result because each of them has a single customer. It's important to understand that they weren't filtered out of the data — they were counted, a group was formed for them, and only afterward was the group disqualified.</p><p>Common mistake: writing <code>HAVING country &gt; 1</code> or a condition on a regular column when you mean a condition on the count. <code>HAVING</code> does let you reference the grouping column too, but its real power is in conditions on aggregate values.</p>",
  "checkNames": false,
  "id": 138
 },
 {
  "num": 139,
  "level": 7,
  "title": "Customers who ordered above an amount",
  "points": 10,
  "tags": [
   "HAVING",
   "SUM",
   "orders"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>From the <code>orders</code> table, show <code>customer_id</code> and the sum of their orders, but only for customers whose order total is <code>5000</code> or more.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns: customer <code>1</code> with <code>5265</code>, customer <code>6</code> with <code>5675</code>, and customer <code>9</code> with <code>5930</code>.</p>",
  "hint": "The condition is on a computed value of the group, so it belongs in <code>HAVING SUM(total) &gt;= 5000</code>.",
  "starter": "",
  "solution": "SELECT customer_id, SUM(total) FROM orders GROUP BY customer_id HAVING SUM(total) >= 5000;",
  "explanation": "<p>The condition here doesn't refer to any single row but to the sum of an entire group. There's no order with a total of <code>5265</code> — that's the sum of four orders from customer <code>1</code>. Such a value only exists after grouping, so the filter must be in <code>HAVING</code>.</p><p>Note that the order status doesn't matter here: even cancelled orders go into the sum, because we didn't ask to filter them out. If we wanted to count only completed orders, we'd add <code>WHERE status = 'completed'</code> before the grouping.</p><p>Common mistake: writing <code>WHERE total &gt;= 5000</code>. That would look for a single large order — a completely different question, which would return a different result.</p>",
  "checkNames": false,
  "id": 139
 },
 {
  "num": 140,
  "level": 7,
  "title": "WHERE and HAVING together",
  "points": 10,
  "tags": [
   "WHERE",
   "HAVING",
   "GROUP BY"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>From the table <code>orders</code>, consider only orders whose status is <code>completed</code>, group by <code>customer_id</code>, and show only customers with three or more such orders. Two columns: <code>customer_id</code> followed by the number of completed orders.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns: customers <code>2</code>, <code>4</code> and <code>8</code>, each with <code>3</code>.</p>",
  "hint": "Two kinds of filtering in a single query: <code>WHERE</code> on rows before grouping, and <code>HAVING</code> on groups after.",
  "starter": "",
  "solution": "SELECT customer_id, COUNT(*) FROM orders WHERE status = 'completed' GROUP BY customer_id HAVING COUNT(*) >= 3;",
  "explanation": "<p>This is the query that best explains the difference between the two kinds of filtering. <code>WHERE status = 'completed'</code> runs first and removes orders that aren't relevant, so they don't enter the count at all. Only what remains gets divided into groups.</p><p>Then <code>HAVING COUNT(*) &gt;= 3</code> examines each group and keeps only the active customers. Customer <code>1</code>, for example, placed four orders but only two of them were completed, so they drop out at the <code>HAVING</code> stage.</p><p>Common mistake: swapping the two and writing <code>HAVING status = 'completed'</code>. Even though this won't always fail, the meaning is different: the condition would be checked against an arbitrary value from within the group instead of filtering rows beforehand.</p>",
  "checkNames": false,
  "id": 140
 },
 {
  "num": 141,
  "level": 8,
  "title": "Joining orders to customers",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "ON"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>Join <code>orders</code> to <code>customers</code> by <code>customer_id</code>, and show two columns in this order: <code>order_id</code> from the orders table and <code>name</code> from the customers table.</p><p><b>Expected output:</b></p><p>25 rows, 2 columns. In the row for order <code>101</code>, <code>Dana Levi</code> will appear.</p>",
  "hint": "<code>INNER JOIN customers ON orders.customer_id = customers.customer_id</code> attaches each order to its customer row.",
  "starter": "",
  "solution": "SELECT orders.order_id, customers.name FROM orders INNER JOIN customers ON orders.customer_id = customers.customer_id;",
  "explanation": "<p>The <code>orders</code> table only stores <code>customer_id</code> — a number, not a name. To display a name you need to reach the <code>customers</code> table, and <code>JOIN</code> is the tool that connects the two.</p><p>The <code>ON</code> clause defines the matching rule: for each row in <code>orders</code>, the row in <code>customers</code> whose <code>customer_id</code> is identical gets attached. The result contains 25 rows, exactly the number of orders, because every order has exactly one customer.</p><p>Common mistake: forgetting <code>ON</code>. Without a join condition the database attaches every row to every row and returns 300 meaningless rows — a cartesian product, not a real join.</p>",
  "checkNames": false,
  "id": 141
 },
 {
  "num": 142,
  "level": 8,
  "title": "Pending orders with the customer's name",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "WHERE"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>Join <code>orders</code> to <code>customers</code>, and filter to only orders whose status is <code>pending</code>. Show three columns in this order: <code>order_id</code>, the customer's name, and <code>total</code>.</p><p><b>Expected output:</b></p><p>4 rows, 3 columns. One of them is order <code>109</code> by <code>Tom Wilson</code> for <code>4500</code>.</p>",
  "hint": "First connect with <code>JOIN ... ON</code>, then add <code>WHERE status = 'pending'</code>.",
  "starter": "",
  "solution": "SELECT orders.order_id, customers.name, orders.total FROM orders INNER JOIN customers ON orders.customer_id = customers.customer_id WHERE orders.status = 'pending';",
  "explanation": "<p>After the join, the database treats the two tables as if they were one wide table. So <code>WHERE</code> can refer to columns from both sides, and here it filters by <code>status</code>, which comes from <code>orders</code>.</p><p>The writing order is fixed: <code>FROM</code>, followed by all the <code>JOIN</code>s with their <code>ON</code> clauses, and only then <code>WHERE</code>. The matching condition belongs in <code>ON</code>, and the business filtering condition belongs in <code>WHERE</code>.</p><p>Common mistake: mixing the two and writing the filter condition inside <code>ON</code>. In an inner join the result would be identical, but in a <code>LEFT JOIN</code> the difference is dramatic — so it's better to get used to keeping them separate.</p>",
  "checkNames": false,
  "id": 142
 },
 {
  "num": 143,
  "level": 8,
  "title": "Columns from both sides of the join",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "columns"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>Join <code>orders</code> to <code>customers</code> and show four columns in this order: <code>order_id</code>, <code>order_date</code>, the customer name, and the customer city.</p><p><b>Expected output:</b></p><p>25 rows, 4 columns. Two of them come from <code>orders</code> and two from <code>customers</code>.</p>",
  "hint": "After the join you can select columns from both tables in the same <code>SELECT</code> list.",
  "starter": "",
  "solution": "SELECT orders.order_id, orders.order_date, customers.name, customers.city FROM orders INNER JOIN customers ON orders.customer_id = customers.customer_id;",
  "explanation": "<p>The main benefit of <code>JOIN</code> is the ability to build a row that combines information from different sources. Here every row tells a complete story: which order, when it was placed, who ordered it, and where they're from.</p><p>The prefix <code>orders.</code> or <code>customers.</code> before a column name clarifies which table each value is taken from. In cases where a column name exists in both tables, like <code>customer_id</code>, the prefix isn't just convenient but required.</p><p>Common mistake: using <code>SELECT *</code> when specific columns are wanted. In a join, the asterisk returns all the columns of both tables together — far more than we asked for.</p>",
  "checkNames": false,
  "id": 143
 },
 {
  "num": 144,
  "level": 8,
  "title": "Table aliases in a join",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "aliases",
   "WHERE"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>Join <code>orders</code> to <code>customers</code> using short table aliases, and filter only orders where <code>total</code> is greater than <code>1000</code>. Show three columns in this order: <code>order_id</code>, the customer's name, <code>total</code>.</p><p><b>Expected output:</b></p><p>8 rows, 3 columns. One of them is order <code>101</code> by <code>Dana Levi</code> totaling <code>4620</code>.</p>",
  "hint": "After the table name you can write an alias, for example <code>FROM orders o</code>, and then use <code>o.total</code>.",
  "starter": "",
  "solution": "SELECT o.order_id, c.name, o.total FROM orders AS o INNER JOIN customers AS c ON o.customer_id = c.customer_id WHERE o.total > 1000;",
  "explanation": "<p>A table alias is a short name you give it within the query. <code>orders AS o</code> lets you write <code>o.total</code> instead of <code>orders.total</code>, and when a join involves three tables this shortens the query significantly.</p><p>The keyword <code>AS</code> isn't required — <code>FROM orders o</code> is just as valid as <code>FROM orders AS o</code>. The alias is valid throughout the query, including in <code>ON</code>, <code>WHERE</code>, and <code>SELECT</code>.</p><p>Common mistake: defining an alias and then continuing to write the full table name. Once an alias is defined, the original name is no longer available and the database will return an error.</p>",
  "checkNames": false,
  "id": 144
 },
 {
  "num": 145,
  "level": 8,
  "title": "Recent orders and their customers",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "dates",
   "WHERE"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>Join <code>orders</code> to <code>customers</code> and show the customer name and <code>total</code> for orders placed on <code>2024-08-01</code> or later. Two columns in this order.</p><p><b>Expected output:</b></p><p>4 rows, 2 columns. One of them is <code>Luca Rossi</code> with <code>4500</code>.</p>",
  "hint": "The dates are stored as text in <code>YYYY-MM-DD</code> format, so comparing with <code>&gt;=</code> as a string works as expected.",
  "starter": "",
  "solution": "SELECT c.name, o.total FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id WHERE o.order_date >= '2024-08-01';",
  "explanation": "<p>The join supplies the name, and filtering on <code>order_date</code> narrows the result to the four most recent orders in the database. Both things coexist peacefully in the same query, each in its own clause.</p><p>Since the dates are written in <code>YYYY-MM-DD</code> format, string comparison works out exactly like date comparison: the string <code>'2024-09-23'</code> is greater than <code>'2024-08-01'</code> even in a lexicographic comparison.</p><p>Common mistake: writing the date in a different format, like <code>'01/08/2024'</code>. Such a comparison won't fail with an error — it will simply return an empty or wrong result, which makes it hard to spot.</p>",
  "checkNames": false,
  "id": 145
 },
 {
  "num": 146,
  "level": 8,
  "title": "Order items with product names",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "order_items",
   "products"
  ],
  "tables": [
   "order_items",
   "products"
  ],
  "desc": "<p>Join <code>order_items</code> to <code>products</code> on <code>product_id</code>, and show the items of order <code>101</code> only. Three columns in this order: <code>order_id</code>, the product name, <code>quantity</code>.</p><p><b>Expected output:</b></p><p>3 rows, 3 columns: <code>Laptop Pro</code>, <code>Wireless Mouse</code> and <code>Notebook A4</code>.</p>",
  "hint": "The join condition is <code>ON order_items.product_id = products.product_id</code>, and the filter on the order number is written in <code>WHERE</code>.",
  "starter": "",
  "solution": "SELECT oi.order_id, p.name, oi.quantity FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id WHERE oi.order_id = 101;",
  "explanation": "<p>The <code>order_items</code> table is a linking table: it contains only ids and no readable text at all. Joining to <code>products</code> turns the number <code>1</code> into the name <code>Laptop Pro</code> and lets you display a readable invoice.</p><p>Order <code>101</code> contains three items, so three rows come back. The number of rows is determined by the items table; the products table only supplies extra information for each row.</p><p>Common mistake: joining on the wrong column, for example <code>ON oi.order_id = p.product_id</code>. Both columns are numeric, so the query will run with no error, but the result will be complete nonsense.</p>",
  "checkNames": false,
  "id": 146
 },
 {
  "num": 147,
  "level": 8,
  "title": "Items from the furniture category",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "WHERE",
   "category"
  ],
  "tables": [
   "order_items",
   "products"
  ],
  "desc": "<p>Join <code>order_items</code> to <code>products</code> and show only items whose product belongs to the <code>Furniture</code> category. Three columns in this order: <code>order_id</code>, the product's name, <code>quantity</code>.</p><p><b>Expected output:</b></p><p>10 rows, 3 columns. Among them, order <code>104</code> with <code>Standing Desk</code>.</p>",
  "hint": "The filter column <code>category</code> is in the products table, but after the join you can use it in <code>WHERE</code> as usual.",
  "starter": "",
  "solution": "SELECT oi.order_id, p.name, oi.quantity FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id WHERE p.category = 'Furniture';",
  "explanation": "<p>Here the join isn't used only for display but also for filtering: the attribute we're filtering by, <code>category</code>, doesn't exist at all in the items table. Without a join it wouldn't be possible to answer the question in a single query.</p><p>The database first attaches each item's product row to it, and then checks the condition on the column that came from the other side. Out of the 40 items, ten belong to furniture.</p><p>Common mistake: thinking the result will contain four rows, the number of furniture products. The same product can appear in several different orders, so the number of rows is greater than the number of products.</p>",
  "checkNames": false,
  "id": 147
 },
 {
  "num": 148,
  "level": 8,
  "title": "Line item value",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "calculations",
   "WHERE"
  ],
  "tables": [
   "order_items",
   "products"
  ],
  "desc": "<p>Join <code>order_items</code> to <code>products</code> and show only items where <code>quantity</code> is greater than <code>1</code>. Three columns in this order: the product name, <code>quantity</code>, and the product <code>quantity * unit_price</code>.</p><p><b>Expected output:</b></p><p>11 rows, 3 columns. For example <code>USB Hub</code> with <code>3</code> and <code>285</code>.</p>",
  "hint": "You can write an arithmetic expression in the <code>SELECT</code> list even in a query with a join.",
  "starter": "",
  "solution": "SELECT p.name, oi.quantity, oi.quantity * oi.unit_price FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id WHERE oi.quantity > 1;",
  "explanation": "<p>The value of an invoice line is quantity times unit price. Both values are in the line-items table, and the join exists only to add the product name for display — without it the output would be an unreadable list of numbers.</p><p>Note that the calculation uses <code>oi.unit_price</code> and not <code>p.price</code>. <code>unit_price</code> is the price saved at the moment of the order, and that's the correct price for historical calculations even if the product's price has changed since.</p><p>Common mistake: computing <code>quantity * price</code> from the products table. In this database the two prices happen to be equal, but in a real system this is a mistake that changes the totals.</p>",
  "checkNames": false,
  "id": 148
 },
 {
  "num": 149,
  "level": 8,
  "title": "Joining three tables",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "Three tables"
  ],
  "tables": [
   "order_items",
   "orders",
   "customers"
  ],
  "desc": "<p>Join <code>order_items</code> to <code>orders</code> and <code>orders</code> to <code>customers</code>, and show all order items for the customer <code>Dana Levi</code>. Four columns in this order: <code>order_id</code>, <code>order_date</code>, <code>product_id</code>, <code>quantity</code>.</p><p><b>Expected output:</b></p><p>6 rows, 4 columns, from four different orders of the same customer.</p>",
  "hint": "You can chain one <code>JOIN</code> after another, each with its own <code>ON</code>.",
  "starter": "",
  "solution": "SELECT oi.order_id, o.order_date, oi.product_id, oi.quantity FROM order_items oi INNER JOIN orders o ON oi.order_id = o.order_id INNER JOIN customers c ON o.customer_id = c.customer_id WHERE c.name = 'Dana Levi';",
  "explanation": "<p>There's no direct link between <code>order_items</code> and <code>customers</code>: the item knows which order it belongs to, and the order knows who the customer is. To bridge the gap you go through the middle table in two steps.</p><p>The syntax is simpler than it looks: you add another <code>JOIN</code> with its own <code>ON</code>, and in each <code>ON</code> you connect the new table to a table already in the query. The aliases <code>oi</code>, <code>o</code> and <code>c</code> keep it readable.</p><p>Common mistake: trying to write <code>ON oi.customer_id = c.customer_id</code>. The items table has no such column at all, and the database will return an error about an unrecognized column.</p>",
  "checkNames": false,
  "id": 149
 },
 {
  "num": 150,
  "level": 8,
  "title": "Who bought writing supplies",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "Three tables",
   "WHERE"
  ],
  "tables": [
   "order_items",
   "orders",
   "customers",
   "products"
  ],
  "desc": "<p>Show the customer name, the product name, and <code>quantity</code> for every item whose product belongs to the <code>Stationery</code> category. Three columns in this order.</p><p><b>Expected output:</b></p><p>8 rows, 3 columns. One of them is <code>Anna Muller</code> with <code>Notebook A4</code> and <code>5</code>.</p>",
  "hint": "You need three <code>JOIN</code>s: from <code>order_items</code> to <code>orders</code>, to <code>customers</code> and to <code>products</code>.",
  "starter": "",
  "solution": "SELECT c.name, p.name, oi.quantity FROM order_items oi INNER JOIN orders o ON oi.order_id = o.order_id INNER JOIN customers c ON o.customer_id = c.customer_id INNER JOIN products p ON oi.product_id = p.product_id WHERE p.category = 'Stationery';",
  "explanation": "<p>This is a query that joins four tables and provides a real business answer: who bought what from a given category. Each <code>JOIN</code> adds one piece of information — order, customer, product — until the row is complete.</p><p>Notice the result has two columns named <code>name</code>, one for the customer and one for the product. That's why the prefixes <code>c.</code> and <code>p.</code> are essential; without them the database wouldn't know which column was meant.</p><p>Common mistake: joining everything to one central table without thinking about direction. Every <code>ON</code> must connect a column from the new table to a column from a table already in the query, otherwise you get a huge cartesian product.</p>",
  "checkNames": false,
  "id": 150
 },
 {
  "num": 151,
  "level": 8,
  "title": "All customers and their orders",
  "points": 10,
  "tags": [
   "LEFT JOIN",
   "NULL"
  ],
  "tables": [
   "customers",
   "orders"
  ],
  "desc": "<p>Show the customer name and <code>order_id</code> for <b>all</b> customers in the <code>customers</code> table, including customers with no orders at all. Use <code>LEFT JOIN</code>. Two columns in this order.</p><p><b>Expected output:</b></p><p>29 rows, 2 columns. In four of them, the value in the second column is <code>NULL</code>.</p>",
  "hint": "<code>LEFT JOIN</code> keeps all the rows of the left table, and fills in <code>NULL</code> wherever there's no match on the right.",
  "starter": "",
  "solution": "SELECT c.name, o.order_id FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id;",
  "explanation": "<p><code>INNER JOIN</code> would return only 25 rows — only customers who have orders. <code>LEFT JOIN</code> adds to that all the customers left out, placing <code>NULL</code> in the columns that come from the right-hand table.</p><p>So the result contains 29 rows: 25 rows of real orders, plus 4 rows for the customers <code>Maya Ben Ari</code>, <code>Sara Miller</code>, <code>Yuval Peled</code>, and <code>Ravi Kumar</code>, who never placed an order. A customer with four orders appears in four rows.</p><p>Common mistake: thinking the word \"left\" refers only to its position in the code. It actually does — the left table is the one after <code>FROM</code> — which is why swapping the order of the tables in a <code>LEFT JOIN</code> completely changes the meaning.</p>",
  "checkNames": false,
  "id": 151
 },
 {
  "num": 152,
  "level": 8,
  "title": "Israeli customers and their orders",
  "points": 10,
  "tags": [
   "LEFT JOIN",
   "WHERE"
  ],
  "tables": [
   "customers",
   "orders"
  ],
  "desc": "<p>Using <code>LEFT JOIN</code> from <code>customers</code> to <code>orders</code>, show the customer's name and <code>order_id</code> for customers whose <code>country</code> is <code>Israel</code>. Two columns in this order.</p><p><b>Expected output:</b></p><p>12 rows, 2 columns. In two of them — <code>Maya Ben Ari</code> and <code>Yuval Peled</code> — the second value is <code>NULL</code>.</p>",
  "hint": "The filter on <code>country</code> touches the left table, so it’s safe to write in <code>WHERE</code> even with a <code>LEFT JOIN</code>.",
  "starter": "",
  "solution": "SELECT c.name, o.order_id FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id WHERE c.country = 'Israel';",
  "explanation": "<p>This exercise demonstrates exactly what a <code>LEFT JOIN</code> adds. Of the five Israeli customers, three placed orders and two did not. An inner join would show ten rows; the left join adds two rows with <code>NULL</code> and reaches 12.</p><p>The filter <code>WHERE c.country = 'Israel'</code> is safe here because it refers to a column from the left table, whose values are never <code>NULL</code> as a result of the join. The rows for customers with no orders survive it.</p><p>Common mistake: adding a condition on a column from the right table to <code>WHERE</code>, for example <code>o.status = 'completed'</code>. Such a condition disqualifies the <code>NULL</code> rows and silently turns the <code>LEFT JOIN</code> into an inner join.</p>",
  "checkNames": false,
  "id": 152
 },
 {
  "num": 153,
  "level": 8,
  "title": "Customers with no orders",
  "points": 10,
  "tags": [
   "LEFT JOIN",
   "IS NULL"
  ],
  "tables": [
   "customers",
   "orders"
  ],
  "desc": "<p>Find the customers who have no orders at all, using a <code>LEFT JOIN</code> to <code>orders</code> and an <code>IS NULL</code> condition. Show only one column — the customer's name.</p><p><b>Expected output:</b></p><p>4 rows, one column: <code>Maya Ben Ari</code>, <code>Sara Miller</code>, <code>Yuval Peled</code>, and <code>Ravi Kumar</code>.</p>",
  "hint": "After a <code>LEFT JOIN</code>, rows without a match get <code>NULL</code> in the right-hand columns — you can filter them out with <code>WHERE o.order_id IS NULL</code>.",
  "starter": "",
  "solution": "SELECT c.name FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id WHERE o.order_id IS NULL;",
  "explanation": "<p>This is a fixed pattern called <span dir=\"ltr\">anti-join</span>, and it's worth remembering by heart: perform a <code>LEFT JOIN</code>, then keep only the rows where the right side came out empty. These are exactly the rows that found no match.</p><p>The column you choose to check must be one that is never <code>NULL</code> in the data itself — here <code>order_id</code>, which is a primary key. If we were checking a column that could contain a genuine <code>NULL</code>, we'd also get rows that did match.</p><p>Common mistake: writing <code>WHERE o.order_id = NULL</code>. A comparison with the equals sign never returns true against <code>NULL</code>, and the result would be completely empty. You need <code>IS NULL</code>.</p>",
  "checkNames": false,
  "id": 153
 },
 {
  "num": 154,
  "level": 8,
  "title": "Every employee and their manager",
  "points": 10,
  "tags": [
   "self join",
   "employees"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Join the <code>employees</code> table to itself to show each employee's manager's name. Show two columns: the employee's name followed by the manager's name. Employees with no manager should not appear.</p><p><b>Expected output:</b></p><p>11 rows, 2 columns. For example <code>Nadav Sela</code> with <code>Yael Doron</code>.</p>",
  "hint": "Give the table two different aliases, e.g. <code>e</code> and <code>m</code>, and join with <code>ON e.manager_id = m.employee_id</code>.",
  "starter": "",
  "solution": "SELECT e.name, m.name FROM employees e INNER JOIN employees m ON e.manager_id = m.employee_id;",
  "explanation": "<p>A self join is a completely ordinary join, except both sides are the same table. Aliases are what make this possible: <code>e</code> represents the employee and <code>m</code> represents the manager, and the database treats them as two separate tables.</p><p>The join condition <code>e.manager_id = m.employee_id</code> is the heart of it: it says that the id recorded for the employee as their manager is the primary key of the manager's row.</p><p>Common mistake: expecting 12 rows. <code>Rachel Adams</code> is the CEO and has no manager, her <code>manager_id</code> is <code>NULL</code>, so an inner join drops her. To include her too you need a <code>LEFT JOIN</code>.</p>",
  "checkNames": false,
  "id": 154
 },
 {
  "num": 155,
  "level": 8,
  "title": "Employees who report to the CEO",
  "points": 10,
  "tags": [
   "self join",
   "WHERE"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>Using a self-join of <code>employees</code>, find the employees whose manager is <code>Rachel Adams</code>. Show only one column — the employee's name.</p><p><b>Expected output:</b></p><p>4 rows, one column: <code>David Katz</code>, <code>Eitan Golan</code>, <code>Tal Erez</code>, and <code>Yael Doron</code>.</p>",
  "hint": "After the self-join, add a <code>WHERE</code> on the manager's name — that is, on the alias of the manager side.",
  "starter": "",
  "solution": "SELECT e.name FROM employees e INNER JOIN employees m ON e.manager_id = m.employee_id WHERE m.name = 'Rachel Adams';",
  "explanation": "<p>After the self-join attached each employee's manager row to them, you can filter by any attribute of the manager. Here we filter by name, and get the four department heads who report directly to the CEO.</p><p>The distinction between <code>e.name</code> and <code>m.name</code> is the whole story: the first is the employee's name being displayed, the second is the manager's name being filtered on. Without the aliases there would be no way to tell them apart.</p><p>Common mistake: trying <code>WHERE name = 'Rachel Adams'</code> without a prefix. The database will report that the name <code>name</code> is ambiguous, since it exists in both aliases of the same table.</p>",
  "checkNames": false,
  "id": 155
 },
 {
  "num": 156,
  "level": 8,
  "title": "Count of orders from the UK",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "COUNT"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>Join <code>orders</code> to <code>customers</code> and count how many orders were placed by customers whose <code>country</code> is <code>UK</code>. Return a single number.</p><p><b>Expected output:</b></p><p>One row, one column, with the value <code>9</code>.</p>",
  "hint": "We join, filter by country, and count with <code>COUNT(*)</code> without <code>GROUP BY</code>.",
  "starter": "",
  "solution": "SELECT COUNT(*) FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id WHERE c.country = 'UK';",
  "explanation": "<p>Aggregate functions work on the join result exactly as they would on a regular table. First a combined table of orders and customers is created, then <code>WHERE</code> keeps only UK orders, and finally <code>COUNT(*)</code> counts what's left.</p><p>The three UK customers placed nine orders together. Note that the answer refers to orders, not customers — <code>COUNT(*)</code> counts rows in the join result.</p><p>Common mistake: expecting <code>3</code>, the number of UK customers. If you want to count customers rather than orders, you need <code>COUNT(DISTINCT c.customer_id)</code> — a completely different function.</p>",
  "checkNames": false,
  "id": 156
 },
 {
  "num": 157,
  "level": 8,
  "title": "How many electronics items were sold",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "COUNT",
   "products"
  ],
  "tables": [
   "order_items",
   "products"
  ],
  "desc": "<p>Join <code>order_items</code> to <code>products</code> and count how many item rows relate to products in the <code>Electronics</code> category. Return a single number only.</p><p><b>Expected output:</b></p><p>one row, one column, with the value <code>14</code>.</p>",
  "hint": "The join brings in <code>category</code>, the <code>WHERE</code> filters, and <code>COUNT(*)</code> counts the rows that remain.",
  "starter": "",
  "solution": "SELECT COUNT(*) FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id WHERE p.category = 'Electronics';",
  "explanation": "<p>The question sounds like it's about the products table, but you're actually counting rows in the items table. The join is needed only so the condition on category is available for filtering.</p><p>Out of the 40 rows in <code>order_items</code>, fourteen relate to electronics products. This is a measure of the category's popularity in terms of how many times it appears in orders.</p><p>Common mistake: confusing row counting with summing quantities. <code>COUNT(*)</code> returns how many times an electronics product appeared in an order, while <code>SUM(oi.quantity)</code> would return how many units were actually sold.</p>",
  "checkNames": false,
  "id": 157
 },
 {
  "num": 158,
  "level": 8,
  "title": "Number of orders per customer, by name",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "GROUP BY",
   "COUNT"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>Join <code>orders</code> to <code>customers</code>, group by customer name, and show two columns: the customer's name and their number of orders.</p><p><b>Expected output:</b></p><p>8 rows, 2 columns. <code>Dana Levi</code> has <code>4</code> and everyone else has <code>3</code>.</p>",
  "hint": "You can group by a column from the joined table: <code>GROUP BY c.name</code>.",
  "starter": "",
  "solution": "SELECT c.name, COUNT(*) FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id GROUP BY c.name;",
  "explanation": "<p>Grouping after a join is a powerful and very common combination: the join brings in the readable name, and the grouping summarizes the data by it. The result is a report you can show to a person, not just to a programmer.</p><p>Note that eight rows come back, not twelve. An inner join keeps only customers who have orders, so customers without orders aren't represented here even as <code>0</code>.</p><p>Common mistake: grouping by <code>c.name</code> when two customers share the same name. In our data all the names are unique, but in general it's safer to group by <code>c.customer_id</code> and display the name alongside it.</p>",
  "checkNames": false,
  "id": 158
 },
 {
  "num": 159,
  "level": 8,
  "title": "Orders by the customer's country",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "GROUP BY",
   "country"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>Join <code>orders</code> to <code>customers</code> and group by <code>country</code>. Show two columns: the country and the number of orders that came from it.</p><p><b>Expected output:</b></p><p>4 rows, 2 columns: <code>Germany</code> with <code>3</code>, <code>Israel</code> with <code>10</code>, <code>Italy</code> with <code>3</code>, and <code>UK</code> with <code>9</code>.</p>",
  "hint": "The grouping column comes from the customers table, but the count is of the order rows.",
  "starter": "",
  "solution": "SELECT c.country, COUNT(*) FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id GROUP BY c.country;",
  "explanation": "<p>The data we care about — country — lives in one table, and the data we're counting — orders — lives in another. The join merges both into a single row, and then the grouping aggregates.</p><p>The result shows four countries, not five: <code>India</code> has a single customer who placed no orders, so it doesn't appear at all in the joined table. The sum of the counts is <code>25</code>, the number of orders in the database.</p><p>Common mistake: concluding from the result that there are no customers from India. An inner join silently hides any side with no match, so to display real zeros you need a <code>LEFT JOIN</code>.</p>",
  "checkNames": false,
  "id": 159
 },
 {
  "num": 160,
  "level": 8,
  "title": "Quantity sold by category",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "GROUP BY",
   "SUM"
  ],
  "tables": [
   "order_items",
   "products"
  ],
  "desc": "<p>Join <code>order_items</code> to <code>products</code>, group by <code>category</code>, and show two columns: the category and the total units sold in it, i.e. the sum of <code>quantity</code>.</p><p><b>Expected output:</b></p><p>4 rows, 2 columns: <code>Accessories</code> with <code>11</code>, <code>Electronics</code> with <code>16</code>, <code>Furniture</code> with <code>10</code>, and <code>Stationery</code> with <code>24</code>.</p>",
  "hint": "The join supplies <code>category</code>, and the aggregate <code>SUM(oi.quantity)</code> computes the quantity in each group.",
  "starter": "",
  "solution": "SELECT p.category, SUM(oi.quantity) FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id GROUP BY p.category;",
  "explanation": "<p>This is a real sales report in three lines of code: the quantities are stored in the items table, the category assignment is stored in the products table, and the join lets you sum the former grouped by the latter.</p><p>The result tells an interesting story: <code>Stationery</code> leads in unit quantity even though it's the cheapest category, because stationery products are bought in large quantities. The units metric and the revenue metric don't line up.</p><p>Common mistake: writing <code>GROUP BY category</code> without a prefix and assuming it will always work. Here <code>category</code> exists in only one table, so this is fine, but when a column appears in both tables the database will return an ambiguity error.</p>",
  "checkNames": false,
  "id": 160
 },
 {
  "num": 161,
  "level": 9,
  "title": "Expensive or cheap label",
  "points": 10,
  "tags": [
   "CASE",
   "SELECT"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, show three columns in this order: <code>name</code>, <code>price</code>, and a text label computed with <code>CASE</code>. The label will be <code>Expensive</code> when <code>price</code> is greater than or equal to <code>1000</code>, and <code>Cheap</code> in every other case.</p><p><b>Expected output:</b></p><p>15 rows, 3 columns. Only three products will get <code>Expensive</code>: <code>Laptop Pro</code>, <code>Monitor 27</code>, and <code>Standing Desk</code>.</p>",
  "hint": "The structure is <code>CASE WHEN condition THEN value ELSE other_value END</code>, and it's written like an additional column in the <code>SELECT</code> list.",
  "starter": "",
  "solution": "SELECT name, price, CASE WHEN price >= 1000 THEN 'Expensive' ELSE 'Cheap' END FROM products;",
  "explanation": "<p><code>CASE</code> is SQL's way of writing \"if... else...\" inside a query. It doesn't filter rows or change the table — it just computes a new value for each row that comes back, exactly like an arithmetic calculation or string concatenation.</p><p>The database goes through the rows one by one. For each row it checks the condition after <code>WHEN</code>: if it's true, the value after <code>THEN</code> is returned; if not, the value after <code>ELSE</code> is returned. Note that <code>END</code> is a mandatory part of the syntax — without it you'll get a syntax error.</p><p>Common mistake: trying to filter with <code>CASE</code> and writing it inside <code>WHERE</code> instead of using a regular condition. <code>CASE</code> in the <code>SELECT</code> list labels rows, while <code>WHERE</code> decides which rows come back at all.</p>",
  "checkNames": false,
  "id": 161
 },
 {
  "num": 162,
  "level": 9,
  "title": "Three price tiers",
  "points": 10,
  "tags": [
   "CASE",
   "SELECT"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, show two columns: <code>name</code> and a price tier computed with a three-branch <code>CASE</code>. A price of <code>1000</code> or more gets <code>High</code>, a price of <code>200</code> or more gets <code>Medium</code>, and everything else gets <code>Low</code>.</p><p><b>Expected output:</b></p><p>15 rows, 2 columns. Three products <code>High</code>, five <code>Medium</code>, and seven <code>Low</code>.</p>",
  "hint": "You can write several <code>WHEN</code>s one after another before the <code>ELSE</code>. Order matters: the stricter condition is checked first.",
  "starter": "",
  "solution": "SELECT name, CASE WHEN price >= 1000 THEN 'High' WHEN price >= 200 THEN 'Medium' ELSE 'Low' END FROM products;",
  "explanation": "<p><code>CASE</code> is not limited to two branches. You can chain as many <code>WHEN</code> conditions as you like, and the database checks them from top to bottom, stopping at the first one that is true. Once a match is found, the remaining conditions are not checked at all.</p><p>So order is critical here. A product priced at <code>4500</code> satisfies both <code>price >= 1000</code> and <code>price >= 200</code>, but because the first condition is checked first, it gets <code>High</code>, not <code>Medium</code>. If we reversed the order of the conditions, all the expensive products would be mistakenly labeled <code>Medium</code>.</p><p>A common mistake: thinking you need to write a full condition like <code>price >= 200 AND price < 1000</code> in the second branch. That is logically correct but unnecessary — the <code>CASE</code> structure already guarantees that the second branch is only checked for rows that failed the first branch.</p>",
  "checkNames": false,
  "id": 162
 },
 {
  "num": 163,
  "level": 9,
  "title": "Active or inactive customer",
  "points": 10,
  "tags": [
   "CASE",
   "SELECT"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>The <code>is_active</code> column in the <code>customers</code> table stores <code>1</code> or <code>0</code>, which isn't especially readable. Show two columns: <code>name</code>, and next to it a word computed with <code>CASE</code> — <code>Active</code> when <code>is_active</code> equals <code>1</code>, and <code>Inactive</code> otherwise.</p><p><b>Expected output:</b></p><p>12 rows, 2 columns. Three customers will get <code>Inactive</code>.</p>",
  "hint": "The condition is <code>is_active = 1</code>. Note that the text values returned are written in single quotes.",
  "starter": "",
  "solution": "SELECT name, CASE WHEN is_active = 1 THEN 'Active' ELSE 'Inactive' END FROM customers;",
  "explanation": "<p>This is one of the most common uses of <code>CASE</code>: translating an internal code into human-readable language. In a database it's convenient to store <code>0</code> and <code>1</code> because it saves space and is fast to compare, but in a report shown to a user it's better to see words.</p><p>Notice that the original <code>is_active</code> column doesn't appear in the output at all. <code>CASE</code> created a brand-new column based on it, and the database doesn't change anything in the table itself — the table stays as it is.</p><p>Common mistake: writing <code>WHEN is_active = 'Active'</code> and comparing text to a numeric column. The value being checked is what's stored in the table, i.e. the number <code>1</code>, and the word <code>Active</code> is only the result we're producing.</p>",
  "checkNames": false,
  "id": 163
 },
 {
  "num": 164,
  "level": 9,
  "title": "Conditional count with CASE",
  "points": 10,
  "tags": [
   "CASE",
   "SUM"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>Count how many orders in the <code>orders</code> table have status <code>completed</code>, but without <code>WHERE</code> — using <code>SUM</code> over a <code>CASE</code> that returns <code>1</code> for a completed order and <code>0</code> for everything else.</p><p><b>Expected output:</b></p><p>One row, one column, with the value <code>18</code>.</p>",
  "hint": "<code>SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END)</code> — the aggregation sums ones and zeros, so you get a count.",
  "starter": "",
  "solution": "SELECT SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) FROM orders;",
  "explanation": "<p>The trick here is simple and elegant: <code>CASE</code> turns every row into the number <code>1</code> or <code>0</code>, and <code>SUM</code> adds up all these numbers. The sum of ones equals exactly the number of rows that met the condition, so we get a conditional count.</p><p>What's the advantage over <code>SELECT COUNT(*) FROM orders WHERE status = 'completed'</code>? Here all 25 rows are still counted in the query, so you can add both <code>COUNT(*)</code> and other conditional counts to the same query and get a complete report in one row. With <code>WHERE</code> we'd filter out everything else and lose this ability.</p><p>Common mistake: writing <code>COUNT(CASE WHEN status = 'completed' THEN 1 ELSE 0 END)</code>. This returns <code>25</code>, because <code>COUNT</code> counts every value that isn't <code>NULL</code> — and <code>0</code> is also a value. With <code>SUM</code> the zeros truly don't count.</p>",
  "checkNames": false,
  "id": 164
 },
 {
  "num": 165,
  "level": 9,
  "title": "Recruitment years at the company",
  "points": 10,
  "tags": [
   "strftime",
   "DISTINCT",
   "ORDER BY"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>From the table <code>employees</code>, show the list of distinct years in which employees were hired. Extract the year from <code>hire_date</code> using <code>strftime('%Y', hire_date)</code>, return each year only once, and sort in ascending order.</p><p><b>Expected output:</b></p><p>5 rows, one column: <code>2019</code>, <code>2020</code>, <code>2021</code>, <code>2022</code>, <code>2023</code>.</p>",
  "hint": "<code>DISTINCT</code> removes duplicates, and <code>ORDER BY</code> on the same <code>strftime</code> expression determines the order.",
  "starter": "",
  "solution": "SELECT DISTINCT strftime('%Y', hire_date) FROM employees ORDER BY strftime('%Y', hire_date);",
  "explanation": "<p>The dates in our database are stored as text in the format <code>YYYY-MM-DD</code>. The <code>strftime</code> function knows how to interpret text like that as a date and return only the part we asked for. The code <code>%Y</code> means \"a four-digit year\".</p><p>Notice that the result is text, not a number: what comes back is <code>'2019'</code>, not <code>2019</code>. Usually this doesn't matter, but if you want to compute a difference in years you'll need to convert the value to a number.</p><p>Common mistake: writing lowercase <code>%y</code>. In SQLite, a lowercase letter isn't the same as an uppercase one in format codes, and <code>%Y</code> is the correct code for the full year.</p>",
  "checkNames": false,
  "id": 165
 },
 {
  "num": 166,
  "level": 9,
  "title": "Orders by month of the year",
  "points": 10,
  "tags": [
   "strftime",
   "GROUP BY",
   "COUNT"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>From the <code>orders</code> table, extract the month number from <code>order_date</code> using <code>strftime('%m', order_date)</code>, group by the month, and show two columns: the month and the number of orders in it.</p><p><b>Expected output:</b></p><p>9 rows, 2 columns. Months <code>01</code> through <code>09</code>, with <code>4</code> orders in month <code>03</code>, and <code>2</code> in each of months <code>07</code>, <code>08</code>, <code>09</code>.</p>",
  "hint": "The same <code>strftime</code> expression needs to appear both in <code>SELECT</code> and in <code>GROUP BY</code>.",
  "starter": "",
  "solution": "SELECT strftime('%m', order_date), COUNT(*) FROM orders GROUP BY strftime('%m', order_date);",
  "explanation": "<p>The code <code>%m</code> returns the month number in two digits, with a leading zero: January is <code>01</code>, not <code>1</code>. This format is convenient because it stays correctly sorted even as text.</p><p>As with any grouping, the database first computes the expression for each row and then merges rows with the same value into a group. Here every order placed in March gets <code>03</code> and merges into one row, and <code>COUNT(*)</code> counts how many there were.</p><p>Common mistake: grouping by month when the data spans several years. Here all the orders are from 2024, so it's fine, but in a table spanning several years, January 2023 and January 2024 would fall into the same group. In such a case the right thing is to group by <code>%Y-%m</code>.</p>",
  "checkNames": false,
  "id": 166
 },
 {
  "num": 167,
  "level": 9,
  "title": "Year and month of an order",
  "points": 10,
  "tags": [
   "strftime",
   "WHERE"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>From the <code>orders</code> table, show the orders of the customer whose id is <code>1</code>. Two columns: <code>order_id</code>, and next to it the year and month of the order in <code>YYYY-MM</code> format using <code>strftime('%Y-%m', order_date)</code>.</p><p><b>Expected output:</b></p><p>4 rows, 2 columns: <code>101</code> and <code>103</code> with <code>2024-01</code>, <code>112</code> with <code>2024-04</code>, and <code>120</code> with <code>2024-07</code>.</p>",
  "hint": "You can combine several codes in one format string, and also regular characters like the dash between them.",
  "starter": "",
  "solution": "SELECT order_id, strftime('%Y-%m', order_date) FROM orders WHERE customer_id = 1;",
  "explanation": "<p>The <code>strftime</code> format string can contain several codes together with regular characters between them. <code>'%Y-%m'</code> produces a year, a dash, and a month — a format sometimes called \"calendar month\", and it's the basis for every monthly report.</p><p>This format is especially convenient because it sorts correctly even as text: <code>2024-01</code> is less than <code>2024-04</code> in a string comparison, so sorting by it gives a genuinely chronological order with no conversions.</p><p>Common mistake: writing the codes without the dash, i.e. <code>'%Y%m'</code>, and getting <code>202401</code>. This works but is less readable, and above all it's harder to split back into a year and a month.</p>",
  "checkNames": false,
  "id": 167
 },
 {
  "num": 168,
  "level": 9,
  "title": "How many employees were hired each year",
  "points": 10,
  "tags": [
   "strftime",
   "GROUP BY",
   "COUNT"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>From the table <code>employees</code>, group the employees by their hire year, i.e. by <code>strftime('%Y', hire_date)</code>, and show two columns: the year and the number of employees hired in it.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns: <code>2019</code> with <code>1</code>, <code>2020</code> with <code>2</code>, and <code>2021</code>, <code>2022</code>, <code>2023</code> with <code>3</code> each.</p>",
  "hint": "This is a regular group-by, only the column being grouped by is calculated from the date instead of being stored in the table.",
  "starter": "",
  "solution": "SELECT strftime('%Y', hire_date), COUNT(*) FROM employees GROUP BY strftime('%Y', hire_date);",
  "explanation": "<p>The table has no column called <code>hire_year</code>, but we can generate it at query time. <code>GROUP BY</code> isn't limited to real columns — it can group by any computed expression, including the result of <code>strftime</code>.</p><p>The output tells a story about the company: one hire in 2019, then a steady pace of two to three employees a year. This is exactly the kind of report managers ask for, and here it comes from a single line of code.</p><p>Common mistake: extracting the year in <code>SELECT</code> but grouping by the full <code>hire_date</code>. In that case every employee gets their own group because the full dates differ from each other, and you end up with 12 rows instead of 5.</p>",
  "checkNames": false,
  "id": 168
 },
 {
  "num": 169,
  "level": 9,
  "title": "Orders from the second half",
  "points": 10,
  "tags": [
   "WHERE",
   "dates"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>From the <code>orders</code> table, show the <code>order_id</code> and <code>order_date</code> of all orders placed on <code>2024-07-01</code> or later. Compare <code>order_date</code> directly to the date string.</p><p><b>Expected output:</b></p><p>6 rows, 2 columns — orders <code>120</code> through <code>125</code>.</p>",
  "hint": "A date in <code>YYYY-MM-DD</code> format can be compared with <code>&gt;=</code> exactly like a number, because string order matches chronological order.",
  "starter": "",
  "solution": "SELECT order_id, order_date FROM orders WHERE order_date >= '2024-07-01';",
  "explanation": "<p>SQLite has no separate date type, and our dates are stored as text. That sounds like a limitation, but the format <code>YYYY-MM-DD</code> was chosen precisely so that string comparison gives the correct result: the string <code>'2024-07-05'</code> is greater than <code>'2024-07-01'</code> character by character, and that's exactly the chronological order.</p><p>So all the familiar operators work on dates: <code>&gt;</code>, <code>&lt;</code>, <code>=</code>, and also <code>BETWEEN</code> for a closed range between two dates.</p><p>Common mistake: writing the date in a different format, e.g. <code>'01/07/2024'</code> or <code>'2024-7-1'</code>. The comparison then happens against text that doesn't match the table's format, and the result will be wrong with no error message at all.</p>",
  "checkNames": false,
  "id": 169
 },
 {
  "num": 170,
  "level": 9,
  "title": "Hire year using SUBSTR",
  "points": 10,
  "tags": [
   "SUBSTR",
   "WHERE"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>From the <code>employees</code> table, show for <code>Support</code> department employees two columns: <code>name</code>, and next to it the first four characters of <code>hire_date</code> using <code>SUBSTR</code> — i.e. the hire year.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns: <code>Eitan Golan</code> with <code>2021</code>, <code>Shira Naor</code> with <code>2022</code>, and <code>Amit Regev</code> with <code>2023</code>.</p>",
  "hint": "<code>SUBSTR(hire_date, 1, 4)</code> — starting at the first character, a length of four characters.",
  "starter": "",
  "solution": "SELECT name, SUBSTR(hire_date, 1, 4) FROM employees WHERE department = 'Support';",
  "explanation": "<p>Since the date is stored as text, it can also be accessed with string tools. <code>SUBSTR</code> simply cuts characters by position: it starts at character number <code>1</code> and takes <code>4</code> characters, giving us the year.</p><p>There's a second way to get this result — <code>strftime('%Y', hire_date)</code> — and it returns exactly the same text. The difference is that the <code>strftime</code> version understands it's dealing with a date and will silently fail on a value that isn't a valid date, while <code>SUBSTR</code> cuts characters without asking questions.</p><p>Common mistake: thinking the first character is at position <code>0</code>. In many programming languages that's true, but in SQL counting starts from <code>1</code>, and <code>SUBSTR(hire_date, 0, 4)</code> will return only three characters.</p>",
  "checkNames": false,
  "id": 170
 },
 {
  "num": 171,
  "level": 9,
  "title": "Products with a long name",
  "points": 10,
  "tags": [
   "LENGTH",
   "WHERE"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, show <code>name</code> and the length of the name using <code>LENGTH</code>, but only for products whose name is longer than <code>12</code> characters.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns: <code>Wireless Mouse</code> with <code>14</code>, <code>Mechanical Keyboard</code> with <code>19</code>, and <code>Standing Desk</code> with <code>13</code>.</p>",
  "hint": "You can use <code>LENGTH(name)</code> both in <code>SELECT</code> and in a condition in <code>WHERE</code>.",
  "starter": "",
  "solution": "SELECT name, LENGTH(name) FROM products WHERE LENGTH(name) > 12;",
  "explanation": "<p>Functions aren't reserved for the <code>SELECT</code> list only. You can call them anywhere a value is expected, including inside the filter condition. Here <code>LENGTH(name)</code> is computed for every row, and the result is checked against <code>12</code>.</p><p>Notice that the space is counted too: <code>Standing Desk</code> is 13 characters because the space in the middle is included. <code>LENGTH</code> counts characters, not words.</p><p>Common mistake: trying to use an alias defined with <code>AS</code> inside the <code>WHERE</code>, for example <code>WHERE name_length > 12</code>. <code>WHERE</code> runs before the <code>SELECT</code> list is computed, so the alias doesn't exist yet and you need to repeat the full expression.</p>",
  "checkNames": false,
  "id": 171
 },
 {
  "num": 172,
  "level": 9,
  "title": "City search case-insensitive",
  "points": 10,
  "tags": [
   "LOWER",
   "WHERE"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>From the <code>customers</code> table, show <code>name</code> and <code>city</code> of the customers from Tel Aviv, where the comparison is done on <code>LOWER(city)</code> against the string <code>tel aviv</code> in lowercase.</p><p><b>Expected output:</b></p><p>2 rows, 2 columns: <code>Dana Levi</code> and <code>Noa Shalev</code>, in both <code>Tel Aviv</code> in the second column.</p>",
  "hint": "<code>LOWER</code> in <code>WHERE</code> lowercases all the values before comparison, so both <code>TEL AVIV</code> and <code>Tel Aviv</code> will be found.",
  "starter": "",
  "solution": "SELECT name, city FROM customers WHERE LOWER(city) = 'tel aviv';",
  "explanation": "<p>Comparing text with <code>=</code> is case-sensitive, so <code>'TEL AVIV' = 'Tel Aviv'</code> is not true. The standard solution is to bring both sides to the same form: apply <code>LOWER</code> to the column and compare it to a string written entirely in lowercase.</p><p>Note that the column shown in the output is the original <code>city</code>, with its original capitalization. <code>LOWER</code> was only used for the comparison and didn't change the returned data — which is exactly what you want in a report.</p><p>Common mistake: writing <code>WHERE LOWER(city) = 'Tel Aviv'</code>. We applied <code>LOWER</code> to only one side, so the comparison between <code>tel aviv</code> and <code>Tel Aviv</code> fails and no row is returned.</p>",
  "checkNames": false,
  "id": 172
 },
 {
  "num": 173,
  "level": 9,
  "title": "Replacing a word in the product name",
  "points": 10,
  "tags": [
   "REPLACE",
   "LIKE"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, select the products whose name starts with <code>Laptop</code>, and show two columns: the original <code>name</code>, and next to it the name after replacing the word <code>Laptop</code> with the word <code>Notebook</code> using <code>REPLACE</code>.</p><p><b>Expected output:</b></p><p>2 rows, 2 columns: <code>Laptop Pro</code> next to <code>Notebook Pro</code>, and <code>Laptop Stand</code> next to <code>Notebook Stand</code>.</p>",
  "hint": "<code>REPLACE(name, 'Laptop', 'Notebook')</code>, and the filtering is done with <code>LIKE 'Laptop%'</code>.",
  "starter": "",
  "solution": "SELECT name, REPLACE(name, 'Laptop', 'Notebook') FROM products WHERE name LIKE 'Laptop%';",
  "explanation": "<p><code>REPLACE</code> takes three arguments: the original text, what to search for, and what to replace it with. It replaces all occurrences, not just the first, and if the search text isn't found it simply returns the text unchanged, with no error.</p><p>Here too the table itself doesn't change. The query produces a computed column for display only, and next time you run it the original values will appear again. Actually changing the data would require an <code>UPDATE</code> statement, which isn't part of these exercises.</p><p>Common mistake: forgetting that <code>REPLACE</code> is case-sensitive. Searching for lowercase <code>'laptop'</code> won't replace anything in names that start with <code>Laptop</code>.</p>",
  "checkNames": false,
  "id": 173
 },
 {
  "num": 174,
  "level": 9,
  "title": "Trimming spaces before comparison",
  "points": 10,
  "tags": [
   "TRIM",
   "WHERE"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>From the <code>customers</code> table, show <code>name</code> and <code>city</code> for customers from London. Instead of comparing directly to a clean string, compare <code>city</code> to the result of <code>TRIM('   London   ')</code> — a string with extra spaces on both sides.</p><p><b>Expected output:</b></p><p>2 rows, 2 columns: <code>John Smith</code> and <code>Tom Wilson</code>, both with <code>London</code> in the second column.</p>",
  "hint": "<code>TRIM</code> removes spaces from the start and end of the string, so afterward exactly the word <code>London</code> remains.",
  "starter": "",
  "solution": "SELECT name, city FROM customers WHERE city = TRIM('   London   ');",
  "explanation": "<p>Extra spaces are one of the most common sources of data bugs: a value that came from a web form or an Excel file sometimes contains a space at the start or end, and comparing against it fails with no outward sign. <code>TRIM</code> solves this by removing spaces from both ends.</p><p>In this exercise we deliberately inserted spaces into the string we're comparing against, to demonstrate the phenomenon. You can check the difference yourself: without <code>TRIM</code> the query wouldn't return any rows, because <code>'   London   '</code> is not equal to <code>'London'</code>.</p><p>Common mistake: thinking <code>TRIM</code> also removes spaces from the middle of the string. It only works on the ends — to handle an internal space, use <code>REPLACE</code>.</p>",
  "checkNames": false,
  "id": 174
 },
 {
  "num": 175,
  "level": 9,
  "title": "Join label with year",
  "points": 10,
  "tags": [
   "||",
   "strftime",
   "AS"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>From the <code>customers</code> table, build for every customer from the UK (<code>country = 'UK'</code>) a single column that concatenates <code>name</code>, the text <code> joined in </code> (with a space before and after it), and the signup year from <code>signup_date</code>. Name the column <code>signup_label</code> using <code>AS</code>.</p><p><b>Expected output:</b></p><p>3 rows, one column named <code>signup_label</code>, for example <code>John Smith joined in 2023</code>.</p>",
  "hint": "The <code>||</code> operator concatenates strings, and <code>strftime('%Y', signup_date)</code> provides the year as text.",
  "starter": "",
  "solution": "SELECT name || ' joined in ' || strftime('%Y', signup_date) AS signup_label FROM customers WHERE country = 'UK';",
  "explanation": "<p>The <code>||</code> operator joins strings together, and you can use it to concatenate several parts in a row. Here we combined three parts: a value from a column, a fixed text, and the result of a function — SQL treats all of them as the same thing, an expression that returns text.</p><p>Since <code>strftime</code> returns text, the concatenation works directly with no conversion. If we were concatenating a number, say <code>order_id</code>, SQLite would convert it to text on its own — but in other database languages that would be an error.</p><p>Common mistake: forgetting the spaces inside the fixed string and getting <code>John Smithjoined in2023</code>. Concatenation glues the parts together exactly as written, so every space you want to see in the output must appear inside the quotes.</p>",
  "checkNames": true,
  "id": 175
 },
 {
  "num": 176,
  "level": 9,
  "title": "COALESCE inside CASE",
  "points": 10,
  "tags": [
   "CASE",
   "COALESCE"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>From the table <code>customers</code>, show two columns: <code>name</code>, and a label computed with <code>CASE</code> on <code>COALESCE(city, 'Unknown')</code>. If the resulting value equals <code>Unknown</code> return <code>No city</code>, otherwise return <code>Has city</code>.</p><p><b>Expected output:</b></p><p>12 rows, 2 columns. Only the customer <code>Yuval Peled</code> will show the label <code>No city</code>.</p>",
  "hint": "<code>COALESCE</code> converts the <code>NULL</code> into a regular value, so the <code>CASE</code> can compare it using <code>=</code>.",
  "starter": "",
  "solution": "SELECT name, CASE WHEN COALESCE(city, 'Unknown') = 'Unknown' THEN 'No city' ELSE 'Has city' END FROM customers;",
  "explanation": "<p>The combination of the two functions solves a real problem. <code>NULL</code> isn't equal to anything, not even another <code>NULL</code>, so a condition like <code>WHEN city = NULL</code> is never true. <code>COALESCE</code> replaces the missing value with a concrete value, and from that point regular comparison works.</p><p>So for <code>Yuval Peled</code>, who has no city, <code>COALESCE</code> returns <code>Unknown</code>, the condition is true, and the label is <code>No city</code>. Everyone else gets back their actual city name, which isn't equal to <code>Unknown</code>, so they get <code>Has city</code>.</p><p>Common mistake: writing <code>CASE WHEN city = NULL</code> and wondering why everyone gets <code>Has city</code>. The direct way to check for missingness is <code>CASE WHEN city IS NULL</code>, and here we chose to demonstrate the second way, via <code>COALESCE</code>.</p>",
  "checkNames": false,
  "id": 176
 },
 {
  "num": 177,
  "level": 9,
  "title": "Low-stock products by category",
  "points": 10,
  "tags": [
   "CASE",
   "SUM",
   "GROUP BY"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, group by <code>category</code> and show two columns: the category, and next to it how many products in the category have <code>stock</code> less than <code>50</code>. Use <code>SUM</code> on a <code>CASE</code> that returns <code>1</code> or <code>0</code>.</p><p><b>Expected output:</b></p><p>4 rows, 2 columns: <code>Accessories</code> with <code>1</code>, <code>Electronics</code> with <code>3</code>, <code>Furniture</code> with <code>3</code>, and <code>Stationery</code> with <code>0</code>.</p>",
  "hint": "The aggregation operates separately within each group, so the <code>CASE</code> is only counted within the current category.",
  "starter": "",
  "solution": "SELECT category, SUM(CASE WHEN stock < 50 THEN 1 ELSE 0 END) FROM products GROUP BY category;",
  "explanation": "<p>Two things we already learned come together here: grouping splits the table into groups, and conditional counting counts, within each group, only the rows that satisfy the condition. The result is a report that cannot be produced with <code>WHERE</code> alone.</p><p>Notice the <code>Stationery</code> row: it gets <code>0</code> and still appears. If we had written <code>WHERE stock < 50</code> before the grouping, that category would have disappeared from the output entirely, because none of its products would have survived the filter. The <code>CASE</code> form keeps every group and shows the zeros too.</p><p>A common mistake: writing <code>SUM(stock < 50)</code>. In SQLite this happens to work because a condition returns <code>1</code> or <code>0</code>, but this is non-standard syntax and will not work in other databases — it is better to stick with the explicit <code>CASE</code>.</p>",
  "checkNames": false,
  "id": 177
 },
 {
  "num": 178,
  "level": 9,
  "title": "First half or second half",
  "points": 10,
  "tags": [
   "CASE",
   "strftime"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>From the <code>orders</code> table, show two columns: <code>order_id</code>, and next to it a label computed with <code>CASE</code> on <code>strftime('%m', order_date)</code>. If the month is less than or equal to <code>06</code>, return <code>H1</code>, otherwise <code>H2</code>.</p><p><b>Expected output:</b></p><p>25 rows, 2 columns. Orders <code>101</code> through <code>119</code> will be marked <code>H1</code>, and orders <code>120</code> through <code>125</code> will be marked <code>H2</code>.</p>",
  "hint": "<code>strftime</code> returns text, so you compare it to the string <code>'06'</code>, not the number <code>6</code>.",
  "starter": "",
  "solution": "SELECT order_id, CASE WHEN strftime('%m', order_date) <= '06' THEN 'H1' ELSE 'H2' END FROM orders;",
  "explanation": "<p>Combining a date function inside <code>CASE</code> lets you classify rows by period. First <code>strftime</code> extracts the month number, and then the condition checks whether it belongs to the first half of the year.</p><p>The comparison happens between strings, and here that works out nicely thanks to the leading zero: <code>'03'</code> is less than <code>'06'</code>, and <code>'09'</code> is greater than it. If the format had returned <code>'3'</code> and <code>'9'</code> without a zero, the string <code>'9'</code> would have been considered greater than <code>'12'</code> and the comparison would break.</p><p>Common mistake: writing <code>WHEN strftime('%m', order_date) &lt;= 6</code>. Comparing text to a number in SQLite doesn't return an error but an unexpected result, so it's important to compare text to text.</p>",
  "checkNames": false,
  "id": 178
 },
 {
  "num": 179,
  "level": 9,
  "title": "All the orders from March",
  "points": 10,
  "tags": [
   "strftime",
   "WHERE"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>From the <code>orders</code> table, show <code>order_id</code> and <code>order_date</code> of the orders placed in the third month, where the filtering is done with <code>strftime('%m', order_date) = '03'</code> inside the <code>WHERE</code>.</p><p><b>Expected output:</b></p><p>4 rows, 2 columns — orders <code>107</code>, <code>108</code>, <code>109</code> and <code>110</code>.</p>",
  "hint": "Date functions are also allowed inside <code>WHERE</code>, and their result is compared to a string.",
  "starter": "",
  "solution": "SELECT order_id, order_date FROM orders WHERE strftime('%m', order_date) = '03';",
  "explanation": "<p>There are two possible approaches here to the same question. One is to extract the month with <code>strftime</code> and compare it, and the other is to define a date range with <code>BETWEEN '2024-03-01' AND '2024-03-31'</code>. Both are correct and here return the same four rows.</p><p>The practical difference is that the <code>strftime</code> approach finds March in any year, while the range approach is limited to a single year. Choosing between them comes down to what exactly you want to know.</p><p>Common mistake: writing <code>= '3'</code> without a leading zero. <code>strftime('%m', ...)</code> always returns two digits, so the comparison to <code>'3'</code> won't find any row — and won't give any warning.</p>",
  "checkNames": false,
  "id": 179
 },
 {
  "num": 180,
  "level": 9,
  "title": "Table search in uppercase letters",
  "points": 10,
  "tags": [
   "UPPER",
   "LIKE",
   "WHERE"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, show one column — <code>name</code> — for every product whose name contains the word <code>DESK</code>. Do the search on <code>UPPER(name)</code> against the pattern <code>'%DESK%'</code>, so that the search is case-insensitive.</p><p><b>Expected output:</b></p><p>2 rows, one column: <code>Standing Desk</code> and <code>Desk Lamp</code>.</p>",
  "hint": "<code>UPPER</code> converts the value to uppercase letters, and <code>LIKE</code> with <code>%</code> on both sides searches for the word anywhere in the name.",
  "starter": "",
  "solution": "SELECT name FROM products WHERE UPPER(name) LIKE '%DESK%';",
  "explanation": "<p>Combining <code>UPPER</code> with <code>LIKE</code> is a very useful search pattern. First every name is converted to uppercase, and then the pattern <code>'%DESK%'</code> checks whether the sequence appears in it — at the start, in the middle, or at the end.</p><p>The two products that come back demonstrate both cases: in <code>Standing Desk</code> the word is at the end and in <code>Desk Lamp</code> it's at the start, and both are caught thanks to the percent sign on both sides.</p><p>Common mistake: writing the pattern in lowercase, for example <code>UPPER(name) LIKE '%desk%'</code>. Since the converted value contains only uppercase letters, the pattern must also be written in uppercase to keep them symmetric.</p>",
  "checkNames": false,
  "id": 180
 },
 {
  "num": 181,
  "level": 10,
  "title": "Products more expensive than average",
  "points": 10,
  "tags": [
   "Subquery",
   "AVG",
   "WHERE"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, show <code>name</code> and <code>price</code> of the products whose price is higher than the average price of all products. Compute the average inside a subquery in <code>WHERE</code>.</p><p><b>Expected output:</b></p><p>4 rows, 2 columns: <code>Laptop Pro</code>, <code>Monitor 27</code>, <code>Office Chair</code> and <code>Standing Desk</code>.</p>",
  "hint": "Write <code>WHERE price &gt; (SELECT AVG(price) FROM products)</code> — the subquery is wrapped in parentheses and returns a single number.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE price > (SELECT AVG(price) FROM products);",
  "explanation": "<p>Until now we compared a column to a fixed number. This time the number itself comes from another query, and that's the power of a subquery: there's no need to know in advance that the average is around <code>724</code>, the database computes it itself and uses the result.</p><p>The order of operations is simple: first the inner subquery runs once and returns a single value, and then the outer query runs as usual and compares each price to that value. Since it runs only once, the performance is exactly the same as comparing to a fixed number.</p><p>Common mistake: trying to write <code>WHERE price > AVG(price)</code> without a subquery. Aggregate functions are forbidden in <code>WHERE</code>, because at the filtering stage the database is still looking at a single row and doesn't have the average of the whole table.</p>",
  "checkNames": false,
  "id": 181
 },
 {
  "num": 182,
  "level": 10,
  "title": "Customers with a pending order",
  "points": 10,
  "tags": [
   "Subquery",
   "IN"
  ],
  "tables": [
   "customers",
   "orders"
  ],
  "desc": "<p>Show one column — <code>name</code> from the table <code>customers</code> — of customers who have at least one order with status <code>pending</code>. Use <code>IN</code> with a subquery that returns the customer ids from <code>orders</code>.</p><p><b>Expected output:</b></p><p>4 rows, one column: <code>Dana Levi</code>, <code>Emma Brown</code>, <code>Luca Rossi</code> and <code>Tom Wilson</code>.</p>",
  "hint": "The subquery returns a list of values: <code>SELECT customer_id FROM orders WHERE status = 'pending'</code>, and <code>IN</code> checks membership in it.",
  "starter": "",
  "solution": "SELECT name FROM customers WHERE customer_id IN (SELECT customer_id FROM orders WHERE status = 'pending');",
  "explanation": "<p>Unlike the previous exercise, here the subquery returns a list rather than a single value — four customer ids. That's why we use <code>IN</code>, which checks whether the row's value appears anywhere in that list.</p><p>Note that even though the subquery returns several rows with the same id in case a customer has two pending orders, each customer still appears in the output only once. <code>IN</code> asks a yes-or-no question, so duplicates in the list don't affect the result.</p><p>Common mistake: returning the wrong column from the subquery, for example <code>SELECT order_id</code> instead of <code>customer_id</code>. The database will then compare order ids to customer ids, won't report an error, and will simply return a meaningless result.</p>",
  "checkNames": false,
  "id": 182
 },
 {
  "num": 183,
  "level": 10,
  "title": "Customers with no cancellations",
  "points": 10,
  "tags": [
   "Subquery",
   "NOT IN"
  ],
  "tables": [
   "customers",
   "orders"
  ],
  "desc": "<p>Show one column — <code>name</code> from the table <code>customers</code> — of customers who have no order with status <code>cancelled</code>. Use <code>NOT IN</code> with a subquery that returns the customer ids who did cancel.</p><p><b>Expected output:</b></p><p>9 rows, one column. The three customers not on the list are <code>Dana Levi</code>, <code>Emma Brown</code>, and <code>Anna Muller</code>.</p>",
  "hint": "The same structure as <code>IN</code>, just with <code>NOT</code> before it: <code>WHERE customer_id NOT IN (...)</code>.",
  "starter": "",
  "solution": "SELECT name FROM customers WHERE customer_id NOT IN (SELECT customer_id FROM orders WHERE status = 'cancelled');",
  "explanation": "<p><code>NOT IN</code> flips the question: instead of returning who is in the list, it returns who is not in it. Here the subquery produces the three customers who canceled an order, and everyone else passes the filter — including customers who never placed an order at all.</p><p>This form is handy when looking for \"who doesn't\": customers with no order, products that never sold, or employees with no direct reports. Instead of inverting the logic in your head, you simply build the positive list and negate it.</p><p>Common mistake: using <code>NOT IN</code> when the subquery might return <code>NULL</code>. In that case the condition holds for no row and the result is empty, with no error message. Here <code>orders.customer_id</code> is defined <code>NOT NULL</code>, so the problem doesn't exist.</p>",
  "checkNames": false,
  "id": 183
 },
 {
  "num": 184,
  "level": 10,
  "title": "Price next to the maximum price",
  "points": 10,
  "tags": [
   "Subquery",
   "MAX",
   "SELECT"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, show for products in the <code>Furniture</code> category three columns: <code>name</code>, <code>price</code>, and next to them the highest price in the entire store — as a value that comes from a subquery written in the <code>SELECT</code> list.</p><p><b>Expected output:</b></p><p>4 rows, 3 columns. The third column will show <code>4500</code> in every row.</p>",
  "hint": "You can write <code>(SELECT MAX(price) FROM products)</code> directly as an additional column, after <code>price</code>.",
  "starter": "",
  "solution": "SELECT name, price, (SELECT MAX(price) FROM products) FROM products WHERE category = 'Furniture';",
  "explanation": "<p>A subquery that returns a single value can sit anywhere a value is expected, including in the <code>SELECT</code> list. The result behaves like a fixed column: the same number repeats in every row, because the subquery is computed once for the whole query.</p><p>What's this good for? It lets you show an individual value alongside a general value and compare them at a glance — a product's price versus the maximum price in the store. The same idea works with <code>AVG</code>, <code>MIN</code>, or <code>COUNT</code> too.</p><p>Common mistake: writing a subquery that returns more than one row, for example <code>(SELECT price FROM products)</code>. In that case SQLite doesn't complain but arbitrarily takes the first row, and you get a wrong result that's hard to track down.</p>",
  "checkNames": false,
  "id": 184
 },
 {
  "num": 185,
  "level": 10,
  "title": "The employee with the highest salary",
  "points": 10,
  "tags": [
   "Subquery",
   "MAX"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>From the <code>employees</code> table, show the <code>name</code> and <code>salary</code> of the highest-paid employee. Compute the maximum salary in a subquery and compare to it with <code>=</code>.</p><p><b>Expected output:</b></p><p>One row, 2 columns: <code>Rachel Adams</code> with <code>32000</code>.</p>",
  "hint": "<code>WHERE salary = (SELECT MAX(salary) FROM employees)</code> — first find the maximum value, then find who holds it.",
  "starter": "",
  "solution": "SELECT name, salary FROM employees WHERE salary = (SELECT MAX(salary) FROM employees);",
  "explanation": "<p>This pattern answers a question that comes up all the time: not \"what's the highest salary\" but \"who earns it\". <code>MAX</code> alone returns a number with no name, so a second step is needed to find the row where that number appears.</p><p>There's also another way — <code>ORDER BY salary DESC LIMIT 1</code>. The difference matters: the <code>LIMIT</code> version always returns exactly one row, while the subquery version returns all employees if several share the same maximum salary. Here there's only one employee with <code>32000</code>, so both give the same answer.</p><p>Common mistake: writing <code>SELECT name, MAX(salary) FROM employees</code> and expecting the correct name. SQLite happens to return the correct name in this case, but that's special behavior of its own that doesn't exist in other databases and shouldn't be relied on.</p>",
  "checkNames": false,
  "id": 185
 },
 {
  "num": 186,
  "level": 10,
  "title": "The cheapest product",
  "points": 10,
  "tags": [
   "Subquery",
   "MIN"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, show the <code>name</code> and <code>price</code> of the cheapest product, using a subquery that computes <code>MIN(price)</code>.</p><p><b>Expected output:</b></p><p>One row, 2 columns: <code>Notebook A4</code> with <code>15</code>.</p>",
  "hint": "The same structure as finding the maximum, just with <code>MIN</code>.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE price = (SELECT MIN(price) FROM products);",
  "explanation": "<p>The symmetry here is complete: what works with <code>MAX</code> works exactly the same way with <code>MIN</code>. The subquery returns the lowest price in the store, <code>15</code>, and the outer query looks for which product carries that price.</p><p>It's important to notice that the subquery stands on its own: you can run it by itself and see what it returns. This is the recommended way to work when you get confused — build the subquery first, verify it's correct, and only then wrap it in the outer query.</p><p>Common mistake: comparing with <code>&lt;=</code> instead of <code>=</code>. With <code>&lt;=</code> the result happens to be identical here because there's no price lower than the minimum, but the phrasing is confusing and obscures the real intent.</p>",
  "checkNames": false,
  "id": 186
 },
 {
  "num": 187,
  "level": 10,
  "title": "Employees above the average salary",
  "points": 10,
  "tags": [
   "Subquery",
   "AVG"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>From the <code>employees</code> table, show <code>name</code> and <code>salary</code> for employees whose salary is higher than the company's average salary. Compute the average in a subquery.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns: <code>Rachel Adams</code>, <code>David Katz</code>, <code>Tal Erez</code>, <code>Roni Shapira</code>, and <code>Gal Avni</code>.</p>",
  "hint": "The average salary in the company is <code>17375</code>, but there is no need to write it — let the database calculate it in a subquery.",
  "starter": "",
  "solution": "SELECT name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees);",
  "explanation": "<p>The question \"who is above average\" is perhaps the most common use of a subquery. Notice that the answer isn't half the employees: only five out of twelve clear the bar, because the CEO's especially high salary pulls the average up.</p><p>The big advantage is that the query stays correct even as the data changes. If a new employee is added, the average updates automatically, whereas a query hardcoded with the number <code>17375</code> would give a wrong answer the next day.</p><p>Common mistake: forgetting that the average is sensitive to outliers. If you want a more representative picture, it's sometimes better to compare against the median or filter out the outliers — but that's already beyond the scope of a simple query.</p>",
  "checkNames": false,
  "id": 187
 },
 {
  "num": 188,
  "level": 10,
  "title": "Products bought in large quantity",
  "points": 10,
  "tags": [
   "Subquery",
   "IN"
  ],
  "tables": [
   "products",
   "order_items"
  ],
  "desc": "<p>Show one column — <code>name</code> from the table <code>products</code> — of products that appear in the table <code>order_items</code> in a row where <code>quantity</code> is greater than or equal to <code>3</code>. Use <code>IN</code> with a subquery.</p><p><b>Expected output:</b></p><p>4 rows, one column: <code>USB Hub</code>, <code>Notebook A4</code>, <code>Pen Set</code> and <code>Sticky Notes</code>.</p>",
  "hint": "The subquery pulls <code>product_id</code> from <code>order_items</code> with the condition on <code>quantity</code>.",
  "starter": "",
  "solution": "SELECT name FROM products WHERE product_id IN (SELECT product_id FROM order_items WHERE quantity >= 3);",
  "explanation": "<p>This is another example of a subquery that returns a list, this time from a completely different table. The idea is the same: first you generate a collection of ids, and then you pull from the main table everyone whose id is in that collection.</p><p>You could also solve it with an <code>INNER JOIN</code>, but then you'd need <code>DISTINCT</code> to avoid duplicates for a product bought in more than one order. With <code>IN</code> this problem doesn't exist, which is why it's usually the simpler form when you only care about existence.</p><p>Common mistake: writing <code>=</code> instead of <code>IN</code>. A subquery that returns several rows requires <code>IN</code>, whereas <code>=</code> only fits a single value.</p>",
  "checkNames": false,
  "id": 188
 },
 {
  "num": 189,
  "level": 10,
  "title": "Products not bought in quantity",
  "points": 10,
  "tags": [
   "Subquery",
   "NOT IN"
  ],
  "tables": [
   "products",
   "order_items"
  ],
  "desc": "<p>Show one column — <code>name</code> from the table <code>products</code> — of products that were never bought in a quantity of <code>2</code> or more. That is, every product whose id does not appear in a subquery of <code>order_items</code> with <code>quantity &gt;= 2</code>.</p><p><b>Expected output:</b></p><p>8 rows, one column, including <code>Laptop Pro</code>, <code>Monitor 27</code> and <code>Bookshelf</code>.</p>",
  "hint": "<code>NOT IN</code> on the same subquery that would have returned the products that were actually purchased in quantity.",
  "starter": "",
  "solution": "SELECT name FROM products WHERE product_id NOT IN (SELECT product_id FROM order_items WHERE quantity >= 2);",
  "explanation": "<p>Notice the precise wording of the question. We're not looking for products that never sold at all, but products that never appeared on an order line with a quantity of two or more. <code>Laptop Pro</code> sold three times, but always one unit at a time, so it's on the list.</p><p>This pattern demonstrates how a subquery lets you express a complex condition on another table without joining it. The inner table is used only to produce a list of ids to exclude, and none of its columns appear in the output.</p><p>Common mistake: moving the condition <code>quantity &gt;= 2</code> to the outer query. There it's meaningless — the <code>products</code> table has no quantity column at all, and the condition must sit inside the subquery.</p>",
  "checkNames": false,
  "id": 189
 },
 {
  "num": 190,
  "level": 10,
  "title": "How many orders above the average",
  "points": 10,
  "tags": [
   "Subquery",
   "COUNT",
   "AVG"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>Count how many orders in the <code>orders</code> table have a <code>total</code> higher than the average total of all orders. Compute the average in a subquery inside the <code>WHERE</code>.</p><p><b>Expected output:</b></p><p>One row, one column, with the value <code>8</code>.</p>",
  "hint": "<code>COUNT(*)</code> on the outside, and the condition is <code>total &gt; (SELECT AVG(total) FROM orders)</code>.",
  "starter": "",
  "solution": "SELECT COUNT(*) FROM orders WHERE total > (SELECT AVG(total) FROM orders);",
  "explanation": "<p>In a single query, two different aggregations run here on the same table: the inner one computes an average of <code>1152.4</code>, and the outer one counts how many rows exceed it. This is completely valid because they operate in separate stages.</p><p>The result teaches something about the distribution of the data: only 8 of the 25 orders are above the average. When a few very large orders pull the average up, most orders end up below it — a very common phenomenon in sales data.</p><p>Common mistake: thinking you can write <code>HAVING total > AVG(total)</code>. <code>HAVING</code> operates on groups created by <code>GROUP BY</code>, and here there's no grouping at all — the right tool is <code>WHERE</code> with a subquery.</p>",
  "checkNames": false,
  "id": 190
 },
 {
  "num": 191,
  "level": 10,
  "title": "Orders from customers in London",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "WHERE"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>Join <code>orders</code> to <code>customers</code> by <code>customer_id</code>, and filter only customers whose <code>city</code> is <code>London</code>. Show two columns: <code>order_id</code> and <code>total</code> from the orders table.</p><p><b>Expected output:</b></p><p>6 rows, 2 columns — orders <code>104</code>, <code>109</code>, <code>110</code>, <code>116</code>, <code>119</code>, and <code>123</code>.</p>",
  "hint": "The filter column belongs to the customers table, but the two displayed columns belong to the orders table.",
  "starter": "",
  "solution": "SELECT o.order_id, o.total FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id WHERE c.city = 'London';",
  "explanation": "<p>This combines two familiar things: joining tables and filtering. The join gives every order row access to the customer's details too, and then <code>WHERE</code> filters by a column that doesn't exist in the orders table at all.</p><p>Note that only two columns were chosen for the output, and both are from the orders table. A join doesn't require displaying columns from both tables — sometimes the second table is used only to reach the filter condition.</p><p>Common mistake: forgetting the <code>ON</code> condition and getting a cross product of every row with every other row. In that case every order gets matched to every customer, and the number of rows explodes to 300 instead of 25.</p>",
  "checkNames": false,
  "id": 191
 },
 {
  "num": 192,
  "level": 10,
  "title": "Categories by average price",
  "points": 10,
  "tags": [
   "GROUP BY",
   "AVG",
   "ORDER BY"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the table <code>products</code>, group by <code>category</code> and show two columns: the category and the average price in it, rounded to two decimal places with <code>ROUND</code>. Sort the result by average price in descending order.</p><p><b>Expected output:</b></p><p>4 rows, 2 columns, in this order: <code>Electronics</code>, <code>Furniture</code>, <code>Accessories</code>, <code>Stationery</code>.</p>",
  "hint": "You can sort by an aggregate expression: <code>ORDER BY AVG(price) DESC</code>.",
  "starter": "",
  "solution": "SELECT category, ROUND(AVG(price), 2) FROM products GROUP BY category ORDER BY AVG(price) DESC;",
  "explanation": "<p>Combining grouping and sorting is the basis of every summary report. First the database splits the products into categories and computes an average within each one, and only at the end — after the groups exist — does it sort the resulting rows.</p><p>The output nicely demonstrates why average matters more than count: <code>Stationery</code> isn't the smallest category, but it's last in the ranking because its products are very cheap. An average of <code>27.33</code> versus <code>1271</code> in <code>Electronics</code> explains the gap.</p><p>Common mistake: trying to sort by <code>price</code> instead of by the average. After grouping there's no longer a single price per row — there are only the aggregated values of the group, and sorting by a column that isn't part of the grouping returns a meaningless result.</p>",
  "checkNames": false,
  "id": 192
 },
 {
  "num": 193,
  "level": 10,
  "title": "Large orders by status",
  "points": 10,
  "tags": [
   "CASE",
   "SUM",
   "GROUP BY"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>From the <code>orders</code> table, group by <code>status</code> and show two columns: the status, and next to it how many orders with that status have a <code>total</code> of <code>1000</code> or more. Use <code>SUM</code> over <code>CASE</code>.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns: <code>cancelled</code> with <code>0</code>, <code>completed</code> with <code>7</code>, and <code>pending</code> with <code>1</code>.</p>",
  "hint": "In each group, <code>SUM(CASE WHEN total &gt;= 1000 THEN 1 ELSE 0 END)</code> counts only the large orders.",
  "starter": "",
  "solution": "SELECT status, SUM(CASE WHEN total >= 1000 THEN 1 ELSE 0 END) FROM orders GROUP BY status;",
  "explanation": "<p>Here grouping and conditional counting are combined. The grouping splits the orders into three groups by status, and within each group the <code>CASE</code> flags each order as large or small, and <code>SUM</code> totals the flags.</p><p>The value <code>0</code> next to <code>cancelled</code> is meaningful in its own right: it tells us that all three canceled orders were small. A query with <code>WHERE total &gt;= 1000</code> would have dropped this row entirely and hidden that information.</p><p>Common mistake: mixing up <code>COUNT(*)</code> with the conditional count and expecting them to be equal. <code>COUNT(*)</code> counts all the rows in the group, while the conditional count only counts those that meet the condition — usually both are shown side by side.</p>",
  "checkNames": false,
  "id": 193
 },
 {
  "num": 194,
  "level": 10,
  "title": "Customers with three orders or more",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "GROUP BY",
   "HAVING"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>Join <code>orders</code> to <code>customers</code>, group by the customer's <code>name</code>, and show two columns: the customer's name and their number of orders. Keep only customers with at least <code>3</code> orders, using <code>HAVING</code>.</p><p><b>Expected output:</b></p><p>8 rows, 2 columns. <code>Dana Levi</code> will show <code>4</code>, and everyone else <code>3</code>.</p>",
  "hint": "<code>HAVING COUNT(*) &gt;= 3</code> is written after <code>GROUP BY</code> and filters whole groups.",
  "starter": "",
  "solution": "SELECT c.name, COUNT(*) FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id GROUP BY c.name HAVING COUNT(*) >= 3;",
  "explanation": "<p>Three tools work here in sequence: the join brings the customer's name alongside the order, the grouping combines each customer's orders, and <code>HAVING</code> filters out the groups that didn't reach the threshold.</p><p>You could also group by <code>c.customer_id</code>, and that's actually safer: if two customers had the same name, grouping by name would merge them by mistake. In our data all the names are unique, so both approaches are equivalent.</p><p>Common mistake: writing the condition as <code>WHERE COUNT(*) &gt;= 3</code>. <code>WHERE</code> operates on individual rows before grouping, when there's no count yet, so a condition on an aggregate result must sit in <code>HAVING</code>.</p>",
  "checkNames": false,
  "id": 194
 },
 {
  "num": 195,
  "level": 10,
  "title": "Order size for customers in Israel",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "CASE"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>Join <code>orders</code> to <code>customers</code> and filter for customers whose <code>country</code> is <code>Israel</code>. Show three columns: <code>order_id</code>, the customer's name, and a <code>CASE</code> label whose value is <code>Large</code> when <code>total</code> is <code>1000</code> or more, and otherwise <code>Small</code>.</p><p><b>Expected output:</b></p><p>10 rows, 3 columns. Four orders will be labeled <code>Large</code> — <code>101</code>, <code>106</code>, <code>114</code>, and <code>121</code>.</p>",
  "hint": "The <code>CASE</code> is written as a third column and operates on <code>o.total</code>, exactly like in a query on a single table.",
  "starter": "",
  "solution": "SELECT o.order_id, c.name, CASE WHEN o.total >= 1000 THEN 'Large' ELSE 'Small' END FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id WHERE c.country = 'Israel';",
  "explanation": "<p>After the join, the query behaves as if there's one wide table containing the columns of both tables. So <code>CASE</code> can refer to <code>o.total</code> exactly as it would in a query on a single table.</p><p>The prefixes <code>o.</code> and <code>c.</code> aren't decoration. They clarify which table each column comes from, and when a column like <code>name</code> exists in both tables — they're simply required.</p><p>Common mistake: expecting the customer's name to appear only once. The join produces a row per order, so a customer with four orders will appear in four rows. This is correct and intentional — each row describes an order, not a customer.</p>",
  "checkNames": false,
  "id": 195
 },
 {
  "num": 196,
  "level": 10,
  "title": "The three expensive electronics products",
  "points": 10,
  "tags": [
   "WHERE",
   "ORDER BY",
   "LIMIT"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>From the <code>products</code> table, show the <code>name</code> and <code>price</code> of the three most expensive products in the <code>Electronics</code> category. Sort by <code>price</code> in descending order and limit to three rows.</p><p><b>Expected output:</b></p><p>3 rows, 2 columns, in this order: <code>Laptop Pro</code> with <code>4500</code>, <code>Monitor 27</code> with <code>1250</code>, and <code>Mechanical Keyboard</code> with <code>390</code>.</p>",
  "hint": "The writing order is <code>WHERE</code>, then <code>ORDER BY</code>, and only at the end <code>LIMIT</code>.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE category = 'Electronics' ORDER BY price DESC LIMIT 3;",
  "explanation": "<p>The three commands run in a fixed order, not just the order they're written in: first <code>WHERE</code> keeps only the electronics products, then <code>ORDER BY</code> sorts the remaining five from most expensive to cheapest, and only at the end does <code>LIMIT</code> cut it down to the first three rows.</p><p>This order is what makes the query correct. If <code>LIMIT</code> ran before the sorting, we'd get three arbitrary products, not the most expensive ones.</p><p>Common mistake: forgetting <code>DESC</code> and getting the three cheapest instead. The default for <code>ORDER BY</code> is ascending order, and any request for \"the highest\" requires stating that explicitly.</p>",
  "checkNames": false,
  "id": 196
 },
 {
  "num": 197,
  "level": 10,
  "title": "Categories bought in quantity",
  "points": 10,
  "tags": [
   "DISTINCT",
   "INNER JOIN"
  ],
  "tables": [
   "order_items",
   "products"
  ],
  "desc": "<p>Join <code>order_items</code> to <code>products</code>, filter to rows where <code>quantity</code> is greater than or equal to <code>2</code>, and show one column: <code>category</code> — each category only once.</p><p><b>Expected output:</b></p><p>3 rows, one column: <code>Electronics</code>, <code>Stationery</code>, and <code>Accessories</code>.</p>",
  "hint": "<code>DISTINCT</code> is written right after <code>SELECT</code> and removes the duplicates created by the join.",
  "starter": "",
  "solution": "SELECT DISTINCT p.category FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id WHERE oi.quantity >= 2;",
  "explanation": "<p>Joining tables almost always produces duplicates in a column like category, because many products share the same category and appear across many orders. Without <code>DISTINCT</code>, ten rows with only three distinct values would come back here.</p><p>This case demonstrates where <code>DISTINCT</code> is truly needed: when asking \"which values exist\" rather than \"how many times does each value appear\". If the question were quantitative, we'd group with <code>GROUP BY</code> and count instead of using <code>DISTINCT</code>.</p><p>Common mistake: thinking <code>DISTINCT</code> operates on just one column when there are several columns in <code>SELECT</code>. It checks the combination of all the columns together, so adding another column may bring back the duplicates.</p>",
  "checkNames": false,
  "id": 197
 },
 {
  "num": 198,
  "level": 10,
  "title": "Monthly revenue from completed orders",
  "points": 10,
  "tags": [
   "strftime",
   "GROUP BY",
   "SUM",
   "ORDER BY"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>From the <code>orders</code> table, take only orders with status <code>completed</code>, group them by <code>strftime('%Y-%m', order_date)</code> and show two columns: the month and its <code>total</code> sum. Sort by month in ascending order.</p><p><b>Expected output:</b></p><p>9 rows, 2 columns, from <code>2024-01</code> to <code>2024-09</code>. In the first month the sum is <code>5130</code>.</p>",
  "hint": "The filtering happens in <code>WHERE</code> before the grouping, and the same <code>strftime</code> expression is used in <code>SELECT</code>, in <code>GROUP BY</code>, and in <code>ORDER BY</code>.",
  "starter": "",
  "solution": "SELECT strftime('%Y-%m', order_date), SUM(total) FROM orders WHERE status = 'completed' GROUP BY strftime('%Y-%m', order_date) ORDER BY strftime('%Y-%m', order_date);",
  "explanation": "<p>This is a real monthly revenue report, made up of three components you already know: filtering the relevant rows, grouping by a month computed from the date, and summing the amounts within each group.</p><p>The internal order matters: <code>WHERE</code> removes cancelled and still-pending orders before the grouping happens, so they don't affect any total. If we had filtered with <code>HAVING</code> instead, the filtering would have run on already-mixed groups and the result would be wrong.</p><p>Common mistake: thinking that sorting by the text <code>2024-01</code> isn't chronological. This format, with leading zeros and going from the largest unit to the smallest, actually sorts correctly even as a string.</p>",
  "checkNames": false,
  "id": 198
 },
 {
  "num": 199,
  "level": 10,
  "title": "Products sold in four units or more",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "GROUP BY",
   "HAVING",
   "SUM"
  ],
  "tables": [
   "order_items",
   "products"
  ],
  "desc": "<p>Join <code>order_items</code> to <code>products</code>, group by product name, and show two columns: the product name and the total units sold of it. Keep only products with at least <code>4</code> units sold.</p><p><b>Expected output:</b></p><p>6 rows, 2 columns. The highest value is <code>11</code> for <code>Notebook A4</code>.</p>",
  "hint": "The aggregation is <code>SUM(oi.quantity)</code>, and the same expression is repeated in the <code>HAVING</code> condition.",
  "starter": "",
  "solution": "SELECT p.name, SUM(oi.quantity) FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id GROUP BY p.name HAVING SUM(oi.quantity) >= 4;",
  "explanation": "<p>A single query that combines a join, grouping, aggregation, and filtering of groups. The join lets us show the product name instead of an id, the grouping merges all sale rows for the same product, and <code>HAVING</code> keeps only the products that lead in quantity.</p><p>It's interesting to see who makes the list: cheap stationery items and accessories, not the expensive products. An expensive product is usually sold one unit at a time, so it never reaches this quantity threshold. The units metric and the revenue metric tell two different stories.</p><p>Common mistake: repeating the aggregation by its alias instead of the full expression, e.g. <code>HAVING total_units &gt;= 4</code>. In SQLite this happens to work, but in some databases an alias from the <code>SELECT</code> list isn't available in <code>HAVING</code> — writing out the full expression is always safe.</p>",
  "checkNames": false,
  "id": 199
 },
 {
  "num": 200,
  "level": 10,
  "title": "Israel customer summary",
  "points": 10,
  "tags": [
   "CASE",
   "WHERE",
   "ORDER BY"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>The final exercise. From the <code>customers</code> table, show the customers whose <code>country</code> is <code>Israel</code> in two columns: <code>name</code>, and next to it a <code>CASE</code> label whose value is <code>Active</code> when <code>is_active</code> equals <code>1</code> and otherwise <code>Inactive</code>. Sort by <code>name</code> in ascending order.</p><p><b>Expected output:</b></p><p>5 rows, 2 columns, in this order: <code>Dana Levi</code>, <code>Maya Ben Ari</code>, <code>Noa Shalev</code>, <code>Omer Cohen</code>, <code>Yuval Peled</code>. Only <code>Maya Ben Ari</code> will be marked <code>Inactive</code>.</p>",
  "hint": "Three parts in one query: <code>CASE</code> in the <code>SELECT</code> list, filtering in <code>WHERE</code>, and sorting in <code>ORDER BY</code>.",
  "starter": "",
  "solution": "SELECT name, CASE WHEN is_active = 1 THEN 'Active' ELSE 'Inactive' END FROM customers WHERE country = 'Israel' ORDER BY name;",
  "explanation": "<p>This final exercise combines three tools learned separately: filtering rows, creating a computed column, and sorting the result. Each is simple on its own, and together they produce a report ready for presentation.</p><p>Note the order in which the database works: first the rows that satisfy the <code>WHERE</code> are selected, then the label is computed for each remaining row, and finally the result is sorted by name. Sorting is always the last operation, so it acts on the final output.</p><p>A common mistake near the end of the course: mixing up the order of clauses. In SQL the order is fixed — <code>SELECT</code>, <code>FROM</code>, <code>WHERE</code>, <code>GROUP BY</code>, <code>HAVING</code>, <code>ORDER BY</code> — and writing <code>ORDER BY</code> before <code>WHERE</code> will give an immediate syntax error.</p>",
  "checkNames": false,
  "id": 200
 }
];

