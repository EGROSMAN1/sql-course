
/* 200 התרגילים — סקריפט רגיל, בלי דחיסה ובלי eval.
   דפדפנים מוטמעים חוסמים לעיתים eval, ולכן הנתונים חייבים
   להגיע כקוד רגיל שהדפדפן מריץ בעצמו. */
window.SQL200_EXERCISES = [
 {
  "num": 1,
  "level": 1,
  "title": "כל הלקוחות בטבלה",
  "points": 10,
  "tags": [
   "SELECT",
   "*"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את <b>כל</b> העמודות של <b>כל</b> השורות בטבלה <code>customers</code>.</p><p>אין צורך לסנן שורות ואין צורך למיין.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, 6 עמודות.</p>",
  "hint": "הכוכבית <code>*</code> אחרי <code>SELECT</code> מביאה את כל העמודות של הטבלה.",
  "starter": "",
  "solution": "SELECT * FROM customers;",
  "explanation": "<p>שאילתת <code>SELECT</code> בנויה משני חלקים בסיסיים: מה להביא, ומאיפה. הכוכבית <code>*</code> אומרת למסד הנתונים להחזיר את כל העמודות של הטבלה, ו-<code>FROM customers</code> אומר מאיזו טבלה לקחת את השורות.</p><p>מכיוון שלא כתבנו <code>WHERE</code>, לא סיננו שום שורה, ולכן חוזרות כל 12 השורות של הטבלה. סדר העמודות שחוזר הוא הסדר שבו הן הוגדרו בסכימה: <code>customer_id</code>, <code>name</code>, <code>city</code>, <code>country</code>, <code>signup_date</code>, <code>is_active</code>.</p><p>טעות נפוצה למתחילים היא לשכוח את המילה <code>FROM</code> ולכתוב רק <code>SELECT *</code>. בלי <code>FROM</code> המסד לא יודע מאיזו טבלה לקרוא, ומחזיר שגיאת תחביר.</p>",
  "checkNames": false,
  "id": 1
 },
 {
  "num": 2,
  "level": 1,
  "title": "כל המוצרים",
  "points": 10,
  "tags": [
   "SELECT",
   "*"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את כל העמודות ואת כל השורות מטבלת <code>products</code>.</p><p><b>הפלט הצפוי:</b></p><p>15 שורות, 5 עמודות.</p>",
  "hint": "אותו מבנה כמו בתרגיל הקודם, רק ששם הטבלה אחרי <code>FROM</code> משתנה.",
  "starter": "",
  "solution": "SELECT * FROM products;",
  "explanation": "<p>הטבלה <code>products</code> מכילה 15 מוצרים, ולכל מוצר חמש עמודות: <code>product_id</code>, <code>name</code>, <code>category</code>, <code>price</code> ו-<code>stock</code>. הכוכבית מחזירה את כולן.</p><p>שימו לב שמספר העמודות בפלט נקבע על ידי הטבלה ולא על ידכם: כשמשתמשים ב-<code>*</code>, אם מישהו יוסיף עמודה לטבלה בעתיד, השאילתה תחזיר גם אותה.</p><p>טעות נפוצה: כתיבת שם הטבלה ביחיד, למשל <code>FROM product</code>. שמות הטבלאות במסד הזה הם בדיוק כפי שמופיעים בסכימה, וכל שינוי בהם יגרום לשגיאה.</p>",
  "checkNames": false,
  "id": 2
 },
 {
  "num": 3,
  "level": 1,
  "title": "כל ההזמנות",
  "points": 10,
  "tags": [
   "SELECT",
   "*"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>הצג את כל העמודות ואת כל השורות מטבלת <code>orders</code>.</p><p><b>הפלט הצפוי:</b></p><p>25 שורות, 5 עמודות.</p>",
  "hint": "<code>SELECT *</code> ואחריו <code>FROM</code> ושם הטבלה.",
  "starter": "",
  "solution": "SELECT * FROM orders;",
  "explanation": "<p>טבלת <code>orders</code> היא טבלת ההזמנות: לכל הזמנה יש מזהה <code>order_id</code>, מזהה הלקוח שביצע אותה <code>customer_id</code>, תאריך, סטטוס וסכום כולל.</p><p>הרצה של <code>SELECT *</code> על טבלה חדשה היא הדרך המהירה ביותר להכיר אותה: רואים אילו עמודות קיימות ואיך הערכים נראים בפועל, למשל שהסטטוס הוא אחד מהערכים <code>completed</code>, <code>pending</code> או <code>cancelled</code>.</p><p>טעות נפוצה: לחשוב שצריך לכתוב את שמות העמודות כדי לראות אותן. כשרוצים הכל, <code>*</code> מספיק, ואין צורך לפרט.</p>",
  "checkNames": false,
  "id": 3
 },
 {
  "num": 4,
  "level": 1,
  "title": "כל פריטי ההזמנה",
  "points": 10,
  "tags": [
   "SELECT",
   "*"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>הצג את כל העמודות ואת כל השורות מטבלת <code>order_items</code>.</p><p><b>הפלט הצפוי:</b></p><p>40 שורות, 4 עמודות.</p>",
  "hint": "שם הטבלה מכיל קו תחתון: <code>order_items</code>.",
  "starter": "",
  "solution": "SELECT * FROM order_items;",
  "explanation": "<p>הטבלה <code>order_items</code> מפרטת את השורות שבתוך כל הזמנה: איזה מוצר נקנה, בכמה יחידות ובאיזה מחיר ליחידה. לכן יש בה יותר שורות מאשר בטבלת <code>orders</code> עצמה.</p><p>זו הטבלה היחידה כאן שאין בה עמודת מפתח יחידה: אותה הזמנה יכולה להופיע בכמה שורות, אחת לכל מוצר. למשל להזמנה <code>101</code> יש שלוש שורות.</p><p>טעות נפוצה: לכתוב <code>FROM order items</code> עם רווח במקום קו תחתון. שמות עם רווח אינם חוקיים כשם טבלה, והמסד יחזיר שגיאה.</p>",
  "checkNames": false,
  "id": 4
 },
 {
  "num": 5,
  "level": 1,
  "title": "כל העובדים",
  "points": 10,
  "tags": [
   "SELECT",
   "*"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>הצג את כל העמודות ואת כל השורות מטבלת <code>employees</code>.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, 6 עמודות.</p>",
  "hint": "כמו בתרגילים הקודמים, רק על טבלת העובדים.",
  "starter": "",
  "solution": "SELECT * FROM employees;",
  "explanation": "<p>בטבלת <code>employees</code> יש 12 עובדים, וכל שורה מכילה מזהה, שם, מחלקה, שכר, תאריך תחילת עבודה ומזהה של המנהל הישיר.</p><p>שימו לב לשורה של העובד הראשון: הערך בעמודה <code>manager_id</code> ריק. ריק כזה נקרא <code>NULL</code>, והוא אומר שאין לעובד הזה מנהל — הוא ראש הארגון.</p><p>טעות נפוצה: לחשוב ש-<code>NULL</code> הוא אפס או מחרוזת ריקה. <code>NULL</code> הוא היעדר ערך, והוא מתנהג אחרת לגמרי בהשוואות, כפי שנראה בהמשך הקורס.</p>",
  "checkNames": false,
  "id": 5
 },
 {
  "num": 6,
  "level": 1,
  "title": "רק שמות המוצרים",
  "points": 10,
  "tags": [
   "SELECT",
   "עמודה אחת"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג <b>רק</b> את העמודה <code>name</code> מטבלת <code>products</code>.</p><p><b>הפלט הצפוי:</b></p><p>15 שורות, עמודה אחת.</p>",
  "hint": "במקום <code>*</code> כותבים את שם העמודה הרצויה.",
  "starter": "",
  "solution": "SELECT name FROM products;",
  "explanation": "<p>כשכותבים שם עמודה אחרי <code>SELECT</code> במקום כוכבית, המסד מחזיר רק אותה. מספר השורות לא משתנה — עדיין חוזרות כל 15 השורות של הטבלה — אבל רוחב הפלט מצטמצם לעמודה אחת.</p><p>בחירת עמודות ספציפיות היא הרגל טוב: הפלט קריא יותר, והשאילתה מהירה יותר כשהטבלה גדולה.</p><p>טעות נפוצה: לשים גרשיים סביב שם העמודה, למשל <code>SELECT 'name'</code>. גרשיים יחידים מסמנים מחרוזת קבועה, ולכן תקבלו 15 שורות שבכולן כתוב <code>name</code> במקום שמות המוצרים.</p>",
  "checkNames": false,
  "id": 6
 },
 {
  "num": 7,
  "level": 1,
  "title": "ערי הלקוחות",
  "points": 10,
  "tags": [
   "SELECT",
   "NULL"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג רק את העמודה <code>city</code> מטבלת <code>customers</code>, לכל הלקוחות.</p><p>אין לסנן שורות — גם לקוח שאין לו עיר צריך להופיע.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, עמודה אחת (אחת מהן ריקה).</p>",
  "hint": "בחירת עמודה אחת בלבד; אל תוסיפו <code>WHERE</code>.",
  "starter": "",
  "solution": "SELECT city FROM customers;",
  "explanation": "<p>הפלט כולל 12 שורות, אחת לכל לקוח. השורה של הלקוח <code>Yuval Peled</code> מחזירה <code>NULL</code>, כלומר אין לו עיר רשומה, אבל היא עדיין שורה בפלט.</p><p>שימו לב שערכים חוזרים על עצמם: <code>Tel Aviv</code> ו-<code>London</code> מופיעות פעמיים כל אחת. <code>SELECT</code> רגיל לא מסיר כפילויות — לשם כך יש <code>DISTINCT</code>, שנלמד בהמשך.</p><p>טעות נפוצה: לחשוב שהמסד ידלג אוטומטית על שורות עם <code>NULL</code>. הוא לא. שורה עם ערך חסר היא שורה לכל דבר, אלא אם סיננתם אותה במפורש.</p>",
  "checkNames": false,
  "id": 7
 },
 {
  "num": 8,
  "level": 1,
  "title": "שם ומדינה של כל לקוח",
  "points": 10,
  "tags": [
   "SELECT",
   "עמודות"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג מטבלת <code>customers</code> שתי עמודות בלבד: קודם <code>name</code> ואחריה <code>country</code>.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, 2 עמודות.</p>",
  "hint": "מפרידים בין שמות העמודות בפסיק.",
  "starter": "",
  "solution": "SELECT name, country FROM customers;",
  "explanation": "<p>כדי לבחור כמה עמודות כותבים אותן אחרי <code>SELECT</code> ומפרידים בפסיק. הסדר שבו כתבתם אותן הוא הסדר שבו הן יחזרו בפלט.</p><p>שימו לב שהסדר בשאילתה לא חייב להתאים לסדר שבו העמודות מוגדרות בטבלה — אתם קובעים אותו.</p><p>טעות נפוצה: להוסיף פסיק אחרי העמודה האחרונה, למשל <code>SELECT name, country, FROM customers</code>. פסיק מיותר לפני <code>FROM</code> יגרום לשגיאת תחביר.</p>",
  "checkNames": false,
  "id": 8
 },
 {
  "num": 9,
  "level": 1,
  "title": "שלוש עמודות מהמוצרים",
  "points": 10,
  "tags": [
   "SELECT",
   "עמודות"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג מטבלת <code>products</code> שלוש עמודות בסדר הזה: <code>name</code>, <code>category</code>, <code>price</code>.</p><p><b>הפלט הצפוי:</b></p><p>15 שורות, 3 עמודות.</p>",
  "hint": "שלושה שמות עמודות מופרדים בפסיקים, בסדר שנדרש בשאלה.",
  "starter": "",
  "solution": "SELECT name, category, price FROM products;",
  "explanation": "<p>אין הגבלה על מספר העמודות שאפשר לבחור: פשוט ממשיכים לרשום אותן מופרדות בפסיק. כאן ביקשנו שלוש מתוך חמש, ולכן <code>product_id</code> ו-<code>stock</code> לא מופיעות בפלט.</p><p>הפלט הזה נוח לקריאה: לכל מוצר רואים שם, קטגוריה ומחיר, בלי המזהה הטכני ובלי המלאי.</p><p>טעות נפוצה: לכתוב את העמודות בסדר אחר מזה שנדרש. מבחינת המסד השאילתה תקינה, אבל התוצאה נחשבת שונה, כי סדר העמודות הוא חלק מהתוצאה.</p>",
  "checkNames": false,
  "id": 9
 },
 {
  "num": 10,
  "level": 1,
  "title": "ארבע עמודות מההזמנות",
  "points": 10,
  "tags": [
   "SELECT",
   "עמודות"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>הצג מטבלת <code>orders</code> ארבע עמודות בסדר הזה: <code>order_id</code>, <code>customer_id</code>, <code>order_date</code>, <code>status</code>.</p><p>העמודה <code>total</code> לא צריכה להופיע.</p><p><b>הפלט הצפוי:</b></p><p>25 שורות, 4 עמודות.</p>",
  "hint": "בחרו ארבע עמודות במפורש במקום <code>*</code>.",
  "starter": "",
  "solution": "SELECT order_id, customer_id, order_date, status FROM orders;",
  "explanation": "<p>כאן בחרנו ארבע מתוך חמש עמודות. זה בדיוק ההבדל בין <code>SELECT *</code> לבין בחירה מפורשת: <code>*</code> מביא הכל, ורשימת עמודות מביאה בדיוק את מה שביקשתם ובסדר שביקשתם.</p><p>בעבודה אמיתית כמעט תמיד עדיף לפרט עמודות. כך אתם שולטים בפלט, ושינוי עתידי במבנה הטבלה לא ישבור את הדוח שלכם.</p><p>טעות נפוצה: לכתוב <code>SELECT *, order_id</code> מתוך מחשבה שזה מדגיש עמודה. זה רק מוסיף עמודה כפולה, ובוודאי לא מצמצם את הפלט.</p>",
  "checkNames": false,
  "id": 10
 },
 {
  "num": 11,
  "level": 1,
  "title": "סדר העמודות קובע",
  "points": 10,
  "tags": [
   "SELECT",
   "סדר עמודות"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>הצג מטבלת <code>employees</code> שתי עמודות, אבל בסדר <b>הפוך</b> לסדר שבו הן מופיעות בסכימה: קודם <code>department</code> ואחריה <code>name</code>.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, 2 עמודות — המחלקה בעמודה הראשונה והשם בשנייה.</p>",
  "hint": "כתבו את <code>department</code> לפני <code>name</code> ברשימת העמודות.",
  "starter": "",
  "solution": "SELECT department, name FROM employees;",
  "explanation": "<p>בטבלה עצמה <code>name</code> מוגדרת לפני <code>department</code>, אבל זה לא מחייב אתכם. הסדר בפלט נקבע אך ורק לפי הסדר שבו רשמתם את העמודות אחרי <code>SELECT</code>.</p><p>זו נקודה חשובה: שתי שאילתות שמחזירות את אותן עמודות בסדר שונה מחזירות תוצאות שונות, גם אם הנתונים זהים.</p><p>טעות נפוצה: להסתמך על <code>SELECT *</code> כשמעוניינים בסדר מסוים. <code>*</code> תמיד מחזיר את הסדר של הסכימה, ולכן כשסדר העמודות חשוב חייבים לפרט אותן.</p>",
  "checkNames": false,
  "id": 11
 },
 {
  "num": 12,
  "level": 1,
  "title": "אותה עמודה פעמיים",
  "points": 10,
  "tags": [
   "SELECT",
   "עמודות"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את העמודה <code>name</code> מטבלת <code>customers</code> <b>פעמיים</b>, זו לצד זו.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, 2 עמודות זהות.</p>",
  "hint": "אפשר לרשום את אותו שם עמודה יותר מפעם אחת ברשימה שאחרי <code>SELECT</code>.",
  "starter": "",
  "solution": "SELECT name, name FROM customers;",
  "explanation": "<p>רשימת העמודות שאחרי <code>SELECT</code> היא רשימה של ביטויים להחזרה, ולא קבוצה של עמודות ייחודיות. לכן מותר לחלוטין לבקש את אותה עמודה פעמיים, והפלט יכיל שתי עמודות עם אותו תוכן.</p><p>זה נראה מוזר, אבל זה מדגים עיקרון: המסד מחשב את הרשימה שלכם עבור כל שורה, אחד לאחד, ולא בודק אם ביקשתם משהו פעמיים.</p><p>טעות נפוצה: לחשוב ש-<code>DISTINCT</code> יסיר את העמודה הכפולה. <code>DISTINCT</code> מסיר שורות כפולות, לא עמודות כפולות — הן שני דברים שונים לגמרי.</p>",
  "checkNames": false,
  "id": 12
 },
 {
  "num": 13,
  "level": 1,
  "title": "עמודת ערך קבוע",
  "points": 10,
  "tags": [
   "SELECT",
   "קבוע"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג מטבלת <code>customers</code> את העמודה <code>name</code>, ולצידה עמודה נוספת שבכל שורה שלה מופיע הטקסט הקבוע <code>VIP</code> (בדיוק כך, באותיות גדולות).</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, 2 עמודות — השם ואחריו <code>VIP</code>.</p>",
  "hint": "מחרוזת קבועה נכתבת בגרשיים יחידים, למשל <code>'ABC'</code>, ואפשר לשים אותה ברשימת העמודות.",
  "starter": "",
  "solution": "SELECT name, 'VIP' FROM customers;",
  "explanation": "<p>אחרי <code>SELECT</code> אפשר לכתוב לא רק שמות עמודות אלא גם ערכים קבועים. מחרוזת בגרשיים יחידים היא ערך קבוע, והמסד מחזיר אותה כעמודה מלאה — אותו ערך בכל אחת מ-12 השורות.</p><p>הטכניקה שימושית כשרוצים לסמן שורות בדוח, למשל להוסיף תווית קבועה לכל שורה שמגיעה ממקור מסוים.</p><p>טעות נפוצה: לכתוב <code>\"VIP\"</code> עם גרשיים כפולים. ב-SQL גרשיים כפולים מיועדים לשמות של עמודות וטבלאות, ולכן במקרים מסוימים המסד יחפש עמודה בשם <code>VIP</code> במקום להחזיר טקסט.</p>",
  "checkNames": false,
  "id": 13
 },
 {
  "num": 14,
  "level": 1,
  "title": "מחיר כפול",
  "points": 10,
  "tags": [
   "SELECT",
   "חישוב"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג מטבלת <code>products</code> שלוש עמודות בסדר הזה: <code>name</code>, <code>price</code>, ועמודה שלישית שהיא <code>price</code> כפול 2.</p><p><b>הפלט הצפוי:</b></p><p>15 שורות, 3 עמודות.</p>",
  "hint": "אפשר לכתוב חישוב אריתמטי ישירות ברשימת העמודות, למשל <code>price * 2</code>.",
  "starter": "",
  "solution": "SELECT name, price, price * 2 FROM products;",
  "explanation": "<p>עמודה בפלט לא חייבת להיות עמודה קיימת בטבלה. אפשר לכתוב ביטוי חשבוני, והמסד יחשב אותו מחדש עבור כל שורה: עבור <code>Laptop Pro</code> יתקבל 9000, עבור <code>USB Hub</code> יתקבל 190 וכן הלאה.</p><p>חשוב להבין שהחישוב לא משנה דבר בטבלה עצמה. <code>SELECT</code> הוא פעולה שקוראת בלבד; המחירים במסד נשארים כפי שהיו.</p><p>טעות נפוצה: לכתוב <code>price x 2</code> או <code>price^2</code>. סימן הכפל ב-SQL הוא <code>*</code>, ואותו סימן משמש גם כ\"כל העמודות\" — ההקשר הוא שקובע.</p>",
  "checkNames": false,
  "id": 14
 },
 {
  "num": 15,
  "level": 1,
  "title": "סכום לכל שורת פריט",
  "points": 10,
  "tags": [
   "SELECT",
   "חישוב"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>הצג מטבלת <code>order_items</code> שלוש עמודות בסדר הזה: <code>order_id</code>, <code>product_id</code>, ועמודה שלישית שהיא <code>quantity</code> כפול <code>unit_price</code>.</p><p><b>הפלט הצפוי:</b></p><p>40 שורות, 3 עמודות.</p>",
  "hint": "אפשר להכפיל שתי עמודות זו בזו בתוך רשימת ה-<code>SELECT</code>.",
  "starter": "",
  "solution": "SELECT order_id, product_id, quantity * unit_price FROM order_items;",
  "explanation": "<p>הביטוי <code>quantity * unit_price</code> מחושב לכל שורה בנפרד ונותן את הסכום של אותה שורת פריט. למשל שורה של 3 יחידות במחיר 95 תיתן 285.</p><p>שימו לב שאין כאן שום סיכום בין שורות: כל שורה מקבלת את הערך שלה בלבד. סיכום של כמה שורות יחד נעשה עם <code>SUM</code>, שהוא נושא נפרד.</p><p>טעות נפוצה: לחפש בטבלה עמודה מוכנה בשם <code>total</code>. בטבלת <code>order_items</code> אין עמודה כזו — היא קיימת רק ב-<code>orders</code>, ברמת ההזמנה כולה.</p>",
  "checkNames": false,
  "id": 15
 },
 {
  "num": 16,
  "level": 1,
  "title": "כל העמודות חוץ מאחת",
  "points": 10,
  "tags": [
   "SELECT",
   "עמודות"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>הצג מטבלת <code>employees</code> את כל העמודות <b>למעט</b> <code>department</code>, בסדר שבו הן מופיעות בסכימה: <code>employee_id</code>, <code>name</code>, <code>salary</code>, <code>hire_date</code>, <code>manager_id</code>.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, 5 עמודות.</p>",
  "hint": "ב-SQL אין דרך לומר \"הכל חוץ מ\"; פשוט רשמו את חמש העמודות שכן רוצים.",
  "starter": "",
  "solution": "SELECT employee_id, name, salary, hire_date, manager_id FROM employees;",
  "explanation": "<p>ב-SQL סטנדרטי אין תחביר של \"כל העמודות חוץ מ...\". כשרוצים להשמיט עמודה אחת, מוותרים על <code>*</code> ורושמים במפורש את העמודות שכן רוצים — כאן חמש מתוך שש.</p><p>לכן חשוב לדעת לקרוא את הסכימה: היא מספרת אילו עמודות קיימות ואיך בדיוק הן נכתבות, וממנה מרכיבים את הרשימה.</p><p>טעות נפוצה: לכתוב <code>SELECT * EXCEPT department</code>. תחביר כזה לא קיים ב-SQLite ויגרום לשגיאה.</p>",
  "checkNames": false,
  "id": 16
 },
 {
  "num": 17,
  "level": 1,
  "title": "שם ומדינה בעמודה אחת",
  "points": 10,
  "tags": [
   "SELECT",
   "||"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג עמודה אחת בלבד: השם של הלקוח, אחריו פסיק ורווח, ואחריו המדינה שלו. למשל <code>Dana Levi, Israel</code>.</p><p>המפריד חייב להיות בדיוק פסיק ואחריו רווח: <code>', '</code>.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, עמודה אחת.</p>",
  "hint": "האופרטור <code>||</code> מחבר מחרוזות זו לזו.",
  "starter": "",
  "solution": "SELECT name || ', ' || country FROM customers;",
  "explanation": "<p>האופרטור <code>||</code> הוא שרשור מחרוזות ב-SQLite. הוא מחבר את הערך של <code>name</code>, את הקבוע <code>', '</code> ואת הערך של <code>country</code> לכדי מחרוזת אחת, ולכן הפלט הוא עמודה אחת ולא שלוש.</p><p>אפשר לשרשר כמה חלקים שרוצים, ולערבב עמודות עם קבועים, כל עוד מפרידים ביניהם ב-<code>||</code>.</p><p>טעות נפוצה: לנסות לחבר מחרוזות עם <code>+</code>, כמו בשפות תכנות. ב-SQLite הסימן <code>+</code> הוא חיבור מספרי, ושרשור טקסט איתו יחזיר בדרך כלל 0 במקום מה שציפיתם.</p>",
  "checkNames": false,
  "id": 17
 },
 {
  "num": 18,
  "level": 1,
  "title": "חמשת המוצרים הראשונים",
  "points": 10,
  "tags": [
   "SELECT",
   "LIMIT",
   "ORDER BY"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את כל העמודות מטבלת <code>products</code>, אבל רק את <b>חמש</b> השורות הראשונות שהמסד מחזיר.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 5 עמודות.</p><p><b>חשוב:</b> מיין לפי <code>product_id</code> בסדר עולה, והצג את חמש השורות הראשונות. בלי מיון מפורש, בסיס הנתונים לא מתחייב לאילו שורות יחזרו.</p>",
  "hint": "המילה <code>LIMIT</code> בסוף השאילתה מגבילה את מספר השורות שיחזרו. כדי שהתוצאה תהיה קבועה, יש להוסיף <code>ORDER BY</code> לפני <code>LIMIT</code>.",
  "starter": "",
  "solution": "SELECT * FROM products ORDER BY product_id LIMIT 5;",
  "explanation": "<p><code>LIMIT 5</code> אומר למסד להפסיק אחרי חמש שורות. זה שימושי מאוד כשרוצים רק להציץ בטבלה גדולה בלי לשלוף אותה כולה.</p><p>שימו לב ש-<code>LIMIT</code> בא בסוף השאילתה, אחרי <code>FROM</code> (ואחרי <code>WHERE</code> ו-<code>ORDER BY</code> אם הם קיימים).</p><p>טעות נפוצה: להניח ש-<code>LIMIT</code> לבדו מחזיר את \"הראשונים\" לפי איזשהו סדר הגיוני, למשל את הזולים ביותר. בלי <code>ORDER BY</code> אין הבטחה לסדר — כדי לקבל את חמשת הזולים חייבים למיין קודם.</p>",
  "checkNames": false,
  "id": 18
 },
 {
  "num": 19,
  "level": 1,
  "title": "שלוש שורות, שתי עמודות",
  "points": 10,
  "tags": [
   "SELECT",
   "LIMIT",
   "ORDER BY"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג מטבלת <code>customers</code> את העמודות <code>name</code> ו-<code>city</code> בסדר הזה, אבל רק שלוש שורות.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות.</p><p><b>חשוב:</b> מיין לפי <code>customer_id</code> בסדר עולה, והצג את שלוש השורות הראשונות. בלי מיון מפורש, בסיס הנתונים לא מתחייב לאילו שורות יחזרו.</p>",
  "hint": "משלבים רשימת עמודות עם <code>LIMIT</code> בסוף. כדי שהתוצאה תהיה קבועה, יש להוסיף <code>ORDER BY</code> לפני <code>LIMIT</code>.",
  "starter": "",
  "solution": "SELECT name, city FROM customers ORDER BY customer_id LIMIT 3;",
  "explanation": "<p>אפשר לשלב בחירת עמודות עם הגבלת שורות: רשימת העמודות קובעת את רוחב הפלט, ו-<code>LIMIT</code> קובע את גובהו. כאן קיבלנו טבלה של 3 על 2.</p><p>המספר שאחרי <code>LIMIT</code> הוא מספר השורות המקסימלי. אם בטבלה היו רק שתי שורות, היינו מקבלים שתיים — <code>LIMIT</code> לא ממציא שורות.</p><p>טעות נפוצה: לכתוב <code>LIMIT 0, 3</code> בסגנון MySQL. ב-SQLite הצורה הנכונה לדילוג היא <code>LIMIT 3 OFFSET 0</code>.</p>",
  "checkNames": false,
  "id": 19
 },
 {
  "num": 20,
  "level": 1,
  "title": "קריאת הסכימה",
  "points": 10,
  "tags": [
   "SELECT",
   "סכימה"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>לפי הסכימה, בטבלת <code>order_items</code> יש שתי עמודות מזהה: אחת של ההזמנה ואחת של המוצר.</p><p>הצג את שתי עמודות המזהה האלה בלבד, קודם זו של ההזמנה ואחריה זו של המוצר.</p><p><b>הפלט הצפוי:</b></p><p>40 שורות, 2 עמודות.</p>",
  "hint": "השמות המדויקים מופיעים בסכימה: הם מסתיימים ב-<code>_id</code>.",
  "starter": "",
  "solution": "SELECT order_id, product_id FROM order_items;",
  "explanation": "<p>לפני שכותבים שאילתה צריך לדעת אילו עמודות קיימות ואיך בדיוק הן נקראות. הסכימה של <code>order_items</code> מגדירה ארבע עמודות, ושתיים מהן הן מזהים: <code>order_id</code> ו-<code>product_id</code>.</p><p>העמודות האלה הן החיבור לטבלאות האחרות: <code>order_id</code> מפנה לטבלת <code>orders</code>, ו-<code>product_id</code> מפנה לטבלת <code>products</code>. על החיבור הזה מבוססים ה-<code>JOIN</code> שנלמד בהמשך.</p><p>טעות נפוצה: לנחש שמות עמודות, למשל <code>orderid</code> או <code>id_order</code>. שם שאינו קיים בסכימה יגרום לשגיאת <code>no such column</code>.</p>",
  "checkNames": false,
  "id": 20
 },
 {
  "num": 21,
  "level": 2,
  "title": "לקוחות מישראל",
  "points": 10,
  "tags": [
   "WHERE",
   "="
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את כל העמודות של הלקוחות שהערך בעמודה <code>country</code> שלהם הוא בדיוק <code>Israel</code>.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 6 עמודות.</p>",
  "hint": "מוסיפים <code>WHERE</code> אחרי שם הטבלה, ומשווים עם <code>=</code> למחרוזת בגרשיים יחידים.",
  "starter": "",
  "solution": "SELECT * FROM customers WHERE country = 'Israel';",
  "explanation": "<p><code>WHERE</code> מסנן שורות: המסד עובר שורה־שורה, בודק את התנאי, ומחזיר רק את השורות שעבורן התנאי נכון. כאן חמישה לקוחות עומדים בתנאי, ולכן חוזרות 5 שורות מתוך 12.</p><p>מספר העמודות לא משתנה בגלל <code>WHERE</code>: הוא משפיע על שורות בלבד. הכוכבית עדיין מחזירה את כל שש העמודות.</p><p>טעות נפוצה: להתעלם מאותיות גדולות וקטנות. ב-SQLite ההשוואה במחרוזות היא רגישה לרישיות, ולכן <code>'israel'</code> באות קטנה לא יתאים לאף שורה.</p>",
  "checkNames": false,
  "id": 21
 },
 {
  "num": 22,
  "level": 2,
  "title": "עובד עם שכר מסוים",
  "points": 10,
  "tags": [
   "WHERE",
   "מספרים"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>הצג את <code>name</code> ו-<code>department</code> של העובדים שהשכר שלהם (<code>salary</code>) שווה בדיוק ל-<code>18000</code>.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, 2 עמודות.</p>",
  "hint": "מספרים נכתבים בתנאי בלי גרשיים.",
  "starter": "",
  "solution": "SELECT name, department FROM employees WHERE salary = 18000;",
  "explanation": "<p>כשמשווים לעמודה מספרית כותבים את המספר כמו שהוא, בלי גרשיים ובלי פסיקים מפרידים. רק לעובד אחד יש שכר של 18000, ולכן חוזרת שורה אחת.</p><p>אפשר לבחור עמודות אחרות מאלה שמופיעות בתנאי: סיננו לפי <code>salary</code> אבל הצגנו <code>name</code> ו-<code>department</code>. אין חובה שהעמודה שבתנאי תופיע בפלט.</p><p>טעות נפוצה: לכתוב <code>WHERE salary = '18000'</code> עם גרשיים, או <code>18,000</code> עם פסיק. הראשון משווה טקסט למספר, והשני הוא שגיאת תחביר.</p>",
  "checkNames": false,
  "id": 22
 },
 {
  "num": 23,
  "level": 2,
  "title": "לקוחות שאינם מישראל",
  "points": 10,
  "tags": [
   "WHERE",
   "!="
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את <code>name</code> ו-<code>country</code> של כל הלקוחות שהמדינה שלהם <b>אינה</b> <code>Israel</code>. השתמשו באופרטור <code>!=</code>.</p><p><b>הפלט הצפוי:</b></p><p>7 שורות, 2 עמודות.</p>",
  "hint": "<code>!=</code> הוא \"לא שווה\".",
  "starter": "",
  "solution": "SELECT name, country FROM customers WHERE country != 'Israel';",
  "explanation": "<p>האופרטור <code>!=</code> מחזיר אמת כשהערכים שונים. מתוך 12 הלקוחות, חמישה הם מישראל, ולכן נשארות 7 שורות.</p><p>שימו לב שהסינון עובד על הערך של השורה, לא על משהו גלובלי: כל שורה נבדקת בנפרד מול המחרוזת <code>'Israel'</code>.</p><p>טעות נפוצה: לצפות ש-<code>!=</code> יחזיר גם שורות שבהן הערך הוא <code>NULL</code>. השוואה מול <code>NULL</code> אף פעם אינה אמת, ולכן שורות כאלה נופלות מהסינון. כאן זה לא מורגש כי <code>country</code> אף פעם אינו ריק, אבל בעמודה כמו <code>city</code> זה כן היה משנה.</p>",
  "checkNames": false,
  "id": 23
 },
 {
  "num": 24,
  "level": 2,
  "title": "הזמנות שלא הושלמו",
  "points": 10,
  "tags": [
   "WHERE",
   "<>"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>הצג את <code>order_id</code> ואת <code>status</code> של כל ההזמנות שהסטטוס שלהן שונה מ-<code>completed</code>. השתמשו באופרטור <code>&lt;&gt;</code>.</p><p><b>הפלט הצפוי:</b></p><p>7 שורות, 2 עמודות.</p>",
  "hint": "<code>&lt;&gt;</code> ו-<code>!=</code> הם אותו דבר בדיוק ב-SQLite.",
  "starter": "",
  "solution": "SELECT order_id, status FROM orders WHERE status <> 'completed';",
  "explanation": "<p>ל-\"לא שווה\" יש ב-SQL שתי צורות כתיבה: <code>&lt;&gt;</code> שהיא הצורה הסטנדרטית הוותיקה, ו-<code>!=</code> שהגיעה משפות תכנות. ב-SQLite שתיהן זהות לחלוטין.</p><p>ההזמנות שנשארות הן אלה שהסטטוס שלהן <code>pending</code> או <code>cancelled</code> — יחד 7 שורות מתוך 25.</p><p>טעות נפוצה: לכתוב <code>=&lt;</code> או <code>&gt;&lt;</code>. הצורות התקינות הן <code>&lt;&gt;</code>, <code>&lt;=</code> ו-<code>&gt;=</code>, תמיד עם סימן ההשוואה לפני סימן השוויון.</p>",
  "checkNames": false,
  "id": 24
 },
 {
  "num": 25,
  "level": 2,
  "title": "מוצרים יקרים",
  "points": 10,
  "tags": [
   "WHERE",
   ">"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code> ו-<code>price</code> של המוצרים שמחירם <b>גדול</b> מ-<code>1000</code>.</p><p>מוצר שמחירו בדיוק 1000 לא היה צריך להופיע (במסד הזה אין כזה).</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות.</p>",
  "hint": "האופרטור <code>&gt;</code> בודק \"גדול מ\" ואינו כולל את הערך עצמו.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE price > 1000;",
  "explanation": "<p>אופרטורי השוואה עובדים על עמודות מספריות בדיוק כמו במתמטיקה. שלושה מוצרים עוברים את הרף: <code>Laptop Pro</code>, <code>Monitor 27</code> ו-<code>Standing Desk</code>.</p><p>העמודה <code>price</code> מוגדרת כ-<code>REAL</code>, כלומר מספר עשרוני, ולכן אפשר להשוות אותה גם למספרים לא שלמים כמו <code>999.99</code>.</p><p>טעות נפוצה: לבלבל בין <code>&gt;</code> ל-<code>&gt;=</code>. אם הכוונה היא \"1000 ומעלה\", <code>&gt;</code> יפספס בדיוק את המוצר שמחירו 1000.</p>",
  "checkNames": false,
  "id": 25
 },
 {
  "num": 26,
  "level": 2,
  "title": "מוצרים זולים",
  "points": 10,
  "tags": [
   "WHERE",
   "<"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code> ו-<code>price</code> של המוצרים שמחירם <b>קטן</b> מ-<code>100</code>.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות.</p>",
  "hint": "האופרטור <code>&lt;</code> בודק \"קטן מ\".",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE price < 100;",
  "explanation": "<p>התנאי <code>price &lt; 100</code> מחזיר את חמשת המוצרים הזולים: <code>USB Hub</code>, <code>Notebook A4</code>, <code>Pen Set</code>, <code>Sticky Notes</code> ו-<code>Water Bottle</code>.</p><p>שימו לב שהמוצר שמחירו 120 אינו נכלל, למרות שהוא נראה זול יחסית לשאר. הסינון הוא בדיוק מה שכתבתם, לא מה שהתכוונתם.</p><p>טעות נפוצה: להשוות מספר למחרוזת, למשל <code>WHERE price &lt; '100'</code>. במקרה כזה SQLite משווה טיפוסים שונים לפי כללים פנימיים, והתוצאה עלולה להיות ריקה או מפתיעה.</p>",
  "checkNames": false,
  "id": 26
 },
 {
  "num": 27,
  "level": 2,
  "title": "שכר של 18000 ומעלה",
  "points": 10,
  "tags": [
   "WHERE",
   ">="
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>הצג את <code>name</code> ו-<code>salary</code> של העובדים ששכרם הוא <code>18000</code> או יותר.</p><p>שימו לב: עובד ששכרו בדיוק 18000 <b>כן</b> נכלל.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות.</p>",
  "hint": "<code>&gt;=</code> כולל גם את הערך עצמו.",
  "starter": "",
  "solution": "SELECT name, salary FROM employees WHERE salary >= 18000;",
  "explanation": "<p>ההבדל בין <code>&gt;</code> ל-<code>&gt;=</code> הוא בדיוק שורה אחת כאן: העובד <code>David Katz</code>, ששכרו 18000 בדיוק. עם <code>&gt;</code> היו חוזרות 4 שורות, ועם <code>&gt;=</code> חוזרות 5.</p><p>לכן חשוב לקרוא היטב את הניסוח בשאלה: \"יותר מ\" הוא <code>&gt;</code>, ואילו \"לפחות\" או \"ומעלה\" הם <code>&gt;=</code>.</p><p>טעות נפוצה: לכתוב את הסימנים בסדר הפוך, <code>=&gt;</code> במקום <code>&gt;=</code>. זו שגיאת תחביר ב-SQL.</p>",
  "checkNames": false,
  "id": 27
 },
 {
  "num": 28,
  "level": 2,
  "title": "מלאי נמוך",
  "points": 10,
  "tags": [
   "WHERE",
   "<="
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code> ו-<code>stock</code> של המוצרים שהמלאי שלהם הוא <code>20</code> או פחות.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 2 עמודות.</p>",
  "hint": "\"20 או פחות\" הוא <code>&lt;=</code>.",
  "starter": "",
  "solution": "SELECT name, stock FROM products WHERE stock <= 20;",
  "explanation": "<p>ארבעה מוצרים עומדים בתנאי: <code>Laptop Pro</code> עם 12, <code>Monitor 27</code> עם 18, <code>Standing Desk</code> עם 8 ו-<code>Bookshelf</code> עם 14. שאילתה כזו היא בדיוק מה שמנהל מחסן היה מריץ כדי לדעת מה להזמין.</p><p>העמודה <code>stock</code> היא <code>INTEGER</code>, כלומר מספר שלם, ולכן ההשוואה כאן פשוטה ומדויקת.</p><p>טעות נפוצה: לכתוב את התנאי בכיוון הפוך, למשל <code>WHERE 20 &lt;= stock</code>, בלי לשים לב שזה בעצם \"מלאי גדול או שווה ל-20\" — כלומר בדיוק ההפך ממה שרצינו לרוב.</p>",
  "checkNames": false,
  "id": 28
 },
 {
  "num": 29,
  "level": 2,
  "title": "ישראלים פעילים",
  "points": 10,
  "tags": [
   "WHERE",
   "AND"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את <code>name</code> ו-<code>city</code> של הלקוחות שמקיימים את <b>שני</b> התנאים: <code>country</code> שווה <code>Israel</code> וגם <code>is_active</code> שווה <code>1</code>.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 2 עמודות.</p>",
  "hint": "מחברים שני תנאים עם <code>AND</code> בתוך אותו <code>WHERE</code>.",
  "starter": "",
  "solution": "SELECT name, city FROM customers WHERE country = 'Israel' AND is_active = 1;",
  "explanation": "<p><code>AND</code> דורש ששני התנאים יתקיימו יחד. מבין חמשת הלקוחות מישראל, אחד אינו פעיל, ולכן נשארות 4 שורות.</p><p>אחת מהשורות שחוזרות היא של <code>Yuval Peled</code>, שאין לו עיר. הערך בעמודה <code>city</code> שלו הוא <code>NULL</code> — התנאי לא נגע ב-<code>city</code>, ולכן השורה עוברת את הסינון ופשוט מוצגת עם תא ריק.</p><p>טעות נפוצה: לכתוב שני <code>WHERE</code> נפרדים. ב-SQL יש <code>WHERE</code> אחד בלבד בשאילתה, וכל התנאים מחוברים בתוכו ב-<code>AND</code> או ב-<code>OR</code>.</p>",
  "checkNames": false,
  "id": 29
 },
 {
  "num": 30,
  "level": 2,
  "title": "לקוחות מבריטניה או מגרמניה",
  "points": 10,
  "tags": [
   "WHERE",
   "OR"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את <code>name</code> ו-<code>country</code> של הלקוחות שהמדינה שלהם היא <code>UK</code> <b>או</b> <code>Germany</code>.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות.</p>",
  "hint": "<code>OR</code> מספיק שאחד התנאים יתקיים; צריך לכתוב את שם העמודה בשני צידי ה-<code>OR</code>.",
  "starter": "",
  "solution": "SELECT name, country FROM customers WHERE country = 'UK' OR country = 'Germany';",
  "explanation": "<p><code>OR</code> מחזיר שורה אם לפחות אחד התנאים נכון. שלושה לקוחות מבריטניה ושניים מגרמניה — יחד 5 שורות.</p><p>שימו לב שחייבים לחזור על שם העמודה: <code>country = 'UK' OR country = 'Germany'</code>. אי אפשר לקצר ל-<code>country = 'UK' OR 'Germany'</code>, כי אז החלק השני אינו תנאי אלא סתם מחרוזת.</p><p>טעות נפוצה: להשתמש ב-<code>AND</code> במקום ב-<code>OR</code>. הצירוף <code>country = 'UK' AND country = 'Germany'</code> ידרוש שאותה שורה תהיה משתי מדינות בו זמנית, ולכן יחזיר תמיד אפס שורות.</p>",
  "checkNames": false,
  "id": 30
 },
 {
  "num": 31,
  "level": 2,
  "title": "לקוחות לא פעילים עם NOT",
  "points": 10,
  "tags": [
   "WHERE",
   "NOT"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את <code>name</code> ו-<code>is_active</code> של הלקוחות שאינם פעילים, אבל נסחו את התנאי עם המילה <code>NOT</code> על ההשוואה <code>is_active = 1</code>.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות.</p>",
  "hint": "<code>NOT</code> נכתב לפני התנאי והופך אותו: <code>WHERE NOT ...</code>.",
  "starter": "",
  "solution": "SELECT name, is_active FROM customers WHERE NOT is_active = 1;",
  "explanation": "<p><code>NOT</code> הופך את ערך האמת של התנאי שאחריו: שורות שעבורן <code>is_active = 1</code> היה נכון נזרקות, וכל השאר נשארות. התוצאה זהה לזו של <code>is_active = 0</code> או <code>is_active != 1</code>.</p><p>שלושה לקוחות מסומנים כלא פעילים, ולכן חוזרות 3 שורות. העמודה <code>is_active</code> מכילה רק 0 או 1 — זו דרך נפוצה לייצג \"כן/לא\" במסד נתונים.</p><p>טעות נפוצה: לכתוב <code>WHERE is_active NOT 1</code>. <code>NOT</code> אינו אופרטור השוואה בפני עצמו; הוא שולל תנאי שלם, ולכן חייב לבוא לפניו.</p>",
  "checkNames": false,
  "id": 31
 },
 {
  "num": 32,
  "level": 2,
  "title": "טווח מחירים",
  "points": 10,
  "tags": [
   "WHERE",
   "AND"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code> ו-<code>price</code> של המוצרים שמחירם הוא <code>100</code> או יותר <b>וגם</b> <code>500</code> או פחות.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות.</p>",
  "hint": "שני תנאים על אותה עמודה, מחוברים ב-<code>AND</code>: אחד עם <code>&gt;=</code> ואחד עם <code>&lt;=</code>.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE price >= 100 AND price <= 500;",
  "explanation": "<p>כדי לתאר טווח סגור צריך שני תנאים על אותה עמודה: גבול תחתון וגבול עליון, מחוברים ב-<code>AND</code>. חמישה מוצרים נמצאים בטווח 100 עד 500.</p><p>אותו טווח בדיוק אפשר לכתוב גם בעזרת <code>BETWEEN 100 AND 500</code>, שהוא קיצור שנלמד בהמשך ומתנהג באופן זהה — כולל את שני הקצוות.</p><p>טעות נפוצה: לכתוב <code>WHERE price &gt;= 100 AND &lt;= 500</code> בלי לחזור על שם העמודה. כל תנאי חייב להיות שלם בפני עצמו.</p>",
  "checkNames": false,
  "id": 32
 },
 {
  "num": 33,
  "level": 2,
  "title": "סוגריים משנים משמעות",
  "points": 10,
  "tags": [
   "WHERE",
   "סוגריים"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את <code>name</code>, <code>country</code> ו-<code>is_active</code> של הלקוחות ש<b>גם</b> פעילים (<code>is_active</code> שווה <code>1</code>) <b>וגם</b> המדינה שלהם היא <code>UK</code> או <code>Germany</code>.</p><p>שימו לב: כדי לקבל את המשמעות הזו חייבים סוגריים סביב תנאי ה-<code>OR</code>.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 3 עמודות.</p>",
  "hint": "כתבו <code>(country = ... OR country = ...) AND is_active = 1</code>.",
  "starter": "",
  "solution": "SELECT name, country, is_active FROM customers WHERE (country = 'UK' OR country = 'Germany') AND is_active = 1;",
  "explanation": "<p>ל-<code>AND</code> יש קדימות גבוהה יותר מ-<code>OR</code>, בדיוק כמו שלכפל יש קדימות על חיבור. בלי סוגריים, הביטוי <code>country = 'UK' OR country = 'Germany' AND is_active = 1</code> נקרא כ-<code>country = 'UK' OR (country = 'Germany' AND is_active = 1)</code> — כלומר כל לקוחות בריטניה היו נכנסים, גם לא פעילים.</p><p>עם הסוגריים במקום הנכון, קודם נבדקת שאלת המדינה, ורק מי שעבר אותה נבדק גם על הפעילות. חמישה לקוחות הם מבריטניה או מגרמניה, אחד מהם אינו פעיל, ולכן נשארות 4 שורות.</p><p>טעות נפוצה: להסתמך על סדר הקדימות מהזיכרון. גם כשהסוגריים מיותרים טכנית, כדאי לכתוב אותם — הם הופכים את הכוונה לברורה לכל מי שקורא את השאילתה.</p>",
  "checkNames": false,
  "id": 33
 },
 {
  "num": 34,
  "level": 2,
  "title": "הזמנות מיוני ואילך",
  "points": 10,
  "tags": [
   "WHERE",
   "תאריכים"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>הצג את <code>order_id</code> ואת <code>order_date</code> של ההזמנות שתאריכן הוא <code>2024-06-01</code> או מאוחר יותר.</p><p><b>הפלט הצפוי:</b></p><p>9 שורות, 2 עמודות.</p>",
  "hint": "התאריכים שמורים כטקסט בפורמט <code>YYYY-MM-DD</code>, ואפשר להשוות אותם עם <code>&gt;=</code> כמו מחרוזת רגילה.",
  "starter": "",
  "solution": "SELECT order_id, order_date FROM orders WHERE order_date >= '2024-06-01';",
  "explanation": "<p>ב-SQLite אין טיפוס תאריך נפרד, והתאריכים כאן שמורים כטקסט בפורמט <code>YYYY-MM-DD</code>. הפורמט הזה נבחר בכוונה: כשמשווים מחרוזות כאלה אלפביתית, הסדר יוצא בדיוק כמו הסדר הכרונולוגי.</p><p>לכן <code>order_date &gt;= '2024-06-01'</code> מחזיר את כל ההזמנות מהראשון ביוני ואילך — 9 הזמנות.</p><p>טעות נפוצה: לכתוב את התאריך בפורמט אחר, כמו <code>'01/06/2024'</code>. השוואה כזו לא תתאים לאף שורה, כי המחרוזות פשוט שונות.</p>",
  "checkNames": false,
  "id": 34
 },
 {
  "num": 35,
  "level": 2,
  "title": "לקוחות ותיקים",
  "points": 10,
  "tags": [
   "WHERE",
   "תאריכים"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את <code>name</code> ו-<code>signup_date</code> של הלקוחות שנרשמו <b>לפני</b> <code>2023-04-01</code>.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 2 עמודות.</p>",
  "hint": "\"לפני\" הוא <code>&lt;</code>, והתאריך נכתב כמחרוזת בגרשיים יחידים.",
  "starter": "",
  "solution": "SELECT name, signup_date FROM customers WHERE signup_date < '2023-04-01';",
  "explanation": "<p>ארבעה לקוחות נרשמו לפני אפריל 2023. השימוש ב-<code>&lt;</code> מוציא במפורש את התאריך עצמו, ולכן לקוח שנרשם ב-<code>2023-04-01</code> לא היה נכלל.</p><p>טריק שימושי: כדי לקבל \"כל מה שלפני חודש מסוים\" נוח להשוות לתאריך הראשון של אותו חודש עם <code>&lt;</code>, במקום לנסות לנחש מה היה היום האחרון של החודש הקודם.</p><p>טעות נפוצה: לשכוח את הגרשיים סביב התאריך. <code>signup_date &lt; 2023-04-01</code> בלי גרשיים ייחשב לחישוב חשבוני (2023 פחות 4 פחות 1) והתוצאה תהיה שגויה לגמרי.</p>",
  "checkNames": false,
  "id": 35
 },
 {
  "num": 36,
  "level": 2,
  "title": "לקוחות פעילים בלבד",
  "points": 10,
  "tags": [
   "WHERE",
   "דגל 0/1"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את <code>customer_id</code> ואת <code>name</code> של הלקוחות שהעמודה <code>is_active</code> שלהם שווה <code>1</code>.</p><p><b>הפלט הצפוי:</b></p><p>9 שורות, 2 עמודות.</p>",
  "hint": "העמודה מכילה מספרים 0 או 1, ולכן משווים אליה בלי גרשיים.",
  "starter": "",
  "solution": "SELECT customer_id, name FROM customers WHERE is_active = 1;",
  "explanation": "<p>במסדי נתונים רבים ערכי \"כן/לא\" נשמרים כמספר: <code>1</code> לאמת ו-<code>0</code> לשקר. כאן תשעה לקוחות פעילים ושלושה לא.</p><p>מכיוון שהעמודה מוגדרת <code>INTEGER</code>, ההשוואה נכתבת בלי גרשיים. גרשיים היו הופכים את הערך למחרוזת <code>'1'</code>, שהיא לא אותו טיפוס.</p><p>טעות נפוצה: לכתוב <code>WHERE is_active = true</code>. ב-SQLite הישן אין קבוע בוליאני מובנה בכל הגרסאות, והדרך הבטוחה היא להשוות ל-<code>1</code>.</p>",
  "checkNames": false,
  "id": 36
 },
 {
  "num": 37,
  "level": 2,
  "title": "מוצרי ריהוט",
  "points": 10,
  "tags": [
   "WHERE",
   "טקסט"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code> ו-<code>category</code> של המוצרים שהקטגוריה שלהם היא <code>Furniture</code>.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 2 עמודות.</p>",
  "hint": "סינון על עמודת טקסט: <code>=</code> ומחרוזת בגרשיים יחידים, בדיוק כפי שהיא כתובה בנתונים.",
  "starter": "",
  "solution": "SELECT name, category FROM products WHERE category = 'Furniture';",
  "explanation": "<p>בטבלת המוצרים יש ארבע קטגוריות: <code>Electronics</code>, <code>Furniture</code>, <code>Stationery</code> ו-<code>Accessories</code>. הסינון על <code>Furniture</code> מחזיר ארבעה מוצרים.</p><p>סינון על עמודת טקסט דורש התאמה מדויקת: אותו איות, אותה רישיות ובלי רווחים מיותרים בקצוות.</p><p>טעות נפוצה: לבלבל בין <code>=</code> ל-<code>LIKE</code>. <code>=</code> דורש התאמה מלאה, ואילו <code>LIKE</code> מאפשר תבניות עם <code>%</code>. כשמחפשים ערך מדויק, <code>=</code> הוא הנכון והמהיר יותר.</p>",
  "checkNames": false,
  "id": 37
 },
 {
  "num": 38,
  "level": 2,
  "title": "הזמנות ממתינות",
  "points": 10,
  "tags": [
   "WHERE",
   "status"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>הצג את <code>order_id</code>, <code>customer_id</code> ו-<code>total</code> של ההזמנות שהסטטוס שלהן הוא <code>pending</code>.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 3 עמודות.</p>",
  "hint": "עמודת <code>status</code> מכילה את הערכים <code>completed</code>, <code>pending</code> ו-<code>cancelled</code>.",
  "starter": "",
  "solution": "SELECT order_id, customer_id, total FROM orders WHERE status = 'pending';",
  "explanation": "<p>עמודת סטטוס עם קבוצה קטנה וקבועה של ערכים היא מהמקרים הנפוצים ביותר לסינון. כאן ארבע הזמנות ממתינות לטיפול.</p><p>הפלט כולל את מזהה הלקוח, כך שאפשר להבין למי שייכת כל הזמנה ממתינה, ואת הסכום, כדי לדעת כמה כסף \"תקוע\".</p><p>טעות נפוצה: לכתוב את הסטטוס באות גדולה, למשל <code>'Pending'</code>. הנתונים במסד כתובים באותיות קטנות, וההשוואה רגישה לרישיות, ולכן התוצאה תהיה ריקה.</p>",
  "checkNames": false,
  "id": 38
 },
 {
  "num": 39,
  "level": 2,
  "title": "אלקטרוניקה בזול",
  "points": 10,
  "tags": [
   "WHERE",
   "AND"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code> ו-<code>price</code> של המוצרים שהקטגוריה שלהם היא <code>Electronics</code> <b>וגם</b> המחיר שלהם קטן מ-<code>500</code>.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות.</p>",
  "hint": "תנאי אחד על עמודת טקסט ותנאי אחד על עמודה מספרית, מחוברים ב-<code>AND</code>.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE category = 'Electronics' AND price < 500;",
  "explanation": "<p>אין שום בעיה לשלב תנאים על עמודות מטיפוסים שונים. כאן תנאי אחד בודק טקסט והשני מספר, ורק שורה שעומדת בשניהם חוזרת: <code>Wireless Mouse</code>, <code>Mechanical Keyboard</code> ו-<code>USB Hub</code>.</p><p>מבין חמשת מוצרי האלקטרוניקה, שניים יקרים מ-500 ולכן נופלים. זה בדיוק ההיגיון של <code>AND</code>: כל תנאי נוסף יכול רק לצמצם את מספר השורות.</p><p>טעות נפוצה: לצפות ש-<code>AND</code> ירחיב את התוצאה כמו \"וגם תראה לי גם...\" בשפה יומיומית. ב-SQL <code>AND</code> תמיד מצמצם, ו-<code>OR</code> הוא זה שמרחיב.</p>",
  "checkNames": false,
  "id": 39
 },
 {
  "num": 40,
  "level": 2,
  "title": "שורות פריט בסכום גבוה",
  "points": 10,
  "tags": [
   "WHERE",
   "חישוב"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>הצג מטבלת <code>order_items</code> את <code>order_id</code>, את <code>product_id</code> ואת הסכום <code>quantity * unit_price</code> (בסדר הזה), עבור השורות שבהן הסכום הזה הוא <code>1000</code> או יותר.</p><p>שימו לב: התנאי נכתב על החישוב עצמו, לא על עמודה קיימת.</p><p><b>הפלט הצפוי:</b></p><p>8 שורות, 3 עמודות.</p>",
  "hint": "אפשר לכתוב ביטוי שלם בצד שמאל של ההשוואה ב-<code>WHERE</code>.",
  "starter": "",
  "solution": "SELECT order_id, product_id, quantity * unit_price FROM order_items WHERE quantity * unit_price >= 1000;",
  "explanation": "<p>ב-<code>WHERE</code> מותר להשוות לא רק עמודה אלא כל ביטוי. המסד מחשב את <code>quantity * unit_price</code> עבור כל שורה ואז בודק אם התוצאה מגיעה ל-1000. שמונה שורות פריט עומדות בתנאי.</p><p>שימו לב שהחישוב מופיע פעמיים: פעם ברשימת ה-<code>SELECT</code>, כדי להציג אותו, ופעם ב-<code>WHERE</code>, כדי לסנן לפיו. זו כפילות מכוונת ותקינה.</p><p>טעות נפוצה: לתת לחישוב כינוי עם <code>AS</code> ואז להשתמש בכינוי בתוך <code>WHERE</code>. זה לא עובד: <code>WHERE</code> מבוצע לפני שהכינויים של <code>SELECT</code> קיימים, ולכן צריך לחזור על הביטוי המלא.</p>",
  "checkNames": false,
  "id": 40
 },
 {
  "num": 41,
  "level": 3,
  "title": "מוצרים לפי סדר האלף-בית",
  "points": 10,
  "tags": [
   "ORDER BY",
   "מיון עולה"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>price</code> של כל המוצרים, וכן <b>מיין</b> את השורות לפי <code>name</code> בסדר <b>עולה</b> (א-ב, מ-A ל-Z).</p><p><b>הפלט הצפוי:</b></p><p>15 שורות, 2 עמודות, כשהשורה הראשונה היא <code>Backpack</code>.</p>",
  "hint": "הוסיפו <code>ORDER BY</code> ואחריו שם העמודה בסוף השאילתה. סדר עולה הוא ברירת המחדל.",
  "starter": "",
  "solution": "SELECT name, price FROM products ORDER BY name;",
  "explanation": "<p><code>ORDER BY name</code> מסדר את שורות התוצאה לפי הערך בעמודה <code>name</code>. כשלא כותבים כלום אחרי שם העמודה, המסד ממיין בסדר עולה, כלומר <code>ASC</code> — זו ברירת המחדל, ולכן <code>ORDER BY name</code> ו-<code>ORDER BY name ASC</code> זהים לחלוטין.</p><p>המיון קורה בסוף, אחרי שכבר הוחלט אילו שורות חוזרות. לכן <code>ORDER BY</code> נכתב תמיד בסוף השאילתה, אחרי <code>FROM</code> ואחרי <code>WHERE</code> אם יש כזה.</p><p>טעות נפוצה: להניח שבלי <code>ORDER BY</code> השורות חוזרות ממילא בסדר כלשהו הגיוני. מסד נתונים רשאי להחזיר שורות בכל סדר שנוח לו, ולכן אם הסדר חשוב לכם — חייבים לבקש אותו במפורש.</p>",
  "checkNames": false,
  "id": 41
 },
 {
  "num": 42,
  "level": 3,
  "title": "מהמוצר הזול ליקר",
  "points": 10,
  "tags": [
   "ORDER BY",
   "מספרים"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>price</code> של כל המוצרים, ומיין את השורות לפי <code>price</code> בסדר <b>עולה</b> — מהמחיר הנמוך לגבוה.</p><p><b>הפלט הצפוי:</b></p><p>15 שורות, 2 עמודות, כשהשורה הראשונה היא <code>Notebook A4</code> במחיר <code>15</code>.</p>",
  "hint": "אותו <code>ORDER BY</code> כמו בתרגיל הקודם, רק שהפעם ממיינים לפי עמודה מספרית.",
  "starter": "",
  "solution": "SELECT name, price FROM products ORDER BY price;",
  "explanation": "<p>מיון של עמודה מספרית עובד לפי הערך המספרי: <code>15</code> לפני <code>22</code> ולפני <code>4500</code>. זה נראה מובן מאליו, אבל הוא שונה ממיון טקסט: אם אותם מספרים היו שמורים כטקסט, הסדר היה לפי תו-תו, ואז <code>15</code> היה מגיע אחרי <code>1250</code>.</p><p>העמודה <code>price</code> מוגדרת בסכימה כ-<code>REAL</code>, כלומר מספר, ולכן המיון כאן הוא מיון מספרי אמיתי.</p><p>טעות נפוצה: לכתוב <code>ORDER BY 'price'</code> עם גרשיים. מחרוזת בגרשיים היא ערך קבוע ולא שם עמודה, וכל השורות מקבלות את אותו ערך מיון — כלומר המיון פשוט לא קורה.</p>",
  "checkNames": false,
  "id": 42
 },
 {
  "num": 43,
  "level": 3,
  "title": "שכר מהגבוה לנמוך",
  "points": 10,
  "tags": [
   "ORDER BY",
   "DESC"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>salary</code> של כל העובדים, ומיין אותם לפי <code>salary</code> בסדר <b>יורד</b> — מהשכר הגבוה לנמוך.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, 2 עמודות, כשבשורה הראשונה מופיעה <code>Rachel Adams</code>.</p>",
  "hint": "המילה <code>DESC</code> אחרי שם העמודה הופכת את כיוון המיון.",
  "starter": "",
  "solution": "SELECT name, salary FROM employees ORDER BY salary DESC;",
  "explanation": "<p><code>DESC</code> היא קיצור של descending, כלומר יורד. היא נכתבת אחרי שם העמודה שלפיה ממיינים ומשפיעה רק עליה.</p><p>מיון יורד הוא הדרך הרגילה לענות על שאלות מסוג הכי גדול, הכי יקר או הכי חדש: השורה שמעניינת אתכם עולה לראש הטבלה.</p><p>טעות נפוצה: לכתוב <code>ORDER DESC BY salary</code> או <code>DESC ORDER BY salary</code>. הסדר קבוע: קודם <code>ORDER BY</code>, אחר כך שם העמודה, ורק בסוף <code>ASC</code> או <code>DESC</code>.</p>",
  "checkNames": false,
  "id": 43
 },
 {
  "num": 44,
  "level": 3,
  "title": "הזמנות מהחדשה לישנה",
  "points": 10,
  "tags": [
   "ORDER BY",
   "תאריכים"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>הצג את <code>order_id</code> ואת <code>order_date</code> של כל ההזמנות, ומיין לפי <code>order_date</code> בסדר <b>יורד</b> — ההזמנה האחרונה בזמן ראשונה.</p><p><b>הפלט הצפוי:</b></p><p>25 שורות, 2 עמודות, כשהשורה הראשונה היא הזמנה <code>125</code> מ-<code>2024-09-23</code>.</p>",
  "hint": "התאריכים שמורים כטקסט בפורמט <code>YYYY-MM-DD</code>, ולכן אפשר למיין אותם ישירות עם <code>ORDER BY ... DESC</code>.",
  "starter": "",
  "solution": "SELECT order_id, order_date FROM orders ORDER BY order_date DESC;",
  "explanation": "<p>ב-SQLite אין טיפוס תאריך נפרד, והתאריכים כאן שמורים כטקסט בפורמט <code>YYYY-MM-DD</code>. הפורמט הזה נבחר בכוונה: מיון אלפביתי שלו נותן בדיוק את אותה תוצאה כמו מיון כרונולוגי, כי השנה נמצאת בהתחלה ולכל חלק יש מספר קבוע של ספרות.</p><p>לכן <code>ORDER BY order_date DESC</code> מחזיר את ההזמנות מהחדשה לישנה בלי שום המרה מיוחדת.</p><p>טעות נפוצה: לשמור תאריכים בפורמט כמו <code>10/01/2024</code> ואז לנסות למיין. במקרה כזה המיון יסדר לפי היום ולא לפי השנה, והתוצאה תהיה חסרת היגיון.</p>",
  "checkNames": false,
  "id": 44
 },
 {
  "num": 45,
  "level": 3,
  "title": "מיון לפי עמודה שאינה מוצגת",
  "points": 10,
  "tags": [
   "ORDER BY",
   "עמודה נסתרת"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג <b>רק</b> את העמודה <code>name</code> מטבלת <code>products</code>, אבל מיין את השורות לפי <code>price</code> בסדר <b>יורד</b>.</p><p>עמודת המחיר לא אמורה להופיע בפלט — היא משמשת רק למיון.</p><p><b>הפלט הצפוי:</b></p><p>15 שורות, עמודה אחת, כשהשורה הראשונה היא <code>Laptop Pro</code>.</p>",
  "hint": "מותר למיין לפי עמודה שלא נבחרה ב-<code>SELECT</code>, כל עוד היא קיימת בטבלה שב-<code>FROM</code>.",
  "starter": "",
  "solution": "SELECT name FROM products ORDER BY price DESC;",
  "explanation": "<p>המסד קורא קודם את כל השורות מהטבלה, ממיין אותן, ורק בסוף מחליט אילו עמודות להציג. לכן אפשר למיין לפי <code>price</code> גם כשהעמודה הזו לא נמצאת ברשימת ה-<code>SELECT</code>.</p><p>התוצאה היא רשימת שמות מסודרת מהיקר לזול, בלי לחשוף את המחירים עצמם — דפוס נפוץ כשרוצים דירוג בלי להציג את הנתון שעל פיו דירגו.</p><p>טעות נפוצה: להניח שאפשר למיין רק לפי מה שמוצג. זה נכון בשאילתות עם <code>DISTINCT</code> או <code>GROUP BY</code>, שם המיון מוגבל למה שנשאר בתוצאה, אבל בשאילתה רגילה כמו זו אין מגבלה כזו.</p>",
  "checkNames": false,
  "id": 45
 },
 {
  "num": 46,
  "level": 3,
  "title": "לפי מחלקה ואז לפי שכר",
  "points": 10,
  "tags": [
   "ORDER BY",
   "שתי עמודות"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>הצג את <code>name</code>, <code>department</code> ו-<code>salary</code> של כל העובדים.</p><p>מיין קודם לפי <code>department</code> בסדר <b>עולה</b>, ובתוך כל מחלקה מיין לפי <code>salary</code> בסדר <b>יורד</b>.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, 3 עמודות, כשהמחלקה הראשונה היא <code>IT</code>.</p>",
  "hint": "אפשר לרשום כמה עמודות אחרי <code>ORDER BY</code>, מופרדות בפסיק, ולכל אחת כיוון משלה.",
  "starter": "",
  "solution": "SELECT name, department, salary FROM employees ORDER BY department, salary DESC;",
  "explanation": "<p>כשיש כמה עמודות מיון, המסד ממיין קודם לפי הראשונה. רק כשלשתי שורות יש אותו ערך בעמודה הראשונה הוא פונה לעמודה השנייה כדי להכריע ביניהן. כאן זה אומר: קודם כל המחלקות בסדר אלפביתי, ובתוך כל מחלקה העובדים מהמשכורת הגבוהה לנמוכה.</p><p>הכיוון נקבע לכל עמודה בנפרד. <code>ORDER BY department, salary DESC</code> ממיין את <code>department</code> בסדר עולה (ברירת מחדל) ואת <code>salary</code> בסדר יורד.</p><p>טעות נפוצה: לחשוב ש-<code>DESC</code> בסוף חל על כל העמודות שברשימה. הוא חל רק על העמודה שלפניו, ואם רוצים ששתיהן יהיו יורדות צריך לכתוב <code>DESC</code> אחרי כל אחת.</p>",
  "checkNames": false,
  "id": 46
 },
 {
  "num": 47,
  "level": 3,
  "title": "לפי מדינה ואז לפי שם",
  "points": 10,
  "tags": [
   "ORDER BY",
   "שתי עמודות"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>country</code> של כל הלקוחות, ומיין לפי <code>country</code> בסדר עולה, ובתוך כל מדינה לפי <code>name</code> בסדר עולה.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, 2 עמודות, כשהמדינה הראשונה היא <code>Germany</code>.</p>",
  "hint": "שתי עמודות אחרי <code>ORDER BY</code>, מופרדות בפסיק, שתיהן בסדר עולה.",
  "starter": "",
  "solution": "SELECT name, country FROM customers ORDER BY country, name;",
  "explanation": "<p>המיון הכפול יוצר קיבוץ ויזואלי: כל הלקוחות של אותה מדינה מופיעים ברצף, ובתוך הרצף השמות מסודרים אלפבית. שימו לב שאין כאן <code>GROUP BY</code> — אף שורה לא מתאחדת עם אחרת, הן רק מסודרות זו ליד זו.</p><p>אפשר לחשוב על העמודה השנייה כשובר שוויון: היא נכנסת לפעולה רק כשהמדינה זהה, למשל בין חמשת הלקוחות מ-<code>Israel</code>.</p><p>טעות נפוצה: להסתפק ב-<code>ORDER BY country</code> ולצפות שגם השמות יסתדרו. בתוך אותה מדינה הסדר יהיה שרירותי לחלוטין כל עוד לא ביקשתם עמודת מיון נוספת.</p>",
  "checkNames": false,
  "id": 47
 },
 {
  "num": 48,
  "level": 3,
  "title": "שמות מוצרים בסדר הפוך",
  "points": 10,
  "tags": [
   "ORDER BY",
   "טקסט"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>category</code> של כל המוצרים, ומיין לפי <code>name</code> בסדר <b>יורד</b> — מ-Z ל-A.</p><p><b>הפלט הצפוי:</b></p><p>15 שורות, 2 עמודות, כשהשורה הראשונה היא <code>Wireless Mouse</code>.</p>",
  "hint": "<code>DESC</code> עובד גם על עמודות טקסט, לא רק על מספרים.",
  "starter": "",
  "solution": "SELECT name, category FROM products ORDER BY name DESC;",
  "explanation": "<p>מיון טקסט משווה תו מול תו לפי קוד התו. לכן <code>Wireless Mouse</code> לפני <code>Water Bottle</code>: שני השמות מתחילים ב-<code>W</code>, וההכרעה נופלת על התו השני, שבו <code>i</code> גדול מ-<code>a</code>. ב-<code>DESC</code> הגדול מופיע ראשון.</p><p>בהשוואת הטקסט הזו אותיות גדולות קטנות מאותיות קטנות, ולכן שם שמתחיל באות גדולה יופיע לפני שם שמתחיל באות קטנה. בטבלה הזו כל השמות מתחילים באות גדולה, ולכן הנקודה לא משפיעה על התוצאה.</p><p>טעות נפוצה: לצפות ממיון טקסט להתנהג כמו מיון מספרי כשיש ספרות בתוך המחרוזת. הערך <code>Monitor 27</code> ממוין לפי התווים שלו, ואילו היו שני מוצרים בשם <code>Monitor 9</code> ו-<code>Monitor 27</code>, ה-<code>9</code> היה מגיע אחרי ה-<code>27</code>.</p>",
  "checkNames": false,
  "id": 48
 },
 {
  "num": 49,
  "level": 3,
  "title": "עובדים לפי ותק",
  "points": 10,
  "tags": [
   "ORDER BY",
   "תאריכים"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>hire_date</code> של כל העובדים, ומיין לפי <code>hire_date</code> בסדר <b>עולה</b> — הוותיק ביותר ראשון.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, 2 עמודות, כשהשורה הראשונה היא <code>Rachel Adams</code> מ-<code>2019-03-01</code>.</p>",
  "hint": "מיון עולה על עמודת תאריך טקסטואלית בפורמט <code>YYYY-MM-DD</code> נותן סדר כרונולוגי.",
  "starter": "",
  "solution": "SELECT name, hire_date FROM employees ORDER BY hire_date;",
  "explanation": "<p>ותק הוא בסך הכל תאריך קליטה מוקדם, ולכן מיון עולה של <code>hire_date</code> מסדר את העובדים מהוותיק לחדש. אין צורך בשום חישוב של מספר שנים.</p><p>הסדר שמתקבל שונה לגמרי מסדר ה-<code>employee_id</code>, אף שבמקרים רבים נדמה שמזהה נמוך מעיד על ותק. אלה שני נתונים נפרדים, וכדאי למיין לפי מה שבאמת נשאלתם עליו.</p><p>טעות נפוצה: לחשוב שהוותיק ביותר דורש <code>DESC</code> כי הוא הכי גדול. הוותיק ביותר הוא בעל התאריך <b>הקטן</b> ביותר, ולכן דווקא מיון עולה מציב אותו בראש.</p>",
  "checkNames": false,
  "id": 49
 },
 {
  "num": 50,
  "level": 3,
  "title": "מיון לפי שווי המלאי",
  "points": 10,
  "tags": [
   "ORDER BY",
   "ביטוי מחושב"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג שתי עמודות: <code>name</code>, ואחריה את שווי המלאי של המוצר, כלומר <code>price * stock</code>.</p><p>מיין את השורות לפי שווי המלאי בסדר <b>יורד</b>.</p><p><b>הפלט הצפוי:</b></p><p>15 שורות, 2 עמודות, כשהשורה הראשונה היא <code>Laptop Pro</code> עם <code>54000</code>.</p>",
  "hint": "אפשר לכתוב את הביטוי <code>price * stock</code> גם אחרי <code>ORDER BY</code>, בדיוק כמו ב-<code>SELECT</code>.",
  "starter": "",
  "solution": "SELECT name, price * stock FROM products ORDER BY price * stock DESC;",
  "explanation": "<p>אחרי <code>ORDER BY</code> אפשר לכתוב לא רק שם עמודה אלא כל ביטוי חישובי. המסד מחשב את <code>price * stock</code> לכל שורה ואז ממיין לפי התוצאה, בלי שהחישוב הזה חייב להופיע בפלט.</p><p>כאן בחרנו להציג את הביטוי וגם למיין לפיו, ולכן הוא מופיע פעמיים. זו כפילות תקינה ומקובלת בשאילתות פשוטות.</p><p>טעות נפוצה: למיין לפי <code>price</code> בלבד ולהניח שזה אותו דבר. המוצר היקר ביותר אינו בהכרח בעל שווי המלאי הגבוה ביותר — <code>Pen Set</code> עולה 45 בלבד, אבל 300 יחידות במלאי מקפיצות אותו גבוה ברשימה.</p>",
  "checkNames": false,
  "id": 50
 },
 {
  "num": 51,
  "level": 3,
  "title": "שלושה מוצרי אלקטרוניקה",
  "points": 10,
  "tags": [
   "LIMIT",
   "WHERE",
   "ORDER BY"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>price</code> של מוצרים מהקטגוריה <code>Electronics</code>, אך <b>הגבילו</b> את הפלט לשלוש שורות בלבד.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות.</p><p><b>חשוב:</b> מיין לפי <code>product_id</code> בסדר עולה, והצג את שלוש השורות הראשונות. בלי מיון מפורש, בסיס הנתונים לא מתחייב לאילו שורות יחזרו.</p>",
  "hint": "<code>LIMIT</code> נכתב בסוף, אחרי ה-<code>WHERE</code>. כדי שהתוצאה תהיה קבועה, יש להוסיף <code>ORDER BY</code> לפני <code>LIMIT</code>.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE category = 'Electronics' ORDER BY product_id LIMIT 3;",
  "explanation": "<p>סדר הכתיבה בשאילתה הוא <code>SELECT</code>, <code>FROM</code>, <code>WHERE</code> ואז <code>LIMIT</code>, וזה גם סדר הפעולה: קודם מסננים את חמשת מוצרי האלקטרוניקה, ורק מהתוצאה המסוננת נחתכות שלוש שורות.</p><p>לכן <code>LIMIT</code> לעולם לא יכול להחזיר שורה שלא עברה את ה-<code>WHERE</code>, ואי אפשר לקבל כאן מוצר מקטגוריה אחרת.</p><p>טעות נפוצה: לחשוב ש-<code>LIMIT 3</code> מביא את שלושת המוצרים הזולים או היקרים. בלי <code>ORDER BY</code> אלו פשוט שלוש שורות מתוך הקבוצה המסוננת, בסדר שהמסד בחר.</p>",
  "checkNames": false,
  "id": 51
 },
 {
  "num": 52,
  "level": 3,
  "title": "דילוג על חמש השורות הראשונות",
  "points": 10,
  "tags": [
   "LIMIT",
   "OFFSET",
   "ORDER BY"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>product_id</code> ואת <code>name</code> מטבלת <code>products</code>, אבל <b>דלגו</b> על חמש השורות הראשונות והחזירו את חמש השורות שאחריהן.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות, שמתחילות במוצר <code>6</code>.</p><p><b>חשוב:</b> מיין לפי <code>product_id</code> בסדר עולה, דלג על חמש השורות הראשונות והצג את החמש הבאות. בלי מיון מפורש, בסיס הנתונים לא מתחייב לאילו שורות יחזרו.</p>",
  "hint": "<code>LIMIT 5 OFFSET 5</code> — קודם כמה שורות מחזירים, אחר כך על כמה מדלגים. כדי שהתוצאה תהיה קבועה, יש להוסיף <code>ORDER BY</code> לפני <code>LIMIT</code>.",
  "starter": "",
  "solution": "SELECT product_id, name FROM products ORDER BY product_id LIMIT 5 OFFSET 5;",
  "explanation": "<p><code>OFFSET</code> אומר למסד כמה שורות לזרוק מתחילת התוצאה לפני שהוא מתחיל לספור את ה-<code>LIMIT</code>. <code>LIMIT 5 OFFSET 5</code> פירושו: התעלם מהשורות 1 עד 5 והחזר את השורות 6 עד 10.</p><p>זהו המנגנון שמאחורי חלוקה לעמודים באתרים: עמוד ראשון הוא <code>LIMIT 5 OFFSET 0</code>, עמוד שני <code>LIMIT 5 OFFSET 5</code> וכן הלאה.</p><p>טעות נפוצה: לכתוב <code>LIMIT 5, 5</code> בסגנון MySQL. ב-SQLite התחביר הוא <code>LIMIT ... OFFSET ...</code>, וגם צריך לזכור ש-<code>OFFSET</code> לבדו, בלי <code>LIMIT</code>, אינו תחביר חוקי.</p>",
  "checkNames": false,
  "id": 52
 },
 {
  "num": 53,
  "level": 3,
  "title": "העמוד השני של היקרים",
  "points": 10,
  "tags": [
   "ORDER BY",
   "OFFSET"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מיין את המוצרים לפי <code>price</code> בסדר <b>יורד</b>, דלג על שלושת היקרים ביותר, והצג את שלושת הבאים אחריהם.</p><p>הצג את העמודות <code>name</code> ו-<code>price</code>.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות, כשהשורה הראשונה היא <code>Office Chair</code>.</p>",
  "hint": "שלבו <code>ORDER BY ... DESC</code> עם <code>LIMIT 3 OFFSET 3</code>.",
  "starter": "",
  "solution": "SELECT name, price FROM products ORDER BY price DESC LIMIT 3 OFFSET 3;",
  "explanation": "<p>כאן שלושת החלקים עובדים יחד: <code>ORDER BY price DESC</code> קובע את הדירוג, <code>OFFSET 3</code> מדלג על המקומות 1 עד 3, ו-<code>LIMIT 3</code> לוקח את המקומות 4 עד 6.</p><p>רק בשילוב עם <code>ORDER BY</code> יש ל-<code>OFFSET</code> משמעות יציבה. בלי מיון, המסד לא מתחייב איזו שורה נחשבת ראשונה, ולכן גם לא ברור על מה בדיוק דילגתם.</p><p>טעות נפוצה: להחליף את סדר המילים ולכתוב <code>LIMIT 3 OFFSET 3 ORDER BY price DESC</code>. <code>ORDER BY</code> חייב לבוא לפני <code>LIMIT</code>, אחרת מתקבלת שגיאת תחביר.</p>",
  "checkNames": false,
  "id": 53
 },
 {
  "num": 54,
  "level": 3,
  "title": "שלושת המוצרים היקרים",
  "points": 10,
  "tags": [
   "ORDER BY",
   "LIMIT"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>price</code> של <b>שלושת</b> המוצרים היקרים ביותר, מהיקר לזול.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות, כשהראשונה היא <code>Laptop Pro</code>.</p>",
  "hint": "קודם ממיינים בסדר יורד, ואז חותכים עם <code>LIMIT 3</code>.",
  "starter": "",
  "solution": "SELECT name, price FROM products ORDER BY price DESC LIMIT 3;",
  "explanation": "<p>הצירוף <code>ORDER BY ... DESC</code> יחד עם <code>LIMIT n</code> הוא המתכון הסטנדרטי לשאלות מסוג הכי גדולים. המיון מביא את הערכים הגבוהים לראש, וה-<code>LIMIT</code> חותך אחרי מספר השורות שביקשתם.</p><p>סדר הביצוע חשוב: המסד ממיין את כל 15 המוצרים ורק אז לוקח שלוש שורות, ולכן התוצאה היא באמת שלושת היקרים בטבלה כולה.</p><p>טעות נפוצה: לנסות <code>SELECT TOP 3</code> כמו ב-SQL Server. ב-SQLite אין <code>TOP</code>, והדרך היחידה היא <code>LIMIT</code> בסוף השאילתה.</p>",
  "checkNames": false,
  "id": 54
 },
 {
  "num": 55,
  "level": 3,
  "title": "שלוש ההזמנות הקטנות",
  "points": 10,
  "tags": [
   "ORDER BY",
   "LIMIT"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>הצג את <code>order_id</code> ואת <code>total</code> של <b>שלוש</b> ההזמנות בעלות הסכום הנמוך ביותר, ומיין אותן לפי <code>total</code> בסדר עולה — מהנמוך לגבוה.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות, כשהראשונה היא הזמנה <code>112</code> בסכום <code>75</code>.</p>",
  "hint": "מיון עולה מביא את הקטנים לראש, ואז <code>LIMIT 3</code>.",
  "starter": "",
  "solution": "SELECT order_id, total FROM orders ORDER BY total LIMIT 3;",
  "explanation": "<p>כדי לקבל את הקטנים ביותר ממיינים בסדר עולה ולוקחים את השורות הראשונות. זו אותה טכניקה בדיוק כמו בתרגיל הקודם, רק בכיוון ההפוך.</p><p>שימו לב שאין כאן שום <code>WHERE</code>: לא סיננו הזמנות, רק סידרנו אותן וחתכנו. גם הזמנות שבוטלו נכללות, כי לא ביקשנו להוציא אותן.</p><p>טעות נפוצה: לכתוב <code>ORDER BY total DESC LIMIT 3</code> מתוך הרגל. כשמחפשים את הנמוך ביותר צריך מיון עולה — כלומר בלי <code>DESC</code>, או עם <code>ASC</code> מפורש.</p>",
  "checkNames": false,
  "id": 55
 },
 {
  "num": 56,
  "level": 3,
  "title": "חמשת השכר הגבוהים",
  "points": 10,
  "tags": [
   "ORDER BY",
   "LIMIT"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>salary</code> של <b>חמשת</b> העובדים בעלי השכר הגבוה ביותר, ומיין אותם לפי <code>salary</code> בסדר יורד — מהגבוה לנמוך.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות, כשהאחרונה היא <code>David Katz</code>.</p>",
  "hint": "<code>ORDER BY salary DESC</code> ואחריו <code>LIMIT 5</code>.",
  "starter": "",
  "solution": "SELECT name, salary FROM employees ORDER BY salary DESC LIMIT 5;",
  "explanation": "<p>שאילתת חמשת המובילים בנויה תמיד מאותם שני חלקים: מיון יורד לפי המדד שמעניין אתכם, ואחריו <code>LIMIT</code> עם מספר השורות הרצוי.</p><p>מכיוון שבטבלה הזו אין שני עובדים עם אותו שכר, התוצאה חד משמעית. אילו היו שניים שווים במקום החמישי, <code>LIMIT 5</code> היה בוחר רק אחד מהם באופן שרירותי — נקודה שכדאי לזכור בטבלאות אמיתיות.</p><p>טעות נפוצה: להשתמש ב-<code>MAX(salary)</code> כדי לקבל רשימה של הגבוהים. <code>MAX</code> מחזיר מספר בודד ולא חמש שורות עם שמות; לרשימה מדורגת צריך <code>ORDER BY</code> עם <code>LIMIT</code>.</p>",
  "checkNames": false,
  "id": 56
 },
 {
  "num": 57,
  "level": 3,
  "title": "רשימת המדינות",
  "points": 10,
  "tags": [
   "DISTINCT"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את רשימת המדינות שמופיעות בטבלת <code>customers</code>, כשכל מדינה מופיעה <b>פעם אחת בלבד</b>.</p><p>הצג את העמודה <code>country</code> בלבד, ואל תמיינו.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, עמודה אחת.</p>",
  "hint": "המילה <code>DISTINCT</code> באה מיד אחרי <code>SELECT</code>.",
  "starter": "",
  "solution": "SELECT DISTINCT country FROM customers;",
  "explanation": "<p><code>DISTINCT</code> מסלק שורות כפולות מהתוצאה. בטבלה יש 12 לקוחות, אבל רק חמישה ערכי מדינה שונים, ולכן חוזרות חמש שורות.</p><p>חשוב להבין ש-<code>DISTINCT</code> אינו פונקציה של עמודה אלא מילה שחלה על כל שורת התוצאה. הוא נכתב פעם אחת מיד אחרי <code>SELECT</code>, ולא לפני כל עמודה בנפרד.</p><p>טעות נפוצה: לכתוב <code>SELECT DISTINCT(country), name</code> ולחשוב שהייחודיות חלה רק על המדינה. הסוגריים כאן חסרי משמעות, והשורה כולה — כולל <code>name</code> — היא זו שנבדקת לכפילות.</p>",
  "checkNames": false,
  "id": 57
 },
 {
  "num": 58,
  "level": 3,
  "title": "ערים ייחודיות ממוינות",
  "points": 10,
  "tags": [
   "DISTINCT",
   "ORDER BY"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את רשימת הערים מטבלת <code>customers</code> ללא כפילויות, ומיין אותן לפי <code>city</code> בסדר <b>עולה</b>.</p><p>הצג את העמודה <code>city</code> בלבד. שימו לב שערך <code>NULL</code> נחשב אף הוא לערך אחד ברשימה.</p><p><b>הפלט הצפוי:</b></p><p>10 שורות, עמודה אחת, כשבשורה הראשונה מופיע <code>NULL</code>.</p>",
  "hint": "אפשר לשלב <code>DISTINCT</code> עם <code>ORDER BY</code> באותה שאילתה; ה-<code>ORDER BY</code> בסוף.",
  "starter": "",
  "solution": "SELECT DISTINCT city FROM customers ORDER BY city;",
  "explanation": "<p>המסד מסלק קודם את הכפילויות ורק אז ממיין את מה שנשאר. <code>Tel Aviv</code> ו-<code>London</code> מופיעים פעמיים בטבלה ומצטמצמים לשורה אחת כל אחד, ולכן נשארות עשר שורות בלבד.</p><p><code>DISTINCT</code> מתייחס ל-<code>NULL</code> כאל ערך לכל דבר לצורך השוואת כפילויות: כל ערכי ה-<code>NULL</code> מתאחדים לשורה אחת, והיא נספרת בתוצאה. במיון של SQLite ערך <code>NULL</code> נחשב לקטן מכל ערך אחר, ולכן הוא מופיע ראשון בסדר עולה.</p><p>טעות נפוצה: לצפות ש-<code>DISTINCT</code> יסתיר את ה-<code>NULL</code>. אם אתם רוצים רשימת ערים אמיתית בלבד, צריך להוסיף במפורש <code>WHERE city IS NOT NULL</code>.</p>",
  "checkNames": false,
  "id": 58
 },
 {
  "num": 59,
  "level": 3,
  "title": "צירופי מדינה ופעילות",
  "points": 10,
  "tags": [
   "DISTINCT",
   "שתי עמודות"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את כל <b>צירופי</b> הערכים השונים של <code>country</code> ו-<code>is_active</code> שמופיעים בטבלת <code>customers</code>, בלי כפילויות ובסדר הזה.</p><p>אין למיין.</p><p><b>הפלט הצפוי:</b></p><p>7 שורות, 2 עמודות.</p>",
  "hint": "<code>DISTINCT</code> אחד בתחילת ה-<code>SELECT</code> חל על צירוף כל העמודות שברשימה.",
  "starter": "",
  "solution": "SELECT DISTINCT country, is_active FROM customers;",
  "explanation": "<p>כששתי עמודות מופיעות אחרי <code>DISTINCT</code>, המסד בודק כפילות על <b>הצירוף</b> ולא על כל עמודה בנפרד. <code>Israel</code> מופיעה בתוצאה פעמיים — פעם עם <code>1</code> ופעם עם <code>0</code> — כי אלה שני צירופים שונים.</p><p>זו דרך מהירה לענות על שאלות כמו אילו שילובים בכלל קיימים בנתונים: 12 השורות מצטמצמות לשבעה צירופים.</p><p>טעות נפוצה: לצפות לקבל חמש שורות, אחת לכל מדינה. מספר השורות של <code>DISTINCT</code> על שתי עמודות תמיד גדול או שווה למספר השורות של <code>DISTINCT</code> על אחת מהן.</p>",
  "checkNames": false,
  "id": 59
 },
 {
  "num": 60,
  "level": 3,
  "title": "כמה קטגוריות שונות",
  "points": 10,
  "tags": [
   "DISTINCT",
   "COUNT"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>החזר מספר בודד: כמה קטגוריות <b>שונות</b> קיימות בטבלת <code>products</code>.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, והערך בה הוא <code>4</code>.</p>",
  "hint": "אפשר לכתוב <code>DISTINCT</code> בתוך <code>COUNT</code>: <code>COUNT(DISTINCT ...)</code>.",
  "starter": "",
  "solution": "SELECT COUNT(DISTINCT category) FROM products;",
  "explanation": "<p><code>COUNT(DISTINCT category)</code> סופר כמה ערכים שונים יש בעמודה, ולא כמה שורות. בטבלה 15 מוצרים, אבל רק ארבע קטגוריות: <code>Electronics</code>, <code>Furniture</code>, <code>Stationery</code> ו-<code>Accessories</code>.</p><p>אפשר לחשוב על זה כעל שני שלבים: קודם רשימת הקטגוריות הייחודיות, ואז ספירה שלהן. ההבדל מ-<code>SELECT DISTINCT category</code> הוא שכאן מקבלים מספר אחד במקום רשימה.</p><p>טעות נפוצה: לכתוב <code>COUNT(*)</code> ולקבל 15, או לנסות <code>DISTINCT COUNT(category)</code>. המילה <code>DISTINCT</code> חייבת להיות בתוך הסוגריים, ממש לפני שם העמודה שנספרת.</p>",
  "checkNames": false,
  "id": 60
 },
 {
  "num": 61,
  "level": 4,
  "title": "לקוחות משתי מדינות",
  "points": 10,
  "tags": [
   "IN",
   "טקסט"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>country</code> של הלקוחות שהמדינה שלהם היא <code>UK</code> או <code>Germany</code>, בעזרת האופרטור <code>IN</code>.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות.</p>",
  "hint": "<code>WHERE country IN ('UK', 'Germany')</code> — הערכים בתוך סוגריים, מופרדים בפסיק.",
  "starter": "",
  "solution": "SELECT name, country FROM customers WHERE country IN ('UK', 'Germany');",
  "explanation": "<p><code>IN</code> בודק אם ערך העמודה נמצא ברשימת ערכים נתונה. הוא שקול בדיוק ל-<code>country = 'UK' OR country = 'Germany'</code>, אבל קצר וקריא יותר, במיוחד כשהרשימה ארוכה.</p><p>ערכי הטקסט חייבים להיות בגרשיים בודדים, והם רגישים לאותיות גדולות וקטנות: <code>'UK'</code> לא יתאים לערך <code>'uk'</code>.</p><p>טעות נפוצה: לכתוב את הרשימה כמחרוזת אחת, למשל <code>IN ('UK, Germany')</code>. זו רשימה עם איבר יחיד שהוא הטקסט <code>UK, Germany</code>, ואף שורה לא תתאים לו.</p>",
  "checkNames": false,
  "id": 61
 },
 {
  "num": 62,
  "level": 4,
  "title": "הזמנות של שלושה לקוחות",
  "points": 10,
  "tags": [
   "IN",
   "מספרים"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>הצג את <code>order_id</code>, <code>customer_id</code> ו-<code>total</code> של ההזמנות ששייכות ללקוחות <code>1</code>, <code>5</code> או <code>9</code>.</p><p><b>הפלט הצפוי:</b></p><p>10 שורות, 3 עמודות.</p>",
  "hint": "<code>IN</code> עובד גם על מספרים, ואז אין צורך בגרשיים.",
  "starter": "",
  "solution": "SELECT order_id, customer_id, total FROM orders WHERE customer_id IN (1, 5, 9);",
  "explanation": "<p>ברשימת <code>IN</code> של מספרים כותבים את הערכים בלי גרשיים: <code>IN (1, 5, 9)</code>. גרשיים היו הופכים אותם למחרוזות, ואף שבמקרים רבים SQLite יסתדר עם זה, זו כתיבה מבלבלת שעדיף להימנע ממנה.</p><p>שלושת הלקוחות האלה ביצעו יחד עשר הזמנות, ולכן חוזרות עשר שורות — <code>IN</code> אינו מגביל שורה אחת לכל ערך ברשימה.</p><p>טעות נפוצה: לחשוב שסדר המספרים ברשימה משפיע על סדר התוצאות. הרשימה היא רק תנאי סינון; בלי <code>ORDER BY</code> הסדר נקבע על ידי המסד.</p>",
  "checkNames": false,
  "id": 62
 },
 {
  "num": 63,
  "level": 4,
  "title": "מוצרים משאר הקטגוריות",
  "points": 10,
  "tags": [
   "NOT IN"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>category</code> של המוצרים שאינם שייכים לקטגוריות <code>Electronics</code> ו-<code>Furniture</code>.</p><p><b>הפלט הצפוי:</b></p><p>6 שורות, 2 עמודות.</p>",
  "hint": "<code>NOT IN</code> הוא ההיפוך של <code>IN</code> — הוא מחזיר את מה שלא ברשימה.",
  "starter": "",
  "solution": "SELECT name, category FROM products WHERE category NOT IN ('Electronics', 'Furniture');",
  "explanation": "<p><code>NOT IN</code> מחזיר את השורות שהערך שלהן <b>אינו</b> מופיע ברשימה. מתוך 15 המוצרים, תשעה שייכים לשתי הקטגוריות שברשימה, ולכן נשארות שש שורות מהקטגוריות <code>Stationery</code> ו-<code>Accessories</code>.</p><p>אפשר לכתוב את אותו תנאי גם כ-<code>category != 'Electronics' AND category != 'Furniture'</code>. שימו לב שכאן חייבים <code>AND</code> ולא <code>OR</code>: תנאי עם <code>OR</code> היה מתקיים עבור כל שורה בעולם.</p><p>טעות נפוצה: להשתמש ב-<code>NOT IN</code> על עמודה שעשויה להכיל <code>NULL</code>. אם אחד הערכים ברשימה או בעמודה הוא <code>NULL</code>, התוצאה עלולה להיות ריקה באופן מפתיע, כי השוואה ל-<code>NULL</code> אינה מחזירה אמת.</p>",
  "checkNames": false,
  "id": 63
 },
 {
  "num": 64,
  "level": 4,
  "title": "הזמנות של יתר הלקוחות",
  "points": 10,
  "tags": [
   "NOT IN",
   "מספרים"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>הצג את <code>order_id</code> ואת <code>customer_id</code> של כל ההזמנות <b>שאינן</b> של הלקוחות <code>1</code>, <code>2</code> ו-<code>4</code>.</p><p><b>הפלט הצפוי:</b></p><p>15 שורות, 2 עמודות.</p>",
  "hint": "רשימת מספרים אחרי <code>NOT IN</code>, בלי גרשיים.",
  "starter": "",
  "solution": "SELECT order_id, customer_id FROM orders WHERE customer_id NOT IN (1, 2, 4);",
  "explanation": "<p>שלושת הלקוחות שברשימה ביצעו יחד עשר הזמנות, ולכן מתוך 25 ההזמנות נשארות 15. זו דרך נוחה להוציא קבוצה קטנה של ערכים בלי לכתוב שרשרת ארוכה של <code>!=</code>.</p><p>אפשר גם לכתוב <code>WHERE NOT customer_id IN (1, 2, 4)</code> — המשמעות זהה, ורק מיקום המילה <code>NOT</code> משתנה.</p><p>טעות נפוצה: לצפות שהתוצאה תכלול שורות עבור לקוחות שאין להם הזמנות כלל. השאילתה רצה על טבלת <code>orders</code> בלבד, ולקוח בלי הזמנה פשוט לא מופיע בה.</p>",
  "checkNames": false,
  "id": 64
 },
 {
  "num": 65,
  "level": 4,
  "title": "טווח מחירים עם BETWEEN",
  "points": 10,
  "tags": [
   "BETWEEN",
   "מספרים"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>price</code> של המוצרים שמחירם בין <code>100</code> ל-<code>500</code>, כולל שני הקצוות, בעזרת <code>BETWEEN</code>.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות.</p>",
  "hint": "<code>WHERE price BETWEEN 100 AND 500</code> — קודם הערך הקטן ואז הגדול.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE price BETWEEN 100 AND 500;",
  "explanation": "<p><code>BETWEEN a AND b</code> שקול בדיוק ל-<code>price >= a AND price <= b</code>. הטווח <b>כולל</b> את שני הקצוות, ולכן מוצר שמחירו בדיוק <code>100</code> או בדיוק <code>500</code> ייכלל בתוצאה.</p><p>המילה <code>AND</code> שבתוך <code>BETWEEN</code> אינה אופרטור לוגי רגיל אלא חלק מהתחביר של הביטוי, ולכן לא סופרים אותה כתנאי נוסף.</p><p>טעות נפוצה: להפוך את סדר הערכים ולכתוב <code>BETWEEN 500 AND 100</code>. במקרה כזה התנאי אומר גדול מ-500 וגם קטן מ-100, ולכן חוזרות אפס שורות בלי שום הודעת שגיאה.</p>",
  "checkNames": false,
  "id": 65
 },
 {
  "num": 66,
  "level": 4,
  "title": "טווח שכר",
  "points": 10,
  "tags": [
   "BETWEEN",
   "מספרים"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>salary</code> של העובדים ששכרם בטווח שבין <code>15000</code> ל-<code>20000</code> כולל.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות.</p>",
  "hint": "<code>BETWEEN</code> על עמודת <code>salary</code>.",
  "starter": "",
  "solution": "SELECT name, salary FROM employees WHERE salary BETWEEN 15000 AND 20000;",
  "explanation": "<p>חמישה עובדים נמצאים בטווח הזה. שימו לב מי <b>לא</b> נכנס: <code>Roni Shapira</code> עם 20500 גבוה מדי, ו-<code>Nadav Sela</code> עם 14000 נמוך מדי.</p><p>כשמתארים טווח למשתמש כדאי תמיד להבהיר אם הקצוות נכללים. ב-SQL, <code>BETWEEN</code> תמיד כולל אותם, ואם רוצים טווח פתוח צריך לכתוב את התנאים במפורש עם <code>&gt;</code> ו-<code>&lt;</code>.</p><p>טעות נפוצה: לכתוב מספרים עם פסיקים כמו <code>15,000</code>. בשאילתה זה ייקרא כשני ערכים נפרדים ויגרום לשגיאה — מספרים נכתבים תמיד בלי מפרידי אלפים.</p>",
  "checkNames": false,
  "id": 66
 },
 {
  "num": 67,
  "level": 4,
  "title": "הזמנות בטווח תאריכים",
  "points": 10,
  "tags": [
   "BETWEEN",
   "תאריכים"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>הצג את <code>order_id</code> ואת <code>order_date</code> של ההזמנות שבוצעו בין <code>2024-03-01</code> ל-<code>2024-05-31</code> כולל.</p><p><b>הפלט הצפוי:</b></p><p>10 שורות, 2 עמודות.</p>",
  "hint": "התאריכים הם טקסט, ולכן הערכים בתוך <code>BETWEEN</code> נכתבים בגרשיים בודדים.",
  "starter": "",
  "solution": "SELECT order_id, order_date FROM orders WHERE order_date BETWEEN '2024-03-01' AND '2024-05-31';",
  "explanation": "<p>מכיוון שהתאריכים שמורים בפורמט <code>YYYY-MM-DD</code>, השוואת טקסט מתנהגת בדיוק כמו השוואת תאריכים, ולכן <code>BETWEEN</code> עובד עליהם באופן טבעי.</p><p>שני הקצוות נכללים, ולכן הזמנה מ-<code>2024-03-01</code> בדיוק הייתה נכנסת לתוצאה. כאן ההזמנה הראשונה בטווח היא מ-<code>2024-03-02</code>.</p><p>טעות נפוצה: לכתוב את התאריך בלי גרשיים, למשל <code>BETWEEN 2024-03-01 AND 2024-05-31</code>. בלי גרשיים המסד מחשב חיסור של מספרים ומקבל תנאי חסר משמעות במקום השוואת תאריכים.</p>",
  "checkNames": false,
  "id": 67
 },
 {
  "num": 68,
  "level": 4,
  "title": "נרשמו באביב ובקיץ",
  "points": 10,
  "tags": [
   "BETWEEN",
   "תאריכים"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>signup_date</code> של הלקוחות שנרשמו בין <code>2023-04-01</code> ל-<code>2023-07-31</code> כולל.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות.</p>",
  "hint": "אותו מבנה כמו בתרגיל הקודם, על העמודה <code>signup_date</code>.",
  "starter": "",
  "solution": "SELECT name, signup_date FROM customers WHERE signup_date BETWEEN '2023-04-01' AND '2023-07-31';",
  "explanation": "<p>הטווח מכסה ארבעה חודשים שלמים, ובתוכו נרשמו חמישה לקוחות. שימו לב שהקצה העליון נכתב כיום האחרון של יולי; אילו היינו כותבים <code>2023-07-30</code>, הלקוח <code>Tom Wilson</code> שנרשם בדיוק באותו יום עדיין היה נכלל, אבל מי שנרשם ב-31 בחודש היה נופל מחוץ לטווח.</p><p>כשעובדים עם תאריכים שכוללים גם שעה, הטכניקה הבטוחה יותר היא <code>&gt;= '2023-04-01' AND &lt; '2023-08-01'</code>. כאן, כשיש רק תאריך, <code>BETWEEN</code> מספיק.</p><p>טעות נפוצה: לכתוב תאריך בפורמט אחר, למשל <code>'01-04-2023'</code>. ההשוואה תתבצע כטקסט ותיתן תוצאה שגויה, כי הפורמט שבטבלה שונה.</p>",
  "checkNames": false,
  "id": 68
 },
 {
  "num": 69,
  "level": 4,
  "title": "מחוץ לטווח המחירים",
  "points": 10,
  "tags": [
   "NOT BETWEEN"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>price</code> של המוצרים שמחירם <b>מחוץ</b> לטווח <code>100</code> עד <code>1000</code>, כלומר זולים מ-100 או יקרים מ-1000.</p><p><b>הפלט הצפוי:</b></p><p>8 שורות, 2 עמודות.</p>",
  "hint": "<code>NOT BETWEEN</code> מחזיר בדיוק את מה ש-<code>BETWEEN</code> משאיר בחוץ.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE price NOT BETWEEN 100 AND 1000;",
  "explanation": "<p><code>NOT BETWEEN a AND b</code> שקול ל-<code>price &lt; a OR price &gt; b</code>. מכיוון ש-<code>BETWEEN</code> כולל את הקצוות, <code>NOT BETWEEN</code> אינו כולל אותם: מוצר שמחירו בדיוק 100 לא יופיע כאן.</p><p>שבעה מוצרים נמצאים בתוך הטווח, ולכן שמונה נשארים מחוצה לו — סכום שתי הקבוצות תמיד מחזיר את כל 15 השורות, כל עוד אין ערכי <code>NULL</code> בעמודה.</p><p>טעות נפוצה: לתרגם את השלילה ל-<code>price &lt; 100 AND price &gt; 1000</code> עם <code>AND</code>. אין מספר שהוא גם קטן מ-100 וגם גדול מ-1000, ולכן תנאי כזה יחזיר תמיד אפס שורות.</p>",
  "checkNames": false,
  "id": 69
 },
 {
  "num": 70,
  "level": 4,
  "title": "שמות שמתחילים ב-Laptop",
  "points": 10,
  "tags": [
   "LIKE",
   "%"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>price</code> של המוצרים ששמם <b>מתחיל</b> במילה <code>Laptop</code>.</p><p><b>הפלט הצפוי:</b></p><p>2 שורות, 2 עמודות.</p>",
  "hint": "<code>LIKE 'Laptop%'</code> — הסימן <code>%</code> מייצג כל רצף תווים, גם ריק.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE name LIKE 'Laptop%';",
  "explanation": "<p><code>LIKE</code> משווה טקסט לתבנית. הסימן <code>%</code> מייצג כל רצף תווים באורך כלשהו, ולכן <code>'Laptop%'</code> מתאים לכל שם שמתחיל ב-<code>Laptop</code> וממשיך במשהו — כאן <code>Laptop Pro</code> ו-<code>Laptop Stand</code>.</p><p>ב-SQLite <code>LIKE</code> אינו רגיש לאותיות גדולות וקטנות בתווים לטיניים, כך ש-<code>'laptop%'</code> היה מחזיר את אותה תוצאה בדיוק.</p><p>טעות נפוצה: להשתמש ב-<code>=</code> במקום ב-<code>LIKE</code>: התנאי <code>name = 'Laptop%'</code> מחפש שם שהוא בדיוק התווים <code>Laptop%</code>, כולל סימן האחוז, ולא מוצא כלום.</p>",
  "checkNames": false,
  "id": 70
 },
 {
  "num": 71,
  "level": 4,
  "title": "שמות שמסתיימים באות n",
  "points": 10,
  "tags": [
   "LIKE",
   "%"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>country</code> של הלקוחות ששמם <b>מסתיים</b> באות <code>n</code>.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות.</p>",
  "hint": "כשה-<code>%</code> נמצא בהתחלה, הוא מייצג את כל מה שבא לפני הסיומת.",
  "starter": "",
  "solution": "SELECT name, country FROM customers WHERE name LIKE '%n';",
  "explanation": "<p>בתבנית <code>'%n'</code> הסימן <code>%</code> בולע כל מה שקודם, והתו האחרון חייב להיות <code>n</code>. שלושה לקוחות עונים על כך: <code>Omer Cohen</code>, <code>Emma Brown</code> ו-<code>Tom Wilson</code>.</p><p>שימו לב שהתבנית נבדקת מול המחרוזת כולה, ולא מול חלק ממנה. לכן חייבת להיות התאמה מהתו הראשון ועד האחרון, ובגלל זה סיומת דורשת <code>%</code> בהתחלה.</p><p>טעות נפוצה: לכתוב <code>LIKE 'n%'</code> מתוך בלבול בין תחילית לסיומת. התבנית הזו הייתה מחזירה שמות שמתחילים ב-n, כלומר את <code>Noa Shalev</code>, ולא את מה שהתבקש.</p>",
  "checkNames": false,
  "id": 71
 },
 {
  "num": 72,
  "level": 4,
  "title": "מוצרים שמכילים Desk",
  "points": 10,
  "tags": [
   "LIKE",
   "%"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>category</code> של המוצרים ששמם <b>מכיל</b> את המילה <code>Desk</code> בכל מקום — בהתחלה, באמצע או בסוף.</p><p><b>הפלט הצפוי:</b></p><p>2 שורות, 2 עמודות.</p>",
  "hint": "שימו <code>%</code> משני הצדדים של המילה.",
  "starter": "",
  "solution": "SELECT name, category FROM products WHERE name LIKE '%Desk%';",
  "explanation": "<p>התבנית <code>'%Desk%'</code> מאפשרת תווים לפני המילה ואחריה, ולכן היא מוצאת גם את <code>Desk Lamp</code> שבו המילה בהתחלה וגם את <code>Standing Desk</code> שבו היא בסוף. זו התבנית הנפוצה ביותר לחיפוש חופשי בטקסט.</p><p>אילו היינו כותבים <code>'Desk%'</code> היינו מקבלים שורה אחת בלבד, ואילו <code>'%Desk'</code> היה מחזיר שורה אחרת. <code>%</code> משני הצדדים מכסה את כל המקרים.</p><p>טעות נפוצה: לחשוב ש-<code>%</code> מחייב לפחות תו אחד. הוא מתאים גם לרצף ריק, ולכן <code>'%Desk%'</code> היה מוצא גם מוצר ששמו בדיוק <code>Desk</code>.</p>",
  "checkNames": false,
  "id": 72
 },
 {
  "num": 73,
  "level": 4,
  "title": "שם פרטי בן שלוש אותיות",
  "points": 10,
  "tags": [
   "LIKE",
   "_"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את <code>name</code> של הלקוחות שהשם הפרטי שלהם באורך <b>שלוש אותיות בדיוק</b>, כלומר שלושה תווים ואחריהם רווח ואז שם המשפחה.</p><p>השתמשו בתו הכללי <code>_</code>.</p><p><b>הפלט הצפוי:</b></p><p>2 שורות, עמודה אחת.</p>",
  "hint": "כל <code>_</code> מייצג תו בודד. שלושה קווים תחתונים, רווח, ואז <code>%</code>.",
  "starter": "",
  "solution": "SELECT name FROM customers WHERE name LIKE '___ %';",
  "explanation": "<p>הסימן <code>_</code> מייצג תו בודד בדיוק, בניגוד ל-<code>%</code> שמייצג רצף באורך כלשהו. התבנית <code>'___ %'</code> דורשת שלושה תווים, אחריהם רווח, ואחריו כל דבר — כלומר שם פרטי בן שלוש אותיות.</p><p>הלקוחות שעונים לתנאי הם <code>Noa Shalev</code> ו-<code>Tom Wilson</code>. שם כמו <code>Dana Levi</code> נפסל כי לשם הפרטי שלו ארבע אותיות, והרווח אינו מגיע במקום הרביעי.</p><p>טעות נפוצה: לספור לא נכון את מספר הקווים התחתונים, או לשכוח את ה-<code>%</code> בסוף. בלי ה-<code>%</code> התבנית הייתה דורשת שהמחרוזת תסתיים מיד אחרי הרווח.</p>",
  "checkNames": false,
  "id": 73
 },
 {
  "num": 74,
  "level": 4,
  "title": "מחלקות שאינן מתחילות ב-S",
  "points": 10,
  "tags": [
   "NOT LIKE"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>department</code> של העובדים שהמחלקה שלהם <b>אינה</b> מתחילה באות <code>S</code>.</p><p><b>הפלט הצפוי:</b></p><p>6 שורות, 2 עמודות.</p>",
  "hint": "<code>NOT LIKE</code> עם התבנית <code>'S%'</code>.",
  "starter": "",
  "solution": "SELECT name, department FROM employees WHERE department NOT LIKE 'S%';",
  "explanation": "<p><code>NOT LIKE</code> מחזיר את השורות שאינן תואמות לתבנית. שתי המחלקות שמתחילות ב-<code>S</code> הן <code>Sales</code> ו-<code>Support</code>, ובהן שישה עובדים, ולכן נשארים ששת העובדים של <code>Management</code>, <code>IT</code> ו-<code>Marketing</code>.</p><p>אפשר לכתוב גם <code>WHERE NOT department LIKE 'S%'</code>; שתי הצורות שקולות, ובחירת הצורה היא עניין של קריאוּת.</p><p>טעות נפוצה: לשכוח ש-<code>NOT LIKE</code> מסנן החוצה גם שורות שערכן <code>NULL</code>. בעמודה כמו <code>city</code>, שבה יש <code>NULL</code>, שורה כזו לא תופיע בתוצאה אף שהיא לכאורה אינה מתאימה לתבנית.</p>",
  "checkNames": false,
  "id": 74
 },
 {
  "num": 75,
  "level": 4,
  "title": "הלקוח שאין לו עיר",
  "points": 10,
  "tags": [
   "IS NULL"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את <code>customer_id</code> ואת <code>name</code> של הלקוחות שעבורם העמודה <code>city</code> ריקה, כלומר מכילה <code>NULL</code>.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, 2 עמודות.</p>",
  "hint": "בודקים ריקנות עם <code>IS NULL</code>, לא עם סימן שוויון.",
  "starter": "",
  "solution": "SELECT customer_id, name FROM customers WHERE city IS NULL;",
  "explanation": "<p><code>NULL</code> אינו ערך רגיל אלא סימון להיעדר ערך — לא מחרוזת ריקה ולא אפס. לכן בודקים אותו באופרטור ייעודי <code>IS NULL</code>, שמחזיר אמת רק כשאין ערך בכלל.</p><p>בטבלת הלקוחות יש בדיוק לקוח אחד כזה, <code>Yuval Peled</code>, שעבורו לא נרשמה עיר.</p><p>טעות נפוצה: לחפש <code>WHERE city = ''</code>. מחרוזת ריקה היא ערך קיים באורך אפס, והיא שונה לגמרי מ-<code>NULL</code>; תנאי כזה יחזיר אפס שורות בטבלה הזו.</p>",
  "checkNames": false,
  "id": 75
 },
 {
  "num": 76,
  "level": 4,
  "title": "לקוחות שיש להם עיר",
  "points": 10,
  "tags": [
   "IS NOT NULL"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>city</code> של כל הלקוחות שעבורם קיים ערך בעמודה <code>city</code>.</p><p><b>הפלט הצפוי:</b></p><p>11 שורות, 2 עמודות.</p>",
  "hint": "<code>IS NOT NULL</code> הוא ההיפוך של <code>IS NULL</code>.",
  "starter": "",
  "solution": "SELECT name, city FROM customers WHERE city IS NOT NULL;",
  "explanation": "<p><code>IS NOT NULL</code> משאיר רק שורות שבהן העמודה מכילה ערך כלשהו. מתוך 12 הלקוחות, אחד בלבד חסר עיר, ולכן חוזרות 11 שורות.</p><p>סינון כזה נפוץ מאוד לפני חישובים או דוחות, כדי לוודא שכל השורות שנכנסות לתוצאה מכילות נתון שאפשר להציג או להשוות.</p><p>טעות נפוצה: לכתוב <code>WHERE city != NULL</code>. כל השוואה עם <code>NULL</code>, כולל <code>!=</code>, מחזירה ערך לא ידוע ולא אמת, ולכן שאילתה כזו תחזיר אפס שורות.</p>",
  "checkNames": false,
  "id": 76
 },
 {
  "num": 77,
  "level": 4,
  "title": "העובד שאין לו מנהל",
  "points": 10,
  "tags": [
   "IS NULL",
   "= NULL"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>הצג את <code>employee_id</code> ואת <code>name</code> של העובדים שאין להם מנהל, כלומר ש-<code>manager_id</code> שלהם הוא <code>NULL</code>.</p><p>נסו קודם <code>manager_id = NULL</code> וראו מה קורה, ואז כתבו את הגרסה הנכונה.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, 2 עמודות.</p>",
  "hint": "סימן שוויון לא עובד מול <code>NULL</code>. יש אופרטור אחר בדיוק למטרה הזו.",
  "starter": "",
  "solution": "SELECT employee_id, name FROM employees WHERE manager_id IS NULL;",
  "explanation": "<p>התנאי <code>manager_id = NULL</code> אינו שגיאת תחביר, ולכן הוא מסוכן במיוחד: השאילתה רצה בהצלחה ופשוט מחזירה אפס שורות. הסיבה היא ש-<code>NULL</code> מייצג ערך לא ידוע, וכל השוואה איתו מחזירה תוצאה לא ידועה — לא אמת ולא שקר — ושורה נכנסת לתוצאה רק כשהתנאי אמת.</p><p><code>IS NULL</code> הוא בדיקה מסוג אחר: הוא לא משווה ערכים אלא שואל האם הערך חסר. לכן הוא מחזיר אמת ומביא את <code>Rachel Adams</code>, מנהלת החברה, שהיא היחידה בלי מנהל מעליה.</p><p>טעות נפוצה נוספת: להניח שאם <code>= NULL</code> לא עובד, אז <code>&lt;&gt; NULL</code> יביא את כל השאר. גם הוא מחזיר לא ידוע לכל שורה, ולכן התוצאה תהיה ריקה. לשלילה משתמשים ב-<code>IS NOT NULL</code>.</p>",
  "checkNames": false,
  "id": 77
 },
 {
  "num": 78,
  "level": 4,
  "title": "טקסט במקום NULL",
  "points": 10,
  "tags": [
   "COALESCE",
   "NULL"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג שתי עמודות עבור <b>כל</b> הלקוחות: <code>name</code>, ואחריה את העיר — אך אם <code>city</code> הוא <code>NULL</code>, החזירו במקומו את הטקסט <code>Unknown</code> בדיוק.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, 2 עמודות, כשאצל <code>Yuval Peled</code> מופיע <code>Unknown</code>.</p>",
  "hint": "<code>COALESCE(city, 'Unknown')</code> מחזיר את הערך הראשון שאינו <code>NULL</code>.",
  "starter": "",
  "solution": "SELECT name, COALESCE(city, 'Unknown') FROM customers;",
  "explanation": "<p><code>COALESCE</code> מקבל כמה ערכים ומחזיר את הראשון שאינו <code>NULL</code>. כשיש עיר, היא זו שתחזור; כשאין, יחזור הערך החלופי <code>'Unknown'</code>. הפונקציה <code>IFNULL(city, 'Unknown')</code> תיתן כאן בדיוק את אותה תוצאה.</p><p>שימו לב שאין כאן <code>WHERE</code>: כל 12 השורות חוזרות, ורק תוכן העמודה השנייה משתנה בשורה אחת. הפעולה משפיעה על התצוגה בלבד ולא על הנתונים שבטבלה.</p><p>טעות נפוצה: לנסות פונקציות ממערכות אחרות כמו <code>ISNULL</code> או <code>NVL</code>. ב-SQLite קיימות רק <code>COALESCE</code> ו-<code>IFNULL</code>, וכל שם אחר יגרום לשגיאה.</p>",
  "checkNames": false,
  "id": 78
 },
 {
  "num": 79,
  "level": 4,
  "title": "אפס במקום NULL",
  "points": 10,
  "tags": [
   "IFNULL",
   "NULL"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>הצג עבור כל העובדים שתי עמודות: <code>name</code>, ואחריה את <code>manager_id</code> — אך כאשר הוא <code>NULL</code>, החזירו את המספר <code>0</code>.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, 2 עמודות, כשאצל <code>Rachel Adams</code> מופיע <code>0</code>.</p>",
  "hint": "<code>IFNULL(manager_id, 0)</code>, או לחלופין <code>COALESCE</code> עם אותם שני ארגומנטים.",
  "starter": "",
  "solution": "SELECT name, IFNULL(manager_id, 0) FROM employees;",
  "explanation": "<p><code>IFNULL</code> מקבל שני ארגומנטים בלבד: הערך לבדיקה והערך החלופי. כאן כל העובדים מקבלים את מזהה המנהל שלהם, ורק <code>Rachel Adams</code>, שאין מעליה אף אחד, מקבלת <code>0</code>.</p><p>הערך החלופי צריך להתאים בטיפוס לעמודה: כאן <code>manager_id</code> הוא מספר, ולכן בחרנו <code>0</code> ולא מחרוזת. ערך חלופי מסוג שונה יגרום לעמודה מעורבת שקשה להשוות או למיין.</p><p>טעות נפוצה: להתייחס ל-<code>0</code> שהוחזר כאילו הוא מזהה עובד אמיתי. אין עובד עם <code>employee_id</code> ששווה 0, וזהו ערך תצוגה בלבד שנועד להחליף את החוסר.</p>",
  "checkNames": false,
  "id": 79
 },
 {
  "num": 80,
  "level": 4,
  "title": "IN יחד עם תנאי נוסף",
  "points": 10,
  "tags": [
   "IN",
   "AND"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>country</code> של הלקוחות שהמדינה שלהם היא <code>Israel</code> או <code>UK</code>, <b>וגם</b> הם פעילים (<code>is_active</code> שווה <code>1</code>).</p><p><b>הפלט הצפוי:</b></p><p>7 שורות, 2 עמודות.</p>",
  "hint": "תנאי <code>IN</code> אחד, ואחריו <code>AND</code> עם תנאי הפעילות.",
  "starter": "",
  "solution": "SELECT name, country FROM customers WHERE country IN ('Israel', 'UK') AND is_active = 1;",
  "explanation": "<p><code>IN</code> הוא תנאי בודד לכל דבר, ולכן אפשר לחבר אותו ל-<code>AND</code> בלי סוגריים נוספים. שמונה לקוחות הם מ-<code>Israel</code> או מ-<code>UK</code>, אחד מהם אינו פעיל, ולכן נשארות שבע שורות.</p><p>זהו יתרון מעשי של <code>IN</code>: אילו היינו כותבים את התנאי עם <code>OR</code>, היינו חייבים לעטוף אותו בסוגריים, אחרת <code>AND</code> היה נצמד רק לתנאי האחרון ומשנה את המשמעות.</p><p>טעות נפוצה: לנסות לדחוס את שני התנאים לתוך רשימת ה-<code>IN</code>, למשל <code>IN ('Israel', 'UK', 1)</code>. רשימת <code>IN</code> בודקת תמיד עמודה אחת מול ערכים אפשריים שלה, ותנאי על עמודה אחרת חייב להיכתב בנפרד.</p>",
  "checkNames": false,
  "id": 80
 },
 {
  "num": 81,
  "level": 5,
  "title": "מחיר כולל מע״מ",
  "points": 10,
  "tags": [
   "חישובים",
   "כפל",
   "ROUND"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code>, את <code>price</code> ואת המחיר כולל מע״מ של כל המוצרים. המחיר כולל מע״מ הוא <code>price</code> כפול <code>1.17</code>, מעוגל לשתי ספרות אחרי הנקודה בעזרת <code>ROUND</code>.</p><p><b>הפלט הצפוי:</b></p><p>15 שורות, 3 עמודות. בשורה של <code>Wireless Mouse</code> הערך המחושב הוא <code>140.4</code>.</p>",
  "hint": "אפשר לכתוב חישוב ישירות ברשימת ה-<code>SELECT</code>, למשל <code>price * 1.17</code>, ולעטוף אותו ב-<code>ROUND(..., 2)</code>.",
  "starter": "",
  "solution": "SELECT name, price, ROUND(price * 1.17, 2) FROM products;",
  "explanation": "<p>רשימת ה-<code>SELECT</code> אינה חייבת להכיל רק שמות עמודות. אפשר לכתוב בה גם ביטוי חשבוני, והמסד יחשב אותו מחדש עבור כל שורה. <code>price * 1.17</code> לוקח את המחיר של אותה שורה ומכפיל אותו, ולכן מתקבלת עמודה שלישית עם ערך שונה בכל שורה.</p><p>הכפל במחירים עשריים יוצר לעיתים תוצאות ארוכות כמו <code>140.39999999999998</code>. <code>ROUND(ביטוי, 2)</code> מעגל לשתי ספרות אחרי הנקודה ומחזיר מספר נקי, ולכן כדאי להשתמש בו בכל חישוב שכולל כפל או חילוק באחוזים.</p><p>טעות נפוצה: לחשוב שהחישוב משנה את הנתונים בטבלה. שאילתת <code>SELECT</code> אינה נוגעת בטבלה כלל — היא רק מציגה עמודה מחושבת בתוצאה, ובטבלה <code>products</code> נשאר בדיוק אותו <code>price</code> כמו קודם.</p>",
  "checkNames": false,
  "id": 81
 },
 {
  "num": 82,
  "level": 5,
  "title": "שמות עמודות עם AS",
  "points": 10,
  "tags": [
   "AS",
   "כינוי עמודה"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג את <code>name</code> ואת <code>price</code> של כל המוצרים, אבל תן לעמודות שמות תצוגה חדשים: עמודת <code>name</code> תיקרא <code>product_name</code> ועמודת <code>price</code> תיקרא <code>price_nis</code>.</p><p>בתרגיל הזה שמות העמודות נבדקים, ולכן יש להשתמש בדיוק בשמות <code>product_name</code> ו-<code>price_nis</code>.</p><p><b>הפלט הצפוי:</b></p><p>15 שורות, 2 עמודות.</p>",
  "hint": "אחרי כל עמודה כותבים <code>AS</code> ואחריו השם הרצוי, למשל <code>name AS product_name</code>.",
  "starter": "",
  "solution": "SELECT name AS product_name, price AS price_nis FROM products;",
  "explanation": "<p>המילה <code>AS</code> נותנת לעמודה בתוצאה שם תצוגה אחר. הנתונים אינם משתנים — רק הכותרת שמופיעה מעל העמודה. זה שימושי כשהשם המקורי קצר מדי, טכני מדי, או כשהעמודה היא ביטוי מחושב שאין לו שם טבעי.</p><p>הכינוי חל רק על התוצאה של השאילתה הנוכחית. בטבלה עצמה העמודות ממשיכות להיקרא <code>name</code> ו-<code>price</code>, ובשאילתה הבאה שתכתבו תצטרכו לפנות אליהן שוב בשמן המקורי.</p><p>טעות נפוצה: לכתוב את הכינוי בעברית או עם רווח באמצע, למשל <code>AS product name</code>. שם עמודה עם רווח חייב מרכאות, ולכן עדיף להיצמד לשמות באנגלית עם קו תחתון — בדיוק כפי שנדרש כאן.</p>",
  "checkNames": true,
  "id": 82
 },
 {
  "num": 83,
  "level": 5,
  "title": "תשלום חודשי בעזרת ROUND",
  "points": 10,
  "tags": [
   "חישובים",
   "חילוק",
   "ROUND",
   "AS"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>עבור המוצרים שמחירם גבוה מ-<code>1000</code>, הצג את <code>name</code> ואת המחיר מחולק ל-<code>12</code> תשלומים, מעוגל לשתי ספרות אחרי הנקודה.</p><p>העמודה המחושבת חייבת להיקרא בדיוק <code>monthly_payment</code>. שאר העמודות נשארות בשמן המקורי, בלי <code>AS</code>.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות. עבור <code>Monitor 27</code> הערך הוא <code>104.17</code>.</p>",
  "hint": "חלקו את <code>price</code> ב-<code>12</code>, עטפו ב-<code>ROUND(..., 2)</code> והוסיפו <code>AS monthly_payment</code>.",
  "starter": "",
  "solution": "SELECT name, ROUND(price / 12, 2) AS monthly_payment FROM products WHERE price > 1000;",
  "explanation": "<p><code>ROUND</code> מקבל שני ארגומנטים: הביטוי לעיגול ומספר הספרות אחרי הנקודה. <code>ROUND(price / 12, 2)</code> מחשב קודם את החילוק ורק אחר כך מעגל, ולכן מתקבל סכום תשלום שנראה כמו סכום כסף אמיתי.</p><p>שימו לב שהחישוב מתבצע אחרי הסינון של <code>WHERE</code>: קודם נבחרות השורות שמחירן גדול מ-<code>1000</code>, ורק עליהן מופעל החישוב. גם אם היינו מסננים ערכים רבים, המסד לא היה מחשב אותם לחינם.</p><p>טעות נפוצה: לחלק שני מספרים שלמים ולצפות לשבר. ב-SQLite <code>7 / 2</code> מחזיר <code>3</code>, כי שני הצדדים שלמים. כאן <code>price</code> הוא מספר עשרוני ולכן החילוק תקין, אבל בעמודות שלמות כדאי לכתוב <code>/ 12.0</code>.</p>",
  "checkNames": true,
  "id": 83
 },
 {
  "num": 84,
  "level": 5,
  "title": "סכום שורה בהזמנה",
  "points": 10,
  "tags": [
   "חישובים",
   "כפל עמודות",
   "AS"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>עבור פריטי ההזמנה של הזמנה <code>101</code>, הצג את <code>product_id</code>, את <code>quantity</code>, את <code>unit_price</code> ואת סכום השורה — כלומר <code>quantity</code> כפול <code>unit_price</code>.</p><p>העמודה המחושבת חייבת להיקרא בדיוק <code>line_total</code>. שאר העמודות נשארות בשמן המקורי, בלי <code>AS</code>.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 4 עמודות. בשורה של <code>product_id</code> מספר <code>10</code> סכום השורה הוא <code>30</code>.</p>",
  "hint": "אפשר להכפיל שתי עמודות זו בזו: <code>quantity * unit_price</code>. אל תשכחו את הסינון על <code>order_id</code>.",
  "starter": "",
  "solution": "SELECT product_id, quantity, unit_price, quantity * unit_price AS line_total FROM order_items WHERE order_id = 101;",
  "explanation": "<p>ביטוי מחושב יכול לערב שתי עמודות מאותה שורה. בכל שורה המסד לוקח את הכמות ואת מחיר היחידה של אותה שורה בדיוק ומכפיל אותם, ולכן <code>2</code> יחידות במחיר <code>15</code> נותנות <code>30</code>.</p><p>זהו החישוב הבסיסי ביותר בטבלת פריטי הזמנה: הטבלה שומרת רק כמות ומחיר ליחידה, כי סכום השורה תמיד נגזר מהם. שמירה של ערך שאפשר לחשב תגרום לסתירות ברגע שאחד המרכיבים ישתנה.</p><p>טעות נפוצה: לחשב <code>quantity * unit_price</code> ולהניח שהתוצאה שווה ל-<code>total</code> של ההזמנה. <code>orders.total</code> הוא סכום כל שורות ההזמנה יחד, ואילו כאן מתקבלת שורה נפרדת לכל מוצר.</p>",
  "checkNames": true,
  "id": 84
 },
 {
  "num": 85,
  "level": 5,
  "title": "מחיר אחרי הנחה",
  "points": 10,
  "tags": [
   "חישובים",
   "הנחה",
   "AS"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מוצרי הריהוט יוצאים למבצע של <code>15%</code> הנחה. עבור המוצרים שבהם <code>category</code> הוא <code>Furniture</code>, הצג את <code>name</code>, את <code>price</code> ואת המחיר אחרי ההנחה — כלומר <code>price</code> כפול <code>0.85</code>, מעוגל לשתי ספרות.</p><p>העמודה המחושבת חייבת להיקרא בדיוק <code>price_after_discount</code>. שאר העמודות נשארות בשמן המקורי, בלי <code>AS</code>.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 3 עמודות. עבור <code>Office Chair</code> המחיר אחרי ההנחה הוא <code>756.5</code>.</p>",
  "hint": "הנחה של <code>15%</code> משאירה <code>85%</code> מהמחיר, כלומר כפל ב-<code>0.85</code>.",
  "starter": "",
  "solution": "SELECT name, price, ROUND(price * 0.85, 2) AS price_after_discount FROM products WHERE category = 'Furniture';",
  "explanation": "<p>חישוב הנחה נעשה בכפל אחד: אם ההנחה היא <code>15%</code>, נשאר <code>85%</code> מהמחיר, ולכן מכפילים ב-<code>0.85</code>. אפשר גם לכתוב <code>price - price * 0.15</code> ולקבל בדיוק את אותו ערך, אבל הצורה הקצרה קריאה יותר.</p><p>העמודה המקורית <code>price</code> נשארת בתוצאה לצד העמודה המחושבת, וכך אפשר להשוות בין המחיר לפני ואחרי. זו דרך טובה לבדוק את עצמכם: אם המחיר אחרי ההנחה גדול מהמחיר המקורי, כנראה הכפלתם במספר הלא נכון.</p><p>טעות נפוצה: להכפיל ב-<code>0.15</code> במקום ב-<code>0.85</code>. <code>price * 0.15</code> הוא גובה ההנחה עצמה ולא המחיר לתשלום, ולכן חשוב לקרוא בעיון מה בדיוק התבקש.</p>",
  "checkNames": true,
  "id": 85
 },
 {
  "num": 86,
  "level": 5,
  "title": "גובה ההנחה בשקלים",
  "points": 10,
  "tags": [
   "חישובים",
   "אחוזים"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>עבור המוצרים שבהם <code>category</code> הוא <code>Electronics</code>, הצג את <code>name</code> ואת גובה ההנחה בשקלים אם ניתנת הנחה של <code>15%</code> — כלומר <code>price</code> כפול <code>0.15</code>, מעוגל לשתי ספרות.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות. עבור <code>Laptop Pro</code> ההנחה היא <code>675</code>.</p>",
  "hint": "כדי לחשב אחוז מתוך ערך, מכפילים בשבר העשרוני המתאים: <code>15%</code> הם <code>0.15</code>.",
  "starter": "",
  "solution": "SELECT name, ROUND(price * 0.15, 2) FROM products WHERE category = 'Electronics';",
  "explanation": "<p>אחוז הוא פשוט חלק ממאה, ולכן חישוב של <code>15%</code> מתוך ערך הוא כפל ב-<code>15/100</code>, כלומר ב-<code>0.15</code>. אין ב-SQL אופרטור אחוזים — הסימן <code>%</code> שמור לתבניות של <code>LIKE</code>, ואסור לבלבל ביניהם.</p><p>שימו לב שהתרגיל מבקש את גובה ההנחה ולא את המחיר לתשלום. שתי השאלות נראות דומות אבל התשובות שונות לגמרי, ולכן תמיד כדאי לוודא מה בדיוק המספר שמבקשים לפני שכותבים את הביטוי.</p><p>טעות נפוצה: לכתוב <code>price * 15%</code> או <code>price % 15</code>. הצורה הראשונה אינה חוקית, והשנייה מחשבת שארית חלוקה — תוצאה שאין לה שום קשר להנחה.</p>",
  "checkNames": false,
  "id": 86
 },
 {
  "num": 87,
  "level": 5,
  "title": "אחוז מהשכר הגבוה ביותר",
  "points": 10,
  "tags": [
   "חישובים",
   "אחוזים",
   "AS"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>השכר הגבוה בחברה הוא <code>32000</code>. עבור עובדי מחלקת <code>IT</code>, הצג את <code>name</code> ואת אחוז השכר שלהם מתוך <code>32000</code>, מעוגל לשתי ספרות.</p><p>העמודה המחושבת חייבת להיקרא בדיוק <code>percent_of_top</code>. שאר העמודות נשארות בשמן המקורי, בלי <code>AS</code>.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות. עבור <code>Tal Erez</code> הערך הוא <code>68.75</code>.</p>",
  "hint": "אחוז מחושב כך: הערך כפול <code>100.0</code> חלקי הערך המלא. שימו לב לנקודה ב-<code>100.0</code>.",
  "starter": "",
  "solution": "SELECT name, ROUND(salary * 100.0 / 32000, 2) AS percent_of_top FROM employees WHERE department = 'IT';",
  "explanation": "<p>הנוסחה לאחוז היא חלק חלקי שלם, כפול מאה. כאן <code>salary * 100.0 / 32000</code> מחשב כמה אחוזים מהשכר הגבוה בחברה מרוויח כל עובד, ו-<code>ROUND(..., 2)</code> מקצר את התוצאה לשתי ספרות.</p><p>הנקודה ב-<code>100.0</code> חשובה: <code>salary</code> היא עמודת מספרים שלמים, ואם כל הביטוי מורכב משלמים בלבד SQLite מבצע חילוק שלם ומאבד את החלק העשרוני. מספר עשרוני אחד בביטוי הופך את כל החישוב לעשרוני.</p><p>טעות נפוצה: לכתוב <code>salary / 32000 * 100</code>. החילוק מתבצע ראשון, מחזיר <code>0</code> בחילוק שלם, וכל התוצאה הופכת לאפס. הכפלה במאה לפני החילוק פותרת את הבעיה.</p>",
  "checkNames": true,
  "id": 87
 },
 {
  "num": 88,
  "level": 5,
  "title": "שכר שנתי",
  "points": 10,
  "tags": [
   "חישובים",
   "כפל"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>עבור עובדי מחלקת <code>Sales</code>, הצג את <code>name</code> ואת השכר השנתי — כלומר <code>salary</code> כפול <code>12</code>.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות. עבור <code>David Katz</code> הערך הוא <code>216000</code>.</p>",
  "hint": "כפל במספר קבוע נכתב ישירות ברשימת ה-<code>SELECT</code>, ואין צורך ב-<code>ROUND</code> כי התוצאה שלמה.",
  "starter": "",
  "solution": "SELECT name, salary * 12 FROM employees WHERE department = 'Sales';",
  "explanation": "<p>כאשר מכפילים עמודת מספרים שלמים במספר שלם, התוצאה נשארת שלמה ואין צורך בעיגול. <code>ROUND</code> נחוץ רק כשמופיעים שברים עשרוניים, כמו בחישובי אחוזים או חילוק.</p><p>העמודה המחושבת מקבלת שם ברירת מחדל מכוער — הביטוי עצמו. כאן זה לא מפריע כי לא נדרש שם מסוים, אבל בשאילתה אמיתית כמעט תמיד נוסיף <code>AS annual_salary</code> כדי שהתוצאה תהיה קריאה.</p><p>טעות נפוצה: להניח שאפשר לסנן לפי הביטוי המחושב בשם הכינוי שלו באותו <code>WHERE</code>, למשל <code>WHERE annual_salary &gt; 200000</code>. <code>WHERE</code> מתבצע לפני שרשימת ה-<code>SELECT</code> מחושבת, ולכן שם הכינוי עדיין לא קיים שם.</p>",
  "checkNames": false,
  "id": 88
 },
 {
  "num": 89,
  "level": 5,
  "title": "שווי המלאי לכל מוצר",
  "points": 10,
  "tags": [
   "חישובים",
   "כפל עמודות"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>עבור המוצרים שבהם <code>category</code> הוא <code>Accessories</code>, הצג את <code>name</code> ואת שווי המלאי — כלומר <code>price</code> כפול <code>stock</code>.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות. עבור <code>Backpack</code> הערך הוא <code>12800</code>.</p>",
  "hint": "כמו בסכום שורה בהזמנה, גם כאן מכפילים שתי עמודות מאותה שורה.",
  "starter": "",
  "solution": "SELECT name, price * stock FROM products WHERE category = 'Accessories';",
  "explanation": "<p>שווי המלאי של מוצר הוא המחיר שלו כפול הכמות שנמצאת במחסן. גם כאן המסד מחשב את הביטוי מחדש לכל שורה, ומשתמש בערכים של אותה שורה בלבד.</p><p>העמודות <code>price</code> ו-<code>stock</code> ממשיכות להתקיים בטבלה כרגיל; הכפל מתרחש רק בזמן הצגת התוצאה. אם מחר יעודכן המלאי, אותה שאילתה בדיוק תחזיר מספרים חדשים בלי שנשנה בה דבר.</p><p>טעות נפוצה: לחשוב שהתוצאה היא שווי המלאי הכולל של הקטגוריה. כאן מתקבלת שורה נפרדת לכל מוצר; כדי לקבל מספר יחיד היינו צריכים פונקציית צבירה כמו <code>SUM</code>.</p>",
  "checkNames": false,
  "id": 89
 },
 {
  "num": 90,
  "level": 5,
  "title": "המרת מחיר למטבע אחר",
  "points": 10,
  "tags": [
   "חישובים",
   "חילוק",
   "AS"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>שער ההמרה הוא <code>3.7</code> שקלים לדולר. עבור המוצרים שבהם <code>category</code> הוא <code>Electronics</code>, הצג את <code>name</code> ואת המחיר בדולרים — כלומר <code>price</code> חלקי <code>3.7</code>, מעוגל לשתי ספרות.</p><p>העמודה המחושבת חייבת להיקרא בדיוק <code>price_usd</code>. שאר העמודות נשארות בשמן המקורי, בלי <code>AS</code>.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות. עבור <code>Laptop Pro</code> הערך הוא <code>1216.22</code>.</p>",
  "hint": "חילוק נכתב עם <code>/</code>. עטפו את החישוב ב-<code>ROUND(..., 2)</code> והוסיפו <code>AS price_usd</code>.",
  "starter": "",
  "solution": "SELECT name, ROUND(price / 3.7, 2) AS price_usd FROM products WHERE category = 'Electronics';",
  "explanation": "<p>המרת מטבע היא חילוק פשוט בשער. מכיוון שהתוצאה כמעט תמיד יוצאת עם הרבה ספרות אחרי הנקודה, <code>ROUND(..., 2)</code> הוא חלק בלתי נפרד מהחישוב ולא קישוט.</p><p>הכינוי <code>price_usd</code> מסביר לקורא מה המספר מייצג. בלי כינוי, כותרת העמודה תהיה <code>ROUND(price / 3.7, 2)</code> — נכון מבחינה טכנית, אבל קשה לקריאה בכל דוח או טבלה.</p><p>טעות נפוצה: לכתוב את השער כמספר שלם, למשל <code>price / 4</code>, ואז לתהות למה התוצאה שונה מהמצופה. שערי מטבע הם מספרים עשרוניים, ואת הנקודה העשרונית כותבים תמיד עם נקודה ולא עם פסיק.</p>",
  "checkNames": true,
  "id": 90
 },
 {
  "num": 91,
  "level": 5,
  "title": "שרשור שם ומדינה",
  "points": 10,
  "tags": [
   "||",
   "שרשור",
   "AS"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג עמודה אחת בלבד לכל לקוח, שמשרשרת את <code>name</code>, רווח, סוגר פותח, את <code>country</code> וסוגר סוגר — למשל <code>Dana Levi (Israel)</code>.</p><p>העמודה חייבת להיקרא בדיוק <code>customer_label</code>.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, עמודה אחת.</p>",
  "hint": "האופרטור <code>||</code> מחבר מחרוזות. מחרוזת קבועה נכתבת במרכאות בודדות, למשל <code>' ('</code>.",
  "starter": "",
  "solution": "SELECT name || ' (' || country || ')' AS customer_label FROM customers;",
  "explanation": "<p>ב-SQLite האופרטור <code>||</code> משרשר מחרוזות. אפשר לשרשר עמודות ומחרוזות קבועות בכל סדר ובכל כמות, וכל <code>||</code> מחבר את מה שמשמאלו למה שמימינו.</p><p>הרווחים והסוגריים הם חלק מהמחרוזות הקבועות. אם תשכחו את הרווח בתוך <code>' ('</code>, התוצאה תהיה <code>Dana Levi(Israel)</code> — ולכן כדאי לבנות את המחרוזת הקבועה בדיוק כפי שהיא צריכה להיראות בפלט.</p><p>טעות נפוצה: לשרשר עמודה שיכולה להיות <code>NULL</code>, למשל <code>city</code>. שרשור עם <code>NULL</code> מחזיר <code>NULL</code> לכל השורה, ולכן הלקוח בלי עיר היה נעלם מהתוצאה כשורה ריקה. כאן <code>country</code> תמיד מלא ולכן אין בעיה.</p>",
  "checkNames": true,
  "id": 91
 },
 {
  "num": 92,
  "level": 5,
  "title": "תווית להזמנה",
  "points": 10,
  "tags": [
   "||",
   "שרשור",
   "מספרים"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>עבור ההזמנות שסטטוסן <code>pending</code>, הצג עמודה אחת בלבד שמשרשרת את המילה <code>Order</code>, רווח, את <code>order_id</code>, את המחרוזת <code> - </code> ואת <code>status</code> — למשל <code>Order 105 - pending</code>.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, עמודה אחת.</p>",
  "hint": "אפשר לשרשר גם מספר: <code>||</code> ממיר את <code>order_id</code> למחרוזת באופן אוטומטי.",
  "starter": "",
  "solution": "SELECT 'Order ' || order_id || ' - ' || status FROM orders WHERE status = 'pending';",
  "explanation": "<p>כשמשרשרים מספר למחרוזת, SQLite ממיר אותו לטקסט בעצמו. לכן <code>'Order ' || order_id</code> עובד בלי שום פונקציית המרה, ומחזיר טקסט אחד רציף.</p><p>שרשור כזה נוח כשרוצים ליצור תיאור קריא לכל שורה — למשל ליצוא לקובץ או להצגה בממשק. שימו לב שהמרווחים חייבים להיכתב בתוך המחרוזות הקבועות, כי המסד אינו מוסיף רווחים מעצמו.</p><p>טעות נפוצה: לכתוב פסיק במקום <code>||</code>, למשל <code>SELECT 'Order ', order_id</code>. פסיק יוצר שתי עמודות נפרדות בתוצאה, ואילו <code>||</code> יוצר עמודה אחת מאוחדת — וכאן התבקשה עמודה אחת בלבד.</p>",
  "checkNames": false,
  "id": 92
 },
 {
  "num": 93,
  "level": 5,
  "title": "שמות באותיות גדולות",
  "points": 10,
  "tags": [
   "UPPER",
   "מחרוזות",
   "AS"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>עבור הלקוחות שבהם <code>country</code> הוא <code>Israel</code>, הצג עמודה אחת בלבד עם <code>name</code> באותיות גדולות.</p><p>העמודה חייבת להיקרא בדיוק <code>name_upper</code>.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, עמודה אחת. השורה הראשונה היא <code>DANA LEVI</code>.</p>",
  "hint": "הפונקציה <code>UPPER</code> מקבלת מחרוזת ומחזירה אותה באותיות גדולות.",
  "starter": "",
  "solution": "SELECT UPPER(name) AS name_upper FROM customers WHERE country = 'Israel';",
  "explanation": "<p><code>UPPER</code> היא פונקציית מחרוזת: היא מקבלת ערך טקסטואלי ומחזירה עותק שלו באותיות גדולות. כמו כל חישוב אחר, היא פועלת על כל שורה בנפרד ואינה משנה את הנתונים בטבלה.</p><p>שימוש נפוץ ב-<code>UPPER</code> הוא אחידות בהשוואות: אם לא בטוחים איך נכתבו הנתונים, אפשר להשוות <code>UPPER(city) = 'LONDON'</code> ולקבל התאמה בלי קשר לאותיות הגדולות והקטנות במקור.</p><p>טעות נפוצה: לצפות ש-<code>UPPER</code> תשפיע גם על שם העמודה. שם העמודה נקבע רק על ידי <code>AS</code>, ובלעדיו הכותרת תהיה <code>UPPER(name)</code> — ולכן בתרגיל הזה הכינוי הוא חלק מהתשובה.</p>",
  "checkNames": true,
  "id": 93
 },
 {
  "num": 94,
  "level": 5,
  "title": "קטגוריה באותיות קטנות",
  "points": 10,
  "tags": [
   "LOWER",
   "מחרוזות"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>עבור המוצרים שמחירם נמוך מ-<code>100</code>, הצג את <code>name</code> ואת <code>category</code> כשהיא כתובה כולה באותיות קטנות.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות. בשורה של <code>USB Hub</code> הערך השני הוא <code>electronics</code>.</p>",
  "hint": "הפונקציה <code>LOWER</code> היא ההפך מ-<code>UPPER</code>.",
  "starter": "",
  "solution": "SELECT name, LOWER(category) FROM products WHERE price < 100;",
  "explanation": "<p><code>LOWER</code> מחזירה את המחרוזת באותיות קטנות. יחד עם <code>UPPER</code> זהו הזוג הבסיסי לנרמול טקסט, ושתיהן מתעלמות מתווים שאינם אותיות — ספרות, רווחים וסימנים נשארים כפי שהם.</p><p>הפונקציה מופעלת רק על העמודה שנכתבה בתוך הסוגריים. <code>name</code> נשאר בדיוק כפי שהוא מאוחסן, כי לא ביקשנו לשנות אותו.</p><p>טעות נפוצה: להשתמש ב-<code>LOWER</code> בתוך <code>WHERE</code> על עמודה גדולה ולצפות שהשאילתה תישאר מהירה. הפעלת פונקציה על עמודה מונעת שימוש באינדקס, ולכן בסינון עדיף להשוות לערך המקורי כשאפשר.</p>",
  "checkNames": false,
  "id": 94
 },
 {
  "num": 95,
  "level": 5,
  "title": "אורך שם המוצר",
  "points": 10,
  "tags": [
   "LENGTH",
   "מחרוזות",
   "AS"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>עבור המוצרים שבהם <code>category</code> הוא <code>Electronics</code>, הצג את <code>name</code> ואת מספר התווים בשם המוצר.</p><p>העמודה המחושבת חייבת להיקרא בדיוק <code>name_length</code>. שאר העמודות נשארות בשמן המקורי, בלי <code>AS</code>.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות. עבור <code>Laptop Pro</code> הערך הוא <code>10</code>.</p>",
  "hint": "הפונקציה <code>LENGTH</code> מחזירה את מספר התווים במחרוזת, כולל רווחים.",
  "starter": "",
  "solution": "SELECT name, LENGTH(name) AS name_length FROM products WHERE category = 'Electronics';",
  "explanation": "<p><code>LENGTH</code> סופרת את כל התווים במחרוזת, כולל רווחים וסימנים. לכן <code>Laptop Pro</code> מחזיר <code>10</code>: תשע אותיות ורווח אחד באמצע.</p><p>הפונקציה שימושית לבדיקות איכות נתונים — למשל לאיתור ערכים קצרים מדי או ארוכים מדי, או לבדיקה שמספר מזהה נשמר באורך הנכון.</p><p>טעות נפוצה: להפעיל <code>LENGTH</code> על עמודה שיכולה להיות <code>NULL</code> ולצפות ל-<code>0</code>. <code>LENGTH(NULL)</code> מחזיר <code>NULL</code> ולא אפס, כי על ערך חסר אי אפשר לומר דבר — גם לא את אורכו.</p>",
  "checkNames": true,
  "id": 95
 },
 {
  "num": 96,
  "level": 5,
  "title": "כינוי לטבלה עם AS",
  "points": 10,
  "tags": [
   "AS",
   "כינוי טבלה"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>כתוב שאילתה על הטבלה <code>customers</code> ותן לה את הכינוי <code>c</code> בעזרת <code>AS</code>. הצג את <code>c.name</code> ואת <code>c.city</code> רק עבור הלקוחות שיש להם עיר (כלומר <code>city</code> אינו <code>NULL</code>).</p><p>העמודות חייבות להיקרא בדיוק <code>customer_name</code> ו-<code>customer_city</code>.</p><p><b>הפלט הצפוי:</b></p><p>11 שורות, 2 עמודות.</p>",
  "hint": "כותבים <code>FROM customers AS c</code>, ואז אפשר לפנות לעמודות בצורה <code>c.name</code>.",
  "starter": "",
  "solution": "SELECT c.name AS customer_name, c.city AS customer_city FROM customers AS c WHERE c.city IS NOT NULL;",
  "explanation": "<p><code>AS</code> עובד גם על טבלאות: <code>FROM customers AS c</code> מגדיר שם קצר לטבלה, ומאותו רגע אפשר לכתוב <code>c.name</code> במקום <code>customers.name</code>. בשאילתה על טבלה אחת זה בעיקר חיסכון בהקלדה, אבל בשאילתות עם צירוף טבלאות זה הופך להכרחי.</p><p>שימו לב להבדל: כינוי טבלה אינו משנה כלום בשמות העמודות שחוזרות בתוצאה. כדי שהעמודות ייקראו <code>customer_name</code> ו-<code>customer_city</code> צריך כינוי נפרד לכל עמודה, וזה בדיוק מה שנעשה כאן.</p><p>טעות נפוצה: להגדיר כינוי לטבלה ואז להמשיך לכתוב את שמה המלא, למשל <code>customers.name</code>. ברגע שהוגדר כינוי, השם המקורי כבר אינו זמין באותה שאילתה והמסד יחזיר שגיאה.</p>",
  "checkNames": true,
  "id": 96
 },
 {
  "num": 97,
  "level": 5,
  "title": "האות הראשונה בשם",
  "points": 10,
  "tags": [
   "SUBSTR",
   "מחרוזות",
   "AS"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>עבור עובדי מחלקת <code>Support</code>, הצג את <code>name</code> ואת האות הראשונה בשם בלבד.</p><p>העמודה המחושבת חייבת להיקרא בדיוק <code>first_letter</code>. שאר העמודות נשארות בשמן המקורי, בלי <code>AS</code>.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות. עבור <code>Eitan Golan</code> הערך הוא <code>E</code>.</p>",
  "hint": "<code>SUBSTR(טקסט, מיקום, אורך)</code> מחזיר חלק ממחרוזת. המיקום הראשון הוא <code>1</code>.",
  "starter": "",
  "solution": "SELECT name, SUBSTR(name, 1, 1) AS first_letter FROM employees WHERE department = 'Support';",
  "explanation": "<p><code>SUBSTR</code> חותכת חלק ממחרוזת. הארגומנט השני הוא המיקום שממנו מתחילים, והשלישי הוא מספר התווים שרוצים. <code>SUBSTR(name, 1, 1)</code> מתחיל בתו הראשון ולוקח תו אחד — כלומר את האות הראשונה.</p><p>ב-SQL הספירה של מיקומים במחרוזת מתחילה מ-<code>1</code> ולא מ-<code>0</code>, בשונה משפות תכנות רבות. אם תכתבו <code>SUBSTR(name, 0, 1)</code> תקבלו מחרוזת ריקה, כי המיקום <code>0</code> אינו קיים.</p><p>טעות נפוצה: לשכוח את הארגומנט השלישי. <code>SUBSTR(name, 1)</code> מחזיר את כל המחרוזת מהתו הראשון והלאה, כלומר את השם המלא, ולא את האות הבודדת שהתבקשה.</p>",
  "checkNames": true,
  "id": 97
 },
 {
  "num": 98,
  "level": 5,
  "title": "חודש ההזמנה מתוך התאריך",
  "points": 10,
  "tags": [
   "SUBSTR",
   "תאריכים"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>התאריכים שמורים כטקסט בפורמט <code>YYYY-MM-DD</code>, ולכן החודש הוא שני תווים החל מהמיקום השישי. עבור ההזמנות שסטטוסן <code>cancelled</code>, הצג את <code>order_id</code> ואת החודש מתוך <code>order_date</code>.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות. עבור הזמנה <code>113</code> הערך הוא <code>04</code>.</p>",
  "hint": "השתמשו ב-<code>SUBSTR(order_date, 6, 2)</code>. ספרו את התווים: ארבע ספרות שנה, מקף, ואז החודש.",
  "starter": "",
  "solution": "SELECT order_id, SUBSTR(order_date, 6, 2) FROM orders WHERE status = 'cancelled';",
  "explanation": "<p>מכיוון שתאריכים ב-SQLite נשמרים כטקסט בפורמט קבוע, אפשר לחלץ מהם חלקים בעזרת <code>SUBSTR</code>. במחרוזת <code>2024-04-19</code> התווים הם: ארבעה לשנה, מקף במיקום החמישי, ושני תווי החודש במיקומים שישי ושביעי.</p><p>הפורמט האחיד <code>YYYY-MM-DD</code> הוא מה שהופך את הטריק הזה לאמין. אילו התאריכים היו נשמרים בפורמטים שונים, חיתוך לפי מיקום היה מחזיר זבל, ולכן שמירת תאריכים בפורמט אחד היא כלל ברזל.</p><p>טעות נפוצה: לצפות שהתוצאה תהיה מספר. <code>SUBSTR</code> מחזירה תמיד טקסט, ולכן החודש חוזר כמחרוזת <code>04</code> ולא כמספר <code>4</code>. להשוואות מספריות אפשר להוסיף חישוב, אבל להצגה זה בדיוק מה שצריך.</p>",
  "checkNames": false,
  "id": 98
 },
 {
  "num": 99,
  "level": 5,
  "title": "ניקוי רווחים עם TRIM",
  "points": 10,
  "tags": [
   "TRIM",
   "LENGTH",
   "מחרוזות"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>נניח שהשמות הגיעו ממערכת אחרת עם שלושה רווחים לפני ואחרי, כלומר <code>'   ' || name || '   '</code>. עבור עובדי מחלקת <code>Marketing</code>, הצג את <code>name</code>, את אורך המחרוזת עם הרווחים, ואת אורך אותה מחרוזת אחרי ניקוי ב-<code>TRIM</code>.</p><p>שתי העמודות המחושבות חייבות להיקרא בדיוק <code>padded_length</code> ו-<code>clean_length</code>. שאר העמודות נשארות בשמן המקורי, בלי <code>AS</code>.</p><p><b>הפלט הצפוי:</b></p><p>2 שורות, 3 עמודות. עבור <code>Yael Doron</code> הערכים הם <code>16</code> ו-<code>10</code>.</p>",
  "hint": "בנו את המחרוזת המרופדת עם <code>||</code>, מדדו אותה ב-<code>LENGTH</code>, ואז חזרו על אותו ביטוי בתוך <code>TRIM</code>.",
  "starter": "",
  "solution": "SELECT name, LENGTH('   ' || name || '   ') AS padded_length, LENGTH(TRIM('   ' || name || '   ')) AS clean_length FROM employees WHERE department = 'Marketing';",
  "explanation": "<p><code>TRIM</code> מסירה רווחים מתחילת המחרוזת ומסופה. את התוצאה קשה לראות בעין כשמסתכלים על טבלה, ולכן כאן מודדים את האורך לפני ואחרי: <code>16</code> תווים הופכים ל-<code>10</code>, כלומר ששת הרווחים המיותרים נעלמו.</p><p>ניקוי רווחים הוא שלב קבוע בעבודה עם נתונים שהגיעו מקבצים או מטפסים. רווח מיותר בסוף ערך גורם לכך שהשוואה כמו <code>name = 'Yael Doron'</code> תיכשל, למרות שהערכים נראים זהים לחלוטין על המסך.</p><p>טעות נפוצה: לצפות ש-<code>TRIM</code> תסיר גם רווחים שבאמצע המחרוזת. היא פועלת רק בקצוות, והרווח שבין השם הפרטי לשם המשפחה נשאר במקומו — להחלפת תווים בתוך המחרוזת משתמשים ב-<code>REPLACE</code>.</p>",
  "checkNames": true,
  "id": 99
 },
 {
  "num": 100,
  "level": 5,
  "title": "החלפת רווחים בקו תחתון",
  "points": 10,
  "tags": [
   "REPLACE",
   "מחרוזות",
   "AS"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>עבור הלקוחות שבהם <code>country</code> הוא <code>UK</code>, הצג את <code>name</code> ולצידו את אותו שם כשכל רווח מוחלף בקו תחתון <code>_</code> — למשל <code>John_Smith</code>.</p><p>העמודה המחושבת חייבת להיקרא בדיוק <code>name_no_spaces</code>. שאר העמודות נשארות בשמן המקורי, בלי <code>AS</code>.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות.</p>",
  "hint": "<code>REPLACE(טקסט, מה מחפשים, במה מחליפים)</code> מקבל שלושה ארגומנטים.",
  "starter": "",
  "solution": "SELECT name, REPLACE(name, ' ', '_') AS name_no_spaces FROM customers WHERE country = 'UK';",
  "explanation": "<p><code>REPLACE</code> מחליפה כל מופע של מחרוזת אחת באחרת. כאן מחפשים רווח בודד <code>' '</code> ומחליפים בקו תחתון <code>'_'</code>, ולכן <code>John Smith</code> הופך ל-<code>John_Smith</code>.</p><p>ההחלפה היא גלובלית: אם היו שני רווחים בשם, שניהם היו מוחלפים. אם המחרוזת המבוקשת אינה מופיעה כלל, <code>REPLACE</code> פשוט מחזירה את הערך המקורי בלי שגיאה.</p><p>טעות נפוצה: להתבלבל בסדר הארגומנטים ולכתוב <code>REPLACE(name, '_', ' ')</code>. זו החלפה בכיוון ההפוך, ומכיוון שאין קווים תחתונים בשמות, התוצאה תהיה זהה למקור ותיראה כאילו הפונקציה לא עבדה.</p>",
  "checkNames": true,
  "id": 100
 },
 {
  "num": 101,
  "level": 6,
  "title": "כמה לקוחות יש",
  "points": 10,
  "tags": [
   "COUNT",
   "צבירה"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג מספר יחיד: כמה שורות יש בטבלה <code>customers</code>.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>12</code>.</p>",
  "hint": "<code>COUNT(*)</code> סופר את כל השורות שחזרו מהשאילתה.",
  "starter": "",
  "solution": "SELECT COUNT(*) FROM customers;",
  "explanation": "<p><code>COUNT(*)</code> היא פונקציית צבירה: היא לא מחזירה ערך לכל שורה, אלא מסכמת את כל השורות לערך אחד. לכן התוצאה היא תמיד שורה אחת עם עמודה אחת, גם אם בטבלה יש אלפי רשומות.</p><p>הכוכבית בתוך <code>COUNT</code> אינה קשורה ל-<code>SELECT *</code>. היא פשוט אומרת ספור שורות שלמות, בלי להתעניין בתוכן של עמודה מסוימת ובלי להתחשב בערכים חסרים.</p><p>טעות נפוצה: לכתוב <code>SELECT name, COUNT(*) FROM customers</code> ולצפות לרשימה. כשמערבבים עמודה רגילה עם פונקציית צבירה בלי <code>GROUP BY</code>, התוצאה היא שורה אחת עם שם אקראי כלשהו — כמעט תמיד לא מה שהתכוונתם אליו.</p>",
  "checkNames": false,
  "id": 101
 },
 {
  "num": 102,
  "level": 6,
  "title": "ספירת הזמנות שהושלמו",
  "points": 10,
  "tags": [
   "COUNT",
   "WHERE",
   "צבירה"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>הצג מספר יחיד: כמה הזמנות בטבלה <code>orders</code> נמצאות בסטטוס <code>completed</code>.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>18</code>.</p>",
  "hint": "קודם מסננים ב-<code>WHERE</code> ורק אז סופרים ב-<code>COUNT(*)</code>.",
  "starter": "",
  "solution": "SELECT COUNT(*) FROM orders WHERE status = 'completed';",
  "explanation": "<p>סדר הפעולות במסד ברור: <code>WHERE</code> פועל ראשון ומשאיר רק את השורות שעומדות בתנאי, ורק עליהן מופעלת פונקציית הצבירה. לכן <code>COUNT(*)</code> כאן סופר הזמנות שהושלמו בלבד.</p><p>זהו הדפוס הנפוץ ביותר בדוחות: שאלה כמו כמה, בכמה או מה הסכום, מלווה כמעט תמיד בתנאי סינון. הוספת <code>WHERE</code> אינה משנה דבר בצורת הפלט — עדיין מתקבלת שורה אחת.</p><p>טעות נפוצה: לכתוב את התנאי אחרי הצבירה בעזרת <code>HAVING</code>. <code>HAVING</code> נועד לסנן קבוצות אחרי <code>GROUP BY</code>, וכשמסננים שורות בודדות לפי ערך בעמודה — המקום הנכון הוא <code>WHERE</code>.</p>",
  "checkNames": false,
  "id": 102
 },
 {
  "num": 103,
  "level": 6,
  "title": "ספירת עמודה מדלגת על NULL",
  "points": 10,
  "tags": [
   "COUNT",
   "NULL"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג מספר יחיד: בכמה שורות בטבלה <code>customers</code> יש ערך בעמודה <code>city</code>. השתמשו ב-<code>COUNT</code> על העמודה עצמה, בלי <code>WHERE</code>.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>11</code>.</p>",
  "hint": "<code>COUNT(city)</code> סופר רק ערכים שאינם <code>NULL</code>.",
  "starter": "",
  "solution": "SELECT COUNT(city) FROM customers;",
  "explanation": "<p>כשכותבים שם עמודה בתוך <code>COUNT</code>, המסד סופר רק את השורות שבהן לעמודה הזו יש ערך. שורות שבהן הערך הוא <code>NULL</code> אינן נספרות, ולכן התוצאה כאן היא <code>11</code> ולא <code>12</code> — ללקוח מספר <code>10</code> אין עיר.</p><p>ההתנהגות הזו הופכת את <code>COUNT(עמודה)</code> לכלי בדיקה נוח: אפשר להשוות אותו למספר השורות הכולל ולדעת מיד כמה ערכים חסרים יש בעמודה.</p><p>טעות נפוצה: לחשוב ש-<code>NULL</code> הוא מחרוזת ריקה או אפס, ולנסות לספור אותו עם <code>WHERE city = ''</code>. <code>NULL</code> אינו שווה לכלום ואפילו לא לעצמו, ולכן הבדיקה היחידה שעובדת עליו היא <code>IS NULL</code>.</p>",
  "checkNames": false,
  "id": 103
 },
 {
  "num": 104,
  "level": 6,
  "title": "השוואה בין שתי ספירות",
  "points": 10,
  "tags": [
   "COUNT",
   "NULL",
   "צבירה"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>בשאילתה אחת, הצג שני מספרים: קודם את מספר כל השורות בטבלה <code>customers</code>, ואחריו את מספר השורות שבהן <code>city</code> אינו ריק.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, 2 עמודות, עם הערכים <code>12</code> ו-<code>11</code>.</p>",
  "hint": "אפשר לכתוב שתי פונקציות צבירה זו לצד זו, מופרדות בפסיק, באותה שאילתה.",
  "starter": "",
  "solution": "SELECT COUNT(*), COUNT(city) FROM customers;",
  "explanation": "<p>ההבדל בין <code>COUNT(*)</code> ל-<code>COUNT(city)</code> הוא בדיוק ההבדל בין ספירת שורות לספירת ערכים. הראשון סופר כל שורה שעברה את הסינון, השני סופר רק שורות שבהן העמודה מלאה, והפער ביניהם הוא מספר ה-<code>NULL</code> בעמודה.</p><p>אפשר לשים כמה פונקציות צבירה באותה רשימת <code>SELECT</code>, והן כולן מחושבות על אותה קבוצת שורות. התוצאה נשארת שורה אחת, ורק מספר העמודות גדל.</p><p>טעות נפוצה: להסיק מהפער שיש בעיה בנתונים. לפעמים <code>NULL</code> הוא מידע לגיטימי — כאן הוא פשוט אומר שלא ידוע באיזו עיר הלקוח גר, וזה שונה מלקוח שגר בעיר ששמה מחרוזת ריקה.</p>",
  "checkNames": false,
  "id": 104
 },
 {
  "num": 105,
  "level": 6,
  "title": "כמה ערים שונות",
  "points": 10,
  "tags": [
   "COUNT",
   "DISTINCT",
   "NULL"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>הצג מספר יחיד: כמה ערים <b>שונות</b> מופיעות בעמודה <code>city</code> בטבלה <code>customers</code>.</p><p>שים לב שללקוח אחד אין עיר כלל — הערך שלו הוא <code>NULL</code>.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>9</code>.</p>",
  "hint": "אפשר לכתוב <code>DISTINCT</code> בתוך הסוגריים של <code>COUNT</code>. שאלה למחשבה: מה קורה ל-<code>NULL</code>?",
  "starter": "",
  "solution": "SELECT COUNT(DISTINCT city) FROM customers;",
  "explanation": "<p><code>COUNT(DISTINCT city)</code> מסיר קודם כפילויות ורק אחר כך סופר. יש <code>12</code> לקוחות, אבל חלקם חולקים עיר — ולכן מתקבל <code>9</code>.</p><p>ל-<code>NULL</code> יש כאן תפקיד: <code>COUNT</code> על עמודה מתעלם משורות שבהן הערך <code>NULL</code>, ולכן הלקוח בלי עיר אינו נספר כלל — לא כערך נפרד ולא כקבוצה.</p><p>טעות נפוצה: לכתוב <code>SELECT DISTINCT COUNT(city)</code>. שם ה-<code>DISTINCT</code> פועל על תוצאת הספירה, מספר יחיד שאין בו כפילויות ממילא, ולכן מתקבל <code>11</code> במקום <code>9</code>.</p>",
  "checkNames": false,
  "id": 105
 },
 {
  "num": 106,
  "level": 6,
  "title": "כמה לקוחות הזמינו בפועל",
  "points": 10,
  "tags": [
   "COUNT",
   "DISTINCT"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>הצג מספר יחיד: כמה לקוחות שונים מופיעים בטבלה <code>orders</code>, לפי העמודה <code>customer_id</code>.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>8</code>.</p>",
  "hint": "לקוח שביצע חמש הזמנות מופיע חמש פעמים בטבלה — <code>DISTINCT</code> מנטרל את הכפילות.",
  "starter": "",
  "solution": "SELECT COUNT(DISTINCT customer_id) FROM orders;",
  "explanation": "<p>בטבלת ההזמנות יש <code>25</code> שורות, אבל אותו לקוח יכול להופיע בכמה מהן. <code>COUNT(DISTINCT customer_id)</code> סופר כל מזהה לקוח פעם אחת בלבד ומחזיר <code>8</code> — כלומר שמונה לקוחות מתוך שנים עשר ביצעו לפחות הזמנה אחת.</p><p>שימו לב להבדל בין השאלות: כמה הזמנות יש הוא <code>COUNT(*)</code>, ואילו כמה לקוחות הזמינו הוא <code>COUNT(DISTINCT customer_id)</code>. אותה טבלה, שתי שאלות שונות לגמרי.</p><p>טעות נפוצה: להסיק מהמספר הזה כמה לקוחות אין להם הזמנות. כדי לענות על כך צריך להסתכל גם על טבלת <code>customers</code>, כי מי שאין לו אף הזמנה כלל אינו מופיע ב-<code>orders</code> אפילו פעם אחת.</p>",
  "checkNames": false,
  "id": 106
 },
 {
  "num": 107,
  "level": 6,
  "title": "סכום כל ההזמנות",
  "points": 10,
  "tags": [
   "SUM",
   "ROUND"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>הצג מספר יחיד: סכום כל הערכים בעמודה <code>total</code> בטבלה <code>orders</code>, מעוגל לשתי ספרות אחרי הנקודה.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>28810</code>.</p>",
  "hint": "<code>SUM</code> מקבל שם עמודה מספרית. עטפו את כל הביטוי ב-<code>ROUND(..., 2)</code>.",
  "starter": "",
  "solution": "SELECT ROUND(SUM(total), 2) FROM orders;",
  "explanation": "<p><code>SUM</code> מחברת את כל הערכים בעמודה לערך אחד. כמו כל פונקציית צבירה, היא מכווצת את כל השורות לשורה אחת, ולכן התוצאה היא מספר בודד ולא רשימה של סכומים.</p><p>העיגול ב-<code>ROUND</code> חשוב כשמסכמים מספרים עשרוניים: חיבור של ערכים בנקודה צפה עלול לייצר זנב ארוך של ספרות, והעיגול מבטיח שהסכום ייראה כמו סכום כסף.</p><p>טעות נפוצה: להשתמש ב-<code>SUM</code> על עמודה שאינה מספרית, למשל <code>SUM(status)</code>. SQLite לא יזרוק שגיאה אלא יחזיר <code>0</code>, וזו תוצאה מטעה שקל לפספס בבדיקה שטחית.</p>",
  "checkNames": false,
  "id": 107
 },
 {
  "num": 108,
  "level": 6,
  "title": "הכנסה מהזמנות שהושלמו",
  "points": 10,
  "tags": [
   "SUM",
   "WHERE"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>הצג מספר יחיד: סכום העמודה <code>total</code> עבור ההזמנות שסטטוסן <code>completed</code> בלבד, מעוגל לשתי ספרות.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>22370</code>.</p>",
  "hint": "צרפו <code>WHERE status = 'completed'</code> לשאילתת ה-<code>SUM</code>.",
  "starter": "",
  "solution": "SELECT ROUND(SUM(total), 2) FROM orders WHERE status = 'completed';",
  "explanation": "<p>הצירוף של <code>SUM</code> עם <code>WHERE</code> הוא הבסיס לכל דוח הכנסות: מסננים תחילה את השורות הרלוונטיות, ורק אותן מחברים. הזמנות שבוטלו או שעדיין ממתינות אינן נכנסות לחישוב.</p><p>שימו לב שההפרש בין הסכום הכולל לסכום המסונן הוא בדיוק הכסף שנמצא בהזמנות שאינן <code>completed</code>. השוואה כזו היא דרך טובה לוודא שהסינון עשה מה שציפיתם.</p><p>טעות נפוצה: לחשוב שהמסד סוכם את הכול ואז מסנן. בפועל הסינון קודם, ולכן שורות שנפסלו ב-<code>WHERE</code> כלל אינן משתתפות בצבירה — וזה גם ההבדל המהותי בין <code>WHERE</code> ל-<code>HAVING</code>.</p>",
  "checkNames": false,
  "id": 108
 },
 {
  "num": 109,
  "level": 6,
  "title": "סך היחידות שנמכרו",
  "points": 10,
  "tags": [
   "SUM",
   "צבירה"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>הצג מספר יחיד: סכום כל הערכים בעמודה <code>quantity</code> בטבלה <code>order_items</code>.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>61</code>.</p>",
  "hint": "כאן אין צורך ב-<code>ROUND</code>, כי <code>quantity</code> היא עמודת מספרים שלמים.",
  "starter": "",
  "solution": "SELECT SUM(quantity) FROM order_items;",
  "explanation": "<p>הטבלה <code>order_items</code> מכילה <code>40</code> שורות, אבל בחלקן נמכרה יותר מיחידה אחת. <code>SUM(quantity)</code> מחבר את הכמויות ומחזיר <code>61</code> — מספר היחידות שנמכרו בפועל, ולא מספר השורות.</p><p>ההבדל בין <code>COUNT(*)</code> ל-<code>SUM(quantity)</code> כאן הוא מהותי: הראשון עונה כמה שורות פריט קיימות, השני עונה כמה פריטים פיזיים יצאו מהמחסן.</p><p>טעות נפוצה: לענות על שאלת כמות בעזרת <code>COUNT</code>. אם בכל שורה יכולה להופיע כמות גדולה מאחת, ספירת שורות תיתן מספר נמוך מהאמת.</p>",
  "checkNames": false,
  "id": 109
 },
 {
  "num": 110,
  "level": 6,
  "title": "מחיר ממוצע של מוצר",
  "points": 10,
  "tags": [
   "AVG",
   "ROUND"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג מספר יחיד: המחיר הממוצע של כל המוצרים, מעוגל לשתי ספרות אחרי הנקודה.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>724.13</code>.</p>",
  "hint": "<code>AVG</code> מחשב ממוצע. עטפו אותו ב-<code>ROUND(..., 2)</code> כדי לקבל מספר קריא.",
  "starter": "",
  "solution": "SELECT ROUND(AVG(price), 2) FROM products;",
  "explanation": "<p><code>AVG</code> מחשב את הממוצע החשבוני: סכום הערכים חלקי מספר הערכים. מכיוון שהתוצאה כמעט תמיד יוצאת עם שובר ארוך, <code>ROUND(AVG(price), 2)</code> הוא הצירוף הסטנדרטי בכל דוח.</p><p>בלי <code>ROUND</code> הייתה חוזרת התוצאה <code>724.1333333333333</code>. זה אותו מספר מבחינה מתמטית, אבל בהצגה למשתמש שתי ספרות אחרי הנקודה הן כמעט תמיד מה שרוצים.</p><p>טעות נפוצה: לצפות ש-<code>AVG</code> יתחשב בשורות עם <code>NULL</code> כאילו הן אפס. <code>AVG</code> מתעלם מ-<code>NULL</code> לגמרי — גם במונה וגם במכנה — ולכן הממוצע מחושב רק על הערכים הקיימים.</p>",
  "checkNames": false,
  "id": 110
 },
 {
  "num": 111,
  "level": 6,
  "title": "שכר ממוצע במחלקת מכירות",
  "points": 10,
  "tags": [
   "AVG",
   "WHERE",
   "ROUND"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>הצג מספר יחיד: השכר הממוצע של עובדי מחלקת <code>Sales</code>, מעוגל לשתי ספרות.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>16500</code>.</p>",
  "hint": "סננו את המחלקה ב-<code>WHERE</code>, ואז חשבו <code>AVG</code> על <code>salary</code>.",
  "starter": "",
  "solution": "SELECT ROUND(AVG(salary), 2) FROM employees WHERE department = 'Sales';",
  "explanation": "<p>הממוצע מחושב רק על השורות ששרדו את <code>WHERE</code>. שלושת עובדי המכירות מרוויחים <code>18000</code>, <code>16500</code> ו-<code>15000</code>, והממוצע שלהם הוא <code>16500</code> בדיוק.</p><p>שימו לב ש-<code>AVG</code> על עמודת מספרים שלמים מחזיר בכל זאת מספר עשרוני, כי החלוקה נעשית בדיוק. לכן <code>ROUND</code> נשאר שימושי גם כאן, גם אם במקרה הזה התוצאה יצאה עגולה.</p><p>טעות נפוצה: לחשב ממוצע של מחלקה אחת ולהשוות אותו לממוצע הכללי בלי לשים לב שהעובד שמרוויח <code>32000</code> מושך את הממוצע הכללי מעלה. ממוצע רגיש מאוד לערכים קיצוניים, ובקבוצות קטנות הרגישות הזו מוקצנת.</p>",
  "checkNames": false,
  "id": 111
 },
 {
  "num": 112,
  "level": 6,
  "title": "המחיר הנמוך ביותר",
  "points": 10,
  "tags": [
   "MIN",
   "צבירה"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>הצג מספר יחיד: המחיר הנמוך ביותר מבין כל המוצרים.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>15</code>.</p>",
  "hint": "<code>MIN</code> מחזיר את הערך הקטן ביותר בעמודה.",
  "starter": "",
  "solution": "SELECT MIN(price) FROM products;",
  "explanation": "<p><code>MIN</code> עוברת על כל הערכים בעמודה ומחזירה את הקטן שבהם. גם היא פונקציית צבירה, ולכן התוצאה היא שורה אחת עם מספר אחד.</p><p>אפשר להגיע לאותו מספר גם עם <code>ORDER BY price LIMIT 1</code>, אבל <code>MIN</code> ברור יותר וקצר יותר כשכל מה שרוצים הוא הערך עצמו.</p><p>טעות נפוצה: לכתוב <code>SELECT name, MIN(price) FROM products</code> ולצפות לקבל את שם המוצר הזול. בלי <code>GROUP BY</code> השם שיחזור אינו מובטח להיות של אותה שורה; כדי לקבל את המוצר עצמו משתמשים ב-<code>ORDER BY price LIMIT 1</code>.</p>",
  "checkNames": false,
  "id": 112
 },
 {
  "num": 113,
  "level": 6,
  "title": "השכר הגבוה ביותר",
  "points": 10,
  "tags": [
   "MAX",
   "צבירה"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>הצג מספר יחיד: השכר הגבוה ביותר בטבלה <code>employees</code>.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>32000</code>.</p>",
  "hint": "<code>MAX</code> הוא ההפך מ-<code>MIN</code>.",
  "starter": "",
  "solution": "SELECT MAX(salary) FROM employees;",
  "explanation": "<p><code>MAX</code> מחזירה את הערך הגדול ביותר בעמודה. יחד עם <code>MIN</code> זהו הזוג שמתאר את טווח הערכים, והוא עובד גם על מספרים, גם על טקסט וגם על תאריכים.</p><p>הפונקציה מתעלמת מערכי <code>NULL</code>, ולכן עמודה שחלק מערכיה חסרים עדיין תחזיר תוצאה תקינה — המקסימום מבין הערכים הקיימים.</p><p>טעות נפוצה: לבלבל בין <code>MAX(salary)</code> לבין <code>COUNT(salary)</code>. הראשון עונה על מה השכר הגבוה, השני על כמה עובדים יש להם שכר רשום, ואלה שתי שאלות שונות לחלוטין.</p>",
  "checkNames": false,
  "id": 113
 },
 {
  "num": 114,
  "level": 6,
  "title": "טווח המחירים בחנות",
  "points": 10,
  "tags": [
   "MIN",
   "MAX",
   "צבירה"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>בשאילתה אחת, הצג את המחיר הנמוך ביותר ואת המחיר הגבוה ביותר מבין כל המוצרים — קודם המינימום ואחריו המקסימום.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, 2 עמודות, עם הערכים <code>15</code> ו-<code>4500</code>.</p>",
  "hint": "שתי פונקציות צבירה באותה רשימת <code>SELECT</code>, מופרדות בפסיק.",
  "starter": "",
  "solution": "SELECT MIN(price), MAX(price) FROM products;",
  "explanation": "<p>אפשר לחשב כמה פונקציות צבירה בשאילתה אחת, וכולן מתייחסות לאותה קבוצת שורות. כאן המסד עובר על הטבלה פעם אחת ומחשב במקביל את המינימום ואת המקסימום.</p><p>שימו לב שהתוצאה נשארת שורה אחת: פונקציות צבירה תמיד מכווצות את כל השורות, ולכן מספר העמודות גדל אך מספר השורות לא. זה גם היתרון — במקום שתי שאילתות נפרדות מקבלים תשובה אחת מסודרת.</p><p>טעות נפוצה: להניח ששתי העמודות מגיעות מאותה שורה בטבלה. המינימום והמקסימום נלקחים ממוצרים שונים לגמרי, והתוצאה מתארת טווח ולא רשומה אחת.</p>",
  "checkNames": false,
  "id": 114
 },
 {
  "num": 115,
  "level": 6,
  "title": "התאריך הראשון והאחרון",
  "points": 10,
  "tags": [
   "MIN",
   "MAX",
   "תאריכים"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>בשאילתה אחת, הצג את תאריך ההזמנה המוקדם ביותר ואת המאוחר ביותר מתוך <code>order_date</code> — קודם המוקדם ואחריו המאוחר.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, 2 עמודות, עם הערכים <code>2024-01-10</code> ו-<code>2024-09-23</code>.</p>",
  "hint": "<code>MIN</code> ו-<code>MAX</code> עובדים גם על תאריכים ששמורים כטקסט בפורמט <code>YYYY-MM-DD</code>.",
  "starter": "",
  "solution": "SELECT MIN(order_date), MAX(order_date) FROM orders;",
  "explanation": "<p>התאריכים שמורים כטקסט, אבל הפורמט <code>YYYY-MM-DD</code> נבחר בדיוק כדי שהשוואת טקסט תיתן את אותה תוצאה כמו השוואת תאריכים. השנה נמצאת בהתחלה, אחריה החודש ואז היום, ולכן סדר האלף-בית זהה לסדר הכרונולוגי.</p><p>מכאן ש-<code>MIN(order_date)</code> מחזיר את ההזמנה המוקדמת ביותר ו-<code>MAX(order_date)</code> את המאוחרת ביותר, בלי צורך בפונקציות תאריך מיוחדות.</p><p>טעות נפוצה: לשמור תאריכים בפורמט כמו <code>10/01/2024</code>. בפורמט כזה ההשוואה הטקסטואלית נשברת — <code>02/01/2025</code> ייחשב קטן מ-<code>10/01/2024</code> — ולכן פורמט <code>YYYY-MM-DD</code> הוא כלל ברזל בעבודה עם SQLite.</p>",
  "checkNames": false,
  "id": 115
 },
 {
  "num": 116,
  "level": 6,
  "title": "העובד האחרון שהתקבל",
  "points": 10,
  "tags": [
   "MAX",
   "WHERE",
   "תאריכים"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>הצג ערך יחיד: תאריך הגיוס המאוחר ביותר מבין עובדי מחלקת <code>Support</code>.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>2023-04-10</code>.</p>",
  "hint": "סננו את המחלקה ב-<code>WHERE</code> והפעילו <code>MAX</code> על <code>hire_date</code>.",
  "starter": "",
  "solution": "SELECT MAX(hire_date) FROM employees WHERE department = 'Support';",
  "explanation": "<p>גם על עמודת תאריכים אפשר להפעיל <code>MAX</code> יחד עם סינון. המסד בוחר תחילה את עובדי מחלקת <code>Support</code>, ומתוכם מחזיר את התאריך הגדול ביותר — כלומר את הגיוס האחרון.</p><p>התוצאה היא ערך אחד, לא שורה של עובד. אם היינו רוצים גם את השם, היינו כותבים <code>ORDER BY hire_date DESC LIMIT 1</code> ומקבלים את השורה השלמה של אותו עובד.</p><p>טעות נפוצה: לחשוב ש-<code>MAX</code> על תאריך מחזיר את הישן ביותר. תאריך מאוחר הוא הערך הגדול יותר, ולכן <code>MAX</code> הוא האחרון בזמן ו-<code>MIN</code> הוא הראשון.</p>",
  "checkNames": false,
  "id": 116
 },
 {
  "num": 117,
  "level": 6,
  "title": "צבירה על ביטוי מחושב",
  "points": 10,
  "tags": [
   "SUM",
   "חישובים",
   "ROUND"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>הצג מספר יחיד: הסכום הכולל של כל שורות פריטי ההזמנה, כלומר סכום המכפלות <code>quantity</code> כפול <code>unit_price</code>, מעוגל לשתי ספרות.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>30669</code>.</p>",
  "hint": "אפשר לשים ביטוי שלם בתוך <code>SUM</code>, למשל <code>SUM(quantity * unit_price)</code>.",
  "starter": "",
  "solution": "SELECT ROUND(SUM(quantity * unit_price), 2) FROM order_items;",
  "explanation": "<p>פונקציית צבירה יכולה לקבל לא רק שם עמודה אלא ביטוי שלם. המסד מחשב תחילה <code>quantity * unit_price</code> בכל שורה בנפרד, ורק אז מחבר את כל התוצאות למספר אחד.</p><p>זהו החישוב שמאחורי כל דוח מכירות: שווי כל שורה מוכפל ונצבר. השילוב של חישוב לכל שורה עם צבירה על כולן הוא הדפוס שחוזר בכל מסד נתונים מסחרי.</p><p>טעות נפוצה: לכתוב <code>SUM(quantity) * SUM(unit_price)</code>. זה מכפיל את סך הכמויות בסך המחירים ומחזיר מספר עצום וחסר משמעות — הכפל חייב להתבצע בתוך כל שורה, לפני החיבור.</p>",
  "checkNames": false,
  "id": 117
 },
 {
  "num": 118,
  "level": 6,
  "title": "ממוצע על ביטוי מחושב",
  "points": 10,
  "tags": [
   "AVG",
   "חישובים",
   "WHERE"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>הצג מספר יחיד: הממוצע של <code>quantity</code> כפול <code>unit_price</code>, רק עבור השורות שבהן <code>quantity</code> גדול מ-<code>1</code>, מעוגל לשתי ספרות.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>185.36</code>.</p>",
  "hint": "אותו ביטוי כמו ב-<code>SUM</code>, אבל בתוך <code>AVG</code>, ועם <code>WHERE</code> על <code>quantity</code>.",
  "starter": "",
  "solution": "SELECT ROUND(AVG(quantity * unit_price), 2) FROM order_items WHERE quantity > 1;",
  "explanation": "<p>גם <code>AVG</code> יודע לקבל ביטוי. כאן מחושב שווי כל שורה, נשמרות רק השורות שבהן נמכרה יותר מיחידה אחת, ומהן מחושב הממוצע.</p><p>הממוצע מחולק במספר השורות שעברו את הסינון, לא במספר השורות בטבלה כולה. לכן שינוי בתנאי ה-<code>WHERE</code> משנה גם את המונה וגם את המכנה, ותוצאה שונה אינה סימן לטעות.</p><p>טעות נפוצה: לחשוב שאפשר לסנן לפי הביטוי המחושב בתוך <code>WHERE</code> בעזרת הכינוי שנתנו לו ב-<code>SELECT</code>. הכינוי עדיין אינו קיים בשלב ה-<code>WHERE</code>, ולכן צריך לכתוב שם את הביטוי המלא.</p>",
  "checkNames": false,
  "id": 118
 },
 {
  "num": 119,
  "level": 6,
  "title": "שתי צבירות בשאילתה אחת",
  "points": 10,
  "tags": [
   "COUNT",
   "AVG",
   "WHERE"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>עבור ההזמנות שסטטוסן <code>completed</code>, הצג בשאילתה אחת שני ערכים: קודם את מספר ההזמנות, ואחריו את הממוצע של <code>total</code> מעוגל לשתי ספרות.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, 2 עמודות, עם הערכים <code>18</code> ו-<code>1242.78</code>.</p>",
  "hint": "<code>COUNT(*)</code> ו-<code>AVG(total)</code> יכולים לחיות באותה שאילתה, עם <code>WHERE</code> משותף.",
  "starter": "",
  "solution": "SELECT COUNT(*), ROUND(AVG(total), 2) FROM orders WHERE status = 'completed';",
  "explanation": "<p>שתי הפונקציות פועלות על אותה קבוצת שורות — אלה שעברו את <code>WHERE</code>. המסד סופר אותן ומחשב את הממוצע שלהן במעבר אחד, ולכן זו שאילתה יעילה יותר משתי שאילתות נפרדות.</p><p>שילוב של ספירה וממוצע הוא כמעט חובה בדוחות: הממוצע לבדו מטעה אם אינך יודע על כמה שורות הוא מבוסס. ממוצע של שמונה עשרה הזמנות אמין הרבה יותר מממוצע של שתיים.</p><p>טעות נפוצה: להוסיף לשאילתה עמודה רגילה כמו <code>order_id</code> כדי לראות איזו הזמנה זו. פונקציות צבירה מתארות את כל הקבוצה, ואין הזמנה בודדת שאפשר להצמיד אליהן.</p>",
  "checkNames": false,
  "id": 119
 },
 {
  "num": 120,
  "level": 6,
  "title": "סיכום מלא של המוצרים",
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
  "desc": "<p>בשאילתה אחת על הטבלה <code>products</code>, הצג ארבעה ערכים בסדר הזה: מספר המוצרים, המחיר הנמוך ביותר, המחיר הגבוה ביותר, והמחיר הממוצע מעוגל לשתי ספרות.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, 4 עמודות, עם הערכים <code>15</code>, <code>15</code>, <code>4500</code> ו-<code>724.13</code>.</p>",
  "hint": "ארבע פונקציות צבירה זו לצד זו, מופרדות בפסיקים, בסדר שנדרש בשאלה.",
  "starter": "",
  "solution": "SELECT COUNT(*), MIN(price), MAX(price), ROUND(AVG(price), 2) FROM products;",
  "explanation": "<p>זהו סיכום סטטיסטי קלאסי של עמודה אחת: כמה ערכים יש, מה הקטן, מה הגדול ומה הממוצע. כל ארבע הפונקציות מחושבות על אותן <code>15</code> שורות, והתוצאה כולה נדחסת לשורה אחת.</p><p>שימו לב שהערך <code>15</code> מופיע פעמיים מסיבות שונות לגמרי: פעם כמספר המוצרים בטבלה ופעם כמחיר של <code>Notebook A4</code>. צירוף מקרים כזה הוא תזכורת טובה לקרוא את כותרות העמודות ולא רק את המספרים.</p><p>טעות נפוצה: לצפות שמספר העמודות ישפיע על מספר השורות. שאילתת צבירה בלי <code>GROUP BY</code> מחזירה תמיד בדיוק שורה אחת — גם עם עמודה אחת וגם עם עשר.</p>",
  "checkNames": false,
  "id": 120
 },
 {
  "num": 121,
  "level": 7,
  "title": "ספירת הזמנות לפי סטטוס",
  "points": 10,
  "tags": [
   "GROUP BY",
   "COUNT"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>מהטבלה <code>orders</code>, הצג עבור כל ערך של <code>status</code> את הסטטוס ואת מספר ההזמנות שיש בו. שתי עמודות: קודם <code>status</code>, אחריה <code>COUNT(*)</code>.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות: <code>cancelled</code> עם <code>3</code>, <code>completed</code> עם <code>18</code>, ו-<code>pending</code> עם <code>4</code>.</p>",
  "hint": "<code>GROUP BY status</code> מאחד את כל השורות בעלות אותו סטטוס לקבוצה אחת, ו-<code>COUNT(*)</code> סופר כמה שורות יש בכל קבוצה.",
  "starter": "",
  "solution": "SELECT status, COUNT(*) FROM orders GROUP BY status;",
  "explanation": "<p><code>GROUP BY status</code> אומר למסד: אל תחזיר לי 25 שורות, אלא חלק אותן לערמות לפי הערך שבעמודה <code>status</code>. בנתונים שלנו יש שלושה ערכים שונים בלבד, ולכן נוצרות שלוש ערמות ומתקבלות שלוש שורות בתוצאה.</p><p>אחרי החלוקה, כל פונקציית צבירה שנכתוב ברשימת ה-<code>SELECT</code> פועלת בנפרד על כל ערמה. <code>COUNT(*)</code> אינו סופר את כל הטבלה אלא רק את השורות של הקבוצה הנוכחית, ולכן ליד <code>completed</code> מופיע <code>18</code> וליד <code>pending</code> מופיע <code>4</code>.</p><p>טעות נפוצה: לכתוב <code>SELECT status, COUNT(*) FROM orders</code> בלי <code>GROUP BY</code>. בלי חלוקה לקבוצות מתקבלת שורה אחת בלבד, עם הספירה של כל הטבלה וסטטוס שרירותי לצידה — לא מה שהתבקש.</p>",
  "checkNames": false,
  "id": 121
 },
 {
  "num": 122,
  "level": 7,
  "title": "כמה מוצרים בכל קטגוריה",
  "points": 10,
  "tags": [
   "GROUP BY",
   "COUNT",
   "products"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מהטבלה <code>products</code>, הצג את <code>category</code> ואת מספר המוצרים בכל קטגוריה, בשתי עמודות בסדר הזה.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 2 עמודות: <code>Accessories</code> עם <code>3</code>, <code>Electronics</code> עם <code>5</code>, <code>Furniture</code> עם <code>4</code>, ו-<code>Stationery</code> עם <code>3</code>.</p>",
  "hint": "אותו מבנה כמו ספירה לפי סטטוס, רק שהפעם עמודת הקיבוץ היא <code>category</code>.",
  "starter": "",
  "solution": "SELECT category, COUNT(*) FROM products GROUP BY category;",
  "explanation": "<p>הטבלה <code>products</code> מכילה 15 מוצרים, אבל רק ארבעה ערכים שונים בעמודה <code>category</code>. <code>GROUP BY category</code> מקבץ את 15 השורות לארבע קבוצות, ו-<code>COUNT(*)</code> מדווח על גודל כל קבוצה.</p><p>שימו לב שסכום המספרים בתוצאה הוא <code>3 + 5 + 4 + 3 = 15</code> — בדיוק מספר השורות בטבלה. זו בדיקה טובה: קיבוץ אינו מוסיף ואינו מוחק שורות, הוא רק מארגן אותן מחדש.</p><p>טעות נפוצה: לחשוב שצריך לכתוב <code>DISTINCT</code> כדי לקבל כל קטגוריה פעם אחת. <code>GROUP BY</code> כבר מבטיח שכל קבוצה מופיעה בשורה אחת, ולכן <code>DISTINCT</code> מיותר כאן.</p>",
  "checkNames": false,
  "id": 122
 },
 {
  "num": 123,
  "level": 7,
  "title": "מספר עובדים בכל מחלקה",
  "points": 10,
  "tags": [
   "GROUP BY",
   "COUNT",
   "employees"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>מהטבלה <code>employees</code>, הצג את <code>department</code> ואת מספר העובדים בכל מחלקה, בשתי עמודות בסדר הזה.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות. למשל <code>IT</code> עם <code>3</code> ו-<code>Management</code> עם <code>1</code>.</p>",
  "hint": "קבצו לפי <code>department</code> וספרו את השורות בכל קבוצה עם <code>COUNT(*)</code>.",
  "starter": "",
  "solution": "SELECT department, COUNT(*) FROM employees GROUP BY department;",
  "explanation": "<p>יש 12 עובדים בחברה, המחולקים לחמש מחלקות. <code>GROUP BY department</code> יוצר קבוצה לכל שם מחלקה, גם אם בקבוצה יש עובד יחיד — <code>Management</code> מקבלת שורה משלה עם הערך <code>1</code>.</p><p>זו נקודה חשובה: קבוצה בת שורה אחת היא קבוצה לגיטימית לחלוטין. <code>GROUP BY</code> לא מסנן שום דבר, הוא רק מארגן. סינון קבוצות קטנות מדי נעשה בהמשך בעזרת <code>HAVING</code>.</p><p>טעות נפוצה: להוסיף לרשימת ה-<code>SELECT</code> עמודה שאינה בקיבוץ, למשל <code>name</code>. במקרה כזה SQLite יבחר שם שרירותי מתוך הקבוצה, והתוצאה תיראה נכונה אך תהיה מטעה.</p>",
  "checkNames": false,
  "id": 123
 },
 {
  "num": 124,
  "level": 7,
  "title": "סכום ההזמנות לפי סטטוס",
  "points": 10,
  "tags": [
   "GROUP BY",
   "SUM"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>מהטבלה <code>orders</code>, הצג עבור כל <code>status</code> את הסטטוס ואת סכום כל ערכי <code>total</code> באותו סטטוס. שתי עמודות בסדר הזה.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות: <code>cancelled</code> עם <code>950</code>, <code>completed</code> עם <code>22370</code>, ו-<code>pending</code> עם <code>5490</code>.</p>",
  "hint": "אותה חלוקה לקבוצות כמו בספירה, אבל במקום <code>COUNT(*)</code> משתמשים ב-<code>SUM(total)</code>.",
  "starter": "",
  "solution": "SELECT status, SUM(total) FROM orders GROUP BY status;",
  "explanation": "<p>אחרי ש-<code>GROUP BY status</code> חילק את ההזמנות לשלוש קבוצות, <code>SUM(total)</code> מחשב את הסכום בתוך כל קבוצה בנפרד. כך רואים בבת אחת כמה כסף נכנס מהזמנות שהושלמו, כמה תלוי ועומד וכמה ירד לטמיון.</p><p>שימו לב להבדל בין <code>COUNT</code> ל-<code>SUM</code>: הראשון סופר שורות ואינו מסתכל על הערכים כלל, השני מחבר ערכים מספריים מעמודה מסוימת. לקבוצה <code>cancelled</code> יש 3 שורות אבל סכום של <code>950</code> — שני מספרים שונים לגמרי.</p><p>טעות נפוצה: לכתוב <code>SUM(*)</code>. הכוכבית מותרת רק ב-<code>COUNT</code>, ולכל שאר פונקציות הצבירה חייבים למסור שם של עמודה או ביטוי.</p>",
  "checkNames": false,
  "id": 124
 },
 {
  "num": 125,
  "level": 7,
  "title": "מלאי כולל לפי קטגוריה",
  "points": 10,
  "tags": [
   "GROUP BY",
   "SUM",
   "products"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מהטבלה <code>products</code>, הצג את <code>category</code> ואת סך כל היחידות במלאי באותה קטגוריה, כלומר סכום העמודה <code>stock</code>. שתי עמודות בסדר הזה.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 2 עמודות: <code>Accessories</code> עם <code>245</code>, <code>Electronics</code> עם <code>265</code>, <code>Furniture</code> עם <code>107</code>, ו-<code>Stationery</code> עם <code>1250</code>.</p>",
  "hint": "<code>GROUP BY category</code> ואז <code>SUM(stock)</code> בתוך רשימת ה-<code>SELECT</code>.",
  "starter": "",
  "solution": "SELECT category, SUM(stock) FROM products GROUP BY category;",
  "explanation": "<p>שאלת מלאי היא דוגמה קלאסית לצבירה לפי קבוצה: לא מעניין אותנו כמה יחידות יש מכל מוצר בנפרד, אלא כמה יש בסך הכול בכל קטגוריה. <code>SUM(stock)</code> מחבר את מלאי המוצרים ששייכים לאותה קטגוריה.</p><p>התוצאה חושפת דבר מעניין: ל-<code>Stationery</code> יש רק שלושה מוצרים אבל המלאי הגדול ביותר, ואילו ל-<code>Furniture</code> יש ארבעה מוצרים והמלאי הקטן ביותר. מספר השורות בקבוצה ומספר היחידות בה הם שני דברים שונים.</p><p>טעות נפוצה: להשתמש ב-<code>COUNT(stock)</code> כשמתכוונים לסכום. <code>COUNT</code> יחזיר את מספר המוצרים בקטגוריה, לא את מספר היחידות במלאי.</p>",
  "checkNames": false,
  "id": 125
 },
 {
  "num": 126,
  "level": 7,
  "title": "מחיר ממוצע בכל קטגוריה",
  "points": 10,
  "tags": [
   "GROUP BY",
   "AVG",
   "ROUND"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מהטבלה <code>products</code>, הצג את <code>category</code> ואת המחיר הממוצע בקטגוריה, מעוגל לשתי ספרות אחרי הנקודה בעזרת <code>ROUND</code>. שתי עמודות בסדר הזה.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 2 עמודות: <code>Accessories</code> עם <code>201.67</code>, <code>Electronics</code> עם <code>1271</code>, <code>Furniture</code> עם <code>955</code>, ו-<code>Stationery</code> עם <code>27.33</code>.</p>",
  "hint": "עטפו את פונקציית הצבירה בעיגול: <code>ROUND(AVG(price), 2)</code>.",
  "starter": "",
  "solution": "SELECT category, ROUND(AVG(price), 2) FROM products GROUP BY category;",
  "explanation": "<p><code>AVG(price)</code> מחשב ממוצע בתוך כל קבוצה: הוא מחבר את המחירים של מוצרי הקטגוריה ומחלק במספרם. מכיוון שמדובר בחילוק, התוצאה יוצאת לעיתים עם שובר אינסופי כמו <code>201.66666666666666</code>, ולכן העיגול חיוני.</p><p>אפשר לעטוף את הצבירה בפונקציה רגילה — <code>ROUND</code> מקבל את המספר ש-<code>AVG</code> החזיר ומעגל אותו. הסדר חשוב: קודם מחשבים ממוצע על כל הקבוצה, ורק אחר כך מעגלים את התוצאה הסופית.</p><p>טעות נפוצה: לכתוב <code>AVG(ROUND(price, 2))</code>. זה מעגל כל מחיר בנפרד לפני החישוב ועלול לתת מספר מעט שונה, וגם אינו מבטיח שהתוצאה הסופית תהיה מעוגלת.</p>",
  "checkNames": false,
  "id": 126
 },
 {
  "num": 127,
  "level": 7,
  "title": "שכר ממוצע לפי מחלקה",
  "points": 10,
  "tags": [
   "GROUP BY",
   "AVG",
   "employees"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>מהטבלה <code>employees</code>, הצג את <code>department</code> ואת השכר הממוצע במחלקה, מעוגל לשתי ספרות אחרי הנקודה. שתי עמודות בסדר הזה.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות. למשל <code>Support</code> עם <code>11500</code> ו-<code>Marketing</code> עם <code>15500</code>.</p>",
  "hint": "<code>GROUP BY department</code>, וברשימת ה-<code>SELECT</code> <code>ROUND(AVG(salary), 2)</code>.",
  "starter": "",
  "solution": "SELECT department, ROUND(AVG(salary), 2) FROM employees GROUP BY department;",
  "explanation": "<p>השוואת שכר ממוצע בין מחלקות היא בדיוק סוג השאלה ש-<code>GROUP BY</code> נועד לה. במקום להריץ חמש שאילתות נפרדות עם <code>WHERE department = ...</code>, שאילתה אחת מחזירה את כל התמונה.</p><p>למחלקה <code>Management</code> יש עובדת אחת בלבד, ולכן הממוצע שלה שווה בדיוק לשכר של אותה עובדת. ממוצע של קבוצה בת איבר יחיד הוא האיבר עצמו — התנהגות הגיונית שכדאי לזכור כשקוראים דוחות.</p><p>טעות נפוצה: לצפות שהממוצע של הממוצעים יהיה שווה לממוצע הכללי של כל העובדים. מכיוון שהמחלקות אינן בגודל זהה, שני המספרים שונים זה מזה.</p>",
  "checkNames": false,
  "id": 127
 },
 {
  "num": 128,
  "level": 7,
  "title": "שכר מינימלי ומקסימלי במחלקה",
  "points": 10,
  "tags": [
   "GROUP BY",
   "MIN",
   "MAX"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>מהטבלה <code>employees</code>, הצג עבור כל מחלקה שלוש עמודות בסדר הזה: <code>department</code>, השכר הנמוך ביותר במחלקה, והשכר הגבוה ביותר במחלקה.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 3 עמודות. למשל בשורה של <code>Sales</code> יופיעו <code>15000</code> ו-<code>18000</code>.</p>",
  "hint": "אפשר לכתוב כמה פונקציות צבירה זו לצד זו על אותה קבוצה: <code>MIN(salary), MAX(salary)</code>.",
  "starter": "",
  "solution": "SELECT department, MIN(salary), MAX(salary) FROM employees GROUP BY department;",
  "explanation": "<p>לכל קבוצה אפשר לחשב יותר מערך אחד. כאן <code>MIN(salary)</code> ו-<code>MAX(salary)</code> פועלים על אותה חלוקה בדיוק, ולכן שני המספרים בכל שורה שייכים לאותה מחלקה ומתארים את הטווח שלה.</p><p>אצל <code>Management</code> שני הערכים זהים ושווים ל-<code>32000</code>, כי במחלקה עובדת רק אדם אחד. במחלקות אחרות הפער בין המינימום למקסימום מספר על מבנה השכר בתוך הצוות.</p><p>טעות נפוצה: לחשוב שהתוצאה מציגה את שמו של העובד המרוויח הכי הרבה. <code>MAX(salary)</code> מחזיר מספר בלבד; אם נוסיף <code>name</code> לרשימה, השם שיוצג לא בהכרח יהיה של אותו עובד.</p>",
  "checkNames": false,
  "id": 128
 },
 {
  "num": 129,
  "level": 7,
  "title": "כמה הזמנות לכל לקוח",
  "points": 10,
  "tags": [
   "GROUP BY",
   "COUNT",
   "orders"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>מהטבלה <code>orders</code>, הצג את <code>customer_id</code> ואת מספר ההזמנות של אותו לקוח, בשתי עמודות בסדר הזה.</p><p><b>הפלט הצפוי:</b></p><p>8 שורות, 2 עמודות. ללקוח <code>1</code> יש <code>4</code> הזמנות, ולכל שאר הלקוחות שברשימה יש <code>3</code>.</p>",
  "hint": "קבצו לפי <code>customer_id</code>. שימו לב שיופיעו רק לקוחות שיש להם לפחות הזמנה אחת.",
  "starter": "",
  "solution": "SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id;",
  "explanation": "<p>בטבלה <code>orders</code> יש 25 הזמנות, אבל רק שמונה ערכים שונים בעמודה <code>customer_id</code>. לכן הקיבוץ מחזיר שמונה שורות — אחת לכל לקוח שהזמין לפחות פעם אחת.</p><p>נקודה חשובה: לקוחות שאין להם אף הזמנה כלל אינם מופיעים בתוצאה. הם פשוט לא קיימים בטבלה <code>orders</code>, ולכן אין להם קבוצה. כדי לראות גם אותם, עם <code>0</code>, נצטרך <code>LEFT JOIN</code> אל טבלת הלקוחות — נושא שנלמד בהמשך.</p><p>טעות נפוצה: לצפות ל-12 שורות, כמספר הלקוחות בטבלה <code>customers</code>. הקיבוץ מתייחס רק לשורות שקיימות בטבלה שעליה מריצים אותו.</p>",
  "checkNames": false,
  "id": 129
 },
 {
  "num": 130,
  "level": 7,
  "title": "כמות שנמכרה מכל מוצר",
  "points": 10,
  "tags": [
   "GROUP BY",
   "SUM",
   "order_items"
  ],
  "tables": [
   "order_items"
  ],
  "desc": "<p>מהטבלה <code>order_items</code>, הצג את <code>product_id</code> ואת סך הכמות שהוזמנה מאותו מוצר, כלומר סכום העמודה <code>quantity</code>. שתי עמודות בסדר הזה.</p><p><b>הפלט הצפוי:</b></p><p>15 שורות, 2 עמודות. למוצר <code>10</code> נמכרו <code>11</code> יחידות, ולמוצר <code>7</code> נמכרו <code>2</code>.</p>",
  "hint": "כל מוצר עשוי להופיע בכמה הזמנות; <code>GROUP BY product_id</code> מאחד אותן ו-<code>SUM(quantity)</code> מחבר את הכמויות.",
  "starter": "",
  "solution": "SELECT product_id, SUM(quantity) FROM order_items GROUP BY product_id;",
  "explanation": "<p>הטבלה <code>order_items</code> מכילה 40 שורות, ובכל אחת מוצר אחד בתוך הזמנה אחת. אותו מוצר יכול להופיע בכמה שורות שונות, ולכן כדי לדעת כמה יחידות נמכרו ממנו בסך הכול חייבים לחבר את כל שורות המוצר.</p><p><code>GROUP BY product_id</code> מקבץ את השורות לפי המוצר ו-<code>SUM(quantity)</code> מסכם את הכמויות בכל קבוצה. במקרה שלנו כל 15 המוצרים מופיעים לפחות פעם אחת, ולכן מתקבלות 15 שורות.</p><p>טעות נפוצה: לספור במקום לסכם. <code>COUNT(*)</code> היה מחזיר בכמה הזמנות שונות המוצר מופיע, ולא כמה יחידות ממנו נמכרו — למשל למוצר <code>10</code> יש רק ארבע שורות אך <code>11</code> יחידות.</p>",
  "checkNames": false,
  "id": 130
 },
 {
  "num": 131,
  "level": 7,
  "title": "קיבוץ לפי שתי עמודות",
  "points": 10,
  "tags": [
   "GROUP BY",
   "שתי עמודות",
   "COUNT"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>מהטבלה <code>customers</code>, הצג שלוש עמודות בסדר הזה: <code>country</code>, <code>is_active</code>, ומספר הלקוחות שיש להם בדיוק אותו צירוף של מדינה וסטטוס פעילות.</p><p><b>הפלט הצפוי:</b></p><p>7 שורות, 3 עמודות. למשל <code>Israel</code> עם <code>1</code> ו-<code>4</code>, וגם <code>Israel</code> עם <code>0</code> ו-<code>1</code>.</p>",
  "hint": "אפשר לרשום כמה עמודות אחרי <code>GROUP BY</code>, מופרדות בפסיק. כל צירוף ערכים שונה הופך לקבוצה נפרדת.",
  "starter": "",
  "solution": "SELECT country, is_active, COUNT(*) FROM customers GROUP BY country, is_active;",
  "explanation": "<p>כשכותבים <code>GROUP BY country, is_active</code>, המסד אינו יוצר קבוצה לכל מדינה וקבוצה לכל סטטוס בנפרד, אלא קבוצה לכל <b>צירוף</b> של השניים. <code>Israel</code> מופיעה פעמיים: פעם עם <code>is_active = 1</code> ופעם עם <code>0</code>.</p><p>מספר הקבוצות תלוי בנתונים בלבד. תיאורטית יכולות להיות עשר קבוצות (חמש מדינות כפול שני סטטוסים), אבל בפועל מופיעות רק שבע — צירופים שאין להם אף שורה פשוט אינם קיימים בתוצאה.</p><p>טעות נפוצה: לחשוב שהסדר <code>GROUP BY country, is_active</code> קובע גם את סדר השורות בפלט. הוא קובע רק את הגדרת הקבוצות; אם רוצים סדר מסוים בתוצאה, צריך <code>ORDER BY</code> מפורש.</p>",
  "checkNames": false,
  "id": 131
 },
 {
  "num": 132,
  "level": 7,
  "title": "הזמנות לפי לקוח וסטטוס",
  "points": 10,
  "tags": [
   "GROUP BY",
   "שתי עמודות",
   "orders"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>מהטבלה <code>orders</code>, הצג שלוש עמודות בסדר הזה: <code>customer_id</code>, <code>status</code>, ומספר ההזמנות של אותו לקוח באותו סטטוס.</p><p><b>הפלט הצפוי:</b></p><p>15 שורות, 3 עמודות. ללקוח <code>1</code> יש שלוש שורות — אחת לכל סטטוס — וללקוח <code>2</code> שורה אחת בלבד.</p>",
  "hint": "קבצו לפי שתי העמודות יחד: <code>GROUP BY customer_id, status</code>.",
  "starter": "",
  "solution": "SELECT customer_id, status, COUNT(*) FROM orders GROUP BY customer_id, status;",
  "explanation": "<p>קיבוץ לפי שתי עמודות נותן פירוט צולב: לכל לקוח נראה בנפרד כמה הזמנות הושלמו, כמה ממתינות וכמה בוטלו. לקוח שכל הזמנותיו הושלמו יקבל שורה אחת בלבד, ולקוח מגוון יותר יקבל עד שלוש.</p><p>סכום כל ערכי הספירה בתוצאה הוא <code>25</code> — כל הזמנה נספרת בדיוק פעם אחת, בקבוצה שמתאימה לצירוף שלה. שום שורה אינה הולכת לאיבוד ושום שורה אינה נספרת פעמיים.</p><p>טעות נפוצה: לכתוב שני <code>GROUP BY</code> נפרדים או לקבץ רק לפי עמודה אחת ולהוסיף את השנייה ל-<code>SELECT</code>. כל עמודה שאינה בתוך פונקציית צבירה צריכה להופיע ברשימת הקיבוץ.</p>",
  "checkNames": false,
  "id": 132
 },
 {
  "num": 133,
  "level": 7,
  "title": "סינון לפני הקיבוץ",
  "points": 10,
  "tags": [
   "WHERE",
   "GROUP BY",
   "COUNT"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מהטבלה <code>products</code>, התייחס רק למוצרים שמחירם קטן מ-<code>500</code>, וספור אותם לפי קטגוריה. שתי עמודות: <code>category</code> ואחריה מספר המוצרים הזולים בקטגוריה.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 2 עמודות: <code>Accessories</code> עם <code>3</code>, <code>Electronics</code> עם <code>3</code>, <code>Furniture</code> עם <code>1</code>, ו-<code>Stationery</code> עם <code>3</code>.</p>",
  "hint": "<code>WHERE</code> נכתב לפני <code>GROUP BY</code> ומסנן שורות בודדות עוד לפני שנוצרות הקבוצות.",
  "starter": "",
  "solution": "SELECT category, COUNT(*) FROM products WHERE price < 500 GROUP BY category;",
  "explanation": "<p>סדר הפעולות במסד הוא קבוע: קודם <code>FROM</code>, אחר כך <code>WHERE</code>, ורק אז <code>GROUP BY</code>. כלומר המוצרים היקרים נזרקים החוצה לפני שנוצרות הקבוצות, והספירה מתייחסת רק למה שנשאר.</p><p>לכן <code>Electronics</code> יורדת מ-<code>5</code> ל-<code>3</code> ו-<code>Furniture</code> יורדת מ-<code>4</code> ל-<code>1</code>. הקטגוריות עצמן עדיין מופיעות, כי בכל אחת מהן נשאר לפחות מוצר זול אחד.</p><p>טעות נפוצה: לנסות לכתוב <code>WHERE</code> אחרי <code>GROUP BY</code>. זו שגיאת תחביר; אחרי הקיבוץ הסינון נעשה ב-<code>HAVING</code> בלבד.</p>",
  "checkNames": false,
  "id": 133
 },
 {
  "num": 134,
  "level": 7,
  "title": "מיון לפי ערך הצבירה",
  "points": 10,
  "tags": [
   "GROUP BY",
   "MAX",
   "ORDER BY"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מהטבלה <code>products</code>, הצג את <code>category</code> ואת המחיר הגבוה ביותר בקטגוריה, ומיין את התוצאה לפי המחיר הגבוה ביותר מהגדול לקטן.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 2 עמודות, בסדר: <code>Electronics</code> עם <code>4500</code>, <code>Furniture</code> עם <code>2100</code>, <code>Accessories</code> עם <code>320</code>, <code>Stationery</code> עם <code>45</code>.</p>",
  "hint": "מותר לכתוב את פונקציית הצבירה גם בתוך <code>ORDER BY</code>, למשל <code>ORDER BY MAX(price) DESC</code>.",
  "starter": "",
  "solution": "SELECT category, MAX(price) FROM products GROUP BY category ORDER BY MAX(price) DESC;",
  "explanation": "<p><code>ORDER BY</code> פועל בסוף התהליך, אחרי שהקבוצות כבר חושבו. לכן אפשר למיין לפי הערך המחושב עצמו ולא רק לפי עמודת הקיבוץ — כאן לפי המחיר הגבוה ביותר בכל קטגוריה.</p><p>התוצאה מדרגת את הקטגוריות לפי המוצר היקר ביותר שבהן, ומראה מיד ש-<code>Electronics</code> מכילה את הפריט היקר בחנות ואילו <code>Stationery</code> כולה זולה.</p><p>טעות נפוצה: לחשוב שהמיון קורה לפני הקיבוץ ולכן משפיע על התוצאות. שינוי <code>ORDER BY</code> לעולם אינו משנה את הערכים המחושבים, רק את סדר הצגתם.</p>",
  "checkNames": false,
  "id": 134
 },
 {
  "num": 135,
  "level": 7,
  "title": "הזמנות בכל חודש",
  "points": 10,
  "tags": [
   "GROUP BY",
   "strftime",
   "תאריכים"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>מהטבלה <code>orders</code>, הצג עבור כל חודש את החודש ואת מספר ההזמנות בו. את החודש הפיקו מהעמודה <code>order_date</code> בעזרת <code>strftime('%Y-%m', order_date)</code>. שתי עמודות בסדר הזה.</p><p><b>הפלט הצפוי:</b></p><p>9 שורות, 2 עמודות: <code>2024-01</code> עם <code>3</code>, <code>2024-03</code> עם <code>4</code>, <code>2024-09</code> עם <code>2</code> וכן הלאה.</p>",
  "hint": "אפשר לקבץ לפי ביטוי ולא רק לפי עמודה — כתבו את אותו <code>strftime(...)</code> גם ב-<code>SELECT</code> וגם ב-<code>GROUP BY</code>.",
  "starter": "",
  "solution": "SELECT strftime('%Y-%m', order_date), COUNT(*) FROM orders GROUP BY strftime('%Y-%m', order_date);",
  "explanation": "<p>קיבוץ לפי <code>order_date</code> עצמו היה חסר תועלת: כמעט לכל הזמנה יש תאריך ייחודי, ולכן היינו מקבלים 25 קבוצות בנות שורה אחת. <code>strftime('%Y-%m', order_date)</code> חותך את היום ומשאיר רק שנה וחודש, ובכך יוצר קבוצות משמעותיות.</p><p>זה הרעיון של קיבוץ לפי ביטוי מחושב: אנחנו ממציאים עמודה חדשה שאינה קיימת בטבלה, וממנה בונים את הקבוצות. אותו ביטוי חייב להופיע גם ב-<code>SELECT</code> וגם ב-<code>GROUP BY</code> כדי שהתוצאה תהיה עקבית.</p><p>טעות נפוצה: לשכוח את המרכאות סביב <code>'%Y-%m'</code> או לכתוב אותיות קטנות. <code>%Y</code> באות גדולה מחזיר שנה בת ארבע ספרות, ו-<code>%m</code> באות קטנה מחזיר חודש — ההבחנה בין גודל האותיות משמעותית.</p>",
  "checkNames": false,
  "id": 135
 },
 {
  "num": 136,
  "level": 7,
  "title": "הקטגוריה הגדולה ביותר",
  "points": 10,
  "tags": [
   "GROUP BY",
   "ORDER BY",
   "LIMIT"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מהטבלה <code>products</code>, מצא את הקטגוריה שיש בה הכי הרבה מוצרים. הצג שתי עמודות — <code>category</code> ומספר המוצרים — ורק את השורה המובילה.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, 2 עמודות: <code>Electronics</code> עם <code>5</code>.</p>",
  "hint": "קבצו, מיינו לפי הספירה בסדר יורד, ואז <code>LIMIT 1</code> כדי להשאיר רק את הראשונה.",
  "starter": "",
  "solution": "SELECT category, COUNT(*) FROM products GROUP BY category ORDER BY COUNT(*) DESC LIMIT 1;",
  "explanation": "<p>הצירוף <code>GROUP BY</code> ואחריו <code>ORDER BY ... DESC LIMIT 1</code> הוא המתכון הסטנדרטי לשאלת \"מי הכי גדול\". תחילה מחשבים ערך לכל קבוצה, אחר כך מסדרים את הקבוצות מהגדולה לקטנה, ולבסוף חותכים ומשאירים אחת.</p><p>סדר הביצוע הוא בדיוק כפי שהוא נכתב: <code>LIMIT</code> פועל אחרון, על התוצאה הממוינת. אילו היינו מוותרים על המיון, <code>LIMIT 1</code> היה מחזיר קבוצה שרירותית ולא בהכרח את הגדולה.</p><p>טעות נפוצה: לנסות <code>MAX(COUNT(*))</code>. קינון של פונקציות צבירה זו בתוך זו אינו חוקי ב-SQLite, והדרך הפשוטה להשיג את אותה מטרה היא מיון וחיתוך.</p>",
  "checkNames": false,
  "id": 136
 },
 {
  "num": 137,
  "level": 7,
  "title": "מחלקות עם יותר משני עובדים",
  "points": 10,
  "tags": [
   "HAVING",
   "COUNT",
   "GROUP BY"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>מהטבלה <code>employees</code>, הצג רק את המחלקות שיש בהן יותר משני עובדים. שתי עמודות: <code>department</code> ואחריה מספר העובדים.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות: <code>IT</code>, <code>Sales</code> ו-<code>Support</code>, כל אחת עם <code>3</code>.</p>",
  "hint": "אחרי <code>GROUP BY</code> אפשר לסנן קבוצות עם <code>HAVING COUNT(*) &gt; 2</code>.",
  "starter": "",
  "solution": "SELECT department, COUNT(*) FROM employees GROUP BY department HAVING COUNT(*) > 2;",
  "explanation": "<p><code>HAVING</code> הוא ה-<code>WHERE</code> של הקבוצות. הוא פועל אחרי שהקיבוץ הסתיים וכל קבוצה כבר קיבלה את הערך המחושב שלה, ומשאיר רק את הקבוצות שעומדות בתנאי.</p><p>כאן התנאי הוא <code>COUNT(*) &gt; 2</code>, ולכן <code>Management</code> עם עובדת אחת ו-<code>Marketing</code> עם שני עובדים נעלמות מהתוצאה, ונשארות שלוש המחלקות הגדולות.</p><p>טעות נפוצה: לנסות <code>WHERE COUNT(*) &gt; 2</code>. בשלב שבו <code>WHERE</code> פועל הקבוצות עוד לא נוצרו וערך הספירה אינו קיים, ולכן המסד יחזיר שגיאה.</p>",
  "checkNames": false,
  "id": 137
 },
 {
  "num": 138,
  "level": 7,
  "title": "מדינות עם יותר מלקוח אחד",
  "points": 10,
  "tags": [
   "HAVING",
   "COUNT",
   "customers"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>מהטבלה <code>customers</code>, הצג רק את המדינות שיש בהן יותר מלקוח אחד. שתי עמודות: <code>country</code> ואחריה מספר הלקוחות במדינה.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות: <code>Germany</code> עם <code>2</code>, <code>Israel</code> עם <code>5</code>, ו-<code>UK</code> עם <code>3</code>.</p>",
  "hint": "קבצו לפי <code>country</code> והוסיפו <code>HAVING COUNT(*) &gt; 1</code>.",
  "starter": "",
  "solution": "SELECT country, COUNT(*) FROM customers GROUP BY country HAVING COUNT(*) > 1;",
  "explanation": "<p>זהו שימוש נפוץ מאוד ב-<code>HAVING</code>: איתור ערכים שחוזרים על עצמם. הקיבוץ מכין את הספירה לכל מדינה, ו-<code>HAVING COUNT(*) &gt; 1</code> מסלק את המדינות שמופיעות פעם אחת בלבד.</p><p><code>Italy</code> ו-<code>India</code> נופלות מהתוצאה כי לכל אחת מהן לקוח יחיד. חשוב להבין שהן לא סוננו מהנתונים — הן נספרו, נוצרה עבורן קבוצה, ורק אחר כך הקבוצה נפסלה.</p><p>טעות נפוצה: לכתוב <code>HAVING country &gt; 1</code> או תנאי על עמודה רגילה כשמתכוונים לתנאי על הספירה. <code>HAVING</code> אמנם מאפשר להתייחס גם לעמודת הקיבוץ, אבל כוחו האמיתי הוא בתנאים על ערכי הצבירה.</p>",
  "checkNames": false,
  "id": 138
 },
 {
  "num": 139,
  "level": 7,
  "title": "לקוחות שהזמינו מעל סכום",
  "points": 10,
  "tags": [
   "HAVING",
   "SUM",
   "orders"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>מהטבלה <code>orders</code>, הצג את <code>customer_id</code> ואת סכום ההזמנות שלו, אך רק עבור לקוחות שסכום ההזמנות שלהם הוא <code>5000</code> או יותר.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות: לקוח <code>1</code> עם <code>5265</code>, לקוח <code>6</code> עם <code>5675</code>, ולקוח <code>9</code> עם <code>5930</code>.</p>",
  "hint": "התנאי הוא על ערך מחושב של הקבוצה, ולכן מקומו ב-<code>HAVING SUM(total) &gt;= 5000</code>.",
  "starter": "",
  "solution": "SELECT customer_id, SUM(total) FROM orders GROUP BY customer_id HAVING SUM(total) >= 5000;",
  "explanation": "<p>התנאי כאן אינו מתייחס לאף שורה בודדת אלא לסכום של קבוצה שלמה. אין שום הזמנה בסך <code>5265</code> — זהו סכום של ארבע הזמנות של לקוח <code>1</code>. ערך כזה קיים רק אחרי הקיבוץ, ולכן הסינון חייב להיות ב-<code>HAVING</code>.</p><p>שימו לב שסטטוס ההזמנה אינו משנה כאן: גם הזמנות מבוטלות נכנסות לסכום, כי לא ביקשנו לסנן אותן. אם היינו רוצים לספור רק הזמנות שהושלמו, היינו מוסיפים <code>WHERE status = 'completed'</code> לפני הקיבוץ.</p><p>טעות נפוצה: לכתוב <code>WHERE total &gt;= 5000</code>. זה היה מחפש הזמנה בודדת גדולה — שאלה אחרת לגמרי, שהייתה מחזירה תוצאה שונה.</p>",
  "checkNames": false,
  "id": 139
 },
 {
  "num": 140,
  "level": 7,
  "title": "WHERE ו-HAVING יחד",
  "points": 10,
  "tags": [
   "WHERE",
   "HAVING",
   "GROUP BY"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>מהטבלה <code>orders</code>, התייחס רק להזמנות שסטטוסן <code>completed</code>, קבץ לפי <code>customer_id</code>, והצג רק לקוחות עם שלוש הזמנות כאלה או יותר. שתי עמודות: <code>customer_id</code> ואחריה מספר ההזמנות שהושלמו.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות: לקוחות <code>2</code>, <code>4</code> ו-<code>8</code>, כל אחד עם <code>3</code>.</p>",
  "hint": "שני סוגי סינון בשאילתה אחת: <code>WHERE</code> על שורות לפני הקיבוץ, ו-<code>HAVING</code> על הקבוצות אחריו.",
  "starter": "",
  "solution": "SELECT customer_id, COUNT(*) FROM orders WHERE status = 'completed' GROUP BY customer_id HAVING COUNT(*) >= 3;",
  "explanation": "<p>זו השאילתה שמסבירה טוב מכול את ההבדל בין שני הסינונים. <code>WHERE status = 'completed'</code> פועל ראשון ומסלק הזמנות שאינן רלוונטיות, כך שהן כלל אינן נכנסות לספירה. רק מה שנשאר מחולק לקבוצות.</p><p>לאחר מכן <code>HAVING COUNT(*) &gt;= 3</code> בוחן כל קבוצה ומשאיר את הלקוחות הפעילים בלבד. לקוח <code>1</code>, למשל, ביצע ארבע הזמנות אך רק שתיים מהן הושלמו, ולכן הוא נופל בשלב ה-<code>HAVING</code>.</p><p>טעות נפוצה: להחליף בין השניים ולכתוב <code>HAVING status = 'completed'</code>. גם אם הדבר לא ייכשל תמיד, המשמעות שונה: התנאי ייבדק על ערך שרירותי מתוך הקבוצה במקום לסנן שורות מראש.</p>",
  "checkNames": false,
  "id": 140
 },
 {
  "num": 141,
  "level": 8,
  "title": "חיבור הזמנות ללקוחות",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "ON"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>חבר את <code>orders</code> ל-<code>customers</code> לפי <code>customer_id</code>, והצג שתי עמודות בסדר הזה: <code>order_id</code> מטבלת ההזמנות ו-<code>name</code> מטבלת הלקוחות.</p><p><b>הפלט הצפוי:</b></p><p>25 שורות, 2 עמודות. בשורת הזמנה <code>101</code> יופיע <code>Dana Levi</code>.</p>",
  "hint": "<code>INNER JOIN customers ON orders.customer_id = customers.customer_id</code> מצמיד לכל הזמנה את שורת הלקוח שלה.",
  "starter": "",
  "solution": "SELECT orders.order_id, customers.name FROM orders INNER JOIN customers ON orders.customer_id = customers.customer_id;",
  "explanation": "<p>הטבלה <code>orders</code> שומרת רק את <code>customer_id</code> — מספר, לא שם. כדי להציג שם צריך לגשת לטבלה <code>customers</code>, ו-<code>JOIN</code> הוא הכלי שמחבר בין השתיים.</p><p>סעיף ה-<code>ON</code> מגדיר את כלל ההצמדה: לכל שורה ב-<code>orders</code> מצורפת השורה ב-<code>customers</code> שבה ה-<code>customer_id</code> זהה. התוצאה מכילה 25 שורות, בדיוק כמספר ההזמנות, כי לכל הזמנה יש לקוח אחד ויחיד.</p><p>טעות נפוצה: לשכוח את <code>ON</code>. בלי תנאי חיבור המסד מצמיד כל שורה לכל שורה ומחזיר 300 שורות חסרות משמעות — מכפלה קרטזית ולא חיבור אמיתי.</p>",
  "checkNames": false,
  "id": 141
 },
 {
  "num": 142,
  "level": 8,
  "title": "הזמנות ממתינות עם שם הלקוח",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "WHERE"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>חבר את <code>orders</code> ל-<code>customers</code>, וסנן רק הזמנות שסטטוסן <code>pending</code>. הצג שלוש עמודות בסדר הזה: <code>order_id</code>, שם הלקוח, ו-<code>total</code>.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 3 עמודות. אחת מהן היא הזמנה <code>109</code> של <code>Tom Wilson</code> בסך <code>4500</code>.</p>",
  "hint": "קודם מחברים עם <code>JOIN ... ON</code>, ואז מוסיפים <code>WHERE status = 'pending'</code>.",
  "starter": "",
  "solution": "SELECT orders.order_id, customers.name, orders.total FROM orders INNER JOIN customers ON orders.customer_id = customers.customer_id WHERE orders.status = 'pending';",
  "explanation": "<p>אחרי החיבור, המסד מתייחס לשתי הטבלאות כאילו היו טבלה רחבה אחת. לכן <code>WHERE</code> יכול להתייחס לעמודות משתי הצדדים, וכאן הוא מסנן לפי <code>status</code> שמגיע מ-<code>orders</code>.</p><p>סדר הכתיבה קבוע: <code>FROM</code>, אחריו כל ה-<code>JOIN</code>-ים עם ה-<code>ON</code> שלהם, ורק אז <code>WHERE</code>. תנאי ההצמדה שייך ל-<code>ON</code>, ותנאי הסינון העסקי שייך ל-<code>WHERE</code>.</p><p>טעות נפוצה: לערבב את השניים ולכתוב את תנאי הסינון בתוך <code>ON</code>. בחיבור פנימי התוצאה תהיה זהה, אבל בחיבור <code>LEFT JOIN</code> ההבדל דרמטי — ולכן עדיף להתרגל להפריד ביניהם.</p>",
  "checkNames": false,
  "id": 142
 },
 {
  "num": 143,
  "level": 8,
  "title": "עמודות משני צדי החיבור",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "עמודות"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>חבר את <code>orders</code> ל-<code>customers</code> והצג ארבע עמודות בסדר הזה: <code>order_id</code>, <code>order_date</code>, שם הלקוח, ועיר הלקוח.</p><p><b>הפלט הצפוי:</b></p><p>25 שורות, 4 עמודות. שתיים מהן מגיעות מ-<code>orders</code> ושתיים מ-<code>customers</code>.</p>",
  "hint": "אחרי החיבור אפשר לבחור עמודות משתי הטבלאות באותה רשימת <code>SELECT</code>.",
  "starter": "",
  "solution": "SELECT orders.order_id, orders.order_date, customers.name, customers.city FROM orders INNER JOIN customers ON orders.customer_id = customers.customer_id;",
  "explanation": "<p>עיקר התועלת ב-<code>JOIN</code> היא היכולת לבנות שורה שמשלבת מידע ממקורות שונים. כאן כל שורה מספרת סיפור שלם: איזו הזמנה, מתי בוצעה, מי הזמין ומאיפה הוא.</p><p>הקידומת <code>orders.</code> או <code>customers.</code> לפני שם העמודה מבהירה מאיזו טבלה כל ערך נלקח. במקרים שבהם שם העמודה קיים בשתי הטבלאות, כמו <code>customer_id</code>, הקידומת אינה רק נוחות אלא חובה.</p><p>טעות נפוצה: להשתמש ב-<code>SELECT *</code> כשמבקשים עמודות מסוימות. בחיבור, הכוכבית מחזירה את כל העמודות של שתי הטבלאות יחד — הרבה יותר ממה שביקשנו.</p>",
  "checkNames": false,
  "id": 143
 },
 {
  "num": 144,
  "level": 8,
  "title": "כינויים לטבלאות בחיבור",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "כינויים",
   "WHERE"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>חבר את <code>orders</code> ל-<code>customers</code> תוך שימוש בכינויים קצרים לטבלאות, וסנן רק הזמנות שבהן <code>total</code> גדול מ-<code>1000</code>. הצג שלוש עמודות בסדר הזה: <code>order_id</code>, שם הלקוח, <code>total</code>.</p><p><b>הפלט הצפוי:</b></p><p>8 שורות, 3 עמודות. אחת מהן היא הזמנה <code>101</code> של <code>Dana Levi</code> בסך <code>4620</code>.</p>",
  "hint": "אחרי שם הטבלה אפשר לכתוב כינוי, למשל <code>FROM orders o</code>, ואז להשתמש ב-<code>o.total</code>.",
  "starter": "",
  "solution": "SELECT o.order_id, c.name, o.total FROM orders AS o INNER JOIN customers AS c ON o.customer_id = c.customer_id WHERE o.total > 1000;",
  "explanation": "<p>כינוי לטבלה הוא שם קצר שנותנים לה בתוך השאילתה. <code>orders AS o</code> מאפשר לכתוב <code>o.total</code> במקום <code>orders.total</code>, וכשיש שלוש טבלאות בחיבור זה מקצר את השאילתה משמעותית.</p><p>מילת המפתח <code>AS</code> אינה חובה — <code>FROM orders o</code> תקין בדיוק כמו <code>FROM orders AS o</code>. הכינוי תקף בכל חלקי השאילתה, כולל <code>ON</code>, <code>WHERE</code> ו-<code>SELECT</code>.</p><p>טעות נפוצה: להגדיר כינוי ואז להמשיך לכתוב את שם הטבלה המלא. ברגע שהוגדר כינוי, השם המקורי כבר אינו זמין והמסד יחזיר שגיאה.</p>",
  "checkNames": false,
  "id": 144
 },
 {
  "num": 145,
  "level": 8,
  "title": "הזמנות אחרונות ולקוחותיהן",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "תאריכים",
   "WHERE"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>חבר את <code>orders</code> ל-<code>customers</code> והצג את שם הלקוח ואת <code>total</code> עבור הזמנות שבוצעו ב-<code>2024-08-01</code> או אחריו. שתי עמודות בסדר הזה.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 2 עמודות. אחת מהן היא <code>Luca Rossi</code> עם <code>4500</code>.</p>",
  "hint": "התאריכים שמורים כטקסט בפורמט <code>YYYY-MM-DD</code>, ולכן השוואה עם <code>&gt;=</code> ומחרוזת עובדת כמצופה.",
  "starter": "",
  "solution": "SELECT c.name, o.total FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id WHERE o.order_date >= '2024-08-01';",
  "explanation": "<p>החיבור מספק את השם, והסינון על <code>order_date</code> מצמצם את התוצאה לארבע ההזמנות האחרונות במסד. שני הדברים חיים בשלום באותה שאילתה, כל אחד בסעיף שלו.</p><p>מכיוון שהתאריכים כתובים בפורמט <code>YYYY-MM-DD</code>, השוואת מחרוזות מסתדרת בדיוק כמו השוואת תאריכים: המחרוזת <code>'2024-09-23'</code> גדולה מ-<code>'2024-08-01'</code> גם בהשוואה לקסיקוגרפית.</p><p>טעות נפוצה: לכתוב את התאריך בפורמט אחר, למשל <code>'01/08/2024'</code>. השוואה כזו לא תיכשל בשגיאה אלא פשוט תחזיר תוצאה ריקה או שגויה, ולכן קשה לאתר אותה.</p>",
  "checkNames": false,
  "id": 145
 },
 {
  "num": 146,
  "level": 8,
  "title": "פריטי הזמנה עם שמות מוצרים",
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
  "desc": "<p>חבר את <code>order_items</code> ל-<code>products</code> לפי <code>product_id</code>, והצג את הפריטים של הזמנה <code>101</code> בלבד. שלוש עמודות בסדר הזה: <code>order_id</code>, שם המוצר, <code>quantity</code>.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 3 עמודות: <code>Laptop Pro</code>, <code>Wireless Mouse</code> ו-<code>Notebook A4</code>.</p>",
  "hint": "תנאי החיבור הוא <code>ON order_items.product_id = products.product_id</code>, והסינון על מספר ההזמנה נכתב ב-<code>WHERE</code>.",
  "starter": "",
  "solution": "SELECT oi.order_id, p.name, oi.quantity FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id WHERE oi.order_id = 101;",
  "explanation": "<p>טבלת <code>order_items</code> היא טבלת קישור: היא מכילה מזהים בלבד ואין בה שום טקסט קריא. חיבור אל <code>products</code> הופך את המספר <code>1</code> לשם <code>Laptop Pro</code> ומאפשר להציג חשבונית קריאה.</p><p>הזמנה <code>101</code> מכילה שלושה פריטים, ולכן מתקבלות שלוש שורות. מספר השורות נקבע על ידי טבלת הפריטים; טבלת המוצרים רק מספקת מידע נוסף לכל שורה.</p><p>טעות נפוצה: לחבר לפי העמודה הלא נכונה, למשל <code>ON oi.order_id = p.product_id</code>. שני העמודות מספריות ולכן השאילתה תרוץ בלי שגיאה, אבל התוצאה תהיה שטויות גמורות.</p>",
  "checkNames": false,
  "id": 146
 },
 {
  "num": 147,
  "level": 8,
  "title": "פריטים מקטגוריית רהיטים",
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
  "desc": "<p>חבר את <code>order_items</code> ל-<code>products</code> והצג רק פריטים שהמוצר שלהם שייך לקטגוריה <code>Furniture</code>. שלוש עמודות בסדר הזה: <code>order_id</code>, שם המוצר, <code>quantity</code>.</p><p><b>הפלט הצפוי:</b></p><p>10 שורות, 3 עמודות. ביניהן הזמנה <code>104</code> עם <code>Standing Desk</code>.</p>",
  "hint": "עמודת הסינון <code>category</code> נמצאת בטבלת המוצרים, אך אחרי החיבור אפשר להשתמש בה ב-<code>WHERE</code> כרגיל.",
  "starter": "",
  "solution": "SELECT oi.order_id, p.name, oi.quantity FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id WHERE p.category = 'Furniture';",
  "explanation": "<p>כאן החיבור אינו משמש רק לתצוגה אלא גם לסינון: התכונה שעל פיה אנחנו מסננים, <code>category</code>, כלל אינה קיימת בטבלת הפריטים. בלי חיבור לא היה אפשר לענות על השאלה בשאילתה אחת.</p><p>המסד תחילה מצמיד לכל פריט את שורת המוצר שלו, ואז בודק את התנאי על העמודה שהגיעה מהצד השני. מתוך 40 הפריטים נשארים עשרה ששייכים לרהיטים.</p><p>טעות נפוצה: לחשוב שהתוצאה תכיל ארבע שורות, כמספר מוצרי הרהיטים. אותו מוצר יכול להופיע בכמה הזמנות שונות, ולכן מספר השורות גדול ממספר המוצרים.</p>",
  "checkNames": false,
  "id": 147
 },
 {
  "num": 148,
  "level": 8,
  "title": "שווי שורת פריט",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "חישובים",
   "WHERE"
  ],
  "tables": [
   "order_items",
   "products"
  ],
  "desc": "<p>חבר את <code>order_items</code> ל-<code>products</code> והצג רק פריטים שבהם <code>quantity</code> גדול מ-<code>1</code>. שלוש עמודות בסדר הזה: שם המוצר, <code>quantity</code>, והמכפלה <code>quantity * unit_price</code>.</p><p><b>הפלט הצפוי:</b></p><p>11 שורות, 3 עמודות. למשל <code>USB Hub</code> עם <code>3</code> ו-<code>285</code>.</p>",
  "hint": "אפשר לכתוב ביטוי חשבוני ברשימת ה-<code>SELECT</code> גם בשאילתה עם חיבור.",
  "starter": "",
  "solution": "SELECT p.name, oi.quantity, oi.quantity * oi.unit_price FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id WHERE oi.quantity > 1;",
  "explanation": "<p>שווי שורה בחשבונית הוא כמות כפול מחיר ליחידה. שני הערכים נמצאים בטבלת הפריטים, והחיבור נועד רק כדי להוסיף את שם המוצר לתצוגה — אך בלעדיו הפלט היה רשימת מספרים בלתי קריאה.</p><p>שימו לב שהחישוב משתמש ב-<code>oi.unit_price</code> ולא ב-<code>p.price</code>. <code>unit_price</code> הוא המחיר שנשמר ברגע ההזמנה, וזהו המחיר הנכון לחישוב היסטורי גם אם מחיר המוצר השתנה מאז.</p><p>טעות נפוצה: לחשב <code>quantity * price</code> מטבלת המוצרים. במסד הזה שני המחירים במקרה שווים, אבל במערכת אמיתית זו טעות שמשנה את הסכומים.</p>",
  "checkNames": false,
  "id": 148
 },
 {
  "num": 149,
  "level": 8,
  "title": "חיבור שלוש טבלאות",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "שלוש טבלאות"
  ],
  "tables": [
   "order_items",
   "orders",
   "customers"
  ],
  "desc": "<p>חבר את <code>order_items</code> אל <code>orders</code> ואת <code>orders</code> אל <code>customers</code>, והצג את כל פריטי ההזמנות של הלקוחה <code>Dana Levi</code>. ארבע עמודות בסדר הזה: <code>order_id</code>, <code>order_date</code>, <code>product_id</code>, <code>quantity</code>.</p><p><b>הפלט הצפוי:</b></p><p>6 שורות, 4 עמודות, מתוך ארבע הזמנות שונות של אותה לקוחה.</p>",
  "hint": "אפשר לשרשר <code>JOIN</code> אחד אחרי השני, כל אחד עם <code>ON</code> משלו.",
  "starter": "",
  "solution": "SELECT oi.order_id, o.order_date, oi.product_id, oi.quantity FROM order_items oi INNER JOIN orders o ON oi.order_id = o.order_id INNER JOIN customers c ON o.customer_id = c.customer_id WHERE c.name = 'Dana Levi';",
  "explanation": "<p>אין קשר ישיר בין <code>order_items</code> ל-<code>customers</code>: הפריט יודע לאיזו הזמנה הוא שייך, וההזמנה יודעת מי הלקוח. כדי לגשר על הפער עוברים דרך טבלת האמצע בשני צעדים.</p><p>הכתיבה פשוטה מכפי שנדמה: מוסיפים <code>JOIN</code> נוסף עם <code>ON</code> משלו, ובכל <code>ON</code> מקשרים בין הטבלה החדשה לטבלה שכבר נמצאת בשאילתה. הכינויים <code>oi</code>, <code>o</code> ו-<code>c</code> שומרים על קריאוּת.</p><p>טעות נפוצה: לנסות לכתוב <code>ON oi.customer_id = c.customer_id</code>. בטבלת הפריטים אין עמודה כזו כלל, והמסד יחזיר שגיאה על עמודה לא מוכרת.</p>",
  "checkNames": false,
  "id": 149
 },
 {
  "num": 150,
  "level": 8,
  "title": "מי קנה מוצרי כתיבה",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "שלוש טבלאות",
   "WHERE"
  ],
  "tables": [
   "order_items",
   "orders",
   "customers",
   "products"
  ],
  "desc": "<p>הצג את שם הלקוח, את שם המוצר ואת <code>quantity</code> עבור כל פריט שהמוצר שלו שייך לקטגוריה <code>Stationery</code>. שלוש עמודות בסדר הזה.</p><p><b>הפלט הצפוי:</b></p><p>8 שורות, 3 עמודות. אחת מהן היא <code>Anna Muller</code> עם <code>Notebook A4</code> ו-<code>5</code>.</p>",
  "hint": "צריך שלושה <code>JOIN</code>: מ-<code>order_items</code> אל <code>orders</code>, אל <code>customers</code> ואל <code>products</code>.",
  "starter": "",
  "solution": "SELECT c.name, p.name, oi.quantity FROM order_items oi INNER JOIN orders o ON oi.order_id = o.order_id INNER JOIN customers c ON o.customer_id = c.customer_id INNER JOIN products p ON oi.product_id = p.product_id WHERE p.category = 'Stationery';",
  "explanation": "<p>זו שאילתה שמחברת ארבע טבלאות ומספקת תשובה עסקית אמיתית: מי קנה מה מתוך קטגוריה מסוימת. כל <code>JOIN</code> מוסיף פיסת מידע אחת — הזמנה, לקוח, מוצר — עד שהשורה שלמה.</p><p>שימו לב שבתוצאה יש שתי עמודות בשם <code>name</code>, אחת של הלקוח ואחת של המוצר. בגלל זה הקידומות <code>c.</code> ו-<code>p.</code> חיוניות; בלעדיהן המסד לא יידע לאיזו עמודה התכוונו.</p><p>טעות נפוצה: לחבר הכול לטבלה אחת מרכזית בלי לחשוב על הכיוון. כל <code>ON</code> חייב לקשר עמודה מהטבלה החדשה לעמודה מטבלה שכבר קיימת בשאילתה, אחרת נוצרת מכפלה ענקית.</p>",
  "checkNames": false,
  "id": 150
 },
 {
  "num": 151,
  "level": 8,
  "title": "כל הלקוחות וההזמנות שלהם",
  "points": 10,
  "tags": [
   "LEFT JOIN",
   "NULL"
  ],
  "tables": [
   "customers",
   "orders"
  ],
  "desc": "<p>הצג את שם הלקוח ואת <code>order_id</code> עבור <b>כל</b> הלקוחות בטבלה <code>customers</code>, גם עבור לקוחות שאין להם אף הזמנה. השתמש ב-<code>LEFT JOIN</code>. שתי עמודות בסדר הזה.</p><p><b>הפלט הצפוי:</b></p><p>29 שורות, 2 עמודות. בארבע מהן הערך בעמודה השנייה הוא <code>NULL</code>.</p>",
  "hint": "<code>LEFT JOIN</code> שומר את כל שורות הטבלה השמאלית, ומשלים <code>NULL</code> היכן שאין התאמה מימין.",
  "starter": "",
  "solution": "SELECT c.name, o.order_id FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id;",
  "explanation": "<p><code>INNER JOIN</code> היה מחזיר 25 שורות בלבד — רק לקוחות שיש להם הזמנות. <code>LEFT JOIN</code> מוסיף על כך את כל הלקוחות שנשארו בחוץ, ומציב <code>NULL</code> בעמודות שמגיעות מהטבלה הימנית.</p><p>לכן התוצאה מכילה 29 שורות: 25 שורות של הזמנות אמיתיות, ועוד 4 שורות של הלקוחות <code>Maya Ben Ari</code>, <code>Sara Miller</code>, <code>Yuval Peled</code> ו-<code>Ravi Kumar</code> שלא הזמינו מעולם. לקוח עם ארבע הזמנות מופיע בארבע שורות.</p><p>טעות נפוצה: לחשוב שהמילה \"שמאלי\" מתייחסת למיקום בקוד בלבד. היא אכן כזו — הטבלה השמאלית היא זו שאחרי <code>FROM</code> — ולכן החלפת סדר הטבלאות ב-<code>LEFT JOIN</code> משנה לחלוטין את המשמעות.</p>",
  "checkNames": false,
  "id": 151
 },
 {
  "num": 152,
  "level": 8,
  "title": "לקוחות ישראלים והזמנותיהם",
  "points": 10,
  "tags": [
   "LEFT JOIN",
   "WHERE"
  ],
  "tables": [
   "customers",
   "orders"
  ],
  "desc": "<p>בעזרת <code>LEFT JOIN</code> מ-<code>customers</code> אל <code>orders</code>, הצג את שם הלקוח ואת <code>order_id</code> עבור לקוחות שה-<code>country</code> שלהם הוא <code>Israel</code>. שתי עמודות בסדר הזה.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, 2 עמודות. בשתיים מהן — <code>Maya Ben Ari</code> ו-<code>Yuval Peled</code> — הערך השני הוא <code>NULL</code>.</p>",
  "hint": "הסינון על <code>country</code> נוגע לטבלה השמאלית, ולכן הוא בטוח לכתיבה ב-<code>WHERE</code> גם ב-<code>LEFT JOIN</code>.",
  "starter": "",
  "solution": "SELECT c.name, o.order_id FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id WHERE c.country = 'Israel';",
  "explanation": "<p>התרגיל מדגים בדיוק מה <code>LEFT JOIN</code> מוסיף. מבין חמשת הלקוחות הישראלים, שלושה ביצעו הזמנות ושניים לא. חיבור פנימי היה מציג עשר שורות; החיבור השמאלי מוסיף שתי שורות עם <code>NULL</code> ומגיע ל-12.</p><p>הסינון <code>WHERE c.country = 'Israel'</code> בטוח כאן משום שהוא מתייחס לעמודה מהטבלה השמאלית, שערכיה לעולם אינם <code>NULL</code> בעקבות החיבור. השורות של הלקוחות ללא הזמנות שורדות אותו.</p><p>טעות נפוצה: להוסיף ל-<code>WHERE</code> תנאי על עמודה מהטבלה הימנית, למשל <code>o.status = 'completed'</code>. תנאי כזה פוסל את שורות ה-<code>NULL</code> והופך בשקט את ה-<code>LEFT JOIN</code> לחיבור פנימי.</p>",
  "checkNames": false,
  "id": 152
 },
 {
  "num": 153,
  "level": 8,
  "title": "לקוחות בלי הזמנות",
  "points": 10,
  "tags": [
   "LEFT JOIN",
   "IS NULL"
  ],
  "tables": [
   "customers",
   "orders"
  ],
  "desc": "<p>מצא את הלקוחות שאין להם אף הזמנה, בעזרת <code>LEFT JOIN</code> אל <code>orders</code> ותנאי <code>IS NULL</code>. הצג עמודה אחת בלבד — שם הלקוח.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, עמודה אחת: <code>Maya Ben Ari</code>, <code>Sara Miller</code>, <code>Yuval Peled</code> ו-<code>Ravi Kumar</code>.</p>",
  "hint": "אחרי <code>LEFT JOIN</code>, שורות בלי התאמה מקבלות <code>NULL</code> בעמודות הימניות — אפשר לסנן אותן עם <code>WHERE o.order_id IS NULL</code>.",
  "starter": "",
  "solution": "SELECT c.name FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id WHERE o.order_id IS NULL;",
  "explanation": "<p>זהו תבנית קבועה בשם <span dir=\"ltr\">anti-join</span>, ושווה לזכור אותה בעל פה: מבצעים <code>LEFT JOIN</code>, ואז משאירים רק את השורות שבהן הצד הימני יצא ריק. אלה בדיוק השורות שלא נמצאה להן התאמה.</p><p>העמודה שבוחרים לבדוק חייבת להיות כזו שלעולם אינה <code>NULL</code> בנתונים עצמם — כאן <code>order_id</code>, שהוא מפתח ראשי. אם היינו בודקים עמודה שיכולה להכיל <code>NULL</code> אמיתי, היינו מקבלים גם שורות שכן התאימו.</p><p>טעות נפוצה: לכתוב <code>WHERE o.order_id = NULL</code>. השוואה עם סימן שוויון לעולם אינה מחזירה אמת מול <code>NULL</code>, והתוצאה תהיה ריקה לחלוטין. חייבים <code>IS NULL</code>.</p>",
  "checkNames": false,
  "id": 153
 },
 {
  "num": 154,
  "level": 8,
  "title": "כל עובד והמנהל שלו",
  "points": 10,
  "tags": [
   "self join",
   "employees"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>חבר את הטבלה <code>employees</code> לעצמה כדי להציג לכל עובד את שם המנהל שלו. הצג שתי עמודות: שם העובד ואחריו שם המנהל. עובדים ללא מנהל אינם צריכים להופיע.</p><p><b>הפלט הצפוי:</b></p><p>11 שורות, 2 עמודות. למשל <code>Nadav Sela</code> עם <code>Yael Doron</code>.</p>",
  "hint": "תנו לטבלה שני כינויים שונים, למשל <code>e</code> ו-<code>m</code>, וחברו עם <code>ON e.manager_id = m.employee_id</code>.",
  "starter": "",
  "solution": "SELECT e.name, m.name FROM employees e INNER JOIN employees m ON e.manager_id = m.employee_id;",
  "explanation": "<p>חיבור עצמי הוא חיבור רגיל לחלוטין, רק ששני הצדדים הם אותה טבלה. הכינויים הם שהופכים את זה לאפשרי: <code>e</code> מייצג את העובד ו-<code>m</code> מייצג את המנהל, והמסד מתייחס אליהם כאל שתי טבלאות נפרדות.</p><p>תנאי החיבור <code>e.manager_id = m.employee_id</code> הוא לב העניין: הוא אומר שהמזהה שרשום אצל העובד כמנהל שלו הוא המפתח הראשי של שורת המנהל.</p><p>טעות נפוצה: לצפות ל-12 שורות. <code>Rachel Adams</code> היא מנכ\"לית ואין לה מנהל, ה-<code>manager_id</code> שלה הוא <code>NULL</code>, ולכן חיבור פנימי משמיט אותה. כדי לכלול גם אותה נדרש <code>LEFT JOIN</code>.</p>",
  "checkNames": false,
  "id": 154
 },
 {
  "num": 155,
  "level": 8,
  "title": "העובדים הכפופים למנכ\"לית",
  "points": 10,
  "tags": [
   "self join",
   "WHERE"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>בעזרת חיבור עצמי של <code>employees</code>, מצא את העובדים שהמנהלת שלהם היא <code>Rachel Adams</code>. הצג עמודה אחת בלבד — שם העובד.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, עמודה אחת: <code>David Katz</code>, <code>Eitan Golan</code>, <code>Tal Erez</code> ו-<code>Yael Doron</code>.</p>",
  "hint": "אחרי החיבור העצמי, הוסיפו <code>WHERE</code> על שם המנהל — כלומר על הכינוי של צד המנהל.",
  "starter": "",
  "solution": "SELECT e.name FROM employees e INNER JOIN employees m ON e.manager_id = m.employee_id WHERE m.name = 'Rachel Adams';",
  "explanation": "<p>אחרי שהחיבור העצמי הצמיד לכל עובד את שורת המנהל שלו, אפשר לסנן לפי כל תכונה של המנהל. כאן מסננים לפי שם, ומקבלים את ארבעת ראשי המחלקות שמדווחים ישירות למנכ\"לית.</p><p>ההבחנה בין <code>e.name</code> ל-<code>m.name</code> היא כל הסיפור: הראשון הוא שם העובד שאותו מציגים, השני הוא שם המנהל שעליו מסננים. בלי הכינויים לא הייתה שום דרך להבדיל ביניהם.</p><p>טעות נפוצה: לנסות <code>WHERE name = 'Rachel Adams'</code> בלי קידומת. המסד יודיע שהשם <code>name</code> דו משמעי, כי הוא קיים בשני הכינויים של אותה טבלה.</p>",
  "checkNames": false,
  "id": 155
 },
 {
  "num": 156,
  "level": 8,
  "title": "ספירת הזמנות מבריטניה",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "COUNT"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>חבר את <code>orders</code> ל-<code>customers</code> וספור כמה הזמנות בוצעו על ידי לקוחות שה-<code>country</code> שלהם הוא <code>UK</code>. החזר מספר אחד בלבד.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>9</code>.</p>",
  "hint": "מחברים, מסננים לפי המדינה, וסופרים עם <code>COUNT(*)</code> בלי <code>GROUP BY</code>.",
  "starter": "",
  "solution": "SELECT COUNT(*) FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id WHERE c.country = 'UK';",
  "explanation": "<p>פונקציות צבירה עובדות על תוצאת החיבור בדיוק כמו על טבלה רגילה. תחילה נוצרת טבלה משולבת של הזמנות ולקוחות, אחר כך <code>WHERE</code> משאיר בה רק הזמנות בריטיות, ולבסוף <code>COUNT(*)</code> סופר את מה שנשאר.</p><p>שלושת הלקוחות הבריטים ביצעו יחד תשע הזמנות. שימו לב שהתשובה מתייחסת להזמנות ולא ללקוחות — <code>COUNT(*)</code> סופר שורות בתוצאת החיבור.</p><p>טעות נפוצה: לצפות ל-<code>3</code>, מספר הלקוחות הבריטים. אם רוצים לספור לקוחות ולא הזמנות, צריך <code>COUNT(DISTINCT c.customer_id)</code> — פונקציה אחרת לגמרי.</p>",
  "checkNames": false,
  "id": 156
 },
 {
  "num": 157,
  "level": 8,
  "title": "כמה פריטי אלקטרוניקה נמכרו",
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
  "desc": "<p>חבר את <code>order_items</code> ל-<code>products</code> וספור כמה שורות פריט מתייחסות למוצרים מקטגוריה <code>Electronics</code>. החזר מספר אחד בלבד.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>14</code>.</p>",
  "hint": "החיבור מביא את <code>category</code>, ה-<code>WHERE</code> מסנן, ו-<code>COUNT(*)</code> סופר את השורות שנשארו.",
  "starter": "",
  "solution": "SELECT COUNT(*) FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id WHERE p.category = 'Electronics';",
  "explanation": "<p>השאלה נשמעת כאילו היא על טבלת המוצרים, אבל למעשה סופרים שורות בטבלת הפריטים. החיבור נדרש רק כדי שהתנאי על הקטגוריה יהיה זמין לסינון.</p><p>מתוך 40 שורות ב-<code>order_items</code>, ארבע עשרה מתייחסות למוצרי אלקטרוניקה. זהו מדד לפופולריות הקטגוריה מבחינת מספר ההופעות בהזמנות.</p><p>טעות נפוצה: לבלבל בין ספירת שורות לסכימת כמויות. <code>COUNT(*)</code> מחזיר כמה פעמים מוצר אלקטרוני הופיע בהזמנה, בעוד <code>SUM(oi.quantity)</code> היה מחזיר כמה יחידות נמכרו בפועל.</p>",
  "checkNames": false,
  "id": 157
 },
 {
  "num": 158,
  "level": 8,
  "title": "מספר הזמנות לכל לקוח בשמו",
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
  "desc": "<p>חבר את <code>orders</code> ל-<code>customers</code>, קבץ לפי שם הלקוח, והצג שתי עמודות: שם הלקוח ומספר ההזמנות שלו.</p><p><b>הפלט הצפוי:</b></p><p>8 שורות, 2 עמודות. ל-<code>Dana Levi</code> יש <code>4</code> ולכל השאר <code>3</code>.</p>",
  "hint": "אפשר לקבץ לפי עמודה מהטבלה המחוברת: <code>GROUP BY c.name</code>.",
  "starter": "",
  "solution": "SELECT c.name, COUNT(*) FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id GROUP BY c.name;",
  "explanation": "<p>קיבוץ אחרי חיבור הוא שילוב חזק ושכיח מאוד: החיבור מביא את השם הקריא, והקיבוץ מסכם את הנתונים לפיו. התוצאה היא דוח שאפשר להראות לאדם ולא רק למתכנת.</p><p>שימו לב שמתקבלות שמונה שורות ולא שתים עשרה. חיבור פנימי משאיר רק לקוחות שיש להם הזמנות, ולכן הלקוחות ללא הזמנות אינם מיוצגים כאן אפילו בערך <code>0</code>.</p><p>טעות נפוצה: לקבץ לפי <code>c.name</code> כשיש שני לקוחות בעלי אותו שם. בנתונים שלנו כל השמות ייחודיים, אך בדרך כלל בטוח יותר לקבץ לפי <code>c.customer_id</code> ולהציג את השם לצידו.</p>",
  "checkNames": false,
  "id": 158
 },
 {
  "num": 159,
  "level": 8,
  "title": "הזמנות לפי מדינת הלקוח",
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
  "desc": "<p>חבר את <code>orders</code> ל-<code>customers</code> וקבץ לפי <code>country</code>. הצג שתי עמודות: המדינה ומספר ההזמנות שהגיעו ממנה.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 2 עמודות: <code>Germany</code> עם <code>3</code>, <code>Israel</code> עם <code>10</code>, <code>Italy</code> עם <code>3</code>, ו-<code>UK</code> עם <code>9</code>.</p>",
  "hint": "עמודת הקיבוץ מגיעה מטבלת הלקוחות, אך הספירה היא של שורות ההזמנות.",
  "starter": "",
  "solution": "SELECT c.country, COUNT(*) FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id GROUP BY c.country;",
  "explanation": "<p>הנתון שמעניין אותנו — מדינה — נמצא בטבלה אחת, והנתון שסופרים — הזמנות — בטבלה אחרת. החיבור מאחד את שניהם לשורה אחת, ואז הקיבוץ מסכם.</p><p>בתוצאה מופיעות ארבע מדינות ולא חמש: ל-<code>India</code> יש לקוח יחיד שלא ביצע הזמנות, ולכן היא אינה מופיעה כלל בטבלה המחוברת. סכום הספירות הוא <code>25</code>, כמספר ההזמנות במסד.</p><p>טעות נפוצה: להסיק מהתוצאה שאין לקוחות מהודו. חיבור פנימי מסתיר בשקט כל צד שאין לו התאמה, ולכן להצגת אפסים אמיתיים צריך <code>LEFT JOIN</code>.</p>",
  "checkNames": false,
  "id": 159
 },
 {
  "num": 160,
  "level": 8,
  "title": "כמות שנמכרה לפי קטגוריה",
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
  "desc": "<p>חבר את <code>order_items</code> ל-<code>products</code>, קבץ לפי <code>category</code>, והצג שתי עמודות: הקטגוריה וסך היחידות שנמכרו בה, כלומר סכום <code>quantity</code>.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 2 עמודות: <code>Accessories</code> עם <code>11</code>, <code>Electronics</code> עם <code>16</code>, <code>Furniture</code> עם <code>10</code>, ו-<code>Stationery</code> עם <code>24</code>.</p>",
  "hint": "החיבור מספק את <code>category</code>, והצבירה <code>SUM(oi.quantity)</code> מחשבת את הכמות בכל קבוצה.",
  "starter": "",
  "solution": "SELECT p.category, SUM(oi.quantity) FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id GROUP BY p.category;",
  "explanation": "<p>זהו דוח מכירות אמיתי בשלוש שורות קוד: הכמויות שמורות בטבלת הפריטים, שיוך הקטגוריה שמור בטבלת המוצרים, והחיבור מאפשר לסכם את הראשונות לפי השנייה.</p><p>התוצאה מספרת סיפור מעניין: <code>Stationery</code> מובילה בכמות היחידות למרות שהיא הקטגוריה הזולה ביותר, כי מוצרי כתיבה נקנים בכמויות גדולות. מדד היחידות ומדד ההכנסות אינם חופפים.</p><p>טעות נפוצה: לכתוב <code>GROUP BY category</code> בלי קידומת ולהניח שזה תמיד יעבוד. כאן <code>category</code> קיימת רק בטבלה אחת ולכן זה תקין, אבל כשעמודה מופיעה בשתי הטבלאות המסד יחזיר שגיאת דו משמעות.</p>",
  "checkNames": false,
  "id": 160
 },
 {
  "num": 161,
  "level": 9,
  "title": "תווית יקר או זול",
  "points": 10,
  "tags": [
   "CASE",
   "SELECT"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מהטבלה <code>products</code>, הצג שלוש עמודות בסדר הזה: <code>name</code>, <code>price</code>, ותווית טקסט שמחושבת בעזרת <code>CASE</code>. התווית תהיה <code>Expensive</code> כאשר <code>price</code> גדול או שווה ל-<code>1000</code>, ובכל מקרה אחר <code>Cheap</code>.</p><p><b>הפלט הצפוי:</b></p><p>15 שורות, 3 עמודות. שלושה מוצרים בלבד יקבלו <code>Expensive</code>: <code>Laptop Pro</code>, <code>Monitor 27</code> ו-<code>Standing Desk</code>.</p>",
  "hint": "המבנה הוא <code>CASE WHEN תנאי THEN ערך ELSE ערך אחר END</code>, והוא נכתב כמו עמודה נוספת ברשימת ה-<code>SELECT</code>.",
  "starter": "",
  "solution": "SELECT name, price, CASE WHEN price >= 1000 THEN 'Expensive' ELSE 'Cheap' END FROM products;",
  "explanation": "<p><code>CASE</code> הוא הדרך של SQL לכתוב \"אם... אחרת...\" בתוך שאילתה. הוא אינו מסנן שורות ואינו משנה את הטבלה — הוא רק מחשב ערך חדש לכל שורה שחוזרת, בדיוק כמו חישוב אריתמטי או שרשור טקסט.</p><p>המסד עובר על השורות אחת אחת. בכל שורה הוא בודק את התנאי שאחרי <code>WHEN</code>: אם הוא נכון מוחזר הערך שאחרי <code>THEN</code>, ואם לא מוחזר הערך שאחרי <code>ELSE</code>. שימו לב ש-<code>END</code> הוא חלק חובה בתחביר — בלעדיו תתקבל שגיאת תחביר.</p><p>טעות נפוצה: לנסות לסנן עם <code>CASE</code> ולכתוב אותו ב-<code>WHERE</code> במקום להשתמש בתנאי רגיל. <code>CASE</code> ברשימת ה-<code>SELECT</code> מסמן שורות, ואילו <code>WHERE</code> מחליט אילו שורות בכלל יחזרו.</p>",
  "checkNames": false,
  "id": 161
 },
 {
  "num": 162,
  "level": 9,
  "title": "שלוש רמות מחיר",
  "points": 10,
  "tags": [
   "CASE",
   "SELECT"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מהטבלה <code>products</code>, הצג שתי עמודות: <code>name</code> ורמת מחיר שמחושבת עם <code>CASE</code> בעל שלושה ענפים. מחיר של <code>1000</code> ומעלה יקבל <code>High</code>, מחיר של <code>200</code> ומעלה יקבל <code>Medium</code>, וכל השאר יקבלו <code>Low</code>.</p><p><b>הפלט הצפוי:</b></p><p>15 שורות, 2 עמודות. שלושה מוצרים <code>High</code>, חמישה <code>Medium</code> ושבעה <code>Low</code>.</p>",
  "hint": "אפשר לכתוב כמה <code>WHEN</code> אחד אחרי השני לפני ה-<code>ELSE</code>. הסדר קובע: התנאי המחמיר יותר נבדק ראשון.",
  "starter": "",
  "solution": "SELECT name, CASE WHEN price >= 1000 THEN 'High' WHEN price >= 200 THEN 'Medium' ELSE 'Low' END FROM products;",
  "explanation": "<p><code>CASE</code> אינו מוגבל לשני ענפים. אפשר לשרשר כמה תנאי <code>WHEN</code> שרוצים, והמסד בודק אותם מלמעלה למטה ועוצר בראשון שמתקיים. ברגע שנמצאה התאמה שאר התנאים כלל לא נבדקים.</p><p>לכן הסדר קריטי כאן. מוצר במחיר <code>4500</code> מקיים גם את <code>price >= 1000</code> וגם את <code>price >= 200</code>, אבל מכיוון שהתנאי הראשון נבדק קודם הוא מקבל <code>High</code> ולא <code>Medium</code>. אם היינו הופכים את סדר התנאים, כל המוצרים היקרים היו מסומנים בטעות כ-<code>Medium</code>.</p><p>טעות נפוצה: לחשוב שצריך לכתוב תנאים מלאים כמו <code>price >= 200 AND price < 1000</code> בענף השני. זה נכון מבחינה לוגית אבל מיותר — מבנה <code>CASE</code> כבר מבטיח שהענף השני נבדק רק על שורות שנכשלו בענף הראשון.</p>",
  "checkNames": false,
  "id": 162
 },
 {
  "num": 163,
  "level": 9,
  "title": "לקוח פעיל או לא פעיל",
  "points": 10,
  "tags": [
   "CASE",
   "SELECT"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>העמודה <code>is_active</code> בטבלה <code>customers</code> שומרת <code>1</code> או <code>0</code>, וזה לא קריא במיוחד. הצג שתי עמודות: <code>name</code>, ולידה מילה שמחושבת עם <code>CASE</code> — <code>Active</code> כאשר <code>is_active</code> שווה <code>1</code>, ואחרת <code>Inactive</code>.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, 2 עמודות. שלושה לקוחות יקבלו <code>Inactive</code>.</p>",
  "hint": "התנאי הוא <code>is_active = 1</code>. שימו לב שערכי הטקסט שמוחזרים נכתבים במרכאות בודדות.",
  "starter": "",
  "solution": "SELECT name, CASE WHEN is_active = 1 THEN 'Active' ELSE 'Inactive' END FROM customers;",
  "explanation": "<p>זהו אחד השימושים הנפוצים ביותר ב-<code>CASE</code>: תרגום קוד פנימי לשפה שבן אדם קורא. במסד נוח לשמור <code>0</code> ו-<code>1</code> כי זה חוסך מקום ומהיר להשוואה, אבל בדוח שמוצג למשתמש עדיף לראות מילים.</p><p>שימו לב שהעמודה המקורית <code>is_active</code> אינה מופיעה בפלט כלל. <code>CASE</code> יצר עמודה חדשה לגמרי שמבוססת עליה, והמסד אינו משנה שום דבר בטבלה עצמה — הטבלה נשארת כפי שהיא.</p><p>טעות נפוצה: לכתוב <code>WHEN is_active = 'Active'</code> ולהשוות טקסט לעמודה מספרית. הערך שנבדק הוא מה שמאוחסן בטבלה, כלומר המספר <code>1</code>, והמילה <code>Active</code> היא רק התוצאה שאנחנו מייצרים.</p>",
  "checkNames": false,
  "id": 163
 },
 {
  "num": 164,
  "level": 9,
  "title": "ספירה מותנית עם CASE",
  "points": 10,
  "tags": [
   "CASE",
   "SUM"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>ספור כמה הזמנות בטבלה <code>orders</code> נמצאות בסטטוס <code>completed</code>, אבל בלי <code>WHERE</code> — בעזרת <code>SUM</code> על <code>CASE</code> שמחזיר <code>1</code> להזמנה שהושלמה ו-<code>0</code> לכל השאר.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>18</code>.</p>",
  "hint": "<code>SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END)</code> — הצבירה מסכמת אחדות ואפסים ולכן מתקבלת ספירה.",
  "starter": "",
  "solution": "SELECT SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) FROM orders;",
  "explanation": "<p>הטריק כאן פשוט ויפה: <code>CASE</code> הופך כל שורה למספר <code>1</code> או <code>0</code>, ו-<code>SUM</code> מסכם את כל המספרים האלה. הסכום של אחדות שווה בדיוק למספר השורות שקיימו את התנאי, ולכן קיבלנו ספירה מותנית.</p><p>מה היתרון על פני <code>SELECT COUNT(*) FROM orders WHERE status = 'completed'</code>? כאן כל 25 השורות עדיין נספרות בשאילתה, ולכן אפשר להוסיף באותה שאילתה גם <code>COUNT(*)</code> וגם ספירות מותנות אחרות ולקבל דוח שלם בשורה אחת. עם <code>WHERE</code> היינו מסננים את כל השאר ומאבדים את היכולת הזאת.</p><p>טעות נפוצה: לכתוב <code>COUNT(CASE WHEN status = 'completed' THEN 1 ELSE 0 END)</code>. זה יחזיר <code>25</code>, כי <code>COUNT</code> סופר כל ערך שאינו <code>NULL</code> — וגם <code>0</code> הוא ערך. עם <code>SUM</code> האפסים באמת לא נחשבים.</p>",
  "checkNames": false,
  "id": 164
 },
 {
  "num": 165,
  "level": 9,
  "title": "שנות הגיוס בחברה",
  "points": 10,
  "tags": [
   "strftime",
   "DISTINCT",
   "ORDER BY"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>מהטבלה <code>employees</code>, הצג את רשימת השנים השונות שבהן התקבלו עובדים לעבודה. חלץ את השנה מ-<code>hire_date</code> בעזרת <code>strftime('%Y', hire_date)</code>, החזר כל שנה פעם אחת בלבד, ומיין בסדר עולה.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, עמודה אחת: <code>2019</code>, <code>2020</code>, <code>2021</code>, <code>2022</code>, <code>2023</code>.</p>",
  "hint": "<code>DISTINCT</code> מסלק כפילויות, ו-<code>ORDER BY</code> על אותו ביטוי <code>strftime</code> קובע את הסדר.",
  "starter": "",
  "solution": "SELECT DISTINCT strftime('%Y', hire_date) FROM employees ORDER BY strftime('%Y', hire_date);",
  "explanation": "<p>התאריכים במסד שלנו שמורים כטקסט בפורמט <code>YYYY-MM-DD</code>. הפונקציה <code>strftime</code> יודעת לפרש טקסט כזה כתאריך ולהחזיר ממנו רק את החלק שביקשנו. הקוד <code>%Y</code> אומר \"שנה בת ארבע ספרות\".</p><p>שימו לב שהתוצאה היא טקסט ולא מספר: מה שחוזר הוא <code>'2019'</code> ולא <code>2019</code>. לרוב זה לא מפריע, אבל אם תרצו לחשב הפרש שנים תצטרכו להמיר את הערך למספר.</p><p>טעות נפוצה: לכתוב <code>%y</code> באות קטנה. ב-SQLite אות קטנה אינה זהה לאות גדולה בקודי הפורמט, ו-<code>%Y</code> הוא הקוד הנכון לשנה מלאה.</p>",
  "checkNames": false,
  "id": 165
 },
 {
  "num": 166,
  "level": 9,
  "title": "הזמנות לפי חודש בשנה",
  "points": 10,
  "tags": [
   "strftime",
   "GROUP BY",
   "COUNT"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>מהטבלה <code>orders</code>, חלץ את מספר החודש מ-<code>order_date</code> בעזרת <code>strftime('%m', order_date)</code>, קבץ לפי החודש והצג שתי עמודות: החודש ומספר ההזמנות בו.</p><p><b>הפלט הצפוי:</b></p><p>9 שורות, 2 עמודות. החודשים <code>01</code> עד <code>09</code>, כאשר בחודש <code>03</code> יש <code>4</code> הזמנות ובחודשים <code>07</code>, <code>08</code>, <code>09</code> יש <code>2</code> בכל אחד.</p>",
  "hint": "אותו ביטוי <code>strftime</code> צריך להופיע גם ב-<code>SELECT</code> וגם ב-<code>GROUP BY</code>.",
  "starter": "",
  "solution": "SELECT strftime('%m', order_date), COUNT(*) FROM orders GROUP BY strftime('%m', order_date);",
  "explanation": "<p>הקוד <code>%m</code> מחזיר את מספר החודש בשתי ספרות, עם אפס מוביל: ינואר הוא <code>01</code> ולא <code>1</code>. הפורמט הזה נוח כי הוא נשמר ממוין נכון גם כשמדובר בטקסט.</p><p>כמו בכל קיבוץ, המסד מחשב תחילה את הביטוי לכל שורה ואז מאחד שורות בעלות אותו ערך לקבוצה. כאן כל ההזמנות שנעשו במרץ מקבלות <code>03</code> ומתאחדות לשורה אחת, ו-<code>COUNT(*)</code> סופר כמה היו.</p><p>טעות נפוצה: לקבץ לפי חודש כשהנתונים פרושים על כמה שנים. כאן כל ההזמנות משנת 2024 ולכן זה תקין, אבל בטבלה עם כמה שנים ינואר 2023 וינואר 2024 היו נופלים לאותה קבוצה. במקרה כזה נכון לקבץ לפי <code>%Y-%m</code>.</p>",
  "checkNames": false,
  "id": 166
 },
 {
  "num": 167,
  "level": 9,
  "title": "שנה וחודש של הזמנה",
  "points": 10,
  "tags": [
   "strftime",
   "WHERE"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>מהטבלה <code>orders</code>, הצג את ההזמנות של הלקוח שמזההו <code>1</code>. שתי עמודות: <code>order_id</code>, ולידה השנה והחודש של ההזמנה בפורמט <code>YYYY-MM</code> בעזרת <code>strftime('%Y-%m', order_date)</code>.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 2 עמודות: <code>101</code> ו-<code>103</code> עם <code>2024-01</code>, <code>112</code> עם <code>2024-04</code>, ו-<code>120</code> עם <code>2024-07</code>.</p>",
  "hint": "אפשר לשלב כמה קודים במחרוזת פורמט אחת, וגם תווים רגילים כמו המקף ביניהם.",
  "starter": "",
  "solution": "SELECT order_id, strftime('%Y-%m', order_date) FROM orders WHERE customer_id = 1;",
  "explanation": "<p>מחרוזת הפורמט של <code>strftime</code> יכולה להכיל כמה קודים יחד ותווים רגילים ביניהם. <code>'%Y-%m'</code> מייצר שנה, מקף וחודש — פורמט שנקרא לפעמים \"חודש קלנדרי\" והוא הבסיס לכל דוח חודשי.</p><p>הפורמט הזה נוח במיוחד כי הוא ממוין נכון גם כטקסט: <code>2024-01</code> קטן מ-<code>2024-04</code> בהשוואת מחרוזות, ולכן מיון לפיו נותן סדר כרונולוגי אמיתי בלי המרות.</p><p>טעות נפוצה: לכתוב את הקודים בלי המקף, כלומר <code>'%Y%m'</code>, ולקבל <code>202401</code>. זה עובד אבל פחות קריא, ובעיקר קשה יותר לפרק בחזרה לשנה ולחודש.</p>",
  "checkNames": false,
  "id": 167
 },
 {
  "num": 168,
  "level": 9,
  "title": "כמה עובדים גויסו בכל שנה",
  "points": 10,
  "tags": [
   "strftime",
   "GROUP BY",
   "COUNT"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>מהטבלה <code>employees</code>, קבץ את העובדים לפי שנת הגיוס שלהם, כלומר לפי <code>strftime('%Y', hire_date)</code>, והצג שתי עמודות: השנה ומספר העובדים שהתקבלו בה.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות: <code>2019</code> עם <code>1</code>, <code>2020</code> עם <code>2</code>, ו-<code>2021</code>, <code>2022</code>, <code>2023</code> עם <code>3</code> כל אחת.</p>",
  "hint": "זה קיבוץ רגיל, רק שהעמודה שמקבצים לפיה מחושבת מהתאריך במקום להיות שמורה בטבלה.",
  "starter": "",
  "solution": "SELECT strftime('%Y', hire_date), COUNT(*) FROM employees GROUP BY strftime('%Y', hire_date);",
  "explanation": "<p>אין בטבלה עמודה בשם <code>hire_year</code>, אבל אנחנו יכולים לייצר אותה בזמן השאילתה. <code>GROUP BY</code> אינו מוגבל לעמודות אמיתיות — הוא יודע לקבץ לפי כל ביטוי מחושב, ובכלל זה תוצאה של <code>strftime</code>.</p><p>הפלט מספר סיפור על החברה: העסקה אחת ב-2019, ואז קצב יציב של שניים עד שלושה עובדים בשנה. זה בדיוק סוג הדוח שמנהלים מבקשים, והוא מתקבל כאן משורה אחת של קוד.</p><p>טעות נפוצה: לחלץ את השנה ב-<code>SELECT</code> אבל לקבץ לפי <code>hire_date</code> המלא. במקרה כזה כל עובד מקבל קבוצה משלו כי התאריכים המלאים שונים זה מזה, ומתקבלות 12 שורות במקום 5.</p>",
  "checkNames": false,
  "id": 168
 },
 {
  "num": 169,
  "level": 9,
  "title": "הזמנות מהמחצית השנייה",
  "points": 10,
  "tags": [
   "WHERE",
   "תאריכים"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>מהטבלה <code>orders</code>, הצג את <code>order_id</code> ואת <code>order_date</code> של כל ההזמנות שבוצעו ב-<code>2024-07-01</code> או אחריו. השוו את <code>order_date</code> ישירות למחרוזת התאריך.</p><p><b>הפלט הצפוי:</b></p><p>6 שורות, 2 עמודות — ההזמנות <code>120</code> עד <code>125</code>.</p>",
  "hint": "תאריך בפורמט <code>YYYY-MM-DD</code> אפשר להשוות עם <code>&gt;=</code> בדיוק כמו מספר, כי סדר המחרוזות זהה לסדר הזמנים.",
  "starter": "",
  "solution": "SELECT order_id, order_date FROM orders WHERE order_date >= '2024-07-01';",
  "explanation": "<p>ב-SQLite אין טיפוס תאריך נפרד, והתאריכים שלנו שמורים כטקסט. זה נשמע כמו מגבלה, אבל הפורמט <code>YYYY-MM-DD</code> נבחר בדיוק כדי שהשוואת מחרוזות תיתן את התוצאה הנכונה: המחרוזת <code>'2024-07-05'</code> גדולה מ-<code>'2024-07-01'</code> אות אחר אות, וזה בדיוק הסדר הכרונולוגי.</p><p>לכן כל האופרטורים המוכרים עובדים על תאריכים: <code>&gt;</code>, <code>&lt;</code>, <code>=</code> וגם <code>BETWEEN</code> לטווח סגור בין שני תאריכים.</p><p>טעות נפוצה: לכתוב את התאריך בפורמט אחר, למשל <code>'01/07/2024'</code> או <code>'2024-7-1'</code>. ההשוואה אז מתבצעת מול טקסט שאינו תואם לפורמט שבטבלה, והתוצאה תהיה שגויה בלי שום הודעת שגיאה.</p>",
  "checkNames": false,
  "id": 169
 },
 {
  "num": 170,
  "level": 9,
  "title": "שנת גיוס בעזרת SUBSTR",
  "points": 10,
  "tags": [
   "SUBSTR",
   "WHERE"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>מהטבלה <code>employees</code>, הצג עבור עובדי מחלקת <code>Support</code> שתי עמודות: <code>name</code>, ולידה ארבעת התווים הראשונים של <code>hire_date</code> בעזרת <code>SUBSTR</code> — כלומר שנת הגיוס.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות: <code>Eitan Golan</code> עם <code>2021</code>, <code>Shira Naor</code> עם <code>2022</code>, ו-<code>Amit Regev</code> עם <code>2023</code>.</p>",
  "hint": "<code>SUBSTR(hire_date, 1, 4)</code> — התחלה בתו הראשון, אורך של ארבעה תווים.",
  "starter": "",
  "solution": "SELECT name, SUBSTR(hire_date, 1, 4) FROM employees WHERE department = 'Support';",
  "explanation": "<p>מכיוון שהתאריך שמור כטקסט, אפשר לגשת אליו גם עם כלים של מחרוזות. <code>SUBSTR</code> פשוט חותך תווים לפי מיקום: מתחילים בתו מספר <code>1</code> ולוקחים <code>4</code> תווים, וכך מקבלים את השנה.</p><p>לתוצאה הזאת יש גם דרך שנייה — <code>strftime('%Y', hire_date)</code> — והיא מחזירה בדיוק את אותו טקסט. ההבדל הוא שהגרסה של <code>strftime</code> מבינה שמדובר בתאריך ותיכשל בשקט על ערך שאינו תאריך תקין, ואילו <code>SUBSTR</code> חותך תווים בלי לשאול שאלות.</p><p>טעות נפוצה: לחשוב שהתו הראשון הוא במיקום <code>0</code>. בשפות תכנות רבות זה כך, אבל ב-SQL הספירה מתחילה מ-<code>1</code>, ו-<code>SUBSTR(hire_date, 0, 4)</code> יחזיר רק שלושה תווים.</p>",
  "checkNames": false,
  "id": 170
 },
 {
  "num": 171,
  "level": 9,
  "title": "מוצרים בעלי שם ארוך",
  "points": 10,
  "tags": [
   "LENGTH",
   "WHERE"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מהטבלה <code>products</code>, הצג את <code>name</code> ואת אורך השם בעזרת <code>LENGTH</code>, אבל רק עבור מוצרים ששמם ארוך מ-<code>12</code> תווים.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות: <code>Wireless Mouse</code> עם <code>14</code>, <code>Mechanical Keyboard</code> עם <code>19</code>, ו-<code>Standing Desk</code> עם <code>13</code>.</p>",
  "hint": "אפשר להשתמש ב-<code>LENGTH(name)</code> גם ב-<code>SELECT</code> וגם בתנאי שב-<code>WHERE</code>.",
  "starter": "",
  "solution": "SELECT name, LENGTH(name) FROM products WHERE LENGTH(name) > 12;",
  "explanation": "<p>פונקציות אינן שמורות רק לרשימת ה-<code>SELECT</code>. אפשר לקרוא להן בכל מקום שבו מצפים לערך, וגם בתוך תנאי הסינון. כאן <code>LENGTH(name)</code> מחושב לכל שורה, והתוצאה נבדקת מול <code>12</code>.</p><p>שימו לב שהרווח נספר גם הוא: <code>Standing Desk</code> הוא 13 תווים כי הרווח באמצע נכלל. <code>LENGTH</code> סופר תווים, לא מילים.</p><p>טעות נפוצה: לנסות להשתמש בכינוי שהוגדר עם <code>AS</code> בתוך ה-<code>WHERE</code>, למשל <code>WHERE name_length > 12</code>. ה-<code>WHERE</code> מתבצע לפני שרשימת ה-<code>SELECT</code> מחושבת, ולכן הכינוי עדיין אינו קיים ויש לחזור על הביטוי המלא.</p>",
  "checkNames": false,
  "id": 171
 },
 {
  "num": 172,
  "level": 9,
  "title": "חיפוש עיר בלי תלות באותיות",
  "points": 10,
  "tags": [
   "LOWER",
   "WHERE"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>מהטבלה <code>customers</code>, הצג את <code>name</code> ואת <code>city</code> של הלקוחות מתל אביב, כאשר ההשוואה מתבצעת על <code>LOWER(city)</code> מול המחרוזת <code>tel aviv</code> באותיות קטנות.</p><p><b>הפלט הצפוי:</b></p><p>2 שורות, 2 עמודות: <code>Dana Levi</code> ו-<code>Noa Shalev</code>, בשתיהן <code>Tel Aviv</code> בעמודה השנייה.</p>",
  "hint": "<code>LOWER</code> ב-<code>WHERE</code> מוריד את כל הערכים לאותיות קטנות לפני ההשוואה, כך שגם <code>TEL AVIV</code> וגם <code>Tel Aviv</code> יימצאו.",
  "starter": "",
  "solution": "SELECT name, city FROM customers WHERE LOWER(city) = 'tel aviv';",
  "explanation": "<p>השוואת טקסט עם <code>=</code> רגישה לאותיות גדולות וקטנות, ולכן <code>'TEL AVIV' = 'Tel Aviv'</code> אינו נכון. הפתרון המקובל הוא להוריד את שני הצדדים לאותה צורה: מפעילים <code>LOWER</code> על העמודה ומשווים למחרוזת שכתובה כולה באותיות קטנות.</p><p>שימו לב שהעמודה שמוצגת בפלט היא <code>city</code> המקורית עם האותיות הגדולות שלה. <code>LOWER</code> שימש רק לצורך ההשוואה ולא שינה את הנתונים שהוחזרו — וזה בדיוק מה שרוצים בדוח.</p><p>טעות נפוצה: לכתוב <code>WHERE LOWER(city) = 'Tel Aviv'</code>. הפעלנו <code>LOWER</code> על צד אחד בלבד, ולכן ההשוואה בין <code>tel aviv</code> ל-<code>Tel Aviv</code> נכשלת ולא מוחזרת אף שורה.</p>",
  "checkNames": false,
  "id": 172
 },
 {
  "num": 173,
  "level": 9,
  "title": "החלפת מילה בשם המוצר",
  "points": 10,
  "tags": [
   "REPLACE",
   "LIKE"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מהטבלה <code>products</code>, בחר את המוצרים ששמם מתחיל ב-<code>Laptop</code>, והצג שתי עמודות: את <code>name</code> המקורי, ולידו את השם אחרי החלפת המילה <code>Laptop</code> במילה <code>Notebook</code> בעזרת <code>REPLACE</code>.</p><p><b>הפלט הצפוי:</b></p><p>2 שורות, 2 עמודות: <code>Laptop Pro</code> ליד <code>Notebook Pro</code>, ו-<code>Laptop Stand</code> ליד <code>Notebook Stand</code>.</p>",
  "hint": "<code>REPLACE(name, 'Laptop', 'Notebook')</code>, והסינון נעשה עם <code>LIKE 'Laptop%'</code>.",
  "starter": "",
  "solution": "SELECT name, REPLACE(name, 'Laptop', 'Notebook') FROM products WHERE name LIKE 'Laptop%';",
  "explanation": "<p><code>REPLACE</code> מקבל שלושה ארגומנטים: הטקסט המקורי, מה לחפש ובמה להחליף. הוא מחליף את כל המופעים ולא רק את הראשון, ואם החיפוש אינו נמצא הוא פשוט מחזיר את הטקסט כמו שהוא בלי שגיאה.</p><p>גם כאן הטבלה אינה משתנה. השאילתה מייצרת עמודה מחושבת לתצוגה בלבד, ובריצה הבאה יופיעו שוב הערכים המקוריים. שינוי אמיתי בנתונים היה דורש פקודת <code>UPDATE</code>, שאינה חלק מהתרגילים האלה.</p><p>טעות נפוצה: לשכוח ש-<code>REPLACE</code> רגיש לאותיות גדולות וקטנות. חיפוש של <code>'laptop'</code> באות קטנה לא יחליף דבר בשמות שמתחילים ב-<code>Laptop</code>.</p>",
  "checkNames": false,
  "id": 173
 },
 {
  "num": 174,
  "level": 9,
  "title": "ניקוי רווחים לפני השוואה",
  "points": 10,
  "tags": [
   "TRIM",
   "WHERE"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>מהטבלה <code>customers</code>, הצג את <code>name</code> ואת <code>city</code> של הלקוחות מלונדון. במקום להשוות ישירות למחרוזת נקייה, השוו את <code>city</code> לתוצאה של <code>TRIM('   London   ')</code> — מחרוזת שיש בה רווחים מיותרים בשני הצדדים.</p><p><b>הפלט הצפוי:</b></p><p>2 שורות, 2 עמודות: <code>John Smith</code> ו-<code>Tom Wilson</code>, בשתיהן <code>London</code> בעמודה השנייה.</p>",
  "hint": "<code>TRIM</code> מסיר רווחים מתחילת המחרוזת ומסופה, ולכן אחריו נשארת בדיוק המילה <code>London</code>.",
  "starter": "",
  "solution": "SELECT name, city FROM customers WHERE city = TRIM('   London   ');",
  "explanation": "<p>רווחים מיותרים הם אחד המקורות הנפוצים ביותר לתקלות בנתונים: ערך שהגיע מטופס אינטרנטי או מקובץ אקסל מכיל לעיתים רווח בהתחלה או בסוף, וההשוואה אליו נכשלת בלי שום סימן חיצוני. <code>TRIM</code> פותר את זה בכך שהוא מסיר את הרווחים משני הקצוות.</p><p>בתרגיל הזה הכנסנו את הרווחים בכוונה לתוך המחרוזת שאנחנו משווים אליה, כדי להדגים את התופעה. אפשר לבדוק את ההבדל בעצמכם: בלי <code>TRIM</code> השאילתה לא הייתה מחזירה אף שורה, כי <code>'   London   '</code> אינו שווה ל-<code>'London'</code>.</p><p>טעות נפוצה: לחשוב ש-<code>TRIM</code> מסיר גם רווחים מאמצע המחרוזת. הוא פועל רק על הקצוות — כדי לטפל ברווח פנימי משתמשים ב-<code>REPLACE</code>.</p>",
  "checkNames": false,
  "id": 174
 },
 {
  "num": 175,
  "level": 9,
  "title": "תווית הצטרפות עם שנה",
  "points": 10,
  "tags": [
   "||",
   "strftime",
   "AS"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>מהטבלה <code>customers</code>, בנה עבור כל לקוח מבריטניה (<code>country = 'UK'</code>) עמודה אחת שמחברת בשרשור את <code>name</code>, את הטקסט <code> joined in </code> (עם רווח לפניו ואחריו), ואת שנת ההצטרפות מתוך <code>signup_date</code>. כנה את העמודה <code>signup_label</code> בעזרת <code>AS</code>.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, עמודה אחת בשם <code>signup_label</code>, למשל <code>John Smith joined in 2023</code>.</p>",
  "hint": "האופרטור <code>||</code> משרשר מחרוזות, ו-<code>strftime('%Y', signup_date)</code> מספק את השנה כטקסט.",
  "starter": "",
  "solution": "SELECT name || ' joined in ' || strftime('%Y', signup_date) AS signup_label FROM customers WHERE country = 'UK';",
  "explanation": "<p>האופרטור <code>||</code> מחבר מחרוזות זו לזו, ואפשר לשרשר איתו כמה חלקים ברצף. כאן שילבנו שלושה חלקים: ערך מעמודה, טקסט קבוע ותוצאה של פונקציה — כולם נחשבים בעיני SQL לאותו דבר, ביטוי שמחזיר טקסט.</p><p>מכיוון ש-<code>strftime</code> מחזירה טקסט, השרשור עובד ישירות בלי המרה. אם היינו משרשרים מספר, למשל <code>order_id</code>, SQLite הייתה ממירה אותו לטקסט לבד — אך בשפות מסד אחרות זו הייתה שגיאה.</p><p>טעות נפוצה: לשכוח את הרווחים בתוך המחרוזת הקבועה ולקבל <code>John Smithjoined in2023</code>. השרשור מדביק את החלקים בדיוק כפי שנכתבו, ולכן כל רווח שרוצים לראות בפלט חייב להופיע בין המרכאות.</p>",
  "checkNames": true,
  "id": 175
 },
 {
  "num": 176,
  "level": 9,
  "title": "COALESCE בתוך CASE",
  "points": 10,
  "tags": [
   "CASE",
   "COALESCE"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>מהטבלה <code>customers</code>, הצג שתי עמודות: <code>name</code>, ולידה תווית שמחושבת עם <code>CASE</code> על <code>COALESCE(city, 'Unknown')</code>. אם הערך שמתקבל שווה ל-<code>Unknown</code> החזר <code>No city</code>, אחרת החזר <code>Has city</code>.</p><p><b>הפלט הצפוי:</b></p><p>12 שורות, 2 עמודות. רק ללקוח <code>Yuval Peled</code> תופיע התווית <code>No city</code>.</p>",
  "hint": "<code>COALESCE</code> ממיר את ה-<code>NULL</code> לערך רגיל, וכך ה-<code>CASE</code> יכול להשוות אליו עם <code>=</code>.",
  "starter": "",
  "solution": "SELECT name, CASE WHEN COALESCE(city, 'Unknown') = 'Unknown' THEN 'No city' ELSE 'Has city' END FROM customers;",
  "explanation": "<p>הצירוף של שתי הפונקציות פותר בעיה אמיתית. <code>NULL</code> אינו שווה לשום דבר, גם לא ל-<code>NULL</code> אחר, ולכן תנאי כמו <code>WHEN city = NULL</code> לעולם אינו מתקיים. <code>COALESCE</code> מחליף את החוסר בערך מוחשי, ומאותו רגע ההשוואה הרגילה עובדת.</p><p>לכן ל-<code>Yuval Peled</code>, שאין לו עיר, <code>COALESCE</code> מחזיר <code>Unknown</code>, התנאי מתקיים והתווית היא <code>No city</code>. לכל השאר מוחזר שם העיר האמיתי, שאינו שווה ל-<code>Unknown</code>, ולכן הם מקבלים <code>Has city</code>.</p><p>טעות נפוצה: לכתוב <code>CASE WHEN city = NULL</code> ולתהות למה כולם מקבלים <code>Has city</code>. הדרך הישירה לבדוק חוסר היא <code>CASE WHEN city IS NULL</code>, וכאן בחרנו להדגים את הדרך השנייה דרך <code>COALESCE</code>.</p>",
  "checkNames": false,
  "id": 176
 },
 {
  "num": 177,
  "level": 9,
  "title": "מוצרים במלאי נמוך לפי קטגוריה",
  "points": 10,
  "tags": [
   "CASE",
   "SUM",
   "GROUP BY"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מהטבלה <code>products</code>, קבץ לפי <code>category</code> והצג שתי עמודות: הקטגוריה, ולידה כמה מוצרים בקטגוריה יש להם <code>stock</code> קטן מ-<code>50</code>. השתמש ב-<code>SUM</code> על <code>CASE</code> שמחזיר <code>1</code> או <code>0</code>.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 2 עמודות: <code>Accessories</code> עם <code>1</code>, <code>Electronics</code> עם <code>3</code>, <code>Furniture</code> עם <code>3</code>, ו-<code>Stationery</code> עם <code>0</code>.</p>",
  "hint": "הצבירה פועלת בנפרד בכל קבוצה, ולכן ה-<code>CASE</code> נספר רק בתוך הקטגוריה הנוכחית.",
  "starter": "",
  "solution": "SELECT category, SUM(CASE WHEN stock < 50 THEN 1 ELSE 0 END) FROM products GROUP BY category;",
  "explanation": "<p>כאן משתלבים שני דברים שכבר למדנו: קיבוץ מחלק את הטבלה לקבוצות, וספירה מותנית סופרת בכל קבוצה רק את השורות שעונות על התנאי. התוצאה היא דוח שאי אפשר להפיק עם <code>WHERE</code> בלבד.</p><p>שימו לב לשורה של <code>Stationery</code>: היא מקבלת <code>0</code> ובכל זאת מופיעה. אילו היינו כותבים <code>WHERE stock < 50</code> לפני הקיבוץ, הקטגוריה הזאת הייתה נעלמת מהפלט לגמרי, כי אף אחד ממוצריה לא היה שורד את הסינון. הצורה עם <code>CASE</code> שומרת את כל הקבוצות ומראה גם את האפסים.</p><p>טעות נפוצה: לכתוב <code>SUM(stock < 50)</code>. ב-SQLite זה במקרה עובד כי תנאי מחזיר <code>1</code> או <code>0</code>, אבל זו כתיבה שאינה תקנית ולא תעבוד במסדים אחרים — עדיף להישאר עם <code>CASE</code> המפורש.</p>",
  "checkNames": false,
  "id": 177
 },
 {
  "num": 178,
  "level": 9,
  "title": "מחצית ראשונה או שנייה",
  "points": 10,
  "tags": [
   "CASE",
   "strftime"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>מהטבלה <code>orders</code>, הצג שתי עמודות: <code>order_id</code>, ולידה תווית שמחושבת עם <code>CASE</code> על <code>strftime('%m', order_date)</code>. אם החודש קטן או שווה ל-<code>06</code> החזר <code>H1</code>, אחרת <code>H2</code>.</p><p><b>הפלט הצפוי:</b></p><p>25 שורות, 2 עמודות. ההזמנות <code>101</code> עד <code>119</code> יסומנו <code>H1</code>, וההזמנות <code>120</code> עד <code>125</code> יסומנו <code>H2</code>.</p>",
  "hint": "<code>strftime</code> מחזיר טקסט, ולכן משווים אותו למחרוזת <code>'06'</code> ולא למספר <code>6</code>.",
  "starter": "",
  "solution": "SELECT order_id, CASE WHEN strftime('%m', order_date) <= '06' THEN 'H1' ELSE 'H2' END FROM orders;",
  "explanation": "<p>שילוב של פונקציית תאריך בתוך <code>CASE</code> מאפשר לסווג שורות לפי תקופה. קודם <code>strftime</code> מחלץ את מספר החודש, ואז התנאי בודק אם הוא שייך למחצית הראשונה של השנה.</p><p>ההשוואה מתבצעת בין מחרוזות, ודווקא כאן זה עובד מצוין בזכות האפס המוביל: <code>'03'</code> קטן מ-<code>'06'</code>, ו-<code>'09'</code> גדול ממנו. אילו הפורמט היה מחזיר <code>'3'</code> ו-<code>'9'</code> בלי אפס, המחרוזת <code>'9'</code> הייתה נחשבת גדולה מ-<code>'12'</code> וההשוואה הייתה נשברת.</p><p>טעות נפוצה: לכתוב <code>WHEN strftime('%m', order_date) &lt;= 6</code>. השוואה בין טקסט למספר ב-SQLite אינה מחזירה שגיאה אלא תוצאה לא צפויה, ולכן חשוב להשוות טקסט לטקסט.</p>",
  "checkNames": false,
  "id": 178
 },
 {
  "num": 179,
  "level": 9,
  "title": "כל ההזמנות של חודש מרץ",
  "points": 10,
  "tags": [
   "strftime",
   "WHERE"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>מהטבלה <code>orders</code>, הצג את <code>order_id</code> ואת <code>order_date</code> של ההזמנות שבוצעו בחודש השלישי, כאשר הסינון מתבצע עם <code>strftime('%m', order_date) = '03'</code> בתוך ה-<code>WHERE</code>.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 2 עמודות — ההזמנות <code>107</code>, <code>108</code>, <code>109</code> ו-<code>110</code>.</p>",
  "hint": "גם פונקציות תאריך מותרות בתוך <code>WHERE</code>, ותוצאתן מושווית למחרוזת.",
  "starter": "",
  "solution": "SELECT order_id, order_date FROM orders WHERE strftime('%m', order_date) = '03';",
  "explanation": "<p>יש כאן שתי גישות אפשריות לאותה שאלה. האחת היא לחלץ את החודש עם <code>strftime</code> ולהשוות אותו, והשנייה היא להגדיר טווח תאריכים עם <code>BETWEEN '2024-03-01' AND '2024-03-31'</code>. שתיהן נכונות ומחזירות כאן את אותן ארבע שורות.</p><p>ההבדל המעשי הוא שהגישה של <code>strftime</code> מוצאת את חודש מרץ בכל שנה שהיא, ואילו הגישה של הטווח מוגבלת לשנה אחת. בבחירה ביניהן שואלים מה בדיוק רוצים לדעת.</p><p>טעות נפוצה: לכתוב <code>= '3'</code> בלי אפס מוביל. <code>strftime('%m', ...)</code> מחזיר תמיד שתי ספרות, ולכן ההשוואה ל-<code>'3'</code> לא תמצא אף שורה — ולא תיתן שום אזהרה.</p>",
  "checkNames": false,
  "id": 179
 },
 {
  "num": 180,
  "level": 9,
  "title": "חיפוש שולחן באותיות גדולות",
  "points": 10,
  "tags": [
   "UPPER",
   "LIKE",
   "WHERE"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מהטבלה <code>products</code>, הצג עמודה אחת — <code>name</code> — עבור כל מוצר שהמילה <code>DESK</code> מופיעה בשמו. בצע את החיפוש על <code>UPPER(name)</code> מול התבנית <code>'%DESK%'</code>, כך שהחיפוש אינו תלוי בגודל האותיות.</p><p><b>הפלט הצפוי:</b></p><p>2 שורות, עמודה אחת: <code>Standing Desk</code> ו-<code>Desk Lamp</code>.</p>",
  "hint": "<code>UPPER</code> מעלה את הערך לאותיות גדולות, ו-<code>LIKE</code> עם <code>%</code> משני הצדדים מחפש את המילה בכל מקום בשם.",
  "starter": "",
  "solution": "SELECT name FROM products WHERE UPPER(name) LIKE '%DESK%';",
  "explanation": "<p>שילוב של <code>UPPER</code> עם <code>LIKE</code> הוא דפוס חיפוש שימושי מאוד. תחילה כל שם מומר לאותיות גדולות, ואז התבנית <code>'%DESK%'</code> בודקת אם הרצף מופיע בו — בהתחלה, באמצע או בסוף.</p><p>שני המוצרים שחוזרים מדגימים את שני המקרים: ב-<code>Standing Desk</code> המילה בסוף וב-<code>Desk Lamp</code> היא בהתחלה, ושתי האפשרויות נתפסות בזכות אחוז משני הצדדים.</p><p>טעות נפוצה: לכתוב את התבנית באותיות קטנות, למשל <code>UPPER(name) LIKE '%desk%'</code>. מכיוון שהערך שהומר מכיל רק אותיות גדולות, יש לכתוב גם את התבנית באותיות גדולות כדי לשמור על סימטריה.</p>",
  "checkNames": false,
  "id": 180
 },
 {
  "num": 181,
  "level": 10,
  "title": "מוצרים יקרים מהממוצע",
  "points": 10,
  "tags": [
   "תת-שאילתה",
   "AVG",
   "WHERE"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מהטבלה <code>products</code>, הצג את <code>name</code> ואת <code>price</code> של המוצרים שמחירם גבוה מהמחיר הממוצע של כל המוצרים. את הממוצע חשב בתוך תת-שאילתה ב-<code>WHERE</code>.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 2 עמודות: <code>Laptop Pro</code>, <code>Monitor 27</code>, <code>Office Chair</code> ו-<code>Standing Desk</code>.</p>",
  "hint": "הכתיבו <code>WHERE price &gt; (SELECT AVG(price) FROM products)</code> — התת-שאילתה מוקפת בסוגריים ומחזירה מספר בודד.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE price > (SELECT AVG(price) FROM products);",
  "explanation": "<p>עד עכשיו השווינו עמודה למספר קבוע. הפעם המספר עצמו מגיע משאילתה אחרת, וזה כוחה של תת-שאילתה: אין צורך לדעת מראש שהממוצע הוא כ-<code>724</code>, המסד מחשב אותו בעצמו ומשתמש בתוצאה.</p><p>סדר הפעולות פשוט: תחילה מתבצעת התת-שאילתה הפנימית פעם אחת ומחזירה ערך יחיד, ואז השאילתה החיצונית רצה כרגיל ומשווה כל מחיר לאותו ערך. מכיוון שהיא רצה פעם אחת בלבד, הביצועים דומים לחלוטין להשוואה למספר קבוע.</p><p>טעות נפוצה: לנסות לכתוב <code>WHERE price > AVG(price)</code> בלי תת-שאילתה. פונקציות צבירה אסורות ב-<code>WHERE</code>, כי בשלב הסינון המסד עדיין מסתכל על שורה בודדת ואין לו את הממוצע של כל הטבלה.</p>",
  "checkNames": false,
  "id": 181
 },
 {
  "num": 182,
  "level": 10,
  "title": "לקוחות עם הזמנה ממתינה",
  "points": 10,
  "tags": [
   "תת-שאילתה",
   "IN"
  ],
  "tables": [
   "customers",
   "orders"
  ],
  "desc": "<p>הצג עמודה אחת — <code>name</code> מהטבלה <code>customers</code> — של הלקוחות שיש להם לפחות הזמנה אחת בסטטוס <code>pending</code>. השתמש ב-<code>IN</code> עם תת-שאילתה שמחזירה את מזהי הלקוחות מתוך <code>orders</code>.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, עמודה אחת: <code>Dana Levi</code>, <code>Emma Brown</code>, <code>Luca Rossi</code> ו-<code>Tom Wilson</code>.</p>",
  "hint": "התת-שאילתה מחזירה רשימת ערכים: <code>SELECT customer_id FROM orders WHERE status = 'pending'</code>, וה-<code>IN</code> בודק שייכות אליה.",
  "starter": "",
  "solution": "SELECT name FROM customers WHERE customer_id IN (SELECT customer_id FROM orders WHERE status = 'pending');",
  "explanation": "<p>בשונה מהתרגיל הקודם, כאן התת-שאילתה מחזירה רשימה ולא ערך בודד — ארבעה מזהי לקוחות. לכן משתמשים ב-<code>IN</code>, שבודק אם ערך השורה נמצא איפשהו ברשימה הזאת.</p><p>שימו לב שאף שהתת-שאילתה מחזירה כמה שורות עם אותו מזהה במקרה שללקוח יש שתי הזמנות ממתינות, כל לקוח יופיע בפלט פעם אחת בלבד. <code>IN</code> שואל שאלת כן או לא, ולכן כפילויות ברשימה אינן משפיעות על התוצאה.</p><p>טעות נפוצה: להחזיר בתת-שאילתה עמודה שאינה מתאימה, למשל <code>SELECT order_id</code> במקום <code>customer_id</code>. המסד ישווה אז מזהי הזמנות למזהי לקוחות, לא ידווח על שגיאה ופשוט יחזיר תוצאה חסרת פשר.</p>",
  "checkNames": false,
  "id": 182
 },
 {
  "num": 183,
  "level": 10,
  "title": "לקוחות בלי ביטולים",
  "points": 10,
  "tags": [
   "תת-שאילתה",
   "NOT IN"
  ],
  "tables": [
   "customers",
   "orders"
  ],
  "desc": "<p>הצג עמודה אחת — <code>name</code> מהטבלה <code>customers</code> — של הלקוחות שאין להם אף הזמנה בסטטוס <code>cancelled</code>. השתמש ב-<code>NOT IN</code> עם תת-שאילתה שמחזירה את מזהי הלקוחות שכן ביטלו.</p><p><b>הפלט הצפוי:</b></p><p>9 שורות, עמודה אחת. שלושת הלקוחות שאינם ברשימה הם <code>Dana Levi</code>, <code>Emma Brown</code> ו-<code>Anna Muller</code>.</p>",
  "hint": "אותו מבנה כמו <code>IN</code>, רק עם <code>NOT</code> לפניו: <code>WHERE customer_id NOT IN (...)</code>.",
  "starter": "",
  "solution": "SELECT name FROM customers WHERE customer_id NOT IN (SELECT customer_id FROM orders WHERE status = 'cancelled');",
  "explanation": "<p><code>NOT IN</code> הופך את השאלה: במקום להחזיר את מי שנמצא ברשימה, הוא מחזיר את מי שאינו נמצא בה. כאן התת-שאילתה מייצרת את שלושת הלקוחות שביטלו הזמנה, וכל השאר עוברים את הסינון — כולל לקוחות שלא הזמינו כלל.</p><p>הצורה הזאת נוחה כשמחפשים \"מי לא\": לקוחות בלי הזמנה, מוצרים שלא נמכרו או עובדים בלי כפיפים. במקום להפוך את הלוגיקה בראש, פשוט בונים את הרשימה החיובית ושוללים אותה.</p><p>טעות נפוצה: להשתמש ב-<code>NOT IN</code> כשהתת-שאילתה עלולה להחזיר <code>NULL</code>. במקרה כזה התנאי אינו מתקיים לאף שורה והתוצאה ריקה, בלי שום הודעת שגיאה. כאן <code>orders.customer_id</code> מוגדר <code>NOT NULL</code> ולכן הבעיה אינה קיימת.</p>",
  "checkNames": false,
  "id": 183
 },
 {
  "num": 184,
  "level": 10,
  "title": "מחיר לצד המחיר המרבי",
  "points": 10,
  "tags": [
   "תת-שאילתה",
   "MAX",
   "SELECT"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מהטבלה <code>products</code>, הצג עבור מוצרי הקטגוריה <code>Furniture</code> שלוש עמודות: <code>name</code>, <code>price</code>, ולידן המחיר הגבוה ביותר בכל החנות — כערך שמגיע מתת-שאילתה שנכתבת ברשימת ה-<code>SELECT</code>.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 3 עמודות. בעמודה השלישית יופיע <code>4500</code> בכל השורות.</p>",
  "hint": "אפשר לכתוב <code>(SELECT MAX(price) FROM products)</code> ישירות כעמודה נוספת, אחרי <code>price</code>.",
  "starter": "",
  "solution": "SELECT name, price, (SELECT MAX(price) FROM products) FROM products WHERE category = 'Furniture';",
  "explanation": "<p>תת-שאילתה שמחזירה ערך יחיד יכולה לשבת בכל מקום שבו מצפים לערך, ובכלל זה ברשימת ה-<code>SELECT</code>. התוצאה מתנהגת כמו עמודה קבועה: אותו מספר חוזר בכל שורה, כי התת-שאילתה מחושבת פעם אחת לכל השאילתה.</p><p>מה זה טוב? כך אפשר להציג ערך פרטי לצד ערך כללי ולהשוות ביניהם במבט אחד — מחיר המוצר מול המחיר המרבי בחנות. אותו רעיון עובד גם עם <code>AVG</code>, <code>MIN</code> או <code>COUNT</code>.</p><p>טעות נפוצה: לכתוב תת-שאילתה שמחזירה יותר משורה אחת, למשל <code>(SELECT price FROM products)</code>. במצב כזה SQLite אינה מתלוננת אלא לוקחת שרירותית את השורה הראשונה, ומקבלים תוצאה שגויה שקשה לאתר.</p>",
  "checkNames": false,
  "id": 184
 },
 {
  "num": 185,
  "level": 10,
  "title": "העובד בעל השכר הגבוה ביותר",
  "points": 10,
  "tags": [
   "תת-שאילתה",
   "MAX"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>מהטבלה <code>employees</code>, הצג את <code>name</code> ואת <code>salary</code> של העובד שמשתכר הכי הרבה. את השכר המרבי חשב בתת-שאילתה והשווה אליו עם <code>=</code>.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, 2 עמודות: <code>Rachel Adams</code> עם <code>32000</code>.</p>",
  "hint": "<code>WHERE salary = (SELECT MAX(salary) FROM employees)</code> — קודם מוצאים את הערך המרבי ואז מחפשים מי מחזיק בו.",
  "starter": "",
  "solution": "SELECT name, salary FROM employees WHERE salary = (SELECT MAX(salary) FROM employees);",
  "explanation": "<p>הדפוס הזה עונה על שאלה שנשאלת המון: לא \"מה השכר הגבוה\" אלא \"מי מקבל אותו\". <code>MAX</code> לבדו מחזיר מספר בלי שם, ולכן צריך שלב שני שמאתר את השורה שבה המספר הזה מופיע.</p><p>יש גם דרך אחרת — <code>ORDER BY salary DESC LIMIT 1</code>. ההבדל חשוב: הגרסה עם <code>LIMIT</code> תמיד מחזירה שורה אחת בדיוק, ואילו הגרסה עם התת-שאילתה תחזיר את כל העובדים אם יש כמה ששכרם זהה ומרבי. כאן יש עובדת אחת בלבד עם <code>32000</code>, ולכן שתיהן נותנות אותה תשובה.</p><p>טעות נפוצה: לכתוב <code>SELECT name, MAX(salary) FROM employees</code> ולצפות לשם הנכון. SQLite אמנם מחזירה במקרה הזה את השם הנכון, אך זו התנהגות מיוחדת שלה שאינה קיימת במסדים אחרים ואין להסתמך עליה.</p>",
  "checkNames": false,
  "id": 185
 },
 {
  "num": 186,
  "level": 10,
  "title": "המוצר הזול ביותר",
  "points": 10,
  "tags": [
   "תת-שאילתה",
   "MIN"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מהטבלה <code>products</code>, הצג את <code>name</code> ואת <code>price</code> של המוצר בעל המחיר הנמוך ביותר, בעזרת תת-שאילתה שמחשבת את <code>MIN(price)</code>.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, 2 עמודות: <code>Notebook A4</code> עם <code>15</code>.</p>",
  "hint": "אותו מבנה כמו במציאת המקסימום, רק עם <code>MIN</code>.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE price = (SELECT MIN(price) FROM products);",
  "explanation": "<p>הסימטריה כאן מלאה: מה שעובד עם <code>MAX</code> עובד בדיוק אותו דבר עם <code>MIN</code>. התת-שאילתה מחזירה את המחיר הנמוך בחנות, <code>15</code>, והשאילתה החיצונית מחפשת איזה מוצר נושא את המחיר הזה.</p><p>חשוב לשים לב שהתת-שאילתה עומדת בפני עצמה: אפשר להריץ אותה לבדה ולראות מה היא מחזירה. זו דרך העבודה המומלצת כשמתבלבלים — בונים קודם את התת-שאילתה, בודקים שהיא נכונה, ורק אז עוטפים אותה בשאילתה החיצונית.</p><p>טעות נפוצה: להשוות עם <code>&lt;=</code> במקום <code>=</code>. עם <code>&lt;=</code> התוצאה במקרה תהיה זהה כי אין מחיר נמוך מהמינימום, אבל הכתיבה מבלבלת ומסתירה את הכוונה האמיתית.</p>",
  "checkNames": false,
  "id": 186
 },
 {
  "num": 187,
  "level": 10,
  "title": "עובדים מעל השכר הממוצע",
  "points": 10,
  "tags": [
   "תת-שאילתה",
   "AVG"
  ],
  "tables": [
   "employees"
  ],
  "desc": "<p>מהטבלה <code>employees</code>, הצג את <code>name</code> ואת <code>salary</code> של העובדים ששכרם גבוה מהשכר הממוצע בחברה. את הממוצע חשב בתת-שאילתה.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות: <code>Rachel Adams</code>, <code>David Katz</code>, <code>Tal Erez</code>, <code>Roni Shapira</code> ו-<code>Gal Avni</code>.</p>",
  "hint": "השכר הממוצע בחברה הוא <code>17375</code>, אבל אין צורך לכתוב אותו — תנו למסד לחשב אותו בתת-שאילתה.",
  "starter": "",
  "solution": "SELECT name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees);",
  "explanation": "<p>שאלת \"מי מעל הממוצע\" היא אולי השימוש הנפוץ ביותר בתת-שאילתה. שימו לב שהתשובה אינה חצי מהעובדים: רק חמישה מתוך שנים עשר עוברים את הרף, כי שכר גבוה במיוחד של המנכ\"לית מושך את הממוצע כלפי מעלה.</p><p>היתרון הגדול הוא שהשאילתה נשארת נכונה גם כשהנתונים משתנים. אם ייקלט עובד חדש הממוצע יתעדכן מאליו, ואילו שאילתה שכתובה עם המספר <code>17375</code> קשיח הייתה נותנת תשובה שגויה למחרת.</p><p>טעות נפוצה: לשכוח שהממוצע רגיש לערכים חריגים. אם רוצים תמונה מייצגת יותר, לעיתים נכון להשוות לחציון או לסנן את החריגים — אך זה כבר מעבר לתחום השאילתה הפשוטה.</p>",
  "checkNames": false,
  "id": 187
 },
 {
  "num": 188,
  "level": 10,
  "title": "מוצרים שנקנו בכמות גדולה",
  "points": 10,
  "tags": [
   "תת-שאילתה",
   "IN"
  ],
  "tables": [
   "products",
   "order_items"
  ],
  "desc": "<p>הצג עמודה אחת — <code>name</code> מהטבלה <code>products</code> — של המוצרים שמופיעים בטבלה <code>order_items</code> בשורה שבה <code>quantity</code> גדול או שווה ל-<code>3</code>. השתמש ב-<code>IN</code> עם תת-שאילתה.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, עמודה אחת: <code>USB Hub</code>, <code>Notebook A4</code>, <code>Pen Set</code> ו-<code>Sticky Notes</code>.</p>",
  "hint": "התת-שאילתה שולפת <code>product_id</code> מ-<code>order_items</code> עם התנאי על <code>quantity</code>.",
  "starter": "",
  "solution": "SELECT name FROM products WHERE product_id IN (SELECT product_id FROM order_items WHERE quantity >= 3);",
  "explanation": "<p>זו דוגמה נוספת לתת-שאילתה שמחזירה רשימה, והפעם מטבלה אחרת לגמרי. הרעיון זהה: קודם מייצרים אוסף של מזהים, ואז שולפים מהטבלה הראשית את כל מי שמזההו נמצא באוסף.</p><p>אפשר היה לפתור גם עם <code>INNER JOIN</code>, אבל אז היה צורך ב-<code>DISTINCT</code> כדי למנוע כפילות במוצר שנקנה בכמות גדולה יותר מפעם אחת. עם <code>IN</code> הבעיה הזו לא קיימת, ולכן זו לרוב הצורה הפשוטה יותר כשמעוניינים רק בעצם הקיום.</p><p>טעות נפוצה: לכתוב <code>=</code> במקום <code>IN</code>. תת-שאילתה שמחזירה כמה שורות מחייבת <code>IN</code>, ואילו <code>=</code> מתאים רק לערך בודד.</p>",
  "checkNames": false,
  "id": 188
 },
 {
  "num": 189,
  "level": 10,
  "title": "מוצרים שלא נקנו בכמות",
  "points": 10,
  "tags": [
   "תת-שאילתה",
   "NOT IN"
  ],
  "tables": [
   "products",
   "order_items"
  ],
  "desc": "<p>הצג עמודה אחת — <code>name</code> מהטבלה <code>products</code> — של המוצרים שאף פעם לא נקנו בכמות של <code>2</code> ומעלה. כלומר, כל מוצר שהמזהה שלו אינו מופיע בתת-שאילתה של <code>order_items</code> עם <code>quantity &gt;= 2</code>.</p><p><b>הפלט הצפוי:</b></p><p>8 שורות, עמודה אחת, ובהן <code>Laptop Pro</code>, <code>Monitor 27</code> ו-<code>Bookshelf</code>.</p>",
  "hint": "<code>NOT IN</code> על אותה תת-שאילתה שהייתה מחזירה את המוצרים שכן נקנו בכמות.",
  "starter": "",
  "solution": "SELECT name FROM products WHERE product_id NOT IN (SELECT product_id FROM order_items WHERE quantity >= 2);",
  "explanation": "<p>שימו לב לניסוח המדויק של השאלה. אנחנו לא מחפשים מוצרים שלא נמכרו כלל, אלא מוצרים שמעולם לא הופיעו בשורת הזמנה עם כמות של שתיים ומעלה. <code>Laptop Pro</code> נמכר שלוש פעמים, אבל תמיד יחידה אחת בכל פעם, ולכן הוא ברשימה.</p><p>הדפוס הזה מדגים איך תת-שאילתה מאפשרת לבטא תנאי מורכב על טבלה אחרת בלי לחבר אותה. הטבלה הפנימית משמשת רק כדי לייצר רשימת מזהים לשלילה, ושום עמודה ממנה אינה מופיעה בפלט.</p><p>טעות נפוצה: להעביר את התנאי <code>quantity &gt;= 2</code> לשאילתה החיצונית. שם הוא חסר משמעות — בטבלת <code>products</code> אין בכלל עמודת כמות, והתנאי חייב לשבת בתוך התת-שאילתה.</p>",
  "checkNames": false,
  "id": 189
 },
 {
  "num": 190,
  "level": 10,
  "title": "כמה הזמנות מעל הממוצע",
  "points": 10,
  "tags": [
   "תת-שאילתה",
   "COUNT",
   "AVG"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>ספור כמה הזמנות בטבלה <code>orders</code> יש להן <code>total</code> גבוה מהסכום הממוצע של כל ההזמנות. את הממוצע חשב בתת-שאילתה בתוך ה-<code>WHERE</code>.</p><p><b>הפלט הצפוי:</b></p><p>שורה אחת, עמודה אחת, עם הערך <code>8</code>.</p>",
  "hint": "<code>COUNT(*)</code> בחוץ, והתנאי הוא <code>total &gt; (SELECT AVG(total) FROM orders)</code>.",
  "starter": "",
  "solution": "SELECT COUNT(*) FROM orders WHERE total > (SELECT AVG(total) FROM orders);",
  "explanation": "<p>בשאילתה אחת רצות כאן שתי צבירות שונות על אותה טבלה: הפנימית מחשבת ממוצע של <code>1152.4</code>, והחיצונית סופרת כמה שורות עוברות אותו. זה תקין לחלוטין כי הן פועלות בשלבים נפרדים.</p><p>התוצאה מלמדת משהו על התפלגות הנתונים: רק 8 הזמנות מתוך 25 גבוהות מהממוצע. כשמעט הזמנות גדולות מאוד מושכות את הממוצע למעלה, רוב ההזמנות נמצאות מתחתיו — תופעה שכיחה מאוד בנתוני מכירות.</p><p>טעות נפוצה: לחשוב שאפשר לכתוב <code>HAVING total > AVG(total)</code>. <code>HAVING</code> פועל על קבוצות שנוצרו ב-<code>GROUP BY</code>, וכאן אין קיבוץ כלל — הכלי הנכון הוא <code>WHERE</code> עם תת-שאילתה.</p>",
  "checkNames": false,
  "id": 190
 },
 {
  "num": 191,
  "level": 10,
  "title": "הזמנות של לקוחות מלונדון",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "WHERE"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>חבר את <code>orders</code> ל-<code>customers</code> לפי <code>customer_id</code>, וסנן רק לקוחות שה-<code>city</code> שלהם הוא <code>London</code>. הצג שתי עמודות: <code>order_id</code> ו-<code>total</code> מטבלת ההזמנות.</p><p><b>הפלט הצפוי:</b></p><p>6 שורות, 2 עמודות — ההזמנות <code>104</code>, <code>109</code>, <code>110</code>, <code>116</code>, <code>119</code> ו-<code>123</code>.</p>",
  "hint": "עמודת הסינון שייכת לטבלת הלקוחות, אבל שתי העמודות שמוצגות שייכות לטבלת ההזמנות.",
  "starter": "",
  "solution": "SELECT o.order_id, o.total FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id WHERE c.city = 'London';",
  "explanation": "<p>זהו שילוב של שני דברים מוכרים: חיבור טבלאות וסינון. החיבור נותן לכל שורת הזמנה גישה גם לפרטי הלקוח, ואז ה-<code>WHERE</code> מסנן לפי עמודה שאינה קיימת כלל בטבלת ההזמנות.</p><p>שימו לב שהעמודות שנבחרו לפלט הן שתיים בלבד, ושתיהן מטבלת ההזמנות. חיבור אינו מחייב להציג עמודות משתי הטבלאות — לפעמים הטבלה השנייה משמשת רק כדי להגיע לתנאי הסינון.</p><p>טעות נפוצה: לשכוח את תנאי ה-<code>ON</code> ולקבל מכפלה של כל השורות זו בזו. במקרה כזה כל הזמנה תשויך לכל לקוח, ומספר השורות יתפוצץ ל-300 במקום 25.</p>",
  "checkNames": false,
  "id": 191
 },
 {
  "num": 192,
  "level": 10,
  "title": "קטגוריות לפי מחיר ממוצע",
  "points": 10,
  "tags": [
   "GROUP BY",
   "AVG",
   "ORDER BY"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מהטבלה <code>products</code>, קבץ לפי <code>category</code> והצג שתי עמודות: הקטגוריה והמחיר הממוצע בה מעוגל לשני מקומות עשרוניים עם <code>ROUND</code>. מיין את התוצאה לפי המחיר הממוצע בסדר יורד.</p><p><b>הפלט הצפוי:</b></p><p>4 שורות, 2 עמודות, בסדר הזה: <code>Electronics</code>, <code>Furniture</code>, <code>Accessories</code>, <code>Stationery</code>.</p>",
  "hint": "אפשר למיין לפי ביטוי צבירה: <code>ORDER BY AVG(price) DESC</code>.",
  "starter": "",
  "solution": "SELECT category, ROUND(AVG(price), 2) FROM products GROUP BY category ORDER BY AVG(price) DESC;",
  "explanation": "<p>שילוב של קיבוץ ומיון הוא הבסיס לכל דוח מסכם. תחילה המסד מחלק את המוצרים לקטגוריות ומחשב ממוצע בכל אחת, ורק בסוף — אחרי שהקבוצות קיימות — הוא מסדר את השורות שהתקבלו.</p><p>הפלט מדגים היטב את חשיבות הממוצע לעומת הספירה: <code>Stationery</code> אינה הקטגוריה הקטנה ביותר, אבל היא האחרונה בדירוג כי מוצריה זולים מאוד. ממוצע של <code>27.33</code> לעומת <code>1271</code> ב-<code>Electronics</code> מסביר את הפער.</p><p>טעות נפוצה: לנסות למיין לפי <code>price</code> במקום לפי הממוצע. אחרי הקיבוץ אין יותר מחיר בודד לשורה — יש רק את הערכים המצטברים של הקבוצה, ומיון לפי עמודה שאינה בקיבוץ יחזיר תוצאה חסרת משמעות.</p>",
  "checkNames": false,
  "id": 192
 },
 {
  "num": 193,
  "level": 10,
  "title": "הזמנות גדולות לפי סטטוס",
  "points": 10,
  "tags": [
   "CASE",
   "SUM",
   "GROUP BY"
  ],
  "tables": [
   "orders"
  ],
  "desc": "<p>מהטבלה <code>orders</code>, קבץ לפי <code>status</code> והצג שתי עמודות: הסטטוס, ולידו כמה הזמנות באותו סטטוס יש להן <code>total</code> של <code>1000</code> ומעלה. השתמש ב-<code>SUM</code> על <code>CASE</code>.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות: <code>cancelled</code> עם <code>0</code>, <code>completed</code> עם <code>7</code>, ו-<code>pending</code> עם <code>1</code>.</p>",
  "hint": "בכל קבוצה, <code>SUM(CASE WHEN total &gt;= 1000 THEN 1 ELSE 0 END)</code> סופר רק את ההזמנות הגדולות.",
  "starter": "",
  "solution": "SELECT status, SUM(CASE WHEN total >= 1000 THEN 1 ELSE 0 END) FROM orders GROUP BY status;",
  "explanation": "<p>כאן משולבים קיבוץ וספירה מותנית. הקיבוץ מפצל את ההזמנות לשלוש קבוצות לפי סטטוס, ובתוך כל קבוצה ה-<code>CASE</code> מסמן כל הזמנה כגדולה או קטנה, ו-<code>SUM</code> מסכם את הסימונים.</p><p>הערך <code>0</code> ליד <code>cancelled</code> הוא בעל משמעות בפני עצמו: הוא מספר לנו שכל שלוש ההזמנות שבוטלו היו קטנות. שאילתה עם <code>WHERE total &gt;= 1000</code> הייתה משמיטה את השורה הזאת לגמרי ומסתירה את המידע.</p><p>טעות נפוצה: לערבב בין <code>COUNT(*)</code> לספירה המותנית ולצפות שהן יהיו שוות. <code>COUNT(*)</code> סופר את כל השורות בקבוצה, ואילו הספירה המותנית סופרת רק את מי שעומד בתנאי — לרוב מציגים את שתיהן זו לצד זו.</p>",
  "checkNames": false,
  "id": 193
 },
 {
  "num": 194,
  "level": 10,
  "title": "לקוחות עם שלוש הזמנות ומעלה",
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
  "desc": "<p>חבר את <code>orders</code> ל-<code>customers</code>, קבץ לפי <code>name</code> של הלקוח, והצג שתי עמודות: שם הלקוח ומספר ההזמנות שלו. השאר רק לקוחות עם <code>3</code> הזמנות לפחות, בעזרת <code>HAVING</code>.</p><p><b>הפלט הצפוי:</b></p><p>8 שורות, 2 עמודות. ל-<code>Dana Levi</code> יופיע <code>4</code>, ולכל השאר <code>3</code>.</p>",
  "hint": "<code>HAVING COUNT(*) &gt;= 3</code> נכתב אחרי <code>GROUP BY</code> ומסנן קבוצות שלמות.",
  "starter": "",
  "solution": "SELECT c.name, COUNT(*) FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id GROUP BY c.name HAVING COUNT(*) >= 3;",
  "explanation": "<p>שלושה כלים פועלים כאן ברצף: החיבור מביא את שם הלקוח לצד ההזמנה, הקיבוץ מאחד את ההזמנות של כל לקוח, ו-<code>HAVING</code> מסנן את הקבוצות שלא הגיעו לרף.</p><p>אפשר היה לקבץ גם לפי <code>c.customer_id</code>, וזה אפילו בטוח יותר: אם לשני לקוחות היה אותו שם, קיבוץ לפי השם היה מאחד אותם בטעות. בנתונים שלנו כל השמות ייחודיים ולכן שתי הדרכים שקולות.</p><p>טעות נפוצה: לכתוב את התנאי ב-<code>WHERE COUNT(*) &gt;= 3</code>. <code>WHERE</code> פועל על שורות בודדות לפני הקיבוץ, כשעדיין אין ספירה בנמצא, ולכן תנאי על תוצאת צבירה חייב לשבת ב-<code>HAVING</code>.</p>",
  "checkNames": false,
  "id": 194
 },
 {
  "num": 195,
  "level": 10,
  "title": "גודל הזמנה של לקוחות ישראל",
  "points": 10,
  "tags": [
   "INNER JOIN",
   "CASE"
  ],
  "tables": [
   "orders",
   "customers"
  ],
  "desc": "<p>חבר את <code>orders</code> ל-<code>customers</code> וסנן ללקוחות שה-<code>country</code> שלהם הוא <code>Israel</code>. הצג שלוש עמודות: <code>order_id</code>, שם הלקוח, ותווית <code>CASE</code> שערכה <code>Large</code> כאשר <code>total</code> הוא <code>1000</code> ומעלה, ואחרת <code>Small</code>.</p><p><b>הפלט הצפוי:</b></p><p>10 שורות, 3 עמודות. ארבע הזמנות יסומנו <code>Large</code> — <code>101</code>, <code>106</code>, <code>114</code> ו-<code>121</code>.</p>",
  "hint": "ה-<code>CASE</code> נכתב כעמודה שלישית ופועל על <code>o.total</code>, בדיוק כמו בשאילתה על טבלה אחת.",
  "starter": "",
  "solution": "SELECT o.order_id, c.name, CASE WHEN o.total >= 1000 THEN 'Large' ELSE 'Small' END FROM orders o INNER JOIN customers c ON o.customer_id = c.customer_id WHERE c.country = 'Israel';",
  "explanation": "<p>אחרי החיבור, השאילתה מתנהגת כאילו יש טבלה רחבה אחת שמכילה את עמודות שתי הטבלאות. לכן <code>CASE</code> יכול להתייחס ל-<code>o.total</code> בדיוק כפי שהיה עושה בשאילתה על טבלה בודדת.</p><p>הקידומות <code>o.</code> ו-<code>c.</code> אינן קישוט. הן מבהירות מאיזו טבלה מגיעה כל עמודה, וכשעמודה כמו <code>name</code> קיימת בשתי טבלאות — הן פשוט חובה.</p><p>טעות נפוצה: לצפות ששם הלקוח יופיע פעם אחת בלבד. החיבור מייצר שורה לכל הזמנה, ולכן לקוח עם ארבע הזמנות יופיע בארבע שורות. זה נכון ומכוון — כל שורה מתארת הזמנה, לא לקוח.</p>",
  "checkNames": false,
  "id": 195
 },
 {
  "num": 196,
  "level": 10,
  "title": "שלושת מוצרי האלקטרוניקה היקרים",
  "points": 10,
  "tags": [
   "WHERE",
   "ORDER BY",
   "LIMIT"
  ],
  "tables": [
   "products"
  ],
  "desc": "<p>מהטבלה <code>products</code>, הצג את <code>name</code> ואת <code>price</code> של שלושת המוצרים היקרים ביותר בקטגוריה <code>Electronics</code>. מיין לפי <code>price</code> בסדר יורד והגבל לשלוש שורות.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, 2 עמודות, בסדר הזה: <code>Laptop Pro</code> עם <code>4500</code>, <code>Monitor 27</code> עם <code>1250</code>, ו-<code>Mechanical Keyboard</code> עם <code>390</code>.</p>",
  "hint": "סדר הכתיבה הוא <code>WHERE</code>, אחריו <code>ORDER BY</code> ורק בסוף <code>LIMIT</code>.",
  "starter": "",
  "solution": "SELECT name, price FROM products WHERE category = 'Electronics' ORDER BY price DESC LIMIT 3;",
  "explanation": "<p>שלוש הפקודות פועלות בסדר קבוע ולא לפי סדר הכתיבה בלבד: קודם <code>WHERE</code> משאיר רק את מוצרי האלקטרוניקה, אחר כך <code>ORDER BY</code> מסדר את חמשת הנותרים מהיקר לזול, ורק בסוף <code>LIMIT</code> חותך את שלוש השורות הראשונות.</p><p>הסדר הזה הוא שהופך את השאילתה לנכונה. אילו <code>LIMIT</code> היה פועל לפני המיון, היינו מקבלים שלושה מוצרים שרירותיים ולא את היקרים ביותר.</p><p>טעות נפוצה: לשכוח את <code>DESC</code> ולקבל את שלושת הזולים ביותר. ברירת המחדל של <code>ORDER BY</code> היא סדר עולה, וכל בקשה ל\"הגבוהים ביותר\" מחייבת לציין זאת במפורש.</p>",
  "checkNames": false,
  "id": 196
 },
 {
  "num": 197,
  "level": 10,
  "title": "קטגוריות שנקנו בכמות",
  "points": 10,
  "tags": [
   "DISTINCT",
   "INNER JOIN"
  ],
  "tables": [
   "order_items",
   "products"
  ],
  "desc": "<p>חבר את <code>order_items</code> ל-<code>products</code>, סנן לשורות שבהן <code>quantity</code> גדול או שווה ל-<code>2</code>, והצג עמודה אחת: את <code>category</code> — כל קטגוריה פעם אחת בלבד.</p><p><b>הפלט הצפוי:</b></p><p>3 שורות, עמודה אחת: <code>Electronics</code>, <code>Stationery</code> ו-<code>Accessories</code>.</p>",
  "hint": "<code>DISTINCT</code> נכתב מיד אחרי <code>SELECT</code> ומסלק את הכפילויות שנוצרו בחיבור.",
  "starter": "",
  "solution": "SELECT DISTINCT p.category FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id WHERE oi.quantity >= 2;",
  "explanation": "<p>חיבור טבלאות כמעט תמיד מייצר כפילויות בעמודה כמו קטגוריה, כי מוצרים רבים חולקים אותה קטגוריה ומופיעים בהזמנות רבות. בלי <code>DISTINCT</code> היו חוזרות כאן עשר שורות עם שלושה ערכים שונים בלבד.</p><p>המקרה הזה מדגים איפה <code>DISTINCT</code> באמת נחוץ: כששואלים \"אילו ערכים קיימים\" ולא \"כמה פעמים כל ערך מופיע\". אם השאלה הייתה כמותית, היינו מקבצים ב-<code>GROUP BY</code> וסופרים במקום להשתמש ב-<code>DISTINCT</code>.</p><p>טעות נפוצה: לחשוב ש-<code>DISTINCT</code> פועל על עמודה אחת בלבד כשיש כמה עמודות ב-<code>SELECT</code>. הוא בודק את השילוב של כל העמודות יחד, ולכן הוספת עמודה נוספת עשויה להחזיר את הכפילויות.</p>",
  "checkNames": false,
  "id": 197
 },
 {
  "num": 198,
  "level": 10,
  "title": "הכנסה חודשית מהזמנות שהושלמו",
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
  "desc": "<p>מהטבלה <code>orders</code>, קח רק הזמנות בסטטוס <code>completed</code>, קבץ אותן לפי <code>strftime('%Y-%m', order_date)</code> והצג שתי עמודות: החודש וסכום ה-<code>total</code> שלו. מיין לפי החודש בסדר עולה.</p><p><b>הפלט הצפוי:</b></p><p>9 שורות, 2 עמודות, מ-<code>2024-01</code> עד <code>2024-09</code>. בחודש הראשון הסכום הוא <code>5130</code>.</p>",
  "hint": "הסינון נעשה ב-<code>WHERE</code> לפני הקיבוץ, ואותו ביטוי <code>strftime</code> משמש גם ב-<code>SELECT</code>, גם ב-<code>GROUP BY</code> וגם ב-<code>ORDER BY</code>.",
  "starter": "",
  "solution": "SELECT strftime('%Y-%m', order_date), SUM(total) FROM orders WHERE status = 'completed' GROUP BY strftime('%Y-%m', order_date) ORDER BY strftime('%Y-%m', order_date);",
  "explanation": "<p>זהו דוח הכנסות חודשי אמיתי, והוא מורכב משלושה רכיבים שכבר מוכרים: סינון של השורות הרלוונטיות, קיבוץ לפי חודש שמחושב מהתאריך, וסיכום הסכומים בכל קבוצה.</p><p>הסדר הפנימי חשוב: <code>WHERE</code> מסלק את ההזמנות שבוטלו ואת הממתינות עוד לפני הקיבוץ, ולכן הן אינן משפיעות על אף סכום. אילו היינו מסננים ב-<code>HAVING</code>, הסינון היה מתבצע על קבוצות מעורבבות והתוצאה הייתה שגויה.</p><p>טעות נפוצה: לחשוב שמיון לפי טקסט <code>2024-01</code> אינו כרונולוגי. דווקא הפורמט הזה, עם אפסים מובילים ומהיחידה הגדולה לקטנה, ממוין נכון גם כמחרוזת.</p>",
  "checkNames": false,
  "id": 198
 },
 {
  "num": 199,
  "level": 10,
  "title": "מוצרים שנמכרו בארבע יחידות ומעלה",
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
  "desc": "<p>חבר את <code>order_items</code> ל-<code>products</code>, קבץ לפי שם המוצר, והצג שתי עמודות: שם המוצר וסך היחידות שנמכרו ממנו. השאר רק מוצרים שנמכרו מהם <code>4</code> יחידות לפחות.</p><p><b>הפלט הצפוי:</b></p><p>6 שורות, 2 עמודות. הערך הגבוה ביותר הוא <code>11</code> עבור <code>Notebook A4</code>.</p>",
  "hint": "הצבירה היא <code>SUM(oi.quantity)</code>, ואותו ביטוי חוזר גם בתנאי ה-<code>HAVING</code>.",
  "starter": "",
  "solution": "SELECT p.name, SUM(oi.quantity) FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id GROUP BY p.name HAVING SUM(oi.quantity) >= 4;",
  "explanation": "<p>שאילתה אחת שמשלבת חיבור, קיבוץ, צבירה וסינון של קבוצות. החיבור מאפשר להציג שם מוצר במקום מזהה, הקיבוץ מאחד את כל שורות המכירה של אותו מוצר, ו-<code>HAVING</code> משאיר רק את המוצרים המובילים בכמות.</p><p>מעניין לראות מי נמצא ברשימה: מוצרי כתיבה זולים ואביזרים, ולא המוצרים היקרים. מוצר יקר נמכר בדרך כלל יחידה אחת בכל פעם, ולכן הוא לעולם לא יגיע לרף הכמותי הזה. מדד היחידות ומדד ההכנסות מספרים שני סיפורים שונים.</p><p>טעות נפוצה: לחזור על הצבירה בכינוי במקום בביטוי המלא, למשל <code>HAVING total_units &gt;= 4</code>. ב-SQLite זה במקרה עובד, אך בחלק מהמסדים כינוי מרשימת ה-<code>SELECT</code> אינו זמין ב-<code>HAVING</code> — כתיבת הביטוי המלא בטוחה תמיד.</p>",
  "checkNames": false,
  "id": 199
 },
 {
  "num": 200,
  "level": 10,
  "title": "סיכום לקוחות ישראל",
  "points": 10,
  "tags": [
   "CASE",
   "WHERE",
   "ORDER BY"
  ],
  "tables": [
   "customers"
  ],
  "desc": "<p>תרגיל הסיום. מהטבלה <code>customers</code>, הצג את הלקוחות שה-<code>country</code> שלהם הוא <code>Israel</code> בשתי עמודות: <code>name</code>, ולידה תווית <code>CASE</code> שערכה <code>Active</code> כאשר <code>is_active</code> שווה <code>1</code> ואחרת <code>Inactive</code>. מיין לפי <code>name</code> בסדר עולה.</p><p><b>הפלט הצפוי:</b></p><p>5 שורות, 2 עמודות, בסדר הזה: <code>Dana Levi</code>, <code>Maya Ben Ari</code>, <code>Noa Shalev</code>, <code>Omer Cohen</code>, <code>Yuval Peled</code>. רק <code>Maya Ben Ari</code> תסומן <code>Inactive</code>.</p>",
  "hint": "שלושה חלקים בשאילתה אחת: <code>CASE</code> ברשימת ה-<code>SELECT</code>, סינון ב-<code>WHERE</code> ומיון ב-<code>ORDER BY</code>.",
  "starter": "",
  "solution": "SELECT name, CASE WHEN is_active = 1 THEN 'Active' ELSE 'Inactive' END FROM customers WHERE country = 'Israel' ORDER BY name;",
  "explanation": "<p>התרגיל האחרון מחבר שלושה כלים שנלמדו בנפרד: סינון שורות, יצירת עמודה מחושבת ומיון התוצאה. כל אחד מהם פשוט בפני עצמו, וביחד הם מייצרים דוח מוכן להצגה.</p><p>שימו לב לסדר שבו המסד עובד: קודם נבחרות השורות שעונות על ה-<code>WHERE</code>, אחר כך מחושבת התווית לכל שורה שנותרה, ולבסוף התוצאה ממוינת לפי השם. המיון הוא הפעולה האחרונה תמיד, ולכן הוא פועל על הפלט הסופי.</p><p>טעות נפוצה בסיום הקורס: לערבב את סדר הפסוקיות. ב-SQL הסדר קבוע — <code>SELECT</code>, <code>FROM</code>, <code>WHERE</code>, <code>GROUP BY</code>, <code>HAVING</code>, <code>ORDER BY</code> — וכתיבת <code>ORDER BY</code> לפני <code>WHERE</code> תיתן שגיאת תחביר מיידית.</p>",
  "checkNames": false,
  "id": 200
 }
];

