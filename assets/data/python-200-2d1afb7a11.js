
/* 200 התרגילים — משובצים בקובץ */
/* ============================================================
   בנק 200 תרגילי פייתון מתקדמים — נתונים
   נוצר עבור egrosman.co.il / sql-course

   אומת בהרצה (Skulpt 1.2 + Chromium):
     200/200 פתרונות רצים ללא שגיאה
     1,016/1,016 בדיקות עוברות
     200/200 ה-starter נכשל בכל בדיקה — אין מעבר בחינם
     420 דוגמאות הפלט שב-desc אומתו מול הפתרון בפועל
     0 כפילויות תוכן, 0 אי-התאמות בשמות פונקציות
   ============================================================ */
window.PY200_EXERCISES = [
 {
  "id": 1,
  "num": 1,
  "level": 1,
  "title": "שלום עולם",
  "diff": "easy",
  "points": 10,
  "tags": [
   "print",
   "מחרוזות",
   "משתנים"
  ],
  "desc": "<p>התרגיל הראשון בכל שפת תכנות: להדפיס טקסט למסך.</p><p>צור משתנה בשם <code>greeting</code> שהערך שלו הוא המחרוזת <code>Hello, World!</code> (בדיוק כך, כולל האות הגדולה, הפסיק, הרווח וסימן הקריאה), ואז הדפס אותו בעזרת <code>print</code>.</p><p><b>הפלט הצפוי:</b></p><pre>Hello, World!</pre>",
  "hint": "מחרוזת (string) נכתבת בין מרכאות: <code>\"טקסט\"</code>. השמה למשתנה נעשית בסימן <code>=</code>, והצד שמקבל את הערך תמיד נמצא משמאל.",
  "starter": "# צור כאן משתנה בשם greeting והדפס אותו\n",
  "solution": "greeting = \"Hello, World!\"   # השמה: השם משמאל, הערך מימין\nprint(greeting)\n",
  "explanation": "<p>שורת ההשמה יוצרת בזיכרון תא בשם <code>greeting</code> ושומרת בו את המחרוזת. <code>print</code> היא פונקציה מובנית שמדפיסה למסך את הערך שהיא מקבלת.</p><p>שים לב להפרדה בין שני הדברים: המשתנה מחזיק את הערך, וההדפסה רק מציגה אותו. אם נדפיס בלי לשמור במשתנה, הערך יאבד מיד.</p>",
  "tests": [
   {
    "name": "הערך נכון",
    "code": "assert greeting == \"Hello, World!\", \"greeting צריך להיות בדיוק Hello, World!\""
   },
   {
    "name": "הטיפוס מחרוזת",
    "code": "assert isinstance(greeting, str), \"greeting צריך להיות מחרוזת\""
   },
   {
    "name": "אורך המחרוזת",
    "code": "assert len(greeting) == 13, \"אורך המחרוזת צריך להיות 13 תווים\""
   }
  ]
 },
 {
  "id": 2,
  "num": 2,
  "level": 1,
  "title": "הדפסת כמה ערכים בשורה אחת",
  "diff": "easy",
  "points": 10,
  "tags": [
   "print",
   "משתנים"
  ],
  "desc": "<p>ל-<code>print</code> אפשר להעביר כמה ערכים מופרדים בפסיק, והיא תדפיס את כולם בשורה אחת עם רווח ביניהם.</p><p>צור שלושה משתנים:</p><ul><li><code>city</code> — המחרוזת <code>תל אביב</code></li><li><code>country</code> — המחרוזת <code>ישראל</code></li><li><code>year</code> — המספר השלם <code>1909</code> (בלי מרכאות!)</li></ul><p>ואז הדפס את שלושתם בקריאה אחת: <code>print(city, country, year)</code>.</p><p><b>הפלט הצפוי:</b></p><pre>תל אביב ישראל 1909</pre>",
  "hint": "מספר נכתב בלי מרכאות. <code>1909</code> הוא מספר, ואילו <code>\"1909\"</code> הוא מחרוזת — שני דברים שונים לגמרי.",
  "starter": "# צור כאן את שלושת המשתנים city, country, year\n# ואז הדפס אותם בקריאה אחת ל-print\n",
  "solution": "city = \"תל אביב\"\ncountry = \"ישראל\"\nyear = 1909            # בלי מרכאות — זהו מספר שלם\n\nprint(city, country, year)\n",
  "explanation": "<p><code>print</code> יכולה לקבל מספר ארגומנטים ומדפיסה אותם ברצף, כשברירת המחדל היא רווח בין ערך לערך.</p><p>ההבדל החשוב כאן הוא בין <code>1909</code> ל-<code>\"1909\"</code>: הראשון מספר שאפשר לחשב איתו, השני מחרוזת שאפשר רק לשרשר. בהדפסה שניהם נראים אותו דבר — אבל הם לא.</p>",
  "tests": [
   {
    "name": "שם העיר",
    "code": "assert city == \"תל אביב\""
   },
   {
    "name": "שם המדינה",
    "code": "assert country == \"ישראל\""
   },
   {
    "name": "השנה נכונה",
    "code": "assert year == 1909"
   },
   {
    "name": "השנה היא מספר ולא מחרוזת",
    "code": "assert isinstance(year, int), \"year צריך להיות מספר שלם, לא מחרוזת\""
   }
  ]
 },
 {
  "id": 3,
  "num": 3,
  "level": 1,
  "title": "החלפת ערכים בין שני משתנים",
  "diff": "easy",
  "points": 10,
  "tags": [
   "משתנים",
   "השמה"
  ],
  "desc": "<p>בקוד נתונים שני משתנים:</p><pre>a = 5\nb = 9</pre><p>החלף ביניהם, כך שבסוף הריצה <code>a</code> יחזיק 9 ו-<code>b</code> יחזיק 5. אל תשנה את שתי שורות ההשמה הראשונות — הוסף קוד אחריהן.</p><p><b>דוגמה:</b> לפני — <code>a=5, b=9</code>; אחרי — <code>a=9, b=5</code>.</p>",
  "hint": "בפייתון אפשר לבצע השמה לכמה משתנים בבת אחת: <code>x, y = 1, 2</code>. הצד הימני מחושב במלואו לפני שמשהו נכתב בצד השמאלי.",
  "starter": "a = 5\nb = 9\n# החלף כאן בין הערכים של a ו-b\n",
  "solution": "a = 5\nb = 9\n\n# פייתון מחשב קודם את כל הצד הימני (9, 5) ורק אז משים בצד השמאלי\na, b = b, a\n",
  "explanation": "<p>בשפות רבות נדרש משתנה עזר: <code>tmp = a; a = b; b = tmp</code>. בפייתון יש קיצור אלגנטי — <code>a, b = b, a</code>.</p><p>הסיבה שזה עובד: הצד הימני מחושב תחילה ונארז כטאפל (tuple — רצף סדור ובלתי-משתנה) עם הערכים המקוריים, ורק אחר כך הערכים נפרקים חזרה למשתנים. לכן הדריסה של <code>a</code> לא פוגעת בערך הישן שלו.</p>",
  "tests": [
   {
    "name": "a קיבל את הערך של b",
    "code": "assert a == 9, \"ציפינו ש-a יהיה 9\""
   },
   {
    "name": "b קיבל את הערך של a",
    "code": "assert b == 5, \"ציפינו ש-b יהיה 5\""
   },
   {
    "name": "הזוג כולו נכון",
    "code": "assert (a, b) == (9, 5)"
   },
   {
    "name": "ההחלפה בוצעה והטיפוסים נשמרו",
    "code": "assert isinstance(a, int) and isinstance(b, int) and a > b, \"אחרי ההחלפה a חייב להיות גדול מ-b\""
   }
  ]
 },
 {
  "id": 4,
  "num": 4,
  "level": 1,
  "title": "עדכון משתנה בזמן ריצה",
  "diff": "easy",
  "points": 10,
  "tags": [
   "משתנים",
   "אריתמטיקה",
   "השמה"
  ],
  "desc": "<p>משתנה יכול לשנות את ערכו במהלך התוכנית. הקיצור <code>x += 5</code> שקול ל-<code>x = x + 5</code>, ו-<code>x -= 5</code> שקול ל-<code>x = x - 5</code>.</p><p>התחל מ-<code>salary = 8000</code> ובצע עליו, בסדר הזה:</p><ol><li>העלאה של 1200</li><li>ניכוי מס של 1500</li></ol><p>לאחר מכן צור משתנה חדש <code>annual</code> שהוא המשכורת הסופית כפול 12.</p><p><b>הערכים הצפויים:</b> <code>salary</code> = 7700, <code>annual</code> = 92400.</p>",
  "hint": "כל שורה מתבצעת לפי הסדר. <code>salary += 1200</code> קורא את הערך הנוכחי, מוסיף, וכותב חזרה לאותו משתנה.",
  "starter": "salary = 8000\n# עדכן כאן את salary, ואז חשב את annual\n",
  "solution": "salary = 8000\nsalary += 1200      # שקול ל: salary = salary + 1200\nsalary -= 1500      # שקול ל: salary = salary - 1500\n\nannual = salary * 12\n",
  "explanation": "<p>משתנה בפייתון הוא שם שמצביע על ערך. השמה חוזרת פשוט מפנה את השם לערך חדש — הערך הישן נזרק.</p><p>האופרטורים <code>+=</code> ו-<code>-=</code> נקראים augmented assignment. הם לא עושים שום דבר קסום: הם קיצור תחבירי לקריאה, חישוב וכתיבה חזרה. כל שורה פועלת על הערך שהשאירה קודמתה. בחיבור ובחיסור בלבד אפשר להחליף בין שתי השורות ולקבל את אותה תוצאה, אבל ברגע שמעורבים כפל או חילוק — הסדר משנה מאוד.</p>",
  "tests": [
   {
    "name": "המשכורת הסופית",
    "code": "assert salary == 7700, \"ציפינו ל-7700\""
   },
   {
    "name": "החישוב השנתי",
    "code": "assert annual == 92400, \"ציפינו ל-92400\""
   },
   {
    "name": "annual הוא מספר שלם",
    "code": "assert isinstance(annual, int)"
   },
   {
    "name": "annual נגזר מ-salary",
    "code": "assert annual == salary * 12"
   }
  ]
 },
 {
  "id": 5,
  "num": 5,
  "level": 1,
  "title": "ארבעת הטיפוסים הבסיסיים",
  "diff": "easy",
  "points": 10,
  "tags": [
   "טיפוסים",
   "משתנים"
  ],
  "desc": "<p>לכל ערך בפייתון יש טיפוס (type). ארבעת הבסיסיים הם:</p><ul><li><code>int</code> — מספר שלם, למשל <code>7</code></li><li><code>float</code> — מספר עשרוני, למשל <code>19.9</code></li><li><code>str</code> — מחרוזת טקסט, למשל <code>\"מחשב\"</code></li><li><code>bool</code> — ערך אמת, <code>True</code> או <code>False</code></li></ul><p>צור ארבעה משתנים, אחד מכל טיפוס:</p><ul><li><code>count</code> = 7</li><li><code>price</code> = 19.9</li><li><code>name</code> = <code>\"מחשב\"</code></li><li><code>in_stock</code> = <code>True</code></li></ul>",
  "hint": "<code>True</code> ו-<code>False</code> נכתבים באות ראשונה גדולה ובלי מרכאות. מספר עשרוני משתמש בנקודה, לא בפסיק.",
  "starter": "# צור כאן את ארבעת המשתנים: count, price, name, in_stock\n",
  "solution": "count = 7           # int   — מספר שלם\nprice = 19.9        # float — מספר עשרוני (נקודה, לא פסיק)\nname = \"מחשב\"       # str   — מחרוזת\nin_stock = True     # bool  — אמת/שקר, באות גדולה ובלי מרכאות\n",
  "explanation": "<p>פייתון היא שפה עם טיפוסים דינמיים: לא מצהירים על הטיפוס מראש, הוא נקבע מהערך שהושם. <code>7</code> יוצר <code>int</code>, <code>7.0</code> יוצר <code>float</code>.</p><p>הטיפוס חשוב כי הוא קובע אילו פעולות מותרות. אפשר לחסר שני <code>int</code>, אבל אי אפשר לחסר שתי מחרוזות. <code>bool</code> הוא למעשה מקרה פרטי של <code>int</code> בפייתון (<code>True</code> שווה 1), אבל <code>isinstance(x, bool)</code> יודע להבחין ביניהם.</p>",
  "tests": [
   {
    "name": "count הוא int בערך 7",
    "code": "assert count == 7 and isinstance(count, int)"
   },
   {
    "name": "price הוא float בערך 19.9",
    "code": "assert price == 19.9 and isinstance(price, float)"
   },
   {
    "name": "name הוא מחרוזת",
    "code": "assert name == \"מחשב\" and isinstance(name, str)"
   },
   {
    "name": "in_stock הוא בוליאני",
    "code": "assert in_stock is True and isinstance(in_stock, bool), \"in_stock צריך להיות True בוליאני\""
   }
  ]
 },
 {
  "id": 6,
  "num": 6,
  "level": 1,
  "title": "בדיקת טיפוס עם isinstance",
  "diff": "easy",
  "points": 10,
  "tags": [
   "טיפוסים",
   "בוליאנים"
  ],
  "desc": "<p>הפונקציה <code>isinstance(value, type)</code> מחזירה <code>True</code> אם הערך הוא מהטיפוס שנבדק. למשל הקריאה <code>isinstance(5, int)</code> מחזירה <code>True</code>.</p><p>בקוד נתונים ארבעה ערכים:</p><pre>a = 42\nb = \"42\"\nc = 4.2\nd = False</pre><p>צור חמישה משתנים בוליאניים שבודקים אותם: <code>a_is_int</code>, <code>b_is_str</code>, <code>b_is_int</code>, <code>c_is_float</code>, <code>d_is_bool</code>.</p><p><b>שים לב:</b> <code>b</code> נראה כמו מספר, אבל הוא מחרוזת — ולכן <code>b_is_int</code> צריך לצאת <code>False</code>.</p>",
  "hint": "אל תנחש את התשובות ואל תכתוב <code>True</code> ידנית — תן ל-<code>isinstance</code> לחשב אותן בשבילך.",
  "starter": "a = 42\nb = \"42\"\nc = 4.2\nd = False\n# חשב כאן את חמשת המשתנים הבוליאניים\n",
  "solution": "a = 42\nb = \"42\"\nc = 4.2\nd = False\n\na_is_int = isinstance(a, int)\nb_is_str = isinstance(b, str)\nb_is_int = isinstance(b, int)    # False — מחרוזת שנראית כמו מספר היא עדיין מחרוזת\nc_is_float = isinstance(c, float)\nd_is_bool = isinstance(d, bool)\n",
  "explanation": "<p><code>isinstance</code> היא הדרך המקובלת לבדוק טיפוס. היא עדיפה על השוואה ישירה כמו <code>type(x) == int</code> כי היא מכבדת גם ירושה בין מחלקות.</p><p>המלכודת הקלאסית שהתרגיל מדגים: <code>\"42\"</code> ו-<code>42</code> נראים זהים כשמדפיסים אותם, אבל הם טיפוסים שונים. זו הסיבה שחייבים להמיר טקסט למספר לפני שמחשבים איתו — נושא התרגיל הבא.</p>",
  "tests": [
   {
    "name": "a הוא int",
    "code": "assert a_is_int is True"
   },
   {
    "name": "b הוא מחרוזת",
    "code": "assert b_is_str is True"
   },
   {
    "name": "b אינו int למרות שנראה כמו מספר",
    "code": "assert b_is_int is False, \"מחרוזת \\\"42\\\" אינה int\""
   },
   {
    "name": "c הוא float",
    "code": "assert c_is_float is True"
   },
   {
    "name": "d הוא בוליאני",
    "code": "assert d_is_bool is True"
   }
  ]
 },
 {
  "id": 7,
  "num": 7,
  "level": 1,
  "title": "המרת טקסט למספר",
  "diff": "easy",
  "points": 10,
  "tags": [
   "המרות",
   "טיפוסים",
   "אריתמטיקה"
  ],
  "desc": "<p>נתונים שני ערכים כטקסט:</p><pre>qty_text = \"12\"\nprice_text = \"4.5\"</pre><p>אי אפשר לכפול מחרוזות זו בזו, ולכן צריך להמיר. צור:</p><ul><li><code>qty</code> — <code>qty_text</code> כמספר שלם (<code>int</code>)</li><li><code>price</code> — <code>price_text</code> כמספר עשרוני (<code>float</code>)</li><li><code>total</code> — המכפלה שלהם</li><li><code>total_text</code> — <code>total</code> חזרה כמחרוזת (<code>str</code>)</li></ul><p><b>דוגמה:</b> 12 כפול 4.5 שווה 54.0, ולכן <code>total_text</code> יהיה <code>\"54.0\"</code>.</p>",
  "hint": "שלוש פונקציות ההמרה נקראות בדיוק כמו שמות הטיפוסים: <code>int()</code>, <code>float()</code>, <code>str()</code>.",
  "starter": "qty_text = \"12\"\nprice_text = \"4.5\"\n# המר כאן וחשב\n",
  "solution": "qty_text = \"12\"\nprice_text = \"4.5\"\n\nqty = int(qty_text)          # \"12\"  -> 12\nprice = float(price_text)    # \"4.5\" -> 4.5\ntotal = qty * price          # int * float -> float\ntotal_text = str(total)      # 54.0 -> \"54.0\"\n",
  "explanation": "<p>המרת טיפוס (casting) היא פעולה מפורשת בפייתון — השפה לא תמיר בשבילך. <code>\"12\" * 4</code> לא ייתן 48 אלא ישכפל את המחרוזת ארבע פעמים.</p><p>שים לב ש-<code>total</code> יצא <code>float</code> ולא <code>int</code>: כשמערבבים <code>int</code> עם <code>float</code> בפעולה אריתמטית, פייתון מקדם את התוצאה ל-<code>float</code> כדי לא לאבד דיוק. לכן <code>str(total)</code> מחזיר <code>\"54.0\"</code> ולא <code>\"54\"</code>.</p>",
  "tests": [
   {
    "name": "ההמרה ל-int",
    "code": "assert qty == 12 and isinstance(qty, int)"
   },
   {
    "name": "ההמרה ל-float",
    "code": "assert price == 4.5 and isinstance(price, float)"
   },
   {
    "name": "המכפלה",
    "code": "assert total == 54.0, \"ציפינו ל-54.0\""
   },
   {
    "name": "ההמרה חזרה למחרוזת",
    "code": "assert total_text == \"54.0\" and isinstance(total_text, str)"
   }
  ]
 },
 {
  "id": 8,
  "num": 8,
  "level": 1,
  "title": "int מקצץ, round מעגל",
  "diff": "easy",
  "points": 10,
  "tags": [
   "המרות",
   "עיגול",
   "טיפוסים"
  ],
  "desc": "<p>שתי דרכים להפוך מספר עשרוני לשלם, והן לא זהות:</p><ul><li><code>int(x)</code> — מוחק את החלק שאחרי הנקודה (קיצוץ לכיוון אפס)</li><li><code>round(x)</code> — מעגל למספר השלם הקרוב</li></ul><p>נתון <code>value_text = \"7.89\"</code>. צור:</p><ul><li><code>value</code> — הערך כ-<code>float</code></li><li><code>whole</code> — <code>int(value)</code></li><li><code>rounded</code> — <code>round(value)</code></li><li><code>negative_whole</code> — <code>int(-7.89)</code></li></ul><p><b>הערכים הצפויים:</b> 7.89, 7, 8, -7. שים לב שהערך האחרון הוא -7 ולא -8.</p>",
  "hint": "<code>int()</code> תמיד זורק את השבר וקרב לכיוון אפס — גם כשהמספר שלילי. לכן <code>int(-7.89)</code> אינו -8.",
  "starter": "value_text = \"7.89\"\n# חשב כאן את value, whole, rounded, negative_whole\n",
  "solution": "value_text = \"7.89\"\n\nvalue = float(value_text)\nwhole = int(value)              # 7  — הקיצוץ מוחק את .89\nrounded = round(value)          # 8  — עיגול למספר הקרוב\nnegative_whole = int(-7.89)     # -7 — קיצוץ לכיוון אפס, לא כלפי מטה\n",
  "explanation": "<p>ההבדל בין קיצוץ (truncation) לעיגול (rounding) הוא מקור נפוץ לבאגים בחישובים כספיים.</p><p><code>int()</code> תמיד מקרב לכיוון אפס: 7.89 הופך ל-7 ו--7.89 הופך ל--7. <code>round()</code> מקרב לערך השלם הקרוב ביותר, וכשהמרחק שווה בדיוק (למשל 2.5) הוא מקרב למספר הזוגי — <code>round(2.5)</code> נותן 2 ו-<code>round(3.5)</code> נותן 4. זה נקרא banker's rounding והוא מונע הטיה מצטברת כשמעגלים הרבה ערכים.</p>",
  "tests": [
   {
    "name": "ההמרה ל-float",
    "code": "assert value == 7.89 and isinstance(value, float)"
   },
   {
    "name": "קיצוץ עם int",
    "code": "assert whole == 7, \"int(7.89) הוא 7\""
   },
   {
    "name": "עיגול עם round",
    "code": "assert rounded == 8, \"round(7.89) הוא 8\""
   },
   {
    "name": "קיצוץ של מספר שלילי",
    "code": "assert negative_whole == -7, \"int(-7.89) הוא -7 ולא -8\""
   }
  ]
 },
 {
  "id": 9,
  "num": 9,
  "level": 1,
  "title": "חמש הפעולות האריתמטיות",
  "diff": "easy",
  "points": 10,
  "tags": [
   "אריתמטיקה",
   "אופרטורים"
  ],
  "desc": "<p>נתונים <code>a = 17</code> ו-<code>b = 5</code>. חשב לתוך משתנים:</p><ul><li><code>s</code> — הסכום (<code>+</code>)</li><li><code>d</code> — ההפרש (<code>-</code>)</li><li><code>p</code> — המכפלה (<code>*</code>)</li><li><code>q</code> — המנה בחילוק רגיל (<code>/</code>)</li><li><code>power</code> — <code>a</code> בחזקת 2 (<code>**</code>)</li></ul><p><b>הערכים הצפויים:</b> 22, 12, 85, 3.4, 289.</p><p><b>שים לב:</b> אופרטור <code>/</code> תמיד מחזיר <code>float</code>, גם כשהחילוק יוצא עגול.</p>",
  "hint": "אופרטור החזקה בפייתון הוא כוכבית כפולה <code>**</code>, לא <code>^</code>. הסימן <code>^</code> קיים בפייתון אבל עושה משהו אחר לגמרי.",
  "starter": "a = 17\nb = 5\n# חשב כאן את s, d, p, q, power\n",
  "solution": "a = 17\nb = 5\n\ns = a + b       # 22\nd = a - b       # 12\np = a * b       # 85\nq = a / b       # 3.4  — חילוק רגיל, התוצאה תמיד float\npower = a ** 2  # 289  — ** הוא אופרטור החזקה\n",
  "explanation": "<p>חמש הפעולות הבסיסיות. הנקודה החשובה ביותר כאן היא ש-<code>/</code> בפייתון 3 הוא <i>true division</i>: הוא תמיד מחזיר <code>float</code>, גם עבור <code>10 / 2</code> שיחזיר <code>5.0</code> ולא <code>5</code>.</p><p>מי שרוצה תוצאה שלמה משתמש ב-<code>//</code> — נושא שיגיע בהמשך.</p>",
  "tests": [
   {
    "name": "סכום",
    "code": "assert s == 22"
   },
   {
    "name": "הפרש",
    "code": "assert d == 12"
   },
   {
    "name": "מכפלה",
    "code": "assert p == 85"
   },
   {
    "name": "מנה",
    "code": "assert q == 3.4"
   },
   {
    "name": "מנה היא תמיד float",
    "code": "assert isinstance(q, float), \"אופרטור / מחזיר תמיד float\""
   },
   {
    "name": "חזקה",
    "code": "assert power == 289"
   }
  ]
 },
 {
  "id": 10,
  "num": 10,
  "level": 1,
  "title": "ציון משוקלל וממוצע",
  "diff": "easy",
  "points": 10,
  "tags": [
   "אריתמטיקה",
   "סדר פעולות"
  ],
  "desc": "<p>תלמיד קיבל ארבעה ציוני תרגילים: 80, 92, 75, 89.</p><p>בנוסף יש לו ציון מבחן <code>exam = 88</code> וציון עבודות <code>homework = 95</code>.</p><p>חשב:</p><ul><li><code>average</code> — הממוצע של ארבעת התרגילים</li><li><code>final</code> — הציון הסופי: 60 אחוז מהמבחן ועוד 40 אחוז מהעבודות</li></ul><p><b>הערכים הצפויים:</b> <code>average</code> = 84.0, <code>final</code> = 90.8.</p><p><b>שים לב לסדר הפעולות:</b> כפל וחילוק קודמים לחיבור, ולכן צריך סוגריים סביב סכום ארבעת הציונים לפני החלוקה ב-4.</p>",
  "hint": "בלי סוגריים, <code>80 + 92 + 75 + 89 / 4</code> יחלק רק את הערך האחרון. 60 אחוז נכתבים כ-<code>0.6</code>.",
  "starter": "exam = 88\nhomework = 95\n# חשב כאן את average ואת final\n",
  "solution": "exam = 88\nhomework = 95\n\n# הסוגריים מכריחים לחשב קודם את הסכום ורק אז לחלק\naverage = (80 + 92 + 75 + 89) / 4      # 336 / 4 = 84.0\nfinal = exam * 0.6 + homework * 0.4    # 52.8 + 38.0 = 90.8\n",
  "explanation": "<p>פייתון מכבד את סדר הפעולות המתמטי: חזקה, אחר כך כפל וחילוק, ולבסוף חיבור וחיסור. כשצריך לשנות את הסדר — משתמשים בסוגריים.</p><p>בשורת <code>final</code> אין צורך בסוגריים: הכפלים מתבצעים לפני החיבור בדיוק כפי שאנחנו רוצים. במקרים כאלה מותר להוסיף סוגריים בכל זאת אם זה מבהיר את הכוונה לקורא.</p><p>הערה על מספרים עשרוניים: מכיוון ש-<code>float</code> מיוצג בבינארית, השוואות מדויקות עלולות להפתיע. בקוד אמיתי עדיף להשוות עם סבילות קטנה או לעגל לפני ההשוואה.</p>",
  "tests": [
   {
    "name": "ממוצע התרגילים",
    "code": "assert average == 84.0, \"ציפינו לממוצע 84.0\""
   },
   {
    "name": "הממוצע הוא float",
    "code": "assert isinstance(average, float)"
   },
   {
    "name": "הציון הסופי",
    "code": "assert abs(final - 90.8) < 1e-9, \"ציפינו ל-90.8\""
   },
   {
    "name": "הציון הסופי מעוגל",
    "code": "assert round(final, 1) == 90.8"
   }
  ]
 },
 {
  "id": 11,
  "num": 11,
  "level": 1,
  "title": "הנחה על מוצר",
  "diff": "easy",
  "points": 10,
  "tags": [
   "אריתמטיקה",
   "אחוזים",
   "השוואות"
  ],
  "desc": "<p>מחיר מוצר הוא <code>price = 250</code>, וההנחה היא 15 אחוז.</p><p>חשב:</p><ul><li><code>discount</code> — סכום ההנחה בשקלים</li><li><code>final_price</code> — המחיר אחרי ההנחה</li><li><code>is_cheap</code> — האם המחיר הסופי קטן מ-220 (ערך בוליאני, בעזרת <code>&lt;</code>)</li><li><code>saved_more_than_30</code> — האם ההנחה גדולה מ-30 (בעזרת <code>&gt;</code>)</li></ul><p><b>הערכים הצפויים:</b> 37.5, 212.5, <code>True</code>, <code>True</code>.</p>",
  "hint": "אופרטור השוואה כמו <code>&lt;</code> מחזיר בעצמו ערך בוליאני, ואפשר לשמור אותו במשתנה בדיוק כמו כל ערך אחר. אין צורך ב-<code>if</code>.",
  "starter": "price = 250\n# חשב כאן את discount, final_price, is_cheap, saved_more_than_30\n",
  "solution": "price = 250\n\ndiscount = price * 0.15          # 37.5\nfinal_price = price - discount   # 212.5\n\n# אופרטור השוואה מחזיר True/False — אפשר לשמור אותו ישירות במשתנה\nis_cheap = final_price < 220\nsaved_more_than_30 = discount > 30\n",
  "explanation": "<p>אחוזים בקוד הם פשוט כפל בשבר עשרוני: 15 אחוז הם <code>0.15</code>.</p><p>הרעיון המרכזי כאן הוא שהשוואה היא <b>ביטוי</b> שמחזיר ערך, לא הוראת בקרה. <code>final_price &lt; 220</code> מחושב ל-<code>True</code>, ואפשר להשים אותו במשתנה, להעביר לפונקציה או להדפיס. מתחילים רבים כותבים <code>if x &lt; y: result = True else: result = False</code> — זה מיותר, אפשר פשוט <code>result = x &lt; y</code>.</p>",
  "tests": [
   {
    "name": "סכום ההנחה",
    "code": "assert discount == 37.5"
   },
   {
    "name": "המחיר הסופי",
    "code": "assert final_price == 212.5"
   },
   {
    "name": "בדיקת זולות",
    "code": "assert is_cheap is True and isinstance(is_cheap, bool)"
   },
   {
    "name": "בדיקת גודל ההנחה",
    "code": "assert saved_more_than_30 is True and isinstance(saved_more_than_30, bool)"
   },
   {
    "name": "עקביות בין ההנחה למחיר",
    "code": "assert discount + final_price == 250"
   }
  ]
 },
 {
  "id": 12,
  "num": 12,
  "level": 1,
  "title": "חילוק שלם ושארית",
  "diff": "easy",
  "points": 10,
  "tags": [
   "חילוק שלם",
   "שארית",
   "divmod"
  ],
  "desc": "<p>שני אופרטורים חדשים:</p><ul><li><code>//</code> — חילוק שלם: כמה פעמים המחלק נכנס שלם</li><li><code>%</code> — שארית (modulo): מה נשאר אחרי החילוק השלם</li></ul><p>יש 287 עוגיות לחלק שווה בשווה בין 4 ילדים. חשב:</p><ul><li><code>each</code> — כמה עוגיות מקבל כל ילד</li><li><code>left</code> — כמה עוגיות נשארות</li><li><code>q</code> ו-<code>r</code> — אותם שני ערכים, אבל בקריאה אחת ל-<code>divmod(287, 4)</code></li></ul><p><b>הערכים הצפויים:</b> 71 ו-3.</p>",
  "hint": "<code>divmod(a, b)</code> מחזירה זוג ערכים, ואפשר לפרק אותו לשני משתנים בשורה אחת: <code>q, r = divmod(...)</code>.",
  "starter": "cookies = 287\nkids = 4\n# חשב כאן את each, left, q, r\n",
  "solution": "cookies = 287\nkids = 4\n\neach = cookies // kids     # 71 — חילוק שלם\nleft = cookies % kids      # 3  — השארית\n\n# divmod מחזירה את שניהם יחד, ופריקה לשני משתנים בשורה אחת\nq, r = divmod(cookies, kids)\n",
  "explanation": "<p><code>//</code> ו-<code>%</code> הם זוג משלים: תמיד מתקיים <code>a == (a // b) * b + (a % b)</code>.</p><p><code>divmod</code> מבצעת את שתי הפעולות בבת אחת ומחזירה tuple. זה יעיל יותר (חילוק אחד במקום שניים) וגם קריא יותר כשצריך את שתי התוצאות.</p><p>שימוש נפוץ ב-<code>%</code>: בדיקת זוגיות. <code>n % 2 == 0</code> אומר שהמספר זוגי.</p>",
  "tests": [
   {
    "name": "כמה לכל ילד",
    "code": "assert each == 71"
   },
   {
    "name": "כמה נשאר",
    "code": "assert left == 3"
   },
   {
    "name": "divmod נותן את אותו זוג",
    "code": "assert (q, r) == (71, 3)"
   },
   {
    "name": "זהות החילוק מתקיימת",
    "code": "assert each * kids + left == 287, \"המנה כפול המחלק ועוד השארית חייבים להחזיר את המקור\""
   }
  ]
 },
 {
  "id": 13,
  "num": 13,
  "level": 1,
  "title": "המרת שניות לשעות, דקות ושניות",
  "diff": "easy",
  "points": 10,
  "tags": [
   "חילוק שלם",
   "שארית",
   "אריתמטיקה"
  ],
  "desc": "<p>נתון <code>total_seconds = 3725</code>. פרק אותו ליחידות זמן:</p><ul><li><code>hours</code> — מספר השעות השלמות</li><li><code>minutes</code> — מספר הדקות שנשארו אחרי השעות</li><li><code>seconds</code> — מספר השניות שנשארו אחרי הדקות</li></ul><p><b>הערכים הצפויים:</b> 1 שעה, 2 דקות, 5 שניות (כי 3725 = 3600 + 120 + 5).</p><p>בשעה יש 3600 שניות ובדקה 60.</p>",
  "hint": "השתמש ב-<code>//</code> כדי לחלץ את היחידה הגדולה, וב-<code>%</code> כדי לקבל את מה שנשאר לשלב הבא. שמור את השארית במשתנה ביניים.",
  "starter": "total_seconds = 3725\n# חשב כאן את hours, minutes, seconds\n",
  "solution": "total_seconds = 3725\n\nhours = total_seconds // 3600            # 1\nrest = total_seconds % 3600              # 125 — מה שנשאר אחרי השעות\nminutes = rest // 60                     # 2\nseconds = rest % 60                      # 5\n",
  "explanation": "<p>זהו הדפוס הקלאסי של פירוק לבסיסים מעורבים: בכל שלב לוקחים את המנה השלמה ליחידה הנוכחית ומעבירים את השארית לשלב הבא.</p><p>אפשר לכתוב את אותו דבר בעזרת <code>divmod</code> בשתי שורות: <code>hours, rest = divmod(total_seconds, 3600)</code> ואחריה <code>minutes, seconds = divmod(rest, 60)</code>. אותה לוגיקה, פחות רעש.</p><p>אותו דפוס משמש להמרת אגורות לשקלים, בתים לקילובייטים, וכל פירוק דומה.</p>",
  "tests": [
   {
    "name": "שעות",
    "code": "assert hours == 1"
   },
   {
    "name": "דקות",
    "code": "assert minutes == 2"
   },
   {
    "name": "שניות",
    "code": "assert seconds == 5"
   },
   {
    "name": "הפירוק מרכיב חזרה את המקור",
    "code": "assert hours * 3600 + minutes * 60 + seconds == 3725"
   },
   {
    "name": "הדקות והשניות בטווח חוקי",
    "code": "assert 0 <= minutes < 60 and 0 <= seconds < 60"
   }
  ]
 },
 {
  "id": 14,
  "num": 14,
  "level": 1,
  "title": "אינדוקס במחרוזת",
  "diff": "easy",
  "points": 10,
  "tags": [
   "מחרוזות",
   "אינדוקס"
  ],
  "desc": "<p>מחרוזת היא רצף של תווים, וכל תו יושב במקום ממוספר. הספירה מתחילה מ-0. אינדקס שלילי סופר מהסוף: <code>-1</code> הוא התו האחרון.</p><p>נתון <code>word = \"Programming\"</code>. חלץ:</p><ul><li><code>first</code> — התו הראשון</li><li><code>last</code> — התו האחרון</li><li><code>third</code> — התו השלישי (זה שבאינדקס 2)</li><li><code>middle</code> — התו שבאמצע, כלומר באינדקס <code>len(word) // 2</code></li><li><code>length</code> — אורך המחרוזת</li></ul><p><b>הערכים הצפויים:</b> <code>\"P\"</code>, <code>\"g\"</code>, <code>\"o\"</code>, <code>\"a\"</code>, 11.</p>",
  "hint": "האינדקס האחרון של מחרוזת באורך n הוא n-1, ולכן <code>word[len(word)]</code> תמיד ייתן שגיאה. השתמש ב-<code>word[-1]</code> במקום.",
  "starter": "word = \"Programming\"\n# חלץ כאן את first, last, third, middle, length\n",
  "solution": "word = \"Programming\"\n\nfirst = word[0]                    # \"P\"  — הספירה מתחילה מאפס\nlast = word[-1]                    # \"g\"  — אינדקס שלילי סופר מהסוף\nthird = word[2]                    # \"o\"  — התו השלישי יושב באינדקס 2\nlength = len(word)                 # 11\nmiddle = word[length // 2]         # word[5] = \"a\"\n",
  "explanation": "<p>שני הכללים שכדאי לזכור: הספירה מתחילה מ-0, ואינדקס שלילי סופר מהסוף. <code>s[-1]</code> הוא קיצור נוח ל-<code>s[len(s) - 1]</code>.</p><p>חריגה מהטווח (למשל <code>word[11]</code> במחרוזת באורך 11) זורקת <code>IndexError</code>. זו התנהגות מכוונת: עדיף שגיאה ברורה מאשר ערך שגוי בשקט.</p><p>הערה: תוצאת אינדוקס על מחרוזת היא בעצמה מחרוזת באורך 1 — בפייתון אין טיפוס נפרד של תו.</p>",
  "tests": [
   {
    "name": "התו הראשון",
    "code": "assert first == \"P\""
   },
   {
    "name": "התו האחרון",
    "code": "assert last == \"g\""
   },
   {
    "name": "התו באינדקס 2",
    "code": "assert third == \"o\""
   },
   {
    "name": "התו האמצעי",
    "code": "assert middle == \"a\""
   },
   {
    "name": "האורך",
    "code": "assert length == 11"
   },
   {
    "name": "תו בודד הוא מחרוזת באורך 1",
    "code": "assert isinstance(first, str) and len(first) == 1"
   }
  ]
 },
 {
  "id": 15,
  "num": 15,
  "level": 1,
  "title": "פרוסות: פירוק תאריך",
  "diff": "easy",
  "points": 10,
  "tags": [
   "מחרוזות",
   "פרוסות"
  ],
  "desc": "<p>פרוסה (slice) מחלצת קטע מתוך מחרוזת: <code>s[start:end]</code> מחזירה את התווים מ-<code>start</code> ועד <code>end</code> <b>לא כולל</b>. אם משמיטים צד, פייתון משלים מההתחלה או עד הסוף.</p><p>נתון <code>date_text = \"2024-08-17\"</code>. חלץ בעזרת פרוסות:</p><ul><li><code>year</code> — <code>\"2024\"</code></li><li><code>month</code> — <code>\"08\"</code></li><li><code>day</code> — <code>\"17\"</code></li><li><code>compact</code> — התאריך בלי המקפים: <code>\"20240817\"</code></li></ul><p>כל הערכים נשארים מחרוזות, בלי המרה למספר.</p>",
  "hint": "המקפים יושבים באינדקסים 4 ו-7. פרוסה כמו <code>s[:4]</code> מתחילה מהתחלת המחרוזת, ו-<code>s[8:]</code> נמשכת עד הסוף.",
  "starter": "date_text = \"2024-08-17\"\n# חלץ כאן את year, month, day, compact\n",
  "solution": "date_text = \"2024-08-17\"\n\nyear = date_text[:4]        # מהתחלה עד אינדקס 4 (לא כולל) -> \"2024\"\nmonth = date_text[5:7]      # אינדקסים 5 ו-6 -> \"08\"\nday = date_text[8:]         # מאינדקס 8 ועד הסוף -> \"17\"\n\ncompact = year + month + day   # \"20240817\"\n",
  "explanation": "<p>הכלל המרכזי בפרוסות: הגבול השמאלי כלול, הימני לא. לכן <code>s[5:7]</code> מחזירה בדיוק שני תווים, ו-<code>s[a:b]</code> תמיד מכילה <code>b - a</code> תווים (כשהטווח חוקי).</p><p>השמטת גבול מקבילה לכתיבת ההתחלה או הסוף: <code>s[:4]</code> זהה ל-<code>s[0:4]</code>, ו-<code>s[8:]</code> זהה ל-<code>s[8:len(s)]</code>.</p><p>יתרון נוסף של פרוסות על פני אינדוקס: פרוסה מחוץ לטווח לא זורקת שגיאה אלא מחזירה מחרוזת ריקה.</p>",
  "tests": [
   {
    "name": "שנה",
    "code": "assert year == \"2024\""
   },
   {
    "name": "חודש",
    "code": "assert month == \"08\""
   },
   {
    "name": "יום",
    "code": "assert day == \"17\""
   },
   {
    "name": "תאריך דחוס",
    "code": "assert compact == \"20240817\""
   },
   {
    "name": "הערכים נשארו מחרוזות",
    "code": "assert isinstance(year, str) and isinstance(month, str) and len(month) == 2"
   }
  ]
 },
 {
  "id": 16,
  "num": 16,
  "level": 1,
  "title": "פרוסות עם צעד והיפוך",
  "diff": "easy",
  "points": 10,
  "tags": [
   "מחרוזות",
   "פרוסות"
  ],
  "desc": "<p>לפרוסה יש חלק שלישי — הצעד: <code>s[start:end:step]</code>. צעד 2 לוקח כל תו שני, וצעד <code>-1</code> עובר על המחרוזת מהסוף להתחלה.</p><p>נתון <code>code = \"abcdefgh\"</code>. צור:</p><ul><li><code>reversed_code</code> — המחרוזת הפוכה</li><li><code>every_second</code> — כל תו שני מההתחלה</li><li><code>middle</code> — התווים מאינדקס 2 עד 6 (לא כולל)</li><li><code>last_three</code> — שלושת התווים האחרונים</li></ul><p><b>הערכים הצפויים:</b> <code>\"hgfedcba\"</code>, <code>\"aceg\"</code>, <code>\"cdef\"</code>, <code>\"fgh\"</code>.</p><p>המשתנה <code>code</code> עצמו חייב להישאר ללא שינוי — מחרוזות בפייתון אינן ניתנות לשינוי.</p>",
  "hint": "היפוך מחרוזת הוא <code>s[::-1]</code>: בלי התחלה, בלי סוף, וצעד מינוס אחד. שלושת האחרונים הם <code>s[-3:]</code>.",
  "starter": "code = \"abcdefgh\"\n# צור כאן את reversed_code, every_second, middle, last_three\n",
  "solution": "code = \"abcdefgh\"\n\nreversed_code = code[::-1]     # \"hgfedcba\"\nevery_second = code[::2]       # \"aceg\" — כל תו שני\nmiddle = code[2:6]             # \"cdef\"\nlast_three = code[-3:]         # \"fgh\"\n",
  "explanation": "<p><code>s[::-1]</code> הוא הניב המקובל בפייתון להיפוך רצף. הוא עובד על מחרוזות, רשימות וכל רצף אחר.</p><p>נקודה חשובה: כל פרוסה יוצרת <b>מחרוזת חדשה</b> ואינה משנה את המקור. מחרוזות בפייתון הן immutable — בלתי ניתנות לשינוי. אפילו <code>s.upper()</code> לא משנה את <code>s</code> אלא מחזירה מחרוזת חדשה, ולכן אם לא נשמור את התוצאה במשתנה היא פשוט תיעלם.</p>",
  "tests": [
   {
    "name": "היפוך",
    "code": "assert reversed_code == \"hgfedcba\""
   },
   {
    "name": "כל תו שני",
    "code": "assert every_second == \"aceg\""
   },
   {
    "name": "קטע אמצעי",
    "code": "assert middle == \"cdef\""
   },
   {
    "name": "שלושה אחרונים",
    "code": "assert last_three == \"fgh\""
   },
   {
    "name": "המקור לא השתנה",
    "code": "assert code == \"abcdefgh\" and middle == code[2:6], \"פרוסה לא משנה את המחרוזת המקורית\""
   }
  ]
 },
 {
  "id": 17,
  "num": 17,
  "level": 1,
  "title": "ניקוי רווחים ושינוי אותיות",
  "diff": "easy",
  "points": 10,
  "tags": [
   "מחרוזות",
   "מתודות"
  ],
  "desc": "<p>שלוש מתודות מחרוזת בסיסיות:</p><ul><li><code>.strip()</code> — מסירה רווחים מההתחלה ומהסוף</li><li><code>.upper()</code> — הופכת הכול לאותיות גדולות</li><li><code>.lower()</code> — הופכת הכול לאותיות קטנות</li></ul><p>נתון <code>raw = \"   Shalom World   \"</code> (שלושה רווחים בכל צד). צור:</p><ul><li><code>clean</code> — <code>raw</code> בלי הרווחים המיותרים</li><li><code>upper</code> — <code>clean</code> באותיות גדולות</li><li><code>lower</code> — <code>clean</code> באותיות קטנות</li><li><code>length_before</code> ו-<code>length_after</code> — האורכים לפני ואחרי הניקוי</li></ul><p><b>הערכים הצפויים:</b> <code>\"Shalom World\"</code>, <code>\"SHALOM WORLD\"</code>, <code>\"shalom world\"</code>, 18, 12.</p>",
  "hint": "מתודת מחרוזת אף פעם לא משנה את המחרוזת עצמה — היא מחזירה מחרוזת חדשה. חייבים לשמור את התוצאה במשתנה.",
  "starter": "raw = \"   Shalom World   \"\n# צור כאן את clean, upper, lower, length_before, length_after\n",
  "solution": "raw = \"   Shalom World   \"\n\nlength_before = len(raw)     # 18 — כולל הרווחים\nclean = raw.strip()          # \"Shalom World\"\nlength_after = len(clean)    # 12\n\nupper = clean.upper()\nlower = clean.lower()\n",
  "explanation": "<p>מתודה נקראת עם נקודה על האובייקט: <code>raw.strip()</code>. <code>strip</code> מסירה רווחים משני הצדדים בלבד — רווחים באמצע נשארים, ולכן <code>\"Shalom World\"</code> נשמר עם הרווח בין המילים.</p><p>יש גם <code>.lstrip()</code> ו-<code>.rstrip()</code> לצד אחד בלבד, ואפשר להעביר ל-<code>strip</code> ארגומנט עם התווים שרוצים להסיר, למשל <code>s.strip(\".,\")</code>.</p><p>הטעות הנפוצה: לכתוב <code>raw.strip()</code> בלי להשים לאף משתנה ולצפות ש-<code>raw</code> ישתנה. הוא לא ישתנה.</p>",
  "tests": [
   {
    "name": "ניקוי רווחים",
    "code": "assert clean == \"Shalom World\""
   },
   {
    "name": "אותיות גדולות",
    "code": "assert upper == \"SHALOM WORLD\""
   },
   {
    "name": "אותיות קטנות",
    "code": "assert lower == \"shalom world\""
   },
   {
    "name": "אורכים לפני ואחרי",
    "code": "assert length_before == 18 and length_after == 12"
   },
   {
    "name": "המקור לא השתנה",
    "code": "assert raw == \"   Shalom World   \" and clean != raw, \"מתודות מחרוזת לא משנות את המקור\""
   }
  ]
 },
 {
  "id": 18,
  "num": 18,
  "level": 1,
  "title": "החלפת טקסט וספירת מופעים",
  "diff": "easy",
  "points": 10,
  "tags": [
   "מחרוזות",
   "מתודות",
   "replace"
  ],
  "desc": "<p><code>.replace(old, new)</code> מחליפה את כל המופעים. אם מוסיפים ארגומנט שלישי — <code>.replace(old, new, 1)</code> — מוחלף רק המופע הראשון. <code>.count(sub)</code> סופרת כמה פעמים מופיע קטע טקסט.</p><p>נתון <code>text = \"I like tea, tea is great\"</code>. צור:</p><ul><li><code>all_replaced</code> — כל <code>\"tea\"</code> הוחלף ב-<code>\"coffee\"</code></li><li><code>first_only</code> — רק המופע הראשון הוחלף</li><li><code>count_tea</code> — כמה פעמים מופיע <code>\"tea\"</code></li></ul><p><b>הערכים הצפויים:</b><br><code>\"I like coffee, coffee is great\"</code><br><code>\"I like coffee, tea is great\"</code><br>2</p>",
  "hint": "שים לב שכל קריאה ל-<code>replace</code> פועלת על <code>text</code> המקורי — לא על תוצאת הקריאה הקודמת.",
  "starter": "text = \"I like tea, tea is great\"\n# צור כאן את all_replaced, first_only, count_tea\n",
  "solution": "text = \"I like tea, tea is great\"\n\nall_replaced = text.replace(\"tea\", \"coffee\")      # כל המופעים\nfirst_only = text.replace(\"tea\", \"coffee\", 1)     # הארגומנט השלישי מגביל למופע אחד\ncount_tea = text.count(\"tea\")                     # 2\n",
  "explanation": "<p><code>replace</code> מחזירה מחרוזת חדשה, ולכן אפשר לקרוא לה פעמיים על אותו מקור ולקבל שתי תוצאות שונות — המקור לא נפגע בדרך.</p><p>הארגומנט השלישי, <code>count</code>, הוא המספר המרבי של החלפות. הוא שימושי כשרוצים לתקן רק את המופע הראשון, למשל בהחלפת כותרת בטקסט.</p><p>שים לב ש-<code>count</code> סופרת מופעים לא חופפים. למשל <code>\"aaa\".count(\"aa\")</code> מחזיר 1, לא 2.</p>",
  "tests": [
   {
    "name": "החלפת כל המופעים",
    "code": "assert all_replaced == \"I like coffee, coffee is great\""
   },
   {
    "name": "החלפת המופע הראשון בלבד",
    "code": "assert first_only == \"I like coffee, tea is great\""
   },
   {
    "name": "ספירת מופעים",
    "code": "assert count_tea == 2"
   },
   {
    "name": "המקור לא השתנה",
    "code": "assert text == \"I like tea, tea is great\" and all_replaced != text"
   },
   {
    "name": "אחרי ההחלפה לא נשאר tea",
    "code": "assert all_replaced.count(\"tea\") == 0"
   }
  ]
 },
 {
  "id": 19,
  "num": 19,
  "level": 1,
  "title": "פיצול שורת CSV",
  "diff": "easy",
  "points": 10,
  "tags": [
   "מחרוזות",
   "split",
   "המרות"
  ],
  "desc": "<p><code>.split(sep)</code> מפצלת מחרוזת לרשימה לפי תו מפריד.</p><p>נתונה שורת נתונים <code>row = \"Dana,25,Haifa\"</code>. פצל אותה לפי הפסיק וצור:</p><ul><li><code>parts</code> — הרשימה שהתקבלה מהפיצול</li><li><code>name</code> — האיבר הראשון</li><li><code>age</code> — האיבר השני, מומר למספר שלם</li><li><code>city</code> — האיבר השלישי</li><li><code>field_count</code> — כמה שדות יש בשורה</li></ul><p><b>הערכים הצפויים:</b> <code>[\"Dana\", \"25\", \"Haifa\"]</code>, <code>\"Dana\"</code>, 25 (מספר!), <code>\"Haifa\"</code>, 3.</p>",
  "hint": "התוצאה של <code>split</code> היא תמיד רשימה של מחרוזות — גם כשהתוכן נראה כמו מספר. לכן <code>age</code> דורש המרה מפורשת.",
  "starter": "row = \"Dana,25,Haifa\"\n",
  "solution": "row = \"Dana,25,Haifa\"\n\nparts = row.split(\",\")       # ['Dana', '25', 'Haifa']\n\nname = parts[0]\nage = int(parts[1])          # חובה להמיר — מהפיצול מגיעה מחרוזת\ncity = parts[2]\nfield_count = len(parts)     # 3\n",
  "explanation": "<p><code>split</code> היא הכלי הבסיסי לקריאת נתונים בפורמט טבלאי. היא מחזירה רשימה, ו-<code>len</code> על הרשימה נותנת את מספר השדות.</p><p>נקודה קריטית: כל האיברים ברשימה הם מחרוזות. <code>parts[1]</code> הוא <code>\"25\"</code> ולא <code>25</code>, ולכן <code>parts[1] + 1</code> יזרוק שגיאה. המרה עם <code>int()</code> היא שלב חובה.</p><p>קריאה ל-<code>split()</code> בלי ארגומנט מפצלת לפי רווחים לבנים ומתעלמת מרווחים כפולים — התנהגות שונה מ-<code>split(\" \")</code>.</p>",
  "tests": [
   {
    "name": "הפיצול לרשימה",
    "code": "assert parts == [\"Dana\", \"25\", \"Haifa\"]"
   },
   {
    "name": "שם",
    "code": "assert name == \"Dana\""
   },
   {
    "name": "גיל כמספר",
    "code": "assert age == 25 and isinstance(age, int), \"age צריך להיות מספר שלם\""
   },
   {
    "name": "עיר",
    "code": "assert city == \"Haifa\""
   },
   {
    "name": "מספר שדות",
    "code": "assert field_count == 3"
   }
  ]
 },
 {
  "id": 20,
  "num": 20,
  "level": 1,
  "title": "פיצול וחיבור מילים",
  "diff": "easy",
  "points": 10,
  "tags": [
   "מחרוזות",
   "split",
   "join"
  ],
  "desc": "<p><code>.split()</code> בלי ארגומנט מפצלת לפי רווחים, ו-<code>sep.join(list)</code> מחברת רשימת מחרוזות בחזרה למחרוזת אחת עם מפריד ביניהן.</p><p>נתון <code>sentence = \"python is a great language\"</code>. צור:</p><ul><li><code>words</code> — רשימת המילים</li><li><code>word_count</code> — מספר המילים</li><li><code>hyphenated</code> — המילים מחוברות במקפים</li><li><code>backwards</code> — המילים בסדר הפוך, מחוברות ברווחים</li></ul><p><b>הערכים הצפויים:</b> 5 מילים, <code>\"python-is-a-great-language\"</code>, <code>\"language great a is python\"</code>.</p>",
  "hint": "<code>join</code> נקראת <b>על המפריד</b>, לא על הרשימה: <code>\"-\".join(words)</code>. להיפוך סדר הרשימה אפשר להשתמש בפרוסה <code>[::-1]</code>.",
  "starter": "sentence = \"python is a great language\"\n# צור כאן את words, word_count, hyphenated, backwards\n",
  "solution": "sentence = \"python is a great language\"\n\nwords = sentence.split()             # פיצול לפי רווחים\nword_count = len(words)              # 5\n\nhyphenated = \"-\".join(words)         # join נקראת על המפריד\nbackwards = \" \".join(words[::-1])    # הפרוסה הופכת את סדר הרשימה\n",
  "explanation": "<p><code>split</code> ו-<code>join</code> הן פעולות הפוכות: אחת מפרקת מחרוזת לרשימה, השנייה מרכיבה רשימה חזרה למחרוזת.</p><p>התחביר של <code>join</code> מבלבל בהתחלה כי הוא נראה הפוך מהאינטואיציה. ההיגיון: <code>join</code> היא מתודה של מחרוזת, והמחרוזת שעליה קוראים היא הדבק שבין האיברים. כדי לחבר בלי מפריד כלל כותבים <code>\"\".join(words)</code>.</p><p><code>join</code> דורשת שכל איברי הרשימה יהיו מחרוזות. רשימת מספרים תזרוק שגיאה, ותצטרך להמיר אותם קודם.</p>",
  "tests": [
   {
    "name": "פיצול למילים",
    "code": "assert words == [\"python\", \"is\", \"a\", \"great\", \"language\"]"
   },
   {
    "name": "ספירת מילים",
    "code": "assert word_count == 5"
   },
   {
    "name": "חיבור במקפים",
    "code": "assert hyphenated == \"python-is-a-great-language\""
   },
   {
    "name": "היפוך סדר המילים",
    "code": "assert backwards == \"language great a is python\""
   },
   {
    "name": "המשפט המקורי לא השתנה",
    "code": "assert sentence == \"python is a great language\" and words == sentence.split()"
   }
  ]
 },
 {
  "id": 21,
  "num": 21,
  "level": 1,
  "title": "f-strings: שילוב ערכים בטקסט",
  "diff": "easy",
  "points": 10,
  "tags": [
   "f-strings",
   "מחרוזות"
  ],
  "desc": "<p><b>f-string</b> היא מחרוזת שמתחילה באות <code>f</code> לפני המרכאות, ובתוכה אפשר לשים משתנים וביטויים בתוך סוגריים מסולסלים: <code>f\"Hello {name}\"</code>.</p><p>נתונים <code>name = \"Dana\"</code>, <code>age = 25</code>, <code>city = \"Haifa\"</code>. צור:</p><ul><li><code>intro</code> — <code>\"Dana, 25, Haifa\"</code></li><li><code>label</code> — <code>\"Dana (25)\"</code></li><li><code>next_year</code> — <code>\"Dana: 26\"</code></li></ul><p>שים לב ש-<code>next_year</code> דורש חישוב בתוך ה-f-string עצמו. כתוב את כל השלושה בעזרת f-strings, בלי לשרשר מחרוזות ידנית.</p>",
  "hint": "בתוך f-string כל מה שבין <code>{}</code> מחושב כביטוי פייתון רגיל — אפשר לכתוב שם <code>age + 1</code> ישירות, בלי משתנה עזר.",
  "starter": "name = \"Dana\"\nage = 25\ncity = \"Haifa\"\n",
  "solution": "name = \"Dana\"\nage = 25\ncity = \"Haifa\"\n\nintro = f\"{name}, {age}, {city}\"\nlabel = f\"{name} ({age})\"\nnext_year = f\"{name}: {age + 1}\"   # ביטוי חשבוני בתוך הסוגריים\n",
  "explanation": "<p>f-string נבנית מ-<code>f</code> לפני המרכאות. כל <code>{...}</code> מוחלף בערך של הביטוי שבתוכו, ולכן <code>f\"{name}, {age}, {city}\"</code> מייצר <code>\"Dana, 25, Haifa\"</code>.</p><p>ב-<code>next_year</code> הביטוי <code>{age + 1}</code> מחושב לפני השרשור, ולכן מתקבל <code>26</code> ולא <code>25</code>. זה היתרון על פני שרשור ידני: אין צורך ב-<code>str()</code> ואין צורך במשתנה ביניים.</p>",
  "tests": [
   {
    "name": "הצגה עצמית",
    "code": "assert intro == \"Dana, 25, Haifa\""
   },
   {
    "name": "תווית קצרה",
    "code": "assert label == \"Dana (25)\""
   },
   {
    "name": "חישוב בתוך ה-f-string",
    "code": "assert next_year == \"Dana: 26\""
   },
   {
    "name": "התוצאות הן מחרוזות",
    "code": "assert isinstance(intro, str) and isinstance(label, str)"
   }
  ]
 },
 {
  "id": 22,
  "num": 22,
  "level": 1,
  "title": "עיצוב מספרים בתוך f-string",
  "diff": "easy",
  "points": 10,
  "tags": [
   "f-strings",
   "עיצוב",
   "עיגול"
  ],
  "desc": "<p>אחרי שם המשתנה בתוך הסוגריים אפשר לכתוב נקודתיים ומפרט עיצוב:</p><ul><li><code>{x:.2f}</code> — שתי ספרות אחרי הנקודה</li><li><code>{x:.0f}</code> — בלי ספרות אחרי הנקודה</li><li><code>{x:,.2f}</code> — עם פסיק כמפריד אלפים</li><li><code>{n:05d}</code> — מספר שלם בריפוד אפסים לרוחב 5</li></ul><p>נתונים <code>price = 1234.5678</code> ו-<code>serial = 42</code>. צור את המחרוזות:</p><ul><li><code>two_dec</code> — <code>\"1234.57\"</code></li><li><code>no_dec</code> — <code>\"1235\"</code></li><li><code>with_commas</code> — <code>\"1,234.57\"</code></li><li><code>padded</code> — <code>\"00042\"</code></li></ul>",
  "hint": "מפרט העיצוב מעגל בעצמו — אין צורך לקרוא ל-<code>round</code> לפני כן. התוצאה תמיד מחרוזת, גם כשמדובר במספר.",
  "starter": "price = 1234.5678\nserial = 42\n# צור כאן את two_dec, no_dec, with_commas, padded\n",
  "solution": "price = 1234.5678\nserial = 42\n\ntwo_dec = f\"{price:.2f}\"        # \"1234.57\" — מעגל אוטומטית\nno_dec = f\"{price:.0f}\"         # \"1235\"\nwith_commas = f\"{price:,.2f}\"   # \"1,234.57\" — פסיק כמפריד אלפים\npadded = f\"{serial:05d}\"        # \"00042\" — ריפוד אפסים לרוחב 5\n",
  "explanation": "<p>מפרט העיצוב (format spec) מגיע אחרי נקודתיים בתוך הסוגריים. האות בסוף קובעת את הסוג: <code>f</code> למספר עשרוני קבוע, <code>d</code> למספר שלם.</p><p>המספר שאחרי הנקודה הוא מספר הספרות אחרי הנקודה העשרונית, והעיגול מתבצע כחלק מהעיצוב. שים לב שהתוצאה היא <b>מחרוזת</b> — <code>f\"{price:.2f}\"</code> מחזיר <code>\"1234.57\"</code> ולא את המספר 1234.57.</p><p>לכן יש הפרדה חשובה: <code>round</code> משמש לחישוב, ומפרט העיצוב משמש לתצוגה. אין להשתמש במחרוזת מעוצבת בהמשך חישוב בלי להמיר אותה חזרה.</p>",
  "tests": [
   {
    "name": "שתי ספרות עשרוניות",
    "code": "assert two_dec == \"1234.57\""
   },
   {
    "name": "בלי ספרות עשרוניות",
    "code": "assert no_dec == \"1235\""
   },
   {
    "name": "מפריד אלפים",
    "code": "assert with_commas == \"1,234.57\""
   },
   {
    "name": "ריפוד אפסים",
    "code": "assert padded == \"00042\" and len(padded) == 5"
   },
   {
    "name": "התוצאה היא מחרוזת ולא מספר",
    "code": "assert isinstance(two_dec, str), \"עיצוב מחזיר מחרוזת\""
   }
  ]
 },
 {
  "id": 23,
  "num": 23,
  "level": 1,
  "title": "יישור טקסט לטבלה",
  "diff": "easy",
  "points": 10,
  "tags": [
   "מחרוזות",
   "עיצוב",
   "מתודות"
  ],
  "desc": "<p>כדי לסדר טקסט בעמודות משתמשים במתודות יישור:</p><ul><li><code>.ljust(width, fill)</code> — מיישר לשמאל ומרפד מימין</li><li><code>.rjust(width, fill)</code> — מיישר לימין ומרפד משמאל</li><li><code>.center(width, fill)</code> — ממרכז ומרפד משני הצדדים</li><li><code>.zfill(width)</code> — מרפד באפסים משמאל</li></ul><p>נתונים <code>item = \"Apple\"</code> ו-<code>qty = 7</code>. צור:</p><ul><li><code>cell</code> — <code>item</code> ברוחב 10, מיושר לשמאל, מרופד בנקודות (<code>\"Apple.....\"</code>)</li><li><code>num</code> — <code>qty</code> כמחרוזת ברוחב 3 מרופדת באפסים (<code>\"007\"</code>)</li><li><code>header</code> — <code>\"STOCK\"</code> ממורכז ברוחב 11 עם מקפים (<code>\"---STOCK---\"</code>)</li><li><code>row</code> — <code>cell</code> ואחריו <code>num</code> (<code>\"Apple.....007\"</code>)</li></ul>",
  "hint": "<code>zfill</code> עובדת רק על מחרוזות, ולכן צריך להמיר את המספר קודם. לשרשור שתי מחרוזות משתמשים ב-<code>+</code>.",
  "starter": "item = \"Apple\"\nqty = 7\n# צור כאן את cell, num, header, row\n",
  "solution": "item = \"Apple\"\nqty = 7\n\ncell = item.ljust(10, \".\")       # \"Apple.....\" — רוחב 10\nnum = str(qty).zfill(3)          # \"007\" — חייבים להמיר למחרוזת קודם\nheader = \"STOCK\".center(11, \"-\") # \"---STOCK---\"\n\nrow = cell + num                 # \"Apple.....007\"\n",
  "explanation": "<p>מתודות היישור מקבלות רוחב יעד ותו מילוי אופציונלי (ברירת המחדל היא רווח). אם המחרוזת כבר ארוכה מהרוחב המבוקש — היא מוחזרת כמות שהיא, בלי קיצוץ.</p><p>הרוחב הקבוע הוא מה שמאפשר לעמודות להתיישר זו מתחת לזו כשמדפיסים שורה אחרי שורה.</p><p><code>center</code> עם רוחב 11 ומחרוזת באורך 5 מחלקת 6 תווי מילוי לשני הצדדים. כשההפרש אי-זוגי, התו העודף נוסף בצד ימין.</p><p>אלטרנטיבה מודרנית: אותו יישור אפשרי גם בתוך f-string, למשל <code>f\"{item:.&lt;10}\"</code>.</p>",
  "tests": [
   {
    "name": "יישור לשמאל בריפוד נקודות",
    "code": "assert cell == \"Apple.....\" and len(cell) == 10"
   },
   {
    "name": "ריפוד אפסים",
    "code": "assert num == \"007\""
   },
   {
    "name": "כותרת ממורכזת",
    "code": "assert header == \"---STOCK---\" and len(header) == 11"
   },
   {
    "name": "השורה המלאה",
    "code": "assert row == \"Apple.....007\""
   },
   {
    "name": "אורך השורה המלאה",
    "code": "assert len(row) == 13 and row.endswith(\"007\")"
   }
  ]
 },
 {
  "id": 24,
  "num": 24,
  "level": 1,
  "title": "הפונקציה הראשונה שלך",
  "diff": "easy",
  "points": 10,
  "tags": [
   "פונקציות",
   "f-strings",
   "מחרוזות"
  ],
  "desc": "<p>עד עכשיו כתבנו קוד ששומר ערכים במשתנים. פונקציה מאפשרת לארוז קוד עם שם, לקבל קלט משתנה ולהחזיר תוצאה.</p><p>המבנה: <code>def name(params):</code> ואחריו גוף מוזח, ובסוף <code>return</code> שמחזיר את הערך.</p><p>כתוב פונקציה <code>greet(name)</code> שמקבלת שם ו<b>מחזירה</b> (לא מדפיסה!) את המחרוזת <code>\"שלום, &lt;name&gt;!\"</code>.</p><p><b>דוגמאות:</b></p><pre>greet(\"דנה\")   ->  \"שלום, דנה!\"\ngreet(\"Yossi\") ->  \"שלום, Yossi!\"</pre>",
  "hint": "ההבדל בין <code>print</code> ל-<code>return</code> קריטי: <code>print</code> מציגה למסך ומחזירה <code>None</code>, ואילו <code>return</code> מחזירה ערך שאפשר להשתמש בו הלאה.",
  "starter": "def greet(name):\n    # כתוב כאן\n    pass\n",
  "solution": "def greet(name):\n    \"\"\"מחזירה ברכה אישית.\"\"\"\n    return f\"שלום, {name}!\"\n",
  "explanation": "<p>פונקציה היא בלוק קוד עם שם ופרמטרים. הקריאה <code>greet(\"דנה\")</code> מפעילה את הגוף כאשר <code>name</code> מקבל את הערך <code>\"דנה\"</code>.</p><p>הטעות הנפוצה ביותר של מתחילים היא לכתוב <code>print(f\"שלום, {name}!\")</code> במקום <code>return</code>. הפלט על המסך נראה נכון, אבל הפונקציה מחזירה <code>None</code> ולכן <code>x = greet(\"דנה\")</code> ישים ב-<code>x</code> את <code>None</code>. כל הבדיקות בקורס בודקות ערך מוחזר, ולכן <code>return</code> הוא חובה.</p><p>אפשר, כמובן, גם להדפיס וגם להחזיר — אבל הפרדה בין חישוב לתצוגה היא הרגל טוב.</p>",
  "tests": [
   {
    "name": "שם בעברית",
    "code": "assert greet(\"דנה\") == \"שלום, דנה!\""
   },
   {
    "name": "שם באנגלית",
    "code": "assert greet(\"Yossi\") == \"שלום, Yossi!\""
   },
   {
    "name": "מחרוזת ריקה",
    "code": "assert greet(\"\") == \"שלום, !\", \"גם שם ריק צריך לעבוד בלי לקרוס\""
   },
   {
    "name": "הפונקציה מחזירה ולא רק מדפיסה",
    "code": "assert greet(\"A\") is not None, \"צריך return ולא print\""
   }
  ]
 },
 {
  "id": 25,
  "num": 25,
  "level": 1,
  "title": "פונקציה שמעצבת סכום כסף",
  "diff": "easy",
  "points": 10,
  "tags": [
   "פונקציות",
   "f-strings",
   "עיצוב"
  ],
  "desc": "<p>כתוב פונקציה <code>format_price(amount)</code> שמקבלת מספר ומחזירה אותו כמחרוזת עם בדיוק שתי ספרות אחרי הנקודה ועם פסיק כמפריד אלפים.</p><p><b>דוגמאות:</b></p><pre>format_price(1234.5)   ->  \"1,234.50\"\nformat_price(0)        ->  \"0.00\"\nformat_price(999.999)  ->  \"1,000.00\"\nformat_price(-5)       ->  \"-5.00\"</pre><p>שים לב שהעיצוב מעגל בעצמו: 999.999 הופך ל-1,000.00.</p>",
  "hint": "מפרט עיצוב אחד מספיק לשתי הדרישות יחד. סדר הרכיבים הוא קודם הפסיק ואז מספר הספרות.",
  "starter": "def format_price(amount):\n    # כתוב כאן\n    pass\n",
  "solution": "def format_price(amount):\n    \"\"\"מחזירה סכום מעוצב: מפריד אלפים ושתי ספרות עשרוניות.\"\"\"\n    return f\"{amount:,.2f}\"\n",
  "explanation": "<p>מפרט העיצוב <code>,.2f</code> מבצע שלושה דברים בבת אחת: מעגל לשתי ספרות, מוסיף אפסים אם חסרות ספרות, ומכניס פסיקים בין קבוצות של שלוש ספרות.</p><p>העיגול כאן מתרחש בזמן העיצוב, ולכן <code>999.999</code> מוצג כ-<code>1,000.00</code> — הפסיק נוסף אחרי העיגול, לא לפניו.</p><p>מספרים שליליים מטופלים אוטומטית: הסימן נשמר לפני הספרות. אם רוצים סימן מפורש גם לחיוביים אפשר לכתוב <code>{amount:+,.2f}</code>.</p><p>הפונקציה מקבלת גם <code>int</code> וגם <code>float</code> — מפרט <code>f</code> ממיר בעצמו.</p>",
  "tests": [
   {
    "name": "סכום עם אלפים",
    "code": "assert format_price(1234.5) == \"1,234.50\""
   },
   {
    "name": "אפס",
    "code": "assert format_price(0) == \"0.00\""
   },
   {
    "name": "עיגול שמוסיף ספרה",
    "code": "assert format_price(999.999) == \"1,000.00\""
   },
   {
    "name": "סכום שלילי",
    "code": "assert format_price(-5) == \"-5.00\""
   },
   {
    "name": "מיליון",
    "code": "assert format_price(1000000) == \"1,000,000.00\""
   }
  ]
 },
 {
  "id": 26,
  "num": 26,
  "level": 1,
  "title": "ממוצע מעוגל",
  "diff": "easy",
  "points": 10,
  "tags": [
   "פונקציות",
   "עיגול",
   "אריתמטיקה"
  ],
  "desc": "<p>כתוב פונקציה <code>average_score(a, b, c)</code> שמקבלת שלושה ציונים ומחזירה את הממוצע שלהם <b>כמספר</b> (לא כמחרוזת), מעוגל לשתי ספרות אחרי הנקודה.</p><p><b>דוגמאות:</b></p><pre>average_score(80, 92, 75)    ->  82.33\naverage_score(100, 100, 100) ->  100.0\naverage_score(0, 0, 1)       ->  0.33\naverage_score(-1, 0, 1)      ->  0.0</pre><p>שים לב: הפונקציה מחזירה <code>float</code>, ולכן חייבים <code>round</code> ולא f-string.</p>",
  "hint": "לחלוקה השתמש ב-<code>/</code> (חילוק רגיל) ולא ב-<code>//</code>. <code>round(x, 2)</code> מקבל שני ארגומנטים: המספר ומספר הספרות.",
  "starter": "def average_score(a, b, c):\n    # כתוב כאן\n    pass\n",
  "solution": "def average_score(a, b, c):\n    \"\"\"מחזירה את ממוצע שלושת הציונים, מעוגל לשתי ספרות.\"\"\"\n    return round((a + b + c) / 3, 2)\n",
  "explanation": "<p>שני חלקים: החישוב <code>(a + b + c) / 3</code> והעיגול <code>round(..., 2)</code>. הסוגריים הכרחיים — בלעדיהם רק <code>c</code> יחולק ב-3.</p><p>ההבדל מהתרגיל הקודם: כאן מחזירים <b>מספר</b> ולא מחרוזת. <code>round(82.333, 2)</code> מחזיר את ה-<code>float</code> 82.33, ואילו <code>f\"{82.333:.2f}\"</code> היה מחזיר את המחרוזת <code>\"82.33\"</code>. בחירת הטיפוס הנכון חשובה כי מספר אפשר להמשיך לחשב איתו.</p><p>שים לב ש-<code>round(100.0, 2)</code> מחזיר <code>100.0</code> ולא <code>100.00</code> — אפסים בסוף אינם חלק מהערך המספרי, רק מהתצוגה.</p>",
  "tests": [
   {
    "name": "ממוצע לא עגול",
    "code": "assert average_score(80, 92, 75) == 82.33"
   },
   {
    "name": "כל הציונים זהים",
    "code": "assert average_score(100, 100, 100) == 100.0"
   },
   {
    "name": "ממוצע קטן",
    "code": "assert average_score(0, 0, 1) == 0.33"
   },
   {
    "name": "ערכים שליליים מתקזזים",
    "code": "assert average_score(-1, 0, 1) == 0.0"
   },
   {
    "name": "התוצאה היא מספר ולא מחרוזת",
    "code": "assert isinstance(average_score(1, 2, 3), float), \"צריך להחזיר float\""
   }
  ]
 },
 {
  "id": 27,
  "num": 27,
  "level": 1,
  "title": "חישוב אחוזים כמחרוזת",
  "diff": "easy",
  "points": 10,
  "tags": [
   "פונקציות",
   "אחוזים",
   "f-strings",
   "עיגול"
  ],
  "desc": "<p>כתוב פונקציה <code>percent(part, whole)</code> שמחזירה את היחס בין שני המספרים כמחרוזת אחוזים עם ספרה אחת אחרי הנקודה וסימן אחוז בסוף.</p><p><b>דוגמאות:</b></p><pre>percent(1, 3)   ->  \"33.3%\"\npercent(1, 2)   ->  \"50.0%\"\npercent(0, 5)   ->  \"0.0%\"\npercent(3, 3)   ->  \"100.0%\"\npercent(5, 2)   ->  \"250.0%\"</pre><p>שים לב שגם 0 וגם יחס גדול מ-1 חייבים לעבוד.</p>",
  "hint": "היחס הוא <code>part / whole</code>, והכפלה ב-100 הופכת אותו לאחוזים. את סימן האחוז אפשר לכתוב פשוט כטקסט אחרי הסוגריים המסולסלים.",
  "starter": "def percent(part, whole):\n    # כתוב כאן\n    pass\n",
  "solution": "def percent(part, whole):\n    \"\"\"מחזירה את היחס באחוזים כמחרוזת, עם ספרה עשרונית אחת.\"\"\"\n    ratio = part / whole * 100\n    return f\"{ratio:.1f}%\"\n",
  "explanation": "<p>הפונקציה משלבת שלושה דברים שנלמדו: חילוק שמחזיר <code>float</code>, עיצוב עם <code>.1f</code>, וטקסט קבוע בתוך ה-f-string.</p><p>סימן האחוז נכתב כטקסט רגיל אחרי הסוגריים. אפשר גם להשתמש במפרט <code>%</code> המובנה — <code>f\"{part / whole:.1%}\"</code> — שמכפיל ב-100 ומוסיף את הסימן בעצמו. שים לב שאז <b>לא</b> מכפילים ב-100 ידנית, אחרת התוצאה תהיה גדולה פי 100.</p><p><code>percent(1, 3)</code> נותן 33.333... שמעוגל ל-33.3. מקרה שדורש תשומת לב הוא <code>whole = 0</code> — חילוק באפס יזרוק <code>ZeroDivisionError</code>. בקוד אמיתי היינו בודקים זאת לפני החילוק.</p>",
  "tests": [
   {
    "name": "שליש",
    "code": "assert percent(1, 3) == \"33.3%\""
   },
   {
    "name": "חצי",
    "code": "assert percent(1, 2) == \"50.0%\""
   },
   {
    "name": "אפס",
    "code": "assert percent(0, 5) == \"0.0%\", \"0 מתוך 5 הוא 0.0%\""
   },
   {
    "name": "שלם",
    "code": "assert percent(3, 3) == \"100.0%\""
   },
   {
    "name": "יחס גדול מ-100 אחוז",
    "code": "assert percent(5, 2) == \"250.0%\""
   }
  ]
 },
 {
  "id": 28,
  "num": 28,
  "level": 1,
  "title": "שורת חשבונית עם מע\"מ",
  "diff": "easy",
  "points": 10,
  "tags": [
   "פונקציות",
   "עיגול",
   "f-strings",
   "אחוזים"
  ],
  "desc": "<p>תרגיל מסכם לרמה הזו. כתוב פונקציה <code>price_summary(price, rate)</code> שמקבלת מחיר לפני מע\"מ ושיעור מע\"מ באחוזים, ומחזירה מחרוזת בפורמט:</p><pre>\"&lt;מחיר&gt; + &lt;מע\"מ&gt; = &lt;סה\"כ&gt;\"</pre><p>שלושת המספרים מוצגים עם בדיוק שתי ספרות אחרי הנקודה. סכום המע\"מ והסכום הכולל מעוגלים לשתי ספרות <b>לפני</b> החיבור, כמו בחשבונית אמיתית.</p><p><b>דוגמאות:</b></p><pre>price_summary(19.9, 17)  ->  \"19.90 + 3.38 = 23.28\"\nprice_summary(100, 17)   ->  \"100.00 + 17.00 = 117.00\"\nprice_summary(0, 17)     ->  \"0.00 + 0.00 = 0.00\"\nprice_summary(50, 0)     ->  \"50.00 + 0.00 = 50.00\"</pre>",
  "hint": "חשב את המע\"מ, עגל אותו עם <code>round(..., 2)</code>, ורק אז חבר אותו למחיר כדי לקבל את הסכום הכולל. את כל שלושת הערכים הרכב במחרוזת אחת עם מפרט <code>:.2f</code>.",
  "starter": "def price_summary(price, rate):\n    # כתוב כאן\n    pass\n",
  "solution": "def price_summary(price, rate):\n    \"\"\"מחזירה שורת חשבונית: מחיר + מע\"מ = סה\"כ, בשתי ספרות עשרוניות.\"\"\"\n    vat = round(price * rate / 100, 2)    # מעגלים לאגורות לפני החיבור\n    total = round(price + vat, 2)\n    return f\"{price:.2f} + {vat:.2f} = {total:.2f}\"\n",
  "explanation": "<p>התרגיל מחבר את כל הנושאים של הרמה: אריתמטיקה עם אחוזים, עיגול לצורך חישוב, ועיצוב לצורך תצוגה.</p><p>ההחלטה המהותית כאן היא <b>מתי</b> לעגל. עיגול המע\"מ לפני החיבור מבטיח שהשורה תסתדר חשבונאית: הסכום המוצג הוא באמת סכום שני הערכים המוצגים. אם היינו מעגלים רק בתצוגה, יכולנו לקבל שורה כמו <code>19.90 + 3.38 = 23.29</code> שנראית כמו טעות למרות שכל ערך בפני עצמו מעוגל נכון.</p><p>לכן הכלל המעשי: עגל בשלב החישוב כשהערך המעוגל הוא הערך הקובע, והשתמש במפרט העיצוב רק להצגה אחידה של מה שכבר חושב.</p>",
  "tests": [
   {
    "name": "מע\"מ על מחיר עשרוני",
    "code": "assert price_summary(19.9, 17) == \"19.90 + 3.38 = 23.28\""
   },
   {
    "name": "מחיר עגול",
    "code": "assert price_summary(100, 17) == \"100.00 + 17.00 = 117.00\""
   },
   {
    "name": "מחיר אפס",
    "code": "assert price_summary(0, 17) == \"0.00 + 0.00 = 0.00\", \"0 צריך להחזיר שורה תקינה\""
   },
   {
    "name": "שיעור מע\"מ אפס",
    "code": "assert price_summary(50, 0) == \"50.00 + 0.00 = 50.00\""
   },
   {
    "name": "סכום גדול",
    "code": "assert price_summary(1000, 17) == \"1000.00 + 170.00 = 1170.00\""
   }
  ]
 },
 {
  "id": 29,
  "num": 29,
  "level": 2,
  "title": "סימן המספר",
  "diff": "easy",
  "points": 15,
  "tags": [
   "תנאים",
   "פונקציות"
  ],
  "desc": "<p>מכאן והלאה כל תרגיל נכתב כ<b>פונקציה</b> שמחזירה ערך. במקום להדפיס תוצאה, הפונקציה\n מסיימת עם <code>return</code>, והבודק קורא לה עם כמה קלטים שונים.</p>\n <p>כתוב פונקציה <code>sign(n)</code> שמקבלת מספר ומחזירה מחרוזת:</p>\n <ul>\n   <li><code>\"חיובי\"</code> אם המספר גדול מאפס</li>\n   <li><code>\"שלילי\"</code> אם המספר קטן מאפס</li>\n   <li><code>\"אפס\"</code> אם המספר שווה לאפס</li>\n </ul>\n <p>דוגמה: <code>sign(5)</code> יחזיר <code>\"חיובי\"</code>, <code>sign(-2.5)</code> יחזיר\n <code>\"שלילי\"</code>, <code>sign(0)</code> יחזיר <code>\"אפס\"</code>.</p>",
  "hint": "שלושה מקרים זרים זה לזה — בדיוק המבנה של if / elif / else. שים לב: return מסיים את הפונקציה מיד.",
  "starter": "def sign(n):\n    # כתוב כאן\n    pass\n",
  "solution": "def sign(n):\n    if n > 0:\n        return \"חיובי\"\n    elif n < 0:\n        return \"שלילי\"\n    else:\n        return \"אפס\"\n",
  "explanation": "<p>שרשרת <code>if / elif / else</code> נבדקת מלמעלה למטה ועוצרת בתנאי הראשון שמתקיים.\n לכן כשהגענו ל-<code>elif n &lt; 0</code> אנחנו כבר יודעים בוודאות ש-<code>n &gt; 0</code> לא התקיים,\n ואין צורך לבדוק את זה שוב.</p>\n <p>ה-<code>else</code> תופס את כל מה שנשאר — כאן רק המקרה <code>n == 0</code>. אפשר היה לכתוב\n <code>elif n == 0</code>, אבל <code>else</code> מבטיח שהפונקציה תמיד מחזירה ערך ולא <code>None</code>.</p>\n <p><code>return</code> לא רק מחזיר ערך — הוא גם <b>מסיים</b> את הפונקציה, ולכן שאר הענפים לא ירוצו.</p>",
  "tests": [
   {
    "name": "מספר חיובי",
    "code": "assert sign(5) == 'חיובי', 'ציפינו חיובי'"
   },
   {
    "name": "מספר שלילי",
    "code": "assert sign(-2.5) == 'שלילי', 'ציפינו שלילי'"
   },
   {
    "name": "מקרה קצה: אפס",
    "code": "assert sign(0) == 'אפס', 'ציפינו אפס'"
   },
   {
    "name": "חיובי קטן מאוד",
    "code": "assert sign(0.001) == 'חיובי'"
   }
  ]
 },
 {
  "id": 30,
  "num": 30,
  "level": 2,
  "title": "ציון לאות",
  "diff": "easy",
  "points": 15,
  "tags": [
   "תנאים",
   "פונקציות"
  ],
  "desc": "<p>כתוב פונקציה <code>grade_letter(score)</code> שמקבלת ציון מספרי בין 0 ל-100\n ומחזירה את אות הציון לפי הטבלה:</p>\n <ul>\n   <li>90 ומעלה — <code>\"A\"</code></li>\n   <li>80 עד 89 — <code>\"B\"</code></li>\n   <li>70 עד 79 — <code>\"C\"</code></li>\n   <li>60 עד 69 — <code>\"D\"</code></li>\n   <li>מתחת ל-60 — <code>\"F\"</code></li>\n </ul>\n <p>דוגמה: <code>grade_letter(85)</code> יחזיר <code>\"B\"</code>, <code>grade_letter(59.5)</code>\n יחזיר <code>\"F\"</code>.</p>",
  "hint": "אם תבדוק את הסף הגבוה ביותר קודם, כל elif הבא כבר יודע שהציון קטן מהסף הקודם — ואז מספיק תנאי אחד בכל שורה.",
  "starter": "def grade_letter(score):\n    # כתוב כאן\n    pass\n",
  "solution": "def grade_letter(score):\n    if score >= 90:\n        return \"A\"\n    elif score >= 80:   # כאן כבר ידוע ש-score < 90\n        return \"B\"\n    elif score >= 70:\n        return \"C\"\n    elif score >= 60:\n        return \"D\"\n    else:\n        return \"F\"\n",
  "explanation": "<p>הטריק כאן הוא <b>סדר הבדיקות</b>. אם בודקים מהסף הגבוה לנמוך, כל <code>elif</code> מקבל\n בחינם את המידע שכל התנאים שמעליו נכשלו. לכן <code>score &gt;= 80</code> מספיק, ואין צורך לכתוב\n <code>80 &lt;= score &lt; 90</code>.</p>\n <p>אילו היינו מסדרים מהנמוך לגבוה, כל ציון מעל 60 היה נתפס מיד ב-<code>score &gt;= 60</code>\n והתשובה הייתה תמיד <code>\"D\"</code> — טעות קלאסית.</p>",
  "tests": [
   {
    "name": "ציון B",
    "code": "assert grade_letter(85) == 'B'"
   },
   {
    "name": "גבול תחתון של A",
    "code": "assert grade_letter(90) == 'A'"
   },
   {
    "name": "מקרה קצה: אפס",
    "code": "assert grade_letter(0) == 'F'"
   },
   {
    "name": "כל הטווחים",
    "code": "assert [grade_letter(s) for s in [100, 80, 79, 60, 59.5]] == ['A','B','C','D','F']"
   }
  ]
 },
 {
  "id": 31,
  "num": 31,
  "level": 2,
  "title": "מחיר כרטיס לפי גיל",
  "diff": "easy",
  "points": 15,
  "tags": [
   "תנאים",
   "פונקציות"
  ],
  "desc": "<p>מוזיאון גובה מחיר כרטיס לפי גיל המבקר:</p>\n <ul>\n   <li>מתחת לגיל 5 — כניסה חינם, <code>0</code></li>\n   <li>גיל 5 עד 17 (כולל) — <code>30</code></li>\n   <li>גיל 18 עד 64 (כולל) — <code>50</code></li>\n   <li>גיל 65 ומעלה — <code>25</code></li>\n </ul>\n <p>כתוב פונקציה <code>ticket_price(age)</code> שמחזירה את המחיר כמספר שלם.\n דוגמה: <code>ticket_price(10)</code> יחזיר <code>30</code>, <code>ticket_price(70)</code>\n יחזיר <code>25</code>.</p>",
  "hint": "סדר את הבדיקות מהגיל הנמוך לגבוה (או להפך) — כך כל תנאי צריך רק גבול אחד. שים לב שהמחיר לא עולה מונוטונית עם הגיל, אבל זה לא משנה לסדר הבדיקות.",
  "starter": "def ticket_price(age):\n    # כתוב כאן\n    pass\n",
  "solution": "def ticket_price(age):\n    if age < 5:\n        return 0\n    elif age < 18:\n        return 30\n    elif age < 65:\n        return 50\n    else:\n        return 25\n",
  "explanation": "<p>כל <code>elif</code> מגדיר רק את <b>הגבול העליון</b> של הטווח שלו, כי הגבול התחתון כבר\n מובטח על ידי התנאים שנכשלו לפניו. זה הופך שרשרת של ארבעה טווחים לארבע השוואות פשוטות.</p>\n <p>שים לב לגבולות: <code>age &lt; 18</code> תופס גם את גיל 17 אבל לא את 18 — בדיוק מה שהוגדר.\n שגיאות \"off by one\" בגבולות הן הבאג הנפוץ ביותר בתרגילים כאלה, ולכן הבדיקות בודקות דווקא\n את הערכים 5, 17, 18, 64 ו-65.</p>",
  "tests": [
   {
    "name": "ילד",
    "code": "assert ticket_price(10) == 30"
   },
   {
    "name": "מקרה קצה: תינוק",
    "code": "assert ticket_price(0) == 0"
   },
   {
    "name": "גבולות מדויקים",
    "code": "assert [ticket_price(a) for a in [4,5,17,18,64,65]] == [0,30,30,50,50,25]"
   },
   {
    "name": "קשיש",
    "code": "assert ticket_price(90) == 25"
   }
  ]
 },
 {
  "id": 32,
  "num": 32,
  "level": 2,
  "title": "מי נכנס למופע",
  "diff": "easy",
  "points": 15,
  "tags": [
   "תנאים",
   "אופרטורים לוגיים"
  ],
  "desc": "<p>הכניסה למופע מותרת אם מתקיים אחד משני אלה:</p>\n <ul>\n   <li>המבקר הוא VIP — ואז הוא נכנס תמיד</li>\n   <li>או שהמבקר בן 18 לפחות <b>וגם</b> יש לו כרטיס</li>\n </ul>\n <p>כתוב פונקציה <code>can_enter(age, has_ticket, is_vip)</code> שמחזירה <code>True</code>\n או <code>False</code>. שני הפרמטרים האחרונים הם ערכי אמת (<code>True</code>/<code>False</code>).</p>\n <p>דוגמה: <code>can_enter(20, True, False)</code> יחזיר <code>True</code>,\n <code>can_enter(15, True, False)</code> יחזיר <code>False</code>,\n <code>can_enter(15, False, True)</code> יחזיר <code>True</code>.</p>",
  "hint": "אפשר לכתוב את כל הכלל בשורת return אחת עם and, or וסוגריים. זכור: and קושר חזק יותר מ-or.",
  "starter": "def can_enter(age, has_ticket, is_vip):\n    # כתוב כאן\n    pass\n",
  "solution": "def can_enter(age, has_ticket, is_vip):\n    # הסוגריים לא הכרחיים (and קודם ל-or) אבל הופכים את הכוונה לברורה\n    return is_vip or (age >= 18 and has_ticket)\n",
  "explanation": "<p>ביטוי בוליאני הוא בעצמו ערך, ולכן אפשר להחזיר אותו ישירות. אין צורך ב-\n <code>if ...: return True else: return False</code> — זו כפילות מיותרת.</p>\n <p><b>סדר עדיפות:</b> ב-Python <code>not</code> חזק מ-<code>and</code>, ו-<code>and</code> חזק\n מ-<code>or</code>. לכן <code>is_vip or age &gt;= 18 and has_ticket</code> נקרא בדיוק כמו\n <code>is_vip or (age &gt;= 18 and has_ticket)</code>. הסוגריים לא משנים את התוצאה, אבל הם\n מתעדים את הכוונה וחוסכים למי שקורא את הקוד את הצורך לזכור את הטבלה.</p>\n <p><b>הערכה עצלה (short-circuit):</b> אם <code>is_vip</code> הוא <code>True</code>, Python\n כלל לא מחשב את הצד הימני של ה-<code>or</code>.</p>",
  "tests": [
   {
    "name": "בוגר עם כרטיס",
    "code": "assert can_enter(20, True, False) == True"
   },
   {
    "name": "קטין ללא VIP",
    "code": "assert can_enter(15, True, False) == False"
   },
   {
    "name": "מקרה קצה: קטין שהוא VIP",
    "code": "assert can_enter(15, False, True) == True"
   },
   {
    "name": "בוגר בלי כרטיס",
    "code": "assert can_enter(30, False, False) == False"
   }
  ]
 },
 {
  "id": 33,
  "num": 33,
  "level": 2,
  "title": "שנה מעוברת",
  "diff": "easy",
  "points": 15,
  "tags": [
   "תנאים",
   "אופרטורים לוגיים"
  ],
  "desc": "<p>שנה בלוח הגרגוריאני היא מעוברת אם היא מתחלקת ב-4, <b>אבל לא</b> אם היא מתחלקת ב-100 —\n <b>אלא אם כן</b> היא מתחלקת ב-400.</p>\n <p>כתוב פונקציה <code>is_leap(year)</code> שמחזירה <code>True</code> אם השנה מעוברת,\n אחרת <code>False</code>.</p>\n <p>דוגמה: <code>is_leap(2024)</code> יחזיר <code>True</code>, <code>is_leap(1900)</code>\n יחזיר <code>False</code> (מתחלקת ב-100 אך לא ב-400), <code>is_leap(2000)</code> יחזיר\n <code>True</code> (מתחלקת ב-400).</p>",
  "hint": "תרגם כל חלק במשפט לתנאי: 'מתחלק ב-4' הוא year % 4 == 0. 'אבל לא' הוא and not. 'אלא אם כן' הוא or נוסף מסביב להכל.",
  "starter": "def is_leap(year):\n    # כתוב כאן\n    pass\n",
  "solution": "def is_leap(year):\n    return (year % 4 == 0 and year % 100 != 0) or year % 400 == 0\n",
  "explanation": "<p>הכלל בעברית מכיל שלוש שכבות, וכל שכבה מתורגמת לאופרטור לוגי אחד:</p>\n <ul>\n   <li>\"מתחלקת ב-4\" → <code>year % 4 == 0</code></li>\n   <li>\"אבל לא ב-100\" → <code>and year % 100 != 0</code></li>\n   <li>\"אלא אם כן ב-400\" → <code>or year % 400 == 0</code> שעוקף את כל מה שלפניו</li>\n </ul>\n <p>הסוגריים כאן <b>מיותרים טכנית</b> — <code>and</code> קודם ל-<code>or</code> ממילא — אבל הם\n מבהירים שה-<code>or</code> הוא \"דלת אחורית\" שגוברת על שני התנאים הראשונים יחד.</p>\n <p>שים לב ש-<code>%</code> על מספר שלילי ב-Python מחזיר תמיד ערך באותו סימן של המחלק, ולכן\n הנוסחה עובדת גם לשנים שליליות (לפני הספירה): <code>is_leap(-4)</code> מחזירה <code>True</code>.</p>",
  "tests": [
   {
    "name": "שנה מעוברת רגילה",
    "code": "assert is_leap(2024) == True"
   },
   {
    "name": "שנה רגילה",
    "code": "assert is_leap(2023) == False"
   },
   {
    "name": "מקרה קצה: כפולת 100",
    "code": "assert is_leap(1900) == False and is_leap(2000) == True"
   },
   {
    "name": "טווח שלם",
    "code": "assert [y for y in range(1896, 1910) if is_leap(y)] == [1896, 1904, 1908]"
   }
  ]
 },
 {
  "id": 34,
  "num": 34,
  "level": 2,
  "title": "סכום עד n",
  "diff": "easy",
  "points": 15,
  "tags": [
   "לולאות",
   "range"
  ],
  "desc": "<p>כתוב פונקציה <code>sum_to(n)</code> שמחזירה את סכום כל המספרים השלמים מ-1 עד\n <code>n</code> (כולל), בעזרת לולאת <code>for</code>.</p>\n <p>אם <code>n</code> קטן מ-1, הסכום הוא <code>0</code>.</p>\n <p>דוגמה: <code>sum_to(5)</code> יחזיר <code>15</code> כי\n <code>1+2+3+4+5 = 15</code>. <code>sum_to(0)</code> יחזיר <code>0</code>.</p>",
  "hint": "התחל ממשתנה צובר בערך 0 לפני הלולאה, והוסף לו בכל סיבוב. range(1, n+1) נותן בדיוק את המספרים 1 עד n.",
  "starter": "def sum_to(n):\n    # כתוב כאן\n    pass\n",
  "solution": "def sum_to(n):\n    total = 0\n    for i in range(1, n + 1):   # n+1 כי range לא כולל את הקצה העליון\n        total += i\n    return total\n",
  "explanation": "<p>זו <b>תבנית הצבירה</b> הבסיסית: מאתחלים משתנה לפני הלולאה, מעדכנים אותו בכל סיבוב,\n ומחזירים אותו אחריה. חשוב שהאתחול יהיה <b>מחוץ</b> ללולאה — אחרת הוא היה מתאפס בכל סיבוב.</p>\n <p><code>range(1, n+1)</code> מייצר 1, 2, ..., n. ה-<code>+1</code> נדרש כי הקצה העליון של\n <code>range</code> לעולם אינו נכלל.</p>\n <p>כאשר <code>n &lt;= 0</code> הטווח <code>range(1, n+1)</code> ריק, הלולאה לא רצה אפילו פעם אחת,\n ו-<code>total</code> נשאר 0 — כלומר מקרה הקצה מטופל מעצמו בלי <code>if</code> מיוחד.</p>",
  "tests": [
   {
    "name": "סכום עד 5",
    "code": "assert sum_to(5) == 15"
   },
   {
    "name": "מקרה קצה: אפס",
    "code": "assert sum_to(0) == 0 and sum_to(-4) == 0"
   },
   {
    "name": "מספר יחיד",
    "code": "assert sum_to(1) == 1"
   },
   {
    "name": "מספר גדול",
    "code": "assert sum_to(100) == 5050"
   }
  ]
 },
 {
  "id": 35,
  "num": 35,
  "level": 2,
  "title": "ספירה לאחור",
  "diff": "easy",
  "points": 15,
  "tags": [
   "לולאות",
   "range"
  ],
  "desc": "<p>ל-<code>range</code> יש שלושה פרמטרים: <code>range(start, stop, step)</code>.\n הפרמטר השלישי הוא הצעד, והוא יכול להיות <b>שלילי</b>.</p>\n <p>כתוב פונקציה <code>countdown(n)</code> שמחזירה <b>רשימה</b> של המספרים מ-<code>n</code>\n ועד 1 בסדר יורד. אם <code>n</code> קטן מ-1 — החזר רשימה ריקה.</p>\n <p>דוגמה: <code>countdown(5)</code> יחזיר <code>[5, 4, 3, 2, 1]</code>,\n <code>countdown(0)</code> יחזיר <code>[]</code>.</p>",
  "hint": "range(n, 0, -1) יורד מ-n עד 1: ה-stop הוא 0 והוא לא נכלל. אסוף את הערכים לרשימה עם append.",
  "starter": "def countdown(n):\n    # כתוב כאן\n    pass\n",
  "solution": "def countdown(n):\n    result = []\n    for i in range(n, 0, -1):   # צעד -1: יורד מ-n עד 1 (0 לא נכלל)\n        result.append(i)\n    return result\n",
  "explanation": "<p>עם צעד שלילי <code>range</code> יורד, והכלל נשאר זהה: ה-<code>stop</code> אינו נכלל.\n לכן כדי לעצור על 1 כותבים <code>stop=0</code>.</p>\n <p>אם <code>n &lt;= 0</code>, הטווח ריק מיד — <code>range</code> עם צעד שלילי מייצר ערכים רק כל\n עוד <code>start &gt; stop</code>. לכן <code>countdown(0)</code> מחזיר רשימה ריקה בלי טיפול מיוחד.</p>\n <p>אפשר לכתוב את אותו הדבר בשורה אחת: <code>list(range(n, 0, -1))</code>, אבל בניית הרשימה\n בלולאה היא התבנית שתשמש אותך כשהערכים יהיו מחושבים ולא סתם מועתקים.</p>",
  "tests": [
   {
    "name": "ספירה מ-5",
    "code": "assert countdown(5) == [5, 4, 3, 2, 1]"
   },
   {
    "name": "מקרה קצה: אפס",
    "code": "assert countdown(0) == [] and countdown(-3) == []"
   },
   {
    "name": "ערך יחיד",
    "code": "assert countdown(1) == [1]"
   },
   {
    "name": "אורך נכון",
    "code": "assert len(countdown(50)) == 50 and countdown(50)[0] == 50"
   }
  ]
 },
 {
  "id": 36,
  "num": 36,
  "level": 2,
  "title": "סכום כפולות",
  "diff": "easy",
  "points": 15,
  "tags": [
   "לולאות",
   "range"
  ],
  "desc": "<p>כתוב פונקציה <code>sum_multiples(limit, k)</code> שמחזירה את סכום כל הכפולות החיוביות\n של <code>k</code> שהן <b>קטנות ממש</b> מ-<code>limit</code>.</p>\n <p>הנח ש-<code>k</code> חיובי. אם אין כפולות כאלה — החזר <code>0</code>.</p>\n <p>דוגמה: <code>sum_multiples(10, 3)</code> יחזיר <code>18</code> כי הכפולות הן\n <code>3 + 6 + 9</code>. <code>sum_multiples(3, 3)</code> יחזיר <code>0</code> כי 3 אינו קטן\n ממש מ-3.</p>",
  "hint": "אפשר לעבור על כל המספרים ולבדוק חלוקה, אבל יעיל ויפה יותר לקפוץ ישר בצעדים של k: range(k, limit, k).",
  "starter": "def sum_multiples(limit, k):\n    # כתוב כאן\n    pass\n",
  "solution": "def sum_multiples(limit, k):\n    total = 0\n    for m in range(k, limit, k):   # הצעד k מדלג ישר מכפולה לכפולה\n        total += m\n    return total\n",
  "explanation": "<p>במקום לעבור על כל המספרים מ-1 עד <code>limit</code> ולבדוק <code>m % k == 0</code>,\n אנחנו משתמשים בפרמטר השלישי של <code>range</code> כדי לייצר <b>רק</b> את הכפולות.\n זה חוסך את רוב האיטרציות: מ-<code>limit</code> סיבובים ל-<code>limit/k</code> סיבובים.</p>\n <p>ה-<code>stop</code> הוא <code>limit</code> עצמו, ומכיוון ש-<code>range</code> לא כולל את הקצה,\n הדרישה \"קטן ממש מ-limit\" מתקיימת אוטומטית.</p>\n <p>אם <code>k &gt;= limit</code> הטווח ריק והפונקציה מחזירה 0 — בלי בדיקה מיוחדת.</p>",
  "tests": [
   {
    "name": "כפולות 3 מתחת ל-10",
    "code": "assert sum_multiples(10, 3) == 18"
   },
   {
    "name": "מקרה קצה: אין כפולות",
    "code": "assert sum_multiples(3, 3) == 0 and sum_multiples(1, 5) == 0"
   },
   {
    "name": "כפולות 1",
    "code": "assert sum_multiples(5, 1) == 10"
   },
   {
    "name": "טווח גדול",
    "code": "assert sum_multiples(1000, 5) == 99500"
   }
  ]
 },
 {
  "id": 37,
  "num": 37,
  "level": 2,
  "title": "כמה ספרות במספר",
  "diff": "easy",
  "points": 15,
  "tags": [
   "לולאות",
   "while"
  ],
  "desc": "<p>לולאת <code>while</code> רצה כל עוד תנאי מתקיים, ומתאימה למצבים שבהם מספר הסיבובים\n אינו ידוע מראש.</p>\n <p>כתוב פונקציה <code>count_digits(n)</code> שמחזירה את מספר הספרות של מספר שלם,\n בלי להמיר אותו למחרוזת. סימן מינוס אינו נחשב ספרה.</p>\n <p>דוגמה: <code>count_digits(4071)</code> יחזיר <code>4</code>,\n <code>count_digits(0)</code> יחזיר <code>1</code>, <code>count_digits(-25)</code>\n יחזיר <code>2</code>.</p>",
  "hint": "חלוקה שלמה ב-10 (האופרטור //) מורידה ספרה אחת בכל פעם. עצור כשהמספר מגיע ל-0, וזכור שהמספר 0 עצמו הוא מקרה מיוחד.",
  "starter": "def count_digits(n):\n    # כתוב כאן\n    pass\n",
  "solution": "def count_digits(n):\n    n = abs(n)      # המינוס אינו ספרה\n    if n == 0:\n        return 1    # מקרה מיוחד: הלולאה לא הייתה רצה אפילו פעם אחת\n    count = 0\n    while n > 0:\n        n = n // 10   # חלוקה שלמה מורידה את הספרה הימנית\n        count += 1\n    return count\n",
  "explanation": "<p>כל חלוקה שלמה ב-10 \"מקצצת\" ספרה אחת מימין: 4071 → 407 → 40 → 4 → 0.\n מספר הקיצוצים עד שמגיעים ל-0 הוא בדיוק מספר הספרות.</p>\n <p>שלושת המרכיבים של כל <code>while</code> תקין מופיעים כאן: <b>אתחול</b>\n (<code>count = 0</code>), <b>תנאי</b> (<code>n &gt; 0</code>) ו<b>קידום</b> שמקרב את המצב לסיום\n (<code>n = n // 10</code>). אם שוכחים את הקידום — הלולאה אינסופית.</p>\n <p><code>n == 0</code> חייב טיפול נפרד: התנאי <code>n &gt; 0</code> נכשל מיד, הלולאה לא רצה,\n והתשובה הייתה יוצאת 0 במקום 1.</p>",
  "tests": [
   {
    "name": "ארבע ספרות",
    "code": "assert count_digits(4071) == 4"
   },
   {
    "name": "מקרה קצה: אפס",
    "code": "assert count_digits(0) == 1"
   },
   {
    "name": "מספר שלילי",
    "code": "assert count_digits(-25) == 2"
   },
   {
    "name": "ספרה אחת ומספר גדול",
    "code": "assert count_digits(7) == 1 and count_digits(1000000) == 7"
   }
  ]
 },
 {
  "id": 38,
  "num": 38,
  "level": 2,
  "title": "צעדי סדרת קולאץ",
  "diff": "easy",
  "points": 15,
  "tags": [
   "לולאות",
   "while"
  ],
  "desc": "<p>סדרת קולאץ מוגדרת כך: מתחילים ממספר שלם חיובי <code>n</code>. אם הוא זוגי — מחלקים\n אותו ב-2; אם הוא אי-זוגי — מכפילים ב-3 ומוסיפים 1. חוזרים עד שמגיעים ל-1.</p>\n <p>כתוב פונקציה <code>collatz_steps(n)</code> שמחזירה כמה צעדים נדרשים כדי להגיע מ-<code>n</code>\n ל-1.</p>\n <p>דוגמה: <code>collatz_steps(6)</code> יחזיר <code>8</code> כי המסלול הוא\n <code>6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1</code> — שמונה צעדים.\n <code>collatz_steps(1)</code> יחזיר <code>0</code>.</p>",
  "hint": "לולאת while שרצה כל עוד n שונה מ-1, ובתוכה if/else שמעדכן את n. ספור כל עדכון. השתמש ב-// כדי לשמור על מספר שלם.",
  "starter": "def collatz_steps(n):\n    # כתוב כאן\n    pass\n",
  "solution": "def collatz_steps(n):\n    steps = 0\n    while n != 1:\n        if n % 2 == 0:\n            n = n // 2\n        else:\n            n = 3 * n + 1\n        steps += 1\n    return steps\n",
  "explanation": "<p>זו דוגמה קלאסית ללולאה שמספר הסיבובים שלה <b>לא ידוע מראש</b> — אי אפשר לכתוב אותה\n עם <code>for</code> ו-<code>range</code>, כי המסלול תלוי בערכים שמתקבלים תוך כדי ריצה.</p>\n <p>שים לב לשימוש ב-<code>//</code> ולא ב-<code>/</code>: החלוקה הרגילה מחזירה ב-Python 3 מספר\n עשרוני (<code>6/2</code> הוא <code>3.0</code>), וההשוואה <code>n != 1</code> עדיין הייתה עובדת,\n אבל <code>n % 2</code> על float פחות בטוח. חלוקה שלמה משאירה אותנו בעולם השלמים.</p>\n <p>עבור <code>n = 1</code> התנאי נכשל מיד, הלולאה לא רצה, והתשובה 0 — נכונה.</p>",
  "tests": [
   {
    "name": "המסלול של 6",
    "code": "assert collatz_steps(6) == 8"
   },
   {
    "name": "מקרה קצה: מתחילים ב-1",
    "code": "assert collatz_steps(1) == 0"
   },
   {
    "name": "חזקה של 2",
    "code": "assert collatz_steps(16) == 4"
   },
   {
    "name": "מספר ארוך",
    "code": "assert collatz_steps(27) == 111"
   }
  ]
 },
 {
  "id": 39,
  "num": 39,
  "level": 2,
  "title": "המיקום הראשון שחורג",
  "diff": "easy",
  "points": 15,
  "tags": [
   "לולאות",
   "break"
  ],
  "desc": "<p>הפקודה <code>break</code> מפסיקה לולאה מיד, בלי לסיים את שאר הסיבובים.</p>\n <p>כתוב פונקציה <code>first_index_above(nums, t)</code> שמחזירה את <b>המיקום</b> (אינדקס,\n החל מ-0) של האיבר הראשון ברשימה שגדול ממש מ-<code>t</code>. אם אין איבר כזה — החזר\n <code>-1</code>.</p>\n <p>דוגמה: <code>first_index_above([3, 7, 2, 9], 5)</code> יחזיר <code>1</code>\n (האיבר 7). <code>first_index_above([1, 2], 10)</code> יחזיר <code>-1</code>.</p>",
  "hint": "עבור על האינדקסים עם range(len(nums)). ברגע שמצאת — אין טעם להמשיך. אפשר לצאת עם break ואפשר פשוט להחזיר את התשובה מיד.",
  "starter": "def first_index_above(nums, t):\n    # כתוב כאן\n    pass\n",
  "solution": "def first_index_above(nums, t):\n    found = -1\n    for i in range(len(nums)):\n        if nums[i] > t:\n            found = i\n            break        # מצאנו את הראשון — אין טעם להמשיך לסרוק\n    return found\n",
  "explanation": "<p>החיפוש הוא \"עצור בהצלחה הראשונה\": ברגע שנמצא איבר מתאים, כל שאר הרשימה כבר לא רלוונטית.\n <code>break</code> יוצא מהלולאה מיד ומונע עבודה מיותרת — על רשימה ארוכה זה ההבדל בין\n בדיקה אחת לבין מיליון.</p>\n <p>אתחלנו <code>found = -1</code> לפני הלולאה. אם ה-<code>break</code> לעולם לא מתרחש,\n הערך נשאר <code>-1</code> וזו בדיוק התשובה הנדרשת.</p>\n <p>אפשר גם לכתוב <code>return i</code> בתוך הלולאה ו-<code>return -1</code> אחריה — קצר יותר,\n וגם שם ה-<code>return</code> ממלא את תפקיד ה-<code>break</code>.</p>",
  "tests": [
   {
    "name": "נמצא באמצע",
    "code": "assert first_index_above([3, 7, 2, 9], 5) == 1"
   },
   {
    "name": "לא נמצא",
    "code": "assert first_index_above([1, 2], 10) == -1"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert first_index_above([], 0) == -1"
   },
   {
    "name": "האיבר הראשון מתאים",
    "code": "assert first_index_above([100, 1, 1], 5) == 0"
   }
  ]
 },
 {
  "id": 40,
  "num": 40,
  "level": 2,
  "title": "לדלג על השליליים",
  "diff": "easy",
  "points": 15,
  "tags": [
   "לולאות",
   "continue"
  ],
  "desc": "<p>הפקודה <code>continue</code> מדלגת לסיבוב הבא של הלולאה בלי להריץ את שאר הגוף.</p>\n <p>כתוב פונקציה <code>sum_positive_evens(nums)</code> שמחזירה את סכום כל האיברים ברשימה\n שהם גם חיוביים (גדולים מ-0) וגם זוגיים. השתמש ב-<code>continue</code> כדי לדלג על איברים\n שאינם מתאימים.</p>\n <p>דוגמה: <code>sum_positive_evens([4, -2, 7, 10, 0])</code> יחזיר <code>14</code>\n (רק 4 ו-10). על רשימה ריקה החזר <code>0</code>.</p>",
  "hint": "בתוך הלולאה בדוק תחילה את מקרי הפסילה ודלג עליהם עם continue. מה שנשאר אחרי כל הדילוגים — נצבר.",
  "starter": "def sum_positive_evens(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def sum_positive_evens(nums):\n    total = 0\n    for x in nums:\n        if x <= 0:\n            continue      # פוסלים לא-חיוביים\n        if x % 2 != 0:\n            continue      # פוסלים אי-זוגיים\n        total += x\n    return total\n",
  "explanation": "<p>התבנית הזו נקראת <b>guard clause</b>: במקום לעטוף את הפעולה בתוך <code>if</code> מקונן\n עמוק, פוסלים מוקדם כל מקרה שלא מעניין ומדלגים הלאה. הקוד נשאר שטוח וקל לקריאה, וקל להוסיף\n עוד תנאי פסילה בלי להזיז הזחות.</p>\n <p>אותה תוצאה אפשר להשיג עם <code>if x &gt; 0 and x % 2 == 0: total += x</code>.\n שתי הגרסאות נכונות; <code>continue</code> מנצח כשיש הרבה תנאי פסילה או כשכל תנאי דורש הסבר.</p>\n <p>שים לב ש-0 נפסל למרות שהוא זוגי — הוא אינו חיובי, ולכן ה-<code>continue</code>\n הראשון תופס אותו והבדיקה השנייה כלל לא מגיעה אליו.</p>",
  "tests": [
   {
    "name": "רשימה מעורבת",
    "code": "assert sum_positive_evens([4, -2, 7, 10, 0]) == 14"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert sum_positive_evens([]) == 0"
   },
   {
    "name": "אין מתאימים",
    "code": "assert sum_positive_evens([-4, -6, 3, 0]) == 0"
   },
   {
    "name": "הכל מתאים",
    "code": "assert sum_positive_evens([2, 4, 6]) == 12"
   }
  ]
 },
 {
  "id": 41,
  "num": 41,
  "level": 2,
  "title": "כמה זוגות מסתכמים ל-target",
  "diff": "easy",
  "points": 15,
  "tags": [
   "לולאות",
   "לולאות מקוננות"
  ],
  "desc": "<p>לולאה מקוננת היא לולאה בתוך לולאה: על כל סיבוב של החיצונית, הפנימית רצה במלואה.</p>\n <p>כתוב פונקציה <code>count_pairs(nums, target)</code> שמחזירה כמה <b>זוגות שונים של\n מיקומים</b> <code>(i, j)</code> עם <code>i &lt; j</code> מקיימים\n <code>nums[i] + nums[j] == target</code>.</p>\n <p>דוגמה: <code>count_pairs([1, 2, 3, 4], 5)</code> יחזיר <code>2</code> — הזוגות\n <code>(1,4)</code> ו-<code>(2,3)</code>. <code>count_pairs([2, 2, 2], 4)</code> יחזיר\n <code>3</code>, כי כל שני מיקומים מתוך שלושה מסתכמים ל-4.</p>",
  "hint": "לולאה חיצונית על i ולולאה פנימית על j. כדי לא לספור זוג פעמיים ולא לצרף איבר לעצמו, התחל את הפנימית מ-i+1.",
  "starter": "def count_pairs(nums, target):\n    # כתוב כאן\n    pass\n",
  "solution": "def count_pairs(nums, target):\n    count = 0\n    n = len(nums)\n    for i in range(n):\n        for j in range(i + 1, n):   # מתחילים מ-i+1: כל זוג נספר בדיוק פעם אחת\n            if nums[i] + nums[j] == target:\n                count += 1\n    return count\n",
  "explanation": "<p>הרעיון המרכזי הוא <code>range(i + 1, n)</code> בלולאה הפנימית. אילו היינו מתחילים מ-0,\n היינו סופרים גם <code>(1,0)</code> וגם <code>(0,1)</code> — כפילות — וגם זוגות של איבר עם עצמו.\n ההתחלה מ-<code>i+1</code> מבטיחה בדיוק את התנאי <code>i &lt; j</code>.</p>\n <p><b>סיבוכיות:</b> מספר הזוגות הוא <code>n·(n-1)/2</code>, כלומר סדר גודל של\n <code>O(n²)</code>. לרשימה של 1000 איברים זה כחצי מיליון בדיקות — סביר, אבל למיליון איברים\n כבר לא. בהמשך הקורס נראה איך פותרים את אותה בעיה ב-<code>O(n)</code> עם מילון.</p>\n <p>המשתנה <code>count</code> הוא צובר: הוא חייב להיות מאותחל לפני <b>שתי</b> הלולאות.</p>",
  "tests": [
   {
    "name": "שני זוגות",
    "code": "assert count_pairs([1, 2, 3, 4], 5) == 2"
   },
   {
    "name": "כפילויות",
    "code": "assert count_pairs([2, 2, 2], 4) == 3"
   },
   {
    "name": "מקרה קצה: רשימה ריקה או יחידה",
    "code": "assert count_pairs([], 5) == 0 and count_pairs([5], 5) == 0"
   },
   {
    "name": "שליליים",
    "code": "assert count_pairs([-1, 1, 0, 0], 0) == 2"
   }
  ]
 },
 {
  "id": 42,
  "num": 42,
  "level": 2,
  "title": "מקסימום בלי max",
  "diff": "easy",
  "points": 15,
  "tags": [
   "לולאות",
   "צבירה"
  ],
  "desc": "<p>כתוב פונקציה <code>max_value(nums)</code> שמחזירה את האיבר הגדול ביותר ברשימה,\n <b>בלי להשתמש</b> בפונקציות <code>max</code> או <code>sorted</code>.</p>\n <p>אם הרשימה ריקה — החזר <code>None</code>.</p>\n <p>דוגמה: <code>max_value([3, 9, 2])</code> יחזיר <code>9</code>,\n <code>max_value([-5, -2, -9])</code> יחזיר <code>-2</code>,\n <code>max_value([])</code> יחזיר <code>None</code>.</p>",
  "hint": "אל תאתחל את המקסימום ל-0 — זה נשבר על רשימה של שליליים. אתחל אותו לאיבר הראשון, ועבור על השאר.",
  "starter": "def max_value(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def max_value(nums):\n    if not nums:\n        return None\n    best = nums[0]          # אתחול לאיבר קיים, לא ל-0\n    for x in nums[1:]:\n        if x > best:\n            best = x\n    return best\n",
  "explanation": "<p>זו <b>צבירה של ערך קיצוני</b>: משתנה אחד שומר את \"הטוב ביותר עד כה\", ומתעדכן רק כשנמצא\n מועמד טוב יותר. בסוף המעבר הוא בהכרח מחזיק את המקסימום, כי כל איבר הושווה אליו.</p>\n <p><b>הבאג הנפוץ</b> הוא אתחול <code>best = 0</code>. על הרשימה <code>[-5, -2, -9]</code> אף\n איבר לא גדול מ-0, והפונקציה הייתה מחזירה 0 — ערך שכלל לא נמצא ברשימה. אתחול לאיבר הראשון\n פותר את זה לחלוטין.</p>\n <p>הרשימה הריקה חייבת בדיקה נפרדת, כי אין ממה לאתחל. <code>not nums</code> הוא הניב המקובל\n ב-Python ל\"הרשימה ריקה\".</p>",
  "tests": [
   {
    "name": "רשימה רגילה",
    "code": "assert max_value([3, 9, 2]) == 9"
   },
   {
    "name": "רק שליליים",
    "code": "assert max_value([-5, -2, -9]) == -2"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert max_value([]) is None and max_value([0]) == 0"
   },
   {
    "name": "איבר יחיד וכפילויות",
    "code": "assert max_value([7]) == 7 and max_value([4, 4, 4]) == 4"
   }
  ]
 },
 {
  "id": 43,
  "num": 43,
  "level": 2,
  "title": "רשימת ריבועים",
  "diff": "easy",
  "points": 15,
  "tags": [
   "לולאות",
   "רשימות"
  ],
  "desc": "<p>כתוב פונקציה <code>squares(n)</code> שמחזירה רשימה של הריבועים של המספרים\n <code>1</code> עד <code>n</code>, בבנייה הדרגתית בתוך לולאה.</p>\n <p>אם <code>n</code> קטן מ-1 — החזר רשימה ריקה.</p>\n <p>דוגמה: <code>squares(4)</code> יחזיר <code>[1, 4, 9, 16]</code>,\n <code>squares(0)</code> יחזיר <code>[]</code>.</p>",
  "hint": "התחל מרשימה ריקה לפני הלולאה, ובכל סיבוב הוסף לה ערך אחד עם append. מה מקבלים אם מאתחלים את הרשימה בתוך הלולאה?",
  "starter": "def squares(n):\n    # כתוב כאן\n    pass\n",
  "solution": "def squares(n):\n    result = []              # האתחול חייב להיות מחוץ ללולאה\n    for i in range(1, n + 1):\n        result.append(i * i)\n    return result\n",
  "explanation": "<p><b>בניית רשימה בלולאה</b> היא אחת התבניות השימושיות ביותר בתכנות: מתחילים מרשימה ריקה,\n ובכל סיבוב מוסיפים בדיוק פריט אחד. אורך התוצאה שווה למספר הסיבובים.</p>\n <p>אם היינו כותבים <code>result = []</code> <b>בתוך</b> הלולאה, הרשימה הייתה מתאפסת בכל סיבוב\n ובסוף היה נשאר בה איבר אחד בלבד — טעות שקל לעשות וקשה לראות.</p>\n <p>ב-Python אפשר לקצר את זה ל-list comprehension (הבנת רשימה):\n <code>[i * i for i in range(1, n + 1)]</code>. נלמד את התחביר הזה לעומק בהמשך, אבל חשוב\n להבין קודם את הלולאה שהוא מקצר.</p>",
  "tests": [
   {
    "name": "ארבעה ריבועים",
    "code": "assert squares(4) == [1, 4, 9, 16]"
   },
   {
    "name": "מקרה קצה: אפס",
    "code": "assert squares(0) == [] and squares(-2) == []"
   },
   {
    "name": "ערך יחיד",
    "code": "assert squares(1) == [1]"
   },
   {
    "name": "אורך וסוף",
    "code": "assert len(squares(10)) == 10 and squares(10)[-1] == 100"
   }
  ]
 },
 {
  "id": 44,
  "num": 44,
  "level": 2,
  "title": "פריסת מחרוזת מקודדת",
  "diff": "med",
  "points": 20,
  "tags": [
   "לולאות",
   "מחרוזות"
  ],
  "desc": "<p>מחרוזת מקודדת בנויה מזוגות: תו ואחריו ספרה יחידה שמציינת כמה פעמים לחזור עליו.</p>\n <p>כתוב פונקציה <code>expand(s)</code> שמחזירה את המחרוזת הפרוסה. הנח שאורך הקלט זוגי\n ושכל תו במקום אי-זוגי הוא ספרה בין 0 ל-9.</p>\n <p>דוגמה: <code>expand(\"a3b2\")</code> יחזיר <code>\"aaabb\"</code>,\n <code>expand(\"x1y0z2\")</code> יחזיר <code>\"xzz\"</code>,\n <code>expand(\"\")</code> יחזיר <code>\"\"</code>.</p>",
  "hint": "עבור על האינדקסים בקפיצות של 2 עם range(0, len(s), 2). בכל צעד s[i] הוא התו ו-s[i+1] הוא הספרה — אבל היא מחרוזת, לא מספר.",
  "starter": "def expand(s):\n    # כתוב כאן\n    pass\n",
  "solution": "def expand(s):\n    parts = []\n    for i in range(0, len(s), 2):   # צעד 2: קופצים מזוג לזוג\n        ch = s[i]\n        times = int(s[i + 1])       # int כי s[i+1] הוא תו, לא מספר\n        parts.append(ch * times)\n    return \"\".join(parts)\n",
  "explanation": "<p>הפרמטר השלישי של <code>range</code> מאפשר לעבור על המחרוזת בזוגות: האינדקסים\n 0, 2, 4, ... מצביעים תמיד על התו, ו-<code>i + 1</code> על הספרה שלו.</p>\n <p><code>int(s[i+1])</code> הכרחי: <code>\"a\" * \"3\"</code> היא שגיאה, ואילו\n <code>\"a\" * 3</code> מחזיר <code>\"aaa\"</code>. הכפלת מחרוזת ב-0 מחזירה מחרוזת ריקה, ולכן\n <code>y0</code> פשוט נעלם — בלי טיפול מיוחד.</p>\n <p><b>למה רשימה ואז join ולא <code>out += ...</code>?</b> מחרוזות ב-Python הן immutable\n (בלתי ניתנות לשינוי), ולכן כל <code>+=</code> יוצר מחרוזת חדשה ומעתיק את כל מה שנצבר.\n על קלט ארוך זה הופך את הלולאה ל-<code>O(n²)</code>. צבירה לרשימה ו-<code>\"\".join</code>\n בסוף היא <code>O(n)</code> וזו הדרך המקובלת.</p>",
  "tests": [
   {
    "name": "פריסה בסיסית",
    "code": "assert expand('a3b2') == 'aaabb'"
   },
   {
    "name": "מכפיל אפס",
    "code": "assert expand('x1y0z2') == 'xzz'"
   },
   {
    "name": "מקרה קצה: מחרוזת ריקה",
    "code": "assert expand('') == ''"
   },
   {
    "name": "זוג יחיד וסימנים",
    "code": "assert expand('q9') == 'qqqqqqqqq' and expand('-2 3') == '--   '"
   }
  ]
 },
 {
  "id": 45,
  "num": 45,
  "level": 2,
  "title": "בדיקת ראשוניות",
  "diff": "med",
  "points": 20,
  "tags": [
   "לולאות",
   "תבנית flag"
  ],
  "desc": "<p><b>תבנית ה-flag</b> (דגל): משתנה בוליאני שמתחיל בערך ברירת מחדל, והלולאה יכולה\n להפוך אותו אם נמצאה סתירה.</p>\n <p>כתוב פונקציה <code>is_prime(n)</code> שמחזירה <code>True</code> אם <code>n</code> ראשוני\n ו-<code>False</code> אחרת. מספר ראשוני הוא שלם גדול מ-1 שמתחלק רק ב-1 ובעצמו.\n כל מספר קטן מ-2 אינו ראשוני.</p>\n <p>דוגמה: <code>is_prime(7)</code> יחזיר <code>True</code>, <code>is_prime(9)</code>\n יחזיר <code>False</code>, <code>is_prime(1)</code> יחזיר <code>False</code>.</p>",
  "hint": "הנח שהמספר ראשוני, וחפש מחלק אחד שיפריך את ההנחה. אין צורך לבדוק מחלקים מעבר לשורש של n — אם יש מחלק גדול מהשורש, יש לו בן זוג קטן מהשורש.",
  "starter": "def is_prime(n):\n    # כתוב כאן\n    pass\n",
  "solution": "def is_prime(n):\n    if n < 2:\n        return False\n    prime = True               # הדגל: מניחים ראשוני עד שיוכח אחרת\n    d = 2\n    while d * d <= n:          # מספיק לבדוק עד שורש n\n        if n % d == 0:\n            prime = False\n            break              # מחלק אחד מספיק כדי להפריך\n        d += 1\n    return prime\n",
  "explanation": "<p><b>הדגל</b> מתחיל ב-<code>True</code> (\"אין נגדו ראיה\"), והלולאה מחפשת <b>הפרכה</b> אחת.\n ברגע שנמצאה, הדגל יורד ו-<code>break</code> חוסך את שאר הבדיקות. אם הלולאה הסתיימה בלי הפרכה,\n הדגל נשאר <code>True</code>.</p>\n <p><b>למה מספיק עד השורש?</b> אם <code>n = a · b</code> ושניהם גדולים מ-<code>√n</code>, אז\n מכפלתם גדולה מ-<code>n</code> — סתירה. לכן לכל מחלק גדול מהשורש יש בן זוג קטן ממנו, ומספיק\n לחפש בצד הקטן. התנאי נכתב <code>d * d &lt;= n</code> ולא\n <code>d &lt;= n ** 0.5</code> כדי להישאר באריתמטיקה של שלמים בלי שגיאות עיגול.</p>\n <p>הסיבוכיות יורדת מ-<code>O(n)</code> ל-<code>O(√n)</code> — עבור מיליון, מ-מיליון בדיקות\n לאלף.</p>",
  "tests": [
   {
    "name": "ראשוני",
    "code": "assert is_prime(7) == True and is_prime(97) == True"
   },
   {
    "name": "פריק",
    "code": "assert is_prime(9) == False and is_prime(100) == False"
   },
   {
    "name": "מקרי קצה קטנים",
    "code": "assert is_prime(0) == False and is_prime(1) == False and is_prime(2) == True"
   },
   {
    "name": "רשימת ראשוניים",
    "code": "assert [x for x in range(2, 30) if is_prime(x)] == [2,3,5,7,11,13,17,19,23,29]"
   }
  ]
 },
 {
  "id": 46,
  "num": 46,
  "level": 2,
  "title": "האם הרשימה ממוינת",
  "diff": "med",
  "points": 20,
  "tags": [
   "לולאות",
   "תבנית flag"
  ],
  "desc": "<p>כתוב פונקציה <code>is_sorted(nums)</code> שמחזירה <code>True</code> אם הרשימה מסודרת\n בסדר <b>לא יורד</b> (כל איבר גדול או שווה לקודמו), ו-<code>False</code> אחרת.</p>\n <p>רשימה ריקה ורשימה בת איבר אחד נחשבות ממוינות.</p>\n <p>דוגמה: <code>is_sorted([1, 3, 3, 8])</code> יחזיר <code>True</code>,\n <code>is_sorted([1, 5, 2])</code> יחזיר <code>False</code>,\n <code>is_sorted([])</code> יחזיר <code>True</code>.</p>",
  "hint": "אל תשווה כל איבר לכל האחרים — מספיק להשוות כל איבר לשכן שלפניו. די בהפרה אחת כדי לפסול את כל הרשימה.",
  "starter": "def is_sorted(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def is_sorted(nums):\n    for i in range(1, len(nums)):     # מתחילים מ-1 כדי שתמיד יהיה nums[i-1]\n        if nums[i] < nums[i - 1]:\n            return False              # הפרה אחת מספיקה\n    return True                       # לא נמצאה אף הפרה\n",
  "explanation": "<p>גם כאן זו תבנית flag, אבל בגרסה המקוצרת: במקום משתנה בוליאני שמתעדכן,\n <code>return False</code> יוצא מיד מהפונקציה ברגע שנמצאה הפרה, ו-<code>return True</code>\n בסוף מייצג את \"לא נמצאה אף הפרה\".</p>\n <p><b>הרעיון החשוב:</b> מיון הוא תכונה <b>מקומית</b> — מספיק להשוות שכנים. אם כל זוג שכנים\n תקין, אז בהכרח כל זוג רחוק תקין גם הוא (טרנזיטיביות). זה מוריד את הבדיקה מ-<code>O(n²)</code>\n לבדיקת כל הזוגות, ל-<code>O(n)</code>.</p>\n <p>הלולאה מתחילה מאינדקס 1 כדי ש-<code>nums[i-1]</code> יהיה תמיד תקין. עבור רשימה ריקה או\n בת איבר אחד <code>range(1, len(nums))</code> ריק, הלולאה לא רצה, והתשובה <code>True</code>.</p>",
  "tests": [
   {
    "name": "ממוינת עם כפילויות",
    "code": "assert is_sorted([1, 3, 3, 8]) == True"
   },
   {
    "name": "לא ממוינת",
    "code": "assert is_sorted([1, 5, 2]) == False"
   },
   {
    "name": "מקרה קצה: ריקה ויחידה",
    "code": "assert is_sorted([]) == True and is_sorted([9]) == True"
   },
   {
    "name": "הפרה בסוף ושליליים",
    "code": "assert is_sorted([-9, -3, 0, 4]) == True and is_sorted([1, 2, 3, 0]) == False"
   }
  ]
 },
 {
  "id": 47,
  "num": 47,
  "level": 2,
  "title": "המחלק הקטן ביותר",
  "diff": "med",
  "points": 20,
  "tags": [
   "לולאות",
   "for-else"
  ],
  "desc": "<p>ל-<code>for</code> ב-Python יש בלוק <code>else</code> אופציונלי. הוא רץ אם הלולאה\n הסתיימה <b>באופן טבעי</b> — כלומר בלי שהופעל <code>break</code>. זו דרך אלגנטית לנסח\n \"חיפשתי ולא מצאתי\".</p>\n <p>כתוב פונקציה <code>smallest_divisor(n)</code> שמקבלת שלם <code>n &gt;= 2</code> ומחזירה את\n המחלק הקטן ביותר שלו שגדול מ-1. אם ל-<code>n</code> אין מחלק כזה מלבד עצמו (כלומר הוא ראשוני),\n החזר את <code>n</code>. השתמש ב-<code>for ... else</code>.</p>\n <p>דוגמה: <code>smallest_divisor(15)</code> יחזיר <code>3</code>,\n <code>smallest_divisor(13)</code> יחזיר <code>13</code>,\n <code>smallest_divisor(2)</code> יחזיר <code>2</code>.</p>",
  "hint": "לולאה על המועמדים מ-2 ומעלה. ה-else של ה-for הוא המקום להחזיר את n עצמו — הוא ירוץ רק אם אף מועמד לא התאים.",
  "starter": "def smallest_divisor(n):\n    # כתוב כאן\n    pass\n",
  "solution": "def smallest_divisor(n):\n    for d in range(2, n):\n        if n % d == 0:\n            return d          # יציאה מוקדמת — ה-else לא ירוץ\n    else:\n        return n              # הלולאה הסתיימה בלי למצוא מחלק\n",
  "explanation": "<p><code>for ... else</code> מבלבל בהתחלה כי המילה <code>else</code> מרמזת על \"אחרת\".\n הקריאה הנכונה היא <b>\"for ... nobreak\"</b>: הבלוק רץ כשהלולאה מיצתה את כל האיברים בלי לצאת\n באמצע.</p>\n <p>כאן <code>return</code> ממלא את תפקיד ה-<code>break</code> — הוא יוצא מהפונקציה כולה,\n ולכן ה-<code>else</code> אינו רץ. אם אף <code>return</code> פנימי לא הופעל, זהו סימן ברור\n ש-<code>n</code> ראשוני, ומחזירים אותו עצמו.</p>\n <p>היתרון על פני משתנה flag הוא שאין משתנה עזר שצריך לזכור לאתחל ולעדכן — המבנה עצמו מתעד\n את הכוונה. החיסרון: מפתחים רבים לא מכירים אותו, ולכן כדאי הערה קצרה.</p>\n <p>עבור <code>n = 2</code> הטווח <code>range(2, 2)</code> ריק, ה-<code>else</code> רץ מיד\n ומוחזר 2 — נכון, כי 2 ראשוני.</p>",
  "tests": [
   {
    "name": "מספר פריק",
    "code": "assert smallest_divisor(15) == 3 and smallest_divisor(100) == 2"
   },
   {
    "name": "מספר ראשוני",
    "code": "assert smallest_divisor(13) == 13"
   },
   {
    "name": "מקרה קצה: הקטן ביותר",
    "code": "assert smallest_divisor(2) == 2 and smallest_divisor(3) == 3"
   },
   {
    "name": "מכפלת ראשוניים גדולים",
    "code": "assert smallest_divisor(49) == 7 and smallest_divisor(97) == 97"
   }
  ]
 },
 {
  "id": 48,
  "num": 48,
  "level": 2,
  "title": "חיפוש עם while-else",
  "diff": "med",
  "points": 20,
  "tags": [
   "לולאות",
   "while-else"
  ],
  "desc": "<p>גם ל-<code>while</code> יש בלוק <code>else</code>, ומשמעותו זהה: הוא רץ אם הלולאה\n הסתיימה כי התנאי הפך ל-<code>False</code>, ולא בגלל <code>break</code>.</p>\n <p>כתוב פונקציה <code>find_index(nums, target)</code> שמחזירה את האינדקס הראשון שבו מופיע\n <code>target</code> ברשימה, או <code>-1</code> אם אינו קיים. ממש את החיפוש עם לולאת\n <code>while</code> ובלוק <code>else</code>.</p>\n <p>דוגמה: <code>find_index([4, 8, 15], 8)</code> יחזיר <code>1</code>,\n <code>find_index([4, 8], 99)</code> יחזיר <code>-1</code>,\n <code>find_index([], 1)</code> יחזיר <code>-1</code>.</p>",
  "hint": "נהל אינדקס i ידנית. צא עם break כשמצאת, וקדם את i אחרת. ה-else של ה-while הוא המקום להחזיר -1.",
  "starter": "def find_index(nums, target):\n    # כתוב כאן\n    pass\n",
  "solution": "def find_index(nums, target):\n    i = 0\n    while i < len(nums):\n        if nums[i] == target:\n            break          # מצאנו — ה-else ידולג\n        i += 1\n    else:\n        return -1          # התנאי נגמר בלי break: לא נמצא\n    return i\n",
  "explanation": "<p>שים לב לזרימה: אם <code>break</code> הופעל, ה-<code>else</code> מדולג והביצוע ממשיך\n לשורה שאחרי הלולאה — <code>return i</code>, כשהאינדקס מצביע בדיוק על ההתאמה.\n אם הלולאה מיצתה את כל האינדקסים, <code>else</code> רץ ומחזיר <code>-1</code>, וה-\n <code>return i</code> לעולם לא מגיע.</p>\n <p>זו הסיבה שהמבנה שימושי: הוא מפריד בבירור בין \"יצאנו כי הצלחנו\" לבין \"נגמרו האפשרויות\",\n שני מצבים שבלעדיו היו דורשים משתנה flag נוסף.</p>\n <p>על רשימה ריקה התנאי <code>0 &lt; 0</code> נכשל מיד, ה-<code>else</code> רץ, והתשובה\n <code>-1</code> — מקרה הקצה מטופל מעצמו.</p>",
  "tests": [
   {
    "name": "נמצא",
    "code": "assert find_index([4, 8, 15], 8) == 1"
   },
   {
    "name": "לא נמצא",
    "code": "assert find_index([4, 8], 99) == -1"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert find_index([], 1) == -1"
   },
   {
    "name": "מופע ראשון מבין כפילויות",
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
   "לולאות",
   "תנאים"
  ],
  "desc": "<p>FizzBuzz הוא תרגיל הראיונות המפורסם ביותר. עבור המספרים <code>1</code> עד\n <code>n</code>:</p>\n <ul>\n   <li>מספר שמתחלק גם ב-3 וגם ב-5 → <code>\"FizzBuzz\"</code></li>\n   <li>מתחלק ב-3 בלבד → <code>\"Fizz\"</code></li>\n   <li>מתחלק ב-5 בלבד → <code>\"Buzz\"</code></li>\n   <li>אחרת → המספר עצמו כמחרוזת, למשל <code>\"7\"</code></li>\n </ul>\n <p>כתוב פונקציה <code>fizzbuzz(n)</code> שמחזירה <b>רשימה</b> של המחרוזות האלה לפי הסדר.\n עבור <code>n</code> קטן מ-1 החזר רשימה ריקה.</p>\n <p>דוגמה: <code>fizzbuzz(5)</code> יחזיר <code>['1', '2', 'Fizz', '4', 'Buzz']</code>.</p>",
  "hint": "סדר התנאים קריטי: אם תבדוק קודם חלוקה ב-3, המספר 15 ייתפס שם ולעולם לא יגיע ל-FizzBuzz. השתמש ב-str כדי להמיר מספר למחרוזת.",
  "starter": "def fizzbuzz(n):\n    # כתוב כאן\n    pass\n",
  "solution": "def fizzbuzz(n):\n    result = []\n    for i in range(1, n + 1):\n        if i % 15 == 0:          # שקול ל-i % 3 == 0 and i % 5 == 0\n            result.append(\"FizzBuzz\")\n        elif i % 3 == 0:\n            result.append(\"Fizz\")\n        elif i % 5 == 0:\n            result.append(\"Buzz\")\n        else:\n            result.append(str(i))\n    return result\n",
  "explanation": "<p>הלקח המרכזי הוא <b>סדר התנאים</b>: המקרה ה\"ספציפי ביותר\" — מתחלק בשניהם — חייב להיבדק\n ראשון. שרשרת <code>elif</code> עוצרת בהתאמה הראשונה, ולכן בדיקת <code>i % 3</code> לפני\n <code>i % 15</code> הייתה בולעת את 15, 30, 45 ומחזירה עבורם <code>\"Fizz\"</code>.</p>\n <p><code>i % 15 == 0</code> שקול בדיוק ל-<code>i % 3 == 0 and i % 5 == 0</code>, כי 3 ו-5\n זרים זה לזה והכפולה המשותפת הקטנה שלהם היא 15.</p>\n <p><code>str(i)</code> נחוץ כדי שכל איברי הרשימה יהיו מאותו טיפוס — מחרוזות. רשימה מעורבת של\n מספרים ומחרוזות עובדת ב-Python, אבל מקשה על כל מי שיצרוך אותה בהמשך.</p>",
  "tests": [
   {
    "name": "חמישה ראשונים",
    "code": "assert fizzbuzz(5) == ['1', '2', 'Fizz', '4', 'Buzz']"
   },
   {
    "name": "מקרה קצה: אפס",
    "code": "assert fizzbuzz(0) == [] and fizzbuzz(-1) == []"
   },
   {
    "name": "המקרה המשולב",
    "code": "assert fizzbuzz(15)[14] == 'FizzBuzz' and len(fizzbuzz(15)) == 15"
   },
   {
    "name": "ספירות",
    "code": "r = fizzbuzz(100)\nassert r.count('Fizz') == 27 and r.count('Buzz') == 14 and r.count('FizzBuzz') == 6"
   }
  ]
 },
 {
  "id": 50,
  "num": 50,
  "level": 2,
  "title": "FizzBuzz מוכלל",
  "diff": "med",
  "points": 20,
  "tags": [
   "לולאות",
   "תנאים",
   "צבירה"
  ],
  "desc": "<p>נכליל את FizzBuzz כך שהכללים יגיעו מבחוץ במקום להיות קבועים בקוד.</p>\n <p>כתוב פונקציה <code>fizzbuzz_rules(n, rules)</code>. הפרמטר <code>rules</code> הוא רשימה\n של זוגות <code>(divisor, word)</code>. עבור כל מספר מ-1 עד <code>n</code>:</p>\n <ul>\n   <li>שרשר את המילים של <b>כל</b> הכללים שהמספר מתחלק במחלק שלהם, לפי סדר הופעתם ברשימה</li>\n   <li>אם אף כלל לא התאים — הוסף את המספר עצמו כמחרוזת</li>\n </ul>\n <p>דוגמה: <code>fizzbuzz_rules(5, [(3, 'Fizz'), (5, 'Buzz')])</code> יחזיר\n <code>['1', '2', 'Fizz', '4', 'Buzz']</code>, ועבור <code>n = 15</code> האיבר האחרון יהיה\n <code>'FizzBuzz'</code> — שרשור של שתי המילים.</p>\n <p>אם <code>rules</code> ריקה, כל המספרים יוחזרו כמחרוזות.</p>",
  "hint": "לולאה חיצונית על המספרים ופנימית על הכללים. בנה מחרוזת מצטברת ריקה לכל מספר, ובדוק בסוף אם היא נשארה ריקה.",
  "starter": "def fizzbuzz_rules(n, rules):\n    # כתוב כאן\n    pass\n",
  "solution": "def fizzbuzz_rules(n, rules):\n    result = []\n    for i in range(1, n + 1):\n        word = \"\"                     # צובר מקומי — מתאפס לכל מספר\n        for divisor, text in rules:\n            if i % divisor == 0:\n                word += text\n        result.append(word if word else str(i))   # ריק פירושו שאף כלל לא התאים\n    return result\n",
  "explanation": "<p>ההכללה מחליפה את שרשרת ה-<code>elif</code> ב<b>לולאה מקוננת</b>: עבור כל מספר עוברים על\n כל הכללים וצוברים את המילים המתאימות. כך אין צורך בטיפול מיוחד בשילוב 3-ו-5 — הוא נוצר\n מאליו מהשרשור.</p>\n <p>שים לב ש-<code>word = \"\"</code> נמצא <b>בתוך</b> הלולאה החיצונית. הצובר הזה הוא מקומי לכל\n מספר וחייב להתאפס בכל סיבוב — בניגוד ל-<code>result</code> שנצבר לאורך כל הריצה. זיהוי\n נכון של רמת האתחול הוא הלב של לולאות מקוננות.</p>\n <p><code>word if word else str(i)</code> מנצל את העובדה שמחרוזת ריקה היא falsy: אם לא נצברה\n אף מילה, סימן שאף כלל לא התאים.</p>\n <p><code>for divisor, text in rules</code> הוא <b>unpacking</b> — פירוק אוטומטי של כל זוג\n לשני משתנים, במקום <code>rule[0]</code> ו-<code>rule[1]</code>.</p>",
  "tests": [
   {
    "name": "FizzBuzz קלאסי",
    "code": "assert fizzbuzz_rules(5, [(3, 'Fizz'), (5, 'Buzz')]) == ['1', '2', 'Fizz', '4', 'Buzz']"
   },
   {
    "name": "שרשור שתי מילים",
    "code": "assert fizzbuzz_rules(15, [(3, 'Fizz'), (5, 'Buzz')])[14] == 'FizzBuzz'"
   },
   {
    "name": "מקרה קצה: בלי כללים",
    "code": "assert fizzbuzz_rules(3, []) == ['1', '2', '3'] and fizzbuzz_rules(0, [(2, 'x')]) == []"
   },
   {
    "name": "שלושה כללים",
    "code": "assert fizzbuzz_rules(6, [(2, 'A'), (3, 'B')]) == ['1', 'A', 'B', 'A', '5', 'AB']"
   }
  ]
 },
 {
  "id": 51,
  "num": 51,
  "level": 2,
  "title": "משולש כוכביות",
  "diff": "med",
  "points": 20,
  "tags": [
   "לולאות",
   "מחרוזות"
  ],
  "desc": "<p>כתוב פונקציה <code>triangle(n)</code> שמחזירה <b>מחרוזת אחת</b> המתארת משולש כוכביות\n עולה בן <code>n</code> שורות. השורה הראשונה מכילה כוכבית אחת, השנייה שתיים, וכן הלאה.\n השורות מופרדות בתו שורה חדשה <code>\"\\n\"</code>, ואין תו שורה חדשה בסוף.</p>\n <p>אם <code>n</code> קטן מ-1 — החזר מחרוזת ריקה.</p>\n <p>דוגמה: <code>triangle(3)</code> יחזיר את המחרוזת <code>\"*\\n**\\n***\"</code>, שכשמדפיסים\n אותה נראית כך:</p>\n <pre>*\n**\n***</pre>",
  "hint": "בנה כל שורה בנפרד — הכפלת מחרוזת חוסכת לולאה פנימית. אסוף את השורות לרשימה, ובסוף חבר אותן עם join.",
  "starter": "def triangle(n):\n    # כתוב כאן\n    pass\n",
  "solution": "def triangle(n):\n    lines = []\n    for i in range(1, n + 1):\n        lines.append(\"*\" * i)   # שורה i מכילה i כוכביות\n    return \"\\n\".join(lines)\n",
  "explanation": "<p>שתי תובנות הופכות את התרגיל לקל. הראשונה: <code>\"*\" * i</code> מייצר שורה שלמה בבת אחת,\n ומייתר לולאה פנימית שמדפיסה כוכבית-כוכבית.</p>\n <p>השנייה: במקום להתעסק ב\"מתי להוסיף <code>\\n</code> ומתי לא\", אוספים את השורות לרשימה\n ומחברים עם <code>\"\\n\".join(lines)</code>. ה-<code>join</code> שם מפריד <b>בין</b> איברים,\n ולכן אין תו עודף בסוף — בדיוק מה שהוגדר.</p>\n <p>עבור <code>n &lt;= 0</code> הרשימה ריקה ו-<code>join</code> על רשימה ריקה מחזיר מחרוזת\n ריקה. שוב, מקרה הקצה נופל לתוך הפתרון הכללי.</p>\n <p>שים לב שהפונקציה <b>מחזירה</b> את המחרוזת ולא מדפיסה אותה. זה מה שמאפשר לבדוק אותה —\n ובקוד אמיתי, גם לשמור לקובץ או לשלוח הלאה.</p>",
  "tests": [
   {
    "name": "משולש בן 3",
    "code": "assert triangle(3) == '*\\n**\\n***'"
   },
   {
    "name": "מקרה קצה: אפס",
    "code": "assert triangle(0) == '' and triangle(-5) == ''"
   },
   {
    "name": "שורה אחת",
    "code": "assert triangle(1) == '*'"
   },
   {
    "name": "מבנה כללי",
    "code": "ls = triangle(6).split('\\n')\nassert len(ls) == 6 and ls[5] == '******' and all(set(x) == set('*') for x in ls)"
   }
  ]
 },
 {
  "id": 52,
  "num": 52,
  "level": 2,
  "title": "פירמידה מיושרת",
  "diff": "med",
  "points": 20,
  "tags": [
   "לולאות",
   "מחרוזות"
  ],
  "desc": "<p>כתוב פונקציה <code>pyramid(n)</code> שמחזירה <b>רשימה</b> של <code>n</code> שורות\n המרכיבות פירמידה. בשורה <code>i</code> (החל מ-1) יש <code>2·i - 1</code> כוכביות,\n ולפניהן רווחים כך שהפירמידה תהיה ממורכזת בבסיס שרוחבו <code>2·n - 1</code>.\n <b>אין רווחים אחרי הכוכביות.</b></p>\n <p>אם <code>n</code> קטן מ-1 — החזר רשימה ריקה.</p>\n <p>דוגמה: <code>pyramid(3)</code> יחזיר <code>['  *', ' ***', '*****']</code>, כלומר:</p>\n <pre>  *\n ***\n*****</pre>",
  "hint": "לכל שורה שני מרכיבים: כמה רווחים וכמה כוכביות. נסה לכתוב את שניהם כנוסחה של i ושל n, ובדוק שהסכום שלהם בשורה האחרונה הוא בדיוק הרוחב המלא.",
  "starter": "def pyramid(n):\n    # כתוב כאן\n    pass\n",
  "solution": "def pyramid(n):\n    lines = []\n    for i in range(1, n + 1):\n        spaces = n - i          # יורד: n-1, n-2, ..., 0\n        stars = 2 * i - 1       # עולה: 1, 3, 5, ...\n        lines.append(\" \" * spaces + \"*\" * stars)\n    return lines\n",
  "explanation": "<p>המפתח בתבניות הדפסה הוא לתרגם את הצורה ל<b>נוסחאות</b> של מספר השורה. כאן שתי סדרות\n רצות בכיוונים הפוכים: הרווחים יורדים מ-<code>n-1</code> עד 0, והכוכביות עולות בקפיצות של 2\n מ-1 עד <code>2n-1</code>.</p>\n <p>דרך טובה לוודא נוסחה היא לבדוק את הקצוות: בשורה הראשונה <code>i=1</code> מקבלים\n <code>n-1</code> רווחים וכוכבית אחת; בשורה האחרונה <code>i=n</code> מקבלים 0 רווחים\n ו-<code>2n-1</code> כוכביות. שני הקצוות תואמים לציור.</p>\n <p><code>\" \" * 0</code> מחזיר מחרוזת ריקה, ולכן השורה האחרונה יוצאת נקייה בלי בדיקת\n <code>if</code>.</p>\n <p>הפונקציה מחזירה רשימת שורות ולא מחרוזת אחת — פורמט נוח יותר כשרוצים לעבד את השורות בהמשך.\n מי שרוצה טקסט אחד יכול תמיד לעשות <code>\"\\n\".join(pyramid(n))</code>.</p>",
  "tests": [
   {
    "name": "פירמידה בת 3",
    "code": "assert pyramid(3) == ['  *', ' ***', '*****']"
   },
   {
    "name": "מקרה קצה: אפס",
    "code": "assert pyramid(0) == [] and pyramid(-2) == []"
   },
   {
    "name": "שורה אחת",
    "code": "assert pyramid(1) == ['*']"
   },
   {
    "name": "רוחב ומבנה",
    "code": "p = pyramid(5)\nassert len(p) == 5 and len(p[4]) == 9 and p[0] == '    *' and all(x.count('*') == 2*i+1 for i, x in enumerate(p))"
   }
  ]
 },
 {
  "id": 53,
  "num": 53,
  "level": 2,
  "title": "לוח הכפל",
  "diff": "med",
  "points": 20,
  "tags": [
   "לולאות מקוננות",
   "מחרוזות"
  ],
  "desc": "<p>כתוב פונקציה <code>times_table(n)</code> שמחזירה <b>רשימה</b> של <code>n</code> שורות\n המייצגות את לוח הכפל <code>n × n</code>. כל שורה היא מחרוזת שבה המכפלות מופרדות ברווח\n יחיד, וכל מכפלה מיושרת לימין לרוחב אחיד — רוחב המכפלה הגדולה ביותר, <code>n·n</code>.</p>\n <p>אם <code>n</code> קטן מ-1 — החזר רשימה ריקה.</p>\n <p>דוגמה: <code>times_table(3)</code> יחזיר <code>['1 2 3', '2 4 6', '3 6 9']</code>.\n עבור <code>times_table(4)</code> הרוחב הוא 2 (כי <code>16</code> הוא בן שתי ספרות),\n והשורה הראשונה תהיה <code>' 1  2  3  4'</code>.</p>",
  "hint": "חשב את הרוחב פעם אחת לפני הלולאות: len(str(n*n)). המתודה rjust מרפדת מחרוזת ברווחים משמאל עד לרוחב מבוקש.",
  "starter": "def times_table(n):\n    # כתוב כאן\n    pass\n",
  "solution": "def times_table(n):\n    if n < 1:\n        return []\n    width = len(str(n * n))          # מחושב פעם אחת, לא בכל תא\n    rows = []\n    for i in range(1, n + 1):\n        cells = []\n        for j in range(1, n + 1):\n            cells.append(str(i * j).rjust(width))\n        rows.append(\" \".join(cells))\n    return rows\n",
  "explanation": "<p>שלוש רמות של צבירה עובדות כאן יחד, וכל אחת מאותחלת ברמה הנכונה:\n <code>rows</code> לפני הלולאה החיצונית, <code>cells</code> בתוך החיצונית ולפני הפנימית,\n והתא עצמו בגוף הפנימית. אתחול <code>cells</code> ברמה שגויה הוא הבאג הקלאסי של לולאות\n מקוננות.</p>\n <p><code>rjust(width)</code> מרפד את המחרוזת ברווחים משמאל עד שהיא מגיעה לאורך המבוקש\n (ומשאיר אותה כמות שהיא אם היא כבר ארוכה מזה). בזכות הרוחב האחיד כל העמודות מסתדרות זו מתחת\n לזו.</p>\n <p><code>width</code> מחושב <b>פעם אחת</b> מחוץ ללולאות. חישוב מחדש בתוך הלולאה הפנימית היה\n מבצע <code>n²</code> חישובים מיותרים — הרגל טוב להוציא מהלולאה כל דבר שאינו תלוי בה.</p>\n <p><code>\" \".join(cells)</code> מבטיח רווח יחיד בין תאים ובלי רווח עודף בסוף השורה.</p>",
  "tests": [
   {
    "name": "לוח 3 על 3",
    "code": "assert times_table(3) == ['1 2 3', '2 4 6', '3 6 9']"
   },
   {
    "name": "יישור לרוחב 2",
    "code": "assert times_table(4)[0] == ' 1  2  3  4' and times_table(4)[3] == ' 4  8 12 16'"
   },
   {
    "name": "מקרה קצה: אפס ואחד",
    "code": "assert times_table(0) == [] and times_table(1) == ['1']"
   },
   {
    "name": "כל השורות באותו אורך",
    "code": "t = times_table(12)\nassert len(t) == 12 and len(set(len(r) for r in t)) == 1 and t[11].split()[11] == '144'"
   }
  ]
 },
 {
  "id": 54,
  "num": 54,
  "level": 2,
  "title": "הקלט התקין הראשון",
  "diff": "med",
  "points": 20,
  "tags": [
   "ולידציה",
   "לולאות"
  ],
  "desc": "<p>תוכנית אמיתית מבקשת מהמשתמש מספר שוב ושוב עד שהוא מקליד ערך תקין. כאן נדמה את זה:\n במקום לקרוא מהמקלדת נקבל <b>רשימה של מחרוזות</b> — הניסיונות לפי סדרם.</p>\n <p>כתוב פונקציה <code>first_valid(values, lo, hi)</code> שמחזירה את <b>המספר השלם</b> הראשון\n ברשימה שעובר ולידציה, או <code>None</code> אם אף אחד לא עובר. ערך תקין הוא מחרוזת שכל תוויה\n ספרות (ואינה ריקה), ושהמספר שהיא מייצגת נמצא בטווח <code>lo</code> עד <code>hi</code> כולל.</p>\n <p>דוגמה: <code>first_valid(['abc', '', '7', '12'], 1, 10)</code> יחזיר <code>7</code>\n (המספר, לא המחרוזת). <code>first_valid(['99', 'x'], 1, 10)</code> יחזיר <code>None</code>.</p>",
  "hint": "המתודה isdigit מחזירה False גם למחרוזת ריקה — נוח. שים לב שחייבים לוודא שהמחרוזת מספרית לפני שממירים אותה ל-int, ורק אז לבדוק טווח.",
  "starter": "def first_valid(values, lo, hi):\n    # כתוב כאן\n    pass\n",
  "solution": "def first_valid(values, lo, hi):\n    for s in values:\n        if not s.isdigit():\n            continue                 # לא מספר בכלל — לניסיון הבא\n        num = int(s)                 # בטוח להמיר רק אחרי הבדיקה\n        if lo <= num <= hi:\n            return num               # הראשון התקין — סיימנו\n    return None                      # נגמרו הניסיונות\n",
  "explanation": "<p>זו <b>לולאת ולידציה</b> קלאסית, רק עם מקור קלט מדומה. כל ניסיון עובר שני שלבים בסדר\n מחייב: קודם בדיקת <b>צורה</b> (האם זה בכלל מספר), ורק אחריה בדיקת <b>תוכן</b> (האם הוא\n בטווח). היפוך הסדר היה מפיל את התוכנית על <code>int('abc')</code>.</p>\n <p><code>\"\".isdigit()</code> מחזיר <code>False</code>, ולכן המחרוזת הריקה נפסלת בלי בדיקה\n נוספת. שים לב ש-<code>isdigit</code> פוסל גם <code>\"-5\"</code> ו-<code>\"3.5\"</code> —\n בהתאם להגדרה כאן, שמדברת על ספרות בלבד.</p>\n <p><code>lo &lt;= num &lt;= hi</code> היא <b>השוואת שרשרת</b> — תחביר של Python שקורא כמו\n מתמטיקה ושקול ל-<code>lo &lt;= num and num &lt;= hi</code>, אבל מחשב את <code>num</code>\n פעם אחת בלבד.</p>\n <p>ה-<code>return None</code> בסוף מייצג את \"מיצינו את כל הניסיונות\" — בתוכנית אינטראקטיבית\n זה היה המקום להודיע למשתמש שהחריג ממספר הניסיונות המותר.</p>",
  "tests": [
   {
    "name": "מדלג על פסולים",
    "code": "assert first_valid(['abc', '', '7', '12'], 1, 10) == 7"
   },
   {
    "name": "אף אחד לא תקין",
    "code": "assert first_valid(['99', 'x'], 1, 10) is None and first_valid(['9'], 1, 10) == 9"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert first_valid([], 1, 10) is None and first_valid(['1'], 1, 10) == 1"
   },
   {
    "name": "גבולות וסימנים",
    "code": "assert first_valid(['0', '5'], 1, 10) == 5 and first_valid(['-3', '10'], 1, 10) == 10 and first_valid(['3.5', '1'], 1, 10) == 1"
   }
  ]
 },
 {
  "id": 55,
  "num": 55,
  "level": 2,
  "title": "הסיסמה התקינה הראשונה",
  "diff": "med",
  "points": 20,
  "tags": [
   "ולידציה",
   "תבנית flag",
   "לולאות מקוננות"
  ],
  "desc": "<p>מערכת בודקת סיסמאות. סיסמה תקינה חייבת לקיים את <b>שלושת</b> התנאים:</p>\n <ul>\n   <li>אורך של 8 תווים לפחות</li>\n   <li>לפחות ספרה אחת</li>\n   <li>לפחות אות גדולה אחת</li>\n </ul>\n <p>כתוב פונקציה <code>first_good_password(attempts)</code> שמקבלת רשימת ניסיונות ומחזירה את\n <b>מספר הניסיון</b> (החל מ-1) של הסיסמה התקינה הראשונה, או <code>-1</code> אם אף אחת אינה\n תקינה.</p>\n <p>דוגמה: <code>first_good_password(['abc', 'password1', 'Passw0rd!'])</code> יחזיר\n <code>3</code> — הראשונה קצרה מדי, השנייה בלי אות גדולה, השלישית תקינה.</p>",
  "hint": "לכל סיסמה נהל שני דגלים: 'ראיתי ספרה' ו'ראיתי אות גדולה'. אתחל אותם מחדש לכל סיסמה. enumerate עם start=1 נותן מספור מ-1.",
  "starter": "def first_good_password(attempts):\n    # כתוב כאן\n    pass\n",
  "solution": "def first_good_password(attempts):\n    for idx, pw in enumerate(attempts, 1):   # מספור מ-1\n        if len(pw) < 8:\n            continue                         # פסילה מהירה לפני סריקת תווים\n        has_digit = False                    # דגלים — מאותחלים לכל סיסמה\n        has_upper = False\n        for ch in pw:\n            if ch.isdigit():\n                has_digit = True\n            elif ch.isupper():\n                has_upper = True\n        if has_digit and has_upper:\n            return idx\n    return -1\n",
  "explanation": "<p>שילוב של שלוש תבניות: <b>לולאה מקוננת</b> (סיסמאות בחוץ, תווים בפנים),\n <b>שני דגלים</b> נפרדים, ו<b>יציאה מוקדמת</b>.</p>\n <p>הנקודה הקריטית היא מקום האתחול: <code>has_digit</code> ו-<code>has_upper</code> מאותחלים\n בתוך הלולאה החיצונית. אילו היו מאותחלים לפניה, ספרה שנמצאה בסיסמה אחת הייתה \"נזכרת\" בסיסמאות\n הבאות ומזהמת את התוצאה.</p>\n <p>הדגל כאן מתחיל ב-<code>False</code> ומחפש <b>אישור</b> — הפוך מתרגיל הראשוניות, שם הדגל\n התחיל ב-<code>True</code> וחיפש הפרכה. הכלל: התחל בערך שנכון כשלא ראית אף איבר.</p>\n <p><code>continue</code> על סיסמה קצרה הוא guard clause שחוסך סריקה מיותרת של תווים.\n <code>enumerate(attempts, 1)</code> מחזיר זוגות של אינדקס וערך, כשהמספור מתחיל ב-1 —\n בדיוק כפי שהוגדר בפלט.</p>",
  "tests": [
   {
    "name": "השלישית תקינה",
    "code": "assert first_good_password(['abc', 'password1', 'Passw0rd!']) == 3"
   },
   {
    "name": "אף אחת לא תקינה",
    "code": "assert first_good_password(['Ab1', 'abcdefgh', 'ABCDEFGH']) == -1"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert first_good_password([]) == -1 and first_good_password(['']) == -1"
   },
   {
    "name": "הראשונה תקינה ואורך גבולי",
    "code": "assert first_good_password(['A1bcdefg', 'zzz']) == 1 and first_good_password(['A1bcdef']) == -1"
   }
  ]
 },
 {
  "id": 56,
  "num": 56,
  "level": 2,
  "title": "כיווץ רצפים",
  "diff": "med",
  "points": 20,
  "tags": [
   "לולאות",
   "צבירה",
   "מחרוזות"
  ],
  "desc": "<p>כיווץ Run-Length Encoding (קידוד אורכי רצף) מחליף כל רצף של תווים זהים בתו אחד ואחריו\n אורך הרצף.</p>\n <p>כתוב פונקציה <code>encode(s)</code> שמחזירה את המחרוזת המכווצת. כל תו מופיע עם המונה שלו,\n גם כשהמונה הוא 1.</p>\n <p>דוגמאות: <code>encode(\"aaabb\")</code> יחזיר <code>\"a3b2\"</code>,\n <code>encode(\"abc\")</code> יחזיר <code>\"a1b1c1\"</code>,\n <code>encode(\"wwwwwwwwwwww\")</code> יחזיר <code>\"w12\"</code>,\n <code>encode(\"\")</code> יחזיר <code>\"\"</code>.</p>\n <p>זו הפעולה ההפוכה לתרגיל הפריסה, אבל כאן המונה יכול להיות דו-ספרתי ומעלה.</p>",
  "hint": "שמור את התו הנוכחי ואת המונה שלו. כשהתו משתנה — סגור את הרצף הקודם והתחל חדש. אל תשכח לסגור את הרצף האחרון אחרי הלולאה.",
  "starter": "def encode(s):\n    # כתוב כאן\n    pass\n",
  "solution": "def encode(s):\n    if not s:\n        return \"\"\n    parts = []\n    current = s[0]      # התו של הרצף הפתוח\n    count = 1           # אורכו עד כה\n    for ch in s[1:]:\n        if ch == current:\n            count += 1\n        else:\n            parts.append(current + str(count))   # סוגרים רצף\n            current = ch\n            count = 1\n    parts.append(current + str(count))           # הרצף האחרון — מחוץ ללולאה\n    return \"\".join(parts)\n",
  "explanation": "<p>הרעיון: מחזיקים \"רצף פתוח\" המתואר בשני משתני מצב — התו <code>current</code> והמונה\n <code>count</code>. כל תו חדש או מאריך את הרצף, או סוגר אותו ופותח חדש.</p>\n <p><b>המלכודת המרכזית</b> היא הרצף האחרון. הלולאה סוגרת רצף רק כשהיא רואה תו <b>שונה</b>,\n והתו האחרון במחרוזת לא מלווה בתו כזה. לכן חייב להופיע <code>append</code> נוסף\n <b>אחרי</b> הלולאה. שכחתו היא הבאג שכל מי שכותב את האלגוריתם הזה עושה בפעם הראשונה.</p>\n <p>המחרוזת הריקה מטופלת בנפרד כי אין מ-<code>s[0]</code> לאתחל. אחריה, הלולאה על\n <code>s[1:]</code> על מחרוזת בת תו יחיד לא רצה כלל, ומיד נסגר רצף באורך 1 — נכון.</p>\n <p>הסיבוכיות היא <code>O(n)</code> — מעבר יחיד — והצבירה נעשית לרשימה ולא ב-<code>+=</code>\n על מחרוזת, מאותה סיבה כמו בתרגיל הפריסה.</p>",
  "tests": [
   {
    "name": "רצפים בסיסיים",
    "code": "assert encode('aaabb') == 'a3b2'"
   },
   {
    "name": "בלי רצפים",
    "code": "assert encode('abc') == 'a1b1c1'"
   },
   {
    "name": "מקרה קצה: ריקה ותו יחיד",
    "code": "assert encode('') == '' and encode('z') == 'z1'"
   },
   {
    "name": "מונה דו-ספרתי וחזרה לתו קודם",
    "code": "assert encode('w' * 12) == 'w12' and encode('aabaa') == 'a2b1a2'"
   }
  ]
 },
 {
  "id": 57,
  "num": 57,
  "level": 3,
  "title": "קצוות הרשימה",
  "diff": "med",
  "points": 20,
  "tags": [
   "רשימות",
   "אינדוקס"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums)</code> שמקבלת רשימת מספרים ומחזירה את\n<b>סכום האיבר הראשון והאיבר האחרון</b>.</p>\n<p>אם הרשימה ריקה החזר <code>0</code>. אם יש בה איבר אחד בלבד, הוא גם הראשון וגם\nהאחרון, ולכן התוצאה היא פעמיים הערך שלו.</p>\n<pre>solve([1, 2, 3, 4])  ->  5      # 1 + 4\nsolve([10])          ->  20     # 10 + 10\nsolve([])            ->  0</pre>",
  "hint": "אינדקס שלילי נוח כאן: <code>nums[-1]</code> הוא תמיד האיבר האחרון, בלי לחשב אורך. רק זכור לבדוק קודם שהרשימה לא ריקה.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    if not nums:          # רשימה ריקה נחשבת False\n        return 0\n    return nums[0] + nums[-1]\n",
  "explanation": "<p>האינדקס <code>0</code> מצביע על האיבר הראשון, והאינדקס <code>-1</code> מצביע על\nהאחרון — פייתון סופר לאחור מסוף הרשימה. זה חוסך את הכתיבה\n<code>nums[len(nums) - 1]</code>.</p>\n<p>הבדיקה <code>if not nums</code> עובדת כי רשימה ריקה נחשבת ערך \"שקרי\" (falsy). בלעדיה\nהגישה ל-<code>nums[0]</code> הייתה זורקת שגיאת אינדקס. הסיבוכיות היא O(1) — שתי גישות\nישירות, בלי מעבר על הרשימה.</p>",
  "tests": [
   {
    "name": "רשימה רגילה",
    "code": "assert solve([1, 2, 3, 4]) == 5, 'ציפינו 1+4=5'"
   },
   {
    "name": "איבר יחיד",
    "code": "assert solve([10]) == 20, 'איבר יחיד נספר פעמיים'"
   },
   {
    "name": "רשימה ריקה",
    "code": "assert solve([]) == 0"
   },
   {
    "name": "מספרים שליליים",
    "code": "assert solve([-3, 7, -3]) == -6"
   }
  ]
 },
 {
  "id": 58,
  "num": 58,
  "level": 3,
  "title": "האיבר האמצעי",
  "diff": "med",
  "points": 20,
  "tags": [
   "רשימות",
   "אינדוקס"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums)</code> שמחזירה את האיבר ה<b>אמצעי</b> ברשימה.</p>\n<ul>\n<li>אם אורך הרשימה אי-זוגי — החזר את האיבר האמצעי היחיד.</li>\n<li>אם האורך זוגי — אין איבר אמצעי אחד, ולכן החזר את <b>סכום שני האיברים האמצעיים</b>.</li>\n<li>אם הרשימה ריקה — החזר <code>0</code>.</li>\n</ul>\n<pre>solve([1, 2, 3])     ->  2\nsolve([1, 2, 3, 4])  ->  5      # 2 + 3\nsolve([])            ->  0</pre>",
  "hint": "חלוקה שלמה <code>//</code> נותנת אינדקס תקין. בדוק מה מחזיר <code>len(nums) // 2</code> עבור אורך 3 ועבור אורך 4, וגזור מזה את שני המקרים.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    n = len(nums)\n    if n == 0:\n        return 0\n    middle = n // 2            # חלוקה שלמה -> אינדקס\n    if n % 2 == 1:\n        return nums[middle]\n    return nums[middle - 1] + nums[middle]\n",
  "explanation": "<p>עבור אורך אי-זוגי <code>n</code>, האינדקס <code>n // 2</code> נופל בדיוק באמצע: באורך 3\nזה אינדקס 1, כלומר האיבר השני מתוך שלושה.</p>\n<p>עבור אורך זוגי אין \"אמצע\" יחיד: באורך 4 האינדקסים האמצעיים הם 1 ו-2, כלומר\n<code>middle - 1</code> ו-<code>middle</code>. הפרדת שני המקרים לפי <code>n % 2</code> היא\nהתבנית הסטנדרטית לעבודה עם אמצע רשימה.</p>",
  "tests": [
   {
    "name": "אורך אי-זוגי",
    "code": "assert solve([1, 2, 3]) == 2"
   },
   {
    "name": "אורך זוגי",
    "code": "assert solve([1, 2, 3, 4]) == 5, 'ציפינו 2+3=5'"
   },
   {
    "name": "איבר יחיד",
    "code": "assert solve([9]) == 9"
   },
   {
    "name": "רשימה ריקה",
    "code": "assert solve([]) == 0"
   },
   {
    "name": "כפילויות",
    "code": "assert solve([4, 4, 4, 4]) == 8"
   }
  ]
 },
 {
  "id": 59,
  "num": 59,
  "level": 3,
  "title": "גזירת הקצוות",
  "diff": "med",
  "points": 20,
  "tags": [
   "רשימות",
   "פרוסות"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums)</code> שמחזירה <b>רשימה חדשה</b> הזהה לרשימה\nשהתקבלה, אך בלי האיבר הראשון ובלי האיבר האחרון.</p>\n<p>אם ברשימה שני איברים או פחות — מה שנשאר הוא רשימה ריקה. הרשימה המקורית\n<b>חייבת להישאר ללא שינוי</b>.</p>\n<pre>solve([1, 2, 3, 4, 5])  ->  [2, 3, 4]\nsolve([1, 2])           ->  []\nsolve([])               ->  []</pre>",
  "hint": "פרוסה (slice) בונה תמיד רשימה חדשה, ולא נופלת על גבולות חורגים. חשוב איזו פרוסה מתחילה מהאיבר השני ונעצרת לפני האחרון.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    # פרוסה מאינדקס 1 ועד (לא כולל) האיבר האחרון\n    return nums[1:-1]\n",
  "explanation": "<p>פרוסה בכתיב <code>nums[start:stop]</code> מחזירה <b>עותק</b> — רשימה חדשה לגמרי —\nולכן הרשימה המקורית לא נפגעת. זו הסיבה שמותר להחזיר את התוצאה ישירות.</p>\n<p>היופי בפרוסות הוא שהן לא זורקות שגיאה על גבולות לא חוקיים: עבור רשימה ריקה או\nבת איבר אחד, <code>nums[1:-1]</code> פשוט מחזיר <code>[]</code> במקום לקרוס. לכן אין\nצורך בשום <code>if</code> מקדים.</p>",
  "tests": [
   {
    "name": "רשימה ארוכה",
    "code": "assert solve([1, 2, 3, 4, 5]) == [2, 3, 4]"
   },
   {
    "name": "שני איברים",
    "code": "assert solve([1, 2]) == []"
   },
   {
    "name": "איבר יחיד ורשימה ריקה",
    "code": "assert solve([7]) == [] and solve([]) == []"
   },
   {
    "name": "המקור לא משתנה",
    "code": "data = [1, 2, 3]\nresult = solve(data)\nassert result == [2] and data == [1, 2, 3], 'אסור לשנות את הרשימה המקורית'"
   }
  ]
 },
 {
  "id": 60,
  "num": 60,
  "level": 3,
  "title": "פרוסה עם צעד, מהסוף להתחלה",
  "diff": "med",
  "points": 20,
  "tags": [
   "רשימות",
   "פרוסות"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums)</code> שמחזירה רשימה חדשה המכילה את האיברים\nשנמצאים ב<b>אינדקסים הזוגיים</b> (0, 2, 4, ...), אך בסדר <b>הפוך</b>.</p>\n<pre>solve([1, 2, 3, 4, 5])  ->  [5, 3, 1]    # האינדקסים 0,2,4 הם 1,3,5 -> הפוך\nsolve([1, 2, 3, 4])     ->  [3, 1]\nsolve([])               ->  []</pre>",
  "hint": "אפשר לעשות את זה בשתי פרוסות רצופות: אחת עם צעד 2, ואחריה אחת שהופכת. <code>nums[::2]</code> ו-<code>nums[::-1]</code> הן נקודות הפתיחה.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    evens = nums[::2]      # כל אינדקס זוגי\n    return evens[::-1]     # היפוך הסדר\n",
  "explanation": "<p>לפרוסה יש שלושה חלקים: <code>nums[start:stop:step]</code>. כשמשמיטים את\n<code>start</code> ואת <code>stop</code>, פייתון לוקח את כל הרשימה, ואז <code>step=2</code>\nמדלג על כל איבר שני — כלומר משאיר בדיוק את האינדקסים הזוגיים.</p>\n<p>צעד שלילי הופך את כיוון ההליכה, ולכן <code>[::-1]</code> הוא הניב המקובל להיפוך\nרשימה. שרשור שתי הפרוסות קורא בצורה ברורה: קודם \"בחר\", אחר כך \"הפוך\". שים לב\nש-<code>nums[::-2]</code> <b>אינו</b> שקול — הוא מתחיל לספור מהסוף ולכן בוחר איברים\nאחרים כשהאורך זוגי.</p>",
  "tests": [
   {
    "name": "אורך אי-זוגי",
    "code": "assert solve([1, 2, 3, 4, 5]) == [5, 3, 1]"
   },
   {
    "name": "אורך זוגי",
    "code": "assert solve([1, 2, 3, 4]) == [3, 1]"
   },
   {
    "name": "איבר יחיד",
    "code": "assert solve([7]) == [7]"
   },
   {
    "name": "רשימה ריקה",
    "code": "assert solve([]) == []"
   },
   {
    "name": "כפילויות",
    "code": "assert solve([8, 0, 8, 0, 8]) == [8, 8, 8]"
   }
  ]
 },
 {
  "id": 61,
  "num": 61,
  "level": 3,
  "title": "הכנסה לרשימה ממוינת",
  "diff": "med",
  "points": 20,
  "tags": [
   "רשימות",
   "insert",
   "append"
  ],
  "desc": "<p>נתונה רשימה <code>nums</code> שכבר <b>ממוינת בסדר עולה</b>, וערך <code>value</code>.\nכתוב פונקציה <code>solve(nums, value)</code> שמחזירה רשימה חדשה שבה הערך הוכנס\nבמקום הנכון, כך שהרשימה נשארת ממוינת.</p>\n<p>הרשימה המקורית חייבת להישאר ללא שינוי. אם יש כבר ערכים שווים, הכנס את הערך\nהחדש <b>לפני</b> המופע הראשון שלהם.</p>\n<pre>solve([1, 3, 5], 4)   ->  [1, 3, 4, 5]\nsolve([5, 6], 9)      ->  [5, 6, 9]\nsolve([], 7)          ->  [7]</pre>",
  "hint": "עבור על הרשימה עם <code>enumerate</code> וחפש את האיבר הראשון שגדול או שווה לערך — האינדקס שלו הוא מקום ההכנסה. אם לא נמצא כזה, המקום הוא הסוף.",
  "starter": "def solve(nums, value):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums, value):\n    result = list(nums)          # עותק, כדי לא לשנות את המקור\n    position = len(result)       # ברירת מחדל: הכנסה בסוף\n    for i, current in enumerate(result):\n        if current >= value:\n            position = i\n            break\n    result.insert(position, value)\n    return result\n",
  "explanation": "<p><code>list(nums)</code> יוצר עותק רדוד של הרשימה. בלעדיו <code>insert</code> היה\nמשנה את הרשימה של הקורא — תופעת לוואי לא רצויה.</p>\n<p>המתודה <code>insert(i, x)</code> דוחפת את <code>x</code> לאינדקס <code>i</code> ומזיזה את כל\nמה שאחריו ימינה. אתחול <code>position</code> לאורך הרשימה מטפל בעדינות במקרה שבו הערך\nגדול מכולם: הכנסה באינדקס <code>len(result)</code> שקולה ל-<code>append</code>.</p>\n<p>הסיבוכיות היא O(n): מעבר אחד לאיתור המקום, ועוד הזזה של האיברים. ברשימות\nגדולות אפשר לאתר את המקום ב-O(log n) עם <code>bisect.insort</code>.</p>",
  "tests": [
   {
    "name": "הכנסה באמצע",
    "code": "assert solve([1, 3, 5], 4) == [1, 3, 4, 5]"
   },
   {
    "name": "הכנסה בקצוות",
    "code": "assert solve([5, 6], 9) == [5, 6, 9] and solve([5, 6], 1) == [1, 5, 6]"
   },
   {
    "name": "רשימה ריקה",
    "code": "assert solve([], 7) == [7]"
   },
   {
    "name": "כפילויות",
    "code": "assert solve([2, 2, 2], 2) == [2, 2, 2, 2]"
   },
   {
    "name": "המקור לא משתנה",
    "code": "data = [1, 9]\nassert solve(data, 5) == [1, 5, 9]\nassert data == [1, 9], 'אסור לשנות את הרשימה המקורית'"
   }
  ]
 },
 {
  "id": 62,
  "num": 62,
  "level": 3,
  "title": "הסרת כל המופעים",
  "diff": "med",
  "points": 20,
  "tags": [
   "רשימות",
   "remove"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums, value)</code> שמחזירה רשימה חדשה שבה <b>כל</b>\nהמופעים של <code>value</code> הוסרו, והסדר של שאר האיברים נשמר.</p>\n<p>אם הערך לא קיים ברשימה, החזר עותק זהה. הרשימה המקורית לא משתנה.</p>\n<pre>solve([1, 2, 1, 3], 1)  ->  [2, 3]\nsolve([4, 4, 4], 4)     ->  []\nsolve([1, 2], 9)        ->  [1, 2]</pre>",
  "hint": "המתודה <code>remove</code> מסירה רק את המופע הראשון, ולכן צריך לחזור עליה. אפשר גם לבנות רשימה חדשה עם list comprehension ותנאי — נסה את שתי הדרכים.",
  "starter": "def solve(nums, value):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums, value):\n    result = list(nums)\n    while value in result:       # remove מסיר מופע אחד בכל קריאה\n        result.remove(value)\n    return result\n",
  "explanation": "<p><code>list.remove(x)</code> מוחק את המופע <b>הראשון</b> של <code>x</code> בלבד, וזורק\n<code>ValueError</code> אם הוא לא קיים. לכן הלולאה בודקת קודם <code>value in result</code>\nורק אז מסירה — כך גם המקרה של ערך שאינו ברשימה מטופל בלי שגיאה.</p>\n<p>טעות נפוצה היא למחוק תוך כדי מעבר ב-<code>for</code> על אותה רשימה: המחיקה מזיזה\nאת האיברים והלולאה מדלגת עליהם. הדרך הפייתונית והיעילה יותר היא\n<code>[x for x in nums if x != value]</code> — מעבר יחיד ב-O(n), לעומת O(n²) בגרסת\nה-<code>remove</code> החוזר.</p>",
  "tests": [
   {
    "name": "כמה מופעים",
    "code": "assert solve([1, 2, 1, 3], 1) == [2, 3]"
   },
   {
    "name": "כל הרשימה נמחקת",
    "code": "assert solve([4, 4, 4], 4) == []"
   },
   {
    "name": "ערך שלא קיים",
    "code": "assert solve([1, 2], 9) == [1, 2]"
   },
   {
    "name": "רשימה ריקה",
    "code": "assert solve([], 5) == []"
   },
   {
    "name": "המקור לא משתנה",
    "code": "data = [3, 3, 1]\nassert solve(data, 3) == [1]\nassert data == [3, 3, 1], 'אסור לשנות את הרשימה המקורית'"
   }
  ]
 },
 {
  "id": 63,
  "num": 63,
  "level": 3,
  "title": "כמה פעמים ואיפה",
  "diff": "med",
  "points": 20,
  "tags": [
   "רשימות",
   "index",
   "count",
   "טאפלים"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums, value)</code> שמחזירה <b>טאפל</b> בן שני איברים:</p>\n<ol>\n<li>כמה פעמים <code>value</code> מופיע ברשימה.</li>\n<li>האינדקס של המופע הראשון שלו.</li>\n</ol>\n<p>אם הערך אינו ברשימה כלל, האינדקס יהיה <code>-1</code>.</p>\n<pre>solve([1, 2, 1], 1)   ->  (2, 0)\nsolve([5, 9], 9)      ->  (1, 1)\nsolve([], 3)          ->  (0, -1)</pre>",
  "hint": "לרשימה יש שתי מתודות מוכנות שעונות בדיוק על שתי השאלות. שים לב שאחת מהן זורקת שגיאה כשהערך חסר — בדוק את המצב הזה לפני שאתה קורא לה.",
  "starter": "def solve(nums, value):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums, value):\n    count = nums.count(value)\n    if count == 0:\n        return (0, -1)           # index היה זורק ValueError\n    return (count, nums.index(value))\n",
  "explanation": "<p><code>count</code> סופר מופעים ומחזיר 0 כשאין אף אחד — הוא בטוח תמיד.\n<code>index</code> לעומת זאת זורק <code>ValueError</code> כשהערך חסר, ולכן חייבים לשמור\nעליו מאחורי בדיקה.</p>\n<p>הערך המוחזר הוא טאפל — מבנה סדור ו<b>בלתי משתנה</b> (immutable). זו הבחירה\nהטבעית להחזרת כמה ערכים קשורים מפונקציה אחת: הצרכן יכול לפרק אותם בשורה אחת\nעם <code>count, idx = solve(...)</code>.</p>",
  "tests": [
   {
    "name": "כמה מופעים",
    "code": "assert solve([1, 2, 1], 1) == (2, 0)"
   },
   {
    "name": "מופע יחיד",
    "code": "assert solve([5, 9], 9) == (1, 1)"
   },
   {
    "name": "ערך חסר",
    "code": "assert solve([5], 9) == (0, -1)"
   },
   {
    "name": "רשימה ריקה",
    "code": "assert solve([], 3) == (0, -1)"
   },
   {
    "name": "מחזיר טאפל",
    "code": "assert isinstance(solve([7, 7], 7), tuple), 'הערך המוחזר חייב להיות טאפל'"
   }
  ]
 },
 {
  "id": 64,
  "num": 64,
  "level": 3,
  "title": "מיון יורד בלי לפגוע במקור",
  "diff": "med",
  "points": 20,
  "tags": [
   "רשימות",
   "sort",
   "sorted",
   "reverse"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums)</code> שמחזירה רשימה חדשה עם אותם איברים,\nממוינים בסדר <b>יורד</b> (מהגדול לקטן).</p>\n<p>הרשימה המקורית חייבת להישאר בסדר שלה. כפילויות נשמרות.</p>\n<pre>solve([3, 1, 2])     ->  [3, 2, 1]\nsolve([2, 2, 1])     ->  [2, 2, 1]\nsolve([])            ->  []</pre>",
  "hint": "יש הבדל מהותי בין <code>list.sort()</code> שמשנה את הרשימה עצמה ומחזיר <code>None</code>, לבין <code>sorted()</code> שמחזיר רשימה חדשה. רק אחד מהם מתאים כאן.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    result = sorted(nums)    # sorted מחזיר רשימה חדשה, המקור נשאר\n    result.reverse()         # reverse משנה את result במקום\n    return result\n",
  "explanation": "<p>זהו ההבדל המרכזי בין שתי הצורות: <code>nums.sort()</code> ממיין <b>במקום</b>\n(in-place) ומחזיר <code>None</code>, בעוד <code>sorted(nums)</code> בונה רשימה חדשה\nוממוינת ומשאיר את המקור כמו שהוא. כתיבת <code>return nums.sort()</code> היא הטעות\nהנפוצה ביותר כאן — היא מחזירה <code>None</code>.</p>\n<p>אותו כלל חל על <code>reverse()</code> מול <code>reversed()</code>. כאן מותר להשתמש\nב-<code>reverse()</code> כי <code>result</code> כבר רשימה חדשה שאנחנו הבעלים שלה.\nקיצור שקול: <code>sorted(nums, reverse=True)</code>.</p>",
  "tests": [
   {
    "name": "מיון יורד",
    "code": "assert solve([3, 1, 2]) == [3, 2, 1]"
   },
   {
    "name": "כפילויות",
    "code": "assert solve([2, 2, 1]) == [2, 2, 1]"
   },
   {
    "name": "רשימה ריקה ואיבר יחיד",
    "code": "assert solve([]) == [] and solve([5]) == [5]"
   },
   {
    "name": "המקור לא משתנה",
    "code": "data = [1, 9, 4]\nassert solve(data) == [9, 4, 1]\nassert data == [1, 9, 4], 'אסור למיין את הרשימה המקורית'"
   }
  ]
 },
 {
  "id": 65,
  "num": 65,
  "level": 3,
  "title": "סכום כל שורה במטריצה",
  "diff": "med",
  "points": 20,
  "tags": [
   "מטריצות",
   "רשימות דו-ממדיות"
  ],
  "desc": "<p>מטריצה מיוצגת בפייתון כרשימה של רשימות: כל איבר ברשימה החיצונית הוא שורה.</p>\n<p>כתוב פונקציה <code>solve(matrix)</code> שמחזירה רשימה של סכומי השורות, לפי הסדר.</p>\n<pre>solve([[1, 2], [3, 4]])  ->  [3, 7]\nsolve([[]])              ->  [0]      # שורה אחת ריקה, סכומה 0\nsolve([])                ->  []       # אין שורות כלל</pre>",
  "hint": "כשעוברים בלולאה על מטריצה, כל איטרציה נותנת <b>שורה שלמה</b> — כלומר רשימה. אפשר לסכם אותה ישירות.",
  "starter": "def solve(matrix):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(matrix):\n    # כל row הוא רשימה, ולכן sum פועל עליו ישירות\n    return [sum(row) for row in matrix]\n",
  "explanation": "<p>מטריצה היא רשימה דו-ממדית: מעבר <code>for row in matrix</code> נותן בכל צעד\nרשימה פנימית, לא מספר בודד. לכן <code>sum(row)</code> עובד בלי לולאה מקוננת.</p>\n<p>ה-list comprehension מייצר רשימה חדשה באורך מספר השורות. שים לב לשני מקרי\nהקצה השונים: <code>[]</code> הוא מטריצה בלי שורות ולכן התוצאה ריקה, ואילו\n<code>[[]]</code> היא מטריצה עם שורה אחת ריקה — ולכן התוצאה <code>[0]</code>, כי\n<code>sum([])</code> הוא 0.</p>",
  "tests": [
   {
    "name": "מטריצה 2x2",
    "code": "assert solve([[1, 2], [3, 4]]) == [3, 7]"
   },
   {
    "name": "שורות באורכים שונים",
    "code": "assert solve([[5], [1, 2, 3]]) == [5, 6]"
   },
   {
    "name": "שורה ריקה",
    "code": "assert solve([[]]) == [0]"
   },
   {
    "name": "מטריצה ריקה",
    "code": "assert solve([]) == []"
   },
   {
    "name": "מספרים שליליים",
    "code": "assert solve([[-1, 1], [-2, -3]]) == [0, -5]"
   }
  ]
 },
 {
  "id": 66,
  "num": 66,
  "level": 3,
  "title": "טרנספוזיציה של מטריצה",
  "diff": "med",
  "points": 20,
  "tags": [
   "מטריצות",
   "רשימות דו-ממדיות",
   "לולאות מקוננות"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(matrix)</code> שמחזירה את <b>המטריצה המשוחלפת</b>\n(transpose): השורות הופכות לעמודות והעמודות לשורות.</p>\n<p>אפשר להניח שכל השורות באותו אורך. מטריצה ריקה מחזירה רשימה ריקה.</p>\n<pre>solve([[1, 2, 3], [4, 5, 6]])  ->  [[1, 4], [2, 5], [3, 6]]\nsolve([[1, 2, 3]])             ->  [[1], [2], [3]]\nsolve([])                      ->  []</pre>",
  "hint": "האיבר שנמצא בשורה r ובעמודה c במטריצה החדשה הוא בדיוק האיבר בשורה c ובעמודה r במקורית. חשוב מה גודל התוצאה: מספר השורות שלה הוא מספר העמודות של המקור.",
  "starter": "def solve(matrix):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(matrix):\n    if not matrix:\n        return []\n    rows = len(matrix)\n    cols = len(matrix[0])\n    # שורה חדשה c נבנית מהאיבר ה-c של כל שורה מקורית\n    return [[matrix[r][c] for r in range(rows)] for c in range(cols)]\n",
  "explanation": "<p>הרעיון המרכזי הוא החלפת התפקידים של האינדקסים: <code>new[c][r] == old[r][c]</code>.\nלכן הלולאה החיצונית רצה על העמודות של המקור (הן יהיו השורות החדשות), והפנימית\nעל השורות.</p>\n<p>שים לב לסדר הכתיבה ב-comprehension מקונן: הלולאה שמופיעה <b>ראשונה</b> היא\nהחיצונית. אם נהפוך את הסדר נקבל בחזרה את המטריצה המקורית.</p>\n<p>הסיבוכיות היא O(rows × cols) — כל איבר מועתק בדיוק פעם אחת. ניב חלופי וקצר:\n<code>[list(col) for col in zip(*matrix)]</code>.</p>",
  "tests": [
   {
    "name": "מטריצה 2x3",
    "code": "assert solve([[1, 2, 3], [4, 5, 6]]) == [[1, 4], [2, 5], [3, 6]]"
   },
   {
    "name": "שורה אחת",
    "code": "assert solve([[1, 2, 3]]) == [[1], [2], [3]]"
   },
   {
    "name": "עמודה אחת",
    "code": "assert solve([[1], [2]]) == [[1, 2]]"
   },
   {
    "name": "מטריצה ריקה",
    "code": "assert solve([]) == []"
   },
   {
    "name": "שחלוף כפול מחזיר את המקור",
    "code": "m = [[1, 2], [3, 4]]\nassert solve(solve(m)) == m"
   }
  ]
 },
 {
  "id": 67,
  "num": 67,
  "level": 3,
  "title": "סכומי האלכסונים",
  "diff": "med",
  "points": 20,
  "tags": [
   "מטריצות",
   "לולאות"
  ],
  "desc": "<p>נתונה מטריצה <b>ריבועית</b> בגודל n×n. כתוב פונקציה <code>solve(matrix)</code>\nשמחזירה טאפל <code>(main, anti)</code>:</p>\n<ul>\n<li><code>main</code> — סכום האלכסון הראשי, מהפינה השמאלית-עליונה לימנית-תחתונה.</li>\n<li><code>anti</code> — סכום האלכסון המשני, מהפינה הימנית-עליונה לשמאלית-תחתונה.</li>\n</ul>\n<pre>solve([[1, 2], [3, 5]])                 ->  (6, 5)    # 1+5 , 2+3\nsolve([[1, 2, 3], [4, 5, 6], [7, 8, 9]]) -> (15, 15)\nsolve([])                               ->  (0, 0)</pre>",
  "hint": "בשורה i, האיבר על האלכסון הראשי נמצא בעמודה i. על האלכסון המשני הוא נמצא בעמודה שמשלימה את i לאורך השורה פחות אחד.",
  "starter": "def solve(matrix):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(matrix):\n    n = len(matrix)\n    main = 0\n    anti = 0\n    for i in range(n):\n        main += matrix[i][i]            # (0,0), (1,1), (2,2)...\n        anti += matrix[i][n - 1 - i]    # (0,n-1), (1,n-2)...\n    return (main, anti)\n",
  "explanation": "<p>לולאה אחת מספיקה לשני האלכסונים, כי בכל שורה יש בדיוק איבר אחד מכל אלכסון.\nהנוסחה <code>n - 1 - i</code> \"מהפכת\" את האינדקס: כשהשורה 0 העמודה היא האחרונה,\nוכשהשורה האחרונה העמודה היא 0.</p>\n<p>הסיבוכיות היא O(n) ולא O(n²) — אנחנו לא סורקים את כל המטריצה אלא ניגשים ישירות\nל-2n תאים. במטריצה בגודל אי-זוגי התא המרכזי שייך לשני האלכסונים ולכן נספר פעמיים,\nפעם בכל סכום — וזו ההתנהגות המצופה.</p>",
  "tests": [
   {
    "name": "מטריצה 2x2",
    "code": "assert solve([[1, 2], [3, 5]]) == (6, 5)"
   },
   {
    "name": "מטריצה 3x3",
    "code": "assert solve([[1, 2, 3], [4, 5, 6], [7, 8, 9]]) == (15, 15)"
   },
   {
    "name": "תא יחיד",
    "code": "assert solve([[5]]) == (5, 5), 'תא בודד שייך לשני האלכסונים'"
   },
   {
    "name": "מטריצה ריקה",
    "code": "assert solve([]) == (0, 0)"
   },
   {
    "name": "ערכים שליליים",
    "code": "assert solve([[-1, 0], [0, -2]]) == (-3, 0)"
   }
  ]
 },
 {
  "id": 68,
  "num": 68,
  "level": 3,
  "title": "איתור ערך במטריצה",
  "diff": "med",
  "points": 20,
  "tags": [
   "מטריצות",
   "טאפלים",
   "enumerate"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(matrix, value)</code> שמחפשת את <code>value</code> במטריצה\nומחזירה טאפל <code>(שורה, עמודה)</code> של <b>המופע הראשון</b>, בסריקה שורה אחר שורה\nמשמאל לימין.</p>\n<p>אם הערך לא נמצא, החזר <code>(-1, -1)</code>. השורות יכולות להיות באורכים שונים.</p>\n<pre>solve([[1, 2], [3, 4]], 4)  ->  (1, 1)\nsolve([[7], [7]], 7)        ->  (0, 0)    # המופע הראשון\nsolve([[1]], 9)             ->  (-1, -1)</pre>",
  "hint": "שתי לולאות <code>enumerate</code> מקוננות נותנות גם את האינדקס וגם את הערך. ברגע שנמצאה התאמה אפשר להחזיר מיד — <code>return</code> יוצא משתי הלולאות בבת אחת.",
  "starter": "def solve(matrix, value):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(matrix, value):\n    for r, row in enumerate(matrix):\n        for c, current in enumerate(row):\n            if current == value:\n                return (r, c)      # יציאה מיידית מכל הלולאות\n    return (-1, -1)                # לא נמצא\n",
  "explanation": "<p><code>enumerate</code> מחזיר בכל צעד זוג <code>(אינדקס, ערך)</code>, ופירוק הטאפל\nבכותרת הלולאה חוסך את התחזוקה הידנית של מונה.</p>\n<p>ה-<code>return</code> מתוך הלולאה הפנימית מבטיח שנקבל את המופע הראשון ושהחיפוש\nנעצר מיד — זו הדרך הנקייה ביותר לצאת מלולאות מקוננות בפייתון, שבה אין\n<code>break</code> עם תווית.</p>\n<p><code>return (-1, -1)</code> מגיע רק כשכל הלולאות הסתיימו בלי התאמה. חשוב שהוא\nיהיה מחוץ ללולאות — אחרת הפונקציה תוותר כבר אחרי השורה הראשונה.</p>",
  "tests": [
   {
    "name": "נמצא באמצע",
    "code": "assert solve([[1, 2], [3, 4]], 4) == (1, 1)"
   },
   {
    "name": "המופע הראשון",
    "code": "assert solve([[7], [7]], 7) == (0, 0)"
   },
   {
    "name": "לא נמצא",
    "code": "assert solve([[1]], 9) == (-1, -1)"
   },
   {
    "name": "מטריצה ריקה",
    "code": "assert solve([], 1) == (-1, -1) and solve([[]], 1) == (-1, -1)"
   },
   {
    "name": "שורות באורכים שונים",
    "code": "assert solve([[1], [2, 3, 9]], 9) == (1, 2)"
   }
  ]
 },
 {
  "id": 69,
  "num": 69,
  "level": 3,
  "title": "סיכום בטאפל",
  "diff": "med",
  "points": 20,
  "tags": [
   "טאפלים",
   "אי-שינויות"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums)</code> שמחזירה <b>טאפל</b> בן שלושה איברים:\n<code>(מינימום, מקסימום, סכום)</code> של הרשימה.</p>\n<p>אם הרשימה ריקה החזר <code>(0, 0, 0)</code>.</p>\n<pre>solve([4, 1, 7])   ->  (1, 7, 12)\nsolve([5])         ->  (5, 5, 5)\nsolve([])          ->  (0, 0, 0)</pre>\n<p>טאפל הוא כמו רשימה, אבל <b>בלתי משתנה</b>: אי אפשר לשנות בו איבר או להוסיף לו.\nזו בדיוק הסיבה שהוא מתאים להחזרת \"רשומת תוצאה\" סגורה.</p>",
  "hint": "יש שלוש פונקציות מובנות שעונות על שלושת החלקים. כתיבת <code>(a, b, c)</code> בשורת ה-return מספיקה כדי לבנות טאפל.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    if not nums:\n        return (0, 0, 0)\n    return (min(nums), max(nums), sum(nums))\n",
  "explanation": "<p>טאפל (tuple) הוא רצף סדור ובלתי משתנה. ניסיון כמו <code>t[0] = 5</code> יזרוק\n<code>TypeError</code>, ולכן טאפל בטוח להחזרה: אף קורא לא יוכל \"לקלקל\" את התוצאה\nבטעות. הוא גם קטן יותר בזיכרון מרשימה, וניתן לשמש כמפתח במילון או כאיבר בסט —\nמה שרשימה לא יכולה.</p>\n<p><code>min</code> ו-<code>max</code> זורקים <code>ValueError</code> על רצף ריק, ולכן הבדיקה\nהמקדימה חיונית. <code>sum([])</code> דווקא מחזיר 0 בשקט.</p>\n<p>הצרכן של הפונקציה יכול לפרק את התוצאה בשורה אחת:\n<code>low, high, total = solve(nums)</code>.</p>",
  "tests": [
   {
    "name": "רשימה רגילה",
    "code": "assert solve([4, 1, 7]) == (1, 7, 12)"
   },
   {
    "name": "איבר יחיד",
    "code": "assert solve([5]) == (5, 5, 5)"
   },
   {
    "name": "רשימה ריקה",
    "code": "assert solve([]) == (0, 0, 0)"
   },
   {
    "name": "כפילויות ושליליים",
    "code": "assert solve([-2, -2, 3]) == (-2, 3, -1)"
   },
   {
    "name": "מחזיר טאפל ולא רשימה",
    "code": "assert isinstance(solve([1, 2]), tuple), 'צריך להחזיר טאפל'"
   }
  ]
 },
 {
  "id": 70,
  "num": 70,
  "level": 3,
  "title": "היפוך זוגות",
  "diff": "med",
  "points": 20,
  "tags": [
   "טאפלים",
   "tuple unpacking",
   "comprehension"
  ],
  "desc": "<p>נתונה רשימה של טאפלים, שכל אחד מהם בן שני איברים. כתוב פונקציה\n<code>solve(pairs)</code> שמחזירה רשימה חדשה שבה כל זוג הפוך.</p>\n<pre>solve([(1, 2), (3, 4)])   ->  [(2, 1), (4, 3)]\nsolve([(\"a\", \"b\")])       ->  [(\"b\", \"a\")]\nsolve([])                 ->  []</pre>",
  "hint": "אפשר לפרק את הטאפל כבר בכותרת הלולאה: <code>for a, b in pairs</code> נותן שני משתנים נפרדים בכל צעד, בלי אינדקסים.",
  "starter": "def solve(pairs):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(pairs):\n    # פירוק כל טאפל לשני משתנים, ובנייה מחדש בסדר הפוך\n    return [(b, a) for a, b in pairs]\n",
  "explanation": "<p>הכתיב <code>for a, b in pairs</code> הוא <b>tuple unpacking</b>: פייתון מפרק כל\nטאפל לשני שמות בעלי משמעות. זה קריא הרבה יותר מ-<code>p[0]</code> ו-<code>p[1]</code>,\nובנוסף מגן מפני שגיאות — אם באיזה זוג יש שלושה איברים, תתקבל שגיאה מפורשת ולא\nתוצאה שגויה בשקט.</p>\n<p>אותו מנגנון מאפשר גם את הניב המפורסם להחלפת ערכים:\n<code>a, b = b, a</code>. בצד ימין נבנה טאפל זמני, ואז הוא מפורק לצד שמאל.</p>",
  "tests": [
   {
    "name": "שני זוגות",
    "code": "assert solve([(1, 2), (3, 4)]) == [(2, 1), (4, 3)]"
   },
   {
    "name": "מחרוזות",
    "code": "assert solve([('a', 'b')]) == [('b', 'a')]"
   },
   {
    "name": "רשימה ריקה",
    "code": "assert solve([]) == []"
   },
   {
    "name": "כפילויות",
    "code": "assert solve([(5, 5), (5, 5)]) == [(5, 5), (5, 5)]"
   },
   {
    "name": "סוג האיברים",
    "code": "result = solve([(1, 2)])\nassert isinstance(result[0], tuple), 'האיברים חייבים להישאר טאפלים'"
   }
  ]
 },
 {
  "id": 71,
  "num": 71,
  "level": 3,
  "title": "טבלת תוצאות מזוגות",
  "diff": "med",
  "points": 20,
  "tags": [
   "טאפלים",
   "sorted",
   "key"
  ],
  "desc": "<p>נתונה רשימת זוגות <code>(שם, ניקוד)</code>. כתוב פונקציה <code>solve(pairs)</code>\nשמחזירה רשימה של <b>השמות בלבד</b>, מסודרים לפי ניקוד <b>יורד</b>. בשוויון ניקוד —\nלפי שם בסדר <b>עולה</b> (אלפביתי).</p>\n<pre>solve([(\"dana\", 5), (\"gil\", 9)])   ->  [\"gil\", \"dana\"]\nsolve([(\"gil\", 5), (\"dana\", 5)])   ->  [\"dana\", \"gil\"]     # שוויון -> לפי שם\nsolve([])                          ->  []</pre>",
  "hint": "אפשר להעביר ל-<code>sorted</code> פונקציית <code>key</code> שמחזירה טאפל. פייתון משווה טאפלים איבר-איבר, וסימן מינוס על מספר הופך את כיוון המיון שלו בלבד.",
  "starter": "def solve(pairs):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(pairs):\n    # מפתח מיון מורכב: ניקוד יורד (מינוס), ואז שם עולה\n    ordered = sorted(pairs, key=lambda pair: (-pair[1], pair[0]))\n    return [name for name, score in ordered]\n",
  "explanation": "<p>כש-<code>key</code> מחזירה טאפל, פייתון משווה קודם את האיבר הראשון, ורק בשוויון\nעובר לשני. כך מקבלים מיון לפי כמה קריטריונים בשורה אחת.</p>\n<p>הטריק <code>-pair[1]</code> הופך את כיוון המיון של הניקוד בלבד, בלי להשפיע על השם.\nזה עדיף על <code>reverse=True</code>, שהיה הופך <b>גם</b> את סדר השמות בשוויון.</p>\n<p>הטריק עובד רק על מספרים. עבור שדה טקסט שצריך למיין יורד, ממיינים בשני שלבים\nאו מסתמכים על היציבות (stability) של <code>sorted</code> — הוא לעולם לא מחליף סדר בין\nאיברים שווי-מפתח.</p>",
  "tests": [
   {
    "name": "מיון לפי ניקוד",
    "code": "assert solve([('dana', 5), ('gil', 9)]) == ['gil', 'dana']"
   },
   {
    "name": "שוויון ניקוד",
    "code": "assert solve([('gil', 5), ('dana', 5)]) == ['dana', 'gil']"
   },
   {
    "name": "רשימה ריקה",
    "code": "assert solve([]) == []"
   },
   {
    "name": "זוג יחיד",
    "code": "assert solve([('ari', 3)]) == ['ari']"
   },
   {
    "name": "שילוב",
    "code": "assert solve([('b', 1), ('a', 7), ('c', 7)]) == ['a', 'c', 'b']"
   }
  ]
 },
 {
  "id": 72,
  "num": 72,
  "level": 3,
  "title": "ספירת מופעים למילון",
  "diff": "med",
  "points": 20,
  "tags": [
   "מילונים",
   "יצירה",
   "לולאות"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(items)</code> שמקבלת רשימה ומחזירה <b>מילון</b>\n(dictionary — מבנה של זוגות מפתח-ערך) שבו כל איבר הוא מפתח, והערך הוא מספר\nהפעמים שהוא הופיע.</p>\n<pre>solve([\"a\", \"b\", \"a\"])  ->  {\"a\": 2, \"b\": 1}\nsolve([1, 1, 1])        ->  {1: 3}\nsolve([])               ->  {}</pre>",
  "hint": "אתחל מילון ריק ועבור על הרשימה. לכל איבר בדוק אם המפתח כבר קיים — אם כן הגדל את הערך, אחרת התחל מ-1.",
  "starter": "def solve(items):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(items):\n    counts = {}\n    for item in items:\n        if item in counts:\n            counts[item] += 1\n        else:\n            counts[item] = 1     # מופע ראשון\n    return counts\n",
  "explanation": "<p>מילון הוא טבלת גיבוב (hash map — מבנה שממפה מפתח לערך בגישה מהירה). בדיקת\n<code>item in counts</code> וגישה <code>counts[item]</code> לוקחות בממוצע O(1), ולכן\nהפונקציה כולה רצה ב-O(n).</p>\n<p>שים לב שהניסיון <code>counts[item] += 1</code> על מפתח שלא קיים זורק\n<code>KeyError</code> — לכן צריך את הענף השני, או קיצור נפוץ:\n<code>counts[item] = counts.get(item, 0) + 1</code>. בפייתון האמיתית יש גם\n<code>collections.Counter</code> שעושה בדיוק את זה.</p>",
  "tests": [
   {
    "name": "ספירה בסיסית",
    "code": "assert solve(['a', 'b', 'a']) == {'a': 2, 'b': 1}"
   },
   {
    "name": "איבר יחיד חוזר",
    "code": "assert solve([1, 1, 1]) == {1: 3}"
   },
   {
    "name": "רשימה ריקה",
    "code": "assert solve([]) == {}"
   },
   {
    "name": "בלי כפילויות",
    "code": "assert solve(['x', 'y']) == {'x': 1, 'y': 1}"
   },
   {
    "name": "סכום הערכים שווה לאורך",
    "code": "data = ['a', 'b', 'b', 'c']\nassert sum(solve(data).values()) == len(data)"
   }
  ]
 },
 {
  "id": 73,
  "num": 73,
  "level": 3,
  "title": "חשבון עם get",
  "diff": "med",
  "points": 20,
  "tags": [
   "מילונים",
   "get",
   "ברירת מחדל"
  ],
  "desc": "<p>נתון מילון <code>prices</code> שממפה שם מוצר למחיר, ורשימת מוצרים\n<code>basket</code>. כתוב פונקציה <code>solve(prices, basket)</code> שמחזירה את המחיר\nהכולל של הסל.</p>\n<p>מוצר שאינו מופיע במחירון נחשב כאילו מחירו <code>0</code> — ואסור שיגרום לשגיאה.\nמוצר שמופיע בסל פעמיים נספר פעמיים.</p>\n<pre>solve({\"lechem\": 5, \"chalav\": 6}, [\"lechem\", \"lechem\", \"chalav\"])  ->  16\nsolve({\"lechem\": 5}, [\"ugah\"])                                     ->  0\nsolve({}, [])                                                      ->  0</pre>",
  "hint": "גישה ישירה <code>prices[name]</code> תזרוק שגיאה על מפתח חסר. יש מתודה שמקבלת ערך ברירת מחדל ומחזירה אותו במקום לקרוס.",
  "starter": "def solve(prices, basket):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(prices, basket):\n    total = 0\n    for name in basket:\n        total += prices.get(name, 0)   # 0 אם המוצר לא במחירון\n    return total\n",
  "explanation": "<p><code>d.get(key, default)</code> היא הגרסה ה\"רכה\" של <code>d[key]</code>: במקום\nלזרוק <code>KeyError</code> על מפתח חסר, היא מחזירה את ברירת המחדל. אם לא מציינים\nברירת מחדל היא מחזירה <code>None</code>.</p>\n<p>זו התבנית הנכונה כשמפתח חסר הוא מצב <b>לגיטימי</b> ולא באג. כשמפתח חסר מעיד\nעל שגיאה אמיתית, דווקא עדיף להשאיר את <code>d[key]</code> שיקרוס בקול — כך הבאג\nמתגלה מוקדם ולא מתחבא מאחורי אפס שקט.</p>",
  "tests": [
   {
    "name": "סל רגיל",
    "code": "assert solve({'lechem': 5, 'chalav': 6}, ['lechem', 'lechem', 'chalav']) == 16"
   },
   {
    "name": "מוצר חסר",
    "code": "assert solve({'lechem': 5}, ['ugah']) == 0"
   },
   {
    "name": "סל ריק",
    "code": "assert solve({'lechem': 5}, []) == 0"
   },
   {
    "name": "מחירון ריק",
    "code": "assert solve({}, ['a', 'b']) == 0"
   },
   {
    "name": "שילוב קיים וחסר",
    "code": "assert solve({'a': 10}, ['a', 'zzz', 'a']) == 20"
   }
  ]
 },
 {
  "id": 74,
  "num": 74,
  "level": 3,
  "title": "בעל הניקוד הגבוה",
  "diff": "med",
  "points": 20,
  "tags": [
   "מילונים",
   "items",
   "לולאות"
  ],
  "desc": "<p>נתון מילון <code>scores</code> שממפה שם לניקוד. כתוב פונקציה\n<code>solve(scores)</code> שמחזירה את <b>השם</b> בעל הניקוד הגבוה ביותר.</p>\n<p>אם כמה שמות חולקים את הניקוד הגבוה, החזר את הראשון <b>אלפביתית</b>. אם המילון\nריק, החזר מחרוזת ריקה <code>\"\"</code>.</p>\n<pre>solve({\"dana\": 3, \"gil\": 7})   ->  \"gil\"\nsolve({\"gil\": 5, \"ari\": 5})    ->  \"ari\"      # שוויון -> אלפביתי\nsolve({})                      ->  \"\"</pre>",
  "hint": "עבור על <code>scores.items()</code> ושמור את המוביל הנוכחי. תנאי ההחלפה צריך לטפל בשני מצבים: ניקוד גדול יותר, או ניקוד שווה עם שם שקודם אלפביתית.",
  "starter": "def solve(scores):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(scores):\n    best_name = \"\"\n    best_score = None\n    for name, score in scores.items():\n        if best_score is None or score > best_score:\n            best_name, best_score = name, score\n        elif score == best_score and name < best_name:\n            best_name = name      # שובר שוויון אלפביתי\n    return best_name\n",
  "explanation": "<p><code>scores.items()</code> מחזיר בכל צעד זוג <code>(מפתח, ערך)</code>, ופירוק\nהטאפל בכותרת הלולאה נותן שני משתנים קריאים. שתי החלופות הן\n<code>scores.keys()</code> לשמות בלבד ו-<code>scores.values()</code> לערכים בלבד.</p>\n<p>האתחול של <code>best_score</code> ל-<code>None</code> (ולא ל-0) חשוב: אילו אתחלנו ל-0,\nמילון שכל ניקודיו שליליים היה מחזיר תשובה שגויה.</p>\n<p>קיצור פייתוני שקול: <code>min(scores, key=lambda k: (-scores[k], k))</code> —\nמפתח מיון מורכב שמחפש ניקוד מקסימלי ובשוויון שם מינימלי.</p>",
  "tests": [
   {
    "name": "מוביל יחיד",
    "code": "assert solve({'dana': 3, 'gil': 7}) == 'gil'"
   },
   {
    "name": "שוויון אלפביתי",
    "code": "assert solve({'gil': 5, 'ari': 5}) == 'ari'"
   },
   {
    "name": "מילון ריק",
    "code": "assert solve({}) == ''"
   },
   {
    "name": "מפתח יחיד",
    "code": "assert solve({'solo': -4}) == 'solo'"
   },
   {
    "name": "כל הערכים שליליים",
    "code": "assert solve({'a': -9, 'b': -2}) == 'b'"
   }
  ]
 },
 {
  "id": 75,
  "num": 75,
  "level": 3,
  "title": "מיזוג מילונים וניקוי אפסים",
  "diff": "med",
  "points": 20,
  "tags": [
   "מילונים",
   "עדכון",
   "מחיקה"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(base, updates)</code> שמחזירה מילון חדש:</p>\n<ol>\n<li>מתחילים מ-<code>base</code>.</li>\n<li>מוסיפים עליו את כל הזוגות מ-<code>updates</code>. במפתח שקיים בשניהם —\nהערך מ-<code>updates</code> מנצח.</li>\n<li>לבסוף <b>מוחקים</b> כל מפתח שערכו <code>0</code>.</li>\n</ol>\n<p>שני המילונים שהתקבלו חייבים להישאר ללא שינוי.</p>\n<pre>solve({\"a\": 1, \"b\": 0}, {\"b\": 2})   ->  {\"a\": 1, \"b\": 2}\nsolve({\"a\": 1}, {\"a\": 0})           ->  {}\nsolve({}, {})                       ->  {}</pre>",
  "hint": "התחל מעותק: <code>dict(base)</code>. למחיקה יש <code>del d[key]</code>, אבל אסור למחוק ממילון תוך כדי מעבר עליו — צריך קודם לאסוף את המפתחות לרשימה.",
  "starter": "def solve(base, updates):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(base, updates):\n    merged = dict(base)                  # עותק, כדי לא לשנות את המקור\n    for key, value in updates.items():\n        merged[key] = value              # מפתח קיים -> דריסה, חדש -> הוספה\n    # list() מצלם את המפתחות מראש, כדי שנוכל למחוק בבטחה\n    for key in list(merged.keys()):\n        if merged[key] == 0:\n            del merged[key]\n    return merged\n",
  "explanation": "<p>השמה <code>d[key] = value</code> משמשת גם להוספה וגם לעדכון — אין הבדל תחבירי\nביניהם. קיצור שקול לכל הלולאה הראשונה: <code>merged.update(updates)</code>.</p>\n<p>הנקודה הקריטית היא המחיקה: שינוי גודל המילון בזמן שעוברים עליו זורק\n<code>RuntimeError</code>. העטיפה <code>list(merged.keys())</code> יוצרת רשימה נפרדת של\nהמפתחות, ולכן המחיקה מהמילון לא מפריעה לאיטרציה.</p>\n<p>ל-<code>del</code> יש חלופה שימושית, <code>d.pop(key, default)</code>, שמחזירה את הערך\nשהוסר ולא קורסת על מפתח חסר.</p>",
  "tests": [
   {
    "name": "מיזוג ודריסה",
    "code": "assert solve({'a': 1, 'b': 0}, {'b': 2}) == {'a': 1, 'b': 2}"
   },
   {
    "name": "הכול נמחק",
    "code": "assert solve({'a': 1}, {'a': 0}) == {}"
   },
   {
    "name": "שני מילונים ריקים",
    "code": "assert solve({}, {}) == {}"
   },
   {
    "name": "עדכון ריק",
    "code": "assert solve({'x': 5}, {}) == {'x': 5}"
   },
   {
    "name": "המקורות לא משתנים",
    "code": "a = {'k': 0}\nb = {'k': 3}\nassert solve(a, b) == {'k': 3}\nassert a == {'k': 0} and b == {'k': 3}, 'אסור לשנות את המילונים שהתקבלו'"
   }
  ]
 },
 {
  "id": 76,
  "num": 76,
  "level": 3,
  "title": "קיבוץ מילים לפי אות ראשונה",
  "diff": "med",
  "points": 20,
  "tags": [
   "מילונים",
   "setdefault",
   "מילון של רשימות"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(words)</code> שמקבלת רשימת מילים ומחזירה מילון שבו\nכל מפתח הוא <b>אות ראשונה</b>, והערך הוא <b>רשימת</b> כל המילים שמתחילות בה —\nלפי סדר הופעתן ברשימה המקורית.</p>\n<pre>solve([\"apple\", \"avocado\", \"banana\"])\n    ->  {\"a\": [\"apple\", \"avocado\"], \"b\": [\"banana\"]}\nsolve([])   ->  {}</pre>\n<p>אפשר להניח שאין מילים ריקות.</p>",
  "hint": "הבעיה הקלאסית כאן היא \"האם הרשימה כבר קיימת למפתח\". למילון יש מתודה שמחזירה את הערך הקיים, ואם אין כזה — שותלת ערך ברירת מחדל ומחזירה אותו.",
  "starter": "def solve(words):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(words):\n    groups = {}\n    for word in words:\n        # setdefault מחזיר את הרשימה הקיימת, או יוצר [] חדשה ומחזיר אותה\n        groups.setdefault(word[0], []).append(word)\n    return groups\n",
  "explanation": "<p><code>d.setdefault(key, default)</code> עושה שני דברים בקריאה אחת: אם המפתח\nקיים היא מחזירה את ערכו, ואם לא — היא מכניסה את <code>default</code> למילון\n<b>ומחזירה אותו</b>. מכיוון שהיא מחזירה את הרשימה עצמה (ולא עותק), אפשר לעשות\nעליה <code>append</code> באותה שורה.</p>\n<p>זה שונה מ-<code>get</code>: <code>get</code> רק קוראת ולעולם לא כותבת למילון, ולכן\n<code>d.get(k, []).append(x)</code> היה הולך לאיבוד בשקט.</p>\n<p>התבנית \"מילון של רשימות\" היא הדרך הסטנדרטית לקבץ נתונים לפי מאפיין. חלופה\nמקובלת: <code>collections.defaultdict(list)</code>, שיוצרת את הרשימה אוטומטית בכל\nגישה למפתח חדש.</p>",
  "tests": [
   {
    "name": "קיבוץ בסיסי",
    "code": "assert solve(['apple', 'avocado', 'banana']) == {'a': ['apple', 'avocado'], 'b': ['banana']}"
   },
   {
    "name": "רשימה ריקה",
    "code": "assert solve([]) == {}"
   },
   {
    "name": "מילה יחידה",
    "code": "assert solve(['zoo']) == {'z': ['zoo']}"
   },
   {
    "name": "כפילויות נשמרות",
    "code": "assert solve(['cat', 'cat']) == {'c': ['cat', 'cat']}"
   },
   {
    "name": "הסדר נשמר",
    "code": "assert solve(['dog', 'ant', 'deer'])['d'] == ['dog', 'deer']"
   }
  ]
 },
 {
  "id": 77,
  "num": 77,
  "level": 3,
  "title": "ממוצע ציונים לכל תלמיד",
  "diff": "med",
  "points": 20,
  "tags": [
   "מילונים מקוננים",
   "ממוצע"
  ],
  "desc": "<p>נתון מילון מקונן שממפה שם תלמיד למילון של <code>{מקצוע: ציון}</code>.\nכתוב פונקציה <code>solve(data)</code> שמחזירה מילון חדש שממפה כל שם לממוצע\nהציונים שלו, <b>מעוגל לשתי ספרות</b> אחרי הנקודה.</p>\n<p>תלמיד בלי ציונים כלל יקבל <code>0</code>.</p>\n<pre>solve({\"dana\": {\"math\": 80, \"bio\": 90}})   ->  {\"dana\": 85.0}\nsolve({\"gal\": {}})                         ->  {\"gal\": 0}\nsolve({})                                  ->  {}</pre>",
  "hint": "בלולאה על המילון החיצוני, הערך שמתקבל הוא בעצמו מילון. אפשר לסכם את הערכים שלו עם <code>sum(...values())</code> ולחלק באורכו — רק היזהר מחלוקה באפס.",
  "starter": "def solve(data):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(data):\n    result = {}\n    for name, grades in data.items():\n        if grades:                    # מילון ריק נחשב False\n            average = sum(grades.values()) / len(grades)\n            result[name] = round(average, 2)\n        else:\n            result[name] = 0          # אין ציונים -> אין חלוקה\n    return result\n",
  "explanation": "<p>במילון מקונן, הערך של המילון החיצוני הוא מבנה שלם בפני עצמו. לכן\n<code>grades</code> בלולאה הוא מילון, ואפשר להפעיל עליו את כל מתודות המילון —\nכאן <code>values()</code> ו-<code>len()</code>.</p>\n<p>הבדיקה <code>if grades</code> מונעת <code>ZeroDivisionError</code>: מילון ריק נחשב\nfalsy, בדיוק כמו רשימה ריקה. זהו מקרה קצה שקל לפספס וששובר את הפונקציה בפועל.</p>\n<p><code>round(x, 2)</code> מעגל לשתי ספרות אחרי הנקודה. שים לב שהוא מחזיר\n<code>float</code>, ולכן <code>85.0</code> ולא <code>85</code> — אם כי בפייתון\n<code>85.0 == 85</code> מחזיר <code>True</code>.</p>",
  "tests": [
   {
    "name": "ממוצע שלם",
    "code": "assert solve({'dana': {'math': 80, 'bio': 90}}) == {'dana': 85.0}"
   },
   {
    "name": "עיגול לשתי ספרות",
    "code": "assert solve({'ari': {'a': 1, 'b': 2}}) == {'ari': 1.5}"
   },
   {
    "name": "תלמיד בלי ציונים",
    "code": "assert solve({'gal': {}}) == {'gal': 0}"
   },
   {
    "name": "מילון ריק",
    "code": "assert solve({}) == {}"
   },
   {
    "name": "כמה תלמידים",
    "code": "out = solve({'a': {'x': 100}, 'b': {'x': 60, 'y': 70}})\nassert out == {'a': 100.0, 'b': 65.0}"
   }
  ]
 },
 {
  "id": 78,
  "num": 78,
  "level": 3,
  "title": "סיכום מלאי מכמה סניפים",
  "diff": "med",
  "points": 20,
  "tags": [
   "מילונים מקוננים",
   "get",
   "צבירה"
  ],
  "desc": "<p>נתון מילון מקונן <code>{שם סניף: {מוצר: כמות}}</code>. כתוב פונקציה\n<code>solve(stores)</code> שמחזירה מילון שטוח <code>{מוצר: סך הכמות בכל הסניפים}</code>.</p>\n<pre>solve({\"tlv\": {\"lechem\": 3, \"chalav\": 1}, \"haifa\": {\"lechem\": 2}})\n    ->  {\"lechem\": 5, \"chalav\": 1}\nsolve({\"tlv\": {}})   ->  {}\nsolve({})            ->  {}</pre>",
  "hint": "שתי לולאות מקוננות: החיצונית על הסניפים, הפנימית על המוצרים שבסניף. לצבירה בטוחה על מפתח שאולי עוד לא קיים אפשר להשתמש ב-<code>get</code> עם ברירת מחדל 0.",
  "starter": "def solve(stores):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(stores):\n    totals = {}\n    for products in stores.values():       # לא צריך את שם הסניף\n        for name, quantity in products.items():\n            totals[name] = totals.get(name, 0) + quantity\n    return totals\n",
  "explanation": "<p>כשלא צריך את המפתח החיצוני, <code>stores.values()</code> קריא יותר מ-<code>items()</code>\nעם משתנה שלא בשימוש.</p>\n<p>הניב <code>totals[name] = totals.get(name, 0) + quantity</code> הוא לב הצבירה: הוא\nמטפל באותה שורה גם במוצר חדש (מתחיל מ-0) וגם במוצר קיים. בלי <code>get</code> היה\nצריך <code>if</code> נפרד למופע הראשון.</p>\n<p>התוצאה היא \"שיטוח\" (flatten) של מבנה דו-שכבתי לשכבה אחת. הסיבוכיות היא O(k),\nכאשר k הוא מספר זוגות המוצר-כמות הכולל בכל הסניפים.</p>",
  "tests": [
   {
    "name": "שני סניפים",
    "code": "assert solve({'tlv': {'lechem': 3, 'chalav': 1}, 'haifa': {'lechem': 2}}) == {'lechem': 5, 'chalav': 1}"
   },
   {
    "name": "סניף ריק",
    "code": "assert solve({'tlv': {}}) == {}"
   },
   {
    "name": "בלי סניפים",
    "code": "assert solve({}) == {}"
   },
   {
    "name": "סניף יחיד",
    "code": "assert solve({'tlv': {'a': 7}}) == {'a': 7}"
   },
   {
    "name": "אותו מוצר בשלושה סניפים",
    "code": "assert solve({'x': {'m': 1}, 'y': {'m': 1}, 'z': {'m': 1}}) == {'m': 3}"
   }
  ]
 },
 {
  "id": 79,
  "num": 79,
  "level": 3,
  "title": "משותפים וייחודיים",
  "diff": "med",
  "points": 20,
  "tags": [
   "סטים",
   "פעולות קבוצה"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(a, b)</code> שמקבלת שתי רשימות ומחזירה טאפל בן שני\nאיברים:</p>\n<ol>\n<li>רשימה <b>ממוינת</b> של הערכים שמופיעים בשתי הרשימות.</li>\n<li>רשימה <b>ממוינת</b> של הערכים שמופיעים ב-<code>a</code> בלבד.</li>\n</ol>\n<p>כפילויות נספרות פעם אחת בלבד.</p>\n<pre>solve([1, 2, 3], [2, 3, 4])   ->  ([2, 3], [1])\nsolve([1, 1, 2], [1])         ->  ([1], [2])\nsolve([], [1])                ->  ([], [])</pre>",
  "hint": "סט (set) הוא אוסף בלי כפילויות ובלי סדר. האופרטורים <code>&amp;</code> ו-<code>-</code> נותנים בדיוק חיתוך והפרש. אל תשכח למיין לפני ההחזרה, כי לסט אין סדר מובטח.",
  "starter": "def solve(a, b):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(a, b):\n    set_a = set(a)               # ההמרה מסירה כפילויות\n    set_b = set(b)\n    common = sorted(set_a & set_b)   # חיתוך\n    only_a = sorted(set_a - set_b)   # הפרש\n    return (common, only_a)\n",
  "explanation": "<p>סט הוא אוסף <b>לא סדור</b> של ערכים ייחודיים. ההמרה <code>set(a)</code> מסירה\nכפילויות בעלות O(n), ובדיקת שייכות בסט היא O(1) בממוצע — לעומת O(n) ברשימה.</p>\n<p>האופרטורים הקבוצתיים קוראים כמו מתמטיקה: <code>&amp;</code> חיתוך,\n<code>|</code> איחוד, <code>-</code> הפרש, <code>^</code> הפרש סימטרי. לכל אחד יש גם\nמתודה מקבילה (<code>intersection</code>, <code>union</code>...) שמקבלת כל iterable ולא\nרק סט.</p>\n<p>ה-<code>sorted</code> בסוף אינו קישוט: סדר האיברים בסט אינו מובטח, ולכן החזרת\n<code>list(set(...))</code> ישירות הייתה יוצרת תוצאה לא צפויה.</p>",
  "tests": [
   {
    "name": "חפיפה חלקית",
    "code": "assert solve([1, 2, 3], [2, 3, 4]) == ([2, 3], [1])"
   },
   {
    "name": "כפילויות",
    "code": "assert solve([1, 1, 2], [1]) == ([1], [2])"
   },
   {
    "name": "רשימה ריקה",
    "code": "assert solve([], [1]) == ([], [])"
   },
   {
    "name": "זרות לחלוטין",
    "code": "assert solve([1], [2]) == ([], [1])"
   },
   {
    "name": "זהות",
    "code": "assert solve([5, 5], [5]) == ([5], [])"
   }
  ]
 },
 {
  "id": 80,
  "num": 80,
  "level": 3,
  "title": "הפרש סימטרי והכלה",
  "diff": "med",
  "points": 20,
  "tags": [
   "סטים",
   "פעולות קבוצה",
   "issubset"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(a, b)</code> שמחזירה טאפל בן שני איברים:</p>\n<ol>\n<li>רשימה ממוינת של הערכים שנמצאים ב<b>אחת</b> מהרשימות אך לא בשתיהן\n(הפרש סימטרי).</li>\n<li>ערך בוליאני: האם כל ערכי <code>a</code> מוכלים ב-<code>b</code>.</li>\n</ol>\n<pre>solve([1, 2], [2, 3])   ->  ([1, 3], False)\nsolve([1], [1, 2])      ->  ([2], True)\nsolve([], [])           ->  ([], True)     # קבוצה ריקה מוכלת בכל קבוצה</pre>",
  "hint": "לסטים יש אופרטור להפרש סימטרי ומתודה שבודקת הכלה. שים לב שקבוצה ריקה מוכלת תמיד, וגם קבוצה מוכלת בעצמה.",
  "starter": "def solve(a, b):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(a, b):\n    set_a = set(a)\n    set_b = set(b)\n    diff = sorted(set_a ^ set_b)      # מה שנמצא רק באחד מהם\n    contained = set_a.issubset(set_b)\n    return (diff, contained)\n",
  "explanation": "<p>ההפרש הסימטרי <code>a ^ b</code> שקול ל-<code>(a - b) | (b - a)</code>: כל מה\nששייך לאחת הקבוצות ולא לשתיהן. זהו כלי נוח למציאת \"מה השתנה\" בין שני אוספים.</p>\n<p><code>issubset</code> בודקת הכלה ומחזירה <code>True</code> גם כשהקבוצות שוות. שתי\nעובדות שכדאי לזכור: הקבוצה הריקה מוכלת בכל קבוצה, וקבוצה מוכלת בעצמה.\nלבדיקת הכלה <b>ממש</b> (מוכלת בקבוצה וגם שונה ממנה) משתמשים באופרטור <code>&lt;</code>.</p>\n<p>המתודה המשלימה היא <code>isdisjoint</code> — האם אין בכלל איברים משותפים.</p>",
  "tests": [
   {
    "name": "חפיפה חלקית",
    "code": "assert solve([1, 2], [2, 3]) == ([1, 3], False)"
   },
   {
    "name": "הכלה",
    "code": "assert solve([1], [1, 2]) == ([2], True)"
   },
   {
    "name": "שתי רשימות ריקות",
    "code": "assert solve([], []) == ([], True)"
   },
   {
    "name": "כפילויות וזהות",
    "code": "assert solve([1, 1], [1]) == ([], True)"
   },
   {
    "name": "זרות",
    "code": "assert solve([1], [2]) == ([1, 2], False)"
   }
  ]
 },
 {
  "id": 81,
  "num": 81,
  "level": 3,
  "title": "הסרת כפילויות בשמירת סדר",
  "diff": "med",
  "points": 20,
  "tags": [
   "סטים",
   "רשימות",
   "seen"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(items)</code> שמחזירה רשימה חדשה בלי כפילויות,\nכאשר <b>סדר ההופעה הראשונה נשמר</b>.</p>\n<pre>solve([\"b\", \"a\", \"b\", \"c\"])  ->  [\"b\", \"a\", \"c\"]\nsolve([1, 1, 1])             ->  [1]\nsolve([])                    ->  []</pre>\n<p>שים לב: <code>sorted(set(items))</code> אינו פתרון — הוא הורס את הסדר המקורי.</p>",
  "hint": "החזק סט של \"מה כבר ראיתי\" לצד רשימת התוצאה. הסט משמש רק לבדיקה מהירה, והרשימה שומרת את הסדר.",
  "starter": "def solve(items):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(items):\n    seen = set()\n    result = []\n    for item in items:\n        if item not in seen:      # בדיקה ב-O(1) בממוצע\n            seen.add(item)\n            result.append(item)\n    return result\n",
  "explanation": "<p>זו תבנית ה-<b>seen set</b>: משתמשים בשני מבנים במקביל, כל אחד למה שהוא טוב בו.\nהסט נותן בדיקת שייכות ב-O(1) בממוצע, והרשימה שומרת על הסדר.</p>\n<p>אפשר היה לוותר על הסט ולבדוק <code>if item not in result</code>, אבל בדיקת שייכות\nברשימה היא O(n) — והאלגוריתם כולו היה מתדרדר מ-O(n) ל-O(n²).</p>\n<p>מגבלה שכדאי להכיר: איברים בסט חייבים להיות ניתנים לגיבוב (hashable). מספרים,\nמחרוזות וטאפלים מתאימים, אך רשימות ומילונים לא.</p>",
  "tests": [
   {
    "name": "סדר נשמר",
    "code": "assert solve(['b', 'a', 'b', 'c']) == ['b', 'a', 'c']"
   },
   {
    "name": "איבר יחיד חוזר",
    "code": "assert solve([1, 1, 1]) == [1]"
   },
   {
    "name": "רשימה ריקה",
    "code": "assert solve([]) == []"
   },
   {
    "name": "בלי כפילויות",
    "code": "assert solve([3, 1, 2]) == [3, 1, 2], 'הסדר המקורי חייב להישמר'"
   },
   {
    "name": "המקור לא משתנה",
    "code": "data = [1, 2, 1]\nassert solve(data) == [1, 2]\nassert data == [1, 2, 1], 'אסור לשנות את הרשימה המקורית'"
   }
  ]
 },
 {
  "id": 82,
  "num": 82,
  "level": 3,
  "title": "היפוך מילון",
  "diff": "med",
  "points": 20,
  "tags": [
   "מילונים",
   "המרות בין מבנים",
   "setdefault"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(mapping)</code> שמחזירה מילון \"הפוך\": כל <b>ערך</b>\nמהמילון המקורי הופך למפתח, והערך שלו הוא <b>רשימה ממוינת</b> של כל המפתחות\nשהצביעו עליו.</p>\n<p>רשימה, ולא ערך בודד, כי כמה מפתחות שונים יכולים לחלוק את אותו ערך.</p>\n<pre>solve({\"a\": 1, \"b\": 1, \"c\": 2})   ->  {1: [\"a\", \"b\"], 2: [\"c\"]}\nsolve({\"z\": 9})                   ->  {9: [\"z\"]}\nsolve({})                         ->  {}</pre>",
  "hint": "עבור על <code>items()</code> והחלף תפקידים: הערך הופך למפתח בתוצאה. שוב זו תבנית \"מילון של רשימות\" — ובסוף אל תשכח למיין כל רשימה.",
  "starter": "def solve(mapping):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(mapping):\n    inverted = {}\n    for key, value in mapping.items():\n        inverted.setdefault(value, []).append(key)   # החלפת התפקידים\n    for keys in inverted.values():\n        keys.sort()                                  # סדר קבוע ובלתי תלוי בקלט\n    return inverted\n",
  "explanation": "<p>היפוך מילון אינו סימטרי: המפתחות במילון ייחודיים, אבל הערכים לא. לכן ההיפוך\nהנאיבי <code>{v: k for k, v in mapping.items()}</code> מאבד מידע — מפתחות שחולקים\nערך דורסים זה את זה, ורק האחרון שורד.</p>\n<p>איסוף לרשימה משמר את כל המידע. המיון בסוף חשוב כדי שהתוצאה תהיה\n<b>דטרמיניסטית</b> ולא תלויה בסדר שבו הופיעו המפתחות בקלט.</p>\n<p>מגבלה: הערכים המקוריים הופכים למפתחות, ולכן הם חייבים להיות hashable. מילון\nשערכיו רשימות לא ניתן להיפוך בדרך הזו.</p>",
  "tests": [
   {
    "name": "ערך משותף",
    "code": "assert solve({'a': 1, 'b': 1, 'c': 2}) == {1: ['a', 'b'], 2: ['c']}"
   },
   {
    "name": "מפתח יחיד",
    "code": "assert solve({'z': 9}) == {9: ['z']}"
   },
   {
    "name": "מילון ריק",
    "code": "assert solve({}) == {}"
   },
   {
    "name": "מיון ללא תלות בסדר הקלט",
    "code": "assert solve({'b': 1, 'a': 1}) == {1: ['a', 'b']}"
   },
   {
    "name": "כל הערכים שונים",
    "code": "assert solve({'x': 1, 'y': 2}) == {1: ['x'], 2: ['y']}"
   }
  ]
 },
 {
  "id": 83,
  "num": 83,
  "level": 3,
  "title": "מיון רשומות לפי שני שדות",
  "diff": "med",
  "points": 20,
  "tags": [
   "sorted",
   "key",
   "מילונים",
   "רשומות"
  ],
  "desc": "<p>נתונה רשימה של רשומות, כל אחת מילון עם המפתחות <code>\"name\"</code>,\n<code>\"city\"</code> ו-<code>\"age\"</code>. כתוב פונקציה <code>solve(people)</code> שמחזירה\nרשימה של <b>השמות בלבד</b>, ממוינים לפי:</p>\n<ol>\n<li>עיר בסדר <b>עולה</b> (אלפביתי).</li>\n<li>ובתוך אותה עיר — גיל בסדר <b>יורד</b>.</li>\n</ol>\n<p>אם גם העיר וגם הגיל שווים, יש לשמור על סדר ההופעה המקורי.</p>\n<pre>solve([{\"name\": \"gil\", \"city\": \"tlv\", \"age\": 30},\n       {\"name\": \"ari\", \"city\": \"haifa\", \"age\": 25},\n       {\"name\": \"dan\", \"city\": \"tlv\", \"age\": 40}])\n    ->  [\"ari\", \"dan\", \"gil\"]</pre>",
  "hint": "פונקציית ה-<code>key</code> יכולה להחזיר טאפל של שני שדות. אחד מהם צריך למיין יורד — ועל מספרים אפשר להשיג זאת בלי <code>reverse=True</code>.",
  "starter": "def solve(people):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(people):\n    # עיר עולה, ואז גיל יורד (מינוס הופך את הכיוון של הגיל בלבד)\n    ordered = sorted(people, key=lambda person: (person[\"city\"], -person[\"age\"]))\n    return [person[\"name\"] for person in ordered]\n",
  "explanation": "<p>פונקציית <code>key</code> מחשבת לכל איבר \"מפתח מיון\", ופייתון ממיין לפי המפתחות\nהאלה. כשהמפתח הוא טאפל, ההשוואה היא לקסיקוגרפית: קודם השדה הראשון, ורק\nבשוויון עוברים לשני.</p>\n<p><code>reverse=True</code> לא היה מתאים כאן — הוא הופך את <b>כל</b> קריטריוני המיון,\nכולל שם העיר. סימן המינוס על הגיל הופך את כיוונו של שדה אחד בלבד.</p>\n<p><code>sorted</code> הוא <b>יציב</b> (stable): איברים שמפתח המיון שלהם זהה שומרים על\nסדרם המקורי. זו הסיבה שהדרישה האחרונה מתקיימת מאליה, וזו גם הסיבה שאפשר למיין\nלפי כמה קריטריונים במעברים נפרדים — מהמשני לראשי.</p>",
  "tests": [
   {
    "name": "שני שדות",
    "code": "people = [{'name': 'gil', 'city': 'tlv', 'age': 30}, {'name': 'ari', 'city': 'haifa', 'age': 25}, {'name': 'dan', 'city': 'tlv', 'age': 40}]\nassert solve(people) == ['ari', 'dan', 'gil']"
   },
   {
    "name": "רשימה ריקה",
    "code": "assert solve([]) == []"
   },
   {
    "name": "רשומה יחידה",
    "code": "assert solve([{'name': 'solo', 'city': 'x', 'age': 1}]) == ['solo']"
   },
   {
    "name": "יציבות בשוויון מלא",
    "code": "people = [{'name': 'b', 'city': 'c', 'age': 5}, {'name': 'a', 'city': 'c', 'age': 5}]\nassert solve(people) == ['b', 'a'], 'בשוויון מלא נשמר סדר ההופעה'"
   },
   {
    "name": "המקור לא משתנה",
    "code": "people = [{'name': 'x', 'city': 'b', 'age': 1}, {'name': 'y', 'city': 'a', 'age': 2}]\nassert solve(people) == ['y', 'x']\nassert people[0]['name'] == 'x', 'sorted לא אמור לשנות את הרשימה המקורית'"
   }
  ]
 },
 {
  "id": 84,
  "num": 84,
  "level": 3,
  "title": "טבלת המובילים",
  "diff": "med",
  "points": 20,
  "tags": [
   "sorted",
   "key",
   "מילונים",
   "המרות בין מבנים"
  ],
  "desc": "<p>נתון מילון <code>scores</code> שממפה שם לניקוד, ומספר שלם <code>k</code>.\nכתוב פונקציה <code>solve(scores, k)</code> שמחזירה רשימה של עד <code>k</code> טאפלים\n<code>(שם, ניקוד)</code> — המובילים בטבלה.</p>\n<p>המיון: ניקוד <b>יורד</b>, ובשוויון ניקוד — שם בסדר <b>עולה</b>. אם\n<code>k</code> גדול ממספר המשתתפים, החזר את כולם. אם <code>k</code> הוא 0 — החזר\nרשימה ריקה.</p>\n<pre>solve({\"ari\": 5, \"gil\": 9, \"dan\": 9}, 2)  ->  [(\"dan\", 9), (\"gil\", 9)]\nsolve({\"ari\": 5}, 10)                     ->  [(\"ari\", 5)]\nsolve({}, 3)                              ->  []</pre>",
  "hint": "<code>scores.items()</code> נותן רצף של טאפלים — בדיוק המבנה שצריך להחזיר. מיין אותו עם מפתח מורכב, ואז חתוך עם פרוסה. פרוסה לא קורסת גם כשהמספר גדול מהאורך.",
  "starter": "def solve(scores, k):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(scores, k):\n    # items() -> רצף של (שם, ניקוד); ממיינים ניקוד יורד ואז שם עולה\n    ordered = sorted(scores.items(), key=lambda pair: (-pair[1], pair[0]))\n    return ordered[:k]      # פרוסה בטוחה גם כש-k גדול מהאורך\n",
  "explanation": "<p>זהו שילוב של שלושת הרעיונות של הרמה הזו: <b>המרה בין מבנים</b> (מילון לרשימת\nטאפלים דרך <code>items()</code>), <b>מיון עם מפתח מורכב</b>, ו<b>פרוסה</b> לחיתוך\nהתוצאה.</p>\n<p><code>sorted</code> מקבל כל iterable ותמיד מחזיר <b>רשימה</b>, ולכן הפרוסה\n<code>[:k]</code> חוקית עליו גם אם המקור היה מילון.</p>\n<p>הפרוסה מטפלת מעצמה בשני מקרי הקצה: כאשר <code>k</code> גדול מהאורך מתקבלת כל\nהרשימה, וכאשר <code>k</code> הוא 0 מתקבלת רשימה ריקה — בלי שום <code>if</code>.\nלבחירת top-k ברשימות ענק עדיף אלגוריתם מבוסס ערימה ב-O(n log k), אך כאן המיון\nהמלא ב-O(n log n) פשוט וברור יותר.</p>",
  "tests": [
   {
    "name": "שני מובילים",
    "code": "assert solve({'ari': 5, 'gil': 9, 'dan': 9}, 2) == [('dan', 9), ('gil', 9)]"
   },
   {
    "name": "k גדול מהמילון",
    "code": "assert solve({'ari': 5}, 10) == [('ari', 5)]"
   },
   {
    "name": "מילון ריק",
    "code": "assert solve({}, 3) == []"
   },
   {
    "name": "k אפס",
    "code": "assert solve({'a': 1, 'b': 2}, 0) == []"
   },
   {
    "name": "סדר מלא",
    "code": "assert solve({'b': 1, 'a': 3, 'c': 3}, 3) == [('a', 3), ('c', 3), ('b', 1)]"
   }
  ]
 },
 {
  "id": 85,
  "num": 85,
  "level": 4,
  "title": "מחיר סופי עם ערכי ברירת מחדל",
  "diff": "med",
  "points": 25,
  "tags": [
   "פונקציות",
   "ערכי ברירת מחדל"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(price, discount=0.0, tax=0.17)</code> שמחשבת מחיר סופי:</p>\n<ul>\n<li>קודם מחילים את ההנחה: <code>price * (1 - discount)</code></li>\n<li>אחר כך מוסיפים מס: הכפלה ב-<code>(1 + tax)</code></li>\n<li>מחזירים את התוצאה מעוגלת לשתי ספרות אחרי הנקודה (<code>round(x, 2)</code>).</li>\n</ul>\n<p><b>ערכי ברירת מחדל</b> (default values) מאפשרים לקרוא לפונקציה בלי לספק את כל הארגומנטים.</p>\n<pre>solve(100)            -&gt; 117.0\nsolve(100, 0.1)       -&gt; 105.3\nsolve(200, 0.5, 0.0)  -&gt; 100.0</pre>",
  "hint": "פרמטר עם ערך ברירת מחדל נכתב בחתימה בצורה <code>שם=ערך</code>, וחייב לבוא אחרי הפרמטרים שאין להם ברירת מחדל.",
  "starter": "def solve(price, discount=0.0, tax=0.17):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(price, discount=0.0, tax=0.17):\n    after_discount = price * (1 - discount)\n    final = after_discount * (1 + tax)\n    return round(final, 2)\n",
  "explanation": "<p>הפרמטרים <code>discount</code> ו-<code>tax</code> מקבלים ערך ברירת מחדל בחתימת הפונקציה, ולכן\nקריאה כמו <code>solve(100)</code> תקינה: פייתון ממלא עבורנו <code>0.0</code> ו-<code>0.17</code>.</p>\n<p>סדר החישוב חשוב: הנחה ואז מס. <code>round</code> מונע מחישובי נקודה צפה להחזיר ערכים כמו\n<code>105.30000000000001</code>.</p>",
  "tests": [
   {
    "name": "מחיר בלי הנחה",
    "code": "assert solve(100) == 117.0, 'ציפינו 117.0'"
   },
   {
    "name": "עם הנחה",
    "code": "assert solve(100, 0.1) == 105.3, 'ציפינו 105.3'"
   },
   {
    "name": "בלי מס",
    "code": "assert solve(200, 0.5, 0.0) == 100.0, 'ציפינו 100.0'"
   },
   {
    "name": "מקרה קצה: מחיר אפס",
    "code": "assert solve(0) == 0.0, 'ציפינו 0.0'"
   },
   {
    "name": "עיגול לשתי ספרות",
    "code": "assert solve(9.99, 0.33) == 7.83, 'ציפינו 7.83'"
   }
  ]
 },
 {
  "id": 86,
  "num": 86,
  "level": 4,
  "title": "בניית כתובת URL עם ארגומנטים בשם",
  "diff": "med",
  "points": 25,
  "tags": [
   "פונקציות",
   "ארגומנטים עם שם"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(host, path=\"/\", port=80, secure=False)</code> שמחזירה מחרוזת URL בפורמט:</p>\n<pre>&lt;scheme&gt;://&lt;host&gt;:&lt;port&gt;&lt;path&gt;</pre>\n<p>כאשר <code>scheme</code> הוא <code>\"https\"</code> אם <code>secure</code> אמיתי, ואחרת <code>\"http\"</code>.</p>\n<p>הפונקציה צריכה לעבוד גם כשקוראים לה עם <b>ארגומנטים בשם</b> (keyword arguments) בכל סדר:</p>\n<pre>solve(\"example.com\")                      -&gt; \"http://example.com:80/\"\nsolve(\"a.io\", secure=True, port=443)      -&gt; \"https://a.io:443/\"\nsolve(port=8080, host=\"x.dev\")            -&gt; \"http://x.dev:8080/\"</pre>",
  "hint": "אין צורך בקוד מיוחד כדי לתמוך בארגומנטים בשם — פייתון עושה זאת לבד. רק ודא שסדר הפרמטרים בחתימה נכון, והשתמש ב-f-string כדי להרכיב את המחרוזת.",
  "starter": "def solve(host, path=\"/\", port=80, secure=False):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(host, path=\"/\", port=80, secure=False):\n    scheme = \"https\" if secure else \"http\"\n    return f\"{scheme}://{host}:{port}{path}\"\n",
  "explanation": "<p>כל פרמטר עם ערך ברירת מחדל יכול להימסר גם לפי מיקום וגם לפי שם. קריאה לפי שם\n(<code>port=8080</code>) הופכת את הקוד לקריא יותר ומשחררת אותנו מזכירת הסדר.</p>\n<p>הביטוי <code>\"https\" if secure else \"http\"</code> הוא ביטוי תנאי (conditional expression) —\nהוא מחזיר ערך, ולכן אפשר להשים אותו ישירות למשתנה.</p>",
  "tests": [
   {
    "name": "ברירות מחדל",
    "code": "assert solve(\"example.com\") == \"http://example.com:80/\", 'ציפינו http://example.com:80/'"
   },
   {
    "name": "מאובטח עם פורט",
    "code": "assert solve(\"a.io\", secure=True, port=443) == \"https://a.io:443/\""
   },
   {
    "name": "נתיב לפי מיקום",
    "code": "assert solve(\"b.co\", \"/docs\") == \"http://b.co:80/docs\""
   },
   {
    "name": "הכל בשם ובסדר הפוך",
    "code": "assert solve(port=8080, host=\"x.dev\") == \"http://x.dev:8080/\""
   },
   {
    "name": "מקרה קצה: host ריק",
    "code": "assert solve(\"\") == \"http://:80/\""
   }
  ]
 },
 {
  "id": 87,
  "num": 87,
  "level": 4,
  "title": "ממוצע עם מספר ארגומנטים משתנה",
  "diff": "med",
  "points": 25,
  "tags": [
   "פונקציות",
   "args*"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(*nums)</code> שמקבלת <b>כמות משתנה של ארגומנטים</b> ומחזירה את\nהממוצע שלהם, מעוגל לשתי ספרות. אם לא הועבר אף ארגומנט — החזר <code>0.0</code>.</p>\n<p>התחביר <code>*nums</code> אוסף את כל הארגומנטים לפי מיקום לתוך <b>tuple</b> בשם <code>nums</code>.</p>\n<pre>solve(1, 2, 3)     -&gt; 2.0\nsolve()            -&gt; 0.0\nsolve(*[1,2,3,4])  -&gt; 2.5</pre>",
  "hint": "בתוך הפונקציה <code>nums</code> הוא tuple רגיל — אפשר להפעיל עליו <code>len</code> ו-<code>sum</code>. אל תשכח לבדוק את המקרה שבו הוא ריק לפני החילוק.",
  "starter": "def solve(*nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(*nums):\n    if not nums:            # tuple ריק -> אין מה לחלק בו\n        return 0.0\n    return round(sum(nums) / len(nums), 2)\n",
  "explanation": "<p><code>*nums</code> הוא packing: כל הארגומנטים לפי מיקום נארזים ל-tuple. זה מאפשר לפונקציה\nלקבל אפס ארגומנטים, אחד, או מאה — בלי לשנות את החתימה.</p>\n<p>בצד הקריאה, <code>solve(*[1,2,3])</code> עושה את הפעולה ההפוכה — unpacking: פירוק הרשימה\nלארגומנטים נפרדים.</p>\n<p>המקרה הריק חייב טיפול מפורש, אחרת נקבל <code>ZeroDivisionError</code>.</p>",
  "tests": [
   {
    "name": "שלושה ערכים",
    "code": "assert solve(1, 2, 3) == 2.0, 'ציפינו 2.0'"
   },
   {
    "name": "מקרה קצה: בלי ארגומנטים",
    "code": "assert solve() == 0.0, 'ציפינו 0.0'"
   },
   {
    "name": "פריסת רשימה",
    "code": "assert solve(*[1, 2, 3, 4]) == 2.5, 'ציפינו 2.5'"
   },
   {
    "name": "ערך יחיד ושליליים",
    "code": "assert solve(5) == 5.0\nassert solve(-1, 1) == 0.0"
   },
   {
    "name": "עיגול",
    "code": "assert solve(1, 2) == 1.5\nassert solve(1, 1, 2) == 1.33"
   }
  ]
 },
 {
  "id": 88,
  "num": 88,
  "level": 4,
  "title": "תיאור הגדרות עם kwargs**",
  "diff": "med",
  "points": 25,
  "tags": [
   "פונקציות",
   "kwargs**"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(**options)</code> שמקבלת <b>ארגומנטים בשם בכמות משתנה</b> ומחזירה\nמחרוזת שמתארת אותם: כל זוג בפורמט <code>מפתח=ערך</code>, ממוינים לפי המפתח בסדר אלפביתי,\nמופרדים בפסיק ורווח. אם לא הועבר כלום — החזר מחרוזת ריקה.</p>\n<p>התחביר <code>**options</code> אוסף את כל הארגומנטים בשם לתוך <b>מילון</b>.</p>\n<pre>solve(b=2, a=1)   -&gt; \"a=1, b=2\"\nsolve()           -&gt; \"\"\nsolve(x=5)        -&gt; \"x=5\"</pre>",
  "hint": "<code>options</code> הוא מילון רגיל. עבור על <code>sorted(options)</code> או על <code>sorted(options.items())</code> ובנה רשימת מחרוזות, ואז חבר אותן עם <code>\", \".join(...)</code>.",
  "starter": "def solve(**options):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(**options):\n    parts = [f\"{key}={options[key]}\" for key in sorted(options)]\n    return \", \".join(parts)\n",
  "explanation": "<p><code>**options</code> אורז את כל הארגומנטים בשם למילון. מיון לפי מפתח מבטיח פלט יציב\nשלא תלוי בסדר הקריאה.</p>\n<p><code>join</code> על רשימה ריקה מחזיר מחרוזת ריקה — ולכן המקרה הקצה מטופל מעצמו, בלי\n<code>if</code> נוסף.</p>",
  "tests": [
   {
    "name": "שני מפתחות ממוינים",
    "code": "assert solve(b=2, a=1) == \"a=1, b=2\", 'ציפינו a=1, b=2'"
   },
   {
    "name": "מקרה קצה: בלי ארגומנטים",
    "code": "assert solve() == \"\", 'ציפינו מחרוזת ריקה'"
   },
   {
    "name": "מפתח יחיד",
    "code": "assert solve(x=5) == \"x=5\""
   },
   {
    "name": "פריסת מילון",
    "code": "assert solve(**{\"z\": 1, \"a\": \"hi\"}) == \"a=hi, z=1\""
   },
   {
    "name": "שלושה מפתחות בערבוביה",
    "code": "assert solve(m=1, a=2, z=3) == \"a=2, m=1, z=3\""
   }
  ]
 },
 {
  "id": 89,
  "num": 89,
  "level": 4,
  "title": "מנוע חישוב עם args* ופרמטרים keyword-only",
  "diff": "med",
  "points": 25,
  "tags": [
   "פונקציות",
   "args*",
   "keyword-only"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(*nums, mode=\"sum\", ndigits=2)</code>:</p>\n<ul>\n<li><code>mode=\"sum\"</code> — החזר את הסכום.</li>\n<li><code>mode=\"avg\"</code> — החזר את הממוצע.</li>\n<li><code>mode=\"max\"</code> — החזר את המקסימום.</li>\n<li>את התוצאה עגל ל-<code>ndigits</code> ספרות.</li>\n<li>אם <code>mode</code> אינו אחד משלושת הערכים — זרוק <code>ValueError</code>, עוד לפני כל חישוב.</li>\n<li>אם <code>mode</code> תקין ולא הועברו מספרים כלל — החזר <code>0</code>, בכל אחד משלושת המצבים.</li>\n</ul>\n<pre>solve(1, 2, 3)                       -&gt; 6\nsolve(1, 2, 3, mode=\"avg\")           -&gt; 2.0\nsolve(1, 2, mode=\"avg\", ndigits=1)   -&gt; 1.5</pre>",
  "hint": "פרמטרים שמופיעים <b>אחרי</b> <code>*nums</code> הם keyword-only: אפשר למסור אותם רק לפי שם. בסוף הפונקציה השתמש ב-<code>round(result, ndigits)</code>, ולזריקת שגיאה השתמש ב-<code>raise ValueError(...)</code>.",
  "starter": "def solve(*nums, mode=\"sum\", ndigits=2):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(*nums, mode=\"sum\", ndigits=2):\n    if mode not in (\"sum\", \"avg\", \"max\"):\n        raise ValueError(\"mode לא מוכר: \" + str(mode))\n    if not nums:\n        return 0\n    if mode == \"sum\":\n        result = sum(nums)\n    elif mode == \"avg\":\n        result = sum(nums) / len(nums)\n    else:\n        result = max(nums)\n    return round(result, ndigits)\n",
  "explanation": "<p>כל פרמטר שמוגדר אחרי <code>*args</code> הוא <b>keyword-only</b>: פייתון לא ישייך לו ארגומנט\nלפי מיקום, כי <code>*nums</code> בולע את כולם. זו דרך מצוינת לכפות קריאות קריאות.</p>\n<p>בדיקת התקינות של <code>mode</code> נעשית ראשונה — כך גם קריאה בלי מספרים כלל מגלה טעות\nבשם המצב, ולא מחזירה בשקט <code>0</code>.</p>",
  "tests": [
   {
    "name": "סכום כברירת מחדל",
    "code": "assert solve(1, 2, 3) == 6, 'ציפינו 6'"
   },
   {
    "name": "ממוצע",
    "code": "assert solve(1, 2, 3, mode=\"avg\") == 2.0, 'ציפינו 2.0'"
   },
   {
    "name": "מקסימום ועיגול",
    "code": "assert solve(1, 2, mode=\"max\") == 2\nassert solve(1, 2, mode=\"avg\", ndigits=1) == 1.5"
   },
   {
    "name": "מקרה קצה: בלי מספרים",
    "code": "assert solve() == 0\nassert solve(mode=\"avg\") == 0"
   },
   {
    "name": "mode לא חוקי זורק ValueError",
    "code": "try:\n    solve(1, 2, mode=\"median\")\n    raise AssertionError('ציפינו ValueError')\nexcept ValueError:\n    pass"
   }
  ]
 },
 {
  "id": 90,
  "num": 90,
  "level": 4,
  "title": "החזרת מינימום, מקסימום וממוצע",
  "diff": "med",
  "points": 25,
  "tags": [
   "פונקציות",
   "החזרת כמה ערכים"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums)</code> שמחזירה <b>שלושה ערכים</b> בבת אחת:\n<code>(מינימום, מקסימום, ממוצע)</code>. הממוצע מעוגל לשתי ספרות.</p>\n<p>אם הרשימה ריקה — החזר <code>(None, None, None)</code>.</p>\n<pre>solve([3, 1, 2])   -&gt; (1, 3, 2.0)\nsolve([])          -&gt; (None, None, None)\n\nlo, hi, avg = solve([-2, 4])   # פירוק לשלושה משתנים</pre>",
  "hint": "בפייתון <code>return a, b, c</code> מחזיר למעשה tuple יחיד. בצד הקורא אפשר לפרק אותו לשלושה משתנים בשורה אחת.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    if not nums:\n        return None, None, None   # שלושת הערכים נארזים ל-tuple\n    return min(nums), max(nums), round(sum(nums) / len(nums), 2)\n",
  "explanation": "<p>פייתון לא באמת מחזיר \"כמה ערכים\": הוא אורז אותם ל-tuple אחד. הפירוק בצד הקורא\n(<code>lo, hi, avg = solve(...)</code>) נקרא tuple unpacking.</p>\n<p>החזרת <code>(None, None, None)</code> לרשימה ריקה שומרת על <b>חוזה אחיד</b> — הקורא תמיד\nמקבל שלושה ערכים ויכול לפרק אותם, גם במקרה הקצה.</p>",
  "tests": [
   {
    "name": "רשימה רגילה",
    "code": "assert solve([3, 1, 2]) == (1, 3, 2.0), 'ציפינו (1, 3, 2.0)'"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == (None, None, None)"
   },
   {
    "name": "איבר יחיד",
    "code": "assert solve([5]) == (5, 5, 5.0)"
   },
   {
    "name": "פירוק לשלושה משתנים",
    "code": "lo, hi, avg = solve([-2, 4])\nassert lo == -2 and hi == 4 and avg == 1.0"
   },
   {
    "name": "שליליים בלבד",
    "code": "assert solve([-5, -1, -3]) == (-5, -1, -3.0)"
   }
  ]
 },
 {
  "id": 91,
  "num": 91,
  "level": 4,
  "title": "ניתוח טקסט שמחזיר שלושה נתונים",
  "diff": "med",
  "points": 25,
  "tags": [
   "פונקציות",
   "החזרת כמה ערכים",
   "מחרוזות"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(text)</code> שמנתחת משפט ומחזירה שלושה ערכים:</p>\n<ol>\n<li>מספר המילים,</li>\n<li>מספר התווים בלי רווחים,</li>\n<li>המילה הארוכה ביותר (במקרה של תיקו — הראשונה שמופיעה).</li>\n</ol>\n<p>מחרוזת ריקה או מחרוזת של רווחים בלבד מחזירה <code>(0, 0, \"\")</code>.</p>\n<pre>solve(\"hello big world\")  -&gt; (3, 13, \"hello\")\nsolve(\"\")                 -&gt; (0, 0, \"\")</pre>",
  "hint": "<code>text.split()</code> בלי ארגומנט מתעלם מרווחים כפולים ומרווחים בקצוות. את המילה הארוכה אפשר למצוא עם <code>max(words, key=len)</code> — שמחזיר את הראשונה במקרה של תיקו.",
  "starter": "def solve(text):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(text):\n    words = text.split()\n    if not words:\n        return 0, 0, \"\"\n    chars = sum(len(w) for w in words)\n    longest = max(words, key=len)   # max מחזיר את הראשון בתיקו\n    return len(words), chars, longest\n",
  "explanation": "<p><code>split()</code> ללא ארגומנט חותך לפי כל רצף של רווחים, ולכן רווחים כפולים או בקצוות\nלא יוצרים מילים ריקות.</p>\n<p>ספירת התווים ללא רווחים היא בדיוק סכום אורכי המילים — אין צורך לסרוק את המחרוזת שוב.</p>\n<p><code>max(..., key=len)</code> משווה לפי אורך אך מחזיר את האיבר עצמו, ובתיקו מחזיר את\nהראשון שנתקל בו — בדיוק ההתנהגות שהוגדרה.</p>",
  "tests": [
   {
    "name": "משפט רגיל",
    "code": "assert solve(\"hello big world\") == (3, 13, \"hello\"), 'ציפינו (3, 13, hello)'"
   },
   {
    "name": "מקרה קצה: מחרוזת ריקה",
    "code": "assert solve(\"\") == (0, 0, \"\")"
   },
   {
    "name": "מילה יחידה",
    "code": "assert solve(\"a\") == (1, 1, \"a\")"
   },
   {
    "name": "רווחים כפולים ובקצוות",
    "code": "assert solve(\"  two   words  \") == (2, 8, \"words\")"
   },
   {
    "name": "תיקו מחזיר את הראשונה",
    "code": "n, c, w = solve(\"cat dog\")\nassert n == 2 and c == 6 and w == \"cat\""
   }
  ]
 },
 {
  "id": 92,
  "num": 92,
  "level": 4,
  "title": "מלכודת ברירת המחדל המשתנה",
  "diff": "med",
  "points": 25,
  "tags": [
   "פונקציות",
   "mutable default",
   "מלכודות"
  ],
  "desc": "<p>הקוד הבא נראה תמים לגמרי — ומכיל אחד הבאגים המפורסמים בפייתון:</p>\n<pre>def add_item(item, cart=[]):\n    cart.append(item)\n    return cart\n\nadd_item(\"חלב\")   # ['חלב']\nadd_item(\"לחם\")   # ['חלב', 'לחם']  &lt;-- למה?!</pre>\n<p>ערך ברירת המחדל מחושב <b>פעם אחת</b>, כשהפונקציה מוגדרת — ולא בכל קריאה. לכן כל\nהקריאות חולקות <b>אותה רשימה עצמה</b>.</p>\n<p>כתוב את <code>solve(item, cart=None)</code> בצורה נכונה:</p>\n<ul>\n<li>אם <code>cart</code> הוא <code>None</code> — צור רשימה חדשה וריקה.</li>\n<li>הוסף אליה את <code>item</code> והחזר את הרשימה.</li>\n<li>אם נמסרה רשימה קיימת — הוסף אליה <b>אותה</b> (ולא לעותק) והחזר אותה.</li>\n</ul>\n<pre>solve(\"חלב\")            -&gt; [\"חלב\"]\nsolve(\"לחם\")            -&gt; [\"לחם\"]   # ולא [\"חלב\", \"לחם\"]\nc = [\"a\"]; solve(\"b\", c) -&gt; [\"a\", \"b\"]  # ואותו אובייקט c</pre>",
  "hint": "הדפוס המקובל נקרא sentinel: ברירת המחדל היא <code>None</code> (אובייקט קבוע ובלתי משתנה), ובשורה הראשונה של הפונקציה בודקים <code>if cart is None:</code> ויוצרים רשימה חדשה.",
  "starter": "def solve(item, cart=None):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(item, cart=None):\n    if cart is None:        # sentinel: רשימה חדשה בכל קריאה\n        cart = []\n    cart.append(item)\n    return cart\n",
  "explanation": "<p>ערכי ברירת המחדל נוצרים פעם אחת בזמן הגדרת הפונקציה ונשמרים איתה. אם ברירת המחדל\nהיא אובייקט <b>משתנה</b> (mutable) — רשימה, מילון, קבוצה — כל שינוי בו נשמר בין הקריאות.</p>\n<p>הפתרון: ברירת מחדל <code>None</code> (אובייקט בלתי-משתנה), ויצירת האובייקט האמיתי בתוך\nגוף הפונקציה — קוד שרץ מחדש בכל קריאה.</p>\n<p>שים לב שהשוואה נעשית ב-<code>is None</code> ולא ב-<code>== None</code>: כך רשימה ריקה שנמסרה\nבמפורש (<code>[]</code>, שערכה שקרי) לא תוחלף בטעות ברשימה חדשה.</p>",
  "tests": [
   {
    "name": "שתי קריאות עצמאיות",
    "code": "a = solve(\"חלב\")\nb = solve(\"לחם\")\nassert a == [\"חלב\"] and b == [\"לחם\"], 'הקריאות חולקות רשימה'"
   },
   {
    "name": "קריאה שלישית עדיין נקייה",
    "code": "assert solve(\"x\") == [\"x\"], 'ציפינו [x]'"
   },
   {
    "name": "רשימה שנמסרה במפורש מתעדכנת במקום",
    "code": "c = [\"a\"]\nd = solve(\"b\", c)\nassert d == [\"a\", \"b\"] and d is c"
   },
   {
    "name": "מקרה קצה: רשימה ריקה מפורשת",
    "code": "e = []\nassert solve(1, e) == [1] and e == [1]"
   },
   {
    "name": "לולאה של קריאות",
    "code": "assert [solve(i) for i in range(3)] == [[0], [1], [2]]"
   }
  ]
 },
 {
  "id": 93,
  "num": 93,
  "level": 4,
  "title": "מונה גלובלי עם global",
  "diff": "med",
  "points": 25,
  "tags": [
   "פונקציות",
   "scope",
   "global"
  ],
  "desc": "<p>בקוד קיים משתנה גלובלי <code>TOTAL</code> שמתחיל ב-<code>0</code>. השלם שתי פונקציות:</p>\n<ul>\n<li><code>add(x)</code> — מוסיפה את <code>x</code> ל-<code>TOTAL</code> ומחזירה את הערך החדש.</li>\n<li><code>reset()</code> — מאפסת את <code>TOTAL</code> ומחזירה <code>0</code>.</li>\n</ul>\n<p>השמה למשתנה בתוך פונקציה יוצרת כברירת מחדל משתנה <b>מקומי</b>. כדי לשנות באמת את\nהמשתנה הגלובלי צריך להצהיר <code>global TOTAL</code> בתוך הפונקציה.</p>\n<pre>reset()   -&gt; 0\nadd(5)    -&gt; 5\nadd(3)    -&gt; 8\nTOTAL     -&gt; 8</pre>",
  "hint": "בלי <code>global</code>, השורה <code>TOTAL = TOTAL + x</code> תזרוק שגיאה: פייתון מזהה את ההשמה, מסמן את <code>TOTAL</code> כמקומי, ואז הקריאה שלו לפני ההשמה נכשלת.",
  "starter": "TOTAL = 0\n\ndef add(x):\n    # כתוב כאן\n    pass\n\ndef reset():\n    # כתוב כאן\n    pass\n",
  "solution": "TOTAL = 0\n\ndef add(x):\n    global TOTAL          # בלי זה TOTAL היה משתנה מקומי\n    TOTAL = TOTAL + x\n    return TOTAL\n\ndef reset():\n    global TOTAL\n    TOTAL = 0\n    return TOTAL\n",
  "explanation": "<p>כלל ה-scope בפייתון: קריאה של שם מחפשת בסדר מקומי → עוטף → גלובלי → builtins.\nאבל <b>השמה</b> לשם בתוך פונקציה הופכת אותו אוטומטית למקומי לכל אורך הפונקציה.</p>\n<p>ההצהרה <code>global TOTAL</code> אומרת למפרש: ההשמות כאן מתייחסות למשתנה ברמת המודול.</p>\n<p>בפועל, מצב גלובלי משותף מקשה על בדיקות ועל קוד מקבילי — בהמשך נראה איך closures\nנותנים מצב פרטי לכל מופע במקום משתנה גלובלי אחד.</p>",
  "tests": [
   {
    "name": "איפוס מחזיר אפס",
    "code": "assert reset() == 0, 'ציפינו 0'"
   },
   {
    "name": "הוספה בודדת",
    "code": "reset()\nassert add(5) == 5, 'ציפינו 5'"
   },
   {
    "name": "הוספות מצטברות",
    "code": "reset()\nassert add(5) == 5\nassert add(3) == 8, 'ציפינו 8'"
   },
   {
    "name": "המשתנה הגלובלי באמת התעדכן",
    "code": "reset()\nadd(7)\nassert TOTAL == 7, 'TOTAL לא התעדכן'"
   },
   {
    "name": "מקרה קצה: שליליים ואיפוס",
    "code": "reset()\nadd(-4)\nassert TOTAL == -4\nassert reset() == 0 and TOTAL == 0"
   }
  ]
 },
 {
  "id": 94,
  "num": 94,
  "level": 4,
  "title": "מפעל של פונקציות כפל (closure)",
  "diff": "med",
  "points": 25,
  "tags": [
   "פונקציות",
   "closure"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(n)</code> שמחזירה <b>פונקציה חדשה</b>. הפונקציה המוחזרת מקבלת\nמספר ומחזירה אותו מוכפל ב-<code>n</code>.</p>\n<p>פונקציה פנימית שזוכרת משתנה מהסביבה שבה נוצרה נקראת <b>closure</b> (סגור).</p>\n<pre>double = solve(2)\ndouble(5)      -&gt; 10\n\ntriple = solve(3)\ntriple(5)      -&gt; 15\ndouble(5)      -&gt; 10   # כל סגור זוכר את ה-n שלו</pre>",
  "hint": "הגדר <code>def inner(x): ...</code> בתוך <code>solve</code>, השתמש בתוכה ב-<code>n</code>, והחזר את <code>inner</code> עצמה — בלי סוגריים, כי אנחנו מחזירים את הפונקציה ולא קוראים לה.",
  "starter": "def solve(n):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(n):\n    def inner(x):\n        return x * n     # n נלכד מהסביבה העוטפת\n    return inner         # מחזירים את הפונקציה עצמה, לא קוראים לה\n",
  "explanation": "<p>כשפונקציה מוגדרת בתוך פונקציה אחרת, היא שומרת הפניה למשתנים של הסביבה העוטפת.\nגם אחרי ש-<code>solve</code> סיימה לרוץ, <code>inner</code> ממשיכה לראות את <code>n</code>.</p>\n<p>כל קריאה ל-<code>solve</code> יוצרת <b>מופע חדש</b> של <code>inner</code> עם <code>n</code> משלו,\nולכן <code>double</code> ו-<code>triple</code> לא מפריעים זה לזה.</p>\n<p>ההבדל בין <code>return inner</code> ל-<code>return inner()</code> קריטי: הראשון מחזיר אובייקט\nפונקציה, השני מנסה להפעיל אותה מיד.</p>",
  "tests": [
   {
    "name": "הכפלה בשניים",
    "code": "double = solve(2)\nassert double(5) == 10, 'ציפינו 10'"
   },
   {
    "name": "סגורים עצמאיים",
    "code": "d = solve(2)\nt = solve(10)\nassert d(3) == 6 and t(3) == 30, 'הסגורים מתערבבים'"
   },
   {
    "name": "מקרה קצה: אפס ושלילי",
    "code": "assert solve(0)(7) == 0\nassert solve(-1)(7) == -7"
   },
   {
    "name": "יצירת סגורים בלולאה",
    "code": "fs = [solve(i) for i in range(3)]\nassert [f(10) for f in fs] == [0, 10, 20]"
   },
   {
    "name": "מוחזרת פונקציה ולא מספר",
    "code": "assert callable(solve(4)), 'צריך להחזיר פונקציה'"
   }
  ]
 },
 {
  "id": 95,
  "num": 95,
  "level": 4,
  "title": "צובר עם זיכרון פרטי",
  "diff": "med",
  "points": 25,
  "tags": [
   "פונקציות",
   "closure",
   "מצב"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(start=0)</code> שמחזירה פונקציית <b>צובר</b> (accumulator):\nכל קריאה אליה מוסיפה מספר לסכום הפנימי ומחזירה את הסכום המצטבר.</p>\n<pre>acc = solve()\nacc(10)   -&gt; 10\nacc(5)    -&gt; 15\n\nother = solve(100)\nother(0)  -&gt; 100     # מצב פרטי לכל צובר\nacc(1)    -&gt; 16</pre>\n<p><b>הערה חשובה על הסביבה:</b> המילה <code>nonlocal</code> אינה נתמכת במנוע שמריץ אותך.\nכדי לשמור מצב משתנה בתוך סגור, החזק אותו בתוך אובייקט משתנה — למשל רשימה בת איבר\nאחד <code>box = [start]</code> ואז <code>box[0] += x</code>.</p>",
  "hint": "השמה כמו <code>total = total + x</code> בתוך הפונקציה הפנימית תיצור משתנה מקומי חדש. במקום זאת <b>שנה</b> אובייקט קיים במקום — <code>box[0] += x</code> אינה השמה לשם <code>box</code> אלא שינוי של תוכן הרשימה.",
  "starter": "def solve(start=0):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(start=0):\n    box = [start]        # מיכל משתנה שמחזיק את המצב\n\n    def acc(x):\n        box[0] += x      # שינוי במקום, לא השמה לשם החיצוני\n        return box[0]\n\n    return acc\n",
  "explanation": "<p>סגור יכול <b>לקרוא</b> משתנים מהסביבה העוטפת בחופשיות, אבל השמה לשם כזה הופכת אותו\nלמקומי. בפייתון רגיל פותרים זאת עם <code>nonlocal</code>; כאן משתמשים בטריק הקלאסי —\nמחזיקים את המצב בתוך רשימה ומעדכנים את התא שלה.</p>\n<p>הרשימה <code>box</code> נוצרת מחדש בכל קריאה ל-<code>solve</code>, ולכן לכל צובר יש מצב פרטי\nמשלו. זו בעצם גרסה מינימלית של אובייקט עם שדה.</p>",
  "tests": [
   {
    "name": "צבירה בסיסית",
    "code": "acc = solve()\nassert acc(10) == 10 and acc(5) == 15, 'ציפינו 10 ואז 15'"
   },
   {
    "name": "צוברים עצמאיים",
    "code": "a1 = solve()\na2 = solve()\na1(1)\nassert a2(100) == 100, 'הצוברים חולקים מצב'"
   },
   {
    "name": "מקרה קצה: ערך התחלתי ושליליים",
    "code": "acc = solve(100)\nassert acc(0) == 100\nassert acc(-50) == 50"
   },
   {
    "name": "סדרת קריאות",
    "code": "acc = solve()\nassert [acc(i) for i in range(1, 5)] == [1, 3, 6, 10]"
   },
   {
    "name": "מוחזרת פונקציה",
    "code": "assert callable(solve()), 'צריך להחזיר פונקציה'"
   }
  ]
 },
 {
  "id": 96,
  "num": 96,
  "level": 4,
  "title": "הפעלת רשימת פונקציות",
  "diff": "med",
  "points": 25,
  "tags": [
   "פונקציות",
   "פונקציות כאובייקטים"
  ],
  "desc": "<p>בפייתון פונקציה היא אובייקט לכל דבר: אפשר לשמור אותה במשתנה, ברשימה או במילון,\nולהעביר אותה כארגומנט.</p>\n<p>כתוב פונקציה <code>solve(funcs, x)</code> שמקבלת רשימת פונקציות וערך אחד, ומחזירה רשימה\nשל התוצאות — כל פונקציה מופעלת על <code>x</code>, לפי הסדר.</p>\n<pre>solve([abs, str], -3)   -&gt; [3, \"-3\"]\nsolve([], 5)            -&gt; []\nsolve([len], \"abc\")     -&gt; [3]</pre>",
  "hint": "רשימה של פונקציות היא רשימה רגילה. עבור עליה, ולכל איבר <code>f</code> חשב <code>f(x)</code>. list comprehension יעשה זאת בשורה אחת.",
  "starter": "def solve(funcs, x):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(funcs, x):\n    return [f(x) for f in funcs]\n",
  "explanation": "<p>מאחר שפונקציות הן אובייקטים מדרגה ראשונה (first-class), <code>abs</code> בלי סוגריים הוא\nפשוט הפניה לאובייקט הפונקציה, ו-<code>abs(-3)</code> הוא הפעלה שלו.</p>\n<p>הדפוס הזה — אוסף של פעולות שמופעלות על אותו קלט — הוא הבסיס לרעיונות כמו pipeline\nשל טרנספורמציות ולמערכות תוספים (plugins).</p>",
  "tests": [
   {
    "name": "שתי פונקציות מובנות",
    "code": "assert solve([abs, str], -3) == [3, \"-3\"], 'ציפינו [3, -3]'"
   },
   {
    "name": "מקרה קצה: רשימת פונקציות ריקה",
    "code": "assert solve([], 5) == []"
   },
   {
    "name": "פונקציה מוגדרת על ידי המשתמש",
    "code": "def inc(v):\n    return v + 1\nassert solve([inc, inc], 1) == [2, 2]"
   },
   {
    "name": "פונקציה על מחרוזת",
    "code": "assert solve([len, str.upper], \"abc\") == [3, \"ABC\"]"
   },
   {
    "name": "שמירת הסדר",
    "code": "assert solve([lambda v: v * 2, lambda v: v - 1], 10) == [20, 9]"
   }
  ]
 },
 {
  "id": 97,
  "num": 97,
  "level": 4,
  "title": "קיבוץ לפי פונקציית מפתח",
  "diff": "med",
  "points": 25,
  "tags": [
   "פונקציות",
   "פונקציה כפרמטר",
   "מילונים"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(items, key_func)</code> שמקבלת רשימה ו<b>פונקציה כפרמטר</b>,\nומחזירה מילון: לכל ערך שמחזירה <code>key_func</code> מתאימה רשימת האיברים שהניבו אותו,\nלפי סדר הופעתם המקורי.</p>\n<pre>solve([1, 2, 3, 4], lambda x: x % 2)   -&gt; {1: [1, 3], 0: [2, 4]}\nsolve([\"aa\", \"b\", \"cc\"], len)          -&gt; {2: [\"aa\", \"cc\"], 1: [\"b\"]}\nsolve([], len)                         -&gt; {}</pre>",
  "hint": "עבור על האיברים, חשב <code>k = key_func(item)</code>, ואז השתמש ב-<code>result.setdefault(k, []).append(item)</code> כדי ליצור את הרשימה בפעם הראשונה ולהוסיף אליה תמיד.",
  "starter": "def solve(items, key_func):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(items, key_func):\n    groups = {}\n    for item in items:\n        k = key_func(item)\n        groups.setdefault(k, []).append(item)   # יוצר רשימה ריקה בפעם הראשונה\n    return groups\n",
  "explanation": "<p>העברת פונקציה כפרמטר הופכת את הקיבוץ לגנרי לחלוטין: אותו קוד מקבץ לפי זוגיות,\nלפי אורך, לפי אות ראשונה — הכל תלוי ב-<code>key_func</code> שמסרו לו.</p>\n<p><code>setdefault(k, [])</code> מחזיר את הערך הקיים אם המפתח קיים, ואחרת משבץ ומחזיר את\nברירת המחדל — כך נמנעת בדיקה מפורשת <code>if k not in groups</code>.</p>\n<p>סיבוכיות: מעבר יחיד, O(n) קריאות ל-<code>key_func</code>.</p>",
  "tests": [
   {
    "name": "קיבוץ לפי זוגיות",
    "code": "assert solve([1, 2, 3, 4], lambda x: x % 2) == {1: [1, 3], 0: [2, 4]}"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([], len) == {}"
   },
   {
    "name": "קיבוץ לפי אורך",
    "code": "assert solve([\"aa\", \"b\", \"cc\"], len) == {2: [\"aa\", \"cc\"], 1: [\"b\"]}"
   },
   {
    "name": "קיבוץ לפי אות ראשונה",
    "code": "assert solve([\"Ann\", \"bob\", \"Al\"], lambda w: w[0].lower()) == {\"a\": [\"Ann\", \"Al\"], \"b\": [\"bob\"]}"
   },
   {
    "name": "קבוצה אחת בלבד",
    "code": "assert solve([2, 4, 6], lambda x: \"even\") == {\"even\": [2, 4, 6]}"
   }
  ]
 },
 {
  "id": 98,
  "num": 98,
  "level": 4,
  "title": "מיון מילים עם lambda",
  "diff": "med",
  "points": 25,
  "tags": [
   "lambda",
   "sorted",
   "מיון"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(words)</code> שמחזירה רשימה <b>חדשה</b> של המילים, ממוינת לפי\nאורך בסדר עולה; מילים באותו אורך ימוינו ביניהן בסדר אלפביתי.</p>\n<p>הרשימה המקורית לא תשתנה.</p>\n<pre>solve([\"banana\", \"kiwi\", \"fig\", \"apple\"])\n    -&gt; [\"fig\", \"kiwi\", \"apple\", \"banana\"]\n\nsolve([\"bb\", \"aa\", \"c\"])  -&gt; [\"c\", \"aa\", \"bb\"]</pre>",
  "hint": "<code>sorted</code> ממיין לפי הערך שמחזירה פונקציית ה-<code>key</code>. אם ה-key מחזיר <b>tuple</b>, ההשוואה נעשית לפי האיבר הראשון, ובתיקו לפי השני. כאן ה-key הטבעי הוא <code>(len(w), w)</code>.",
  "starter": "def solve(words):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(words):\n    # tuple כ-key: קודם לפי אורך, ובתיקו לפי סדר אלפביתי\n    return sorted(words, key=lambda w: (len(w), w))\n",
  "explanation": "<p><code>sorted</code> מחזיר רשימה חדשה ולא נוגע במקור (בניגוד ל-<code>list.sort()</code>\nשממיין במקום).</p>\n<p>הטריק המרכזי הוא <b>key מורכב</b>: tuple שמושווה לקסיקוגרפית — קודם לפי האיבר הראשון,\nורק בתיקו לפי הבא. זו הדרך הנקייה למיון לפי כמה קריטריונים בבת אחת.</p>\n<p><code>lambda</code> הוא פשוט קיצור להגדרת פונקציה קטנה במקום, בלי <code>def</code> ובלי שם.</p>",
  "tests": [
   {
    "name": "מיון לפי אורך",
    "code": "assert solve([\"banana\", \"kiwi\", \"fig\", \"apple\"]) == [\"fig\", \"kiwi\", \"apple\", \"banana\"]"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == []"
   },
   {
    "name": "שובר שוויון אלפביתי",
    "code": "assert solve([\"bb\", \"aa\", \"c\"]) == [\"c\", \"aa\", \"bb\"]"
   },
   {
    "name": "איבר יחיד",
    "code": "assert solve([\"x\"]) == [\"x\"]"
   },
   {
    "name": "המקור לא משתנה",
    "code": "w = [\"bb\", \"a\"]\nassert solve(w) == [\"a\", \"bb\"]\nassert w == [\"bb\", \"a\"], 'הרשימה המקורית שונתה'"
   }
  ]
 },
 {
  "id": 99,
  "num": 99,
  "level": 4,
  "title": "צינור עיבוד עם map ו-filter",
  "diff": "hard",
  "points": 30,
  "tags": [
   "lambda",
   "map",
   "filter"
  ],
  "desc": "<p>קיבלת רשימת מחרוזות ממקור נתונים מלוכלך. כתוב <code>solve(values)</code> שעושה\nשלושה שלבים:</p>\n<ol>\n<li>מנקה רווחים מסביב לכל מחרוזת;</li>\n<li>משאיר רק מחרוזות שמייצגות מספר שלם (ספרות בלבד, אולי עם מינוס מוביל);</li>\n<li>מהמספרים שנשארו — מחזיר את הריבועים של <b>הזוגיים</b> בלבד, לפי הסדר המקורי.</li>\n</ol>\n<pre>solve([\" 4 \", \"abc\", \"3\", \"-2\", \"10\"])   -&gt; [16, 4, 100]\nsolve([])                                -&gt; []\nsolve([\"a\", \"b\"])                        -&gt; []</pre>",
  "hint": "בדיקת \"מספר שלם\" נוחה עם <code>s.lstrip(\"-\").isdigit()</code> — אבל שים לב שמחרוזת <code>\"-\"</code> לבדה תיתן מחרוזת ריקה, ו-<code>\"\".isdigit()</code> הוא <code>False</code>. שים לב גם ש-<code>lstrip</code> מסיר <b>כל</b> המינוסים המובילים, ולכן הניב הזה מתאים רק כשמובטח מינוס אחד לכל היותר — כמו בתרגיל הזה. אפשר לשרשר <code>map</code> ו-<code>filter</code>, או להשתמש ב-comprehension עם תנאי.",
  "starter": "def solve(values):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(values):\n    cleaned = map(lambda s: s.strip(), values)\n    numeric = filter(lambda s: s.lstrip(\"-\").isdigit(), cleaned)\n    numbers = map(int, numeric)\n    evens = filter(lambda n: n % 2 == 0, numbers)\n    return list(map(lambda n: n * n, evens))\n",
  "explanation": "<p><code>map(f, it)</code> מחיל פונקציה על כל איבר; <code>filter(p, it)</code> משאיר רק איברים\nשעבורם התנאי אמיתי. שניהם מחזירים <b>איטרטורים עצלים</b> — הם לא מחשבים דבר עד\nשמושכים מהם ערכים, ולכן שרשור שלהם לא יוצר רשימות ביניים.</p>\n<p><code>list(...)</code> בסוף הוא שממש את הצינור.</p>\n<p><code>lstrip(\"-\")</code> מסיר מינוס מוביל כדי ש-<code>isdigit</code> יעבוד גם על שליליים;\nהמקרה של <code>\"-\"</code> לבדו נופל כי מחרוזת ריקה אינה ספרות.</p>",
  "tests": [
   {
    "name": "צינור מלא",
    "code": "assert solve([\" 4 \", \"abc\", \"3\", \"-2\", \"10\"]) == [16, 4, 100]"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == []"
   },
   {
    "name": "שום דבר לא עובר סינון",
    "code": "assert solve([\"a\", \"b\", \"-\", \"1.5\"]) == []"
   },
   {
    "name": "אפס הוא זוגי",
    "code": "assert solve([\"0\"]) == [0]"
   },
   {
    "name": "רק אי-זוגיים",
    "code": "assert solve([\"-3\", \"7\", \" 9 \"]) == []"
   },
   {
    "name": "שליליים זוגיים",
    "code": "assert solve([\"-4\", \"-6\"]) == [16, 36]"
   }
  ]
 },
 {
  "id": 100,
  "num": 100,
  "level": 4,
  "title": "דירוג תלמידים לפי כמה קריטריונים",
  "diff": "hard",
  "points": 30,
  "tags": [
   "sorted",
   "lambda",
   "מיון"
  ],
  "desc": "<p>קיבלת רשימת רשומות תלמידים, כל אחת tuple בצורה <code>(שם, ציון, גיל)</code>.\nכתוב <code>solve(records)</code> שמחזיר רשימת <b>שמות</b> בלבד, ממוינת כך:</p>\n<ol>\n<li>ציון גבוה קודם (סדר יורד);</li>\n<li>בתיקו בציון — לפי שם בסדר אלפביתי עולה.</li>\n</ol>\n<pre>solve([(\"דנה\", 90, 20), (\"אבי\", 95, 22), (\"גיל\", 90, 19)])\n    -&gt; [\"אבי\", \"גיל\", \"דנה\"]\n\nsolve([])  -&gt; []</pre>",
  "hint": "אי אפשר להשתמש ב-<code>reverse=True</code> כאן, כי הוא היה הופך גם את המיון האלפביתי. הפתרון הרגיל למיון מעורב עולה/יורד על מפתח מספרי: להפוך את הסימן — <code>key=lambda r: (-r[1], r[0])</code>.",
  "starter": "def solve(records):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(records):\n    # מינוס על הציון = סדר יורד, השם נשאר בסדר עולה\n    ordered = sorted(records, key=lambda r: (-r[1], r[0]))\n    return [name for name, grade, age in ordered]\n",
  "explanation": "<p>מיון לפי כמה קריטריונים נעשה עם key שמחזיר tuple. ההשוואה לקסיקוגרפית: קודם\nהאיבר הראשון, ורק בתיקו השני.</p>\n<p>כשצריך כיוונים <b>שונים</b> לשדות שונים, <code>reverse=True</code> לא מספיק כי הוא הופך את\nכל המפתח. לשדה מספרי הפתרון הפשוט הוא לשלול אותו (<code>-grade</code>). לשדה טקסטואלי אין\nטריק כזה — שם היינו נדרשים למיון יציב בשני שלבים.</p>\n<p>מיון פייתון <b>יציב</b>: איברים שווים לפי המפתח שומרים על סדרם היחסי המקורי.</p>",
  "tests": [
   {
    "name": "מיון לפי ציון ואז שם",
    "code": "assert solve([(\"דנה\", 90, 20), (\"אבי\", 95, 22), (\"גיל\", 90, 19)]) == [\"אבי\", \"גיל\", \"דנה\"]"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == []"
   },
   {
    "name": "רשומה יחידה",
    "code": "assert solve([(\"a\", 70, 30)]) == [\"a\"]"
   },
   {
    "name": "כל הציונים שווים",
    "code": "assert solve([(\"c\", 50, 1), (\"a\", 50, 2), (\"b\", 50, 3)]) == [\"a\", \"b\", \"c\"]"
   },
   {
    "name": "ציונים שליליים",
    "code": "assert solve([(\"x\", -5, 1), (\"y\", 0, 2)]) == [\"y\", \"x\"]"
   },
   {
    "name": "המקור לא משתנה",
    "code": "recs = [(\"b\", 1, 1), (\"a\", 2, 2)]\nassert solve(recs) == [\"a\", \"b\"]\nassert recs == [(\"b\", 1, 1), (\"a\", 2, 2)], 'הרשימה המקורית שונתה'"
   }
  ]
 },
 {
  "id": 101,
  "num": 101,
  "level": 4,
  "title": "list comprehension מקוננת עם תנאי",
  "diff": "hard",
  "points": 30,
  "tags": [
   "comprehension",
   "רשימות"
  ],
  "desc": "<p>כתוב <code>solve(matrix)</code> שמקבל רשימה של רשימות מספרים ומחזיר רשימה <b>שטוחה</b>\nאחת: כל המספרים החיוביים (גדולים מאפס), כפול 2, לפי סדר הקריאה שורה אחר שורה.</p>\n<p>ממש את זה ב-<b>list comprehension מקוננת</b> אחת (comprehension = הבנת רשימה: תחביר\nמקוצר ליצירת רשימה מתוך איטרציה).</p>\n<pre>solve([[1, -2, 3], [0, 4]])  -&gt; [2, 6, 8]\nsolve([])                    -&gt; []\nsolve([[-1, -2]])            -&gt; []</pre>",
  "hint": "בקומפריהנשן מקוננת סדר הלולאות זהה לסדר שהיית כותב בלולאות רגילות: <code>[... for row in matrix for x in row if ...]</code> — הלולאה החיצונית ראשונה.",
  "starter": "def solve(matrix):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(matrix):\n    return [x * 2 for row in matrix for x in row if x > 0]\n",
  "explanation": "<p>בקומפריהנשן מקוננת, <code>for</code> שמאלי הוא הלולאה החיצונית ו-<code>for</code> ימני הוא\nהפנימית — בדיוק כמו סדר הכתיבה בלולאות מקוננות רגילות. ה-<code>if</code> בסוף מסנן את\nהאיברים לפני שהם נכנסים לרשימה.</p>\n<p>שורות ריקות ומטריצה ריקה מטופלות מאליהן: אין על מה לעבור, ולכן התוצאה ריקה — אין\nצורך ב-<code>if</code> מיוחד למקרי הקצה.</p>\n<p>סיבוכיות: O(k) כאשר k הוא מספר האיברים הכולל.</p>",
  "tests": [
   {
    "name": "מטריצה עם שליליים ואפסים",
    "code": "assert solve([[1, -2, 3], [0, 4]]) == [2, 6, 8]"
   },
   {
    "name": "מקרה קצה: מטריצה ריקה",
    "code": "assert solve([]) == []"
   },
   {
    "name": "שורות ריקות",
    "code": "assert solve([[], []]) == []"
   },
   {
    "name": "אין חיוביים בכלל",
    "code": "assert solve([[-1, -2]]) == []"
   },
   {
    "name": "מטריצה גדולה יותר",
    "code": "m = [[i for i in range(5)] for _ in range(3)]\nassert solve(m) == [2, 4, 6, 8, 2, 4, 6, 8, 2, 4, 6, 8]"
   },
   {
    "name": "שורה בודדת",
    "code": "assert solve([[7]]) == [14]"
   }
  ]
 },
 {
  "id": 102,
  "num": 102,
  "level": 4,
  "title": "היפוך מילון עם dict comprehension",
  "diff": "hard",
  "points": 30,
  "tags": [
   "comprehension",
   "מילונים"
  ],
  "desc": "<p>נתון מילון <code>שם -&gt; ציון</code>. כתוב <code>solve(scores)</code> שמחזיר מילון\n<b>הפוך</b>: <code>ציון -&gt; שם</code>, אבל <b>רק</b> עבור ציונים שמופיעים פעם אחת בלבד\nבמילון המקורי. ציון שחוזר אצל יותר משם אחד — יורד מהתוצאה, כי ההיפוך שלו אינו חד-משמעי.</p>\n<pre>solve({\"a\": 90, \"b\": 80, \"c\": 90})  -&gt; {80: \"b\"}\nsolve({})                           -&gt; {}\nsolve({\"x\": 1})                     -&gt; {1: \"x\"}\nsolve({\"a\": 5, \"b\": 5})             -&gt; {}</pre>",
  "hint": "קודם ספור כמה פעמים מופיע כל ציון (מילון ספירה או <code>list.count</code> על רשימת הערכים), ואז בנה dict comprehension עם תנאי שמשאיר רק ציונים שהספירה שלהם היא 1.",
  "starter": "def solve(scores):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(scores):\n    counts = {}\n    for value in scores.values():\n        counts[value] = counts.get(value, 0) + 1\n    # dict comprehension עם תנאי: רק ערכים ייחודיים\n    return {value: name for name, value in scores.items() if counts[value] == 1}\n",
  "explanation": "<p>מילון ממפה מפתח יחיד לערך, אבל ערכים יכולים לחזור. לכן היפוך נאיבי\n(<code>{v: k for k, v in d.items()}</code>) מאבד מידע בשקט — הערך האחרון דורס.</p>\n<p>הפתרון: לספור מראש את שכיחות הערכים במעבר אחד, ואז לסנן בקומפריהנשן. שתי הפעולות\nיחד הן O(n).</p>\n<p><code>dict.get(key, 0)</code> הוא הדרך הקצרה לספירה בלי לבדוק אם המפתח קיים.</p>",
  "tests": [
   {
    "name": "ציון כפול יורד",
    "code": "assert solve({\"a\": 90, \"b\": 80, \"c\": 90}) == {80: \"b\"}"
   },
   {
    "name": "מקרה קצה: מילון ריק",
    "code": "assert solve({}) == {}"
   },
   {
    "name": "מפתח יחיד",
    "code": "assert solve({\"x\": 1}) == {1: \"x\"}"
   },
   {
    "name": "כל הערכים כפולים",
    "code": "assert solve({\"a\": 5, \"b\": 5}) == {}"
   },
   {
    "name": "כל הערכים ייחודיים",
    "code": "assert solve({\"a\": 1, \"b\": 2}) == {1: \"a\", 2: \"b\"}"
   },
   {
    "name": "שילוב",
    "code": "assert solve({\"a\": 1, \"b\": 2, \"c\": 2, \"d\": 3}) == {1: \"a\", 3: \"d\"}"
   }
  ]
 },
 {
  "id": 103,
  "num": 103,
  "level": 4,
  "title": "אוסף אותיות פתיחה עם set comprehension",
  "diff": "hard",
  "points": 30,
  "tags": [
   "comprehension",
   "קבוצות"
  ],
  "desc": "<p>כתוב <code>solve(sentences)</code> שמקבל רשימת משפטים ומחזיר <b>קבוצה</b> (set) של\nהאותיות הראשונות, באותיות קטנות, של כל המילים שאורכן 3 תווים או יותר.</p>\n<p>ממש עם <b>set comprehension</b> מקוננת אחת.</p>\n<pre>solve([\"Hello big world\", \"Apple ok\"]) -&gt; {\"h\", \"b\", \"w\", \"a\"}\nsolve([])                              -&gt; set()\nsolve([\"a b c\"])                       -&gt; set()\nsolve([\"dog Dog\"])                     -&gt; {\"d\"}</pre>",
  "hint": "התחביר זהה ל-list comprehension אבל בסוגריים מסולסלים: <code>{ ... for s in sentences for w in s.split() if ... }</code>. הקבוצה מסירה כפילויות בעצמה, ולכן אין צורך לבדוק אם אות כבר נאספה.",
  "starter": "def solve(sentences):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(sentences):\n    return {w[0].lower() for s in sentences for w in s.split() if len(w) >= 3}\n",
  "explanation": "<p>set comprehension בונה קבוצה ישירות, וכפילויות נעלמות מאליהן — <code>\"dog\"</code> ו-\n<code>\"Dog\"</code> תורמים שניהם <code>\"d\"</code> אחד.</p>\n<p>שים לב לסדר הפעולות בקומפריהנשן: הלולאות נכתבות משמאל לימין מהחיצונית לפנימית,\nה-<code>if</code> מסנן, והביטוי בתחילת השורה הוא מה שנכנס לקבוצה.</p>\n<p>קבוצה ריקה נכתבת <code>set()</code> ולא <code>{}</code> — הסוגריים המסולסלים הריקים הם מילון.</p>",
  "tests": [
   {
    "name": "שני משפטים",
    "code": "assert solve([\"Hello big world\", \"Apple ok\"]) == {\"h\", \"b\", \"w\", \"a\"}"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == set()"
   },
   {
    "name": "כל המילים קצרות מדי",
    "code": "assert solve([\"a b c\"]) == set()"
   },
   {
    "name": "כפילויות ורישיות",
    "code": "assert solve([\"dog Dog\"]) == {\"d\"}"
   },
   {
    "name": "משפטים ריקים ברשימה",
    "code": "assert solve([\"\", \"cat\"]) == {\"c\"}"
   },
   {
    "name": "מוחזרת קבוצה",
    "code": "assert isinstance(solve([\"abc\"]), set), 'צריך להחזיר set'"
   }
  ]
 },
 {
  "id": 104,
  "num": 104,
  "level": 4,
  "title": "שחלוף מטריצה בקומפריהנשן מקוננת",
  "diff": "hard",
  "points": 30,
  "tags": [
   "comprehension",
   "מטריצות"
  ],
  "desc": "<p>כתוב <code>solve(matrix)</code> שמחזיר את ה<b>שחלוף</b> (transpose) של מטריצה: השורות\nהופכות לעמודות. הנח שכל השורות באותו אורך. מטריצה ריקה מחזירה רשימה ריקה.</p>\n<pre>solve([[1, 2, 3],\n       [4, 5, 6]])     -&gt; [[1, 4], [2, 5], [3, 6]]\n\nsolve([])              -&gt; []\nsolve([[1, 2]])        -&gt; [[1], [2]]</pre>\n<p>ממש עם list comprehension מקוננת (רשימה של רשימות).</p>",
  "hint": "מספר השורות בתוצאה שווה למספר העמודות במקור: <code>len(matrix[0])</code>. עבור על אינדקס עמודה <code>j</code> בלולאה החיצונית, ועל השורות בלולאה הפנימית.",
  "starter": "def solve(matrix):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(matrix):\n    if not matrix:\n        return []\n    # לכל אינדקס עמודה j נבנית רשימה של האיבר ה-j מכל שורה\n    return [[row[j] for row in matrix] for j in range(len(matrix[0]))]\n",
  "explanation": "<p>הקומפריהנשן החיצונית רצה על אינדקסי העמודות ומייצרת שורה בתוצאה; הפנימית אוספת\nמכל שורה במקור את האיבר באותה עמודה.</p>\n<p>שים לב להבדל מקומפריהנשן <b>שטוחה</b> (<code>[x for row in m for x in row]</code>): שם יש\nשתי לולאות ורשימה אחת בפלט, כאן יש קומפריהנשן בתוך קומפריהנשן ולכן הפלט מקונן.</p>\n<p>המקרה של מטריצה ריקה חייב טיפול מפורש כי <code>matrix[0]</code> היה זורק\n<code>IndexError</code>. שחלוף פעמיים מחזיר את המטריצה המקורית.</p>",
  "tests": [
   {
    "name": "מטריצה 2x3",
    "code": "assert solve([[1, 2, 3], [4, 5, 6]]) == [[1, 4], [2, 5], [3, 6]]"
   },
   {
    "name": "מקרה קצה: מטריצה ריקה",
    "code": "assert solve([]) == []"
   },
   {
    "name": "שורה אחת",
    "code": "assert solve([[1, 2]]) == [[1], [2]]"
   },
   {
    "name": "איבר בודד",
    "code": "assert solve([[1]]) == [[1]]"
   },
   {
    "name": "שחלוף כפול מחזיר את המקור",
    "code": "m = [[1, 2], [3, 4], [5, 6]]\nassert solve(solve(m)) == m"
   },
   {
    "name": "המקור לא משתנה",
    "code": "m = [[1, 2], [3, 4]]\nassert solve(m) == [[1, 3], [2, 4]]\nassert m == [[1, 2], [3, 4]], 'המטריצה המקורית שונתה'"
   }
  ]
 },
 {
  "id": 105,
  "num": 105,
  "level": 4,
  "title": "גנרטור פיבונאצ'י עם yield",
  "diff": "hard",
  "points": 30,
  "tags": [
   "גנרטורים",
   "yield"
  ],
  "desc": "<p>כתוב <b>גנרטור</b> <code>solve(n)</code> שמייצר את <code>n</code> האיברים הראשונים בסדרת\nפיבונאצ'י, החל מ-<code>0, 1</code>.</p>\n<p>גנרטור הוא פונקציה שמשתמשת ב-<code>yield</code> במקום ב-<code>return</code>: היא לא מחזירה\nרשימה, אלא מייצרת ערכים <b>אחד-אחד ולפי דרישה</b>.</p>\n<pre>list(solve(10))  -&gt; [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\nlist(solve(0))   -&gt; []\nlist(solve(1))   -&gt; [0]\n\ng = solve(5)\nnext(g)  -&gt; 0\nnext(g)  -&gt; 1</pre>",
  "hint": "שמור שני משתנים <code>a, b</code> והתחל מ-<code>0, 1</code>. בכל סיבוב <code>yield a</code> ואז קדם: <code>a, b = b, a + b</code>. עצור אחרי <code>n</code> סיבובים.",
  "starter": "def solve(n):\n    # כתוב כאן (השתמש ב-yield)\n    pass\n",
  "solution": "def solve(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a              # מוסר ערך ומקפיא את הפונקציה כאן\n        a, b = b, a + b      # השמה מקבילית: אין צורך במשתנה עזר\n",
  "explanation": "<p>נוכחות <code>yield</code> בגוף הפונקציה הופכת אותה לפונקציית גנרטור: קריאה אליה לא\nמריצה שום שורה, אלא מחזירה אובייקט גנרטור. הקוד רץ רק כשמושכים ערך\n(<code>next</code>, לולאת <code>for</code>, <code>list(...)</code>).</p>\n<p>כל <code>yield</code> מקפיא את הפונקציה עם כל המשתנים המקומיים שלה, וממשיך משם בפעם הבאה.\nלכן זיכרון הגנרטור קבוע — גם עבור סדרה ארוכה מאוד.</p>\n<p><code>n = 0</code> מייצר גנרטור שמסתיים מיד, בלי טיפול מיוחד.</p>",
  "tests": [
   {
    "name": "עשרה איברים",
    "code": "assert list(solve(10)) == [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]"
   },
   {
    "name": "מקרה קצה: אפס איברים",
    "code": "assert list(solve(0)) == []"
   },
   {
    "name": "איבר יחיד ושניים",
    "code": "assert list(solve(1)) == [0]\nassert list(solve(2)) == [0, 1]"
   },
   {
    "name": "שליפה עצלה עם next",
    "code": "g = solve(5)\nassert next(g) == 0\nassert next(g) == 1"
   },
   {
    "name": "מוחזר גנרטור ולא רשימה",
    "code": "g = solve(3)\nassert not isinstance(g, list), 'צריך גנרטור, לא רשימה'\nassert list(g) == [0, 1, 1]"
   },
   {
    "name": "סדרה ארוכה",
    "code": "assert sum(solve(30)) == 1346268\nassert list(solve(30))[-1] == 514229"
   }
  ]
 },
 {
  "id": 106,
  "num": 106,
  "level": 4,
  "title": "גנרטור מקסימום רץ",
  "diff": "hard",
  "points": 30,
  "tags": [
   "גנרטורים",
   "yield"
  ],
  "desc": "<p>כתוב <b>גנרטור</b> <code>solve(nums)</code> שמייצר את ה<b>מקסימום הרץ</b> (running maximum):\nלכל מיקום, הערך הגדול ביותר שנראה עד אליו כולל.</p>\n<pre>list(solve([3, 1, 4, 1, 5]))  -&gt; [3, 3, 4, 4, 5]\nlist(solve([]))               -&gt; []\nlist(solve([-1, -5]))         -&gt; [-1, -1]</pre>\n<p>הגנרטור חייב לעבוד גם על קלט עצל (איטרטור), ולכן אל תסתמך על <code>len(nums)</code>\nאו על גישה לפי אינדקס — עבור עליו בלולאת <code>for</code> אחת.</p>",
  "hint": "החזק משתנה <code>best</code>. לאיבר הראשון אין עם מה להשוות — אתחל את <code>best</code> ל-<code>None</code> ובדוק, או השתמש בדגל. בכל סיבוב עדכן את <code>best</code> ואז <code>yield best</code>.",
  "starter": "def solve(nums):\n    # כתוב כאן (השתמש ב-yield)\n    pass\n",
  "solution": "def solve(nums):\n    best = None\n    for x in nums:\n        if best is None or x > best:\n            best = x\n        yield best\n",
  "explanation": "<p>הגנרטור מחזיק מצב אחד בלבד (<code>best</code>) בין ה-yield-ים, ולכן הוא עובד בזיכרון\nקבוע גם על זרם אינסופי — זו העוצמה של <code>yield</code> לעומת בניית רשימה שלמה.</p>\n<p>אתחול ב-<code>None</code> ובדיקת <code>best is None</code> מטפלים באיבר הראשון בלי להניח שום\nדבר על הערכים (למשל שהם אי-שליליים).</p>\n<p>מעבר בלולאת <code>for</code> בלבד שומר על תאימות לכל iterable — רשימה, tuple, גנרטור אחר\nאו <code>range</code>.</p>",
  "tests": [
   {
    "name": "מקסימום רץ בסיסי",
    "code": "assert list(solve([3, 1, 4, 1, 5])) == [3, 3, 4, 4, 5]"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert list(solve([])) == []"
   },
   {
    "name": "כל הערכים שליליים",
    "code": "assert list(solve([-1, -5])) == [-1, -1]"
   },
   {
    "name": "ערכים זהים",
    "code": "assert list(solve([2, 2, 2])) == [2, 2, 2]"
   },
   {
    "name": "שליפה עצלה",
    "code": "g = solve([7, 2])\nassert next(g) == 7"
   },
   {
    "name": "עובד על גנרטור כקלט",
    "code": "assert list(solve(x * x for x in [3, -5, 1])) == [9, 25, 25]"
   }
  ]
 },
 {
  "id": 107,
  "num": 107,
  "level": 4,
  "title": "עצרת רקורסיבית",
  "diff": "hard",
  "points": 30,
  "tags": [
   "רקורסיה",
   "מתמטיקה"
  ],
  "desc": "<p>כתוב פונקציה <b>רקורסיבית</b> <code>solve(n)</code> שמחזירה את העצרת של <code>n</code>\n(מכפלת כל השלמים מ-1 עד n).</p>\n<ul>\n<li><code>solve(0)</code> ו-<code>solve(1)</code> מחזירים <code>1</code>.</li>\n<li>עבור <code>n</code> שלילי — זרוק <code>ValueError</code>.</li>\n</ul>\n<pre>solve(5)   -&gt; 120\nsolve(0)   -&gt; 1\nsolve(-1)  -&gt; ValueError</pre>\n<p>הפתרון חייב לעמוד גם בקלט גדול יחסית: <code>solve(150)</code> (עומק רקורסיה 150).</p>",
  "hint": "לכל רקורסיה שני חלקים: <b>תנאי עצירה</b> (base case) שמחזיר ערך בלי לקרוא לעצמו, ו<b>צעד רקורסיבי</b> שקורא לאותה פונקציה עם קלט קטן יותר. כאן: <code>n * solve(n - 1)</code>. את בדיקת השליליות עשה לפני הרקורסיה.",
  "starter": "def solve(n):\n    # כתוב כאן (רקורסיבית)\n    pass\n",
  "solution": "def solve(n):\n    if n < 0:\n        raise ValueError(\"עצרת אינה מוגדרת למספר שלילי\")\n    if n <= 1:              # תנאי עצירה\n        return 1\n    return n * solve(n - 1)  # צעד רקורסיבי\n",
  "explanation": "<p>הרקורסיה מקטינה את הבעיה בכל צעד (<code>n - 1</code>) עד שמגיעים לתנאי העצירה. בלי תנאי\nעצירה — או אם הצעד לא באמת מתקרב אליו — נקבל רקורסיה אינסופית עד קריסת המחסנית.</p>\n<p>עומק הרקורסיה כאן הוא n, כלומר n מסגרות על מחסנית הקריאות. לכן פתרון רקורסיבי\nלעצרת מתאים ל-n קטן-בינוני; ללולאה פשוטה יש עומק קבוע.</p>\n<p>לפייתון שלמים בדיוק שרירותי, ולכן <code>solve(150)</code> מחזיר את הערך המדויק בלי גלישה.</p>",
  "tests": [
   {
    "name": "ערך רגיל",
    "code": "assert solve(5) == 120, 'ציפינו 120'"
   },
   {
    "name": "מקרה קצה: אפס ואחד",
    "code": "assert solve(0) == 1\nassert solve(1) == 1"
   },
   {
    "name": "ערך בינוני",
    "code": "assert solve(10) == 3628800"
   },
   {
    "name": "שלילי זורק ValueError",
    "code": "try:\n    solve(-1)\n    raise AssertionError('ציפינו ValueError')\nexcept ValueError:\n    pass"
   },
   {
    "name": "קלט גדול: עומק 150",
    "code": "expected = 1\nfor i in range(1, 151):\n    expected *= i\nassert solve(150) == expected, 'נכשל על קלט גדול'"
   }
  ]
 },
 {
  "id": 108,
  "num": 108,
  "level": 4,
  "title": "פיבונאצ'י רקורסיבי",
  "diff": "hard",
  "points": 30,
  "tags": [
   "רקורסיה",
   "סיבוכיות"
  ],
  "desc": "<p>כתוב פונקציה <b>רקורסיבית</b> <code>solve(n)</code> שמחזירה את האיבר ה-<code>n</code> בסדרת\nפיבונאצ'י, כאשר <code>solve(0) == 0</code> ו-<code>solve(1) == 1</code>, וכל איבר הוא סכום\nשני קודמיו.</p>\n<pre>solve(0)   -&gt; 0\nsolve(1)   -&gt; 1\nsolve(10)  -&gt; 55\nsolve(20)  -&gt; 6765</pre>\n<p>הפתרון ייבדק גם על <code>solve(25)</code> — קריאה שמפעילה מאות אלפי קריאות רקורסיביות.\nשים לב לזמן הריצה: זו רקורסיה עם <b>שתי</b> קריאות בכל צעד.</p>",
  "hint": "שני תנאי עצירה נדרשים כאן: <code>n == 0</code> ו-<code>n == 1</code> (אפשר לאחד ל-<code>n &lt; 2</code>). הצעד הרקורסיבי הוא סכום שתי הקריאות עם <code>n - 1</code> ו-<code>n - 2</code>.",
  "starter": "def solve(n):\n    # כתוב כאן (רקורסיבית)\n    pass\n",
  "solution": "def solve(n):\n    if n < 2:                       # שני מקרי הבסיס: 0 -> 0, 1 -> 1\n        return n\n    return solve(n - 1) + solve(n - 2)\n",
  "explanation": "<p>ההגדרה הרקורסיבית של פיבונאצ'י תרגומה לקוד כמעט מילולי, ולכן היא דוגמה קלאסית\nלרקורסיה.</p>\n<p>אבל היא גם דוגמה קלאסית ל<b>חוסר יעילות</b>: כל קריאה מסתעפת לשתיים, ולכן מספר\nהקריאות גדל אקספוננציאלית — בערך O(2^n). <code>solve(25)</code> כבר מבצע מאות אלפי קריאות,\nורוב מוחלט מהן מחשב מחדש ערכים שכבר חושבו (<code>solve(20)</code> מחושב שוב ושוב).</p>\n<p>עומק המחסנית לעומת זאת הוא רק n. את הבזבוז החוזר נפתור בהמשך בעזרת\nmemoization — שיחתוך את הסיבוכיות ל-O(n).</p>",
  "tests": [
   {
    "name": "מקרי בסיס",
    "code": "assert solve(0) == 0 and solve(1) == 1"
   },
   {
    "name": "ערכים קטנים",
    "code": "assert solve(2) == 1 and solve(3) == 2 and solve(6) == 8"
   },
   {
    "name": "ערך בינוני",
    "code": "assert solve(10) == 55, 'ציפינו 55'"
   },
   {
    "name": "עשרים",
    "code": "assert solve(20) == 6765"
   },
   {
    "name": "קלט גדול יחסית",
    "code": "assert solve(25) == 75025, 'נכשל על קלט גדול'"
   },
   {
    "name": "הסדרה כולה מתאימה",
    "code": "assert [solve(i) for i in range(8)] == [0, 1, 1, 2, 3, 5, 8, 13]"
   }
  ]
 },
 {
  "id": 109,
  "num": 109,
  "level": 4,
  "title": "סכום רשימה מקוננת",
  "diff": "hard",
  "points": 30,
  "tags": [
   "רקורסיה",
   "רשימות"
  ],
  "desc": "<p>כתוב פונקציה רקורסיבית <code>solve(data)</code> שמקבלת רשימה שאיבריה הם מספרים שלמים\nאו רשימות נוספות (בכל עומק), ומחזירה את סכום כל המספרים.</p>\n<pre>solve([1, [2, [3, 4]], 5])  -&gt; 15\nsolve([])                   -&gt; 0\nsolve([[], [[]]])           -&gt; 0</pre>\n<p>הפתרון ייבדק גם על מבנה מקונן בעומק 150.</p>",
  "hint": "לכל איבר: אם הוא רשימה — קרא לפונקציה על עצמו וקבל את הסכום שלו; אחרת הוא מספר, והוסף אותו כמו שהוא. הבדיקה נעשית עם <code>isinstance(item, list)</code>.",
  "starter": "def solve(data):\n    # כתוב כאן (רקורסיבית)\n    pass\n",
  "solution": "def solve(data):\n    total = 0\n    for item in data:\n        if isinstance(item, list):\n            total += solve(item)   # צעד רקורסיבי על תת-רשימה\n        else:\n            total += item          # תנאי עצירה מובלע: מספר\n    return total\n",
  "explanation": "<p>זו רקורסיה על <b>מבנה</b> ולא על מספר: הפירוק הטבעי הוא \"רשימה = אוסף של איברים,\nשכל אחד מהם מספר או רשימה קטנה יותר\".</p>\n<p>תנאי העצירה מובלע בלולאה: רשימה ריקה לא נכנסת לאף איטרציה ומחזירה <code>0</code>, ומספר\nמטופל ישירות בלי קריאה נוספת.</p>\n<p>עומק הרקורסיה שווה לעומק הקינון (ולא למספר האיברים), ולכן מבנה בעומק 150 בטוח,\nבעוד רשימה שטוחה של מיליון איברים תעבור בעומק 1.</p>",
  "tests": [
   {
    "name": "קינון בשלוש רמות",
    "code": "assert solve([1, [2, [3, 4]], 5]) == 15, 'ציפינו 15'"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == 0"
   },
   {
    "name": "רשימות ריקות מקוננות",
    "code": "assert solve([[], [[]]]) == 0"
   },
   {
    "name": "שליליים שמתקזזים",
    "code": "assert solve([[-1, [1]]]) == 0"
   },
   {
    "name": "רשימה שטוחה",
    "code": "assert solve([1, 2, 3]) == 6"
   },
   {
    "name": "קלט עמוק: קינון 150",
    "code": "node = []\nfor i in range(1, 151):\n    node = [i, node]\nassert solve(node) == 11325, 'נכשל על קינון עמוק'"
   }
  ]
 },
 {
  "id": 110,
  "num": 110,
  "level": 4,
  "title": "היפוך מחרוזת ברקורסיה",
  "diff": "hard",
  "points": 30,
  "tags": [
   "רקורסיה",
   "מחרוזות"
  ],
  "desc": "<p>כתוב פונקציה רקורסיבית <code>solve(s)</code> שמחזירה את המחרוזת הפוכה.\n<b>אסור</b> להשתמש ב-<code>s[::-1]</code>, ב-<code>reversed</code> או ב-<code>list.reverse</code> —\nהמטרה היא לתרגל רקורסיה.</p>\n<pre>solve(\"abc\")  -&gt; \"cba\"\nsolve(\"\")     -&gt; \"\"\nsolve(\"a\")    -&gt; \"a\"</pre>\n<p>הפתרון ייבדק גם על מחרוזת באורך 180 (עומק רקורסיה 180).</p>",
  "hint": "החשיבה הרקורסיבית: היפוך של מחרוזת = היפוך של כל מה שאחרי התו הראשון, ואחריו התו הראשון. תנאי העצירה הוא מחרוזת באורך 0 או 1 — היא שווה להיפוך של עצמה.",
  "starter": "def solve(s):\n    # כתוב כאן (רקורסיבית)\n    pass\n",
  "solution": "def solve(s):\n    if len(s) <= 1:            # תנאי עצירה\n        return s\n    return solve(s[1:]) + s[0]  # ההיפוך של הזנב, ואז התו הראשון\n",
  "explanation": "<p>הפירוק הרקורסיבי: <code>reverse(\"abc\") = reverse(\"bc\") + \"a\"</code>. כל צעד מקצר את\nהמחרוזת בתו אחד, ולכן העצירה מובטחת.</p>\n<p>עומק הרקורסיה שווה לאורך המחרוזת, ולכן הגישה הזו אינה מתאימה למחרוזות ארוכות מאוד\n(מגבלת עומק המחסנית). בנוסף, <code>s[1:]</code> יוצר מחרוזת חדשה בכל צעד, מה שהופך את\nהסיבוכיות ל-O(n²) בזמן ובזיכרון — ולולאה פשוטה או <code>s[::-1]</code> עדיפים בפועל.</p>\n<p>אפשר גם לפרק לשני חצאים (<code>solve(right) + solve(left)</code>) ולקבל עומק לוגריתמי.</p>",
  "tests": [
   {
    "name": "היפוך פשוט",
    "code": "assert solve(\"abc\") == \"cba\", 'ציפינו cba'"
   },
   {
    "name": "מקרה קצה: מחרוזת ריקה",
    "code": "assert solve(\"\") == \"\""
   },
   {
    "name": "תו יחיד",
    "code": "assert solve(\"a\") == \"a\""
   },
   {
    "name": "פלינדרום",
    "code": "assert solve(\"aba\") == \"aba\""
   },
   {
    "name": "רווחים ותווים מיוחדים",
    "code": "assert solve(\"a b!\") == \"!b a\""
   },
   {
    "name": "קלט גדול: אורך 180",
    "code": "s = \"\".join(str(i % 10) for i in range(180))\nassert solve(s) == s[::-1], 'נכשל על מחרוזת ארוכה'"
   }
  ]
 },
 {
  "id": 111,
  "num": 111,
  "level": 4,
  "title": "חיפוש בינארי רקורסיבי",
  "diff": "hard",
  "points": 30,
  "tags": [
   "רקורסיה",
   "חיפוש",
   "סיבוכיות"
  ],
  "desc": "<p>כתוב פונקציה רקורסיבית <code>solve(arr, target, lo=0, hi=None)</code> שמבצעת\n<b>חיפוש בינארי</b> ברשימה ממוינת עולה עם ערכים שונים זה מזה, ומחזירה את האינדקס של\n<code>target</code>, או <code>-1</code> אם אינו קיים.</p>\n<p>הקריאה מבחוץ נעשית תמיד עם שני ארגומנטים בלבד: <code>solve(arr, target)</code>.</p>\n<pre>solve([1, 3, 5, 7, 9], 7)  -&gt; 3\nsolve([1, 3, 5], 4)        -&gt; -1\nsolve([], 1)               -&gt; -1</pre>\n<p>הפתרון ייבדק גם על רשימה בת 10,000 איברים.</p>",
  "hint": "השתמש בפרמטרים עם ערכי ברירת מחדל כדי לשמור על חתימה נוחה. אתחל <code>hi</code> בקריאה הראשונה: <code>if hi is None: hi = len(arr) - 1</code>. תנאי העצירה הוא <code>lo &gt; hi</code> (טווח ריק).",
  "starter": "def solve(arr, target, lo=0, hi=None):\n    # כתוב כאן (רקורסיבית)\n    pass\n",
  "solution": "def solve(arr, target, lo=0, hi=None):\n    if hi is None:                  # אתחול בקריאה החיצונית בלבד\n        hi = len(arr) - 1\n    if lo > hi:                     # טווח ריק -> לא נמצא\n        return -1\n    mid = (lo + hi) // 2\n    if arr[mid] == target:\n        return mid\n    if arr[mid] < target:\n        return solve(arr, target, mid + 1, hi)\n    return solve(arr, target, lo, mid - 1)\n",
  "explanation": "<p>בכל צעד אנחנו משליכים חצי מהטווח, ולכן מספר הצעדים הוא O(log n) — ל-10,000 איברים\nכ-14 קריאות בלבד. זה גם עומק הרקורסיה, ולכן החיפוש הבינארי הרקורסיבי בטוח גם\nלרשימות ענק.</p>\n<p>הטריק בחתימה: <code>hi=None</code> כברירת מחדל (ולא <code>len(arr)-1</code>, שאי אפשר לחשב\nבזמן הגדרת הפונקציה), ואתחול בשורה הראשונה. זה בדיוק דפוס ה-sentinel שראינו במלכודת\nברירת המחדל המשתנה.</p>\n<p><code>lo &gt; hi</code> הוא תנאי העצירה שמכסה גם רשימה ריקה: שם <code>hi</code> מאותחל ל-<code>-1</code>\nוהתנאי מתקיים מיד.</p>",
  "tests": [
   {
    "name": "מציאת ערך",
    "code": "assert solve([1, 3, 5, 7, 9], 7) == 3, 'ציפינו 3'"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([], 1) == -1"
   },
   {
    "name": "ערך שאינו קיים",
    "code": "assert solve([1, 3, 5], 4) == -1"
   },
   {
    "name": "איבר יחיד",
    "code": "assert solve([2], 2) == 0\nassert solve([2], 3) == -1"
   },
   {
    "name": "קצוות הרשימה",
    "code": "arr = [1, 3, 5, 7, 9]\nassert solve(arr, 1) == 0 and solve(arr, 9) == 4"
   },
   {
    "name": "קלט גדול: 10,000 איברים",
    "code": "big = list(range(0, 20000, 2))\nassert solve(big, 19998) == 9999\nassert solve(big, 0) == 0\nassert solve(big, 19999) == -1"
   }
  ]
 },
 {
  "id": 112,
  "num": 112,
  "level": 4,
  "title": "ספירת דרכים עם memoization ידני",
  "diff": "hard",
  "points": 30,
  "tags": [
   "רקורסיה",
   "memoization",
   "מילונים"
  ],
  "desc": "<p>ילד עולה במדרגות ויכול לדלג בכל צעד על <b>1, 2 או 3</b> מדרגות. כתוב פונקציה\nרקורסיבית <code>solve(n, memo=None)</code> שמחזירה את מספר הדרכים השונות לעלות בדיוק\n<code>n</code> מדרגות.</p>\n<ul>\n<li><code>solve(0)</code> מחזיר <code>1</code> (דרך אחת: לא לזוז).</li>\n<li>מספר שלילי אינו דרך חוקית ותורם <code>0</code>.</li>\n</ul>\n<pre>solve(1)   -&gt; 1\nsolve(2)   -&gt; 2      # 1+1, 2\nsolve(3)   -&gt; 4      # 1+1+1, 1+2, 2+1, 3\nsolve(10)  -&gt; 274</pre>\n<p>הרקורסיה הנאיבית כאן אקספוננציאלית. חייבים <b>memoization</b>: מילון שמאחסן תוצאות\nשכבר חושבו. הפתרון ייבדק על <code>solve(150)</code> — בלי memo הוא לעולם לא יסתיים.</p>",
  "hint": "פתח את המילון בקריאה הראשונה בדפוס ה-sentinel (<code>if memo is None: memo = {}</code>) והעבר <b>אותו</b> מילון לכל הקריאות הרקורסיביות. לפני החישוב בדוק <code>if n in memo</code>, ואחרי החישוב שמור <code>memo[n] = result</code>.",
  "starter": "def solve(n, memo=None):\n    # כתוב כאן (רקורסיה + memoization)\n    pass\n",
  "solution": "def solve(n, memo=None):\n    if memo is None:          # sentinel: מילון חדש לכל קריאה חיצונית\n        memo = {}\n    if n < 0:\n        return 0\n    if n == 0:\n        return 1\n    if n in memo:             # תוצאה מוכנה - חוסכים תת-עץ שלם\n        return memo[n]\n    memo[n] = (solve(n - 1, memo)\n               + solve(n - 2, memo)\n               + solve(n - 3, memo))\n    return memo[n]\n",
  "explanation": "<p>ההגדרה הרקורסיבית פשוטה: הצעד האחרון היה 1, 2 או 3 מדרגות, ולכן\n<code>f(n) = f(n-1) + f(n-2) + f(n-3)</code> (סדרת טריבונאצ'י).</p>\n<p>בלי memoization כל קריאה מסתעפת לשלוש, והסיבוכיות בערך O(3^n) — <code>solve(150)</code>\nבלתי אפשרי. <b>Memoization</b> הוא שמירת תוצאות ביניים במילון (hash map — מבנה שממפה\nמפתח לערך בגישה בזמן קבוע): כל <code>n</code> מחושב פעם אחת בלבד, ולכן הסיבוכיות יורדת\nל-O(n) בזמן וב-O(n) בזיכרון.</p>\n<p>חשוב להעביר את <b>אותו</b> מילון לקריאות הרקורסיביות, אחרת כל קריאה תפתח מטמון ריק\nולא ניצור שום חיסכון. השימוש ב-<code>memo=None</code> ולא ב-<code>memo={}</code> מונע את מלכודת\nברירת המחדל המשתנה — מטמון שדולף בין קריאות חיצוניות שונות.</p>\n<p>עומק הרקורסיה נשאר n, ולכן <code>solve(150)</code> בטוח.</p>",
  "tests": [
   {
    "name": "ערכים קטנים",
    "code": "assert solve(1) == 1 and solve(2) == 2 and solve(3) == 4"
   },
   {
    "name": "מקרה קצה: אפס ושלילי",
    "code": "assert solve(0) == 1\nassert solve(-1) == 0"
   },
   {
    "name": "ערך בינוני",
    "code": "assert solve(10) == 274, 'ציפינו 274'"
   },
   {
    "name": "מטמון לא דולף בין קריאות",
    "code": "first = solve(12)\nassert solve(12) == first == 927"
   },
   {
    "name": "קלט גדול: 150 מדרגות",
    "code": "prev = [1, 1, 2]\nfor i in range(3, 151):\n    prev.append(prev[i - 1] + prev[i - 2] + prev[i - 3])\nassert solve(150) == prev[150], 'נכשל על קלט גדול'"
   },
   {
    "name": "סדרה מתאימה",
    "code": "assert [solve(i) for i in range(7)] == [1, 1, 2, 4, 7, 13, 24]"
   }
  ]
 },
 {
  "id": 113,
  "num": 113,
  "level": 5,
  "title": "פלינדרום אחרי ניקוי תווים",
  "diff": "hard",
  "points": 35,
  "tags": [
   "מחרוזות",
   "פלינדרום",
   "two pointers"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(s)</code> שמחזירה <code>True</code> אם המחרוזת היא\n<b>פלינדרום</b> (נקראת אותו דבר משני הכיוונים) לאחר שמתעלמים מכל תו שאינו אות או ספרה,\nומהבדלי אותיות גדולות/קטנות. אחרת <code>False</code>.</p>\n<pre>solve(\"A man, a plan, a canal: Panama\")  -&gt; True\nsolve(\"race a car\")                      -&gt; False\nsolve(\"\")                                -&gt; True\nsolve(\"0P\")                              -&gt; False</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n)</b> בזמן.</p>",
  "hint": "נקה תחילה את המחרוזת: השאר רק תווים ש-<code>ch.isalnum()</code> מחזיר עליהם True, והפוך אותם לאותיות קטנות. אחר כך השווה את הרשימה הנקייה להיפוך שלה, או רוץ עם שני מצביעים מהקצוות פנימה.",
  "starter": "def solve(s):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(s):\n    # משאירים רק אותיות וספרות, הכל באותיות קטנות\n    clean = [ch.lower() for ch in s if ch.isalnum()]\n    left = 0\n    right = len(clean) - 1\n    while left < right:            # two pointers: מהקצוות פנימה\n        if clean[left] != clean[right]:\n            return False\n        left += 1\n        right -= 1\n    return True\n",
  "explanation": "<p>הרעיון מתחלק לשני שלבים. בשלב הראשון מנקים את הקלט: <code>isalnum</code> מסנן\nפסיקים, רווחים וסימני פיסוק, ו-<code>lower</code> מבטל את ההבדל בין A ל-a. בשלב השני\nבודקים סימטריה בעזרת <b>two pointers</b> (שני מצביעים) — טכניקה שבה מצביע אחד מתחיל\nבהתחלה, השני בסוף, והם מתקדמים זה לקראת זה.</p>\n<p>בכל צעד משווים זוג תווים שאמור להיות זהה. אם כולם זהים עד שהמצביעים נפגשים, המחרוזת\nפלינדרום. מחרוזת ריקה ומחרוזת באורך 1 הן פלינדרומים טריוויאליים — הלולאה פשוט לא רצה.</p>\n<p><b>סיבוכיות:</b> הניקוי הוא O(n), והלולאה עוברת על כל תו לכל היותר פעם אחת, כלומר\nO(n) בזמן. הזיכרון O(n) בגלל הרשימה הנקייה. אפשר גם לוותר על הרשימה ולדלג על תווים\nלא רלוונטיים תוך כדי ריצת המצביעים, ואז הזיכרון הוא O(1).</p>",
  "tests": [
   {
    "name": "משפט קלאסי",
    "code": "assert solve('A man, a plan, a canal: Panama') == True"
   },
   {
    "name": "לא פלינדרום",
    "code": "assert solve('race a car') == False"
   },
   {
    "name": "מקרה קצה: מחרוזת ריקה ותו יחיד",
    "code": "assert solve('') == True\nassert solve('a') == True\nassert solve('.,!') == True"
   },
   {
    "name": "ספרות ואותיות מעורבות",
    "code": "assert solve('0P') == False\nassert solve('1a2a1') == True"
   },
   {
    "name": "קלט גדול",
    "code": "half = 'abcde' * 2000\nbig = half + '!!!' + half[::-1]\nassert solve(big) == True\nassert solve(big + 'z') == False"
   }
  ]
 },
 {
  "id": 114,
  "num": 114,
  "level": 5,
  "title": "בדיקת אנגרמה",
  "diff": "hard",
  "points": 35,
  "tags": [
   "מחרוזות",
   "אנגרמה",
   "מילונים"
  ],
  "desc": "<p>שתי מחרוזות הן <b>אנגרמה</b> אם אפשר לסדר מחדש את אותיות האחת ולקבל את השנייה.\nכתוב פונקציה <code>solve(a, b)</code> שמחזירה <code>True</code>/<code>False</code>,\nתוך התעלמות מרווחים ומהבדלי גודל אותיות.</p>\n<pre>solve(\"listen\", \"silent\")        -&gt; True\nsolve(\"Dormitory\", \"dirty room\") -&gt; True\nsolve(\"hello\", \"world\")          -&gt; False\nsolve(\"\", \"\")                    -&gt; True</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n)</b> בזמן (פתרון עם מיון הוא O(n log n) ופחות טוב).</p>",
  "hint": "ספור כמה פעמים מופיעה כל אות בכל אחת מהמחרוזות, בעזרת מילון (hash map), והשווה את שני המילונים. אפשרות שנייה: מילון אחד — מוסיפים על המחרוזת הראשונה ומחסירים על השנייה, ובסוף כל הערכים חייבים להיות אפס.",
  "starter": "def solve(a, b):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(a, b):\n    counts = {}\n    for ch in a.lower():\n        if ch != ' ':\n            counts[ch] = counts.get(ch, 0) + 1   # סופרים את המחרוזת הראשונה\n    for ch in b.lower():\n        if ch == ' ':\n            continue\n        if ch not in counts:\n            return False                          # אות שלא קיימת כלל בראשונה\n        counts[ch] -= 1\n        if counts[ch] == 0:\n            del counts[ch]\n    return len(counts) == 0                       # לא נשארו עודפים\n",
  "explanation": "<p>אנגרמה היא בדיוק שוויון של <b>ריבוי אותיות</b>: לא חשוב הסדר, חשוב כמה פעמים\nמופיעה כל אות. לכן סופרים תדירויות במילון (<b>hash map</b> — מבנה שממפה מפתח לערך\nבגישה בזמן קבוע בממוצע).</p>\n<p>הטריק שמייעל את הפתרון: במקום לבנות שני מילונים ולהשוות, בונים מילון אחד מהמחרוזת\nהראשונה ואז <b>מחסירים</b> ממנו את אותיות השנייה. אם נתקלים באות שאינה במילון, או\nשנשארו מפתחות בסוף, המחרוזות אינן אנגרמה. מחיקת מפתח שהגיע לאפס מאפשרת לסיים בבדיקה\nפשוטה <code>len(counts) == 0</code>, שגם תופסת את המקרה שבו המחרוזת הראשונה ארוכה יותר.</p>\n<p><b>סיבוכיות:</b> מעבר אחד על כל מחרוזת, וכל פעולת מילון היא O(1) בממוצע — סך הכל\nO(n + m) בזמן ו-O(k) בזיכרון, כאשר k הוא מספר האותיות השונות. הפתרון האלטרנטיבי\n<code>sorted(a) == sorted(b)</code> קצר יותר אבל עולה O(n log n).</p>",
  "tests": [
   {
    "name": "אנגרמה פשוטה",
    "code": "assert solve('listen', 'silent') == True"
   },
   {
    "name": "רווחים ואותיות גדולות",
    "code": "assert solve('Dormitory', 'dirty room') == True"
   },
   {
    "name": "לא אנגרמה",
    "code": "assert solve('hello', 'world') == False\nassert solve('aab', 'abb') == False"
   },
   {
    "name": "מקרה קצה: ריקות ואורכים שונים",
    "code": "assert solve('', '') == True\nassert solve('abc', 'ab') == False\nassert solve('ab', 'abc') == False"
   },
   {
    "name": "קלט גדול",
    "code": "x = 'abcdefghij' * 400\ny = x[::-1]\nassert solve(x, y) == True\nassert solve(x, y[:-1] + 'z') == False"
   }
  ]
 },
 {
  "id": 115,
  "num": 115,
  "level": 5,
  "title": "התו השכיח ביותר",
  "diff": "hard",
  "points": 35,
  "tags": [
   "מחרוזות",
   "תדירויות",
   "מילונים"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(s)</code> שמחזירה את התו השכיח ביותר במחרוזת,\nתוך התעלמות מרווחים. אם יש כמה תווים באותה תדירות מקסימלית — החזר את הקטן ביותר\nבסדר לקסיקוגרפי (סדר מילוני). אם אין אף תו רלוונטי — החזר מחרוזת ריקה.</p>\n<pre>solve(\"hello world\")  -&gt; \"l\"\nsolve(\"aabb\")         -&gt; \"a\"     # תיקו, 'a' קטן מ-'b'\nsolve(\"   \")          -&gt; \"\"\nsolve(\"z\")            -&gt; \"z\"</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n)</b> בזמן.</p>",
  "hint": "בנה מילון תדירויות במעבר אחד. אחר כך עבור על הפריטים ובחר את הטוב ביותר לפי שני קריטריונים: תדירות גבוהה יותר מנצחת, ובתיקו מנצח התו הקטן יותר. אפשר גם <code>min</code> עם <code>key</code> שמחזיר את הזוג <code>(-תדירות, תו)</code>.",
  "starter": "def solve(s):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(s):\n    counts = {}\n    for ch in s:\n        if ch != ' ':\n            counts[ch] = counts.get(ch, 0) + 1\n    if not counts:\n        return ''\n    best = ''\n    best_count = -1\n    for ch in counts:\n        # תדירות גבוהה מנצחת; בתיקו מנצח התו הקטן לקסיקוגרפית\n        if counts[ch] > best_count or (counts[ch] == best_count and ch < best):\n            best = ch\n            best_count = counts[ch]\n    return best\n",
  "explanation": "<p>שלב הספירה הוא הדפוס הבסיסי ביותר בעבודה עם מחרוזות: מילון שממפה תו למספר\nהופעות, ו-<code>counts.get(ch, 0) + 1</code> חוסך בדיקה מפורשת אם המפתח קיים.</p>\n<p>שלב הבחירה מדגים <b>שובר שוויון</b> מסודר: משווים קודם לפי התדירות, ורק כשהיא זהה\nמשווים לפי התו עצמו. בפייתון אפשר לכתוב את אותו כלל בשורה אחת עם מפתח מיון מורכב:\n<code>min(counts.items(), key=lambda kv: (-kv[1], kv[0]))</code> — סימן המינוס הופך את\nהמיון על התדירות ליורד, בעוד התו נשאר בסדר עולה.</p>\n<p><b>סיבוכיות:</b> מעבר אחד לספירה O(n), ומעבר על המפתחות O(k) כאשר k מספר התווים\nהשונים ותמיד k ≤ n. סך הכל O(n) בזמן ו-O(k) בזיכרון. אין צורך במיון — מיון היה עולה\nO(k log k) מיותר.</p>",
  "tests": [
   {
    "name": "משפט רגיל",
    "code": "assert solve('hello world') == 'l'"
   },
   {
    "name": "תיקו נשבר לקסיקוגרפית",
    "code": "assert solve('aabb') == 'a'\nassert solve('bbaa') == 'a'"
   },
   {
    "name": "מקרה קצה: ריק ורווחים בלבד",
    "code": "assert solve('') == ''\nassert solve('   ') == ''"
   },
   {
    "name": "תו יחיד",
    "code": "assert solve('z') == 'z'\nassert solve('  q  ') == 'q'"
   },
   {
    "name": "קלט גדול",
    "code": "big = ('abc' * 5000) + ('b' * 10)\nassert solve(big) == 'b'\nassert solve('xy' * 7000) == 'x'"
   }
  ]
 },
 {
  "id": 116,
  "num": 116,
  "level": 5,
  "title": "התו הראשון שאינו חוזר",
  "diff": "hard",
  "points": 35,
  "tags": [
   "מחרוזות",
   "תדירויות",
   "אינדקסים"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(s)</code> שמחזירה את <b>האינדקס</b> של התו הראשון\nבמחרוזת שמופיע בה בדיוק פעם אחת. אם אין תו כזה — החזר <code>-1</code>.</p>\n<pre>solve(\"leetcode\")     -&gt; 0     # 'l'\nsolve(\"loveleetcode\") -&gt; 2  # 'v'\nsolve(\"aabb\")         -&gt; -1\nsolve(\"\")             -&gt; -1</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n)</b> בזמן — שני מעברים על המחרוזת, לא לולאה בתוך לולאה.</p>",
  "hint": "פתרון תמים בודק לכל תו אם הוא מופיע שוב בכל המחרוזת, וזה O(n²). במקום זה: מעבר ראשון בונה מילון תדירויות, מעבר שני עובר לפי הסדר ומחזיר את האינדקס הראשון שהתדירות שלו היא 1. השתמש ב-<code>enumerate</code>.",
  "starter": "def solve(s):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(s):\n    counts = {}\n    for ch in s:                       # מעבר 1: ספירה\n        counts[ch] = counts.get(ch, 0) + 1\n    for i, ch in enumerate(s):         # מעבר 2: הראשון לפי הסדר המקורי\n        if counts[ch] == 1:\n            return i\n    return -1\n",
  "explanation": "<p>המלכודת כאן היא לערבב בין שתי שאלות: \"כמה פעמים מופיע התו\" ו\"מי הראשון\".\nהתשובה לראשונה דורשת לראות את כל המחרוזת, והתשובה לשנייה דורשת לשמור על הסדר המקורי.\nלכן מפרידים לשני מעברים.</p>\n<p>המעבר הראשון בונה מילון תדירויות. המעבר השני רץ שוב על המחרוזת <b>לפי הסדר</b>\nומחזיר מיד את האינדקס הראשון שהתדירות שלו 1. <code>enumerate</code> נותן במקביל\nאת האינדקס ואת התו, כך שאין צורך ב-<code>range(len(s))</code>.</p>\n<p><b>סיבוכיות:</b> שני מעברים לינאריים הם O(n) — שני מעברים אינם O(n²), הם עדיין\nלינאריים. הזיכרון O(k) לפי מספר התווים השונים. הפתרון הנאיבי, שסופר מחדש לכל תו,\nעולה O(n²) ונחנק על קלט גדול.</p>",
  "tests": [
   {
    "name": "התו הראשון עצמו ייחודי",
    "code": "assert solve('leetcode') == 0"
   },
   {
    "name": "ייחודי באמצע",
    "code": "assert solve('loveleetcode') == 2"
   },
   {
    "name": "מקרה קצה: אין ייחודי / מחרוזת ריקה",
    "code": "assert solve('aabb') == -1\nassert solve('') == -1\nassert solve('aaaa') == -1"
   },
   {
    "name": "תו יחיד ואחרון",
    "code": "assert solve('x') == 0\nassert solve('aabbc') == 4"
   },
   {
    "name": "קלט גדול",
    "code": "big = 'ab' * 4000 + 'q'\nassert solve(big) == 8000\nassert solve('ab' * 4000) == -1"
   }
  ]
 },
 {
  "id": 117,
  "num": 117,
  "level": 5,
  "title": "היפוך סדר המילים במשפט",
  "diff": "hard",
  "points": 35,
  "tags": [
   "מחרוזות",
   "פיצול",
   "היפוך"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(s)</code> שמחזירה את המשפט עם המילים בסדר הפוך,\nבלי רווחים מיותרים: רווח יחיד בין מילים, ובלי רווחים בהתחלה ובסוף.</p>\n<pre>solve(\"the sky is blue\")     -&gt; \"blue is sky the\"\nsolve(\"  hello   world  \")   -&gt; \"world hello\"\nsolve(\"word\")                -&gt; \"word\"\nsolve(\"   \")                 -&gt; \"\"</pre>\n<p>שים לב: האותיות בתוך כל מילה נשארות כמו שהן — רק הסדר בין המילים מתהפך.</p>",
  "hint": "<code>s.split()</code> בלי ארגומנטים מפצל על כל רצף של רווחים <b>ומתעלם</b> מרווחים כפולים ומרווחים בקצוות — בדיוק מה שצריך. אחר כך הפוך את רשימת המילים (פרוסה עם צעד <code>-1</code>) וחבר בחזרה עם <code>' '.join(...)</code>.",
  "starter": "def solve(s):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(s):\n    words = s.split()      # split ללא ארגומנט: מתעלם מרווחים כפולים ומקצוות\n    return ' '.join(words[::-1])\n",
  "explanation": "<p>הפתרון נשען על שתי תכונות שקל לפספס. הראשונה: <code>split()</code> ללא ארגומנט\nאינו זהה ל-<code>split(' ')</code>. הגרסה ללא ארגומנט מפצלת על <b>רצף</b> של תווים לבנים\nומשמיטה מחרוזות ריקות, ולכן <code>\"  a   b  \".split()</code> נותן\n<code>['a', 'b']</code>, בעוד <code>split(' ')</code> היה מחזיר גם מחרוזות ריקות. כך\nהניקוי נעשה כמעט בחינם.</p>\n<p>השנייה: <code>words[::-1]</code> הוא פרוסה עם צעד <code>-1</code>, שמייצרת רשימה\nחדשה בסדר הפוך בלי לשנות את המקור. <code>' '.join</code> מחבר חזרה עם רווח יחיד.</p>\n<p><b>סיבוכיות:</b> O(n) בזמן ו-O(n) בזיכרון. פתרון \"ידני\" יבנה את המילים אות אחר אות\nעם שני מצביעים מהסוף להתחלה — אותה סיבוכיות, הרבה יותר קוד.</p>",
  "tests": [
   {
    "name": "משפט בסיסי",
    "code": "assert solve('the sky is blue') == 'blue is sky the'"
   },
   {
    "name": "רווחים מיותרים",
    "code": "assert solve('  hello   world  ') == 'world hello'"
   },
   {
    "name": "מקרה קצה: ריק ורווחים בלבד",
    "code": "assert solve('') == ''\nassert solve('   ') == ''"
   },
   {
    "name": "מילה אחת",
    "code": "assert solve('word') == 'word'\nassert solve('  word  ') == 'word'"
   },
   {
    "name": "קלט גדול",
    "code": "words = [str(i) for i in range(5000)]\nsent = '  '.join(words)\nassert solve(sent) == ' '.join(words[::-1])"
   }
  ]
 },
 {
  "id": 118,
  "num": 118,
  "level": 5,
  "title": "היפוך אותיות בלבד",
  "diff": "hard",
  "points": 35,
  "tags": [
   "מחרוזות",
   "two pointers",
   "היפוך"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(s)</code> שמהפכת את סדר <b>האותיות</b> במחרוזת,\nאבל משאירה כל תו שאינו אות (סימן פיסוק, ספרה, רווח) בדיוק במקום שבו היה.</p>\n<pre>solve(\"ab-cd\")         -&gt; \"dc-ba\"\nsolve(\"a-bC-dEf-ghIj\") -&gt; \"j-Ih-gfE-dCba\"\nsolve(\"1234\")          -&gt; \"1234\"\nsolve(\"\")              -&gt; \"\"</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n)</b> בזמן. השתמש ב-two pointers.</p>",
  "hint": "המר את המחרוזת לרשימת תווים (מחרוזות בפייתון אינן ניתנות לשינוי). החזק מצביע שמאלי ומצביע ימני. קדם כל מצביע כל עוד הוא לא עומד על אות (<code>ch.isalpha()</code>), וכששניהם עומדים על אותיות — החלף ביניהם והמשך פנימה.",
  "starter": "def solve(s):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(s):\n    chars = list(s)                 # מחרוזת אינה ניתנת לשינוי, רשימה כן\n    left = 0\n    right = len(chars) - 1\n    while left < right:\n        if not chars[left].isalpha():\n            left += 1               # מדלגים על תו שאינו אות\n        elif not chars[right].isalpha():\n            right -= 1\n        else:\n            chars[left], chars[right] = chars[right], chars[left]\n            left += 1\n            right -= 1\n    return ''.join(chars)\n",
  "explanation": "<p>זו וריאציה מלמדת על <b>two pointers</b>: המצביעים אינם מתקדמים בהכרח יחד. בכל\nסיבוב של הלולאה מתבצעת בדיוק אחת משלוש פעולות — קידום שמאל, נסיגת ימין, או החלפה\nוקידום שניהם. בכל אחת מהן המרחק בין המצביעים קטן לפחות ב-1, ולכן הלולאה מסתיימת\nוהריצה לינארית.</p>\n<p>ההחלפה נעשית בשורה אחת בעזרת פריקת tuple:\n<code>chars[left], chars[right] = chars[right], chars[left]</code> — פייתון מחשב קודם את\nאגף ימין ואז משבץ, כך שאין צורך במשתנה עזר.</p>\n<p><b>סיבוכיות:</b> O(n) בזמן, כי כל אינדקס נבדק לכל היותר פעם אחת, ו-O(n) בזיכרון\nלרשימת התווים. שים לב שהמיקומים של התווים שאינם אותיות נשמרים אוטומטית — מעולם לא\nנגענו בהם.</p>",
  "tests": [
   {
    "name": "מקף באמצע",
    "code": "assert solve('ab-cd') == 'dc-ba'"
   },
   {
    "name": "דוגמה מורכבת",
    "code": "assert solve('a-bC-dEf-ghIj') == 'j-Ih-gfE-dCba'"
   },
   {
    "name": "מקרה קצה: ריק, אות אחת, בלי אותיות",
    "code": "assert solve('') == ''\nassert solve('a') == 'a'\nassert solve('1234') == '1234'"
   },
   {
    "name": "רווחים נשמרים במקום",
    "code": "assert solve('a b c') == 'c b a'\nassert solve('Test1ing-Leet=code-Q!') == 'Qedo1cte-eLgn=itse-T!'"
   },
   {
    "name": "קלט גדול",
    "code": "core = 'abcde' * 4000\nsrc = core + '---'\nexpected = core[::-1] + '---'\nassert solve(src) == expected"
   }
  ]
 },
 {
  "id": 119,
  "num": 119,
  "level": 5,
  "title": "דחיסת ריצות (RLE)",
  "diff": "hard",
  "points": 35,
  "tags": [
   "מחרוזות",
   "דחיסה",
   "לולאות"
  ],
  "desc": "<p><b>Run-Length Encoding</b> (דחיסת ריצות) מקצרת מחרוזת על ידי החלפת כל רצף של\nתו זהה בתו עצמו ואחריו מספר החזרות. כתוב פונקציה <code>solve(s)</code> שמקבלת מחרוזת\nשל אותיות קטנות ומחזירה את הצורה הדחוסה — <b>תמיד</b> תו ואחריו מספר, גם כשהמספר 1.</p>\n<pre>solve(\"aaabbc\")       -&gt; \"a3b2c1\"\nsolve(\"abc\")          -&gt; \"a1b1c1\"\nsolve(\"aaaaaaaaaaaa\") -&gt; \"a12\"\nsolve(\"\")             -&gt; \"\"</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n)</b> בזמן.</p>",
  "hint": "עבור על המחרוזת עם מונה של הריצה הנוכחית. כשהתו הנוכחי שונה מהקודם — הוסף לפלט את התו הקודם ואת המונה ואפס. אל תשכח לפלוט את הריצה האחרונה אחרי סוף הלולאה. אסוף לרשימה ובסוף <code>''.join</code>, זה מהיר מהדבקת מחרוזות בלולאה.",
  "starter": "def solve(s):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(s):\n    if not s:\n        return ''\n    parts = []\n    current = s[0]\n    count = 1\n    for ch in s[1:]:\n        if ch == current:\n            count += 1\n        else:\n            parts.append(current + str(count))   # סוגרים ריצה\n            current = ch\n            count = 1\n    parts.append(current + str(count))           # הריצה האחרונה\n    return ''.join(parts)\n",
  "explanation": "<p>הדפוס כאן נקרא לעיתים \"עיבוד קבוצות רצופות\": שומרים את זהות הריצה הנוכחית\n(<code>current</code>) ואת אורכה (<code>count</code>), ופולטים אותה רק כשמגלים שהיא\nנגמרה. מכאן נובעת המלכודת הקלאסית — הריצה האחרונה לעולם לא \"נגמרת\" בתוך הלולאה,\nולכן חייבים לפלוט אותה שורה אחת אחרי הלולאה.</p>\n<p>מקרה הקצה של מחרוזת ריקה מטופל מראש, כי <code>s[0]</code> היה זורק שגיאה.</p>\n<p><b>סיבוכיות:</b> O(n) בזמן. חשוב לצבור לרשימה ולחבר פעם אחת ב-<code>join</code>:\nמחרוזות בפייתון אינן ניתנות לשינוי, ולכן <code>out += ...</code> בתוך לולאה מייצר\nמחרוזת חדשה בכל צעד ועלול להגיע ל-O(n²).</p>",
  "tests": [
   {
    "name": "דחיסה בסיסית",
    "code": "assert solve('aaabbc') == 'a3b2c1'"
   },
   {
    "name": "בלי חזרות",
    "code": "assert solve('abc') == 'a1b1c1'"
   },
   {
    "name": "מקרה קצה: ריק ותו יחיד",
    "code": "assert solve('') == ''\nassert solve('a') == 'a1'"
   },
   {
    "name": "ריצה דו-ספרתית",
    "code": "assert solve('a' * 12) == 'a12'\nassert solve('a' * 100 + 'b') == 'a100b1'"
   },
   {
    "name": "קלט גדול",
    "code": "big = ''\nexpected = ''\nfor i in range(200):\n    ch = 'abcde'[i % 5]\n    big += ch * (i + 1)\n    expected += ch + str(i + 1)\nassert solve(big) == expected"
   }
  ]
 },
 {
  "id": 120,
  "num": 120,
  "level": 5,
  "title": "פענוח דחיסת ריצות",
  "diff": "hard",
  "points": 35,
  "tags": [
   "מחרוזות",
   "פענוח",
   "פרסינג"
  ],
  "desc": "<p>זהו התרגיל ההפוך ל-RLE. כתוב פונקציה <code>solve(s)</code> שמקבלת מחרוזת דחוסה\nבפורמט \"אות ואחריה מספר\" ומחזירה את המחרוזת המקורית. המספרים עשויים להיות\n<b>רב-ספרתיים</b>, ומספר 0 מוחק את האות לחלוטין.</p>\n<pre>solve(\"a3b2c1\")  -&gt; \"aaabbc\"\nsolve(\"a12\")     -&gt; \"aaaaaaaaaaaa\"\nsolve(\"x0y2\")    -&gt; \"yy\"\nsolve(\"\")        -&gt; \"\"</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n + אורך הפלט)</b>, כאשר n הוא אורך המחרוזת הדחוסה.</p>",
  "hint": "רוץ עם אינדקס ידני (<code>while</code>) ולא עם <code>for</code>: התו הנוכחי הוא האות, ואז התקדם קדימה כל עוד <code>s[j].isdigit()</code> כדי לאסוף את כל ספרות המספר. <code>int('12')</code> ממיר את המחרוזת שנאספה למספר, וכפל מחרוזת <code>ch * n</code> עושה את השאר.",
  "starter": "def solve(s):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(s):\n    parts = []\n    i = 0\n    while i < len(s):\n        ch = s[i]           # האות\n        i += 1\n        start = i\n        while i < len(s) and s[i].isdigit():   # אוספים מספר רב-ספרתי\n            i += 1\n        count = int(s[start:i])\n        parts.append(ch * count)               # count == 0 מוסיף מחרוזת ריקה\n    return ''.join(parts)\n",
  "explanation": "<p>זהו תרגיל <b>פרסינג</b> (ניתוח מחרוזת) קלאסי, והלקח המרכזי שלו הוא שכאשר מספר\nהתווים שנצרכים בכל צעד אינו קבוע, לולאת <code>for</code> אינה מתאימה — צריך אינדקס\nשאנחנו מקדמים בעצמנו בתוך <code>while</code>.</p>\n<p>הלולאה הפנימית \"בולעת\" את כל הספרות הרצופות, ולכן <code>a12</code> מפוענח כ-12\nחזרות ולא כ-1 ואז 2. הפרוסה <code>s[start:i]</code> מחזירה את המספר כמחרוזת,\nו-<code>int</code> ממיר אותו. כפל מחרוזת בפייתון מטפל באפס באופן טבעי:\n<code>'x' * 0</code> הוא מחרוזת ריקה, ולכן אין צורך בבדיקה מיוחדת.</p>\n<p><b>סיבוכיות:</b> כל תו של הקלט נקרא פעם אחת, ובניית הפלט עולה כאורכו. סך הכל\nO(n + אורך הפלט). שני האיברים נחוצים: הפלט יכול להיות ארוך בהרבה מהקלט\n(<code>\"a12\"</code> באורך 3 מייצר 12 תווים), אבל גם קצר ממנו\n(<code>\"a1b1c1\"</code> באורך 6 מייצר 3 תווים בלבד).</p>",
  "tests": [
   {
    "name": "פענוח בסיסי",
    "code": "assert solve('a3b2c1') == 'aaabbc'"
   },
   {
    "name": "מספר רב-ספרתי",
    "code": "assert solve('a12') == 'a' * 12\nassert solve('a10b2') == 'a' * 10 + 'bb'"
   },
   {
    "name": "מקרה קצה: ריק ואפס חזרות",
    "code": "assert solve('') == ''\nassert solve('x0y2') == 'yy'\nassert solve('x0') == ''"
   },
   {
    "name": "הלוך ושוב",
    "code": "assert solve('a1b1c1') == 'abc'\nassert solve('z9') == 'z' * 9"
   },
   {
    "name": "קלט גדול",
    "code": "src = ''\nexpected = ''\nfor i in range(400):\n    ch = 'abcdefg'[i % 7]\n    src += ch + str(i + 1)\n    expected += ch * (i + 1)\nassert solve(src) == expected"
   }
  ]
 },
 {
  "id": 121,
  "num": 121,
  "level": 5,
  "title": "זוג שסכומו X במערך ממוין",
  "diff": "hard",
  "points": 35,
  "tags": [
   "two pointers",
   "מערכים",
   "חיפוש"
  ],
  "desc": "<p>נתונה רשימת מספרים <b>ממוינת בסדר עולה</b> ומספר יעד. כתוב פונקציה\n<code>solve(nums, target)</code> שמחזירה tuple של שני <b>אינדקסים</b>\n<code>(i, j)</code> עם <code>i &lt; j</code> כך ש-<code>nums[i] + nums[j] == target</code>.\nאם אין זוג כזה — החזר <code>()</code> (tuple ריק). אם יש כמה פתרונות — החזר את זה עם\n<code>i</code> הקטן ביותר.</p>\n<pre>solve([2, 7, 11, 15], 9)   -&gt; (0, 1)\nsolve([1, 2, 3, 4, 6], 10) -&gt; (3, 4)\nsolve([1, 2, 3], 100)      -&gt; ()\nsolve([], 5)               -&gt; ()</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n)</b> בזמן ו-<b>O(1)</b> בזיכרון — נצל את העובדה שהמערך ממוין.</p>",
  "hint": "כיוון שהמערך ממוין, שים מצביע בהתחלה ומצביע בסוף. אם הסכום גדול מהיעד — הקטן אותו על ידי נסיגת המצביע הימני. אם הוא קטן מהיעד — הגדל אותו על ידי קידום השמאלי. אם הוא שווה — מצאת.",
  "starter": "def solve(nums, target):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums, target):\n    left = 0\n    right = len(nums) - 1\n    while left < right:\n        total = nums[left] + nums[right]\n        if total == target:\n            return (left, right)\n        elif total < target:\n            left += 1        # צריך סכום גדול יותר\n        else:\n            right -= 1       # צריך סכום קטן יותר\n    return ()\n",
  "explanation": "<p>הפתרון התמים בודק כל זוג ועולה O(n²). המידע שחוסך את הזמן הוא <b>המיון</b>:\nכשמסתכלים על הזוג הקיצוני (הקטן ביותר עם הגדול ביותר), אפשר להסיק בוודאות לאיזה כיוון\nלזוז.</p>\n<p>נניח שהסכום גדול מדי. אז <code>nums[right]</code> גדול מדי עבור <b>כל</b> שותף אפשרי\nשנשאר משמאלו, כי כולם גדולים או שווים ל-<code>nums[left]</code>. לכן אפשר לפסול את\n<code>right</code> כולו ולסגת שמאלה — וזה בדיוק מה שהופך את האלגוריתם ללינארי.\nבאופן סימטרי, סכום קטן מדי פוסל את <code>nums[left]</code>.</p>\n<p><b>סיבוכיות:</b> כל צעד מקרב את המצביעים ב-1, ולכן לכל היותר n צעדים — O(n) בזמן\nו-O(1) בזיכרון (רק שני מצביעים). כיוון שמתחילים מ-<code>left = 0</code> וזזים ימינה\nרק כשחייבים, האינדקס השמאלי שמוחזר הוא הקטן ביותר האפשרי.</p>",
  "tests": [
   {
    "name": "זוג בהתחלה",
    "code": "assert solve([2, 7, 11, 15], 9) == (0, 1)"
   },
   {
    "name": "זוג בסוף",
    "code": "assert solve([1, 2, 3, 4, 6], 10) == (3, 4)"
   },
   {
    "name": "מקרה קצה: ריק, איבר יחיד, אין פתרון",
    "code": "assert solve([], 5) == ()\nassert solve([5], 5) == ()\nassert solve([1, 2, 3], 100) == ()"
   },
   {
    "name": "מספרים שליליים וכפילויות",
    "code": "assert solve([-5, -3, 0, 3, 8], 0) == (1, 3)\nassert solve([2, 2, 2], 4) == (0, 2)\nassert solve([1, 2, 2, 3], 4) == (0, 3)"
   },
   {
    "name": "קלט גדול",
    "code": "big = list(range(0, 60000, 3))\nn = len(big)\nassert solve(big, big[0] + big[n - 1]) == (0, n - 1)\ni, j = solve(big, big[7] + big[n - 4])\nassert i < j and big[i] + big[j] == big[7] + big[n - 4]\nassert solve(big, 1) == ()"
   }
  ]
 },
 {
  "id": 122,
  "num": 122,
  "level": 5,
  "title": "הסרת כפילויות במקום",
  "diff": "hard",
  "points": 35,
  "tags": [
   "two pointers",
   "מערכים",
   "in-place"
  ],
  "desc": "<p>נתונה רשימה <b>ממוינת</b>. כתוב פונקציה <code>solve(nums)</code> שמסירה את\nהכפילויות <b>במקום</b> (in-place, בלי ליצור רשימה חדשה): אחרי הקריאה,\n<code>k</code> התאים הראשונים של <code>nums</code> חייבים להכיל את הערכים השונים\nבסדר עולה. הפונקציה מחזירה את <code>k</code>. מה שנמצא אחרי המקום ה-k אינו חשוב.</p>\n<pre>nums = [1, 1, 2]\nk = solve(nums)        # k -&gt; 2, nums[:2] -&gt; [1, 2]\n\nnums = [0, 0, 1, 1, 1, 2, 2, 3]\nk = solve(nums)        # k -&gt; 4, nums[:4] -&gt; [0, 1, 2, 3]\n\nsolve([])              # -&gt; 0</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n)</b> בזמן ו-<b>O(1)</b> בזיכרון נוסף.</p>",
  "hint": "החזק מצביע כתיבה (<code>write</code>) ומצביע קריאה. מצביע הקריאה סורק את כל הרשימה; בכל פעם שהערך שונה מהערך האחרון שנכתב — כתוב אותו למקום <code>write</code> וקדם את מצביע הכתיבה. בסוף <code>write</code> הוא בדיוק מספר הערכים השונים.",
  "starter": "def solve(nums):\n    # כתוב כאן (שנה את nums עצמו, החזר את k)\n    pass\n",
  "solution": "def solve(nums):\n    if not nums:\n        return 0\n    write = 1                       # המקום הבא לכתיבה; nums[0] תמיד נשאר\n    for read in range(1, len(nums)):\n        if nums[read] != nums[write - 1]:   # ערך חדש לעומת האחרון שנכתב\n            nums[write] = nums[read]\n            write += 1\n    return write\n",
  "explanation": "<p>זהו דפוס <b>fast/slow pointers</b> (מצביע קריאה מהיר ומצביע כתיבה איטי) — הבסיס\nלכל אלגוריתם \"סינון במקום\". מצביע הקריאה תמיד מקדים או שווה למצביע הכתיבה, ולכן אף פעם\nלא דורסים ערך שעדיין לא נקרא. זה מה שמאפשר לעבוד ללא זיכרון נוסף.</p>\n<p>ההשוואה נעשית מול <code>nums[write - 1]</code>, כלומר מול הערך <b>האחרון שנשמר</b>,\nולא מול <code>nums[read - 1]</code>. שתי הגרסאות שקולות כאן כי הרשימה ממוינת, אבל\nההשוואה מול האחרון שנשמר היא הנכונה עקרונית: היא נשאלת על הערך שבאמת נשמר בפלט,\nולא על ערך שאולי נדרס. שים לב שהאלגוריתם כולו נשען על המיון — בקלט לא ממוין\n(<code>[1, 2, 1]</code>) הוא לא יסיר את הכפילות, כי הוא משווה רק לערך האחרון.</p>\n<p><b>סיבוכיות:</b> מעבר יחיד — O(n) בזמן, ו-O(1) זיכרון נוסף כי אנחנו כותבים לתוך\nהמערך המקורי. הערה חשובה: מחיקה אמיתית של איברים מאמצע רשימה\n(<code>del nums[i]</code>) בתוך לולאה עולה O(n) לכל מחיקה ומגיעה ל-O(n²).</p>",
  "tests": [
   {
    "name": "כפילות פשוטה",
    "code": "nums = [1, 1, 2]\nk = solve(nums)\nassert k == 2 and nums[:k] == [1, 2]"
   },
   {
    "name": "כפילויות מרובות",
    "code": "nums = [0, 0, 1, 1, 1, 2, 2, 3]\nk = solve(nums)\nassert k == 4 and nums[:k] == [0, 1, 2, 3]"
   },
   {
    "name": "מקרה קצה: ריק ואיבר יחיד",
    "code": "a = []\nassert solve(a) == 0\nb = [7]\nk = solve(b)\nassert k == 1 and b[:k] == [7]"
   },
   {
    "name": "כל האיברים זהים / שליליים",
    "code": "a = [5, 5, 5, 5]\nk = solve(a)\nassert k == 1 and a[:k] == [5]\nb = [-9, -9, -2, 0, 0]\nk2 = solve(b)\nassert k2 == 3 and b[:k2] == [-9, -2, 0]"
   },
   {
    "name": "קלט גדול",
    "code": "src = []\nfor v in range(5000):\n    src.append(v)\n    src.append(v)\nk = solve(src)\nassert k == 5000\nassert src[:k] == list(range(5000))"
   }
  ]
 },
 {
  "id": 123,
  "num": 123,
  "level": 5,
  "title": "מיזוג שתי רשימות ממוינות",
  "diff": "hard",
  "points": 35,
  "tags": [
   "two pointers",
   "מיזוג",
   "מערכים"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(a, b)</code> שמקבלת שתי רשימות ממוינות בסדר עולה\nומחזירה רשימה <b>חדשה</b> ממוינת שמכילה את כל האיברים משתיהן (כולל כפילויות).</p>\n<pre>solve([1, 3, 5], [2, 4, 6])  -&gt; [1, 2, 3, 4, 5, 6]\nsolve([1, 2], [])            -&gt; [1, 2]\nsolve([], [])                -&gt; []\nsolve([1, 1], [1])           -&gt; [1, 1, 1]</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n + m)</b>. אסור להשתמש ב-<code>sorted</code> — זה היה נותן\nO((n+m)log(n+m)) ומפספס את כל הרעיון.</p>",
  "hint": "שני מצביעים, אחד לכל רשימה. בכל צעד השווה את שני הראשים ולקח את הקטן, וקדם רק את המצביע שממנו לקחת. כשאחת הרשימות נגמרת, שרשר את כל השארית של השנייה — היא כבר ממוינת.",
  "starter": "def solve(a, b):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(a, b):\n    out = []\n    i = 0\n    j = 0\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:      # <= שומר על יציבות: שוויון לוקח מ-a קודם\n            out.append(a[i])\n            i += 1\n        else:\n            out.append(b[j])\n            j += 1\n    out.extend(a[i:])         # שארית אחת מהן ריקה\n    out.extend(b[j:])\n    return out\n",
  "explanation": "<p>זהו שלב ה-merge — הלב של merge sort. הטענה שמצדיקה אותו: אם שתי הרשימות ממוינות,\nאז האיבר הקטן ביותר בעולם כולו הוא בהכרח אחד משני הראשים. לכן מספיק להשוות שני ערכים\nבכל צעד כדי לדעת מה האיבר הבא בפלט.</p>\n<p>שתי נקודות שקל לטעות בהן. הראשונה: הלולאה מסתיימת ברגע ש<b>אחת</b> הרשימות נגמרה,\nולכן חובה לשרשר את השארית של השנייה — היא כבר ממוינת וגדולה מכל מה שנכתב. השנייה:\nהשימוש ב-<code>&lt;=</code> ולא ב-<code>&lt;</code> שומר על <b>יציבות</b> (stability),\nכלומר על הסדר היחסי המקורי בין איברים שווים.</p>\n<p><b>סיבוכיות:</b> כל איטרציה מוסיפה בדיוק איבר אחד לפלט, ולכן יש בדיוק n+m צעדים —\nO(n+m) בזמן ובזיכרון. זהו שיפור אמיתי על פני חיבור הרשימות ומיון.</p>",
  "tests": [
   {
    "name": "מיזוג לסירוגין",
    "code": "assert solve([1, 3, 5], [2, 4, 6]) == [1, 2, 3, 4, 5, 6]"
   },
   {
    "name": "מקרה קצה: רשימות ריקות",
    "code": "assert solve([], []) == []\nassert solve([1, 2], []) == [1, 2]\nassert solve([], [3]) == [3]"
   },
   {
    "name": "כפילויות וערכים זהים",
    "code": "assert solve([1, 1], [1]) == [1, 1, 1]\nassert solve([2, 2, 2], [2, 2]) == [2, 2, 2, 2, 2]"
   },
   {
    "name": "שליליים וטווחים לא חופפים",
    "code": "assert solve([-5, -1], [0, 4]) == [-5, -1, 0, 4]\nassert solve([10, 20], [1, 2]) == [1, 2, 10, 20]"
   },
   {
    "name": "קלט גדול",
    "code": "a = list(range(0, 20000, 2))\nb = list(range(1, 20000, 2))\nassert solve(a, b) == list(range(20000))"
   }
  ]
 },
 {
  "id": 124,
  "num": 124,
  "level": 5,
  "title": "תת-מחרוזת ארוכה ביותר בלי תווים חוזרים",
  "diff": "hard",
  "points": 35,
  "tags": [
   "sliding window",
   "מחרוזות",
   "מילונים"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(s)</code> שמחזירה את <b>אורך</b> תת-המחרוזת הרצופה\nהארוכה ביותר שבה אין תו שחוזר על עצמו.</p>\n<pre>solve(\"abcabcbb\")  -&gt; 3     # \"abc\"\nsolve(\"bbbbb\")     -&gt; 1     # \"b\"\nsolve(\"pwwkew\")    -&gt; 3     # \"wke\" (לא \"pwke\" - זו אינה רצופה)\nsolve(\"\")          -&gt; 0</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n)</b> בזמן — מעבר אחד עם <b>sliding window</b> (חלון מחליק).</p>",
  "hint": "החזק חלון <code>[start, i]</code> ומילון שממפה תו למקום האחרון שבו נראה. כשהתו הנוכחי כבר נמצא בחלון (כלומר המיקום האחרון שלו גדול או שווה ל-<code>start</code>) — הקפץ את <code>start</code> למקום שאחרי ההופעה הקודמת. בכל צעד עדכן את המקסימום.",
  "starter": "def solve(s):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(s):\n    last_seen = {}     # תו -> האינדקס האחרון שבו נראה\n    start = 0          # תחילת החלון הנוכחי\n    best = 0\n    for i, ch in enumerate(s):\n        if ch in last_seen and last_seen[ch] >= start:\n            start = last_seen[ch] + 1   # מכווצים את החלון מעבר לחזרה\n        last_seen[ch] = i\n        if i - start + 1 > best:\n            best = i - start + 1\n    return best\n",
  "explanation": "<p><b>Sliding window</b> (חלון מחליק) הוא דפוס שבו מחזיקים קטע רצוף\n<code>[start, i]</code> ששומר על תכונה מסוימת — כאן \"אין תו כפול בתוכו\". הקצה הימני\nמתקדם בכל איטרציה, והקצה השמאלי קופץ קדימה רק כשהתכונה מופרת.</p>\n<p>הפרט הקריטי הוא התנאי <code>last_seen[ch] &gt;= start</code>. תו יכול להופיע במילון\nמהופעה ישנה שכבר <b>מחוץ</b> לחלון, ואז אסור להזיז את <code>start</code> אחורה. בלי\nהבדיקה הזו <code>\"abba\"</code> היה מחזיר תשובה שגויה: כשמגיעים ל-a האחרון,\n<code>last_seen['a']</code> הוא 0 אבל החלון כבר מתחיל ב-2.</p>\n<p><b>סיבוכיות:</b> כל אינדקס נכנס לחלון פעם אחת ויוצא לכל היותר פעם אחת, ולכן O(n)\nבזמן — למרות שיש \"שני מצביעים\", אין כאן לולאה מקוננת. הזיכרון O(k) לפי מספר התווים\nהשונים. הפתרון הנאיבי, שבודק כל תת-מחרוזת, עולה O(n³) או O(n²).</p>",
  "tests": [
   {
    "name": "דוגמה קלאסית",
    "code": "assert solve('abcabcbb') == 3"
   },
   {
    "name": "כל התווים זהים",
    "code": "assert solve('bbbbb') == 1"
   },
   {
    "name": "מקרה קצה: ריק ותו יחיד",
    "code": "assert solve('') == 0\nassert solve('a') == 1"
   },
   {
    "name": "הופעה ישנה מחוץ לחלון",
    "code": "assert solve('abba') == 2\nassert solve('pwwkew') == 3\nassert solve('tmmzuxt') == 5"
   },
   {
    "name": "קלט גדול",
    "code": "big = 'abcdefghij' * 4000\nassert solve(big) == 10\nunique = ''\nfor i in range(26):\n    unique += chr(65 + i)\nassert solve(unique) == 26\nassert solve(unique + unique) == 26"
   }
  ]
 },
 {
  "id": 125,
  "num": 125,
  "level": 5,
  "title": "סכום מקסימלי בחלון בגודל k",
  "diff": "hard",
  "points": 35,
  "tags": [
   "sliding window",
   "מערכים",
   "סכומים"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums, k)</code> שמחזירה את הסכום המקסימלי של\n<code>k</code> איברים <b>רצופים</b> ברשימה. אם <code>k</code> אינו חוקי (קטן או שווה\nלאפס, או גדול מאורך הרשימה) — החזר <code>0</code>.</p>\n<pre>solve([1, 4, 2, 10, 2, 3, 1, 0, 20], 4) -&gt; 24    # החלון [3, 1, 0, 20]\nsolve([-1, -2, -3], 2)                  -&gt; -3\nsolve([5], 1)                           -&gt; 5\nsolve([1, 2], 5)                        -&gt; 0</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n)</b> — אסור לחשב כל חלון מאפס.</p>",
  "hint": "חשב את סכום החלון הראשון פעם אחת. אחר כך, כדי לעבור לחלון הבא, אין צורך לסכום מחדש: הוסף את האיבר שנכנס מימין והחסר את זה שיוצא משמאל. זו הטכניקה שמורידה את הסיבוכיות מ-O(n·k) ל-O(n).",
  "starter": "def solve(nums, k):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums, k):\n    n = len(nums)\n    if k <= 0 or k > n:\n        return 0\n    window = sum(nums[:k])       # החלון הראשון - פעם אחת בלבד\n    best = window\n    for i in range(k, n):\n        window += nums[i] - nums[i - k]   # נכנס מימין, יוצא משמאל\n        if window > best:\n            best = window\n    return best\n",
  "explanation": "<p>זו הצורה הטהורה של <b>sliding window</b> בגודל קבוע. התובנה: שני חלונות סמוכים\nחולקים k−1 איברים, ולכן חבל לסכום אותם שוב. מעבר לחלון הבא הוא פעולה אחת של\nחיבור וחיסור, בזמן קבוע.</p>\n<p>שים לב לאתחול: <code>best</code> חייב להתחיל מסכום החלון הראשון ולא מאפס. אילו\nהיינו מאתחלים ל-0, קלט של מספרים שליליים בלבד היה מחזיר 0 — תשובה שאינה סכום של אף\nחלון קיים.</p>\n<p><b>סיבוכיות:</b> חישוב ראשוני O(k) ואחריו מעבר יחיד עם עבודה קבועה לכל איבר, סך\nהכל O(n) בזמן ו-O(1) בזיכרון. הפתרון הנאיבי, שסוכם כל חלון מחדש, עולה O(n·k) ונחנק\nכש-k גדול.</p>",
  "tests": [
   {
    "name": "חלון באמצע וחלון בסוף",
    "code": "assert solve([1, 4, 2, 10, 2, 3, 1, 0, 20], 4) == 24\nassert solve([1, 4, 2, 10], 2) == 12"
   },
   {
    "name": "מקרה קצה: k לא חוקי ורשימה ריקה",
    "code": "assert solve([1, 2], 5) == 0\nassert solve([1, 2], 0) == 0\nassert solve([], 3) == 0\nassert solve([], 0) == 0"
   },
   {
    "name": "שליליים בלבד",
    "code": "assert solve([-1, -2, -3], 2) == -3\nassert solve([-5, -5, -5], 3) == -15"
   },
   {
    "name": "k=1 ו-k=n ואיבר יחיד",
    "code": "assert solve([5], 1) == 5\nassert solve([3, 9, 2], 1) == 9\nassert solve([3, 9, 2], 3) == 14"
   },
   {
    "name": "קלט גדול",
    "code": "big = [(i * 37) % 101 for i in range(30000)]\nbest = 0\nwindow = sum(big[:50])\nbest = window\nfor i in range(50, len(big)):\n    window += big[i] - big[i - 50]\n    if window > best:\n        best = window\nassert solve(big, 50) == best\nassert solve(big, len(big)) == sum(big)"
   }
  ]
 },
 {
  "id": 126,
  "num": 126,
  "level": 5,
  "title": "סכומי טווחים עם prefix sum",
  "diff": "hard",
  "points": 35,
  "tags": [
   "prefix sum",
   "מערכים",
   "אופטימיזציה"
  ],
  "desc": "<p>נתונה רשימת מספרים ורשימת שאילתות. כל שאילתה היא tuple <code>(l, r)</code>,\nוהתשובה עליה היא סכום האיברים מאינדקס <code>l</code> עד <code>r</code>\n<b>כולל</b>. כתוב פונקציה <code>solve(nums, queries)</code> שמחזירה רשימת תשובות\nבאותו סדר. אפשר להניח שכל שאילתה חוקית.</p>\n<pre>solve([1, 2, 3, 4, 5], [(0, 2), (1, 3), (4, 4)]) -&gt; [6, 9, 5]\nsolve([7], [(0, 0), (0, 0)])                     -&gt; [7, 7]\nsolve([1, 2, 3], [])                             -&gt; []</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n + q)</b> — עיבוד מקדים חד-פעמי, ואז תשובה בזמן קבוע לכל\nשאילתה.</p>",
  "hint": "בנה מערך <b>prefix</b> באורך n+1 כך ש-<code>prefix[i]</code> הוא סכום i האיברים הראשונים (ו-<code>prefix[0] = 0</code>). אז הסכום בטווח <code>[l, r]</code> הוא הפרש של שני ערכים מהמערך הזה. חשוב היטב אילו שניים.",
  "starter": "def solve(nums, queries):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums, queries):\n    prefix = [0] * (len(nums) + 1)\n    for i, v in enumerate(nums):\n        prefix[i + 1] = prefix[i] + v      # prefix[i] = סכום i האיברים הראשונים\n    out = []\n    for l, r in queries:\n        out.append(prefix[r + 1] - prefix[l])   # טווח סגור [l, r]\n    return out\n",
  "explanation": "<p><b>Prefix sum</b> (סכום מצטבר) הוא עיבוד מקדים שהופך שאלות על טווחים לחיסור\nיחיד. מגדירים <code>prefix[i]</code> כסכום האיברים <code>nums[0..i-1]</code>, ואז\nמתקיים:</p>\n<pre>sum(nums[l..r]) = prefix[r + 1] - prefix[l]</pre>\n<p>הכל נשען על ההזזה של אחד: המערך באורך n+1 ומתחיל ב-<code>prefix[0] = 0</code>.\nזהו \"איבר דמה\" שחוסך את מקרה הקצה <code>l == 0</code> — בלעדיו היינו צריכים\n<code>if l == 0</code> נפרד. השימוש ב-<code>r + 1</code> נובע מכך שהטווח <b>סגור</b>\nוכולל את r.</p>\n<p><b>סיבוכיות:</b> בניית המערך O(n) פעם אחת, וכל שאילתה O(1) — סך הכל O(n + q).\nהפתרון הנאיבי, <code>sum(nums[l:r+1])</code> לכל שאילתה, עולה O(n·q) ונחנק כשיש\nהרבה שאילתות. זה בדיוק המסחר הקלאסי: זיכרון O(n) נוסף תמורת זמן.</p>",
  "tests": [
   {
    "name": "שאילתות בסיסיות",
    "code": "assert solve([1, 2, 3, 4, 5], [(0, 2), (1, 3), (4, 4)]) == [6, 9, 5]"
   },
   {
    "name": "כל המערך ואיבר יחיד",
    "code": "assert solve([1, 2, 3, 4, 5], [(0, 4)]) == [15]\nassert solve([7], [(0, 0), (0, 0)]) == [7, 7]"
   },
   {
    "name": "מקרה קצה: בלי שאילתות / מערך ריק",
    "code": "assert solve([1, 2, 3], []) == []\nassert solve([], []) == []"
   },
   {
    "name": "שליליים ואפסים",
    "code": "assert solve([-1, -2, 5, 0], [(0, 1), (0, 3), (2, 3)]) == [-3, 2, 5]"
   },
   {
    "name": "קלט גדול",
    "code": "nums = [(i % 7) - 3 for i in range(20000)]\nqs = [(i, i + 100) for i in range(0, 19000, 97)]\nexpected = [sum(nums[l:r + 1]) for l, r in qs]\nassert solve(nums, qs) == expected"
   }
  ]
 },
 {
  "id": 127,
  "num": 127,
  "level": 5,
  "title": "כמה תת-מערכים סכומם k",
  "diff": "hard",
  "points": 35,
  "tags": [
   "prefix sum",
   "מילונים",
   "מערכים"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums, k)</code> שמחזירה את <b>מספר</b> תת-המערכים\nהרצופים (לא ריקים) שסכומם בדיוק <code>k</code>. תת-מערכים שונים באינדקסים נספרים\nבנפרד, גם אם התוכן שלהם זהה.</p>\n<pre>solve([1, 1, 1], 2)        -&gt; 2     # [0..1] ו-[1..2]\nsolve([1, 2, 3], 3)        -&gt; 2     # [3] ו-[1,2]\nsolve([1, -1, 0], 0)       -&gt; 3     # [1,-1], [0], [1,-1,0]\nsolve([], 0)               -&gt; 0</pre>\n<p>שים לב: יש מספרים שליליים, ולכן <b>אי אפשר</b> להשתמש כאן ב-sliding window.\nהסיבוכיות הנדרשת: <b>O(n)</b>.</p>",
  "hint": "אם <code>P[j]</code> הוא הסכום המצטבר עד j, אז סכום תת-המערך <code>(i, j]</code> הוא <code>P[j] - P[i]</code>. לכן, כשאתה עומד ב-j, אתה מחפש כמה prefix קודמים היו שווים ל-<code>P[j] - k</code>. שמור מילון שסופר כמה פעמים ראית כל ערך prefix, ואל תשכח לאתחל אותו עם <code>{0: 1}</code>.",
  "starter": "def solve(nums, k):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums, k):\n    counts = {0: 1}      # prefix ריק נראה פעם אחת - מאפשר תת-מערך שמתחיל באינדקס 0\n    running = 0\n    total = 0\n    for v in nums:\n        running += v\n        need = running - k\n        if need in counts:\n            total += counts[need]      # כל prefix כזה סוגר תת-מערך תקין\n        counts[running] = counts.get(running, 0) + 1\n    return total\n",
  "explanation": "<p>זהו שילוב של שני רעיונות: <b>prefix sum</b> ו-<b>hash map</b>. נסמן ב-P את\nהסכום המצטבר. סכום תת-מערך שמסתיים באינדקס j ומתחיל אחרי אינדקס i הוא\n<code>P[j] − P[i]</code>. הדרישה שהסכום יהיה k שקולה ל-<code>P[i] = P[j] − k</code>.</p>\n<p>לכן, במקום לחפש התחלות בלולאה פנימית, שומרים מילון שסופר <b>כמה פעמים</b> כבר ראינו\nכל ערך של prefix, ובכל צעד שואלים אותו שאלה אחת בזמן קבוע. הספירה חשובה: אם אותו ערך\nprefix הופיע שלוש פעמים, יש שלוש התחלות חוקיות.</p>\n<p>האתחול <code>{0: 1}</code> מייצג את ה-prefix הריק שלפני תחילת המערך, והוא זה\nשמאפשר לספור תת-מערכים שמתחילים באינדקס 0. בלעדיו <code>solve([3], 3)</code> היה\nמחזיר 0.</p>\n<p><b>סיבוכיות:</b> מעבר אחד עם פעולות מילון בזמן קבוע — O(n) בזמן ו-O(n) בזיכרון.\nהפתרון הנאיבי בודק כל זוג אינדקסים ועולה O(n²). ולמה לא sliding window? כי עם ערכים\nשליליים הסכום אינו מונוטוני, וכיווץ החלון אינו מבטיח הקטנה של הסכום.</p>",
  "tests": [
   {
    "name": "חזרות זהות",
    "code": "assert solve([1, 1, 1], 2) == 2"
   },
   {
    "name": "תת-מערך שמתחיל באינדקס 0",
    "code": "assert solve([1, 2, 3], 3) == 2\nassert solve([3], 3) == 1"
   },
   {
    "name": "מקרה קצה: ריק ואפסים",
    "code": "assert solve([], 0) == 0\nassert solve([], 5) == 0\nassert solve([0, 0, 0], 0) == 6"
   },
   {
    "name": "שליליים",
    "code": "assert solve([1, -1, 0], 0) == 3\nassert solve([-1, -1, 1], -2) == 1\nassert solve([1, 2, 3], 100) == 0"
   },
   {
    "name": "קלט גדול",
    "code": "big = [1] * 4000\nn = 4000\nassert solve(big, 10) == n - 10 + 1\nalt = [1, -1] * 3000\nassert solve(alt, 0) == 3000 * 3000"
   }
  ]
 },
 {
  "id": 128,
  "num": 128,
  "level": 5,
  "title": "סכום תת-מערך מקסימלי (Kadane)",
  "diff": "hard",
  "points": 35,
  "tags": [
   "Kadane",
   "מערכים",
   "תכנון דינמי"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums)</code> שמחזירה את הסכום המקסימלי של תת-מערך\nרצוף <b>לא ריק</b>. לרשימה ריקה החזר <code>0</code>.</p>\n<pre>solve([-2, 1, -3, 4, -1, 2, 1, -5, 4]) -&gt; 6     # [4, -1, 2, 1]\nsolve([-3, -1, -7])                    -&gt; -1    # האיבר הגדול ביותר\nsolve([5])                             -&gt; 5\nsolve([])                              -&gt; 0</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n)</b> בזמן ו-<b>O(1)</b> בזיכרון — זהו אלגוריתם Kadane.</p>",
  "hint": "רוץ על המערך ושאל בכל איבר שאלה אחת: האם עדיף להמשיך את תת-המערך הקודם ולצרף אליי, או להתחיל תת-מערך חדש ממני? כלומר <code>cur = max(nums[i], cur + nums[i])</code>. שמור בנפרד את המקסימום שנראה עד כה, ואל תאתחל אותו ב-0 — זה ישבור את המקרה של מספרים שליליים בלבד.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    if not nums:\n        return 0\n    best = nums[0]      # אתחול מהאיבר הראשון, לא מאפס\n    cur = nums[0]       # הסכום המקסימלי של תת-מערך שמסתיים כאן\n    for v in nums[1:]:\n        if cur + v < v:\n            cur = v     # עדיף להתחיל מחדש: הזנב הקודם רק מזיק\n        else:\n            cur = cur + v\n        if cur > best:\n            best = cur\n    return best\n",
  "explanation": "<p><b>אלגוריתם Kadane</b> הוא תכנון דינמי במסווה. מגדירים גודל עזר:\n<code>cur</code> = הסכום המקסימלי של תת-מערך רצוף ש<b>מסתיים בדיוק</b> באיבר הנוכחי.\nלגודל הזה יש נוסחת נסיגה פשוטה: או שממשיכים את הקודם (<code>cur + v</code>), או\nשמתחילים מחדש (<code>v</code>) — ובוחרים את הגדול.</p>\n<p>למה מותר להתחיל מחדש? כי אם <code>cur</code> שלילי, כל זנב שנגרור איתו רק יקטין את\nהסכום. התשובה הסופית היא המקסימום על כל נקודות הסיום האפשריות, ולכן שומרים\n<code>best</code> בנפרד.</p>\n<p>המלכודת הידועה: אתחול <code>best = 0</code>. במערך שכולו שלילי התשובה הנכונה היא\nהאיבר הגדול ביותר (הכי פחות שלילי), ואתחול לאפס היה מחזיר 0 — סכום של תת-מערך ריק,\nשאינו חוקי כאן. לכן מאתחלים משני המשתנים לאיבר הראשון.</p>\n<p><b>סיבוכיות:</b> O(n) בזמן ו-O(1) בזיכרון, לעומת O(n²) של בדיקת כל זוג אינדקסים\nו-O(n³) של הפתרון התמים לגמרי.</p>",
  "tests": [
   {
    "name": "דוגמה קלאסית",
    "code": "assert solve([-2, 1, -3, 4, -1, 2, 1, -5, 4]) == 6"
   },
   {
    "name": "מקרה קצה: ריק ואיבר יחיד",
    "code": "assert solve([]) == 0\nassert solve([5]) == 5\nassert solve([-5]) == -5"
   },
   {
    "name": "כל האיברים שליליים",
    "code": "assert solve([-3, -1, -7]) == -1\nassert solve([-1, -1, -1]) == -1"
   },
   {
    "name": "כל האיברים חיוביים או זהים",
    "code": "assert solve([1, 2, 3, 4]) == 10\nassert solve([2, 2, 2]) == 6\nassert solve([0, 0]) == 0"
   },
   {
    "name": "קלט גדול",
    "code": "big = [((i * 13) % 21) - 10 for i in range(20000)]\nbest = big[0]\ncur = big[0]\nfor v in big[1:]:\n    cur = v if cur + v < v else cur + v\n    if cur > best:\n        best = cur\nassert solve(big) == best\nassert solve([1] * 10000) == 10000"
   }
  ]
 },
 {
  "id": 129,
  "num": 129,
  "level": 5,
  "title": "Kadane עם גבולות תת-המערך",
  "diff": "hard",
  "points": 35,
  "tags": [
   "Kadane",
   "מערכים",
   "אינדקסים"
  ],
  "desc": "<p>הרחבה של Kadane: כתוב פונקציה <code>solve(nums)</code> שמחזירה tuple\n<code>(start, end, total)</code> — אינדקס ההתחלה, אינדקס הסיום (כולל) והסכום של\nתת-המערך הרצוף בעל הסכום המקסימלי. אם יש כמה תת-מערכים עם אותו סכום מקסימלי, החזר את\nזה שמתחיל <b>מוקדם</b> יותר, ובתיקו נוסף — את <b>הקצר</b> ביותר.\nלרשימה ריקה החזר <code>(-1, -1, 0)</code>.</p>\n<pre>solve([-2, 1, -3, 4, -1, 2, 1, -5, 4]) -&gt; (3, 6, 6)\nsolve([5])                             -&gt; (0, 0, 5)\nsolve([-3, -1, -7])                    -&gt; (1, 1, -1)\nsolve([])                              -&gt; (-1, -1, 0)</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n)</b> בזמן ו-<b>O(1)</b> בזיכרון.</p>",
  "hint": "אותה לולאה של Kadane, אבל עכשיו צריך לזכור גם היכן התחיל תת-המערך הנוכחי. כשמתחילים מחדש — עדכן את ההתחלה הזמנית לאינדקס הנוכחי. כשהסכום הנוכחי גדול <b>ממש</b> מהמקסימום — צלם את ההתחלה הזמנית ואת האינדקס הנוכחי כגבולות הטובים ביותר. השימוש ב-&quot;גדול ממש&quot; הוא מה שמבטיח את שוברי השוויון.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    if not nums:\n        return (-1, -1, 0)\n    best_sum = nums[0]\n    best_start = 0\n    best_end = 0\n    cur = nums[0]\n    cur_start = 0\n    for i in range(1, len(nums)):\n        v = nums[i]\n        if cur + v < v:\n            cur = v\n            cur_start = i        # תת-מערך חדש מתחיל כאן\n        else:\n            cur = cur + v\n        if cur > best_sum:       # ממש גדול: תיקו לא מחליף\n            best_sum = cur\n            best_start = cur_start\n            best_end = i\n    return (best_start, best_end, best_sum)\n",
  "explanation": "<p>העיקרון זהה ל-Kadane הרגיל, אבל כאן צריך לעקוב אחרי שני סוגי מידע: המצב הנוכחי\n(<code>cur</code>, <code>cur_start</code>) והשיא ההיסטורי (<code>best_*</code>).\nבלבול בין השניים הוא הבאג הנפוץ בתרגיל הזה.</p>\n<p><code>cur_start</code> מתעדכן <b>רק</b> ברגע שבו מחליטים להתחיל תת-מערך חדש, כי\nבדיוק אז ההתחלה משתנה. הגבולות הטובים ביותר מצולמים רק כאשר הסכום הנוכחי שובר את השיא.</p>\n<p>שוברי השוויון נובעים ישירות מהשוואות: התנאי <code>cur &gt; best_sum</code> הוא\n<b>ממש</b> גדול, ולכן סכום שווה אינו דוחק את השיא הקודם — וכך נשמר תת-המערך המוקדם\nביותר, וגם הקצר ביותר, כי ההרחבה שלו באפסים לא תשפר את הסכום. באופן דומה, התנאי\n<code>cur + v &lt; v</code> מתחיל מחדש רק כשזה עדיף ממש.</p>\n<p><b>סיבוכיות:</b> O(n) בזמן, O(1) בזיכרון — חמישה משתנים בלבד ללא תלות בגודל הקלט.</p>",
  "tests": [
   {
    "name": "דוגמה קלאסית",
    "code": "assert solve([-2, 1, -3, 4, -1, 2, 1, -5, 4]) == (3, 6, 6)"
   },
   {
    "name": "מקרה קצה: ריק ואיבר יחיד",
    "code": "assert solve([]) == (-1, -1, 0)\nassert solve([5]) == (0, 0, 5)\nassert solve([-5]) == (0, 0, -5)"
   },
   {
    "name": "כל האיברים שליליים / זהים",
    "code": "assert solve([-3, -1, -7]) == (1, 1, -1)\nassert solve([2, 2, 2]) == (0, 2, 6)"
   },
   {
    "name": "הגבולות עקביים עם הסכום",
    "code": "nums = [4, -1, 2, 1, -5, 4]\ns, e, tot = solve(nums)\nassert sum(nums[s:e + 1]) == tot\nassert tot == 6 and (s, e) == (0, 3)"
   },
   {
    "name": "קלט גדול",
    "code": "big = [((i * 13) % 21) - 10 for i in range(15000)]\ns, e, tot = solve(big)\nassert sum(big[s:e + 1]) == tot\ncur = big[0]\nbest = big[0]\nfor v in big[1:]:\n    cur = v if cur + v < v else cur + v\n    if cur > best:\n        best = cur\nassert tot == best"
   }
  ]
 },
 {
  "id": 130,
  "num": 130,
  "level": 5,
  "title": "חיפוש בינארי",
  "diff": "hard",
  "points": 35,
  "tags": [
   "חיפוש בינארי",
   "מערכים",
   "O(log n)"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums, target)</code> שמקבלת רשימה <b>ממוינת</b> של\nמספרים שונים זה מזה, ומחזירה את האינדקס של <code>target</code>. אם הוא אינו קיים —\nהחזר <code>-1</code>.</p>\n<pre>solve([-1, 0, 3, 5, 9, 12], 9)   -&gt; 4\nsolve([-1, 0, 3, 5, 9, 12], 2)   -&gt; -1\nsolve([5], 5)                    -&gt; 0\nsolve([], 1)                     -&gt; -1</pre>\n<p>הסיבוכיות הנדרשת: <b>O(log n)</b>. סריקה לינארית לא תיחשב פתרון נכון.</p>",
  "hint": "החזק שני גבולות, <code>lo</code> ו-<code>hi</code>, שמתארים את הקטע שבו הערך עדיין עשוי להימצא. בכל צעד בדוק את האמצע: אם הוא היעד — סיימת; אם הוא קטן מהיעד — כל החצי השמאלי נפסל, ולהפך. השתמש ב-<code>while lo &lt;= hi</code> ושים לב שהגבולות זזים מעבר לאמצע כדי שהלולאה לא תיתקע.",
  "starter": "def solve(nums, target):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums, target):\n    lo = 0\n    hi = len(nums) - 1\n    while lo <= hi:                 # קטע סגור [lo, hi]\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            lo = mid + 1            # פוסלים את כל השמאל, כולל mid\n        else:\n            hi = mid - 1            # פוסלים את כל הימין, כולל mid\n    return -1\n",
  "explanation": "<p><b>חיפוש בינארי</b> מנצל את המיון כדי לחצות את מרחב החיפוש בכל צעד. השמורה\n(invariant) שיש להחזיק בראש: \"אם הערך קיים ברשימה, הוא נמצא בקטע <code>[lo, hi]</code>\".\nכל צעד שומר על השמורה ומקטין את הקטע לפחות בחצי.</p>\n<p>שני פרטים אחראים לרוב הבאגים בתרגיל הזה. הראשון: התנאי הוא\n<code>while lo &lt;= hi</code> ולא <code>&lt;</code>, כי קטע באורך 1 (שבו\n<code>lo == hi</code>) עדיין עשוי להכיל את היעד. השני: הגבולות מתעדכנים ל-\n<code>mid + 1</code> ו-<code>mid - 1</code> ולא ל-<code>mid</code>. עדכון ל-\n<code>mid</code> יכול להשאיר את הקטע ללא שינוי וליצור לולאה אינסופית.</p>\n<p><b>סיבוכיות:</b> גודל הקטע הוא n, n/2, n/4 ... ולכן מספר האיטרציות הוא\nO(log n). על מיליון איברים זה כ-20 בדיקות בלבד, לעומת מיליון בסריקה לינארית.\nהזיכרון O(1).</p>",
  "tests": [
   {
    "name": "קיים באמצע",
    "code": "assert solve([-1, 0, 3, 5, 9, 12], 9) == 4\nassert solve([-1, 0, 3, 5, 9, 12], -1) == 0"
   },
   {
    "name": "לא קיים",
    "code": "assert solve([-1, 0, 3, 5, 9, 12], 2) == -1\nassert solve([1, 2, 3], 100) == -1\nassert solve([1, 2, 3], 0) == -1"
   },
   {
    "name": "מקרה קצה: ריק ואיבר יחיד",
    "code": "assert solve([], 1) == -1\nassert solve([5], 5) == 0\nassert solve([5], 4) == -1"
   },
   {
    "name": "שליליים וקצוות",
    "code": "assert solve([-10, -5, -1], -10) == 0\nassert solve([-10, -5, -1], -1) == 2"
   },
   {
    "name": "קלט גדול",
    "code": "big = list(range(0, 200000, 2))\nfor t in [0, 2, 100, 99998, 199998]:\n    assert solve(big, t) == t // 2\nassert solve(big, 199999) == -1\nassert solve(big, -3) == -1"
   }
  ]
 },
 {
  "id": 131,
  "num": 131,
  "level": 5,
  "title": "מופע ראשון ואחרון",
  "diff": "hard",
  "points": 35,
  "tags": [
   "חיפוש בינארי",
   "מערכים",
   "וריאציות"
  ],
  "desc": "<p>נתונה רשימה ממוינת שעשויה להכיל <b>כפילויות</b>. כתוב פונקציה\n<code>solve(nums, target)</code> שמחזירה tuple <code>(first, last)</code> — האינדקס\nהראשון והאחרון שבהם מופיע <code>target</code>. אם אינו קיים — החזר\n<code>(-1, -1)</code>.</p>\n<pre>solve([5, 7, 7, 8, 8, 10], 8)  -&gt; (3, 4)\nsolve([5, 7, 7, 8, 8, 10], 6)  -&gt; (-1, -1)\nsolve([2, 2, 2], 2)            -&gt; (0, 2)\nsolve([], 0)                   -&gt; (-1, -1)</pre>\n<p>הסיבוכיות הנדרשת: <b>O(log n)</b>. סריקה לינארית מהמופע שנמצא תיתן O(n) במקרה\nשכל האיברים זהים.</p>",
  "hint": "הרץ חיפוש בינארי <b>פעמיים</b>. כדי למצוא את המופע הראשון: כשמוצאים התאמה, אל תחזיר מיד — שמור אותה כמועמדת והמשך לחפש <b>שמאלה</b> (<code>hi = mid - 1</code>). כדי למצוא את האחרון, המשך ימינה באותה דרך.",
  "starter": "def solve(nums, target):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums, target):\n    def bound(go_left):\n        lo = 0\n        hi = len(nums) - 1\n        found = -1\n        while lo <= hi:\n            mid = (lo + hi) // 2\n            if nums[mid] == target:\n                found = mid           # מועמד - וממשיכים לחפש\n                if go_left:\n                    hi = mid - 1      # אולי יש מופע מוקדם יותר\n                else:\n                    lo = mid + 1      # אולי יש מופע מאוחר יותר\n            elif nums[mid] < target:\n                lo = mid + 1\n            else:\n                hi = mid - 1\n        return found\n\n    return (bound(True), bound(False))\n",
  "explanation": "<p>הווריאציה הזו של חיפוש בינארי מלמדת רעיון חשוב: מציאת התאמה אינה בהכרח סוף\nהחיפוש. במקום להחזיר מיד, שומרים את המיקום כ<b>מועמד</b> וממשיכים לצמצם לכיוון שבו\nעשוי להימצא מופע טוב יותר — שמאלה עבור הראשון, ימינה עבור האחרון.</p>\n<p>כשהלולאה מסתיימת, <code>found</code> מחזיק את המועמד הקיצוני ביותר שנראה, וזו\nבדיוק התשובה. אם מעולם לא הייתה התאמה, הוא נשאר <code>-1</code>.</p>\n<p>שים לב לשימוש ב<b>פונקציה מקוננת</b> עם פרמטר שמחליף את כיוון החיפוש — כך אין\nשכפול קוד בין שני החיפושים. בספריית פייתון האמיתית אותו תפקיד ממלאות\n<code>bisect_left</code> ו-<code>bisect_right</code>.</p>\n<p><b>סיבוכיות:</b> שני חיפושים בינאריים, כל אחד O(log n) — סך הכל O(log n). הפתרון\nש\"מוצא ואז זוחל לצדדים\" הוא O(n) במקרה שכל האיברים שווים ל-target, וזה בדיוק המקרה\nשהתרגיל בודק.</p>",
  "tests": [
   {
    "name": "טווח באמצע",
    "code": "assert solve([5, 7, 7, 8, 8, 10], 8) == (3, 4)\nassert solve([5, 7, 7, 8, 8, 10], 7) == (1, 2)"
   },
   {
    "name": "לא קיים",
    "code": "assert solve([5, 7, 7, 8, 8, 10], 6) == (-1, -1)\nassert solve([5, 7, 7, 8, 8, 10], 11) == (-1, -1)"
   },
   {
    "name": "מקרה קצה: ריק, איבר יחיד, כולם זהים",
    "code": "assert solve([], 0) == (-1, -1)\nassert solve([1], 1) == (0, 0)\nassert solve([2, 2, 2], 2) == (0, 2)"
   },
   {
    "name": "קצוות המערך",
    "code": "assert solve([1, 1, 2, 3], 1) == (0, 1)\nassert solve([1, 2, 3, 3], 3) == (2, 3)"
   },
   {
    "name": "קלט גדול: כל האיברים זהים",
    "code": "big = [4] * 60000\nassert solve(big, 4) == (0, 59999)\nassert solve(big, 5) == (-1, -1)\nmixed = [0] * 30000 + [9] * 30000\nassert solve(mixed, 9) == (30000, 59999)"
   }
  ]
 },
 {
  "id": 132,
  "num": 132,
  "level": 5,
  "title": "חיפוש במערך ממוין ומסובב",
  "diff": "hard",
  "points": 35,
  "tags": [
   "חיפוש בינארי",
   "מערכים",
   "וריאציות"
  ],
  "desc": "<p>מערך ממוין עולה של מספרים שונים <b>סובב</b> סביב ציר לא ידוע: למשל\n<code>[0,1,2,4,5,6,7]</code> הפך ל-<code>[4,5,6,7,0,1,2]</code>. כתוב פונקציה\n<code>solve(nums, target)</code> שמחזירה את האינדקס של <code>target</code>, או\n<code>-1</code> אם אינו קיים.</p>\n<pre>solve([4, 5, 6, 7, 0, 1, 2], 0)  -&gt; 4\nsolve([4, 5, 6, 7, 0, 1, 2], 3)  -&gt; -1\nsolve([1], 1)                    -&gt; 0\nsolve([], 5)                     -&gt; -1</pre>\n<p>הסיבוכיות הנדרשת: <b>O(log n)</b>. מערך שלא סובב כלל הוא מקרה פרטי חוקי.</p>",
  "hint": "התובנה: גם אחרי סיבוב, אחד משני החצאים שיוצרת נקודת האמצע הוא תמיד ממוין לגמרי. בדוק איזה חצי ממוין (השווה את <code>nums[lo]</code> ל-<code>nums[mid]</code>), ואז בדוק אם היעד נופל בתוך הטווח של החצי הממוין. אם כן — חפש בו; אחרת — חפש בחצי השני.",
  "starter": "def solve(nums, target):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums, target):\n    lo = 0\n    hi = len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[lo] <= nums[mid]:            # החצי השמאלי ממוין\n            if nums[lo] <= target < nums[mid]:\n                hi = mid - 1                 # היעד בטווח הממוין\n            else:\n                lo = mid + 1\n        else:                                # אז החצי הימני ממוין\n            if nums[mid] < target <= nums[hi]:\n                lo = mid + 1\n            else:\n                hi = mid - 1\n    return -1\n",
  "explanation": "<p>חיפוש בינארי רגיל נשען על כך שהשוואה בודדת פוסלת חצי מהמערך. במערך מסובב\nההשוואה <code>nums[mid] &lt; target</code> כבר אינה מספיקה, כי הסדר \"נשבר\" בנקודה\nאחת. התובנה שמצילה את האלגוריתם: <b>נקודת השבר יכולה להיות רק בחצי אחד</b>, ולכן\nלפחות אחד משני החצאים ממוין לחלוטין.</p>\n<p>לכן כל איטרציה עושה שני צעדים: קודם מזהים איזה חצי ממוין\n(<code>nums[lo] &lt;= nums[mid]</code> מעיד שהשמאלי ממוין), ואז בודקים אם היעד נמצא\nבתוך <b>טווח הערכים</b> של החצי הממוין. אם כן — ממשיכים בו בביטחון; אם לא — התשובה\nבהכרח בחצי השני.</p>\n<p>שים לב להשוואות המשורשרות של פייתון (<code>a &lt;= t &lt; b</code>) ולגבולות\nהא-סימטריים שלהן: הקצה השמאלי כלול והימני לא, כי <code>nums[mid]</code> כבר נבדק.\nה-<code>&lt;=</code> בתנאי זיהוי החצי הממוין חיוני למקרה <code>lo == mid</code>\n(קטע באורך 1 או 2).</p>\n<p><b>סיבוכיות:</b> כל איטרציה מקטינה את הקטע בחצי — O(log n) בזמן, O(1) בזיכרון.</p>",
  "tests": [
   {
    "name": "סיבוב באמצע",
    "code": "assert solve([4, 5, 6, 7, 0, 1, 2], 0) == 4\nassert solve([4, 5, 6, 7, 0, 1, 2], 4) == 0\nassert solve([4, 5, 6, 7, 0, 1, 2], 2) == 6"
   },
   {
    "name": "לא קיים",
    "code": "assert solve([4, 5, 6, 7, 0, 1, 2], 3) == -1\nassert solve([1, 3], 2) == -1"
   },
   {
    "name": "מקרה קצה: ריק, איבר יחיד, בלי סיבוב",
    "code": "assert solve([], 5) == -1\nassert solve([1], 1) == 0\nassert solve([1], 0) == -1\nassert solve([1, 2, 3, 4], 3) == 2"
   },
   {
    "name": "שליליים וסיבוב בגודל 2",
    "code": "assert solve([3, -2, -1, 0, 1, 2], -2) == 1\nassert solve([2, 1], 1) == 1\nassert solve([2, 1], 2) == 0"
   },
   {
    "name": "קלט גדול: כל סיבוב אפשרי",
    "code": "base = list(range(0, 2000))\nfor shift in [0, 1, 999, 1999]:\n    rot = base[shift:] + base[:shift]\n    for t in [0, 7, 1500, 1999]:\n        assert solve(rot, t) == (t - shift) % 2000\n    assert solve(rot, 5000) == -1"
   }
  ]
 },
 {
  "id": 133,
  "num": 133,
  "level": 5,
  "title": "מיון בועות עם ספירת החלפות",
  "diff": "hard",
  "points": 35,
  "tags": [
   "מיון",
   "bubble sort",
   "O(n^2)"
  ],
  "desc": "<p>ממש בעצמך <b>מיון בועות</b> (bubble sort): מעבר אחר מעבר, השווה כל זוג שכנים\nוהחלף ביניהם אם הם לא בסדר, עד שאין יותר החלפות. כתוב פונקציה <code>solve(nums)</code>\nשמחזירה tuple <code>(sorted_list, swaps)</code> — רשימה <b>חדשה</b> ממוינת בסדר עולה,\nומספר ההחלפות שבוצעו. הרשימה המקורית לא תשתנה.</p>\n<pre>solve([3, 1, 2])   -&gt; ([1, 2, 3], 2)\nsolve([1, 2, 3])   -&gt; ([1, 2, 3], 0)\nsolve([2, 1])      -&gt; ([1, 2], 1)\nsolve([])          -&gt; ([], 0)</pre>\n<p>אסור להשתמש ב-<code>sorted</code> או ב-<code>list.sort</code>. הסיבוכיות:\n<b>O(n²)</b> במקרה הגרוע, אבל <b>O(n)</b> על קלט שכבר ממוין — הוסף דגל שעוצר מוקדם.</p>",
  "hint": "העתק את הרשימה (<code>arr = list(nums)</code>) כדי לא לשנות את המקור. לולאה חיצונית על מספר המעברים, ולולאה פנימית שמשווה שכנים. אחרי כל מעבר, האיבר הגדול ביותר שנותר כבר בסופו — אז אפשר לקצר את הלולאה הפנימית. החזק דגל <code>swapped</code> ואם מעבר שלם עבר בלי החלפה — צא.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    arr = list(nums)      # עותק - לא נוגעים במקור\n    swaps = 0\n    n = len(arr)\n    for i in range(n - 1):\n        swapped = False\n        # אחרי i מעברים, i האיברים הגדולים כבר בסוף\n        for j in range(n - 1 - i):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n                swaps += 1\n                swapped = True\n        if not swapped:   # מעבר נקי - הרשימה ממוינת\n            break\n    return (arr, swaps)\n",
  "explanation": "<p>מיון בועות עובד לפי שמורה פשוטה: אחרי המעבר ה-i, <b>i</b> האיברים הגדולים ביותר\nכבר יושבים במקומם הסופי בסוף הרשימה. לכן הלולאה הפנימית מתקצרת בכל מעבר\n(<code>range(n - 1 - i)</code>), מה שחוסך כמחצית מההשוואות.</p>\n<p>הדגל <code>swapped</code> הוא האופטימיזציה השנייה: אם מעבר שלם הסתיים בלי אף החלפה,\nכל זוג שכנים תקין, ולכן הרשימה ממוינת ואפשר לעצור. בזכותו הסיבוכיות על קלט ממוין היא\n<b>O(n)</b> במקום O(n²).</p>\n<p>עובדה יפה: מספר ההחלפות במיון בועות שווה בדיוק למספר ה<b>היפוכים</b> (inversions)\nבמערך — זוגות אינדקסים <code>i &lt; j</code> עם <code>nums[i] &gt; nums[j]</code> —\nכי כל החלפה של שכנים מתקנת בדיוק היפוך אחד.</p>\n<p><b>סיבוכיות:</b> O(n²) בזמן במקרה הגרוע (מערך הפוך), O(n) במקרה הטוב, ו-O(n)\nבזיכרון בגלל העותק. בפועל מיון בועות איטי מדי לשימוש אמיתי, והערך שלו לימודי.</p>",
  "tests": [
   {
    "name": "מיון בסיסי וספירת החלפות",
    "code": "assert solve([3, 1, 2]) == ([1, 2, 3], 2)\nassert solve([2, 1]) == ([1, 2], 1)"
   },
   {
    "name": "מקרה קצה: ריק, איבר יחיד, ממוין",
    "code": "assert solve([]) == ([], 0)\nassert solve([9]) == ([9], 0)\nassert solve([1, 2, 3]) == ([1, 2, 3], 0)"
   },
   {
    "name": "הרשימה המקורית לא משתנה",
    "code": "src = [3, 1, 2]\nres, sw = solve(src)\nassert res == [1, 2, 3] and src == [3, 1, 2]"
   },
   {
    "name": "כפילויות, שליליים והפוך לגמרי",
    "code": "assert solve([5, 5, 5]) == ([5, 5, 5], 0)\nassert solve([-1, -5, 0]) == ([-5, -1, 0], 1)\nassert solve([4, 3, 2, 1]) == ([1, 2, 3, 4], 6)"
   },
   {
    "name": "קלט גדול",
    "code": "big = [(i * 37) % 401 for i in range(180)]\nres, sw = solve(big)\nassert res == sorted(big)\ninv = 0\nfor i in range(len(big)):\n    for j in range(i + 1, len(big)):\n        if big[i] > big[j]:\n            inv += 1\nassert sw == inv"
   }
  ]
 },
 {
  "id": 134,
  "num": 134,
  "level": 5,
  "title": "מיון בחירה",
  "diff": "hard",
  "points": 35,
  "tags": [
   "מיון",
   "selection sort",
   "O(n^2)"
  ],
  "desc": "<p>ממש <b>מיון בחירה</b> (selection sort): בכל שלב מצא את האיבר הקטן ביותר מבין\nאלה שנותרו, והחלף אותו עם האיבר שנמצא בתחילת החלק הלא-ממוין. כתוב פונקציה\n<code>solve(nums)</code> שמחזירה tuple <code>(sorted_list, swaps)</code>, כאשר\n<code>swaps</code> סופר החלפות בפועל בלבד — אם האיבר המינימלי כבר במקומו, אין החלפה.\nהרשימה המקורית לא תשתנה.</p>\n<pre>solve([3, 1, 2])       -&gt; ([1, 2, 3], 2)\nsolve([1, 2, 3])       -&gt; ([1, 2, 3], 0)\nsolve([5, 4, 3, 2, 1]) -&gt; ([1, 2, 3, 4, 5], 2)\nsolve([])              -&gt; ([], 0)</pre>\n<p>הסיבוכיות: <b>O(n²)</b> השוואות תמיד, אבל לכל היותר <b>n−1</b> החלפות — זה היתרון\nשל מיון בחירה על פני מיון בועות.</p>",
  "hint": "לולאה חיצונית על <code>i</code> מ-0 עד n−2: זה המקום שאותו נמלא. לולאה פנימית שמחפשת את האינדקס של המינימום בטווח <code>[i, n)</code>. אחרי הלולאה הפנימית, החלף רק אם האינדקס שנמצא שונה מ-<code>i</code>, וספור את ההחלפה.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    arr = list(nums)\n    swaps = 0\n    n = len(arr)\n    for i in range(n - 1):\n        min_idx = i\n        for j in range(i + 1, n):     # מחפשים את המינימום בשארית\n            if arr[j] < arr[min_idx]:\n                min_idx = j\n        if min_idx != i:              # החלפה רק כשצריך\n            arr[i], arr[min_idx] = arr[min_idx], arr[i]\n            swaps += 1\n    return (arr, swaps)\n",
  "explanation": "<p>מיון בחירה בונה את התוצאה מהתחלה: אחרי איטרציה <code>i</code>, התאים\n<code>0..i</code> מכילים את i+1 האיברים הקטנים ביותר בסדר סופי. הלולאה הפנימית אינה\nמבצעת החלפות — היא רק <b>מאתרת</b> את מיקום המינימום, ורק בסופה מתבצעת החלפה אחת\nלכל היותר.</p>\n<p>מכאן ההבדל המהותי ממיון בועות: מספר ההשוואות זהה בסדר גודל, O(n²), אבל מספר\nה<b>כתיבות</b> לזיכרון הוא לכל היותר n−1 לעומת O(n²) בבועות. כשכתיבה יקרה (זיכרון\nפלאש, למשל), זה יתרון ממשי.</p>\n<p>חסרון של מיון בחירה: הוא <b>אינו יציב</b> — החלפה למרחקים ארוכים יכולה להקדים איבר\nשווה על פני חברו. לכן במיון של אובייקטים לפי מפתח מעדיפים מיון הכנסה או merge sort.</p>\n<p><b>סיבוכיות:</b> O(n²) בזמן בכל מקרה — גם על קלט ממוין, כי החיפוש אחר המינימום\nנעשה תמיד במלואו ואין קיצור דרך — ו-O(n) בזיכרון בגלל העותק.</p>",
  "tests": [
   {
    "name": "מיון בסיסי",
    "code": "assert solve([3, 1, 2]) == ([1, 2, 3], 2)\nassert solve([2, 1]) == ([1, 2], 1)"
   },
   {
    "name": "מקרה קצה: ריק, איבר יחיד, ממוין",
    "code": "assert solve([]) == ([], 0)\nassert solve([9]) == ([9], 0)\nassert solve([1, 2, 3]) == ([1, 2, 3], 0)"
   },
   {
    "name": "החלפות מעטות בהיפוך מלא",
    "code": "assert solve([5, 4, 3, 2, 1]) == ([1, 2, 3, 4, 5], 2)\nassert solve([4, 3, 2, 1]) == ([1, 2, 3, 4], 2)"
   },
   {
    "name": "כפילויות, שליליים, מקור לא משתנה",
    "code": "assert solve([5, 5, 5]) == ([5, 5, 5], 0)\nsrc = [0, -3, -3, 7]\nres, sw = solve(src)\nassert res == [-3, -3, 0, 7] and src == [0, -3, -3, 7]"
   },
   {
    "name": "קלט גדול",
    "code": "big = [(i * 37) % 401 for i in range(200)]\nres, sw = solve(big)\nassert res == sorted(big)\nassert sw <= len(big) - 1\nassert solve(list(range(200))) == (list(range(200)), 0)"
   }
  ]
 },
 {
  "id": 135,
  "num": 135,
  "level": 5,
  "title": "מיון הכנסה יציב לפי מפתח",
  "diff": "hard",
  "points": 35,
  "tags": [
   "מיון",
   "insertion sort",
   "יציבות"
  ],
  "desc": "<p>נתונה רשימה של זוגות <code>(שם, ציון)</code>. ממש <b>מיון הכנסה</b>\n(insertion sort) שממיין אותה לפי הציון בסדר עולה, ושומר על <b>יציבות</b>: זוגות עם\nאותו ציון נשארים בסדר היחסי המקורי שלהם. כתוב <code>solve(items)</code> שמחזיר רשימה\nחדשה; הרשימה המקורית לא תשתנה.</p>\n<pre>solve([(\"dana\", 90), (\"gil\", 70), (\"noa\", 90), (\"ron\", 80)])\n  -&gt; [(\"gil\", 70), (\"ron\", 80), (\"dana\", 90), (\"noa\", 90)]\n\nsolve([])          -&gt; []\nsolve([(\"a\", 1)])  -&gt; [(\"a\", 1)]</pre>\n<p>אסור להשתמש ב-<code>sorted</code>. הסיבוכיות: <b>O(n²)</b> במקרה הגרוע,\n<b>O(n)</b> על קלט כמעט ממוין.</p>",
  "hint": "עבור על האיברים משמאל לימין. לכל איבר, הזז אחורה את כל האיברים שהציון שלהם <b>גדול ממש</b> ממנו, ואז שים אותו במקום שהתפנה. הסוד ליציבות הוא בדיוק ה-&quot;גדול ממש&quot;: אם תזיז גם איברים שווים, תהפוך את סדרם.",
  "starter": "def solve(items):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(items):\n    arr = list(items)\n    for i in range(1, len(arr)):\n        current = arr[i]\n        j = i - 1\n        # מזיזים ימינה רק ציונים גדולים ממש - כך נשמרת היציבות\n        while j >= 0 and arr[j][1] > current[1]:\n            arr[j + 1] = arr[j]\n            j -= 1\n        arr[j + 1] = current\n    return arr\n",
  "explanation": "<p>מיון הכנסה מדמה סידור קלפים ביד: החלק <code>arr[0..i-1]</code> כבר ממוין, ואנחנו\n\"מכניסים\" אליו את האיבר הבא במקום הנכון. במקום להחליף שוב ושוב, שומרים את האיבר במשתנה\n<code>current</code> ומזיזים את הגדולים ממנו צעד אחד ימינה, עד שנפתח החריץ המתאים.</p>\n<p><b>יציבות</b> (stability) היא התכונה שאיברים עם מפתח זהה שומרים על סדרם המקורי,\nוהיא קריטית כשממיינים לפי מפתח אחד נתונים שכבר מסודרים לפי מפתח אחר. כאן היציבות\nנובעת מתו אחד: התנאי <code>arr[j][1] &gt; current[1]</code>. אילו היה\n<code>&gt;=</code>, האיבר החדש היה עוקף איברים שווים לו והסדר היחסי היה מתהפך.</p>\n<p><b>סיבוכיות:</b> O(n²) בזמן במקרה הגרוע (רשימה בסדר הפוך), אבל על קלט כמעט ממוין\nהלולאה הפנימית כמעט לא רצה והביצועים הם O(n) — זו הסיבה שמיון הכנסה משמש בפועל\nכמיון עזר לתת-מערכים קטנים בתוך אלגוריתמים מהירים כמו Timsort של פייתון.</p>",
  "tests": [
   {
    "name": "מיון עם יציבות",
    "code": "res = solve([('dana', 90), ('gil', 70), ('noa', 90), ('ron', 80)])\nassert res == [('gil', 70), ('ron', 80), ('dana', 90), ('noa', 90)]"
   },
   {
    "name": "מקרה קצה: ריק ואיבר יחיד",
    "code": "assert solve([]) == []\nassert solve([('a', 1)]) == [('a', 1)]"
   },
   {
    "name": "כל הציונים זהים - הסדר נשמר",
    "code": "src = [('a', 5), ('b', 5), ('c', 5), ('d', 5)]\nassert solve(src) == src\nassert src == [('a', 5), ('b', 5), ('c', 5), ('d', 5)]"
   },
   {
    "name": "ציונים שליליים וסדר הפוך",
    "code": "assert solve([('x', 3), ('y', -1), ('z', 0)]) == [('y', -1), ('z', 0), ('x', 3)]\nsrc = [('a', 3), ('b', 2), ('c', 1)]\nassert solve(src) == [('c', 1), ('b', 2), ('a', 3)]\nassert src == [('a', 3), ('b', 2), ('c', 1)]"
   },
   {
    "name": "קלט גדול ויציבות בקנה מידה",
    "code": "src = []\nfor i in range(250):\n    src.append(('n' + str(i), (i * 41) % 17))\nres = solve(src)\nassert len(res) == 250\nfor i in range(249):\n    assert res[i][1] <= res[i + 1][1]\ngroup = [name for name, sc in res if sc == res[0][1]]\nassert group == sorted(group, key=lambda n: int(n[1:]))"
   }
  ]
 },
 {
  "id": 136,
  "num": 136,
  "level": 5,
  "title": "מיון מיזוג רקורסיבי",
  "diff": "hard",
  "points": 35,
  "tags": [
   "מיון",
   "merge sort",
   "רקורסיה"
  ],
  "desc": "<p>ממש <b>merge sort</b> (מיון מיזוג): חלק את הרשימה לשניים, מיין רקורסיבית כל\nחצי, ומזג את שני החצאים הממוינים. כתוב <code>solve(nums)</code> שמחזיר רשימה\n<b>חדשה</b> ממוינת בסדר עולה, בלי לשנות את המקור.</p>\n<pre>solve([5, 2, 9, 1])   -&gt; [1, 2, 5, 9]\nsolve([3, 3, 1])      -&gt; [1, 3, 3]\nsolve([7])            -&gt; [7]\nsolve([])             -&gt; []</pre>\n<p>אסור להשתמש ב-<code>sorted</code> או ב-<code>list.sort</code>. הסיבוכיות הנדרשת:\n<b>O(n log n)</b> בזמן — האלגוריתם חייב לעמוד בקלט של אלפי איברים.</p>",
  "hint": "תנאי העצירה: רשימה באורך 0 או 1 כבר ממוינת. אחרת חתוך באמצע (<code>len(nums) // 2</code>), קרא לעצמך על כל חצי, ואז מזג את שתי התוצאות בשני מצביעים — בדיוק כמו בתרגיל המיזוג הקודם. שים לב שהמיזוג הוא פעולה נפרדת ולא רקורסיבית.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    if len(nums) <= 1:\n        return list(nums)          # תנאי עצירה + עותק\n    mid = len(nums) // 2\n    left = solve(nums[:mid])       # divide\n    right = solve(nums[mid:])\n    out = []                       # conquer: מיזוג שני חצאים ממוינים\n    i = 0\n    j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:    # <= שומר על יציבות\n            out.append(left[i])\n            i += 1\n        else:\n            out.append(right[j])\n            j += 1\n    out.extend(left[i:])           # שארית של אחד מהם\n    out.extend(right[j:])\n    return out\n",
  "explanation": "<p>Merge sort הוא הדוגמה המובהקת ל<b>הפרד ומשול</b> (divide and conquer): מפרקים\nבעיה לשתי בעיות זהות בחצי הגודל, פותרים אותן רקורסיבית, ואז משלבים את התוצאות בעבודה\nלינארית.</p>\n<p>הרקורסיה עצמה פשוטה, וכל העבודה האמיתית נעשית בשלב המיזוג. שני מצביעים רצים על שני\nהחצאים הממוינים ולוקחים בכל צעד את הקטן מבין הראשים; כשאחד נגמר, השארית של השני\nמשורשרת כמות שהיא.</p>\n<p><b>ניתוח הסיבוכיות:</b> עומק הרקורסיה הוא log₂n, כי בכל רמה הגודל נחצה. בכל רמה,\nסך כל המיזוגים נוגע בכל איבר בדיוק פעם אחת, כלומר O(n) עבודה לרמה. מכפלת השניים נותנת\n<b>O(n log n)</b> — וזה נכון בכל מקרה, גם הגרוע ביותר, בניגוד ל-quicksort שיכול\nלהידרדר ל-O(n²). המחיר: O(n) זיכרון נוסף לרשימות הביניים.</p>",
  "tests": [
   {
    "name": "מיון בסיסי",
    "code": "assert solve([5, 2, 9, 1]) == [1, 2, 5, 9]\nassert solve([4, 3, 2, 1]) == [1, 2, 3, 4]"
   },
   {
    "name": "מקרה קצה: ריק ואיבר יחיד",
    "code": "assert solve([]) == []\nassert solve([7]) == [7]"
   },
   {
    "name": "כפילויות, שליליים, מקור לא משתנה",
    "code": "assert solve([3, 3, 1]) == [1, 3, 3]\nassert solve([5, 5, 5]) == [5, 5, 5]\nsrc = [0, -2, -9, 4]\nassert solve(src) == [-9, -2, 0, 4]\nassert src == [0, -2, -9, 4]"
   },
   {
    "name": "אורך אי-זוגי וכבר ממוין",
    "code": "assert solve([2, 1, 3]) == [1, 2, 3]\nassert solve([1, 2, 3, 4, 5]) == [1, 2, 3, 4, 5]"
   },
   {
    "name": "קלט גדול",
    "code": "big = [(i * 7919) % 20011 for i in range(1500)]\nassert solve(big) == sorted(big)\nrev = list(range(800, 0, -1))\nassert solve(rev) == list(range(1, 801))"
   }
  ]
 },
 {
  "id": 137,
  "num": 137,
  "level": 5,
  "title": "ספירת היפוכים ב-O(n log n)",
  "diff": "hard",
  "points": 35,
  "tags": [
   "merge sort",
   "היפוכים",
   "הפרד ומשול"
  ],
  "desc": "<p><b>היפוך</b> (inversion) הוא זוג אינדקסים <code>i &lt; j</code> שבו\n<code>nums[i] &gt; nums[j]</code>. מספר ההיפוכים מודד כמה הרשימה רחוקה מלהיות ממוינת.\nכתוב פונקציה <code>solve(nums)</code> שמחזירה את מספר ההיפוכים.</p>\n<pre>solve([2, 1])           -&gt; 1\nsolve([2, 4, 1, 3, 5])  -&gt; 3     # (2,1), (4,1), (4,3)\nsolve([1, 2, 3])        -&gt; 0\nsolve([])               -&gt; 0</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n log n)</b> — הפתרון עם שתי לולאות מקוננות הוא O(n²)\nוייכשל על הקלט הגדול. הרעיון: הרחב את merge sort כך שיספור תוך כדי המיזוג.</p>",
  "hint": "בשלב המיזוג, כשאתה לוקח איבר מהחצי הימני לפני שנגמר החצי השמאלי, זה אומר שכל האיברים <b>שנותרו</b> בחצי השמאלי גדולים ממנו — וכל אחד מהם יוצר איתו היפוך. לכן הוסף למונה <code>len(left) - i</code> בבת אחת. היפוכים בתוך כל חצי נספרים ברקורסיה.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    def sort_count(arr):\n        if len(arr) <= 1:\n            return (arr, 0)\n        mid = len(arr) // 2\n        left, a = sort_count(arr[:mid])     # היפוכים בתוך השמאל\n        right, b = sort_count(arr[mid:])    # היפוכים בתוך הימין\n        out = []\n        i = 0\n        j = 0\n        count = a + b\n        while i < len(left) and j < len(right):\n            if left[i] <= right[j]:\n                out.append(left[i])\n                i += 1\n            else:\n                out.append(right[j])\n                j += 1\n                count += len(left) - i      # כל שאר השמאל גדול ממנו\n        out.extend(left[i:])\n        out.extend(right[j:])\n        return (out, count)\n\n    return sort_count(list(nums))[1]\n",
  "explanation": "<p>הרעיון: כל היפוך הוא זוג שנמצא או כולו בחצי השמאלי, או כולו בימני, או\n<b>מפוצל</b> בין השניים. שני הראשונים נספרים ברקורסיה, והחידוש הוא ספירת המפוצלים\nבזמן לינארי במהלך המיזוג.</p>\n<p>הרגע הקריטי הוא כשלוקחים איבר מהחצי הימני בזמן שבשמאלי עדיין נותרו איברים. שני\nהחצאים ממוינים, ולכן כל אחד מהאיברים שנותרו בשמאל גדול מהאיבר הנלקח — וכולם מופיעים\nלפניו במערך המקורי. מכאן ש<b>כל</b> אחד מהם יוצר איתו היפוך, ואפשר להוסיף\n<code>len(left) - i</code> בפעולה אחת במקום לספור אחד-אחד. זה בדיוק ההבדל בין\nO(n log n) ל-O(n²).</p>\n<p>הפונקציה הפנימית מחזירה tuple של (רשימה ממוינת, מספר היפוכים), כי המיון הוא אמצעי\nוהספירה היא המטרה. הפונקציה החיצונית מעבירה עותק ומחזירה רק את המספר.</p>\n<p><b>סיבוכיות:</b> אותו ניתוח של merge sort — log n רמות ו-O(n) עבודה לרמה, כלומר\nO(n log n) בזמן ו-O(n) בזיכרון. במערך הפוך לגמרי באורך n מספר ההיפוכים הוא\nn(n−1)/2, הערך המקסימלי האפשרי.</p>",
  "tests": [
   {
    "name": "היפוך יחיד ודוגמה",
    "code": "assert solve([2, 1]) == 1\nassert solve([2, 4, 1, 3, 5]) == 3"
   },
   {
    "name": "מקרה קצה: ריק, איבר יחיד, ממוין",
    "code": "assert solve([]) == 0\nassert solve([7]) == 0\nassert solve([1, 2, 3]) == 0"
   },
   {
    "name": "כל האיברים זהים ושליליים",
    "code": "assert solve([5, 5, 5, 5]) == 0\nassert solve([0, -1, -2]) == 3"
   },
   {
    "name": "מערך הפוך לגמרי",
    "code": "assert solve([4, 3, 2, 1]) == 6\nn = 60\nassert solve(list(range(n, 0, -1))) == n * (n - 1) // 2"
   },
   {
    "name": "קלט גדול",
    "code": "n = 600\nassert solve(list(range(n, 0, -1))) == n * (n - 1) // 2\nbig = [(i * 7919) % 2011 for i in range(220)]\nbrute = 0\nfor i in range(len(big)):\n    for j in range(i + 1, len(big)):\n        if big[i] > big[j]:\n            brute += 1\nassert solve(big) == brute"
   }
  ]
 },
 {
  "id": 138,
  "num": 138,
  "level": 5,
  "title": "האיבר ה-k הקטן ביותר (quickselect)",
  "diff": "hard",
  "points": 35,
  "tags": [
   "quickselect",
   "מערכים",
   "חלוקה"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums, k)</code> שמחזירה את האיבר ה-<code>k</code>\nהקטן ביותר ברשימה, כאשר <code>k</code> נספר מ-1 (כלומר <code>k=1</code> הוא המינימום).\nכפילויות נספרות בנפרד. אם <code>k</code> אינו חוקי — החזר <code>None</code>. הרשימה\nהמקורית לא תשתנה.</p>\n<pre>solve([7, 10, 4, 3, 20, 15], 3)  -&gt; 7\nsolve([3, 1, 2], 1)              -&gt; 1\nsolve([2, 2, 2], 2)              -&gt; 2\nsolve([1, 2], 5)                 -&gt; None</pre>\n<p>מיון מלא (<code>sorted(nums)[k-1]</code>) עולה O(n log n). כאן נדרש <b>quickselect</b>\nבסיבוכיות <b>O(n) בממוצע</b>: לחלק סביב ציר, ולהמשיך רק בצד שבו נמצאת התשובה.</p>",
  "hint": "ממש שלב <b>חלוקה</b> (partition) כמו ב-quicksort: בחר ציר, סדר מחדש כך שכל הקטנים ממנו משמאלו וכל הגדולים מימינו, וקבל את מיקומו הסופי <code>p</code>. אם <code>p == k-1</code> מצאת. אם <code>k-1</code> קטן מ-<code>p</code> — המשך רק בחלק השמאלי, אחרת רק בימני. אפשר להשתמש בלולאת <code>while</code> במקום ברקורסיה.",
  "starter": "def solve(nums, k):\n    # כתוב כאן\n    pass\n",
  "solution": "import random\n\n\ndef solve(nums, k):\n    n = len(nums)\n    if k < 1 or k > n:\n        return None\n    arr = list(nums)          # עותק - הקלט לא משתנה\n    target = k - 1            # מ-1 לאינדקס\n    lo = 0\n    hi = n - 1\n    while True:\n        if lo == hi:\n            return arr[lo]\n        # ציר אקראי מונע התדרדרות ל-O(n^2) על קלט ממוין\n        p = random.randint(lo, hi)\n        arr[p], arr[hi] = arr[hi], arr[p]\n        pivot = arr[hi]\n        store = lo\n        for j in range(lo, hi):          # חלוקה סביב הציר\n            if arr[j] < pivot:\n                arr[store], arr[j] = arr[j], arr[store]\n                store += 1\n        arr[store], arr[hi] = arr[hi], arr[store]\n        if target == store:              # הציר בדיוק במקום המבוקש\n            return arr[store]\n        elif target < store:\n            hi = store - 1               # ממשיכים רק בחצי אחד\n        else:\n            lo = store + 1\n",
  "explanation": "<p><b>Quickselect</b> הוא quicksort שמוותר על מחצית העבודה. שלב החלוקה מציב את\nהציר במקומו הסופי <code>store</code> ומבטיח שכל מה שמשמאלו קטן ממנו וכל מה שמימינו\nגדול או שווה. מכאן נובע המידע המכריע: אחרי חלוקה אחת אנחנו יודעים בדיוק מה\n<b>הדירוג</b> של הציר, ולכן יודעים באיזה צד נמצאת התשובה — ואת הצד השני אפשר לזרוק\nלגמרי.</p>\n<p>מכאן ניתוח הסיבוכיות: בממוצע כל חלוקה מקטינה את הטווח בערך בחצי, והעבודה היא\nn + n/2 + n/4 + ... ≈ <b>2n</b>, כלומר <b>O(n) בממוצע</b>. במקרה הגרוע (ציר גרוע בכל\nפעם) זה O(n²), ולכן בוחרים <b>ציר אקראי</b>: כך אין קלט קבוע שמכשיל את האלגוריתם,\nובפרט קלט שכבר ממוין אינו מסוכן.</p>\n<p>השימוש ב-<code>while True</code> עם עדכון <code>lo</code>/<code>hi</code> במקום\nרקורסיה חוסך עומק מחסנית — זו אופטימיזציית tail call ידנית.</p>\n<p>בהשוואה למיון מלא: O(n) לעומת O(n log n). כשצריך רק ערך אחד, למיין הכל זה בזבוז.</p>",
  "tests": [
   {
    "name": "איבר שלישי",
    "code": "assert solve([7, 10, 4, 3, 20, 15], 3) == 7\nassert solve([7, 10, 4, 3, 20, 15], 4) == 10"
   },
   {
    "name": "מינימום ומקסימום",
    "code": "assert solve([3, 1, 2], 1) == 1\nassert solve([3, 1, 2], 3) == 3"
   },
   {
    "name": "מקרה קצה: k לא חוקי, ריק, איבר יחיד",
    "code": "assert solve([1, 2], 5) is None and solve([5], 1) == 5\nassert solve([], 1) is None and solve([9], 1) == 9\nassert solve([1, 2], 0) is None and solve([1, 2], 2) == 2"
   },
   {
    "name": "כל האיברים זהים, שליליים, מקור לא משתנה",
    "code": "assert solve([2, 2, 2], 2) == 2\nassert solve([-1, -5, 3], 1) == -5\nsrc = [4, 1, 3]\nassert solve(src, 2) == 3\nassert src == [4, 1, 3]"
   },
   {
    "name": "קלט גדול",
    "code": "big = [(i * 7919) % 20011 for i in range(2000)]\nsrt = sorted(big)\nfor k in [1, 2, 1000, 1999, 2000]:\n    assert solve(big, k) == srt[k - 1]\nasc = list(range(1500))\nassert solve(asc, 750) == 749"
   }
  ]
 },
 {
  "id": 139,
  "num": 139,
  "level": 5,
  "title": "סיבוב מערך במקום",
  "diff": "hard",
  "points": 35,
  "tags": [
   "rotate",
   "מערכים",
   "in-place"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums, k)</code> שמסובבת את הרשימה <b>ימינה</b>\nב-<code>k</code> מקומות, <b>במקום</b> (in-place, בלי ליצור רשימה חדשה), ומחזירה את\nאותו אובייקט רשימה. <code>k</code> יכול להיות גדול מאורך הרשימה, וגם שלילי (סיבוב\nשמאלה).</p>\n<pre>solve([1, 2, 3, 4, 5], 2)   -&gt; [4, 5, 1, 2, 3]\nsolve([1, 2, 3], 4)         -&gt; [3, 1, 2]      # 4 % 3 == 1\nsolve([1, 2, 3], -1)        -&gt; [2, 3, 1]      # סיבוב שמאלה\nsolve([], 3)                -&gt; []</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n)</b> בזמן ו-<b>O(1)</b> בזיכרון נוסף. השיטה: <b>שלושה\nהיפוכים</b>.</p>",
  "hint": "טריק ההיפוך המשולש: הפוך את כל הרשימה, אחר כך הפוך רק את k האיברים הראשונים, ולבסוף את השאר. ממש פונקציית עזר שמהפכת קטע <code>[i, j]</code> בעזרת two pointers. אל תשכח <code>k %= len(nums)</code> (ולטפל ברשימה ריקה לפני כן, אחרת תהיה חלוקה באפס).",
  "starter": "def solve(nums, k):\n    # כתוב כאן (שנה את nums עצמו והחזר אותו)\n    pass\n",
  "solution": "def solve(nums, k):\n    n = len(nums)\n    if n == 0:\n        return nums                  # מונע חלוקה באפס\n    k = k % n                        # מטפל גם ב-k גדול וגם ב-k שלילי\n\n    def reverse(i, j):               # היפוך קטע במקום\n        while i < j:\n            nums[i], nums[j] = nums[j], nums[i]\n            i += 1\n            j -= 1\n\n    reverse(0, n - 1)                # 1. הופכים הכל\n    reverse(0, k - 1)                # 2. מיישרים את החלק שעבר להתחלה\n    reverse(k, n - 1)                # 3. מיישרים את השאר\n    return nums\n",
  "explanation": "<p>הפתרון הפשוט — לבנות <code>nums[-k:] + nums[:-k]</code> — נכון אבל דורש O(n)\nזיכרון נוסף, והפתרון של \"להזיז איבר אחד k פעמים\" עולה O(n·k). טריק\n<b>שלושת ההיפוכים</b> משיג את שניהם: O(n) זמן ו-O(1) זיכרון.</p>\n<p>למה זה עובד? נסמן את הרשימה כשני חלקים <code>A B</code>, כאשר B הוא k האיברים\nהאחרונים. המטרה היא <code>B A</code>. היפוך הכל נותן\n<code>reverse(B) reverse(A)</code>; היפוך של k האיברים הראשונים מחזיר את B לעצמו,\nוהיפוך של השאר מחזיר את A. התוצאה היא בדיוק <code>B A</code>.</p>\n<p>שני מקרי הקצה חשובים. רשימה ריקה חייבת טיפול מוקדם, אחרת <code>k % 0</code> זורק\nשגיאה. ו-<code>k % n</code> בפייתון מחזיר תמיד תוצאה אי-שלילית, ולכן\n<code>-1 % 3 == 2</code> — סיבוב שמאלה באחד שקול לסיבוב ימינה בשניים, בדיוק כנדרש,\nבלי שום קוד נוסף.</p>\n<p><b>סיבוכיות:</b> כל אחד משלושת ההיפוכים לינארי לכל היותר, סך הכל O(n) בזמן ו-O(1)\nבזיכרון נוסף.</p>",
  "tests": [
   {
    "name": "סיבוב בסיסי",
    "code": "assert solve([1, 2, 3, 4, 5], 2) == [4, 5, 1, 2, 3]\nassert solve([1, 2, 3, 4, 5, 6, 7], 3) == [5, 6, 7, 1, 2, 3, 4]"
   },
   {
    "name": "שינוי במקום ואותו אובייקט",
    "code": "a = [1, 2, 3, 4]\nr = solve(a, 1)\nassert a == [4, 1, 2, 3]\nassert r is a"
   },
   {
    "name": "מקרה קצה: ריק, איבר יחיד, k=0",
    "code": "assert solve([], 3) == []\nassert solve([9], 5) == [9]\nassert solve([1, 2, 3], 0) == [1, 2, 3]"
   },
   {
    "name": "k גדול מהאורך ו-k שלילי",
    "code": "assert solve([1, 2, 3], 4) == [3, 1, 2]\nassert solve([1, 2, 3], 3) == [1, 2, 3]\nassert solve([1, 2, 3], -1) == [2, 3, 1]\nassert solve([1, 2, 3, 4], -2) == [3, 4, 1, 2]"
   },
   {
    "name": "קלט גדול",
    "code": "n = 30000\nbig = list(range(n))\nres = solve(big, 12345)\nassert res is big\nassert big[0] == n - 12345\nassert big[12345] == 0\nassert big == list(range(n - 12345, n)) + list(range(n - 12345))"
   }
  ]
 },
 {
  "id": 140,
  "num": 140,
  "level": 5,
  "title": "איבר הרוב (Boyer-Moore)",
  "diff": "hard",
  "points": 35,
  "tags": [
   "majority element",
   "מערכים",
   "O(1) זיכרון"
  ],
  "desc": "<p><b>איבר רוב</b> הוא ערך שמופיע <b>יותר</b> מ-n/2 פעמים ברשימה באורך n\n(רוב מוחלט ממש, לא בדיוק חצי). כתוב פונקציה <code>solve(nums)</code> שמחזירה אותו,\nאו <code>None</code> אם אין כזה.</p>\n<pre>solve([3, 2, 3])              -&gt; 3\nsolve([2, 2, 1, 1, 1, 2, 2])  -&gt; 2\nsolve([1, 2])                 -&gt; None    # אין רוב מוחלט\nsolve([])                     -&gt; None</pre>\n<p>הסיבוכיות הנדרשת: <b>O(n)</b> בזמן ו-<b>O(1)</b> בזיכרון — כלומר בלי מילון\nתדירויות. השיטה: אלגוריתם ההצבעה של <b>Boyer-Moore</b>, ואחריו מעבר אימות.</p>",
  "hint": "החזק מועמד ומונה. אם המונה אפס — קח את האיבר הנוכחי כמועמד. אם האיבר שווה למועמד — הגדל את המונה, אחרת הקטן אותו. בסוף המעבר, המועמד הוא היחיד שיכול להיות איבר רוב — אבל <b>חייבים</b> מעבר שני שסופר אותו ומוודא שהוא באמת מופיע יותר מ-n/2 פעמים.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    candidate = None\n    count = 0\n    for v in nums:                 # שלב 1: הצבעה\n        if count == 0:\n            candidate = v\n        if v == candidate:\n            count += 1\n        else:\n            count -= 1\n    if not nums:\n        return None                # רשימה ריקה\n    votes = 0                      # שלב 2: אימות - חובה\n    for v in nums:\n        if v == candidate:\n            votes += 1\n    if votes * 2 > len(nums):\n        return candidate\n    return None\n",
  "explanation": "<p>אלגוריתם ההצבעה של <b>Boyer-Moore</b> נשען על רעיון של ביטול הדדי: כל פעם\nשהאיבר הנוכחי שונה מהמועמד, אפשר לחשוב על זה כאילו שני איברים שונים \"מבטלים\" זה את\nזה ויוצאים מהמשחק. אם ערך כלשהו מופיע יותר מ-n/2 פעמים, הוא רוב מוחלט ולכן אי אפשר\nלבטל את כולו — הוא בהכרח ישרוד כמועמד הסופי.</p>\n<p>שים לב לכיוון הטענה: היא אומרת שאם קיים איבר רוב, הוא יהיה המועמד. היא <b>אינה</b>\nאומרת שהמועמד הוא איבר רוב. על <code>[1, 2, 3]</code> ייצא מועמד כלשהו למרות שאין\nרוב. לכן <b>מעבר האימות חובה</b>, והוא זה שמאפשר להחזיר <code>None</code>.</p>\n<p>בדיקת הרוב נכתבת כ-<code>votes * 2 &gt; len(nums)</code> ולא\n<code>votes &gt; len(nums) / 2</code> — כפל בשלמים במקום חילוק, כדי להימנע מחישוב\nבנקודה צפה ומהשוואות עדינות.</p>\n<p><b>סיבוכיות:</b> שני מעברים לינאריים, O(n) בזמן, ו-O(1) בזיכרון — שני משתנים בלבד.\nהפתרון עם מילון תדירויות הוא גם O(n) בזמן אבל O(n) בזיכרון, והפתרון עם מיון עולה\nO(n log n).</p>",
  "tests": [
   {
    "name": "רוב פשוט",
    "code": "assert solve([3, 2, 3]) == 3\nassert solve([2, 2, 1, 1, 1, 2, 2]) == 2"
   },
   {
    "name": "מקרה קצה: ריק ואיבר יחיד",
    "code": "assert solve([]) is None and solve([7]) == 7"
   },
   {
    "name": "אין רוב מוחלט",
    "code": "assert solve([1, 2]) is None and solve([5, 5]) == 5\nassert solve([1, 1, 2, 2]) is None and solve([1, 1, 1, 2]) == 1\nassert solve([1, 2, 3]) is None and solve([3, 3, 3]) == 3"
   },
   {
    "name": "כל האיברים זהים ושליליים",
    "code": "assert solve([4, 4, 4, 4]) == 4\nassert solve([-1, -1, 5]) == -1\nassert solve([-1, 5, 7]) is None and solve([-1, -1, -1]) == -1"
   },
   {
    "name": "קלט גדול",
    "code": "big = []\nfor i in range(6000):\n    big.append(9 if i % 2 == 0 else i)\nbig.append(9)\nassert solve(big) == 9\nno_major = [i % 3 for i in range(6000)]\nassert solve(no_major) is None and solve(big) == 9"
   }
  ]
 },
 {
  "id": 141,
  "num": 141,
  "level": 6,
  "title": "K הערכים השכיחים ביותר",
  "diff": "hard",
  "points": 40,
  "tags": [
   "Counter",
   "מיון",
   "תדירויות"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums, k)</code> שמקבלת רשימת מספרים שלמים ומספר <code>k</code>,\nומחזירה רשימה של <code>k</code> הערכים השכיחים ביותר.</p>\n<ul>\n<li>הסדר: תדירות יורדת. בשוויון תדירות — הערך הקטן קודם.</li>\n<li>אם <code>k</code> גדול ממספר הערכים השונים, החזר את כל הערכים השונים.</li>\n<li>אם <code>k</code> קטן או שווה ל-0, החזר רשימה ריקה.</li>\n</ul>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n log n)</code> בזמן, <code>O(n)</code> בזיכרון\n(ספירה בזמן לינארי ואז מיון של הערכים השונים).</p>\n<pre>solve([1,1,1,2,2,3], 2)   -&gt; [1, 2]\nsolve([4,4,5,5,6], 2)     -&gt; [4, 5]\nsolve([7], 5)             -&gt; [7]</pre>",
  "hint": "<code>Counter</code> סופר בשבילך בזמן לינארי. אחר כך צריך מיון עם מפתח כפול —\nחשוב איך מבטאים \"תדירות יורדת אבל ערך עולה\" במפתח מיון יחיד.",
  "starter": "from collections import Counter\n\ndef solve(nums, k):\n    # כתוב כאן\n    pass\n",
  "solution": "from collections import Counter\n\ndef solve(nums, k):\n    if k <= 0:\n        return []\n    counts = Counter(nums)\n    # מפתח כפול: מינוס התדירות (כדי לקבל סדר יורד) ואז הערך עצמו (סדר עולה)\n    ordered = sorted(counts.keys(), key=lambda v: (-counts[v], v))\n    return ordered[:k]\n",
  "explanation": "<p><code>Counter(nums)</code> עובר פעם אחת על הרשימה ובונה hash map (מילון גיבוב) מערך לתדירות —\nזהו שלב של <code>O(n)</code>.</p>\n<p>אחר כך ממיינים רק את הערכים <b>השונים</b>, לכל היותר <code>n</code> מהם, ולכן <code>O(n log n)</code>.\nהטריק המרכזי הוא מפתח המיון <code>(-counts[v], v)</code>: פייתון משווה טאפלים איבר-איבר, כך שקודם\nמוכרעת התדירות (עם מינוס — כדי שהגדולה תופיע ראשונה) ורק בשוויון מוכרע הערך עצמו בסדר עולה.</p>\n<p>החיתוך <code>[:k]</code> בטוח גם כאשר <code>k</code> גדול ממספר הערכים השונים —\nפרוסה ארוכה מהרשימה פשוט מחזירה את כולה.</p>",
  "tests": [
   {
    "name": "שני השכיחים",
    "code": "assert solve([1,1,1,2,2,3], 2) == [1,2], 'ציפינו [1, 2]'"
   },
   {
    "name": "שוויון תדירות",
    "code": "assert solve([5,5,4,4,6], 2) == [4,5], 'בשוויון הערך הקטן קודם'"
   },
   {
    "name": "k גדול מהנדרש",
    "code": "assert solve([7], 5) == [7]"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([], 3) == []"
   },
   {
    "name": "מקרה קצה: k אפס",
    "code": "assert solve([1,2,3], 0) == []"
   },
   {
    "name": "קלט גדול",
    "code": "big = [i % 50 for i in range(5000)] + [7] * 300\nassert solve(big, 3) == [7, 0, 1], 'ציפינו [7, 0, 1]'"
   }
  ]
 },
 {
  "id": 142,
  "num": 142,
  "level": 6,
  "title": "התו הייחודי הראשון",
  "diff": "hard",
  "points": 40,
  "tags": [
   "Counter",
   "מחרוזות",
   "תדירויות"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(text)</code> שמחזירה את התו הראשון במחרוזת שמופיע בה\n<b>בדיוק פעם אחת</b>. אם אין תו כזה — החזר מחרוזת ריקה <code>\"\"</code>.</p>\n<p>ההשוואה רגישה לאותיות גדולות/קטנות: <code>'A'</code> ו-<code>'a'</code> הם תווים שונים.</p>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n)</code> בזמן — שני מעברים על המחרוזת, לא יותר.</p>\n<pre>solve(\"leetcode\")   -&gt; \"l\"\nsolve(\"aabbcdd\")    -&gt; \"c\"\nsolve(\"aabb\")       -&gt; \"\"</pre>",
  "hint": "ספירה מלאה קודם, ורק אחר כך מעבר שני לפי הסדר המקורי. אל תחפש בתוך לולאה\nעם <code>count</code> — זה הופך את הפתרון לריבועי.",
  "starter": "from collections import Counter\n\ndef solve(text):\n    # כתוב כאן\n    pass\n",
  "solution": "from collections import Counter\n\ndef solve(text):\n    counts = Counter(text)\n    for ch in text:          # מעבר שני — שומר על הסדר המקורי\n        if counts[ch] == 1:\n            return ch\n    return \"\"\n",
  "explanation": "<p>הפתרון הנאיבי — לכל תו לספור כמה פעמים הוא מופיע — הוא <code>O(n²)</code>, כי\n<code>text.count(ch)</code> בעצמו סורק את כל המחרוזת.</p>\n<p>בעזרת hash map מפרידים את הבעיה לשני מעברים לינאריים: המעבר הראשון בונה טבלת תדירויות,\nוהמעבר השני עובר לפי הסדר המקורי ומחזיר את התו הראשון שהתדירות שלו היא 1. סה\"כ <code>O(n)</code>\nבזמן ו-<code>O(k)</code> בזיכרון, כאשר <code>k</code> הוא מספר התווים השונים.</p>\n<p>הסדר חשוב: מילון לא נותן לנו \"ראשון במחרוזת\", ולכן חייבים לעבור שוב על המחרוזת עצמה.</p>",
  "tests": [
   {
    "name": "מקרה בסיסי",
    "code": "assert solve('leetcode') == 'l'"
   },
   {
    "name": "התו הייחודי באמצע",
    "code": "assert solve('aabbcdd') == 'c'"
   },
   {
    "name": "אין תו ייחודי",
    "code": "assert solve('aabb') == '', 'ציפינו מחרוזת ריקה'"
   },
   {
    "name": "מקרה קצה: מחרוזת ריקה",
    "code": "assert solve('') == ''"
   },
   {
    "name": "רגישות לאותיות",
    "code": "assert solve('aA') == 'a'"
   },
   {
    "name": "קלט גדול",
    "code": "big = 'ab' * 4000 + 'z' + 'ab' * 4000\nassert solve(big) == 'z'"
   }
  ]
 },
 {
  "id": 143,
  "num": 143,
  "level": 6,
  "title": "קיבוץ מילים לפי אורך",
  "diff": "hard",
  "points": 40,
  "tags": [
   "defaultdict",
   "קיבוץ",
   "מילונים"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(words)</code> שמקבלת רשימת מילים ומחזירה\n<b>מילון רגיל</b> (<code>dict</code>) שממפה אורך מילה לרשימת המילים באותו אורך,\nבסדר שבו הן הופיעו ברשימה המקורית.</p>\n<p>מילים ריקות נספרות כאורך 0. אם הרשימה ריקה — החזר מילון ריק.</p>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n)</code> — מעבר יחיד על הרשימה.</p>\n<pre>solve([\"hi\", \"to\", \"cat\", \"a\"])\n-&gt; {2: [\"hi\", \"to\"], 3: [\"cat\"], 1: [\"a\"]}</pre>\n<p>שים לב: הפונקציה חייבת להחזיר <code>dict</code> ולא <code>defaultdict</code> —\nעטוף את התוצאה ב-<code>dict(...)</code>.</p>",
  "hint": "<code>defaultdict(list)</code> יוצר רשימה ריקה אוטומטית בפעם הראשונה שניגשים למפתח,\nכך שאפשר לוותר על בדיקת \"האם המפתח כבר קיים\".",
  "starter": "from collections import defaultdict\n\ndef solve(words):\n    # כתוב כאן\n    pass\n",
  "solution": "from collections import defaultdict\n\ndef solve(words):\n    groups = defaultdict(list)\n    for w in words:\n        groups[len(w)].append(w)\n    return dict(groups)   # המרה למילון רגיל כפי שנדרש\n",
  "explanation": "<p><code>defaultdict(list)</code> הוא מילון שבו גישה למפתח שאינו קיים יוצרת עבורו ערך ברירת מחדל —\nכאן רשימה ריקה. זה חוסך את התבנית המסורבלת\n<code>if key not in d: d[key] = []</code> שחוזרת בכל קוד קיבוץ.</p>\n<p>כל מילה מטופלת בפעולה אחת: חישוב אורך והוספה לסוף רשימה — שתיהן <code>O(1)</code> אמורטייז,\nולכן סה\"כ <code>O(n)</code>. הסדר בתוך כל קבוצה נשמר כי <code>append</code> מוסיף לסוף.</p>\n<p>ההמרה <code>dict(groups)</code> חשובה כי <code>defaultdict</code> \"ממציא\" מפתחות בכל גישה —\nהתנהגות מפתיעה למי שיקבל את התוצאה.</p>",
  "tests": [
   {
    "name": "קיבוץ בסיסי",
    "code": "assert solve(['hi','to','cat','a']) == {2: ['hi','to'], 3: ['cat'], 1: ['a']}"
   },
   {
    "name": "כל המילים באותו אורך",
    "code": "assert solve(['ab','cd']) == {2: ['ab','cd']}"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == {}"
   },
   {
    "name": "מקרה קצה: מילה ריקה",
    "code": "assert solve(['', 'x']) == {0: [''], 1: ['x']}"
   },
   {
    "name": "כפילויות נשמרות",
    "code": "r = solve(['aa','aa','b'])\nassert r == {2: ['aa','aa'], 1: ['b']}"
   },
   {
    "name": "קלט גדול",
    "code": "big = ['a' * (i % 5 + 1) for i in range(4000)]\nr = solve(big)\nassert sorted(r.keys()) == [1,2,3,4,5]\nassert len(r[1]) == 800 and len(r[5]) == 800"
   }
  ]
 },
 {
  "id": 144,
  "num": 144,
  "level": 6,
  "title": "קבוצות אנגרמות",
  "diff": "hard",
  "points": 40,
  "tags": [
   "defaultdict",
   "קיבוץ",
   "מחרוזות"
  ],
  "desc": "<p>שתי מילים הן <b>אנגרמות</b> אם אפשר לסדר מחדש את אותיות האחת ולקבל את השנייה\n(<code>\"eat\"</code> ו-<code>\"tea\"</code>).</p>\n<p>כתוב פונקציה <code>solve(words)</code> שמקבצת את המילים לקבוצות אנגרמות ומחזירה\nרשימה של רשימות:</p>\n<ul>\n<li>בתוך כל קבוצה — המילים ממוינות בסדר אלפביתי.</li>\n<li>הקבוצות ממוינות לפי המילה הראשונה שבהן.</li>\n</ul>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n * m log m)</code>, כאשר <code>n</code> מספר המילים\nו-<code>m</code> האורך המרבי של מילה.</p>\n<pre>solve([\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"])\n-&gt; [[\"ate\",\"eat\",\"tea\"], [\"bat\"], [\"nat\",\"tan\"]]</pre>",
  "hint": "לשתי אנגרמות יש בדיוק אותה \"חתימה\" אם ממיינים את האותיות שלהן.\n<code>\"\".join(sorted(word))</code> מייצר מפתח קבוצה נוח.",
  "starter": "from collections import defaultdict\n\ndef solve(words):\n    # כתוב כאן\n    pass\n",
  "solution": "from collections import defaultdict\n\ndef solve(words):\n    groups = defaultdict(list)\n    for w in words:\n        key = \"\".join(sorted(w))   # חתימה זהה לכל האנגרמות\n        groups[key].append(w)\n    result = [sorted(g) for g in groups.values()]\n    result.sort(key=lambda g: g[0])\n    return result\n",
  "explanation": "<p>הרעיון המרכזי: להפוך יחס שקילות (\"להיות אנגרמה\") ל<b>מפתח קנוני</b>. כל מילה מתומצתת\nלחתימה אחת — האותיות שלה ממוינות — וכל המילים בעלות אותה חתימה נופלות לאותו תא ב-hash map.</p>\n<p>מיון אותיות של מילה באורך <code>m</code> עולה <code>O(m log m)</code>, ולכן בניית כל הקבוצות היא\n<code>O(n * m log m)</code>. חיפוש הקבוצה עצמו הוא <code>O(1)</code> בממוצע בזכות ה-hash map —\nכאן החיסכון מול השוואת כל זוג מילים, שהייתה עולה <code>O(n²)</code>.</p>\n<p>המיון הפנימי והמיון החיצוני נועדו רק כדי שהפלט יהיה דטרמיניסטי וניתן לבדיקה,\nוהם מוסיפים <code>O(n log n)</code> השוואות מעל שלב הקיבוץ.</p>",
  "tests": [
   {
    "name": "דוגמה קלאסית",
    "code": "assert solve(['eat','tea','tan','ate','nat','bat']) == [['ate','eat','tea'], ['bat'], ['nat','tan']]"
   },
   {
    "name": "אין אנגרמות",
    "code": "assert solve(['abc','de']) == [['abc'], ['de']]"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == []"
   },
   {
    "name": "מקרה קצה: מילה ריקה",
    "code": "assert solve(['', '']) == [['','']]"
   },
   {
    "name": "כפילויות",
    "code": "assert solve(['ab','ba','ab']) == [['ab','ab','ba']]"
   },
   {
    "name": "קלט גדול",
    "code": "big = []\nfor i in range(1500):\n    big.append('ab')\n    big.append('ba')\nr = solve(big)\nassert len(r) == 1 and len(r[0]) == 3000"
   }
  ]
 },
 {
  "id": 145,
  "num": 145,
  "level": 6,
  "title": "Two Sum עם hash map",
  "diff": "hard",
  "points": 40,
  "tags": [
   "hash map",
   "מילונים",
   "חיפוש"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums, target)</code> שמחזירה טאפל\n<code>(i, j)</code> של שני אינדקסים שונים שסכום הערכים בהם שווה ל-<code>target</code>,\nכאשר <code>i &lt; j</code>. אם יש כמה פתרונות — החזר את זה שבו <code>j</code> הקטן ביותר\n(כלומר הפתרון שמתגלה ראשון בסריקה משמאל לימין). אם אין פתרון — החזר טאפל ריק <code>()</code>.</p>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n)</code> בזמן — מעבר יחיד. פתרון עם שתי לולאות מקוננות\n(<code>O(n²)</code>) לא נחשב פתרון לתרגיל הזה.</p>\n<pre>solve([2,7,11,15], 9)    -&gt; (0, 1)\nsolve([3,2,4], 6)        -&gt; (1, 2)\nsolve([1,2], 100)        -&gt; ()</pre>",
  "hint": "בזמן שאתה עומד על האיבר <code>nums[j]</code>, המשלים שאתה מחפש הוא\n<code>target - nums[j]</code>. שמור במילון כל ערך שכבר ראית ואת האינדקס שלו,\nוכך תדע מיד אם המשלים כבר עבר.",
  "starter": "def solve(nums, target):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums, target):\n    seen = {}                      # ערך -> האינדקס הראשון שבו הופיע\n    for j, x in enumerate(nums):\n        need = target - x\n        if need in seen:\n            return (seen[need], j)\n        if x not in seen:          # שומרים את ההופעה הראשונה בלבד\n            seen[x] = j\n    return ()\n",
  "explanation": "<p>הפתרון הנאיבי בודק כל זוג — <code>O(n²)</code>. הרעיון של hash map הוא להחליף\n\"חיפוש\" ב\"זכירה\": במקום לחפש שותף לכל איבר, אנחנו זוכרים את כל מה שכבר ראינו במילון,\nובדיקת <code>need in seen</code> עולה <code>O(1)</code> בממוצע.</p>\n<p>כשעומדים על אינדקס <code>j</code>, כל האיברים שלפניו כבר במילון. לכן אם קיים\n<code>i &lt; j</code> מתאים — נמצא אותו מיד. מכיוון שאנחנו מחזירים בפעם הראשונה שזה קורה,\nמתקבל בדיוק הפתרון עם <code>j</code> המינימלי.</p>\n<p>שמירת ההופעה הראשונה בלבד (<code>if x not in seen</code>) מבטיחה שגם עבור\n<code>i</code> ייבחר האינדקס הקטן ביותר האפשרי. סה\"כ: <code>O(n)</code> זמן, <code>O(n)</code> זיכרון.</p>",
  "tests": [
   {
    "name": "דוגמה בסיסית",
    "code": "assert solve([2,7,11,15], 9) == (0,1)"
   },
   {
    "name": "פתרון באמצע",
    "code": "assert solve([3,2,4], 6) == (1,2)"
   },
   {
    "name": "מקרה קצה: אין פתרון",
    "code": "assert solve([1,2], 100) == ()"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([], 0) == ()"
   },
   {
    "name": "כפילויות ושליליים",
    "code": "assert solve([-3,4,3,90], 0) == (0,2)\nassert solve([3,3], 6) == (0,1)"
   },
   {
    "name": "קלט גדול",
    "code": "big = list(range(20000))\nassert solve(big, 39997) == (19998, 19999)"
   }
  ]
 },
 {
  "id": 146,
  "num": 146,
  "level": 6,
  "title": "ספירת זוגות עם הפרש נתון",
  "diff": "hard",
  "points": 40,
  "tags": [
   "hash map",
   "סטים",
   "ספירה"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums, k)</code> שמחזירה את מספר הזוגות\n<b>השונים בערכיהם</b> <code>(a, b)</code> כך ש-<code>a - b == k</code>,\nכאשר <code>a</code> ו-<code>b</code> שניהם מופיעים ברשימה.</p>\n<ul>\n<li>זוגות נספרים לפי ערכים ולא לפי מיקומים: ברשימה <code>[1,1,3]</code> עם <code>k=2</code>\nהתשובה היא 1.</li>\n<li>אם <code>k == 0</code>, סופרים כמה ערכים מופיעים לפחות פעמיים.</li>\n<li>אם <code>k</code> שלילי — החזר 0.</li>\n</ul>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n)</code> בממוצע, בעזרת סט או Counter.</p>\n<pre>solve([3,1,4,1,5], 2)   -&gt; 2      (3-1, 5-3)\nsolve([1,1,2,2], 0)     -&gt; 2      (1 ו-2 חוזרים)\nsolve([1,2,3], -1)      -&gt; 0</pre>",
  "hint": "עבור <code>k</code> חיובי מספיק לעבור על הערכים השונים ולשאול \"האם <code>x + k</code>\nקיים גם הוא?\". המקרה <code>k == 0</code> שונה במהותו — שם התדירות היא שקובעת.",
  "starter": "from collections import Counter\n\ndef solve(nums, k):\n    # כתוב כאן\n    pass\n",
  "solution": "from collections import Counter\n\ndef solve(nums, k):\n    if k < 0:\n        return 0\n    counts = Counter(nums)\n    if k == 0:\n        # ערך יוצר זוג עם עצמו רק אם הוא מופיע לפחות פעמיים\n        return sum(1 for v in counts.values() if v >= 2)\n    total = 0\n    for x in counts:\n        if x + k in counts:\n            total += 1\n    return total\n",
  "explanation": "<p>המפתח הוא לעבוד על <b>קבוצת הערכים השונים</b> ולא על המיקומים. <code>Counter</code>\nנותן לנו גם את הערכים השונים וגם את התדירויות במעבר לינארי אחד.</p>\n<p>עבור <code>k &gt; 0</code> כל זוג נספר בדיוק פעם אחת, כי לכל <code>x</code> אנחנו בודקים רק את\n<code>x + k</code> (הכיוון הגדול). בדיקת ההימצאות במילון היא <code>O(1)</code> בממוצע, ולכן\nסה\"כ <code>O(n)</code>.</p>\n<p>המקרה <code>k == 0</code> מטופל בנפרד: <code>x + 0</code> תמיד קיים, ולכן הקריטריון האמיתי הוא\nשהערך מופיע לפחות פעמיים. זו בדיוק דוגמה למקרה קצה שנופל בפתרונות \"יפים\" שלא חשבו עליו.</p>",
  "tests": [
   {
    "name": "הפרש חיובי",
    "code": "assert solve([3,1,4,1,5], 2) == 2"
   },
   {
    "name": "הפרש אפס",
    "code": "assert solve([1,1,2,2,3], 0) == 2"
   },
   {
    "name": "מקרה קצה: k שלילי",
    "code": "assert solve([1,2,3], -1) == 0"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([], 3) == 0"
   },
   {
    "name": "אין זוגות",
    "code": "assert solve([1,5,9], 2) == 0"
   },
   {
    "name": "קלט גדול",
    "code": "big = list(range(10000)) + list(range(10000))\nassert solve(big, 1) == 9999\nassert solve(big, 0) == 10000"
   }
  ]
 },
 {
  "id": 147,
  "num": 147,
  "level": 6,
  "title": "כפילות בטווח קרוב",
  "diff": "hard",
  "points": 40,
  "tags": [
   "סטים",
   "חלון הזזה",
   "hash map"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums, k)</code> שמחזירה <code>True</code> אם קיימים שני אינדקסים\nשונים <code>i</code> ו-<code>j</code> כך ש-<code>nums[i] == nums[j]</code> וגם\n<code>abs(i - j) &lt;= k</code>. אחרת <code>False</code>.</p>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n)</code> בזמן ו-<code>O(k)</code> בזיכרון —\nסט שמחזיק רק את <code>k</code> האיברים האחרונים (חלון מחליק).</p>\n<pre>solve([1,2,3,1], 3)       -&gt; True\nsolve([1,2,3,1], 2)       -&gt; False\nsolve([1,0,1,1], 1)       -&gt; True</pre>",
  "hint": "החזק סט של האיברים בחלון הנוכחי. כשהחלון גדל מעבר ל-<code>k</code>,\nהסר ממנו את האיבר שיצא מהטווח — לפי האינדקס, לא לפי הערך שאתה עומד עליו.",
  "starter": "def solve(nums, k):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums, k):\n    if k <= 0:\n        return False\n    window = set()\n    for i, x in enumerate(nums):\n        if x in window:\n            return True\n        window.add(x)\n        if len(window) > k:          # החלון חרג — מוציאים את האיבר הישן ביותר\n            window.remove(nums[i - k])\n    return False\n",
  "explanation": "<p>סט (<code>set</code>) הוא hash map בלי ערכים: בדיקת שייכות והוספה הן <code>O(1)</code> בממוצע.\nלכן אפשר לשמור \"מה ראיתי לאחרונה\" ולשאול בכל צעד שאלה אחת בלבד.</p>\n<p>העיקרון הוא <b>חלון מחליק</b> (sliding window): הסט מכיל תמיד רק את האיברים באינדקסים\n<code>i-k .. i-1</code>. כשמוסיפים איבר חדש והחלון גדל מעבר ל-<code>k</code>, מסירים את\n<code>nums[i - k]</code> — האיבר שכבר יצא מהטווח. מכאן שכל <code>x in window</code> שמחזיר\n<code>True</code> מעיד אוטומטית על מרחק קטן או שווה ל-<code>k</code>.</p>\n<p>סה\"כ כל איבר נכנס ויוצא מהסט לכל היותר פעם אחת: <code>O(n)</code> זמן,\n<code>O(min(n, k))</code> זיכרון — לעומת <code>O(n)</code> זיכרון בפתרון שזוכר את כל האינדקסים.</p>",
  "tests": [
   {
    "name": "מרחק מספיק",
    "code": "assert solve([1,2,3,1], 3) == True"
   },
   {
    "name": "מרחק גדול מדי",
    "code": "assert solve([1,2,3,1], 2) == False"
   },
   {
    "name": "שכנים",
    "code": "assert solve([1,0,1,1], 1) == True"
   },
   {
    "name": "מקרה קצה: k אפס",
    "code": "assert solve([1,1,1], 0) == False"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([], 5) == False"
   },
   {
    "name": "קלט גדול",
    "code": "big = list(range(30000))\nassert solve(big, 100) == False\nbig[29999] = 29000\nassert solve(big, 1000) == True"
   }
  ]
 },
 {
  "id": 148,
  "num": 148,
  "level": 6,
  "title": "אורך המחזור במסלול",
  "diff": "hard",
  "points": 40,
  "tags": [
   "סטים",
   "מחזורים",
   "hash map"
  ],
  "desc": "<p>נתונה רשימה <code>nxt</code> שבה <code>nxt[i]</code> הוא האינדקס שאליו עוברים מהאינדקס\n<code>i</code> (כל הערכים חוקיים בתחום הרשימה). מתחילים באינדקס 0 והולכים\n<code>0 -&gt; nxt[0] -&gt; nxt[nxt[0]] -&gt; ...</code>.</p>\n<p>מכיוון שהרשימה סופית, המסלול חייב להיכנס למחזור. כתוב פונקציה <code>solve(nxt)</code>\nשמחזירה את <b>אורך המחזור</b> שאליו נכנסים.</p>\n<p>אם הרשימה ריקה — החזר 0.</p>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n)</code> בזמן ובזיכרון — מילון שממפה צומת לצעד שבו ביקרנו בו.</p>\n<pre>solve([0])          -&gt; 1        (0 -&gt; 0)\nsolve([1,0])        -&gt; 2        (0 -&gt; 1 -&gt; 0)\nsolve([1,2,3,1])    -&gt; 3        (הזנב 0, ואז המחזור 1 -&gt; 2 -&gt; 3)</pre>",
  "hint": "אל תסתפק בסט של \"ביקרתי\". שמור לכל צומת <b>באיזה צעד</b> ביקרת בו —\nההפרש בין הצעד הנוכחי לצעד השמור הוא בדיוק אורך המחזור.",
  "starter": "def solve(nxt):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nxt):\n    if not nxt:\n        return 0\n    step_of = {}      # צומת -> מספר הצעד שבו הגענו אליו\n    node = 0\n    step = 0\n    while node not in step_of:\n        step_of[node] = step\n        node = nxt[node]\n        step += 1\n    return step - step_of[node]\n",
  "explanation": "<p>המסלול נראה כמו האות רו: זנב שמוביל אל מחזור. ברגע שמגיעים לצומת שכבר ביקרנו בו —\nסגרנו את המחזור.</p>\n<p>סט לבדו יגלה <b>שיש</b> מחזור אבל לא את אורכו. לכן שומרים מילון\n<code>node -&gt; step</code>: כשנתקלים שוב בצומת <code>v</code> בצעד <code>step</code>,\nאורך המחזור הוא <code>step - step_of[v]</code>, כי בדיוק כך הרבה צעדים עברו מאז הביקור הקודם בו.</p>\n<p>כל צומת נכנס למילון לכל היותר פעם אחת, ולכן הלולאה מבצעת לכל היותר <code>n+1</code> צעדים:\n<code>O(n)</code> זמן ו-<code>O(n)</code> זיכרון.</p>",
  "tests": [
   {
    "name": "לולאה עצמית",
    "code": "assert solve([0]) == 1"
   },
   {
    "name": "מחזור באורך 2",
    "code": "assert solve([1,0]) == 2"
   },
   {
    "name": "זנב ואז מחזור",
    "code": "assert solve([1,2,3,1]) == 3"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == 0"
   },
   {
    "name": "כל המסלול הוא מחזור",
    "code": "assert solve([1,2,3,0]) == 4"
   },
   {
    "name": "קלט גדול",
    "code": "n = 10000\nbig = [i + 1 for i in range(n)]\nbig[n-1] = n - 4\nassert solve(big) == 4"
   }
  ]
 },
 {
  "id": 149,
  "num": 149,
  "level": 6,
  "title": "סוגריים מאוזנים",
  "diff": "hard",
  "points": 40,
  "tags": [
   "מחסנית",
   "מחרוזות",
   "אימות"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(s)</code> שמקבלת מחרוזת המורכבת מהתווים\n<code>( ) [ ] { }</code> בלבד, ומחזירה <code>True</code> אם הסוגריים מאוזנים:\nכל סוגר נסגר בסוג הנכון ובסדר הנכון.</p>\n<p>מחרוזת ריקה נחשבת מאוזנת.</p>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n)</code> בזמן, <code>O(n)</code> בזיכרון — מחסנית (stack).</p>\n<pre>solve(\"()[]{}\")   -&gt; True\nsolve(\"([{}])\")   -&gt; True\nsolve(\"(]\")       -&gt; False\nsolve(\"([)]\")     -&gt; False</pre>",
  "hint": "מחסנית עובדת בשיטת LIFO — האחרון שנכנס יוצא ראשון. בדיוק כך מתנהגים סוגריים:\nהסוגר שנסגר עכשיו חייב להתאים לסוגר הפתוח <b>האחרון</b>.",
  "starter": "def solve(s):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(s):\n    pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}\n    stack = []\n    for ch in s:\n        if ch in pairs:                 # סוגר סוגר\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n        else:                           # סוגר פותח\n            stack.append(ch)\n    return len(stack) == 0\n",
  "explanation": "<p>מחסנית (stack) היא מבנה LIFO: <code>append</code> דוחף לראש, <code>pop</code> מוציא מהראש —\nשתיהן <code>O(1)</code>.</p>\n<p>ההתאמה של סוגריים היא בעיה \"מקוננת\" מטבעה, ולכן היא מתמפה בדיוק למחסנית: כל סוגר פותח נדחף,\nוכל סוגר סוגר חייב להתאים לפריט שבראש. אם המחסנית ריקה כשמגיע סוגר סוגר — יש סגירה עודפת;\nאם בסוף נשארו פריטים — יש פתיחות שלא נסגרו.</p>\n<p>כל תו מטופל פעם אחת ומבצע פעולה אחת בזמן קבוע, ולכן <code>O(n)</code>. הזיכרון במקרה הגרוע\n(<code>\"((((...\"</code>) הוא <code>O(n)</code>.</p>",
  "tests": [
   {
    "name": "שלושה סוגים",
    "code": "assert solve('()[]{}') == True"
   },
   {
    "name": "קינון",
    "code": "assert solve('([{}])') == True"
   },
   {
    "name": "סוג לא תואם",
    "code": "assert solve('(]') == False"
   },
   {
    "name": "הצלבה",
    "code": "assert solve('([)]') == False"
   },
   {
    "name": "מקרה קצה: מחרוזת ריקה",
    "code": "assert solve('') == True"
   },
   {
    "name": "מקרה קצה: סגירה עודפת",
    "code": "assert solve(')') == False\nassert solve('(') == False"
   },
   {
    "name": "קלט גדול",
    "code": "assert solve('(' * 5000 + ')' * 5000) == True\nassert solve('(' * 5000 + ')' * 4999) == False"
   }
  ]
 },
 {
  "id": 150,
  "num": 150,
  "level": 6,
  "title": "מחיקת זוגות סמוכים",
  "diff": "hard",
  "points": 40,
  "tags": [
   "מחסנית",
   "מחרוזות"
  ],
  "desc": "<p>נתונה מחרוזת. מוחקים ממנה שוב ושוב כל שני תווים <b>זהים וסמוכים</b>, עד שלא נותרו זוגות כאלה.\nכתוב פונקציה <code>solve(s)</code> שמחזירה את המחרוזת הסופית.</p>\n<p>אפשר להוכיח שהתוצאה יחידה ואינה תלויה בסדר המחיקות.</p>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n)</code> — מעבר יחיד עם מחסנית. אל תמחק בלולאה\nשסורקת את המחרוזת מחדש בכל פעם (<code>O(n²)</code>).</p>\n<pre>solve(\"abbaca\")   -&gt; \"ca\"\nsolve(\"azxxzy\")   -&gt; \"ay\"\nsolve(\"aabb\")     -&gt; \"\"</pre>",
  "hint": "בנה את התוצאה במחסנית תו-תו. לפני שדוחפים תו חדש, בדוק אם הוא זהה לתו שבראש המחסנית —\nאם כן, שניהם נמחקים.",
  "starter": "def solve(s):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(s):\n    stack = []\n    for ch in s:\n        if stack and stack[-1] == ch:\n            stack.pop()        # הזוג נמחק\n        else:\n            stack.append(ch)\n    return \"\".join(stack)\n",
  "explanation": "<p>הפתרון הנאיבי מוחק זוג, מתחיל מחדש, ושוב — <code>O(n²)</code> במקרה כמו\n<code>\"aabbccdd...\"</code>.</p>\n<p>המחסנית מייצגת את התוצאה החלקית שנבנתה עד כה. מחיקה יכולה להיווצר רק בין התו החדש\nלבין התו האחרון שנשמר — ולכן מספיק להסתכל על <code>stack[-1]</code>. אחרי <code>pop</code>\nנחשף התו שלפניו, ואם גם הוא יתאים לתו הבא, הוא ייבדק בסיבוב הבא — כך \"אפקט השרשרת\" מטופל\nבלי סריקה חוזרת.</p>\n<p>כל תו נדחף לכל היותר פעם אחת ונשלף לכל היותר פעם אחת: <code>O(n)</code> בזמן,\n<code>O(n)</code> בזיכרון. <code>\"\".join</code> בסוף הוא לינארי — מהיר בהרבה מ-<code>+=</code>\nעל מחרוזות בלולאה.</p>",
  "tests": [
   {
    "name": "דוגמה בסיסית",
    "code": "assert solve('abbaca') == 'ca'"
   },
   {
    "name": "מחיקה פנימית",
    "code": "assert solve('azxxzy') == 'ay'"
   },
   {
    "name": "הכול נמחק",
    "code": "assert solve('aabb') == ''"
   },
   {
    "name": "מקרה קצה: מחרוזת ריקה",
    "code": "assert solve('') == ''"
   },
   {
    "name": "מקרה קצה: בלי מחיקות",
    "code": "assert solve('abc') == 'abc'"
   },
   {
    "name": "קלט גדול",
    "code": "assert solve('x' * 6000) == ''\nassert solve('ab' * 3000 + 'ba' * 3000) == ''\nassert solve('z' + 'ab' * 3000 + 'ba' * 3000) == 'z'"
   }
  ]
 },
 {
  "id": 151,
  "num": 151,
  "level": 6,
  "title": "מחשבון RPN",
  "diff": "hard",
  "points": 40,
  "tags": [
   "מחסנית",
   "ביטויים",
   "חישוב"
  ],
  "desc": "<p>בכתיב פולני הפוך (RPN — Reverse Polish Notation) האופרטור נכתב <b>אחרי</b> שני האופרנדים:\n<code>\"3 4 +\"</code> פירושו <code>3 + 4</code>.</p>\n<p>כתוב פונקציה <code>solve(tokens)</code> שמקבלת רשימת מחרוזות — מספרים שלמים (ייתכנו שליליים)\nוהאופרטורים <code>\"+\"</code>, <code>\"-\"</code>, <code>\"*\"</code>, <code>\"/\"</code> —\nומחזירה את ערך הביטוי כמספר שלם.</p>\n<ul>\n<li>חילוק הוא חילוק שלמים <b>עם קיצוץ לכיוון אפס</b>: <code>7/2 = 3</code> וגם <code>-7/2 = -3</code>.</li>\n<li>אם הרשימה ריקה — החזר 0.</li>\n</ul>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n)</code> בזמן ובזיכרון, מעבר יחיד עם מחסנית.</p>\n<pre>solve([\"2\",\"1\",\"+\",\"3\",\"*\"])   -&gt; 9        ((2+1)*3)\nsolve([\"4\",\"13\",\"5\",\"/\",\"+\"])  -&gt; 6        (4 + 13/5)\nsolve([\"5\"])                   -&gt; 5</pre>",
  "hint": "כל מספר נדחף למחסנית. כשמגיע אופרטור, שולפים <b>שניים</b> — שים לב לסדר:\nהראשון שיוצא הוא האופרנד הימני.",
  "starter": "def solve(tokens):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(tokens):\n    stack = []\n    ops = (\"+\", \"-\", \"*\", \"/\")\n    for t in tokens:\n        if t in ops:\n            b = stack.pop()      # האופרנד הימני יוצא ראשון\n            a = stack.pop()\n            if t == \"+\":\n                stack.append(a + b)\n            elif t == \"-\":\n                stack.append(a - b)\n            elif t == \"*\":\n                stack.append(a * b)\n            else:\n                stack.append(int(a / b))   # קיצוץ לכיוון אפס\n        else:\n            stack.append(int(t))\n    if not stack:\n        return 0\n    return stack[-1]\n",
  "explanation": "<p>RPN לא צריך סוגריים ולא כללי קדימות, ולכן הוא נפתר במעבר יחיד: המחסנית מחזיקה\nאת התוצאות החלקיות שעוד לא נצרכו.</p>\n<p>הנקודה העדינה היא <b>סדר השליפה</b>. במחסנית LIFO, הערך שנשלף ראשון הוא זה שנדחף אחרון —\nכלומר האופרנד הימני. חילוף בין <code>a</code> ל-<code>b</code> ייתן תשובה שגויה בחיסור ובחילוק.</p>\n<p>לחילוק משתמשים ב-<code>int(a / b)</code> ולא ב-<code>a // b</code>, כי <code>//</code> מעגל\nכלפי מטה (<code>-7 // 2 == -4</code>) בעוד שהמפרט דורש קיצוץ לכיוון אפס (<code>-3</code>).</p>\n<p>כל טוקן מטופל בפעולה אחת בזמן קבוע, ולכן סה\"כ <code>O(n)</code>.</p>",
  "tests": [
   {
    "name": "כפל אחרי חיבור",
    "code": "assert solve(['2','1','+','3','*']) == 9"
   },
   {
    "name": "חילוק שלמים",
    "code": "assert solve(['4','13','5','/','+']) == 6"
   },
   {
    "name": "סדר בחיסור",
    "code": "assert solve(['5','3','-']) == 2, 'הסדר בחיסור: 5 פחות 3'"
   },
   {
    "name": "מקרה קצה: קיצוץ לכיוון אפס",
    "code": "assert solve(['-7','2','/']) == -3, 'ציפינו -3 ולא -4'"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == 0\nassert solve(['5']) == 5"
   },
   {
    "name": "קלט גדול",
    "code": "big = ['0']\nfor i in range(4000):\n    big.append('1')\n    big.append('+')\nassert solve(big) == 4000"
   }
  ]
 },
 {
  "id": 152,
  "num": 152,
  "level": 6,
  "title": "האיבר הגדול הבא",
  "diff": "hard",
  "points": 40,
  "tags": [
   "מחסנית",
   "מחסנית מונוטונית",
   "רשימות"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums)</code> שמחזירה רשימה באותו אורך, שבה במקום <code>i</code>\nמופיע האיבר <b>הראשון מימין ל-i שגדול ממש</b> מ-<code>nums[i]</code>.\nאם אין איבר כזה — הערך הוא <code>-1</code>.</p>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n)</code> בזמן — מחסנית מונוטונית (monotonic stack).\nפתרון עם שתי לולאות מקוננות אינו מספיק.</p>\n<pre>solve([2,1,2,4,3])   -&gt; [4,2,4,-1,-1]\nsolve([1,2,3])       -&gt; [2,3,-1]\nsolve([3,3])         -&gt; [-1,-1]</pre>",
  "hint": "החזק במחסנית <b>אינדקסים</b> של איברים שעדיין מחכים לגדול מהם.\nכשמגיע איבר חדש, הוא פותר בבת אחת את כל מי שקטן ממנו בראש המחסנית.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    result = [-1] * len(nums)\n    stack = []                      # אינדקסים, ערכיהם בסדר יורד\n    for i, x in enumerate(nums):\n        while stack and nums[stack[-1]] < x:\n            result[stack.pop()] = x\n        stack.append(i)\n    return result\n",
  "explanation": "<p>מחסנית מונוטונית היא מחסנית שהערכים בה שומרים על סדר קבוע — כאן סדר יורד.\nהיא מחזיקה בדיוק את האינדקסים ש<b>עדיין לא נמצא</b> להם איבר גדול יותר.</p>\n<p>כשמגיע ערך <code>x</code>, כל מי שבראש המחסנית וקטן ממנו מקבל את <code>x</code> כתשובה ונשלף.\nמכיוון שהמחסנית יורדת, ברגע שנתקלים באיבר גדול או שווה ל-<code>x</code> אפשר לעצור —\nכל מה שמתחתיו גדול עוד יותר.</p>\n<p>למרות ה-<code>while</code> הפנימי, כל אינדקס נדחף בדיוק פעם אחת ונשלף לכל היותר פעם אחת,\nולכן סך הפעולות הוא <code>O(n)</code> ולא <code>O(n²)</code> — זהו ניתוח אמורטייז קלאסי.\nמי שנשאר במחסנית בסוף שומר את ערך ברירת המחדל <code>-1</code>.</p>",
  "tests": [
   {
    "name": "דוגמה בסיסית",
    "code": "assert solve([2,1,2,4,3]) == [4,2,4,-1,-1]"
   },
   {
    "name": "סדרה עולה",
    "code": "assert solve([1,2,3]) == [2,3,-1]"
   },
   {
    "name": "מקרה קצה: ערכים שווים",
    "code": "assert solve([3,3]) == [-1,-1], 'נדרש גדול ממש'"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == []\nassert solve([7]) == [-1]"
   },
   {
    "name": "סדרה יורדת",
    "code": "assert solve([5,4,3]) == [-1,-1,-1]"
   },
   {
    "name": "קלט גדול",
    "code": "n = 5000\nbig = list(range(n))\nr = solve(big)\nassert r[0] == 1 and r[n-1] == -1 and len(r) == n\nassert solve(list(range(n, 0, -1))) == [-1] * n"
   }
  ]
 },
 {
  "id": 153,
  "num": 153,
  "level": 6,
  "title": "ממוצעים נעים עם deque",
  "diff": "hard",
  "points": 40,
  "tags": [
   "deque",
   "חלון הזזה",
   "תור"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums, k)</code> שמחזירה רשימה של הממוצעים של כל חלון רציף\nבגודל <code>k</code>, כל אחד מעוגל לשתי ספרות אחרי הנקודה (<code>round(x, 2)</code>).</p>\n<p>אם <code>k</code> אינו חוקי (קטן או שווה ל-0, או גדול מאורך הרשימה) — החזר רשימה ריקה.</p>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n)</code> בזמן — סכום מתגלגל, בלי לחשב מחדש את סכום\nכל חלון (<code>O(n*k)</code>).</p>\n<pre>solve([1,2,3,4], 2)     -&gt; [1.5, 2.5, 3.5]\nsolve([5,5,5], 3)       -&gt; [5.0]\nsolve([1,2], 5)         -&gt; []</pre>",
  "hint": "<code>deque</code> (תור דו-כיווני) מאפשר <code>append</code> מימין ו-<code>popleft</code> משמאל\nבזמן <code>O(1)</code>. החזק בו את החלון, ולצדו משתנה אחד עם הסכום הנוכחי:\nמוסיפים לסכום את הנכנס ומחסרים ממנו את היוצא.",
  "starter": "from collections import deque\n\ndef solve(nums, k):\n    # כתוב כאן\n    pass\n",
  "solution": "from collections import deque\n\ndef solve(nums, k):\n    if k <= 0 or k > len(nums):\n        return []\n    window = deque()\n    total = 0\n    out = []\n    for x in nums:\n        window.append(x)\n        total += x\n        if len(window) > k:\n            total -= window.popleft()   # האיבר שיצא מהחלון\n        if len(window) == k:\n            out.append(round(total / k, 2))\n    return out\n",
  "explanation": "<p>חישוב נאיבי עובר על כל חלון מחדש: <code>O(n*k)</code>. הרעיון של <b>סכום מתגלגל</b>\n(rolling sum) הוא שבין שני חלונות סמוכים משתנים בדיוק שני איברים — אחד נכנס ואחד יוצא —\nולכן אפשר לעדכן את הסכום בשתי פעולות אריתמטיות בלבד.</p>\n<p><code>deque</code> מתאים כאן כי צריך גישה לשני קצוות: <code>append</code> מימין ו-<code>popleft</code>\nמשמאל, שתיהן <code>O(1)</code>. ברשימה רגילה <code>pop(0)</code> היא <code>O(n)</code>, כי כל\nהאיברים מוזזים.</p>\n<p>סה\"כ: <code>O(n)</code> בזמן ו-<code>O(k)</code> בזיכרון. העיגול נועד למנוע ערכי נקודה צפה\nכמו <code>2.4000000000000004</code>.</p>",
  "tests": [
   {
    "name": "חלון של שניים",
    "code": "assert solve([1,2,3,4], 2) == [1.5, 2.5, 3.5]"
   },
   {
    "name": "חלון בגודל הרשימה",
    "code": "assert solve([5,5,5], 3) == [5.0]"
   },
   {
    "name": "מקרה קצה: k גדול מדי",
    "code": "assert solve([1,2], 5) == []"
   },
   {
    "name": "מקרה קצה: רשימה ריקה או k לא חוקי",
    "code": "assert solve([], 3) == []\nassert solve([1,2,3], 0) == []"
   },
   {
    "name": "ערכים שליליים",
    "code": "assert solve([-2,0,2,4], 2) == [-1.0, 1.0, 3.0]"
   },
   {
    "name": "קלט גדול",
    "code": "big = [i % 4 for i in range(8000)]\nr = solve(big, 4)\nassert len(r) == 7997\nassert r[0] == 1.5 and r[100] == 1.5"
   }
  ]
 },
 {
  "id": 154,
  "num": 154,
  "level": 6,
  "title": "מחלקת Stack",
  "diff": "hard",
  "points": 40,
  "tags": [
   "מחלקות",
   "מחסנית",
   "מבני נתונים"
  ],
  "desc": "<p>ממש מחלקה בשם <code>Stack</code> — מחסנית LIFO — עם הממשק הבא:</p>\n<ul>\n<li><code>push(item)</code> — דוחף פריט לראש המחסנית.</li>\n<li><code>pop()</code> — מסיר ומחזיר את הפריט שבראש. אם המחסנית ריקה — מעלה\n<code>IndexError</code> עם ההודעה <code>\"stack is empty\"</code>.</li>\n<li><code>peek()</code> — מחזיר את הפריט שבראש בלי להסיר אותו. על מחסנית ריקה — <code>IndexError</code>.</li>\n<li><code>is_empty()</code> — מחזיר <code>True</code>/<code>False</code>.</li>\n<li><code>__len__</code> — כך ש-<code>len(s)</code> מחזיר את מספר הפריטים.</li>\n</ul>\n<p><b>סיבוכיות נדרשת:</b> כל פעולה ב-<code>O(1)</code>.</p>\n<pre>s = Stack()\ns.push(1); s.push(2)\nlen(s)      -&gt; 2\ns.pop()     -&gt; 2\ns.peek()    -&gt; 1\ns.is_empty()-&gt; False</pre>",
  "hint": "רשימה של פייתון היא כבר מחסנית מצוינת: <code>append</code> ו-<code>pop()</code> בסוף\nהרשימה הן <code>O(1)</code>. כדי לזרוק שגיאה משתמשים ב-<code>raise IndexError(\"...\")</code>.",
  "starter": "class Stack:\n    def __init__(self):\n        # כתוב כאן\n        pass\n\n    def push(self, item):\n        pass\n\n    def pop(self):\n        pass\n\n    def peek(self):\n        pass\n\n    def is_empty(self):\n        pass\n\n    def __len__(self):\n        pass\n",
  "solution": "class Stack:\n    def __init__(self):\n        self._items = []          # הקצה הימני של הרשימה הוא ראש המחסנית\n\n    def push(self, item):\n        self._items.append(item)\n\n    def pop(self):\n        if not self._items:\n            raise IndexError(\"stack is empty\")\n        return self._items.pop()\n\n    def peek(self):\n        if not self._items:\n            raise IndexError(\"stack is empty\")\n        return self._items[-1]\n\n    def is_empty(self):\n        return len(self._items) == 0\n\n    def __len__(self):\n        return len(self._items)\n",
  "explanation": "<p>המחלקה עוטפת רשימה ומגבילה את הגישה אליה לממשק של מחסנית. זה היתרון של מבנה נתונים\nכמחלקה: המשתמש לא יכול \"לרמות\" ולגשת לאמצע, והמימוש הפנימי יכול להשתנות בלי לשבור אותו.</p>\n<p>בחירת הקצה חשובה לביצועים: <code>append</code> ו-<code>pop()</code> בסוף רשימה הן\n<code>O(1)</code> אמורטייז, בעוד <code>insert(0, x)</code> ו-<code>pop(0)</code> הן\n<code>O(n)</code> כי כל האיברים זזים.</p>\n<p><code>__len__</code> היא מתודת dunder: הגדרתה גורמת ל-<code>len(s)</code> לעבוד על האובייקט,\nוגם הופכת אובייקט ריק ל\"שקרי\" בהקשר בוליאני. שגיאה על מחסנית ריקה עדיפה על החזרת\n<code>None</code> — היא מונעת באגים שקטים.</p>",
  "tests": [
   {
    "name": "דחיפה ושליפה",
    "code": "s = Stack()\ns.push(1)\ns.push(2)\nassert len(s) == 2\nassert s.pop() == 2\nassert s.peek() == 1\nassert len(s) == 1"
   },
   {
    "name": "is_empty",
    "code": "s = Stack()\nassert s.is_empty() == True\ns.push('a')\nassert s.is_empty() == False\ns.pop()\nassert s.is_empty() == True"
   },
   {
    "name": "מקרה קצה: שליפה ממחסנית ריקה",
    "code": "s = Stack()\nraised = False\ntry:\n    s.pop()\nexcept IndexError:\n    raised = True\nassert raised == True, 'ציפינו ל-IndexError'"
   },
   {
    "name": "מקרה קצה: peek ממחסנית ריקה",
    "code": "s = Stack()\nraised = False\ntry:\n    s.peek()\nexcept IndexError:\n    raised = True\nassert raised == True, 'ציפינו ל-IndexError'"
   },
   {
    "name": "סדר LIFO מלא",
    "code": "s = Stack()\nfor x in [10,20,30]:\n    s.push(x)\nout = []\nwhile not s.is_empty():\n    out.append(s.pop())\nassert out == [30,20,10]"
   },
   {
    "name": "קלט גדול",
    "code": "s = Stack()\nfor i in range(5000):\n    s.push(i)\nassert len(s) == 5000\nassert s.peek() == 4999\ntotal = 0\nwhile not s.is_empty():\n    total += s.pop()\nassert total == 12497500"
   }
  ]
 },
 {
  "id": 155,
  "num": 155,
  "level": 6,
  "title": "מיזוג מרווחים חופפים",
  "diff": "hard",
  "points": 40,
  "tags": [
   "מיון",
   "מרווחים",
   "רשימות"
  ],
  "desc": "<p>נתונה רשימת מרווחים, כל אחד רשימה בת שני איברים <code>[start, end]</code>\n(מובטח <code>start &lt;= end</code>). כתוב פונקציה <code>solve(intervals)</code>\nשממזגת כל שני מרווחים חופפים או <b>נוגעים</b> ומחזירה את הרשימה הממוזגת,\nממוינת לפי נקודת ההתחלה.</p>\n<p><code>[1,3]</code> ו-<code>[3,5]</code> נוגעים ולכן מתמזגים ל-<code>[1,5]</code>.</p>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n log n)</code> — המיון הוא הרכיב היקר, המיזוג עצמו לינארי.</p>\n<pre>solve([[1,3],[2,6],[8,10],[15,18]])  -&gt; [[1,6],[8,10],[15,18]]\nsolve([[1,4],[4,5]])                 -&gt; [[1,5]]\nsolve([[1,4],[2,3]])                 -&gt; [[1,4]]</pre>",
  "hint": "אחרי מיון לפי נקודת ההתחלה, מספיק להשוות כל מרווח למרווח <b>האחרון</b> שנוסף לתוצאה:\nאו שהוא מתמזג איתו, או שהוא פותח מרווח חדש.",
  "starter": "def solve(intervals):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(intervals):\n    if not intervals:\n        return []\n    ordered = sorted(intervals, key=lambda iv: iv[0])\n    merged = [[ordered[0][0], ordered[0][1]]]   # עותק, כדי לא לשנות את הקלט\n    for start, end in ordered[1:]:\n        last = merged[-1]\n        if start <= last[1]:                    # חפיפה או נגיעה\n            if end > last[1]:\n                last[1] = end                   # הרחבת המרווח האחרון\n        else:\n            merged.append([start, end])\n    return merged\n",
  "explanation": "<p>המיון לפי <code>start</code> הוא מה שהופך את הבעיה לפשוטה: אחריו, כל מרווח יכול לחפוף\nרק את המרווח האחרון שנבנה בתוצאה. אין צורך להשוות כל זוג — זו הקפיצה מ-<code>O(n²)</code>\nל-<code>O(n log n)</code>.</p>\n<p>תנאי החפיפה הוא <code>start &lt;= last[1]</code>. בחפיפה מרחיבים את הקצה הימני ל-\n<code>max</code> של השניים — חשוב, כי מרווח יכול להיות מוכל לגמרי בקודמו\n(<code>[1,4]</code> ו-<code>[2,3]</code>) ואז אסור לקצר את הקצה.</p>\n<p>העתקת המרווח הראשון (<code>[a, b]</code> חדש) מונעת שינוי בטעות של רשימות הקלט — תופעת לוואי\nלא רצויה שקשה לאתר.</p>",
  "tests": [
   {
    "name": "מיזוג בסיסי",
    "code": "assert solve([[1,3],[2,6],[8,10],[15,18]]) == [[1,6],[8,10],[15,18]]"
   },
   {
    "name": "מרווחים נוגעים",
    "code": "assert solve([[1,4],[4,5]]) == [[1,5]]"
   },
   {
    "name": "מרווח מוכל",
    "code": "assert solve([[1,4],[2,3]]) == [[1,4]]"
   },
   {
    "name": "קלט לא ממוין",
    "code": "assert solve([[8,10],[1,3],[2,6]]) == [[1,6],[8,10]]"
   },
   {
    "name": "מקרה קצה: רשימה ריקה ומרווח יחיד",
    "code": "assert solve([]) == []\nassert solve([[5,5]]) == [[5,5]]"
   },
   {
    "name": "הקלט לא משתנה",
    "code": "data = [[1,3],[2,6]]\nassert solve(data) == [[1,6]]\nassert data == [[1,3],[2,6]], 'אסור לשנות את רשימות הקלט'"
   },
   {
    "name": "קלט גדול",
    "code": "big = [[i*3, i*3+1] for i in range(3000)]\nassert len(solve(big)) == 3000\nbig2 = [[i, i+2] for i in range(3000)]\nassert solve(big2) == [[0, 3001]]"
   }
  ]
 },
 {
  "id": 156,
  "num": 156,
  "level": 6,
  "title": "חלון בגודל משתנה: תת-מערך קצר ביותר בסכום ≥ target",
  "diff": "expert",
  "points": 50,
  "tags": [
   "חלון מחליק",
   "מערכים",
   "אופטימיזציה"
  ],
  "desc": "<p>נתונים רשימת מספרים <b>חיוביים</b> <code>nums</code> ומספר <code>target</code>. החזר את <b>האורך</b> של תת-המערך הרציף הקצר ביותר שסכומו גדול או שווה ל-<code>target</code>. אם אין תת-מערך כזה — החזר <code>0</code>.</p><p>הפעם גודל החלון <b>אינו קבוע</b>: הוא גדל כשהסכום קטן מדי, ומתכווץ כשהסכום מספיק. זה ההבדל מתרגיל 125, שבו הגודל היה נתון מראש.</p><p>נדרשת סיבוכיות <code>O(n)</code> — כל איבר נכנס לחלון פעם אחת ויוצא ממנו פעם אחת.</p><pre>solve([2, 3, 1, 2, 4, 3], 7)  -> 2      # [4, 3]\nsolve([1, 1, 1, 1], 7)        -> 0\nsolve([5], 5)                 -> 1</pre>",
  "hint": "<p>החזק שני מצביעים: <code>left</code> ו-<code>right</code>. הרחב את החלון ימינה וצבור לסכום. כל עוד הסכום מספיק — עדכן את המינימום ואז <b>כווץ</b> משמאל. שים לב שהמספרים חיוביים, ולכן כיווץ תמיד מקטין את הסכום.</p>",
  "starter": "def solve(nums, target):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums, target):\n    best = len(nums) + 1        # ערך שלא ניתן להשגה, משמש כאינסוף\n    total = 0\n    left = 0\n    for right in range(len(nums)):\n        total += nums[right]\n        # כל עוד החלון הנוכחי מספיק — נסה לכווץ אותו משמאל\n        while total >= target:\n            if right - left + 1 < best:\n                best = right - left + 1\n            total -= nums[left]\n            left += 1\n    return 0 if best == len(nums) + 1 else best",
  "explanation": "<p>הרעיון: חלון <b>מחליק בגודל משתנה</b>. המצביע <code>right</code> מרחיב את החלון ומוסיף לסכום, וברגע שהסכום מגיע ל-<code>target</code> אנחנו מנסים לכווץ משמאל כמה שאפשר — כי כל כיווץ עשוי לתת תשובה קצרה יותר.</p><p><b>למה זה <code>O(n)</code> ולא <code>O(n²)</code>?</b> הלולאה הפנימית נראית מסוכנת, אבל <code>left</code> רק גדל ולעולם לא חוזר אחורה. לכן סך כל הצעדים של <code>left</code> לאורך כל הריצה הוא לכל היותר <code>n</code>. כל איבר נכנס פעם אחת ויוצא פעם אחת — סה\"כ <code>2n</code> פעולות.</p><p><b>למה חשוב שהמספרים חיוביים?</b> רק כך מובטח שכיווץ החלון <b>מקטין</b> את הסכום. עם מספרים שליליים ההנחה נשברת, וצריך גישה אחרת (prefix sum עם מבנה עזר).</p><p>סיבוכיות מקום: <code>O(1)</code> — רק כמה משתנים.</p>",
  "tests": [
   {
    "name": "דוגמה מהשאלה",
    "code": "assert solve([2, 3, 1, 2, 4, 3], 7) == 2"
   },
   {
    "name": "אין תת-מערך מתאים",
    "code": "assert solve([1, 1, 1, 1], 7) == 0\nassert solve([], 5) == 0"
   },
   {
    "name": "איבר יחיד וכל המערך",
    "code": "assert solve([5], 5) == 1\nassert solve([1, 2, 3], 6) == 3"
   },
   {
    "name": "מקרי קצה נוספים",
    "code": "assert solve([1, 4, 4], 8) == 2\nassert solve([10, 1, 1], 10) == 1"
   },
   {
    "name": "קלט גדול",
    "code": "big = [1] * 4000 + [500]\nassert solve(big, 500) == 1\nassert solve([1]*3000, 30) == 30"
   }
  ]
 },
 {
  "id": 157,
  "num": 157,
  "level": 6,
  "title": "תת-מחרוזת ארוכה ביותר עם לכל היותר K תווים שונים",
  "diff": "expert",
  "points": 50,
  "tags": [
   "חלון מחליק",
   "מחרוזות",
   "מילונים"
  ],
  "desc": "<p>נתונות מחרוזת <code>s</code> ומספר שלם <code>k</code>. החזר את <b>האורך</b> של תת-המחרוזת הרציפה הארוכה ביותר שמכילה <b>לכל היותר <code>k</code> תווים שונים</b>.</p><p>זו הכללה של תרגיל 124: שם הותר תו שונה אחד מכל סוג (כלומר בלי חזרות כלל), וכאן מותרים עד <code>k</code> סוגים, כל אחד בכמה עותקים.</p><p>נדרשת סיבוכיות <code>O(n)</code>.</p><pre>solve(\"eceba\", 2)   -> 3      # \"ece\"\nsolve(\"aa\", 1)      -> 2\nsolve(\"abc\", 0)     -> 0</pre>",
  "hint": "<p>החזק מילון שסופר <b>כמה פעמים</b> מופיע כל תו בתוך החלון. כשמספר המפתחות במילון עולה על <code>k</code> — כווץ משמאל, והורד את הספירה. מפתח שהספירה שלו הגיעה ל-0 חייב להימחק מהמילון, אחרת הספירה תשקר.</p>",
  "starter": "def solve(s, k):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(s, k):\n    if k <= 0:\n        return 0\n    counts = {}                 # תו -> כמה פעמים הוא בחלון\n    best = 0\n    left = 0\n    for right in range(len(s)):\n        ch = s[right]\n        counts[ch] = counts.get(ch, 0) + 1\n        # יותר מדי תווים שונים — מכווצים משמאל עד שחוזרים למותר\n        while len(counts) > k:\n            out = s[left]\n            counts[out] -= 1\n            if counts[out] == 0:\n                del counts[out]     # חובה, אחרת len(counts) ימשיך לספור אותו\n            left += 1\n        if right - left + 1 > best:\n            best = right - left + 1\n    return best",
  "explanation": "<p>החלון מוגדר על ידי <b>מספר התווים השונים</b> שבתוכו, ולכן צריך מילון ספירות ולא רק סט: תו יוצא מהחלון רק כשהעותק <b>האחרון</b> שלו נדחק החוצה.</p><p><b>המלכודת המרכזית:</b> אם לא מוחקים מפתח שספירתו ירדה ל-0, <code>len(counts)</code> ימשיך לספור אותו והחלון יתכווץ יותר מדי — התשובה תצא קטנה מהנכונה. השורה <code>del counts[out]</code> היא הלב של התרגיל.</p><p><b>סיבוכיות:</b> זמן <code>O(n)</code> — כל תו נכנס ויוצא לכל היותר פעם אחת, ופעולות המילון הן <code>O(1)</code> בממוצע. מקום <code>O(min(n, k))</code> — המילון מחזיק לכל היותר <code>k+1</code> מפתחות.</p><p><code>k = 0</code> הוא מקרה קצה אמיתי: אין תת-מחרוזת חוקית מלבד הריקה, ולכן 0.</p>",
  "tests": [
   {
    "name": "דוגמאות מהשאלה",
    "code": "assert solve('eceba', 2) == 3\nassert solve('aa', 1) == 2"
   },
   {
    "name": "k אפס ומחרוזת ריקה",
    "code": "assert solve('abc', 0) == 0\nassert solve('', 3) == 0"
   },
   {
    "name": "k גדול מכל התווים",
    "code": "assert solve('abcdef', 10) == 6\nassert solve('aaaa', 5) == 4"
   },
   {
    "name": "מחיקת מפתח שהתאפס",
    "code": "assert solve('abaccc', 2) == 4\nassert solve('abcabcabc', 2) == 2"
   },
   {
    "name": "קלט גדול",
    "code": "big = 'abcd' * 1500\nassert solve(big, 2) == 2\nassert solve(big, 4) == 6000"
   }
  ]
 },
 {
  "id": 158,
  "num": 158,
  "level": 6,
  "title": "מחסנית עם מינימום ב-O(1)",
  "diff": "expert",
  "points": 50,
  "tags": [
   "מחלקות",
   "מחסנית",
   "מבני נתונים"
  ],
  "desc": "<p>ממש מחלקה <code>MinStack</code> — מחסנית שיודעת להחזיר את הערך המינימלי שבה\n<b>בזמן קבוע</b>:</p>\n<ul>\n<li><code>push(x)</code> — דוחף מספר.</li>\n<li><code>pop()</code> — מסיר ומחזיר את הערך שבראש. על מחסנית ריקה — <code>IndexError</code>.</li>\n<li><code>top()</code> — מחזיר את הערך שבראש בלי להסיר. על מחסנית ריקה — <code>IndexError</code>.</li>\n<li><code>get_min()</code> — מחזיר את הערך המינימלי במחסנית. על מחסנית ריקה — <code>IndexError</code>.</li>\n<li><code>__len__</code> — מספר הערכים.</li>\n</ul>\n<p><b>סיבוכיות נדרשת:</b> כל הפעולות ב-<code>O(1)</code>. מעבר על כל הערכים\nבכל קריאה ל-<code>get_min</code> (<code>O(n)</code>) אינו מספיק.</p>\n<pre>st = MinStack()\nst.push(3); st.push(1); st.push(2)\nst.get_min()  -&gt; 1\nst.pop()      -&gt; 2\nst.get_min()  -&gt; 1\nst.pop(); st.get_min()  -&gt; 3</pre>",
  "hint": "החזק מחסנית שנייה, \"מחסנית המינימומים\", שבראשה תמיד המינימום הנוכחי.\nבכל <code>push</code> דוחפים אליה את המינימום בין הערך החדש למינימום הקודם,\nובכל <code>pop</code> שולפים גם ממנה — כך שהיא תמיד באותו גובה.",
  "starter": "class MinStack:\n    def __init__(self):\n        # כתוב כאן\n        pass\n\n    def push(self, x):\n        pass\n\n    def pop(self):\n        pass\n\n    def top(self):\n        pass\n\n    def get_min(self):\n        pass\n\n    def __len__(self):\n        pass\n",
  "solution": "class MinStack:\n    def __init__(self):\n        self._data = []\n        self._mins = []      # בכל גובה: המינימום של כל מה שמתחת ועד כאן\n\n    def push(self, x):\n        self._data.append(x)\n        if self._mins and self._mins[-1] < x:\n            self._mins.append(self._mins[-1])\n        else:\n            self._mins.append(x)\n\n    def pop(self):\n        if not self._data:\n            raise IndexError(\"stack is empty\")\n        self._mins.pop()\n        return self._data.pop()\n\n    def top(self):\n        if not self._data:\n            raise IndexError(\"stack is empty\")\n        return self._data[-1]\n\n    def get_min(self):\n        if not self._mins:\n            raise IndexError(\"stack is empty\")\n        return self._mins[-1]\n\n    def __len__(self):\n        return len(self._data)\n",
  "explanation": "<p>הבעיה: מינימום הוא תכונה של <b>כל</b> המחסנית, ואחרי <code>pop</code> הוא עלול להשתנות.\nחישוב מחדש עולה <code>O(n)</code>.</p>\n<p>הפתרון הוא לשמור היסטוריה במקום לחשב: מחסנית שנייה שבמקום <code>i</code> שלה נמצא\nהמינימום של <code>data[0..i]</code>. מכיוון ששתי המחסניות עולות ויורדות יחד, אחרי כל\n<code>pop</code> ראש <code>_mins</code> שוב מתאר בדיוק את המצב הנוכחי — בלי שום חישוב.</p>\n<p>כל פעולה מבצעת מספר קבוע של <code>append</code>/<code>pop</code>, ולכן <code>O(1)</code>\nבזמן. המחיר הוא <code>O(n)</code> זיכרון נוסף — עסקה קלאסית של זיכרון תמורת זמן.</p>\n<p>מכיוון ש-<code>_mins</code> תמיד באותו גובה כמו <code>_data</code>, ערכים כפולים\nמטופלים מאליהם: כל <code>push</code> דוחף ערך גם למחסנית המינימומים וכל <code>pop</code>\nשולף ממנה. בגרסה החסכונית בזיכרון, שדוחפת ל-<code>_mins</code> רק כשהערך קטן או שווה\nלמינימום הנוכחי, ההשוואה חייבת להיות <code>&lt;=</code> ולא <code>&lt;</code> — אחרת\nמינימום שחוזר פעמיים יישלף מוקדם מדי.</p>",
  "tests": [
   {
    "name": "רצף פעולות בסיסי",
    "code": "st = MinStack()\nst.push(3)\nst.push(1)\nst.push(2)\nassert st.get_min() == 1\nassert st.pop() == 2\nassert st.get_min() == 1\nassert st.pop() == 1\nassert st.get_min() == 3"
   },
   {
    "name": "top ו-len",
    "code": "st = MinStack()\nst.push(5)\nassert st.top() == 5 and len(st) == 1\nst.push(-2)\nassert st.top() == -2 and st.get_min() == -2 and len(st) == 2"
   },
   {
    "name": "מקרה קצה: מחסנית ריקה",
    "code": "st = MinStack()\nraised = 0\ntry:\n    st.get_min()\nexcept IndexError:\n    raised += 1\ntry:\n    st.pop()\nexcept IndexError:\n    raised += 1\ntry:\n    st.top()\nexcept IndexError:\n    raised += 1\nassert raised == 3, 'שלוש הפעולות צריכות לזרוק IndexError'"
   },
   {
    "name": "מקרה קצה: מינימומים כפולים",
    "code": "st = MinStack()\nst.push(1)\nst.push(1)\nst.push(2)\nassert st.get_min() == 1\nst.pop()\nst.pop()\nassert st.get_min() == 1, 'ערך כפול חייב להישמר פעמיים'"
   },
   {
    "name": "מינימום יורד ועולה",
    "code": "st = MinStack()\nfor x in [5,4,3,4,5]:\n    st.push(x)\nassert st.get_min() == 3\nst.pop()\nst.pop()\nassert st.get_min() == 3\nst.pop()\nassert st.get_min() == 4"
   },
   {
    "name": "קלט גדול",
    "code": "st = MinStack()\nfor i in range(4000, 0, -1):\n    st.push(i)\nassert st.get_min() == 1 and len(st) == 4000\nfor i in range(3999):\n    st.pop()\nassert st.get_min() == 4000 and len(st) == 1"
   }
  ]
 },
 {
  "id": 159,
  "num": 159,
  "level": 6,
  "title": "מקסימום בחלון הזזה",
  "diff": "expert",
  "points": 50,
  "tags": [
   "deque",
   "חלון הזזה",
   "מונוטוני"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums, k)</code> שמחזירה רשימה של הערך המקסימלי בכל חלון רציף\nבגודל <code>k</code>.</p>\n<p>אם <code>k</code> אינו חוקי (קטן או שווה ל-0 או גדול מאורך הרשימה) — החזר רשימה ריקה.</p>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n)</code> בזמן — deque מונוטוני. פתרון של\n<code>max</code> לכל חלון הוא <code>O(n*k)</code> ואינו מספיק.</p>\n<pre>solve([1,3,-1,-3,5,3,6,7], 3)  -&gt; [3,3,5,5,6,7]\nsolve([9,8,7], 2)              -&gt; [9,8]\nsolve([1,2], 5)                -&gt; []</pre>",
  "hint": "החזק ב-deque <b>אינדקסים</b> שערכיהם יורדים. איבר חדש \"מוחק\" מהזנב כל מי שקטן או שווה לו —\nהוא לעולם לא יוכל להיות מקסימום כל עוד החדש בחלון. מהראש מסירים אינדקסים שיצאו מהחלון.",
  "starter": "from collections import deque\n\ndef solve(nums, k):\n    # כתוב כאן\n    pass\n",
  "solution": "from collections import deque\n\ndef solve(nums, k):\n    if k <= 0 or k > len(nums):\n        return []\n    dq = deque()      # אינדקסים, ערכיהם בסדר יורד\n    out = []\n    for i, x in enumerate(nums):\n        while dq and nums[dq[-1]] <= x:\n            dq.pop()                 # קטנים מהחדש — כבר לא רלוונטיים\n        dq.append(i)\n        if dq[0] <= i - k:\n            dq.popleft()             # יצא מהחלון\n        if i >= k - 1:\n            out.append(nums[dq[0]])\n    return out\n",
  "explanation": "<p>המבנה הנכון כאן הוא <b>deque מונוטוני</b>: תור דו-כיווני שמחזיק אינדקסים שערכיהם יורדים.\nהראש מחזיק תמיד את האינדקס של המקסימום בחלון הנוכחי.</p>\n<p>שתי פעולות שומרות על התכונה הזו. ראשית, כשמגיע ערך <code>x</code>, כל אינדקס בזנב שערכו קטן\nאו שווה ל-<code>x</code> נזרק — הוא ישן יותר וגם קטן יותר, ולכן לעולם לא יהיה מקסימום כל עוד\n<code>x</code> בפנים. שנית, אם אינדקס הראש כבר יצא מגבולות החלון, מסירים אותו משמאל.</p>\n<p>כאן בדיוק צריך <code>deque</code> ולא רשימה או מחסנית: נדרשות הסרות משני הקצוות ב-<code>O(1)</code>.\nכל אינדקס נכנס פעם אחת ויוצא לכל היותר פעם אחת, ולכן סך הזמן הוא <code>O(n)</code>\nוהזיכרון <code>O(k)</code>.</p>",
  "tests": [
   {
    "name": "דוגמה קלאסית",
    "code": "assert solve([1,3,-1,-3,5,3,6,7], 3) == [3,3,5,5,6,7]"
   },
   {
    "name": "סדרה יורדת",
    "code": "assert solve([9,8,7], 2) == [9,8]"
   },
   {
    "name": "מקרה קצה: k לא חוקי",
    "code": "assert solve([1,2], 5) == []\nassert solve([1,2], 0) == []\nassert solve([], 3) == []"
   },
   {
    "name": "מקרה קצה: k שווה ל-1",
    "code": "assert solve([4,2,7], 1) == [4,2,7]"
   },
   {
    "name": "ערכים שווים",
    "code": "assert solve([2,2,2,2], 2) == [2,2,2]"
   },
   {
    "name": "חלון בגודל הרשימה",
    "code": "assert solve([1,5,3], 3) == [5]"
   },
   {
    "name": "קלט גדול",
    "code": "n = 8000\nbig = [(i * 7) % 1000 for i in range(n)]\nr = solve(big, 50)\nassert len(r) == n - 49\nassert r[0] == max(big[0:50])\nassert r[100] == max(big[100:150])\nassert solve(list(range(n)), 3)[0] == 2"
   }
  ]
 },
 {
  "id": 160,
  "num": 160,
  "level": 6,
  "title": "תור מעגלי בקיבולת קבועה",
  "diff": "expert",
  "points": 50,
  "tags": [
   "מחלקות",
   "תור",
   "מבני נתונים"
  ],
  "desc": "<p>ממש מחלקה <code>CircularQueue</code> — תור FIFO מעל מערך בגודל קבוע (ring buffer):</p>\n<ul>\n<li><code>__init__(capacity)</code> — יוצר תור ריק בקיבולת נתונה.</li>\n<li><code>enqueue(x)</code> — מוסיף לסוף. מחזיר <code>True</code> בהצלחה,\nו-<code>False</code> אם התור מלא (בלי לזרוק שגיאה).</li>\n<li><code>dequeue()</code> — מסיר ומחזיר את הראשון. על תור ריק — <code>IndexError</code>.</li>\n<li><code>front()</code> — מחזיר את הראשון בלי להסיר. על תור ריק — <code>IndexError</code>.</li>\n<li><code>is_full()</code>, <code>is_empty()</code> — בוליאניים.</li>\n<li><code>__len__</code> — מספר האיברים בתור.</li>\n</ul>\n<p><b>סיבוכיות נדרשת:</b> כל פעולה ב-<code>O(1)</code>, וזיכרון קבוע <code>O(capacity)</code> —\nבלי הזזת איברים ובלי הגדלת רשימות.</p>\n<pre>q = CircularQueue(2)\nq.enqueue(1)  -&gt; True\nq.enqueue(2)  -&gt; True\nq.enqueue(3)  -&gt; False   (מלא)\nq.dequeue()   -&gt; 1\nq.enqueue(3)  -&gt; True    (המקום התפנה ונעשה בו שימוש חוזר)</pre>",
  "hint": "החזק רשימה קבועה באורך <code>capacity</code>, אינדקס ראש, ומונה איברים.\nמיקום הכניסה הבא הוא <code>(head + count) % capacity</code> — האופרטור <code>%</code>\nהוא שמחזיר אותך לתחילת המערך.",
  "starter": "class CircularQueue:\n    def __init__(self, capacity):\n        # כתוב כאן\n        pass\n\n    def enqueue(self, x):\n        pass\n\n    def dequeue(self):\n        pass\n\n    def front(self):\n        pass\n\n    def is_full(self):\n        pass\n\n    def is_empty(self):\n        pass\n\n    def __len__(self):\n        pass\n",
  "solution": "class CircularQueue:\n    def __init__(self, capacity):\n        self._cap = capacity\n        self._buf = [None] * capacity\n        self._head = 0      # מיקום האיבר הראשון\n        self._count = 0     # כמה איברים בפועל\n\n    def enqueue(self, x):\n        if self._count == self._cap:\n            return False\n        tail = (self._head + self._count) % self._cap   # גלישה מעגלית\n        self._buf[tail] = x\n        self._count += 1\n        return True\n\n    def dequeue(self):\n        if self._count == 0:\n            raise IndexError(\"queue is empty\")\n        x = self._buf[self._head]\n        self._buf[self._head] = None\n        self._head = (self._head + 1) % self._cap\n        self._count -= 1\n        return x\n\n    def front(self):\n        if self._count == 0:\n            raise IndexError(\"queue is empty\")\n        return self._buf[self._head]\n\n    def is_full(self):\n        return self._count == self._cap\n\n    def is_empty(self):\n        return self._count == 0\n\n    def __len__(self):\n        return self._count\n",
  "explanation": "<p>מימוש תור מעל רשימה עם <code>pop(0)</code> עולה <code>O(n)</code> לכל הוצאה, כי כל האיברים\nמוזזים שמאלה. הפתרון הוא לא להזיז נתונים אלא להזיז <b>מצביע</b>.</p>\n<p>בתור מעגלי הרשימה מדומה כטבעת: אחרי המקום האחרון חוזרים למקום הראשון בעזרת\n<code>% capacity</code>. שני שדות מספיקים לתיאור המצב — <code>head</code> (איפה הראשון)\nו-<code>count</code> (כמה יש). מיקום הכניסה נגזר מהם: <code>(head + count) % cap</code>.</p>\n<p>שמירת <code>count</code> ולא רק שני מצביעים פותרת את העמימות הידועה בין \"תור ריק\" ל\"תור מלא\",\nשבשניהם הראש והזנב מצביעים לאותו מקום.</p>\n<p>כל הפעולות הן חשבון פשוט על שני מספרים: <code>O(1)</code> זמן, והזיכרון קבוע לחלוטין —\nבדיוק מה שנדרש במערכות שבהן אסור להקצות זיכרון דינמי.</p>",
  "tests": [
   {
    "name": "מילוי, גלישה ושימוש חוזר",
    "code": "q = CircularQueue(2)\nassert q.enqueue(1) == True\nassert q.enqueue(2) == True\nassert q.enqueue(3) == False, 'התור מלא'\nassert q.dequeue() == 1\nassert q.enqueue(3) == True\nassert q.dequeue() == 2\nassert q.dequeue() == 3"
   },
   {
    "name": "front ו-len",
    "code": "q = CircularQueue(3)\nq.enqueue('a')\nq.enqueue('b')\nassert q.front() == 'a' and len(q) == 2\nq.dequeue()\nassert q.front() == 'b' and len(q) == 1"
   },
   {
    "name": "is_full ו-is_empty",
    "code": "q = CircularQueue(1)\nassert q.is_empty() == True and q.is_full() == False\nq.enqueue(9)\nassert q.is_empty() == False and q.is_full() == True"
   },
   {
    "name": "מקרה קצה: פעולות על תור ריק",
    "code": "q = CircularQueue(2)\nraised = 0\ntry:\n    q.dequeue()\nexcept IndexError:\n    raised += 1\ntry:\n    q.front()\nexcept IndexError:\n    raised += 1\nassert raised == 2, 'ציפינו לשתי שגיאות IndexError'"
   },
   {
    "name": "מקרה קצה: סיבובים מרובים",
    "code": "q = CircularQueue(3)\nout = []\nfor i in range(10):\n    q.enqueue(i)\n    out.append(q.dequeue())\nassert out == list(range(10))\nassert q.is_empty() == True"
   },
   {
    "name": "קלט גדול",
    "code": "q = CircularQueue(100)\nfor i in range(100):\n    assert q.enqueue(i) == True\nassert q.enqueue(999) == False\ntotal = 0\nfor i in range(5000):\n    total += q.dequeue()\n    q.enqueue(i)\nassert len(q) == 100\nassert total == 12007500"
   }
  ]
 },
 {
  "id": 161,
  "num": 161,
  "level": 6,
  "title": "תור משתי מחסניות",
  "diff": "expert",
  "points": 50,
  "tags": [
   "מחלקות",
   "תור",
   "מחסנית"
  ],
  "desc": "<p>ממש מחלקה <code>MyQueue</code> — תור FIFO שמימושו הפנימי מותר להשתמש\n<b>רק בשתי רשימות המשמשות כמחסניות</b> (<code>append</code> ו-<code>pop()</code> מהסוף בלבד;\nאסור <code>pop(0)</code> או <code>insert(0, ...)</code>).</p>\n<ul>\n<li><code>enqueue(x)</code> — מוסיף לסוף התור.</li>\n<li><code>dequeue()</code> — מסיר ומחזיר את הראשון. על תור ריק — <code>IndexError</code>.</li>\n<li><code>peek()</code> — מחזיר את הראשון בלי להסיר. על תור ריק — <code>IndexError</code>.</li>\n<li><code>__len__</code> — מספר האיברים.</li>\n</ul>\n<p><b>סיבוכיות נדרשת:</b> <code>enqueue</code> ב-<code>O(1)</code>, ו-<code>dequeue</code>\nב-<code>O(1)</code> <b>אמורטייז</b> — כלומר <code>n</code> פעולות עולות יחד <code>O(n)</code>,\nגם אם פעולה בודדת עלולה לעלות יותר.</p>\n<pre>q = MyQueue()\nq.enqueue(1); q.enqueue(2)\nq.peek()     -&gt; 1\nq.dequeue()  -&gt; 1\nq.enqueue(3)\nq.dequeue()  -&gt; 2</pre>",
  "hint": "מחסנית אחת קולטת כניסות, השנייה משרתת יציאות. שפוך את הראשונה לתוך השנייה\n<b>רק כאשר השנייה ריקה</b> — ההיפוך הכפול מחזיר את הסדר המקורי.",
  "starter": "class MyQueue:\n    def __init__(self):\n        # כתוב כאן\n        pass\n\n    def enqueue(self, x):\n        pass\n\n    def dequeue(self):\n        pass\n\n    def peek(self):\n        pass\n\n    def __len__(self):\n        pass\n",
  "solution": "class MyQueue:\n    def __init__(self):\n        self._in = []     # מחסנית כניסה\n        self._out = []    # מחסנית יציאה (הסדר בה כבר הפוך = סדר התור)\n\n    def _shift(self):\n        # מעבירים רק כשמחסנית היציאה ריקה — אחרת הסדר יישבר\n        if not self._out:\n            while self._in:\n                self._out.append(self._in.pop())\n\n    def enqueue(self, x):\n        self._in.append(x)\n\n    def dequeue(self):\n        self._shift()\n        if not self._out:\n            raise IndexError(\"queue is empty\")\n        return self._out.pop()\n\n    def peek(self):\n        self._shift()\n        if not self._out:\n            raise IndexError(\"queue is empty\")\n        return self._out[-1]\n\n    def __len__(self):\n        return len(self._in) + len(self._out)\n",
  "explanation": "<p>מחסנית הופכת סדר. אם שופכים מחסנית אחת לתוך שנייה, הסדר מתהפך פעם נוספת — כלומר חוזר\nלהיות הסדר המקורי. זו כל התחבולה: <code>_in</code> שומרת את האיברים בסדר הכניסה,\nובעת ההעברה ל-<code>_out</code> הם מתהפכים, כך שראש <code>_out</code> הוא האיבר הוותיק ביותר.</p>\n<p>התנאי <b>\"רק כשמחסנית היציאה ריקה\"</b> הוא לב העניין. אילו העברנו בכל פעם, איברים חדשים\nהיו נדחפים מעל ישנים והסדר היה נשבר; וגם הסיבוכיות הייתה מתקלקלת.</p>\n<p>ניתוח אמורטייז: כל איבר עובר לכל היותר פעם אחת מ-<code>_in</code> ל-<code>_out</code>,\nכלומר משתתף לכל היותר בארבע פעולות מחסנית בכל חייו. לכן <code>n</code> פעולות עולות\n<code>O(n)</code> — <code>O(1)</code> אמורטייז לפעולה, אף שקריאה בודדת ל-<code>dequeue</code>\nעלולה להעביר איברים רבים בבת אחת.</p>",
  "tests": [
   {
    "name": "סדר FIFO",
    "code": "q = MyQueue()\nq.enqueue(1)\nq.enqueue(2)\nassert q.peek() == 1\nassert q.dequeue() == 1\nq.enqueue(3)\nassert q.dequeue() == 2\nassert q.dequeue() == 3"
   },
   {
    "name": "אורך התור",
    "code": "q = MyQueue()\nassert len(q) == 0\nq.enqueue('a')\nq.enqueue('b')\nassert len(q) == 2\nq.dequeue()\nassert len(q) == 1"
   },
   {
    "name": "מקרה קצה: תור ריק",
    "code": "q = MyQueue()\nraised = 0\ntry:\n    q.dequeue()\nexcept IndexError:\n    raised += 1\ntry:\n    q.peek()\nexcept IndexError:\n    raised += 1\nassert raised == 2, 'ציפינו לשתי שגיאות IndexError'"
   },
   {
    "name": "מקרה קצה: כניסות אחרי ריקון",
    "code": "q = MyQueue()\nq.enqueue(1)\nassert q.dequeue() == 1\nassert len(q) == 0\nq.enqueue(2)\nq.enqueue(3)\nassert q.dequeue() == 2 and q.dequeue() == 3"
   },
   {
    "name": "שילוב פעולות",
    "code": "q = MyQueue()\nout = []\nfor i in range(5):\n    q.enqueue(i)\nout.append(q.dequeue())\nq.enqueue(99)\nwhile len(q) > 0:\n    out.append(q.dequeue())\nassert out == [0,1,2,3,4,99]"
   },
   {
    "name": "קלט גדול",
    "code": "q = MyQueue()\nfor i in range(5000):\n    q.enqueue(i)\ntotal = 0\nfor i in range(5000):\n    total += q.dequeue()\nassert total == 12497500 and len(q) == 0"
   }
  ]
 },
 {
  "id": 162,
  "num": 162,
  "level": 6,
  "title": "רשימה מקושרת",
  "diff": "expert",
  "points": 50,
  "tags": [
   "מחלקות",
   "רשימה מקושרת",
   "מבני נתונים"
  ],
  "desc": "<p>ממש רשימה מקושרת חד-כיוונית. מחלקת <code>Node</code> נתונה לך ב-starter\n(שדות <code>value</code> ו-<code>next</code>). ממש את <code>LinkedList</code>:</p>\n<ul>\n<li><code>append(value)</code> — מוסיף לסוף ב-<code>O(1)</code> (החזק מצביע לזנב).</li>\n<li><code>push_front(value)</code> — מוסיף לראש ב-<code>O(1)</code>.</li>\n<li><code>to_list()</code> — מחזיר רשימת פייתון של הערכים לפי הסדר.</li>\n<li><code>find(value)</code> — מחזיר את האינדקס של ההופעה הראשונה, או <code>-1</code>.</li>\n<li><code>reverse()</code> — הופך את הרשימה <b>במקום</b>, ב-<code>O(n)</code> זמן\nו-<code>O(1)</code> זיכרון נוסף.</li>\n<li><code>__len__</code> — מספר האיברים ב-<code>O(1)</code>.</li>\n</ul>\n<p><b>סיבוכיות נדרשת:</b> <code>append</code>, <code>push_front</code> ו-<code>__len__</code>\nב-<code>O(1)</code>; <code>to_list</code>, <code>find</code> ו-<code>reverse</code> ב-<code>O(n)</code>,\nוההיפוך ב-<code>O(1)</code> זיכרון נוסף.</p>\n<pre>ll = LinkedList()\nll.append(1); ll.append(2); ll.push_front(0)\nll.to_list()  -&gt; [0, 1, 2]\nll.find(2)    -&gt; 2\nll.reverse(); ll.to_list()  -&gt; [2, 1, 0]</pre>",
  "hint": "ההיפוך במקום נעשה עם שלושה מצביעים: הקודם, הנוכחי והבא. בכל צעד מפנים את\n<code>next</code> של הנוכחי אחורה — ואל תשכח שהראש והזנב מתחלפים בסוף.",
  "starter": "class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\n\nclass LinkedList:\n    def __init__(self):\n        # כתוב כאן\n        pass\n\n    def append(self, value):\n        pass\n\n    def push_front(self, value):\n        pass\n\n    def to_list(self):\n        pass\n\n    def find(self, value):\n        pass\n\n    def reverse(self):\n        pass\n\n    def __len__(self):\n        pass\n",
  "solution": "class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\n\nclass LinkedList:\n    def __init__(self):\n        self.head = None\n        self.tail = None\n        self._size = 0\n\n    def append(self, value):\n        node = Node(value)\n        if self.tail is None:\n            self.head = node\n            self.tail = node\n        else:\n            self.tail.next = node\n            self.tail = node\n        self._size += 1\n\n    def push_front(self, value):\n        node = Node(value)\n        node.next = self.head\n        self.head = node\n        if self.tail is None:\n            self.tail = node\n        self._size += 1\n\n    def to_list(self):\n        out = []\n        cur = self.head\n        while cur is not None:\n            out.append(cur.value)\n            cur = cur.next\n        return out\n\n    def find(self, value):\n        cur = self.head\n        i = 0\n        while cur is not None:\n            if cur.value == value:\n                return i\n            cur = cur.next\n            i += 1\n        return -1\n\n    def reverse(self):\n        prev = None\n        cur = self.head\n        self.tail = self.head          # הראש הישן יהיה הזנב החדש\n        while cur is not None:\n            nxt = cur.next             # שומרים לפני שמנתקים\n            cur.next = prev            # הפניית החץ אחורה\n            prev = cur\n            cur = nxt\n        self.head = prev\n        return None\n\n    def __len__(self):\n        return self._size\n",
  "explanation": "<p>רשימה מקושרת בנויה מצמתים שכל אחד מחזיק ערך ומצביע לבא אחריו. שמירת <code>tail</code>\nהיא מה שהופכת את <code>append</code> ל-<code>O(1)</code> במקום <code>O(n)</code> — בלעדיה\nהיינו נדרשים לסרוק עד הסוף בכל הוספה. באותה רוח, <code>_size</code> נשמר כשדה כדי ש-\n<code>len</code> יהיה <code>O(1)</code>.</p>\n<p>ההיפוך במקום הוא התבנית הקלאסית של שלושה מצביעים: לפני שמשנים את <code>cur.next</code>\nחייבים לשמור את הצומת הבא ב-<code>nxt</code>, אחרת שארית הרשימה \"אובדת\". בכל צעד החץ\nמופנה אחורה, ובסוף <code>prev</code> מצביע על הצומת האחרון שעובד — הראש החדש.</p>\n<p>שים לב לעדכון <code>tail = head</code> <b>לפני</b> הלולאה: אחרי ההיפוך הראש הישן הופך\nלזנב. שכחה של זה היא באג נפוץ שמתגלה רק ב-<code>append</code> הבא.</p>\n<p><code>reverse</code> עובר על כל צומת פעם אחת ומשתמש בשלושה משתנים בלבד:\n<code>O(n)</code> זמן, <code>O(1)</code> זיכרון נוסף.</p>",
  "tests": [
   {
    "name": "הוספות ובנייה",
    "code": "ll = LinkedList()\nll.append(1)\nll.append(2)\nll.push_front(0)\nassert ll.to_list() == [0,1,2]\nassert len(ll) == 3"
   },
   {
    "name": "חיפוש",
    "code": "ll = LinkedList()\nfor v in ['a','b','a']:\n    ll.append(v)\nassert ll.find('a') == 0\nassert ll.find('b') == 1\nassert ll.find('z') == -1"
   },
   {
    "name": "היפוך",
    "code": "ll = LinkedList()\nfor v in [1,2,3]:\n    ll.append(v)\nll.reverse()\nassert ll.to_list() == [3,2,1]\nassert len(ll) == 3"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "ll = LinkedList()\nassert ll.to_list() == []\nassert len(ll) == 0\nassert ll.find(1) == -1\nll.reverse()\nassert ll.to_list() == []"
   },
   {
    "name": "מקרה קצה: הזנב אחרי היפוך",
    "code": "ll = LinkedList()\nll.append(1)\nll.append(2)\nll.reverse()\nll.append(9)\nassert ll.to_list() == [2,1,9], 'הזנב חייב להתעדכן בהיפוך'\nassert len(ll) == 3"
   },
   {
    "name": "איבר בודד",
    "code": "ll = LinkedList()\nll.push_front(7)\nll.reverse()\nassert ll.to_list() == [7]\nll.append(8)\nassert ll.to_list() == [7,8]"
   },
   {
    "name": "קלט גדול",
    "code": "ll = LinkedList()\nfor i in range(3000):\n    ll.append(i)\nassert len(ll) == 3000\nassert ll.find(2999) == 2999\nll.reverse()\nlst = ll.to_list()\nassert lst[0] == 2999 and lst[2999] == 0 and len(lst) == 3000"
   }
  ]
 },
 {
  "id": 163,
  "num": 163,
  "level": 6,
  "title": "מטמון LRU",
  "diff": "expert",
  "points": 50,
  "tags": [
   "מחלקות",
   "מילונים",
   "מטמון"
  ],
  "desc": "<p>ממש מחלקה <code>LRUCache</code> — מטמון בקיבולת קבועה שמפנה תמיד את הפריט\n<b>שלא נעשה בו שימוש הכי הרבה זמן</b> (Least Recently Used):</p>\n<ul>\n<li><code>__init__(capacity)</code> — קיבולת חיובית.</li>\n<li><code>get(key)</code> — מחזיר את הערך ומסמן את המפתח כ\"נצפה עכשיו\".\nאם המפתח לא קיים — מחזיר <code>-1</code>.</li>\n<li><code>put(key, value)</code> — מכניס או מעדכן, ומסמן כ\"נצפה עכשיו\".\nאם חורגים מהקיבולת — מפנים את הפריט הוותיק ביותר בשימוש.</li>\n<li><code>keys()</code> — מחזיר רשימת מפתחות מהוותיק בשימוש ועד החדש ביותר.</li>\n<li><code>__len__</code> — מספר הפריטים במטמון.</li>\n</ul>\n<p><b>סיבוכיות נדרשת:</b> <code>get</code> ו-<code>put</code> ב-<code>O(1)</code> בממוצע.</p>\n<pre>c = LRUCache(2)\nc.put(1,1); c.put(2,2)\nc.get(1)   -&gt; 1        (עכשיו 2 הוא הוותיק)\nc.put(3,3)             (2 מפונה)\nc.get(2)   -&gt; -1\nc.keys()   -&gt; [1, 3]</pre>",
  "hint": "מילון בפייתון 3.7 ומעלה שומר על סדר ההכנסה. לכן אפשר לנצל אותו כתור:\n<code>next(iter(d))</code> נותן את המפתח שהוכנס ראשון, וכדי \"לרענן\" מפתח מוחקים אותו\nומכניסים מחדש — כך הוא עובר לסוף.",
  "starter": "class LRUCache:\n    def __init__(self, capacity):\n        # כתוב כאן\n        pass\n\n    def get(self, key):\n        pass\n\n    def put(self, key, value):\n        pass\n\n    def keys(self):\n        pass\n\n    def __len__(self):\n        pass\n",
  "solution": "class LRUCache:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.data = {}          # מילון רגיל — שומר על סדר ההכנסה\n\n    def _touch(self, key):\n        value = self.data.pop(key)\n        self.data[key] = value  # הכנסה מחדש מעבירה לסוף (= החדש ביותר)\n        return value\n\n    def get(self, key):\n        if key not in self.data:\n            return -1\n        return self._touch(key)\n\n    def put(self, key, value):\n        if key in self.data:\n            del self.data[key]\n        elif len(self.data) >= self.capacity:\n            oldest = next(iter(self.data))   # המפתח הוותיק ביותר בשימוש\n            del self.data[oldest]\n        self.data[key] = value\n\n    def keys(self):\n        return list(self.data.keys())\n\n    def __len__(self):\n        return len(self.data)\n",
  "explanation": "<p>מטמון LRU דורש שני דברים בו-זמנית: חיפוש מהיר לפי מפתח, וידיעה מי \"הישן ביותר בשימוש\".\nמילון פייתון נותן את שניהם: הוא hash map (חיפוש <code>O(1)</code> בממוצע) ומאז גרסה 3.7\nהוא גם <b>שומר על סדר ההכנסה</b> — כך שהמפתח הראשון באיטרציה הוא הוותיק ביותר.</p>\n<p>הפעולה המרכזית היא <b>רענון</b>: מחיקה והכנסה מחדש מעבירות את המפתח לסוף הסדר.\nזה קורה גם ב-<code>get</code> וגם ב-<code>put</code> — טעות נפוצה היא לרענן רק בכתיבה,\nואז קריאה חוזרת אינה מגנה על הפריט מפינוי.</p>\n<p><code>next(iter(self.data))</code> שולף את המפתח הראשון בסדר, כלומר את זה שלא נגעו בו\nהכי הרבה זמן, בלי לבנות רשימה של כל המפתחות. חשוב לבדוק תחילה אם המפתח כבר קיים:\nעדכון ערך קיים אינו אמור לפנות דבר.</p>\n<p>כל הפעולות — חיפוש, מחיקה והכנסה — הן <code>O(1)</code> בממוצע, ולכן גם\n<code>get</code> וגם <code>put</code> הן <code>O(1)</code>. מימוש \"אמיתי\" בשפות אחרות\nמשלב hash map עם רשימה מקושרת דו-כיוונית; בפייתון <code>OrderedDict</code> בנוי בדיוק כך,\nוהמילון הרגיל משיג את אותה תוצאה בעזרת טבלת רשומות בסדר ההכנסה.</p>",
  "tests": [
   {
    "name": "פינוי בסיסי",
    "code": "c = LRUCache(2)\nc.put(1,1)\nc.put(2,2)\nassert c.get(1) == 1\nc.put(3,3)\nassert c.get(2) == -1, '2 היה הוותיק ולכן פונה'\nassert c.keys() == [1,3]"
   },
   {
    "name": "קריאה מרעננת",
    "code": "c = LRUCache(2)\nc.put('a',1)\nc.put('b',2)\nc.get('a')\nc.put('c',3)\nassert c.get('b') == -1\nassert c.get('a') == 1"
   },
   {
    "name": "עדכון ערך קיים",
    "code": "c = LRUCache(2)\nc.put(1,1)\nc.put(2,2)\nc.put(1,10)\nassert len(c) == 2\nassert c.get(1) == 10\nassert c.keys() == [2,1]"
   },
   {
    "name": "מקרה קצה: קיבולת 1",
    "code": "c = LRUCache(1)\nc.put(1,1)\nc.put(2,2)\nassert c.get(1) == -1\nassert c.get(2) == 2\nassert len(c) == 1"
   },
   {
    "name": "מקרה קצה: מטמון ריק",
    "code": "c = LRUCache(3)\nassert c.get('x') == -1\nassert c.keys() == []\nassert len(c) == 0"
   },
   {
    "name": "קלט גדול",
    "code": "c = LRUCache(100)\nfor i in range(5000):\n    c.put(i, i * 2)\nassert len(c) == 100\nassert c.get(4999) == 9998\nassert c.get(4899) == -1, 'המפתח 4899 כבר פונה'\nassert c.get(4900) == 9800\nassert c.keys()[-1] == 4900, 'הקריאה האחרונה מרעננת את 4900'\nassert c.keys()[0] == 4901"
   }
  ]
 },
 {
  "id": 164,
  "num": 164,
  "level": 6,
  "title": "טבלת דירוג עם מפתח מיון מורכב",
  "diff": "expert",
  "points": 50,
  "tags": [
   "מיון",
   "מפתח מורכב",
   "מילונים"
  ],
  "desc": "<p>נתונה רשימת מתחרים, כל אחד מילון עם המפתחות <code>\"name\"</code> (מחרוזת),\n<code>\"score\"</code> (שלם) ו-<code>\"time\"</code> (שלם, שניות).</p>\n<p>כתוב פונקציה <code>solve(players)</code> שמחזירה רשימת שמות לפי סדר הדירוג:</p>\n<ol>\n<li>ניקוד גבוה יותר — קודם.</li>\n<li>בשוויון ניקוד: זמן <b>נמוך</b> יותר קודם.</li>\n<li>בשוויון מלא: סדר אלפביתי עולה של השם.</li>\n</ol>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n log n)</code> — מיון יחיד עם מפתח מורכב,\nלא שלושה מיונים נפרדים ולא מיון בועות.</p>\n<pre>solve([{\"name\":\"bob\",\"score\":50,\"time\":30},\n       {\"name\":\"ann\",\"score\":50,\"time\":30},\n       {\"name\":\"cid\",\"score\":70,\"time\":99}])\n-&gt; [\"cid\", \"ann\", \"bob\"]</pre>",
  "hint": "<code>sorted(key=...)</code> יכול להחזיר טאפל, ופייתון משווה טאפלים איבר-איבר.\nלשדה שצריך סדר יורד — השתמש במינוס. לשדה טקסטואלי אי אפשר להשתמש במינוס,\nאז דאג שהוא יופיע בסדר עולה.",
  "starter": "def solve(players):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(players):\n    # מפתח משולש: ניקוד יורד, זמן עולה, שם עולה\n    ordered = sorted(players, key=lambda p: (-p[\"score\"], p[\"time\"], p[\"name\"]))\n    return [p[\"name\"] for p in ordered]\n",
  "explanation": "<p>פייתון משווה טאפלים לקסיקוגרפית: קודם האיבר הראשון, ורק בשוויון עוברים לשני, וכן הלאה.\nזו בדיוק הסמנטיקה של \"מיין לפי א', ובשוויון לפי ב'\".</p>\n<p>לשדות מספריים שדורשים סדר יורד משתמשים בשלילה (<code>-score</code>). לשדה מחרוזת\nאי אפשר לעשות זאת, ולכן אם היה נדרש סדר יורד של שמות היינו נאלצים למיין בשלבים —\nמהמפתח הפחות משמעותי לחשוב ביותר, תוך הסתמכות על יציבות המיון (stable sort) של פייתון.</p>\n<p>מיון יחיד הוא <code>O(n log n)</code> ובניית רשימת השמות היא <code>O(n)</code>,\nולכן סה\"כ <code>O(n log n)</code>. שימוש ב-<code>key</code> עדיף על השוואות ידניות:\nהמפתח מחושב פעם אחת לכל איבר בלבד.</p>",
  "tests": [
   {
    "name": "שלושת הכללים",
    "code": "data = [{'name':'bob','score':50,'time':30},{'name':'ann','score':50,'time':30},{'name':'cid','score':70,'time':99}]\nassert solve(data) == ['cid','ann','bob']"
   },
   {
    "name": "הכרעה לפי זמן",
    "code": "data = [{'name':'a','score':10,'time':9},{'name':'b','score':10,'time':4}]\nassert solve(data) == ['b','a']"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == []"
   },
   {
    "name": "מקרה קצה: מתחרה יחיד",
    "code": "assert solve([{'name':'solo','score':0,'time':0}]) == ['solo']"
   },
   {
    "name": "ניקוד שלילי",
    "code": "data = [{'name':'x','score':-5,'time':1},{'name':'y','score':0,'time':50}]\nassert solve(data) == ['y','x']"
   },
   {
    "name": "קלט גדול",
    "code": "data = []\nfor i in range(3000):\n    data.append({'name': 'p' + str(i).zfill(4), 'score': i % 10, 'time': i % 7})\nr = solve(data)\nassert len(r) == 3000\nassert r[0] == 'p0049', 'ניקוד 9, זמן 0, והשם הקטן ביותר'\nassert r[1] == 'p0119'\nassert r[2999] == 'p2960'\nassert len(set(r)) == 3000"
   }
  ]
 },
 {
  "id": 165,
  "num": 165,
  "level": 6,
  "title": "טרנספוזיציה של מטריצה מלבנית",
  "diff": "expert",
  "points": 50,
  "tags": [
   "מטריצות",
   "רשימות מקוננות",
   "zip"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(matrix)</code> שמקבלת מטריצה (רשימה של שורות באורך שווה)\nומחזירה את <b>הטרנספוז</b> (שחלוף) שלה: השורות הופכות לעמודות.</p>\n<p>המטריצה אינה בהכרח ריבועית. אם היא ריקה — החזר רשימה ריקה.\nהפונקציה חייבת להחזיר רשימה של רשימות (ולא של טאפלים), ואסור לה לשנות את הקלט.</p>\n<p><b>סיבוכיות נדרשת:</b> <code>O(r * c)</code> — כל תא נקרא ונכתב פעם אחת.</p>\n<pre>solve([[1,2,3],[4,5,6]])   -&gt; [[1,4],[2,5],[3,6]]\nsolve([[1]])               -&gt; [[1]]\nsolve([])                  -&gt; []</pre>",
  "hint": "אפשר בלולאות מקוננות עם החלפת אינדקסים (<code>out[c][r] = matrix[r][c]</code>),\nואפשר בשורה אחת עם <code>zip(*matrix)</code> — רק זכור ש-<code>zip</code> מחזיר טאפלים.",
  "starter": "def solve(matrix):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(matrix):\n    if not matrix or not matrix[0]:\n        return []\n    # zip(*matrix) מעביר כל שורה כארגומנט נפרד ומקבץ לפי עמודות\n    return [list(col) for col in zip(*matrix)]\n",
  "explanation": "<p>טרנספוזיציה מחליפה את תפקידי האינדקסים: התא <code>(r, c)</code> במקור הופך לתא\n<code>(c, r)</code> בתוצאה. מטריצה בגודל <code>r x c</code> הופכת ל-<code>c x r</code>.</p>\n<p><code>zip(*matrix)</code> הוא הניב הפייתוני לכך: הכוכבית פורשת (unpacking) את השורות\nכארגומנטים נפרדים ל-<code>zip</code>, ו-<code>zip</code> מקבץ את האיבר הראשון של כל שורה,\nאחר כך את השני, וכן הלאה — כלומר בדיוק את העמודות. עטיפה ב-<code>list</code> נחוצה כי\n<code>zip</code> מייצר טאפלים.</p>\n<p>המקרה הריק דורש טיפול מפורש: <code>zip()</code> בלי ארגומנטים מחזיר רצף ריק, אבל גם\nמטריצה שכל שורותיה ריקות צריכה להחזיר <code>[]</code> ולא רשימה של רשימות ריקות.\nכל תא מטופל פעם אחת: <code>O(r * c)</code> בזמן ובזיכרון.</p>",
  "tests": [
   {
    "name": "מטריצה מלבנית",
    "code": "assert solve([[1,2,3],[4,5,6]]) == [[1,4],[2,5],[3,6]]"
   },
   {
    "name": "מטריצה ריבועית",
    "code": "assert solve([[1,2],[3,4]]) == [[1,3],[2,4]]"
   },
   {
    "name": "מקרה קצה: ריקה ותא בודד",
    "code": "assert solve([]) == []\nassert solve([[1]]) == [[1]]\nassert solve([[]]) == []"
   },
   {
    "name": "עמודה בודדת",
    "code": "assert solve([[1],[2],[3]]) == [[1,2,3]]"
   },
   {
    "name": "מחזיר רשימות ולא טאפלים",
    "code": "r = solve([[1,2],[3,4]])\nassert isinstance(r[0], list), 'כל שורה חייבת להיות list'"
   },
   {
    "name": "הקלט לא משתנה",
    "code": "m = [[1,2],[3,4]]\nassert solve(m) == [[1,3],[2,4]]\nassert m == [[1,2],[3,4]]"
   },
   {
    "name": "קלט גדול",
    "code": "m = [[r * 100 + c for c in range(100)] for r in range(60)]\nt = solve(m)\nassert len(t) == 100 and len(t[0]) == 60\nassert t[7][3] == 3 * 100 + 7"
   }
  ]
 },
 {
  "id": 166,
  "num": 166,
  "level": 6,
  "title": "סיבוב מטריצה ב-90 מעלות",
  "diff": "expert",
  "points": 50,
  "tags": [
   "מטריצות",
   "zip",
   "רשימות מקוננות"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(matrix)</code> שמקבלת מטריצה ריבועית ומחזירה\n<b>מטריצה חדשה</b> המסובבת ב-90 מעלות <b>עם כיוון השעון</b>. אסור לשנות את הקלט.</p>\n<p>אם המטריצה ריקה — החזר רשימה ריקה.</p>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n²)</code> בזמן.</p>\n<pre>solve([[1,2],\n       [3,4]])      -&gt; [[3,1],\n                        [4,2]]\n\nsolve([[1,2,3],\n       [4,5,6],\n       [7,8,9]])    -&gt; [[7,4,1],\n                        [8,5,2],\n                        [9,6,3]]</pre>",
  "hint": "סיבוב עם כיוון השעון = טרנספוזיציה + היפוך סדר העמודות. אפשר גם בסדר ההפוך:\nהיפוך סדר השורות ואז טרנספוזיציה — נסה על דוגמה קטנה ובדוק מה נכון.",
  "starter": "def solve(matrix):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(matrix):\n    if not matrix or not matrix[0]:\n        return []\n    # היפוך סדר השורות ואז טרנספוזיציה = סיבוב עם כיוון השעון\n    return [list(row) for row in zip(*matrix[::-1])]\n",
  "explanation": "<p>בסיבוב של 90 מעלות עם כיוון השעון, השורה העליונה הופכת לעמודה הימנית. פורמלית:\nהתא <code>(r, c)</code> עובר ל-<code>(c, n-1-r)</code>.</p>\n<p>הפירוק הנוח הוא לשתי פעולות מוכרות: <code>matrix[::-1]</code> הופך את סדר השורות\n(השורה האחרונה נעשית ראשונה), ו-<code>zip(*...)</code> מבצע טרנספוזיציה. ההרכבה שלהן\nנותנת בדיוק את המיפוי הרצוי — כדאי לאמת זאת על מטריצה 2x2 ולראות ש-<code>3</code>\nעולה לפינה השמאלית העליונה.</p>\n<p>הפרוסה <code>[::-1]</code> יוצרת רשימה חדשה של הפניות לשורות, ו-<code>list(row)</code>\nיוצר שורות חדשות — ולכן הקלט המקורי אינו משתנה. סיבוב \"במקום\" (in-place) אפשרי בעזרת\nהחלפות בארבעונים, אך כאן נדרשה מטריצה חדשה. כל תא נגזר פעם אחת: <code>O(n²)</code>.</p>",
  "tests": [
   {
    "name": "מטריצה 2x2",
    "code": "assert solve([[1,2],[3,4]]) == [[3,1],[4,2]]"
   },
   {
    "name": "מטריצה 3x3",
    "code": "assert solve([[1,2,3],[4,5,6],[7,8,9]]) == [[7,4,1],[8,5,2],[9,6,3]]"
   },
   {
    "name": "מקרה קצה: ריקה ותא בודד",
    "code": "assert solve([]) == []\nassert solve([[5]]) == [[5]]"
   },
   {
    "name": "הקלט לא משתנה",
    "code": "m = [[1,2],[3,4]]\nassert solve(m) == [[3,1],[4,2]]\nassert m == [[1,2],[3,4]], 'אסור לשנות את הקלט'"
   },
   {
    "name": "ארבעה סיבובים חוזרים למקור",
    "code": "m = [[1,2,3],[4,5,6],[7,8,9]]\nr = m\nfor i in range(4):\n    r = solve(r)\nassert r == m"
   },
   {
    "name": "קלט גדול",
    "code": "n = 60\nm = [[i * n + j for j in range(n)] for i in range(n)]\nr = solve(m)\nassert len(r) == n and len(r[0]) == n\nassert r[0][0] == m[n-1][0]\nassert r[0][n-1] == m[0][0]\nassert r[3][7] == m[n-1-7][3]"
   }
  ]
 },
 {
  "id": 167,
  "num": 167,
  "level": 6,
  "title": "סריקה ספירלית",
  "diff": "expert",
  "points": 50,
  "tags": [
   "מטריצות",
   "סימולציה",
   "רשימות"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(matrix)</code> שמחזירה רשימה של כל תאי המטריצה\nבסדר <b>ספירלי</b>: מהפינה השמאלית העליונה ימינה, אחר כך למטה, שמאלה, למעלה, וכן הלאה\nכלפי פנים.</p>\n<p>המטריצה אינה בהכרח ריבועית. מטריצה ריקה מחזירה רשימה ריקה. אסור לשנות את הקלט.</p>\n<p><b>סיבוכיות נדרשת:</b> <code>O(r * c)</code> — כל תא נקרא בדיוק פעם אחת.</p>\n<pre>solve([[1,2,3],\n       [4,5,6],\n       [7,8,9]])   -&gt; [1,2,3,6,9,8,7,4,5]\n\nsolve([[1,2,3,4]]) -&gt; [1,2,3,4]</pre>",
  "hint": "החזק ארבעה גבולות — עליון, תחתון, שמאלי וימני — וכווץ אותם אחרי כל מעבר.\nלפני מעבר שמאלה או למעלה, ודא שהגבולות עדיין תקפים, אחרת שורה או עמודה תיספר פעמיים.",
  "starter": "def solve(matrix):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(matrix):\n    if not matrix or not matrix[0]:\n        return []\n    top = 0\n    bottom = len(matrix) - 1\n    left = 0\n    right = len(matrix[0]) - 1\n    out = []\n    while top <= bottom and left <= right:\n        for c in range(left, right + 1):        # ימינה על השורה העליונה\n            out.append(matrix[top][c])\n        top += 1\n        for r in range(top, bottom + 1):        # למטה על העמודה הימנית\n            out.append(matrix[r][right])\n        right -= 1\n        if top <= bottom:                       # עדיין נשארה שורה?\n            for c in range(right, left - 1, -1):\n                out.append(matrix[bottom][c])\n            bottom -= 1\n        if left <= right:                       # עדיין נשארה עמודה?\n            for r in range(bottom, top - 1, -1):\n                out.append(matrix[r][left])\n            left += 1\n    return out\n",
  "explanation": "<p>הפתרון הוא סימולציה מבוקרת גבולות. במקום לעקוב אחרי כיוון ומיקום, שומרים ארבעה\nגבולות שמתכווצים: כל מעבר \"אוכל\" שורה או עמודה שלמה ואז מזיז את הגבול המתאים פנימה.</p>\n<p>שתי הבדיקות <code>if top &lt;= bottom</code> ו-<code>if left &lt;= right</code> הן לב העניין.\nבמטריצה בעלת שורה בודדת, אחרי המעבר ימינה <code>top</code> כבר עבר את <code>bottom</code>;\nבלי הבדיקה, המעבר שמאלה היה סורק את אותה שורה שוב ומחזיר איברים כפולים. זהו מקרה הקצה\nשמכשיל את רוב הפתרונות הראשונים.</p>\n<p>כל תא נכנס לפלט פעם אחת בלבד, ולכן סך העבודה הוא <code>O(r * c)</code> —\nאופטימלי, שהרי חייבים לקרוא כל תא. הזיכרון הנוסף הוא רשימת הפלט בלבד.</p>",
  "tests": [
   {
    "name": "מטריצה 3x3",
    "code": "assert solve([[1,2,3],[4,5,6],[7,8,9]]) == [1,2,3,6,9,8,7,4,5]"
   },
   {
    "name": "מלבנית",
    "code": "assert solve([[1,2,3,4],[5,6,7,8]]) == [1,2,3,4,8,7,6,5]"
   },
   {
    "name": "מקרה קצה: שורה בודדת",
    "code": "assert solve([[1,2,3,4]]) == [1,2,3,4], 'אין לספור את השורה פעמיים'"
   },
   {
    "name": "מקרה קצה: עמודה בודדת",
    "code": "assert solve([[1],[2],[3]]) == [1,2,3]"
   },
   {
    "name": "מקרה קצה: ריקה ותא בודד",
    "code": "assert solve([]) == []\nassert solve([[7]]) == [7]"
   },
   {
    "name": "כל התאים מופיעים פעם אחת",
    "code": "m = [[1,2,3],[4,5,6],[7,8,9],[10,11,12]]\nr = solve(m)\nassert sorted(r) == list(range(1,13))\nassert r == [1,2,3,6,9,12,11,10,7,4,5,8]"
   },
   {
    "name": "קלט גדול",
    "code": "n = 50\nm = [[i * n + j for j in range(n)] for i in range(n)]\nr = solve(m)\nassert len(r) == n * n\nassert sorted(r) == list(range(n * n))\nassert r[0] == 0 and r[n-1] == n - 1 and r[n] == 2 * n - 1"
   }
  ]
 },
 {
  "id": 168,
  "num": 168,
  "level": 6,
  "title": "ספירת איים",
  "diff": "expert",
  "points": 50,
  "tags": [
   "מטריצות",
   "מחסנית",
   "סטים",
   "גרפים"
  ],
  "desc": "<p>נתונה רשת דו-ממדית של <code>0</code> (מים) ו-<code>1</code> (יבשה).\n<b>אי</b> הוא קבוצת תאי יבשה המחוברים זה לזה אופקית או אנכית (לא באלכסון).</p>\n<p>כתוב פונקציה <code>solve(grid)</code> שמחזירה את מספר האיים ברשת. רשת ריקה — 0.\nאסור לשנות את הקלט.</p>\n<p><b>סיבוכיות נדרשת:</b> <code>O(r * c)</code> — כל תא נבדק מספר קבוע של פעמים.\nהשתמש בסריקה איטרטיבית עם מחסנית, לא ברקורסיה עמוקה (רשת גדולה עלולה לחרוג מעומק הרקורסיה).</p>\n<pre>solve([[1,1,0],\n       [0,1,0],\n       [1,0,1]])   -&gt; 3\n\nsolve([[0,0],[0,0]]) -&gt; 0</pre>",
  "hint": "עבור על כל התאים. כשנתקלים בתא יבשה שטרם ביקרנו בו — זהו אי חדש: מגדילים את המונה\nומציפים ממנו את כל התאים המחוברים (flood fill) עם מחסנית וסט של \"ביקרתי\",\nכדי שלא ייספרו שוב.",
  "starter": "def solve(grid):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(grid):\n    if not grid or not grid[0]:\n        return 0\n    rows = len(grid)\n    cols = len(grid[0])\n    seen = set()\n    islands = 0\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] != 1 or (r, c) in seen:\n                continue\n            islands += 1\n            stack = [(r, c)]          # flood fill איטרטיבי\n            seen.add((r, c))\n            while stack:\n                y, x = stack.pop()\n                for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n                    ny = y + dy\n                    nx = x + dx\n                    if 0 <= ny < rows and 0 <= nx < cols:\n                        if grid[ny][nx] == 1 and (ny, nx) not in seen:\n                            seen.add((ny, nx))\n                            stack.append((ny, nx))\n    return islands\n",
  "explanation": "<p>הרשת היא למעשה גרף: כל תא יבשה הוא צומת, ושכנים אופקיים/אנכיים הם קשתות.\n\"מספר האיים\" הוא מספר רכיבי הקשירות בגרף הזה.</p>\n<p>האלגוריתם: סורקים את כל התאים; כל תא יבשה שטרם נצבע פותח אי חדש, ומשם מציפים\n(flood fill) את כל התאים המחוברים אליו ומסמנים אותם כ\"נראו\". כל תא מסומן פעם אחת בלבד,\nולכן, למרות הלולאה הפנימית, סך העבודה הוא <code>O(r * c)</code>.</p>\n<p>שתי נקודות מימוש חשובות. ראשית, מסמנים תא ב-<code>seen</code> <b>ברגע שדוחפים אותו</b>\nלמחסנית ולא כשמוציאים אותו — אחרת אותו תא עלול להידחף כמה פעמים והמחסנית תתנפח.\nשנית, מחסנית מפורשת במקום רקורסיה: על רשת של אלפי תאים, רקורסיה עלולה למצות את עומק\nהמחסנית של השפה.</p>\n<p>סט של טאפלים <code>(r, c)</code> משמש כאן במקום שינוי הרשת עצמה — כך הקלט נשמר.</p>",
  "tests": [
   {
    "name": "שלושה איים",
    "code": "assert solve([[1,1,0],[0,1,0],[1,0,1]]) == 3"
   },
   {
    "name": "אי אחד גדול",
    "code": "assert solve([[1,1,1],[1,1,1]]) == 1"
   },
   {
    "name": "מקרה קצה: אין יבשה",
    "code": "assert solve([[0,0],[0,0]]) == 0\nassert solve([]) == 0\nassert solve([[]]) == 0"
   },
   {
    "name": "מקרה קצה: אלכסון אינו חיבור",
    "code": "assert solve([[1,0],[0,1]]) == 2, 'חיבור אלכסוני לא נחשב'"
   },
   {
    "name": "תא בודד",
    "code": "assert solve([[1]]) == 1\nassert solve([[0]]) == 0"
   },
   {
    "name": "הקלט לא משתנה",
    "code": "g = [[1,0],[0,1]]\nassert solve(g) == 2\nassert g == [[1,0],[0,1]], 'אסור לשנות את הרשת'"
   },
   {
    "name": "קלט גדול",
    "code": "n = 60\nchecker = [[1 if (i + j) % 2 == 0 else 0 for j in range(n)] for i in range(n)]\nassert solve(checker) == 1800\nfull = [[1] * n for i in range(n)]\nassert solve(full) == 1"
   }
  ]
 },
 {
  "id": 169,
  "num": 169,
  "level": 6,
  "title": "מינימום חדרי ישיבות",
  "diff": "expert",
  "points": 50,
  "tags": [
   "מרווחים",
   "מיון",
   "שני מצביעים"
  ],
  "desc": "<p>נתונה רשימת פגישות, כל אחת <code>[start, end]</code> (הזמנים שלמים, <code>start &lt; end</code>).\nפגישה שמסתיימת ברגע <code>t</code> ופגישה שמתחילה ברגע <code>t</code> <b>אינן</b> מתנגשות.</p>\n<p>כתוב פונקציה <code>solve(meetings)</code> שמחזירה את המספר <b>המינימלי</b> של חדרים\nהדרושים כדי לקיים את כל הפגישות. רשימה ריקה — 0.</p>\n<p><b>סיבוכיות נדרשת:</b> <code>O(n log n)</code> — מיון של זמני ההתחלה והסיום בנפרד\nומעבר עם שני מצביעים.</p>\n<pre>solve([[0,30],[5,10],[15,20]])   -&gt; 2\nsolve([[7,10],[2,4]])            -&gt; 1\nsolve([[1,5],[5,9]])             -&gt; 1</pre>",
  "hint": "מספר החדרים הדרוש הוא מספר הפגישות החופפות המקסימלי בנקודת זמן כלשהי.\nמיין בנפרד את זמני ההתחלה ואת זמני הסיום, ועבור על ההתחלות: כל התחלה שקודמת לסיום\nהקרוב ביותר דורשת חדר נוסף.",
  "starter": "def solve(meetings):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(meetings):\n    if not meetings:\n        return 0\n    starts = sorted(m[0] for m in meetings)\n    ends = sorted(m[1] for m in meetings)\n    rooms = 0\n    best = 0\n    j = 0                       # מצביע לזמן הסיום הקרוב ביותר שטרם נוצל\n    for s in starts:\n        while j < len(ends) and ends[j] <= s:\n            rooms -= 1          # פגישה הסתיימה — חדר התפנה\n            j += 1\n        rooms += 1\n        if rooms > best:\n            best = rooms\n    return best\n",
  "explanation": "<p>התובנה: מספר החדרים המינימלי שווה למספר הפגישות החופפות <b>המקסימלי</b> ברגע כלשהו.\nלכן אפשר לוותר לגמרי על השאלה \"איזו פגישה בכל חדר\" ולספור רק חפיפות.</p>\n<p>מפרידים כל פגישה לשני אירועים ומטפלים בהם כשני רצפים ממוינים בנפרד: התחלות וסיומים.\nעוברים על ההתחלות לפי הסדר, ולפני כל התחלה \"מנקים\" את כל הסיומים שכבר קרו\n(<code>ends[j] &lt;= s</code>) ומפנים את החדרים שלהם. אחר כך מקצים חדר לפגישה הנוכחית\nומעדכנים את המקסימום.</p>\n<p>התנאי <code>&lt;=</code> (ולא <code>&lt;</code>) הוא שמממש את הכלל שפגישה המסתיימת\nבדיוק כשאחרת מתחילה אינה מתנגשת. שינוי קטן זה משנה את התשובה.</p>\n<p>שני המיונים עולים <code>O(n log n)</code>, והמעבר עם שני המצביעים הוא <code>O(n)</code>\nכי <code>j</code> רק מתקדם — לכן הסיבוכיות הכוללת <code>O(n log n)</code>.</p>",
  "tests": [
   {
    "name": "שני חדרים",
    "code": "assert solve([[0,30],[5,10],[15,20]]) == 2"
   },
   {
    "name": "בלי חפיפה",
    "code": "assert solve([[7,10],[2,4]]) == 1"
   },
   {
    "name": "מקרה קצה: סיום שנוגע בהתחלה",
    "code": "assert solve([[1,5],[5,9]]) == 1, 'סיום בדיוק בזמן ההתחלה אינו התנגשות'"
   },
   {
    "name": "מקרה קצה: רשימה ריקה ופגישה יחידה",
    "code": "assert solve([]) == 0\nassert solve([[3,4]]) == 1"
   },
   {
    "name": "כולן חופפות",
    "code": "assert solve([[1,10],[2,9],[3,8]]) == 3"
   },
   {
    "name": "קלט גדול",
    "code": "big = [[i, i + 3] for i in range(4000)]\nassert solve(big) == 3\nnested = [[i, 10000 - i] for i in range(2000)]\nassert solve(nested) == 2000"
   }
  ]
 },
 {
  "id": 170,
  "num": 170,
  "level": 6,
  "title": "לוח תוצאות",
  "diff": "expert",
  "points": 50,
  "tags": [
   "מחלקות",
   "מילונים",
   "מיון",
   "מבני נתונים"
  ],
  "desc": "<p>ממש מחלקה <code>Leaderboard</code> המנהלת ניקוד של שחקנים:</p>\n<ul>\n<li><code>add(player, points)</code> — מוסיף <code>points</code> לניקוד השחקן\n(יוצר אותו עם הניקוד הזה אם אינו קיים). מחזיר את הניקוד המעודכן.</li>\n<li><code>remove(player)</code> — מוחק שחקן. מחזיר <code>True</code> אם היה קיים,\nאחרת <code>False</code>.</li>\n<li><code>top(k)</code> — מחזיר רשימה של עד <code>k</code> טאפלים\n<code>(שם, ניקוד)</code> לפי ניקוד יורד, ובשוויון לפי שם עולה. עבור <code>k &lt;= 0</code>\nמחזיר רשימה ריקה.</li>\n<li><code>rank(player)</code> — מחזיר את מקומו של השחקן (1 הוא הראשון) באותו סדר בדיוק.\nלשחקן שאינו קיים — 0.</li>\n<li><code>__len__</code> — מספר השחקנים.</li>\n</ul>\n<p><b>סיבוכיות נדרשת:</b> <code>add</code>, <code>remove</code> ו-<code>__len__</code>\nב-<code>O(1)</code> בממוצע; <code>top</code> ו-<code>rank</code> ב-<code>O(m log m)</code>\nכאשר <code>m</code> מספר השחקנים.</p>\n<pre>lb = Leaderboard()\nlb.add(\"ann\", 10)   -&gt; 10\nlb.add(\"bob\", 20)   -&gt; 20\nlb.add(\"ann\", 15)   -&gt; 25\nlb.top(1)           -&gt; [(\"ann\", 25)]\nlb.rank(\"bob\")      -&gt; 2\nlb.remove(\"bob\")    -&gt; True</pre>",
  "hint": "מילון <code>שם -&gt; ניקוד</code> נותן עדכון ומחיקה ב-<code>O(1)</code>.\nאת הסדר אין צורך לתחזק כל הזמן — מספיק לחשב אותו בעת הצורך עם מפתח מיון כפול.\nכתוב מתודת עזר פנימית שמחזירה את הרשימה הממוינת, ותשתמש בה גם ב-<code>top</code>\nוגם ב-<code>rank</code>.",
  "starter": "class Leaderboard:\n    def __init__(self):\n        # כתוב כאן\n        pass\n\n    def add(self, player, points):\n        pass\n\n    def remove(self, player):\n        pass\n\n    def top(self, k):\n        pass\n\n    def rank(self, player):\n        pass\n\n    def __len__(self):\n        pass\n",
  "solution": "class Leaderboard:\n    def __init__(self):\n        self.scores = {}          # שם -> ניקוד\n\n    def _ordered(self):\n        # ניקוד יורד, ובשוויון שם בסדר אלפביתי עולה\n        return sorted(self.scores.items(), key=lambda pair: (-pair[1], pair[0]))\n\n    def add(self, player, points):\n        self.scores[player] = self.scores.get(player, 0) + points\n        return self.scores[player]\n\n    def remove(self, player):\n        if player in self.scores:\n            del self.scores[player]\n            return True\n        return False\n\n    def top(self, k):\n        if k <= 0:\n            return []\n        return self._ordered()[:k]\n\n    def rank(self, player):\n        if player not in self.scores:\n            return 0\n        for i, pair in enumerate(self._ordered(), start=1):\n            if pair[0] == player:\n                return i\n        return 0\n\n    def __len__(self):\n        return len(self.scores)\n",
  "explanation": "<p>זהו תרגיל בבחירת מבנה נתונים לפי דפוס השימוש. עדכון ניקוד ומחיקה הן פעולות לפי מפתח,\nולכן מילון גיבוב נותן להן <code>O(1)</code> בממוצע. לעומת זאת, שאילתות דירוג דורשות סדר —\nולתחזק סדר מלא אחרי כל <code>add</code> יעלה <code>O(m)</code> או יותר לכל עדכון.</p>\n<p>הפשרה שנבחרה כאן: מחשבים את הסדר <b>רק כשמבקשים אותו</b>, ב-<code>O(m log m)</code>.\nזו הבחירה הנכונה כשיש הרבה עדכונים ומעט שאילתות. אילו היה ההפך, היה כדאי לתחזק מבנה\nממוין או ערמה.</p>\n<p>מפתח המיון <code>(-score, name)</code> מממש את שני כללי הסדר בבת אחת: מינוס לניקוד\nכדי לקבל סדר יורד, והשם כשובר שוויון עולה. <code>self.scores.get(player, 0) + points</code>\nמאחד יצירה ועדכון לשורה אחת, ו-<code>enumerate(..., start=1)</code> נותן מספור אנושי\nשמתחיל ב-1.</p>\n<p>ריכוז הלוגיקה במתודת העזר <code>_ordered</code> מונע כפילות בין <code>top</code>\nל-<code>rank</code>: כלל הסדר מוגדר במקום אחד בלבד.</p>",
  "tests": [
   {
    "name": "צבירה ודירוג",
    "code": "lb = Leaderboard()\nassert lb.add('ann', 10) == 10\nassert lb.add('bob', 20) == 20\nassert lb.add('ann', 15) == 25\nassert lb.top(1) == [('ann', 25)]\nassert lb.rank('bob') == 2\nassert len(lb) == 2"
   },
   {
    "name": "שובר שוויון לפי שם",
    "code": "lb = Leaderboard()\nlb.add('zoe', 5)\nlb.add('amy', 5)\nassert lb.top(2) == [('amy', 5), ('zoe', 5)]\nassert lb.rank('zoe') == 2"
   },
   {
    "name": "מחיקה",
    "code": "lb = Leaderboard()\nlb.add('a', 1)\nassert lb.remove('a') == True\nassert lb.remove('a') == False\nassert len(lb) == 0\nassert lb.rank('a') == 0"
   },
   {
    "name": "מקרה קצה: לוח ריק ו-k לא חוקי",
    "code": "lb = Leaderboard()\nassert lb.top(3) == []\nassert lb.rank('nobody') == 0\nassert len(lb) == 0\nlb.add('x', 1)\nassert lb.top(0) == []\nassert lb.top(-2) == []"
   },
   {
    "name": "מקרה קצה: ניקוד שלילי ו-k גדול",
    "code": "lb = Leaderboard()\nlb.add('a', 10)\nlb.add('a', -20)\nlb.add('b', 0)\nassert lb.top(99) == [('b', 0), ('a', -10)]\nassert lb.rank('a') == 2"
   },
   {
    "name": "רצף פעולות ארוך",
    "code": "lb = Leaderboard()\nfor name in ['a','b','c']:\n    lb.add(name, 1)\nlb.add('b', 5)\nassert lb.top(3) == [('b', 6), ('a', 1), ('c', 1)]\nlb.remove('b')\nassert lb.top(1) == [('a', 1)]\nassert lb.rank('c') == 2"
   },
   {
    "name": "קלט גדול",
    "code": "lb = Leaderboard()\nfor i in range(2000):\n    lb.add('p' + str(i).zfill(4), i)\nassert len(lb) == 2000\nassert lb.top(2) == [('p1999', 1999), ('p1998', 1998)]\nassert lb.rank('p1999') == 1\nassert lb.rank('p0000') == 2000\nlb.add('p0000', 10000)\nassert lb.rank('p0000') == 1\nassert lb.top(1) == [('p0000', 10000)]"
   }
  ]
 },
 {
  "id": 171,
  "num": 171,
  "level": 7,
  "title": "מדרגות בעלות מינימלית",
  "diff": "expert",
  "points": 60,
  "tags": [
   "תכנון דינמי",
   "מדרגות",
   "אופטימיזציה"
  ],
  "desc": "<p>נתונה רשימה <code>cost</code> שבה <code>cost[i]</code> הוא המחיר שמשלמים כדי <b>לדרוך</b> על\nמדרגה <code>i</code>. אפשר להתחיל מהמדרגה <code>0</code> או מהמדרגה <code>1</code>, ומכל מדרגה\nמתקדמים צעד אחד או שניים. המטרה: להגיע אל מעבר למדרגה האחרונה (ה\"פסגה\") בעלות הזולה ביותר.</p>\n<p>כתוב פונקציה <code>solve(cost)</code> שמחזירה את העלות המינימלית.</p>\n<pre>solve([10, 15, 20])                          -&gt; 15\nsolve([1, 100, 1, 1, 1, 100, 1, 1, 100, 1])  -&gt; 6\nsolve([])                                    -&gt; 0\nsolve([7])                                   -&gt; 0</pre>\n<p>בדוגמה הראשונה מתחילים במדרגה 1 (משלמים 15) וקופצים שני צעדים ישר אל הפסגה.\nכשיש מדרגה אחת או פחות, כבר עומדים על הפסגה והעלות היא 0.</p>\n<p>זהו תרגיל <b>תכנון דינמי</b> (dynamic programming) — טכניקה שבה פותרים בעיה גדולה על ידי\nבנייה הדרגתית של פתרונות לתת-בעיות קטנות יותר, ושמירתן כדי לא לחשב פעמיים.</p>",
  "hint": "הגדר <code>dp[i]</code> = העלות המינימלית להגיע למדרגה <code>i</code> (עוד לפני שדורכים עליה).\nמהיכן אפשר להגיע ל-<code>i</code>? רק מ-<code>i-1</code> או מ-<code>i-2</code>, ובשני המקרים\nמשלמים את מחיר המדרגה שממנה קפצת. שים לב שכדי לחשב את <code>dp[i]</code> מספיקים שני ערכים\nאחרונים — אין צורך במערך שלם.",
  "starter": "def solve(cost):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(cost):\n    n = len(cost)\n    if n < 2:            # כבר על הפסגה, לא צריך לדרוך על כלום\n        return 0\n    prev2 = 0            # dp[i-2]: עלות להגיע למדרגה i-2\n    prev1 = 0            # dp[i-1]\n    for i in range(2, n + 1):\n        # מגיעים ל-i מ-i-1 (משלמים cost[i-1]) או מ-i-2 (משלמים cost[i-2])\n        cur = min(prev1 + cost[i - 1], prev2 + cost[i - 2])\n        prev2 = prev1\n        prev1 = cur\n    return prev1\n",
  "explanation": "<p>הרעיון המרכזי: המצב היחיד שמשפיע על ההמשך הוא <b>באיזו מדרגה אני עומד</b>. לכן מגדירים\n<code>dp[i]</code> = העלות המינימלית להגיע לנקודה <code>i</code>. יחס הנסיגה הוא</p>\n<pre>dp[i] = min(dp[i-1] + cost[i-1], dp[i-2] + cost[i-2])</pre>\n<p>ותנאי ההתחלה <code>dp[0] = dp[1] = 0</code> מבטאים את הרשות להתחיל בכל אחת משתי המדרגות\nהראשונות בחינם. הפסגה היא האינדקס <code>n</code>, ולכן התשובה היא <code>dp[n]</code>.</p>\n<p>מכיוון שכל שלב תלוי רק בשני קודמיו, אפשר לוותר על המערך ולהחזיק שני משתנים מתגלגלים.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n)</code> - מעבר אחד; מקום <code>O(1)</code>.</p>",
  "tests": [
   {
    "name": "דוגמה בסיסית",
    "code": "assert solve([10, 15, 20]) == 15, 'ציפינו 15'"
   },
   {
    "name": "רשימה ארוכה",
    "code": "assert solve([1, 100, 1, 1, 1, 100, 1, 1, 100, 1]) == 6, 'ציפינו 6'"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == 0, 'בלי מדרגות העלות 0'"
   },
   {
    "name": "מקרה קצה: מדרגה אחת",
    "code": "assert solve([7]) == 0, 'אפשר להתחיל במדרגה 1 שהיא כבר הפסגה'"
   },
   {
    "name": "שתי מדרגות",
    "code": "assert solve([5, 9]) == 5, 'ציפינו 5'"
   }
  ]
 },
 {
  "id": 172,
  "num": 172,
  "level": 7,
  "title": "שודד הבתים",
  "diff": "expert",
  "points": 60,
  "tags": [
   "תכנון דינמי",
   "רשימות",
   "אופטימיזציה"
  ],
  "desc": "<p>ברחוב יש שורת בתים, ו-<code>nums[i]</code> הוא הסכום שאפשר לשדוד מהבית <code>i</code>.\nמערכת האזעקה מופעלת אם שודדים <b>שני בתים סמוכים</b>. כתוב פונקציה <code>solve(nums)</code>\nשמחזירה את הסכום המקסימלי שאפשר לשדוד בלי להפעיל אזעקה.</p>\n<pre>solve([1, 2, 3, 1])     -&gt; 4     # בתים 0 ו-2\nsolve([2, 7, 9, 3, 1])  -&gt; 12    # בתים 0, 2, 4\nsolve([])               -&gt; 0\nsolve([5])              -&gt; 5</pre>\n<p>שים לב: זו <b>לא</b> בעיה שנפתרת בחמדנות. לקיחת הבית העשיר ביותר קודם עלולה לחסום שני\nשכנים ולהוביל לתשובה גרועה יותר.</p>",
  "hint": "עבור לאורך הרשימה ותחזק שני מספרים: הרווח המקסימלי אם <b>לוקחים</b> את הבית הנוכחי,\nוהרווח המקסימלי אם <b>מדלגים</b> עליו. אם לוקחים את הבית הנוכחי חייבים לצרף אותו לערך\n\"מדלגים\" של השלב הקודם; אם מדלגים, אפשר לקחת את הטוב מבין שני הערכים הקודמים.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    take = 0   # המקסימום כאשר הבית האחרון שנבדק נשדד\n    skip = 0   # המקסימום כאשר דילגנו על הבית האחרון שנבדק\n    for x in nums:\n        # שודדים את x רק אם דילגנו על הקודם; אחרת לוקחים את הטוב שבשני המצבים\n        take, skip = skip + x, max(skip, take)\n    return max(take, skip)\n",
  "explanation": "<p>זו הדוגמה הקלאסית ל-DP עם <b>שני מצבים</b>. בכל שלב יש רק שתי אפשרויות רלוונטיות:\nהבית האחרון נשדד או לא. נגדיר</p>\n<pre>take_i = skip_(i-1) + nums[i]\nskip_i = max(skip_(i-1), take_(i-1))</pre>\n<p>ההשמה המקבילה <code>take, skip = skip + x, max(skip, take)</code> מחשבת את שני הערכים\nהחדשים מהערכים <b>הישנים</b> בו-זמנית — זו הסיבה שאין צורך במשתנה עזר.</p>\n<p>התשובה היא המקסימום בין שני המצבים בסוף המעבר. ברשימה ריקה שניהם 0.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n)</code>, מקום <code>O(1)</code>.</p>",
  "tests": [
   {
    "name": "דוגמה בסיסית",
    "code": "assert solve([1, 2, 3, 1]) == 4, 'ציפינו 4'"
   },
   {
    "name": "חמישה בתים",
    "code": "assert solve([2, 7, 9, 3, 1]) == 12, 'ציפינו 12'"
   },
   {
    "name": "מקרה קצה: רחוב ריק",
    "code": "assert solve([]) == 0, 'ציפינו 0'"
   },
   {
    "name": "מקרה קצה: בית אחד",
    "code": "assert solve([5]) == 5, 'ציפינו 5'"
   },
   {
    "name": "חמדנות נכשלת כאן",
    "code": "assert solve([2, 1, 1, 2]) == 4, 'ציפינו 4 (בתים 0 ו-3)'"
   }
  ]
 },
 {
  "id": 173,
  "num": 173,
  "level": 7,
  "title": "עודף במטבעות - מספר מטבעות מינימלי",
  "diff": "expert",
  "points": 60,
  "tags": [
   "תכנון דינמי",
   "coin change",
   "אופטימיזציה"
  ],
  "desc": "<p>נתונה רשימת ערכי מטבעות <code>coins</code> (מכל סוג יש כמות בלתי מוגבלת) וסכום\n<code>amount</code>. כתוב פונקציה <code>solve(coins, amount)</code> שמחזירה את <b>מספר\nהמטבעות המינימלי</b> שמרכיב בדיוק את הסכום, או <code>-1</code> אם אי אפשר.</p>\n<pre>solve([1, 2, 5], 11)  -&gt; 3     # 5 + 5 + 1\nsolve([2], 3)         -&gt; -1\nsolve([1, 2, 5], 0)   -&gt; 0\nsolve([], 5)          -&gt; -1</pre>\n<p>אזהרה: האלגוריתם החמדן \"קח תמיד את המטבע הגדול ביותר\" <b>שגוי</b> כאן. עבור\n<code>coins = [1, 3, 4]</code> וסכום 6 החמדן ייתן 4+1+1 = שלושה מטבעות, בעוד שהתשובה\nהנכונה היא 3+3 = שני מטבעות.</p>",
  "hint": "בנה מערך <code>dp</code> באורך <code>amount + 1</code> שבו <code>dp[a]</code> הוא\nמספר המטבעות המינימלי לסכום <code>a</code>. אתחל את הכל ל\"אינסוף\" (<code>float('inf')</code>)\nחוץ מ-<code>dp[0] = 0</code>, ולכל סכום עבור על כל המטבעות: מטבע <code>c</code> תורם\n<code>dp[a-c] + 1</code>.",
  "starter": "def solve(coins, amount):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(coins, amount):\n    INF = float('inf')\n    dp = [0] + [INF] * amount        # dp[a] = מינימום מטבעות לסכום a\n    for a in range(1, amount + 1):\n        for c in coins:\n            if c <= a and dp[a - c] + 1 < dp[a]:\n                dp[a] = dp[a - c] + 1\n    if dp[amount] == INF:\n        return -1\n    return dp[amount]\n",
  "explanation": "<p>הרעיון: אם הפתרון האופטימלי לסכום <code>a</code> משתמש במטבע <code>c</code>, אז מה שנשאר\nהוא פתרון אופטימלי לסכום <code>a - c</code>. זה בדיוק המבנה שמצדיק DP:</p>\n<pre>dp[a] = 1 + min( dp[a - c] )   לכל מטבע c שקטן או שווה ל-a</pre>\n<p>אנחנו ממלאים את המערך <b>מלמטה למעלה</b>, כך שכאשר מחשבים את <code>dp[a]</code> כל\n<code>dp[a-c]</code> כבר מוכן. הערך <code>float('inf')</code> משמש כסימון ל\"לא ניתן להרכבה\",\nוהוא נוח כי כל השוואה מולו מצליחה אוטומטית.</p>\n<p>שים לב ש-<code>dp[0] = 0</code> הוא בסיס הרקורסיה: סכום אפס דורש אפס מטבעות.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(amount * len(coins))</code>, מקום <code>O(amount)</code>.</p>",
  "tests": [
   {
    "name": "דוגמה בסיסית",
    "code": "assert solve([1, 2, 5], 11) == 3, 'ציפינו 3'"
   },
   {
    "name": "בלתי אפשרי",
    "code": "assert solve([2], 3) == -1, 'ציפינו -1'"
   },
   {
    "name": "מקרה קצה: סכום אפס",
    "code": "assert solve([1, 2, 5], 0) == 0, 'ציפינו 0'"
   },
   {
    "name": "מקרה קצה: בלי מטבעות",
    "code": "assert solve([], 5) == -1, 'ציפינו -1'"
   },
   {
    "name": "חמדנות נכשלת",
    "code": "assert solve([1, 3, 4], 6) == 2, 'ציפינו 2 (3+3)'"
   },
   {
    "name": "סכום גדול",
    "code": "assert solve([186, 419, 83, 408], 6249) == 20, 'ציפינו 20'"
   }
  ]
 },
 {
  "id": 174,
  "num": 174,
  "level": 7,
  "title": "עודף במטבעות - ספירת צירופים",
  "diff": "expert",
  "points": 60,
  "tags": [
   "תכנון דינמי",
   "ספירה",
   "coin change"
  ],
  "desc": "<p>אותם נתונים כמו בתרגיל הקודם, אבל השאלה שונה: <b>בכמה דרכים שונות</b> אפשר להרכיב את\nהסכום? שני צירופים נחשבים זהים אם הם משתמשים באותם מטבעות באותה כמות — <b>הסדר לא חשוב</b>.</p>\n<p>כתוב פונקציה <code>solve(coins, amount)</code> שמחזירה את מספר הצירופים.</p>\n<pre>solve([1, 2, 5], 5)   -&gt; 4\n# 5 | 2+2+1 | 2+1+1+1 | 1+1+1+1+1\nsolve([2], 3)         -&gt; 0\nsolve([1, 2, 5], 0)   -&gt; 1     # דרך אחת: לא לקחת כלום</pre>\n<p>שים לב: 1+2 ו-2+1 הם <b>אותו</b> צירוף ונספרים פעם אחת בלבד.</p>",
  "hint": "הלולאה החיצונית צריכה לעבור על <b>המטבעות</b> והפנימית על הסכומים — ולא להפך.\nזה מה שמונע ספירה כפולה של אותו צירוף בסדרים שונים: כל מטבע נשקל פעם אחת, וכל\nהצירופים שנספרים ממוינים לפי סדר הכנסת המטבעות.",
  "starter": "def solve(coins, amount):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(coins, amount):\n    dp = [0] * (amount + 1)\n    dp[0] = 1                        # דרך אחת להרכיב 0: לא לקחת כלום\n    for c in coins:                  # מטבע אחרי מטבע - כך הסדר לא נספר פעמיים\n        for a in range(c, amount + 1):\n            dp[a] += dp[a - c]\n    return dp[amount]\n",
  "explanation": "<p>ההבדל היחיד מהתרגיל הקודם הוא <b>סדר הלולאות</b>, וזהו בדיוק לב העניין.</p>\n<p>כשהלולאה החיצונית היא על המטבעות, אחרי שסיימנו את המטבע <code>c</code> המערך\n<code>dp</code> מייצג \"כמה צירופים אפשר לבנות מתת-הקבוצה של המטבעות שראינו עד כה\".\nצירוף נבנה תמיד לפי סדר המטבעות הקבוע, ולכן 1+2 ו-2+1 לא ייספרו בנפרד.</p>\n<p>אם היינו הופכים את הסדר (סכומים בחוץ, מטבעות בפנים) היינו סופרים <b>רצפים מסודרים</b> —\nבעיה לגיטימית אך שונה, שבה 1+2 ו-2+1 נחשבים שונים.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(amount * len(coins))</code>, מקום <code>O(amount)</code>.</p>",
  "tests": [
   {
    "name": "דוגמה בסיסית",
    "code": "assert solve([1, 2, 5], 5) == 4, 'ציפינו 4'"
   },
   {
    "name": "אין צירוף",
    "code": "assert solve([2], 3) == 0, 'ציפינו 0'"
   },
   {
    "name": "מקרה קצה: סכום אפס",
    "code": "assert solve([1, 2, 5], 0) == 1, 'הצירוף הריק נספר'"
   },
   {
    "name": "מקרה קצה: בלי מטבעות",
    "code": "assert solve([], 7) == 0, 'ציפינו 0'"
   },
   {
    "name": "סכום גדול",
    "code": "assert solve([1, 2, 3], 100) == 884, 'ציפינו 884'"
   }
  ]
 },
 {
  "id": 175,
  "num": 175,
  "level": 7,
  "title": "תת-סדרה עולה ארוכה ביותר",
  "diff": "expert",
  "points": 60,
  "tags": [
   "תכנון דינמי",
   "LIS",
   "תת-סדרה"
  ],
  "desc": "<p><b>תת-סדרה</b> (subsequence) מתקבלת ממחיקת אפס איברים או יותר מרשימה, בלי לשנות את\nסדר הנותרים — האיברים <b>אינם חייבים להיות רצופים</b>.</p>\n<p>כתוב פונקציה <code>solve(nums)</code> שמחזירה את <b>אורך</b> תת-הסדרה העולה ממש\n(strictly increasing) הארוכה ביותר.</p>\n<pre>solve([10, 9, 2, 5, 3, 7, 101, 18])  -&gt; 4     # 2, 3, 7, 101 (או 2, 3, 7, 18)\nsolve([7, 7, 7])                     -&gt; 1     # עולה ממש: שוויון לא נחשב\nsolve([5, 4, 3])                     -&gt; 1\nsolve([])                            -&gt; 0</pre>",
  "hint": "הגדר <code>dp[i]</code> = אורך תת-הסדרה העולה הארוכה ביותר <b>שמסתיימת</b> באיבר\n<code>i</code>. כדי לחשב אותו, הסתכל על כל <code>j &lt; i</code>: אם <code>nums[j] &lt; nums[i]</code>\nאפשר להאריך את תת-הסדרה שמסתיימת ב-<code>j</code>. התשובה היא המקסימום על כל ה-<code>dp</code>,\nולא <code>dp[n-1]</code>.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    if not nums:\n        return 0\n    dp = [1] * len(nums)      # כל איבר לבדו הוא תת-סדרה באורך 1\n    best = 1\n    for i in range(len(nums)):\n        for j in range(i):\n            if nums[j] < nums[i] and dp[j] + 1 > dp[i]:\n                dp[i] = dp[j] + 1\n        if dp[i] > best:\n            best = dp[i]\n    return best\n",
  "explanation": "<p>הטריק המרכזי הוא <b>ההגדרה</b> של תת-הבעיה: לא \"האורך הטוב ביותר בין 0 ל-i\" אלא\n\"האורך הטוב ביותר שמסתיים <b>בדיוק</b> ב-i\". בלי העיגון הזה אי אפשר לדעת עם מה מותר\nלחבר את האיבר הבא.</p>\n<pre>dp[i] = 1 + max( dp[j] )   לכל j &lt; i שעבורו nums[j] &lt; nums[i]\n                            (ואם אין כזה j, אז dp[i] = 1)</pre>\n<p>מכיוון שהסדרה האופטימלית יכולה להסתיים בכל מקום, התשובה היא <code>max(dp)</code>.</p>\n<p>ההשוואה <code>&lt;</code> (ולא <code>&lt;=</code>) היא מה שהופך את הסדרה לעולה ממש, ולכן\n<code>[7,7,7]</code> מחזיר 1.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n²)</code>, מקום <code>O(n)</code>. קיים גם פתרון\n<code>O(n log n)</code> עם חיפוש בינארי על \"זנבות\", אך הוא מחוץ להיקף התרגיל.</p>",
  "tests": [
   {
    "name": "דוגמה קלאסית",
    "code": "assert solve([10, 9, 2, 5, 3, 7, 101, 18]) == 4, 'ציפינו 4'"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == 0, 'ציפינו 0'"
   },
   {
    "name": "כל האיברים זהים",
    "code": "assert solve([7, 7, 7]) == 1, 'עולה ממש - ציפינו 1'"
   },
   {
    "name": "כבר ממוינת",
    "code": "assert solve([1, 2, 3, 4]) == 4, 'ציפינו 4'"
   },
   {
    "name": "יורדת",
    "code": "assert solve([5, 4, 3]) == 1, 'ציפינו 1'"
   }
  ]
 },
 {
  "id": 176,
  "num": 176,
  "level": 7,
  "title": "תיק גב 0/1",
  "diff": "expert",
  "points": 60,
  "tags": [
   "תכנון דינמי",
   "knapsack",
   "אופטימיזציה"
  ],
  "desc": "<p>נתונים <code>weights</code> ו-<code>values</code> באותו אורך (המשקל והערך של כל חפץ),\nוקיבולת <code>capacity</code>. כל חפץ אפשר לקחת <b>פעם אחת או בכלל לא</b> (מכאן השם 0/1).</p>\n<p>כתוב פונקציה <code>solve(weights, values, capacity)</code> שמחזירה את הערך הכולל\nהמקסימלי שנכנס לתיק.</p>\n<pre>solve([1, 3, 4, 5], [1, 4, 5, 7], 7)  -&gt; 9     # חפצים במשקל 3 ו-4, ערך 4+5\nsolve([5], [10], 4)                   -&gt; 0     # לא נכנס\nsolve([], [], 10)                     -&gt; 0</pre>\n<p>גם כאן חמדנות לפי יחס ערך-למשקל אינה נכונה בגרסת 0/1.</p>",
  "hint": "אפשר לפתור עם מערך חד-ממדי <code>dp</code> באורך <code>capacity + 1</code>, שבו\n<code>dp[c]</code> הוא הערך הטוב ביותר בקיבולת <code>c</code>. עבור על החפצים אחד-אחד,\nולכל חפץ עדכן את <code>dp</code> <b>מהסוף להתחלה</b> — כך מובטח שכל חפץ ייספר לכל היותר פעם\nאחת בכל תא.",
  "starter": "def solve(weights, values, capacity):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(weights, values, capacity):\n    dp = [0] * (capacity + 1)          # dp[c] = הערך הטוב ביותר בקיבולת c\n    for i in range(len(weights)):\n        w = weights[i]\n        v = values[i]\n        # מהסוף להתחלה: dp[c-w] עדיין מייצג מצב שלא כולל את החפץ הנוכחי\n        for c in range(capacity, w - 1, -1):\n            if dp[c - w] + v > dp[c]:\n                dp[c] = dp[c - w] + v\n    return dp[capacity]\n",
  "explanation": "<p>הניסוח הדו-ממדי הוא <code>dp[i][c]</code> = הערך הטוב ביותר משימוש ב-<code>i</code>\nהחפצים הראשונים בקיבולת <code>c</code>, עם היחס</p>\n<pre>dp[i][c] = max( dp[i-1][c],  dp[i-1][c - w_i] + v_i )</pre>\n<p>כלומר: לא לוקחים את החפץ, או לוקחים ומפנים לו מקום. מכיוון שכל שורה תלויה רק בשורה\nשמעליה, אפשר לדחוס לשורה אחת — <b>בתנאי</b> שסורקים את הקיבולת מהגדולה לקטנה. אם היינו\nסורקים מהקטנה לגדולה, <code>dp[c-w]</code> היה כבר מעודכן עם החפץ הנוכחי, והחפץ היה נלקח\nשוב ושוב (זה בדיוק הפתרון לבעיית תיק גב <b>ללא הגבלה</b>).</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n * capacity)</code>, מקום <code>O(capacity)</code>.</p>",
  "tests": [
   {
    "name": "דוגמה בסיסית",
    "code": "assert solve([1, 3, 4, 5], [1, 4, 5, 7], 7) == 9, 'ציפינו 9'"
   },
   {
    "name": "מקרה קצה: בלי חפצים",
    "code": "assert solve([], [], 10) == 0, 'ציפינו 0'"
   },
   {
    "name": "חפץ כבד מדי",
    "code": "assert solve([5], [10], 4) == 0, 'ציפינו 0'"
   },
   {
    "name": "קיבולת אפס",
    "code": "assert solve([2, 3, 4], [3, 4, 5], 0) == 0, 'ציפינו 0'"
   },
   {
    "name": "כל החפצים נכנסים",
    "code": "assert solve([1, 2, 3], [6, 10, 12], 5) == 22, 'ציפינו 22'"
   }
  ]
 },
 {
  "id": 177,
  "num": 177,
  "level": 7,
  "title": "תת-סדרה משותפת ארוכה ביותר",
  "diff": "expert",
  "points": 60,
  "tags": [
   "תכנון דינמי",
   "LCS",
   "מחרוזות"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(a, b)</code> שמקבלת שתי מחרוזות ומחזירה את <b>אורך</b>\nתת-הסדרה המשותפת הארוכה ביותר (Longest Common Subsequence). התווים חייבים להופיע באותו\nסדר בשתי המחרוזות, אך <b>לא בהכרח ברצף</b>.</p>\n<pre>solve(\"abcde\", \"ace\")      -&gt; 3     # \"ace\"\nsolve(\"abc\", \"def\")        -&gt; 0\nsolve(\"AGGTAB\", \"GXTXAYB\") -&gt; 4     # \"GTAB\"\nsolve(\"\", \"abc\")           -&gt; 0</pre>",
  "hint": "טבלה דו-ממדית <code>dp[i][j]</code> = ה-LCS של <code>a[:i]</code> ו-<code>b[:j]</code>.\nאם התו האחרון של שתי הקידומות זהה, הוא בהכרח יכול להצטרף ל-LCS של הקידומות הקצרות ב-1.\nאחרת מוותרים על אחד משני התווים האחרונים ולוקחים את הטוב מבין שתי האפשרויות.\nאפשר לשמור רק שתי שורות במקום טבלה מלאה.",
  "starter": "def solve(a, b):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(a, b):\n    n = len(a)\n    m = len(b)\n    prev = [0] * (m + 1)                 # שורה i-1 של הטבלה\n    for i in range(1, n + 1):\n        cur = [0] * (m + 1)              # שורה i\n        for j in range(1, m + 1):\n            if a[i - 1] == b[j - 1]:\n                cur[j] = prev[j - 1] + 1     # התו המשותף מאריך את הפתרון האלכסוני\n            else:\n                cur[j] = max(prev[j], cur[j - 1])\n        prev = cur\n    return prev[m]\n",
  "explanation": "<p>יחס הנסיגה הוא הלב:</p>\n<pre>אם a[i-1] == b[j-1]:  dp[i][j] = dp[i-1][j-1] + 1\nאחרת:                 dp[i][j] = max(dp[i-1][j], dp[i][j-1])</pre>\n<p>למה מותר להוסיף 1 בלי לבדוק אפשרויות אחרות כשהתווים שווים? כי תמיד קיים פתרון אופטימלי\nשמזווג את שני התווים האחרונים הזהים — אם ה-LCS לא מזווג אותם, אפשר להחליף את הזיווג האחרון\nבו מבלי לקצר את התוצאה.</p>\n<p>השורה <code>dp[0][*]</code> ו-<code>dp[*][0]</code> היא אפסים: LCS עם מחרוזת ריקה הוא 0.\nכאן משתמשים ב\"שתי שורות מתגלגלות\" ולכן המקום לינארי.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n*m)</code>, מקום <code>O(m)</code>.</p>",
  "tests": [
   {
    "name": "דוגמה בסיסית",
    "code": "assert solve('abcde', 'ace') == 3, 'ציפינו 3'"
   },
   {
    "name": "מחרוזות זהות",
    "code": "assert solve('abc', 'abc') == 3, 'ציפינו 3'"
   },
   {
    "name": "אין תו משותף",
    "code": "assert solve('abc', 'def') == 0, 'ציפינו 0'"
   },
   {
    "name": "מקרה קצה: מחרוזת ריקה",
    "code": "assert solve('', 'abc') == 0, 'ציפינו 0'"
   },
   {
    "name": "מקרה קלאסי",
    "code": "assert solve('AGGTAB', 'GXTXAYB') == 4, 'ציפינו 4'"
   }
  ]
 },
 {
  "id": 178,
  "num": 178,
  "level": 7,
  "title": "מרחק עריכה",
  "diff": "expert",
  "points": 60,
  "tags": [
   "תכנון דינמי",
   "edit distance",
   "מחרוזות"
  ],
  "desc": "<p><b>מרחק עריכה</b> (Levenshtein distance) הוא מספר הפעולות המינימלי שהופך מחרוזת אחת\nלשנייה, כאשר הפעולות המותרות הן: <b>הוספת</b> תו, <b>מחיקת</b> תו, או <b>החלפת</b> תו.</p>\n<p>כתוב פונקציה <code>solve(a, b)</code> שמחזירה את המרחק.</p>\n<pre>solve(\"horse\", \"ros\")            -&gt; 3\n# horse -&gt; rorse (החלפה) -&gt; rose (מחיקה) -&gt; ros (מחיקה)\nsolve(\"intention\", \"execution\")  -&gt; 5\nsolve(\"same\", \"same\")            -&gt; 0\nsolve(\"\", \"abc\")                 -&gt; 3</pre>",
  "hint": "טבלה <code>dp[i][j]</code> = המרחק בין <code>a[:i]</code> ל-<code>b[:j]</code>.\nשורת הבסיס והעמודה הראשונה הן פשוט <code>0,1,2,3...</code> (למחוק/להוסיף הכל).\nאם התווים האחרונים שווים — אין עלות ופשוט לוקחים את האלכסון. אחרת שוקלים שלוש\nאפשרויות ומוסיפים 1: אלכסון (החלפה), למעלה (מחיקה), שמאלה (הוספה).",
  "starter": "def solve(a, b):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(a, b):\n    n = len(a)\n    m = len(b)\n    prev = list(range(m + 1))            # dp[0][j] = j: להוסיף j תווים\n    for i in range(1, n + 1):\n        cur = [i] + [0] * m              # dp[i][0] = i: למחוק i תווים\n        for j in range(1, m + 1):\n            if a[i - 1] == b[j - 1]:\n                cur[j] = prev[j - 1]                       # ללא עלות\n            else:\n                cur[j] = 1 + min(prev[j - 1],   # החלפה\n                                 prev[j],       # מחיקה מ-a\n                                 cur[j - 1])    # הוספה ל-a\n        prev = cur\n    return prev[m]\n",
  "explanation": "<p>הרעיון: מסתכלים רק על התו האחרון של כל קידומת. אם הוא זהה בשתיהן, אין מה לעשות איתו\nוהבעיה מצטמצמת לאלכסון. אם לא, כל אחת משלוש הפעולות מצמצמת את הבעיה בדיוק בצעד אחד:</p>\n<ul>\n<li><b>החלפה</b> — שני התווים נעלמים יחד: <code>dp[i-1][j-1] + 1</code></li>\n<li><b>מחיקה</b> מ-<code>a</code> - נעלם תו אחד מ-<code>a</code>: <code>dp[i-1][j] + 1</code></li>\n<li><b>הוספה</b> ל-<code>a</code> - נעלם תו אחד מ-<code>b</code>: <code>dp[i][j-1] + 1</code></li>\n</ul>\n<p>תנאי הקצה חשובים לא פחות: מרחק ממחרוזת ריקה שווה לאורך השנייה.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n*m)</code>, מקום <code>O(m)</code> בזכות שתי השורות המתגלגלות.</p>",
  "tests": [
   {
    "name": "דוגמה קלאסית",
    "code": "assert solve('horse', 'ros') == 3, 'ציפינו 3'"
   },
   {
    "name": "מחרוזות ארוכות",
    "code": "assert solve('intention', 'execution') == 5, 'ציפינו 5'"
   },
   {
    "name": "מקרה קצה: ריקה מול מלאה",
    "code": "assert solve('', 'abc') == 3, 'ציפינו 3'"
   },
   {
    "name": "זהות",
    "code": "assert solve('same', 'same') == 0, 'ציפינו 0'"
   },
   {
    "name": "מחיקה בודדת",
    "code": "assert solve('a', '') == 1, 'ציפינו 1'"
   }
  ]
 },
 {
  "id": 179,
  "num": 179,
  "level": 7,
  "title": "תת-מחרוזת פלינדרומית ארוכה ביותר",
  "diff": "expert",
  "points": 60,
  "tags": [
   "מחרוזות",
   "פלינדרום",
   "התרחבות ממרכז"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(s)</code> שמחזירה את תת-המחרוזת <b>הרצופה</b> הארוכה ביותר\nשהיא פלינדרום (נקראת אותו דבר משני הכיוונים). אם יש כמה באותו אורך — החזר את\n<b>השמאלית ביותר</b>.</p>\n<pre>solve(\"babad\")             -&gt; \"bab\"\nsolve(\"cbbd\")              -&gt; \"bb\"\nsolve(\"forgeeksskeegfor\")  -&gt; \"geeksskeeg\"\nsolve(\"\")                  -&gt; \"\"\nsolve(\"a\")                 -&gt; \"a\"</pre>\n<p>שים לב: <b>תת-מחרוזת</b> (substring) היא רצף עוקב, בניגוד ל<b>תת-סדרה</b> (subsequence)\nמהתרגילים הקודמים.</p>",
  "hint": "לכל פלינדרום יש מרכז. עבור על כל מרכז אפשרי והתרחב החוצה כל עוד התווים משני הצדדים\nשווים. יש שני סוגי מרכזים: תו בודד (פלינדרום באורך אי-זוגי) והרווח שבין שני תווים\n(אורך זוגי) — חייבים לטפל בשניהם. שמור את אינדקס ההתחלה ואת האורך של הטוב ביותר שנמצא.",
  "starter": "def solve(s):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(s):\n    if not s:\n        return \"\"\n    start = 0\n    length = 1\n    for center in range(len(s)):\n        # (center, center) = מרכז אי-זוגי, (center, center+1) = מרכז זוגי\n        for lo0, hi0 in ((center, center), (center, center + 1)):\n            lo = lo0\n            hi = hi0\n            while lo >= 0 and hi < len(s) and s[lo] == s[hi]:\n                lo -= 1\n                hi += 1\n            # אחרי הלולאה הפלינדרום הוא s[lo+1:hi], באורך hi-lo-1\n            if hi - lo - 1 > length:\n                length = hi - lo - 1\n                start = lo + 1\n    return s[start:start + length]\n",
  "explanation": "<p>גישת <b>ההתרחבות ממרכז</b> (expand around center) מנצלת את התכונה הבסיסית של פלינדרום:\nאם <code>s[lo..hi]</code> פלינדרום ו-<code>s[lo-1] == s[hi+1]</code>, אז גם\n<code>s[lo-1..hi+1]</code> פלינדרום. לכן מספיק לבדוק <code>2n-1</code> מרכזים אפשריים\n(<code>n</code> תווים ו-<code>n-1</code> רווחים ביניהם) ולהתרחב מכל אחד עד שנשבר השוויון.</p>\n<p>אחרי שהלולאה נעצרת, <code>lo</code> ו-<code>hi</code> כבר \"חרגו\" צעד אחד לכל צד, ולכן\nהפלינדרום הוא <code>s[lo+1:hi]</code> באורך <code>hi - lo - 1</code>. ההשוואה\n<code>&gt;</code> (ולא <code>&gt;=</code>) שומרת על התוצאה השמאלית ביותר.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n²)</code> במקרה הגרוע, מקום <code>O(1)</code> - טוב יותר\nמפתרון ה-DP הריבועי בזיכרון. (קיים גם אלגוריתם Manacher בזמן לינארי.)</p>",
  "tests": [
   {
    "name": "שתי תשובות אפשריות",
    "code": "assert solve('babad') == 'bab', 'ציפינו את השמאלית ביותר'"
   },
   {
    "name": "פלינדרום זוגי",
    "code": "assert solve('cbbd') == 'bb', 'ציפינו bb'"
   },
   {
    "name": "מקרה קצה: מחרוזת ריקה",
    "code": "assert solve('') == '', 'ציפינו מחרוזת ריקה'"
   },
   {
    "name": "תו בודד",
    "code": "assert solve('a') == 'a', 'ציפינו a'"
   },
   {
    "name": "פלינדרום ארוך בתוך טקסט",
    "code": "assert solve('forgeeksskeegfor') == 'geeksskeeg', 'ציפינו geeksskeeg'"
   }
  ]
 },
 {
  "id": 180,
  "num": 180,
  "level": 7,
  "title": "חלוקה לשתי קבוצות בעלות סכום שווה",
  "diff": "expert",
  "points": 60,
  "tags": [
   "תכנון דינמי",
   "subset sum",
   "קבוצות"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums)</code> שמחזירה <code>True</code> אם אפשר לחלק את\nהמספרים (כולם אי-שליליים) לשתי קבוצות זרות שסכומן שווה, ו-<code>False</code> אחרת.\nכל מספר חייב להיות בדיוק באחת הקבוצות.</p>\n<pre>solve([1, 5, 11, 5])  -&gt; True     # [11] מול [1, 5, 5]\nsolve([1, 2, 3, 5])   -&gt; False\nsolve([])             -&gt; True     # שתי קבוצות ריקות, סכום 0 = 0\nsolve([1, 1, 1])      -&gt; False    # סכום אי-זוגי</pre>",
  "hint": "אם הסכום הכולל אי-זוגי — אפשר לענות מיד. אחרת השאלה מצטמצמת ל: האם קיימת תת-קבוצה\nשסכומה בדיוק חצי מהסכום? זו בעיית subset-sum, שהיא תיק גב 0/1 שבו המשקל שווה לערך.\nאפשר לייצג את קבוצת הסכומים הניתנים להשגה בעזרת <code>set</code> ולהרחיב אותה מספר אחר מספר.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    total = sum(nums)\n    if total % 2 == 1:          # סכום אי-זוגי לא ניתן לחלוקה שווה\n        return False\n    half = total // 2\n    reachable = set([0])        # כל הסכומים שאפשר להרכיב עד כה\n    for x in nums:\n        updated = set(reachable)\n        for r in reachable:\n            if r + x <= half:   # גיזום: אין טעם לעבור את החצי\n                updated.add(r + x)\n        reachable = updated\n        if half in reachable:\n            return True\n    return half in reachable\n",
  "explanation": "<p>הצמצום המרכזי: חלוקה לשתי קבוצות שוות קיימת <b>אם ורק אם</b> קיימת תת-קבוצה שסכומה\n<code>total/2</code> - כי אז המשלים שלה מסתכם באותו דבר. מכאן ואילך זו בעיית\n<b>subset sum</b> קלאסית.</p>\n<p>במקום מערך בוליאני <code>dp</code> אפשר להחזיק <code>set</code> של כל הסכומים שניתן\nלהרכיב. בכל צעד הקבוצה גדלה: לכל סכום קיים <code>r</code> אפשר להוסיף <code>r + x</code>.\nבניית <code>updated</code> כעותק חדש מונעת שימוש חוזר באותו מספר באותו סיבוב.</p>\n<p>הגיזום <code>r + x &lt;= half</code> חוסם את הקבוצה ל-<code>half+1</code> ערכים לכל היותר.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n * total)</code>, מקום <code>O(total)</code> -\nזהו זמן <b>פסאודו-פולינומי</b>: הוא תלוי בגודל המספרים, לא רק בכמותם.</p>",
  "tests": [
   {
    "name": "ניתן לחלוקה",
    "code": "assert solve([1, 5, 11, 5]) == True, 'ציפינו True'"
   },
   {
    "name": "לא ניתן לחלוקה",
    "code": "assert solve([1, 2, 3, 5]) == False, 'ציפינו False'"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == True, 'שתי קבוצות ריקות'"
   },
   {
    "name": "זוג זהה",
    "code": "assert solve([2, 2]) == True, 'ציפינו True'"
   },
   {
    "name": "סכום אי-זוגי",
    "code": "assert solve([1, 1, 1]) == False, 'ציפינו False'"
   }
  ]
 },
 {
  "id": 181,
  "num": 181,
  "level": 7,
  "title": "מסלולים בגריד עם מכשולים",
  "diff": "expert",
  "points": 60,
  "tags": [
   "תכנון דינמי",
   "מטריצות",
   "ספירה"
  ],
  "desc": "<p>נתונה מטריצה <code>grid</code> של <code>0</code> (משבצת פנויה) ו-<code>1</code> (מכשול).\nרובוט מתחיל בפינה השמאלית-עליונה ורוצה להגיע לפינה הימנית-תחתונה, כשהוא יכול לזוז\n<b>רק ימינה או למטה</b>.</p>\n<p>כתוב פונקציה <code>solve(grid)</code> שמחזירה את מספר המסלולים השונים.</p>\n<pre>solve([[0,0,0],\n       [0,1,0],\n       [0,0,0]])   -&gt; 2\n\nsolve([[0,1],\n       [0,0]])     -&gt; 1\n\nsolve([[1]])       -&gt; 0     # ההתחלה חסומה\nsolve([])          -&gt; 0</pre>",
  "hint": "בלי מכשולים מספר המסלולים למשבצת הוא סכום המסלולים למשבצת שמעליה ולזו שמשמאלה.\nמכשול פשוט מאפס את המשבצת. אפשר להסתפק בשורה אחת של <code>dp</code> שמתעדכנת במקום:\nכשמעבדים שורה חדשה, <code>dp[j]</code> עדיין מחזיק את הערך של השורה הקודמת ו-<code>dp[j-1]</code>\nכבר מעודכן לשורה הנוכחית — בדיוק שני השכנים הדרושים.",
  "starter": "def solve(grid):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(grid):\n    if not grid or not grid[0]:\n        return 0\n    n = len(grid)\n    m = len(grid[0])\n    if grid[0][0] == 1:\n        return 0\n    dp = [0] * m\n    dp[0] = 1                    # נקודת המוצא\n    for i in range(n):\n        for j in range(m):\n            if grid[i][j] == 1:\n                dp[j] = 0        # למשבצת חסומה אין מסלולים\n            elif j > 0:\n                dp[j] += dp[j - 1]   # מלמעלה (הערך הישן) + משמאל\n    return dp[m - 1]\n",
  "explanation": "<p>יחס הנסיגה טריוויאלי כמעט: <code>dp[i][j] = dp[i-1][j] + dp[i][j-1]</code>, ואם המשבצת\nחסומה אז <code>dp[i][j] = 0</code>. זהו משולש פסקל עם חורים.</p>\n<p>הדחיסה לשורה אחת עובדת בזכות סדר הסריקה: כשמגיעים ל-<code>dp[j]</code> בשורה\n<code>i</code>, התא עדיין מכיל את הערך של שורה <code>i-1</code> (השכן מלמעלה), ואילו\n<code>dp[j-1]</code> כבר עודכן בשורה הנוכחית (השכן משמאל). לכן <code>dp[j] += dp[j-1]</code>\nמבצע בדיוק את הסכום הנדרש.</p>\n<p><code>j == 0</code> מטופל בנפרד: בעמודה הראשונה אין שכן משמאל, ולכן הערך פשוט נשמר\n(או מתאפס אם יש מכשול) — וזה מבטא נכון את העובדה שמכשול בעמודה הראשונה חוסם את כל\nמה שמתחתיו.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n*m)</code>, מקום <code>O(m)</code>.</p>",
  "tests": [
   {
    "name": "מכשול במרכז",
    "code": "assert solve([[0,0,0],[0,1,0],[0,0,0]]) == 2, 'ציפינו 2'"
   },
   {
    "name": "גריד קטן",
    "code": "assert solve([[0,1],[0,0]]) == 1, 'ציפינו 1'"
   },
   {
    "name": "מקרה קצה: התחלה חסומה",
    "code": "assert solve([[1]]) == 0, 'ציפינו 0'"
   },
   {
    "name": "משבצת אחת פנויה",
    "code": "assert solve([[0]]) == 1, 'ציפינו 1'"
   },
   {
    "name": "שורה חוסמת",
    "code": "assert solve([[0,0],[1,1],[0,0]]) == 0, 'ציפינו 0'"
   }
  ]
 },
 {
  "id": 182,
  "num": 182,
  "level": 7,
  "title": "האם קיים מסלול בגרף",
  "diff": "expert",
  "points": 60,
  "tags": [
   "גרפים",
   "DFS",
   "מילונים"
  ],
  "desc": "<p>גרף מיוצג כ<b>רשימת שכנויות</b> (adjacency list) — מילון שממפה כל צומת לרשימת שכניו.\nכתוב פונקציה <code>solve(graph, start, end)</code> שמחזירה <code>True</code> אם קיים\nמסלול מ-<code>start</code> ל-<code>end</code>, ו-<code>False</code> אחרת.</p>\n<p>אם אחד הצמתים כלל אינו קיים בגרף — החזר <code>False</code>. צומת תמיד מחובר לעצמו,\nכלומר <code>solve(graph, \"a\", \"a\")</code> הוא <code>True</code> כש-<code>\"a\"</code> קיים.</p>\n<pre>g = {\"a\": [\"b\", \"c\"], \"b\": [\"a\", \"d\"], \"c\": [\"a\"], \"d\": [\"b\"], \"e\": []}\nsolve(g, \"a\", \"d\")    -&gt; True     # a -&gt; b -&gt; d\nsolve(g, \"a\", \"e\")    -&gt; False\nsolve(g, \"e\", \"e\")    -&gt; True\nsolve(g, \"a\", \"zzz\")  -&gt; False</pre>",
  "hint": "סריקה לעומק (DFS) עם מחסנית מפורשת: דוחפים את הצומת ההתחלתי, ובכל סיבוב שולפים\nצומת, בודקים אם הוא היעד, ודוחפים את שכניו. הכרחי להחזיק <code>set</code> של צמתים\nשכבר נראו — בלעדיו מעגל בגרף יגרום ללולאה אינסופית. סמן צומת כ\"נראה\" ברגע שדוחפים אותו.",
  "starter": "def solve(graph, start, end):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(graph, start, end):\n    if start not in graph or end not in graph:\n        return False\n    seen = set([start])\n    stack = [start]\n    while stack:\n        node = stack.pop()          # DFS: שולפים מהסוף\n        if node == end:\n            return True\n        for neighbour in graph[node]:\n            if neighbour not in seen:\n                seen.add(neighbour)   # מסמנים בעת הדחיפה - מונע כפילויות במחסנית\n                stack.append(neighbour)\n    return False\n",
  "explanation": "<p>שאלת ה\"האם קיים מסלול\" היא בדיקת <b>קשירות</b>: מספיק לסרוק את כל מה שניתן להגיע אליו\nמ-<code>start</code> ולבדוק אם היעד בדרך. גם DFS (מחסנית) וגם BFS (תור) עונים נכון;\nDFS נוח יותר כי אפשר לממש אותו עם רשימה רגילה.</p>\n<p>שתי נקודות קריטיות:</p>\n<ul>\n<li><b>קבוצת <code>seen</code></b> — בלעדיה גרף עם מעגל (כמו a-b-a בדוגמה) גורם ללולאה\nאינסופית. סימון בזמן הדחיפה, ולא בזמן השליפה, מונע גם הכנסות כפולות של אותו צומת.</li>\n<li><b>הבדיקה <code>node == end</code></b> מתבצעת אחרי השליפה, ולכן <code>start == end</code>\nמוחזר נכון כ-<code>True</code> כבר בסיבוב הראשון.</li>\n</ul>\n<p><b>סיבוכיות:</b> זמן <code>O(V + E)</code> - כל צומת נסרק פעם אחת וכל צלע נבחנת פעם או\nפעמיים; מקום <code>O(V)</code>.</p>",
  "tests": [
   {
    "name": "מסלול קיים",
    "code": "g = {'a': ['b','c'], 'b': ['a','d'], 'c': ['a'], 'd': ['b'], 'e': []}\nassert solve(g, 'a', 'd') == True, 'ציפינו True'"
   },
   {
    "name": "רכיב מנותק",
    "code": "g = {'a': ['b','c'], 'b': ['a','d'], 'c': ['a'], 'd': ['b'], 'e': []}\nassert solve(g, 'a', 'e') == False, 'ציפינו False'"
   },
   {
    "name": "צומת אל עצמו",
    "code": "g = {'a': ['b'], 'b': ['a'], 'e': []}\nassert solve(g, 'e', 'e') == True, 'ציפינו True'"
   },
   {
    "name": "מקרה קצה: צומת לא קיים",
    "code": "g = {'a': ['b'], 'b': ['a']}\nassert solve(g, 'a', 'zzz') == False, 'ציפינו False'"
   },
   {
    "name": "מקרה קצה: גרף ריק",
    "code": "assert solve({}, 'a', 'a') == False, 'ציפינו False'"
   }
  ]
 },
 {
  "id": 183,
  "num": 183,
  "level": 7,
  "title": "ספירת רכיבי קשירות",
  "diff": "expert",
  "points": 60,
  "tags": [
   "גרפים",
   "DFS",
   "רכיבי קשירות"
  ],
  "desc": "<p>נתון גרף <b>לא מכוון</b> עם <code>n</code> צמתים שממוספרים <code>0..n-1</code>, ורשימת\nצלעות <code>edges</code> שבה כל צלע היא זוג <code>[a, b]</code>.</p>\n<p>כתוב פונקציה <code>solve(n, edges)</code> שמחזירה את מספר <b>רכיבי הקשירות</b> —\nכלומר לכמה \"איים\" נפרד הגרף, כשכל צומת מבודד נחשב רכיב בפני עצמו.</p>\n<pre>solve(5, [[0,1],[1,2],[3,4]])   -&gt; 2     # {0,1,2} ו-{3,4}\nsolve(4, [])                    -&gt; 4     # ארבעה צמתים מבודדים\nsolve(3, [[0,1],[1,2],[0,2]])   -&gt; 1\nsolve(0, [])                    -&gt; 0</pre>",
  "hint": "קודם בנה רשימת שכנויות מהצלעות — וזכור שהגרף לא מכוון, כלומר כל צלע נרשמת\n<b>לשני הכיוונים</b>. אחר כך עבור על כל הצמתים: כל צומת שעוד לא נסרק פותח רכיב חדש,\nמגדילים מונה ומריצים ממנו סריקה שמסמנת את כל הרכיב.",
  "starter": "def solve(n, edges):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(n, edges):\n    adj = {i: [] for i in range(n)}\n    for a, b in edges:\n        adj[a].append(b)\n        adj[b].append(a)          # גרף לא מכוון: שני הכיוונים\n\n    seen = set()\n    count = 0\n    for source in range(n):\n        if source in seen:\n            continue\n        count += 1                # צומת חדש שלא נראה = רכיב חדש\n        stack = [source]\n        seen.add(source)\n        while stack:\n            node = stack.pop()\n            for neighbour in adj[node]:\n                if neighbour not in seen:\n                    seen.add(neighbour)\n                    stack.append(neighbour)\n    return count\n",
  "explanation": "<p>הרעיון: סריקה אחת (DFS או BFS) מגלה בדיוק רכיב קשירות אחד — כל מה שניתן להגיע אליו\nמנקודת המוצא. לכן מספר <b>ההפעלות</b> של הסריקה הוא מספר הרכיבים.</p>\n<p>ה-<code>set</code> המשותף <code>seen</code> הוא מה שמחבר בין ההפעלות: הוא לא מאותחל\nמחדש, ולכן צומת שכבר שויך לרכיב לעולם לא יפתח רכיב נוסף.</p>\n<p>שלב בניית רשימת השכנויות חשוב בפני עצמו: רשימת צלעות היא ייצוג לא נוח לסריקה, כי כדי\nלמצוא את שכני צומת צריך לעבור על כל הצלעות. ההמרה למילון של רשימות עולה\n<code>O(E)</code> פעם אחת ומאפשרת גישה מיידית לשכנים.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(V + E)</code>, מקום <code>O(V + E)</code>.</p>",
  "tests": [
   {
    "name": "שני רכיבים",
    "code": "assert solve(5, [[0,1],[1,2],[3,4]]) == 2, 'ציפינו 2'"
   },
   {
    "name": "מקרה קצה: בלי צלעות",
    "code": "assert solve(4, []) == 4, 'ציפינו 4'"
   },
   {
    "name": "מקרה קצה: גרף ריק",
    "code": "assert solve(0, []) == 0, 'ציפינו 0'"
   },
   {
    "name": "משולש",
    "code": "assert solve(3, [[0,1],[1,2],[0,2]]) == 1, 'ציפינו 1'"
   },
   {
    "name": "צומת יחיד",
    "code": "assert solve(1, []) == 1, 'ציפינו 1'"
   }
  ]
 },
 {
  "id": 184,
  "num": 184,
  "level": 7,
  "title": "היקף האי במטריצה",
  "diff": "expert",
  "points": 60,
  "tags": [
   "גרפים",
   "מטריצות",
   "סריקה"
  ],
  "desc": "<p>נתונה רשת <code>grid</code> של 0 ו-1, שבה 1 היא יבשה ו-0 מים. ברשת יש <b>בדיוק אי אחד</b> (רכיב קשיר אחד של יבשה, בשכנות אנכית ואופקית), ואין בתוכו אגמים. החזר את <b>היקף</b> האי.</p><p>היקף = מספר הצלעות של ריבועי היבשה שגובלות במים או ביציאה מהרשת.</p><pre>grid = [[0,1,0,0],\n        [1,1,1,0],\n        [0,1,0,0],\n        [1,1,0,0]]\nsolve(grid) -> 16</pre><p>שים לב: זו <b>לא</b> בעיית ספירת איים (תרגיל 168). כאן אין צורך בסריקה לעומק בכלל — יש פתרון ישיר ב-<code>O(שורות × עמודות)</code> בלי מבני עזר.</p>",
  "hint": "<p>כל ריבוע יבשה תורם 4 צלעות. אבל כל <b>גבול משותף</b> בין שני ריבועי יבשה סמוכים מבטל 2 צלעות — אחת מכל צד. ספור את הריבועים ואת הגבולות המשותפים, ותקבל את התשובה בלי אף סריקה רקורסיבית.</p>",
  "starter": "def solve(grid):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(grid):\n    if not grid or not grid[0]:\n        return 0\n    rows = len(grid)\n    cols = len(grid[0])\n    land = 0        # מספר ריבועי היבשה\n    shared = 0      # מספר הגבולות המשותפים בין שני ריבועי יבשה\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] != 1:\n                continue\n            land += 1\n            # סופרים רק שכן מלמעלה ומשמאל, כדי לא לספור אותו גבול פעמיים\n            if r > 0 and grid[r - 1][c] == 1:\n                shared += 1\n            if c > 0 and grid[r][c - 1] == 1:\n                shared += 1\n    return land * 4 - shared * 2",
  "explanation": "<p>הרעיון: מתחילים מהנחה שכל ריבוע יבשה עומד לבדו ותורם <code>4</code> צלעות. ואז מתקנים: כל פעם ששני ריבועי יבשה נוגעים, הגבול ביניהם <b>אינו</b> חלק מההיקף — והוא מבטל צלע אחת אצל כל אחד מהם, כלומר <code>2</code> בסך הכול.</p><p><b>למה סופרים רק למעלה ושמאלה?</b> אחרת כל גבול ייספר פעמיים — פעם מכל אחד משני הריבועים שמשתתפים בו. בדיקת שני כיוונים בלבד מבטיחה שכל גבול נספר בדיוק פעם אחת.</p><p>זו דוגמה יפה לכך שלא כל בעיית רשת דורשת <code>BFS</code> או <code>DFS</code>: התשובה כאן היא <b>ספירה מקומית</b>, ולכן הסיבוכיות היא <code>O(rows × cols)</code> בזמן ו-<code>O(1)</code> במקום — בלי תור, בלי מחסנית ובלי סט של תאים שביקרנו בהם.</p>",
  "tests": [
   {
    "name": "דוגמה מהשאלה",
    "code": "grid = [[0,1,0,0],[1,1,1,0],[0,1,0,0],[1,1,0,0]]\nassert solve(grid) == 16"
   },
   {
    "name": "תא בודד ורשת ריקה",
    "code": "assert solve([[1]]) == 4\nassert solve([[0]]) == 0\nassert solve([]) == 0"
   },
   {
    "name": "שורה ועמודה",
    "code": "assert solve([[1,1,1]]) == 8\nassert solve([[1],[1],[1]]) == 8"
   },
   {
    "name": "ריבוע מלא",
    "code": "assert solve([[1,1],[1,1]]) == 8\nassert solve([[1,1,1],[1,1,1],[1,1,1]]) == 12"
   },
   {
    "name": "קלט גדול",
    "code": "n = 60\nbig = [[1] * n for _ in range(n)]\nassert solve(big) == 4 * n\nassert solve([[1] * 200]) == 2 * 200 + 2"
   }
  ]
 },
 {
  "id": 185,
  "num": 185,
  "level": 7,
  "title": "מסלול קצר ביותר בלבירינת",
  "diff": "expert",
  "points": 60,
  "tags": [
   "גרפים",
   "BFS",
   "מטריצות"
  ],
  "desc": "<p>נתונה מטריצה שבה <code>0</code> = מעבר פנוי ו-<code>1</code> = קיר. כתוב פונקציה\n<code>solve(grid)</code> שמחזירה את <b>מספר המשבצות</b> במסלול הקצר ביותר מהפינה\nהשמאלית-עליונה <code>(0,0)</code> אל הפינה הימנית-תחתונה, בתנועה אופקית ואנכית בלבד.\nאם אין מסלול — החזר <code>-1</code>.</p>\n<p>אורך המסלול נספר <b>כולל</b> משבצת ההתחלה והסיום.</p>\n<pre>solve([[0,0,0],\n       [1,1,0],\n       [0,0,0]])   -&gt; 5\n\nsolve([[0,1],\n       [1,0]])     -&gt; -1\nsolve([[0]])       -&gt; 1\nsolve([[1,0],\n       [0,0]])     -&gt; -1     # ההתחלה חסומה</pre>",
  "hint": "כאן DFS <b>אינו</b> מספיק — הוא ימצא מסלול כלשהו, לא את הקצר ביותר. השתמש ב-BFS\n(סריקה לרוחב) עם <code>collections.deque</code>: הוא מגלה את המשבצות בסדר עולה של מרחק,\nולכן הפעם הראשונה שמגיעים ליעד היא בהכרח הקצרה ביותר. שמור בתור גם את המרחק שנצבר,\nוסמן משבצת כ\"נראתה\" בעת ההכנסה לתור.",
  "starter": "def solve(grid):\n    # כתוב כאן\n    pass\n",
  "solution": "import collections\n\ndef solve(grid):\n    if not grid or not grid[0]:\n        return -1\n    n = len(grid)\n    m = len(grid[0])\n    if grid[0][0] == 1 or grid[n - 1][m - 1] == 1:\n        return -1\n    queue = collections.deque()\n    queue.append((0, 0, 1))          # שורה, עמודה, מרחק שנצבר\n    seen = set([(0, 0)])\n    while queue:\n        r, c, dist = queue.popleft()     # BFS: שולפים מההתחלה\n        if r == n - 1 and c == m - 1:\n            return dist\n        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n            nr = r + dr\n            nc = c + dc\n            if (0 <= nr < n and 0 <= nc < m\n                    and grid[nr][nc] == 0 and (nr, nc) not in seen):\n                seen.add((nr, nc))\n                queue.append((nr, nc, dist + 1))\n    return -1\n",
  "explanation": "<p>ההבדל בין DFS ל-BFS הוא בסוג המבנה: מחסנית מול <b>תור</b>. ב-BFS הצמתים יוצאים מהתור\nלפי סדר המרחק מנקודת המוצא — קודם כל מה שבמרחק 1, אחר כך 2 וכן הלאה. תכונה זו\n(<i>גלי התפשטות</i>) היא שמבטיחה שהמפגש הראשון עם היעד הוא דרך המסלול הקצר ביותר.\nזה נכון כל עוד לכל הצלעות אותו משקל — וכאן כל צעד עולה 1.</p>\n<p><code>collections.deque</code> נחוץ כי <code>list.pop(0)</code> הוא\n<code>O(n)</code> ויהפוך את הסריקה לריבועית; <code>popleft</code> הוא <code>O(1)</code>.</p>\n<p>הסימון ב-<code>seen</code> בעת <b>ההכנסה</b> ולא בעת השליפה קריטי: אחרת אותה משבצת\nעלולה להיכנס לתור פעמים רבות דרך שכנים שונים.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n*m)</code>, מקום <code>O(n*m)</code>.</p>",
  "tests": [
   {
    "name": "מסלול עוקף קיר",
    "code": "assert solve([[0,0,0],[1,1,0],[0,0,0]]) == 5, 'ציפינו 5'"
   },
   {
    "name": "אין מסלול",
    "code": "assert solve([[0,1],[1,0]]) == -1, 'ציפינו -1'"
   },
   {
    "name": "מקרה קצה: משבצת אחת",
    "code": "assert solve([[0]]) == 1, 'ציפינו 1'"
   },
   {
    "name": "מקרה קצה: התחלה חסומה",
    "code": "assert solve([[1,0],[0,0]]) == -1, 'ציפינו -1'"
   },
   {
    "name": "מסלול ארוך",
    "code": "assert solve([[0,0,0,0],[1,1,1,0],[0,0,0,0]]) == 6, 'ציפינו 6'"
   }
  ]
 },
 {
  "id": 186,
  "num": 186,
  "level": 7,
  "title": "זיהוי מעגל בגרף מכוון",
  "diff": "expert",
  "points": 60,
  "tags": [
   "גרפים",
   "DFS",
   "מעגלים"
  ],
  "desc": "<p>נתון גרף <b>מכוון</b> עם <code>n</code> צמתים <code>0..n-1</code> ורשימת צלעות שבה\n<code>[a, b]</code> פירושה חץ מ-<code>a</code> אל <code>b</code>.</p>\n<p>כתוב פונקציה <code>solve(n, edges)</code> שמחזירה <code>True</code> אם קיים בגרף מעגל\nמכוון, ו-<code>False</code> אחרת. (זו בדיוק השאלה \"האם אפשר לסיים את כל הקורסים\" כאשר\nלכל קורס יש דרישות קדם.)</p>\n<pre>solve(3, [[0,1],[1,2],[2,0]])   -&gt; True     # 0-&gt;1-&gt;2-&gt;0\nsolve(3, [[0,1],[1,2]])         -&gt; False    # שרשרת ישרה\nsolve(2, [[0,0]])               -&gt; True     # לולאה עצמית\nsolve(0, [])                    -&gt; False</pre>\n<p>שים לב: בגרף מכוון, שני מסלולים שמתאחדים (למשל <code>0-&gt;2</code> ו-<code>1-&gt;2</code>)\nאינם מעגל — ולכן \"כבר ביקרתי כאן\" לבדו אינו מספיק כמבחן.</p>",
  "hint": "סמן כל צומת באחד משלושה צבעים: <b>לבן</b> (טרם ביקרנו), <b>אפור</b> (נמצא כרגע במסלול\nהרקורסיה הפעיל) ו<b>שחור</b> (סיימנו אותו ואת כל צאצאיו). מעגל קיים אם ורק אם מגיעים\nלצומת <b>אפור</b> — חזרנו לצומת שעדיין פתוח במסלול הנוכחי. צומת שחור בטוח ואפשר לדלג עליו.",
  "starter": "def solve(n, edges):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(n, edges):\n    adj = {i: [] for i in range(n)}\n    for a, b in edges:\n        adj[a].append(b)              # מכוון: כיוון אחד בלבד\n\n    # 0 = לבן (לא נבדק), 1 = אפור (במסלול הפעיל), 2 = שחור (הושלם)\n    color = [0] * n\n\n    def dfs(u):\n        color[u] = 1\n        for v in adj[u]:\n            if color[v] == 1:         # חזרה לצומת שפתוח במסלול = מעגל\n                return True\n            if color[v] == 0 and dfs(v):\n                return True\n        color[u] = 2                  # סיימנו את כל תת-העץ של u\n        return False\n\n    for node in range(n):\n        if color[node] == 0 and dfs(node):\n            return True\n    return False\n",
  "explanation": "<p>הרעיון המרכזי הוא ההבחנה בין \"ביקרתי בעבר\" ל\"אני נמצא כאן <b>עכשיו</b>\". בגרף מכוון,\nהגעה לצומת שכבר הושלם (שחור) פירושה רק שיש שני מסלולים אליו — זה תקין לחלוטין. לעומת זאת\nהגעה לצומת שנמצא עדיין על מחסנית הרקורסיה (אפור) פירושה שמצאנו דרך חזרה אל עצמנו,\nכלומר <b>מעגל</b>.</p>\n<p>שלושת הצבעים מקודדים בדיוק את זה, ולכן צביעה ל-2 מתבצעת רק <b>אחרי</b> הלולאה על\nהשכנים — זהו הרגע שבו כל היוצא מהצומת נבדק.</p>\n<p>הלולאה החיצונית על כל הצמתים דרושה כי הגרף עשוי להיות לא קשיר, והמעגל יכול להתחבא\nברכיב שאין אליו כניסה מהצומת 0.</p>\n<p>גרף מכוון חסר מעגלים נקרא <b>DAG</b>, ורק עליו ניתן לבצע מיון טופולוגי — זו הסיבה\nשהבדיקה הזו היא הצעד הראשון בכל תזמון משימות עם תלויות.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(V + E)</code>, מקום <code>O(V)</code>.</p>",
  "tests": [
   {
    "name": "מעגל פשוט",
    "code": "assert solve(3, [[0,1],[1,2],[2,0]]) == True, 'ציפינו True'"
   },
   {
    "name": "שרשרת ללא מעגל",
    "code": "assert solve(3, [[0,1],[1,2]]) == False, 'ציפינו False'"
   },
   {
    "name": "מקרה קצה: גרף ריק",
    "code": "assert solve(0, []) == False, 'ציפינו False'"
   },
   {
    "name": "לולאה עצמית",
    "code": "assert solve(2, [[0,0]]) == True, 'ציפינו True'"
   },
   {
    "name": "מעגל ברכיב מנותק",
    "code": "assert solve(4, [[0,1],[2,3],[3,2]]) == True, 'ציפינו True'"
   },
   {
    "name": "מסלולים מתאחדים",
    "code": "assert solve(3, [[0,2],[1,2]]) == False, 'איחוד מסלולים אינו מעגל'"
   }
  ]
 },
 {
  "id": 187,
  "num": 187,
  "level": 7,
  "title": "כל התמורות",
  "diff": "expert",
  "points": 60,
  "tags": [
   "backtracking",
   "רקורסיה",
   "תמורות"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums)</code> שמחזירה רשימה של <b>כל התמורות</b>\n(permutations) של הרשימה הנתונה — כלומר כל הסידורים האפשריים של איבריה. כל תמורה היא\nרשימה בפני עצמה. אפשר להניח שכל האיברים שונים זה מזה.</p>\n<p>הסדר שבו התמורות מוחזרות אינו חשוב, אבל כל תמורה חייבת להופיע <b>בדיוק פעם אחת</b>.</p>\n<pre>solve([1, 2, 3])  -&gt; [[1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1]]\nsolve([5])        -&gt; [[5]]\nsolve([])         -&gt; [[]]      # תמורה אחת: הרשימה הריקה</pre>\n<p>אסור להשתמש ב-<code>itertools.permutations</code> - המטרה היא לממש backtracking.</p>",
  "hint": "כתוב פונקציה פנימית שמקבלת שני דברים: מה שנבנה עד כה, ומה שנשאר לסדר. אם לא נשאר\nכלום — הגענו לתמורה שלמה ומוסיפים <b>עותק</b> שלה לתוצאה (<code>list(current)</code>),\nכי הרשימה עצמה תשתנה בהמשך. אחרת מנסים כל אחד מהאיברים הנותרים כאיבר הבא בתמורה, וחוזרים\nאחורה (backtrack) בעזרת <code>pop</code>.",
  "starter": "def solve(nums):\n    # כתוב כאן (backtracking)\n    pass\n",
  "solution": "def solve(nums):\n    result = []\n\n    def back(current, remaining):\n        if not remaining:                  # תמורה שלמה\n            result.append(list(current))   # עותק! current ישתנה בהמשך\n            return\n        for i in range(len(remaining)):\n            current.append(remaining[i])\n            # ממשיכים עם כל הנותרים חוץ מהאיבר שנבחר\n            back(current, remaining[:i] + remaining[i + 1:])\n            current.pop()                  # backtrack: מבטלים את הבחירה\n\n    back([], list(nums))\n    return result\n",
  "explanation": "<p><b>Backtracking</b> הוא חיפוש שיטתי בעץ ההחלטות: בכל רמה בוחרים איבר, יורדים לעומק,\nובחזרה <b>מבטלים</b> את הבחירה כדי לנסות אלטרנטיבה. שלושת המרכיבים הם תמיד אותם שלושה:\n<i>בחירה</i>, <i>קריאה רקורסיבית</i>, <i>ביטול הבחירה</i>.</p>\n<p>שתי מלכודות נפוצות:</p>\n<ul>\n<li><b>שכחת ה-<code>pop</code></b> — בלעדיו <code>current</code> ממשיך לצמוח והתוצאות\nמשתבשות.</li>\n<li><b>הוספה בלי עותק</b> - <code>result.append(current)</code> מוסיף <b>הפניה</b> לאותה\nרשימה, וכל התוצאות יסתיימו כרשימות ריקות אחרי כל ה-<code>pop</code>-ים.</li>\n</ul>\n<p>הפרוסה <code>remaining[:i] + remaining[i+1:]</code> יוצרת את \"כל הנותרים חוץ מ-i\".\nהיא נוחה וברורה, אם כי גרסה יעילה יותר משתמשת במערך <code>used</code> בוליאני.</p>\n<p><b>סיבוכיות:</b> יש <code>n!</code> תמורות וכל אחת באורך <code>n</code>, ולכן\n<code>O(n * n!)</code> - זמן אקספוננציאלי במהותו, כי גודל הפלט עצמו כזה. עומק הרקורסיה\n<code>O(n)</code>.</p>",
  "tests": [
   {
    "name": "שלושה איברים",
    "code": "assert sorted(solve([1,2,3])) == [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]], 'ציפינו את כל שש התמורות'"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == [[]], 'ציפינו [[]]'"
   },
   {
    "name": "איבר אחד",
    "code": "assert solve([5]) == [[5]], 'ציפינו [[5]]'"
   },
   {
    "name": "כמות התמורות",
    "code": "assert len(solve([1,2,3,4])) == 24, 'ציפינו 24 תמורות'"
   },
   {
    "name": "מחרוזות",
    "code": "assert sorted(solve(['a','b'])) == [['a','b'],['b','a']], 'ציפינו שתי תמורות'"
   }
  ]
 },
 {
  "id": 188,
  "num": 188,
  "level": 7,
  "title": "כל תת-הקבוצות",
  "diff": "expert",
  "points": 60,
  "tags": [
   "backtracking",
   "רקורסיה",
   "קבוצת החזקה"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(nums)</code> שמחזירה את <b>קבוצת החזקה</b> (power set) —\nרשימה של כל תת-הקבוצות של הרשימה, כולל הריקה והמלאה. בכל תת-קבוצה יש לשמור על הסדר\nהמקורי של האיברים.</p>\n<p>הסדר בין תת-הקבוצות אינו חשוב, אך כל אחת מופיעה פעם אחת.</p>\n<pre>solve([1, 2, 3])  -&gt; [[], [1], [1,2], [1,2,3], [1,3], [2], [2,3], [3]]   (בכל סדר)\nsolve([])         -&gt; [[]]\nsolve([7])        -&gt; [[], [7]]</pre>\n<p>לרשימה באורך <code>n</code> יש בדיוק <code>2**n</code> תת-קבוצות.</p>",
  "hint": "לכל איבר יש בדיוק שתי אפשרויות: להיכלל או לא. כתוב רקורסיה שמקבלת אינדקס, ובכל רמה\nמבצעת שתי קריאות — אחת בלי האיבר הנוכחי ואחת איתו (עם <code>append</code> לפני\nו-<code>pop</code> אחרי). כשהאינדקס מגיע לסוף הרשימה, שומרים עותק של מה שנבנה.",
  "starter": "def solve(nums):\n    # כתוב כאן (backtracking)\n    pass\n",
  "solution": "def solve(nums):\n    result = []\n\n    def back(i, current):\n        if i == len(nums):\n            result.append(list(current))   # עותק של תת-הקבוצה הנוכחית\n            return\n        back(i + 1, current)               # אפשרות א: בלי nums[i]\n        current.append(nums[i])            # אפשרות ב: עם nums[i]\n        back(i + 1, current)\n        current.pop()                      # backtrack\n\n    back(0, [])\n    return result\n",
  "explanation": "<p>ההבדל מתמורות: כאן ההחלטה בכל רמה היא <b>בינארית</b> ולא בחירה מבין הנותרים.\nעץ ההחלטות הוא עץ בינארי מלא בעומק <code>n</code>, ולכן יש <code>2**n</code> עלים —\nבדיוק מספר תת-הקבוצות.</p>\n<p>מכאן גם מגיעה הזהות המוכרת: כל תת-קבוצה מתאימה למחרוזת ביטים באורך <code>n</code>,\nכאשר ביט <code>i</code> אומר \"האם האיבר <code>i</code> נכלל\". זו הסיבה שיש פתרון חלופי\nנטול רקורסיה שעובר על <code>range(2**n)</code> ובודק ביטים.</p>\n<p>שים לב לסימטריה של דפוס ה-backtracking: <code>append</code> לפני הקריאה השנייה,\n<code>pop</code> אחריה, כך שהמצב חוזר בדיוק לקדמותו לפני החזרה לרמה שמעל.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n * 2**n)</code> (זהו גם גודל הפלט), מקום\n<code>O(n)</code> לרקורסיה מעבר לפלט עצמו.</p>",
  "tests": [
   {
    "name": "שלושה איברים",
    "code": "assert sorted(solve([1,2,3])) == [[],[1],[1,2],[1,2,3],[1,3],[2],[2,3],[3]], 'ציפינו את כל שמונה תת-הקבוצות'"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == [[]], 'ציפינו [[]]'"
   },
   {
    "name": "איבר אחד",
    "code": "assert sorted(solve([7])) == [[],[7]], 'ציפינו [[],[7]]'"
   },
   {
    "name": "כמות תת-הקבוצות",
    "code": "assert len(solve([1,2,3,4,5])) == 32, 'ציפינו 32'"
   },
   {
    "name": "הקבוצה המלאה נכללת",
    "code": "assert [1,2,3] in solve([1,2,3]), 'הקבוצה המלאה חייבת להופיע'"
   }
  ]
 },
 {
  "id": 189,
  "num": 189,
  "level": 7,
  "title": "חלוקת מחרוזת לפלינדרומים",
  "diff": "expert",
  "points": 60,
  "tags": [
   "backtracking",
   "מחרוזות",
   "פלינדרום"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(s)</code> שמחזירה את כל הדרכים לחתוך את המחרוזת לחלקים\nרצופים, כך <b>שכל חלק הוא פלינדרום</b>. כל דרך מיוצגת כרשימת המחרוזות לפי סדרן.</p>\n<pre>solve(\"aab\")  -&gt; [[\"a\",\"a\",\"b\"], [\"aa\",\"b\"]]\nsolve(\"abc\")  -&gt; [[\"a\",\"b\",\"c\"]]\nsolve(\"a\")    -&gt; [[\"a\"]]\nsolve(\"\")     -&gt; [[]]        # חלוקה אחת: בלי חלקים</pre>\n<p>הסדר בין החלוקות אינו חשוב.</p>",
  "hint": "רקורסיה על נקודת ההתחלה: מהמיקום <code>start</code> נסה כל חיתוך אפשרי\n<code>s[start:end]</code>. אם החלק הזה פלינדרום — הוסף אותו לרשימה הנוכחית והמשך\nרקורסיבית מ-<code>end</code>. כשמגיעים לסוף המחרוזת, החלוקה שלמה. בדיקת פלינדרום\nקצרה במיוחד בפייתון: השוואה של המחרוזת להיפוך שלה עם פרוסה בצעד <code>-1</code>.",
  "starter": "def solve(s):\n    # כתוב כאן (backtracking)\n    pass\n",
  "solution": "def solve(s):\n    result = []\n\n    def back(start, current):\n        if start == len(s):            # חתכנו את כל המחרוזת\n            result.append(list(current))\n            return\n        for end in range(start + 1, len(s) + 1):\n            piece = s[start:end]\n            if piece == piece[::-1]:   # רק חלק פלינדרומי מותר\n                current.append(piece)\n                back(end, current)     # ממשיכים מיד אחרי החלק\n                current.pop()          # backtrack\n\n    back(0, [])\n    return result\n",
  "explanation": "<p>הבעיה משלבת שני רעיונות: <b>חיפוש ממצה</b> של נקודות החיתוך, ו<b>גיזום</b> (pruning) —\nענף שבו החלק הראשון אינו פלינדרום נזנח מיד, בלי לבזבז זמן על כל החיתוכים שאחריו.\nהגיזום הוא מה שהופך backtracking לשימושי בפועל לעומת \"ייצור הכל וסינון בסוף\".</p>\n<p>המצב הרקורסיבי הוא רק <code>start</code> - המיקום שממנו טרם חתכנו. זו הסיבה שכל\nפתרון מיוצג בדיוק פעם אחת: כל חלוקה היא סדרה יחידה של נקודות חיתוך.</p>\n<p><code>piece[::-1]</code> היא פרוסה בצעד <code>-1</code>, כלומר המחרוזת מהסוף להתחלה.</p>\n<p><b>סיבוכיות:</b> במקרה הגרוע (מחרוזת כמו <code>\"aaaa\"</code>) יש <code>2**(n-1)</code>\nחלוקות, ולכן הזמן אקספוננציאלי: <code>O(n * 2**n)</code>. עומק הרקורסיה\n<code>O(n)</code>.</p>",
  "tests": [
   {
    "name": "שתי חלוקות",
    "code": "assert sorted(solve('aab')) == [['a','a','b'],['aa','b']], 'ציפינו שתי חלוקות'"
   },
   {
    "name": "מקרה קצה: מחרוזת ריקה",
    "code": "assert solve('') == [[]], 'ציפינו [[]]'"
   },
   {
    "name": "תו בודד",
    "code": "assert solve('a') == [['a']], 'ציפינו [[a]]'"
   },
   {
    "name": "אין פלינדרום ארוך",
    "code": "assert sorted(solve('abc')) == [['a','b','c']], 'ציפינו חלוקה אחת'"
   },
   {
    "name": "כמות החלוקות",
    "code": "assert len(solve('aaaa')) == 8, 'ציפינו 8 חלוקות'"
   }
  ]
 },
 {
  "id": 190,
  "num": 190,
  "level": 7,
  "title": "N מלכות",
  "diff": "expert",
  "points": 60,
  "tags": [
   "backtracking",
   "N-Queens",
   "גיזום"
  ],
  "desc": "<p>בעיית <b>N המלכות</b>: כמה דרכים יש להציב <code>n</code> מלכות על לוח\n<code>n x n</code> כך שאף שתיים לא מאיימות זו על זו? מלכה מאיימת על כל השורה, כל העמודה\nושני האלכסונים שלה.</p>\n<p>כתוב פונקציה <code>solve(n)</code> שמחזירה את <b>מספר</b> הפתרונות החוקיים.</p>\n<pre>solve(1)  -&gt; 1\nsolve(2)  -&gt; 0\nsolve(3)  -&gt; 0\nsolve(4)  -&gt; 2\nsolve(8)  -&gt; 92</pre>\n<p>הפתרון חייב לרוץ מהר גם עבור <code>n = 8</code>, כלומר חיפוש ממצה על כל ההצבות\nאינו אפשרי — נדרש גיזום.</p>",
  "hint": "מכיוון שבכל שורה חייבת לעמוד בדיוק מלכה אחת, אפשר להתקדם <b>שורה-שורה</b> ולבחור רק\nאת העמודה. השאלה היחידה היא איך לבדוק איום במהירות: החזק שלוש קבוצות\n(<code>set</code>) — עמודות תפוסות, אלכסונים תפוסים מסוג <code>row - col</code>,\nואלכסונים מסוג <code>row + col</code>. בדיקה והוספה הן <code>O(1)</code>, ואחרי הקריאה\nהרקורסיבית יש להסיר. כדי לספור, השתמש ברשימה בת איבר אחד כמונה (<code>total = [0]</code>) — מונה שהוא משתנה\nרגיל לא יעבוד, כי השמה בתוך פונקציה פנימית יוצרת משתנה מקומי חדש.",
  "starter": "def solve(n):\n    # כתוב כאן (backtracking עם גיזום)\n    pass\n",
  "solution": "def solve(n):\n    cols = set()      # עמודות תפוסות\n    diag1 = set()     # אלכסון \"\\\\\": row - col קבוע\n    diag2 = set()     # אלכסון \"/\": row + col קבוע\n    total = [0]       # מונה בתוך רשימה - כך אפשר לעדכן אותו מתוך הפונקציה הפנימית\n\n    def place(row):\n        if row == n:              # הצבנו מלכה בכל השורות\n            total[0] += 1\n            return\n        for col in range(n):\n            if col in cols or (row - col) in diag1 or (row + col) in diag2:\n                continue          # גיזום: המשבצת מאוימת\n            cols.add(col)\n            diag1.add(row - col)\n            diag2.add(row + col)\n            place(row + 1)\n            cols.remove(col)      # backtrack\n            diag1.remove(row - col)\n            diag2.remove(row + col)\n\n    place(0)\n    return total[0]\n",
  "explanation": "<p>שני רעיונות הופכים את הבעיה מבלתי אפשרית לקלה:</p>\n<p><b>1. צמצום מרחב החיפוש.</b> במקום לבחור <code>n</code> משבצות מתוך <code>n*n</code>,\nמנצלים את העובדה שבכל שורה יש בדיוק מלכה אחת. כך כל פתרון הוא בסך הכול בחירת עמודה\nלכל שורה, והמרחב יורד ל-<code>n**n</code> - ועם הגיזום, הרבה פחות.</p>\n<p><b>2. זיהוי אלכסונים בזמן קבוע.</b> לכל המשבצות על אלכסון יורד יש אותו\n<code>row - col</code>, ולכל המשבצות על אלכסון עולה אותו <code>row + col</code>.\nלכן שלוש קבוצות מספיקות לתשובה מיידית לשאלה \"האם המשבצת מאוימת\" — בלי לסרוק את הלוח.</p>\n<p>הגיזום (<code>continue</code>) קוטע ענפים שלמים מוקדם, וזה ההבדל בין 92 פתרונות\nשמתקבלים במהירות לבין סריקה של מיליארדי הצבות.</p>\n<p>שים לב ש-<code>solve(0)</code> מחזיר 1 — הלוח הריק הוא \"הצבה חוקית\" של אפס מלכות.</p>\n<p><b>סיבוכיות:</b> במקרה הגרוע <code>O(n!)</code> ענפים, אך הגיזום מוריד זאת דרמטית\nבפועל; מקום <code>O(n)</code>.</p>",
  "tests": [
   {
    "name": "לוח 4x4",
    "code": "assert solve(4) == 2, 'ציפינו 2'"
   },
   {
    "name": "אין פתרון",
    "code": "assert solve(2) == 0, 'ציפינו 0'\nassert solve(3) == 0, 'ציפינו 0'"
   },
   {
    "name": "מקרה קצה: לוח 1x1",
    "code": "assert solve(1) == 1, 'ציפינו 1'"
   },
   {
    "name": "לוח 6x6",
    "code": "assert solve(6) == 4, 'ציפינו 4'"
   },
   {
    "name": "לוח 8x8",
    "code": "assert solve(8) == 92, 'ציפינו 92'"
   }
  ]
 },
 {
  "id": 191,
  "num": 191,
  "level": 7,
  "title": "פותר סודוקו 4x4",
  "diff": "expert",
  "points": 60,
  "tags": [
   "backtracking",
   "מטריצות",
   "סודוקו"
  ],
  "desc": "<p>סודוקו מוקטן: לוח <code>4x4</code> שבו יש למלא את הספרות <code>1..4</code> כך שבכל\n<b>שורה</b>, בכל <b>עמודה</b> ובכל <b>ריבוע 2x2</b> (ארבעה ריבועים) כל ספרה מופיעה\nבדיוק פעם אחת. משבצת ריקה מסומנת ב-<code>0</code>.</p>\n<p>כתוב פונקציה <code>solve(board)</code> שמחזירה לוח פתור (רשימת רשימות), או\n<code>None</code> אם אין פתרון. <b>אל תשנה את הלוח שהתקבל</b> — עבוד על עותק.</p>\n<pre>solve([[1,0,0,0],\n       [0,0,3,0],\n       [0,1,0,0],\n       [0,0,0,2]])   -&gt; [[1,3,2,4],\n                         [4,2,3,1],\n                         [2,1,4,3],\n                         [3,4,1,2]]\n\nsolve([[1,1,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]])  -&gt; None</pre>",
  "hint": "עבור על המשבצות לפי אינדקס רץ <code>0..15</code> (<code>row = pos // 4</code>,\n<code>col = pos % 4</code>). אם המשבצת כבר מלאה — המשך לבאה. אחרת נסה כל ספרה חוקית,\nהצב אותה והמשך רקורסיבית; אם הרקורסיה נכשלה, החזר <code>0</code> ונסה את הבאה.\nהפונקציה הרקורסיבית תחזיר <code>True</code>/<code>False</code> - כך אין צורך במשתנה חיצוני.\nפינת הריבוע נמצאת עם <code>(row // 2) * 2</code>.",
  "starter": "def solve(board):\n    # כתוב כאן (backtracking)\n    pass\n",
  "solution": "def solve(board):\n    grid = [row[:] for row in board]      # עותק: לא נוגעים בקלט\n\n    def allowed(r, c, v):\n        for i in range(4):\n            if grid[r][i] == v or grid[i][c] == v:   # שורה ועמודה\n                return False\n        br = (r // 2) * 2                 # פינת הריבוע 2x2\n        bc = (c // 2) * 2\n        for i in range(br, br + 2):\n            for j in range(bc, bc + 2):\n                if grid[i][j] == v:\n                    return False\n        return True\n\n    def back(pos):\n        if pos == 16:                     # כל המשבצות מולאו\n            return True\n        r = pos // 4\n        c = pos % 4\n        if grid[r][c] != 0:               # משבצת נתונה - מדלגים\n            return back(pos + 1)\n        for v in range(1, 5):\n            if allowed(r, c, v):\n                grid[r][c] = v\n                if back(pos + 1):\n                    return True\n                grid[r][c] = 0            # backtrack\n        return False\n\n    if back(0):\n        return grid\n    return None\n",
  "explanation": "<p>זהו backtracking בצורתו הטהורה: <i>בחר ערך חוקי, המשך, ואם נתקעת — בטל ונסה אחר</i>.\nהמבנה שונה משני התרגילים הקודמים בנקודה אחת חשובה: מחפשים <b>פתרון אחד</b> ולא את כולם,\nולכן הרקורסיה מחזירה <code>True</code> ומטפסת החוצה מיד עם ההצלחה הראשונה. הערך המוחזר\nמשמש גם כתחליף נקי למשתנה מצב חיצוני.</p>\n<p>המרת אינדקס רץ לקואורדינטות (<code>pos // 4</code> ו-<code>pos % 4</code>) מאפשרת\nרקורסיה עם פרמטר יחיד במקום שני מדדים ולוגיקת \"מעבר לשורה הבאה\".</p>\n<p>נוסחת פינת הריבוע <code>(r // 2) * 2</code> מעגלת כלפי מטה לכפולה של 2 — הכללה ישירה\nשל <code>(r // 3) * 3</code> בסודוקו רגיל.</p>\n<p>העבודה על <code>grid</code> שהוא עותק (<code>[row[:] for row in board]</code>) חשובה:\nבלעדיה הפונקציה משנה את הרשימה של הקורא — תופעת לוואי לא צפויה.</p>\n<p><b>סיבוכיות:</b> במקרה הגרוע אקספוננציאלית במספר המשבצות הריקות, אך על לוח\n<code>4x4</code> זה מיידי. מקום <code>O(1)</code> מעבר ללוח.</p>",
  "tests": [
   {
    "name": "פתרון לוח חלקי",
    "code": "assert solve([[1,0,0,0],[0,0,3,0],[0,1,0,0],[0,0,0,2]]) == [[1,3,2,4],[4,2,3,1],[2,1,4,3],[3,4,1,2]], 'לוח פתור שגוי'"
   },
   {
    "name": "לוח שכבר מלא",
    "code": "assert solve([[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]]) == [[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]], 'לוח מלא חוקי חוזר כמו שהוא'"
   },
   {
    "name": "מקרה קצה: אין פתרון",
    "code": "assert solve([[1,1,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]) == None, 'ציפינו None'\nassert solve([[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]]) is not None, 'לוח חוקי חייב להיפתר'"
   },
   {
    "name": "לוח ריק לגמרי",
    "code": "res = solve([[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]])\nassert res is not None and sorted(res[0]) == [1,2,3,4] and sorted(res[2]) == [1,2,3,4], 'ציפינו לוח חוקי'"
   },
   {
    "name": "הקלט לא משתנה",
    "code": "b = [[1,0,0,0],[0,0,3,0],[0,1,0,0],[0,0,0,2]]\nout = solve(b)\nassert out == [[1,3,2,4],[4,2,3,1],[2,1,4,3],[3,4,1,2]], 'לוח פתור שגוי'\nassert b == [[1,0,0,0],[0,0,3,0],[0,1,0,0],[0,0,0,2]], 'אסור לשנות את הלוח המקורי'"
   }
  ]
 },
 {
  "id": 192,
  "num": 192,
  "level": 7,
  "title": "מרווחים לא חופפים",
  "diff": "expert",
  "points": 60,
  "tags": [
   "greedy",
   "מיון",
   "מרווחים"
  ],
  "desc": "<p>נתונה רשימת מרווחים, כל אחד <code>[start, end]</code>. כתוב פונקציה\n<code>solve(intervals)</code> שמחזירה את <b>מספר המרווחים המינימלי שיש להסיר</b> כדי\nשהנותרים לא יחפפו זה את זה.</p>\n<p>מרווחים שנוגעים בקצה בלבד (<code>[1,2]</code> ו-<code>[2,3]</code>) <b>אינם</b>\nנחשבים חופפים.</p>\n<pre>solve([[1,2],[2,3],[3,4],[1,3]])  -&gt; 1     # מסירים את [1,3]\nsolve([[1,2],[1,2],[1,2]])        -&gt; 2\nsolve([[1,2],[2,3]])              -&gt; 0\nsolve([])                         -&gt; 0</pre>",
  "hint": "במקום לחשוב \"את מי להסיר\", חשוב \"כמה אפשר להשאיר\" — וזו בעיית תזמון הפגישות\nהקלאסית. מיין את המרווחים לפי <b>נקודת הסיום</b> ולא לפי ההתחלה, ואז עבור עליהם וקח כל\nמרווח שמתחיל לא לפני הסיום של המרווח האחרון שנלקח. התשובה היא הכמות הכוללת פחות\nהכמות שנשמרה.",
  "starter": "def solve(intervals):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(intervals):\n    if not intervals:\n        return 0\n    # מיון לפי נקודת הסיום - זהו לב הפתרון החמדני\n    ordered = sorted(intervals, key=lambda iv: iv[1])\n    kept = 0\n    last_end = None\n    for start, end in ordered:\n        if last_end is None or start >= last_end:\n            kept += 1              # לא חופף עם מה שכבר נבחר\n            last_end = end\n    return len(intervals) - kept\n",
  "explanation": "<p>אלגוריתם <b>חמדני</b> (greedy) בוחר בכל שלב את מה שנראה הכי טוב מקומית ולא חוזר בו.\nכאן הבחירה החמדנית היא \"קח את המרווח שנגמר <b>הכי מוקדם</b>\", והיא נכונה בזכות טיעון\nההחלפה: אם קיים פתרון אופטימלי שלא כולל את המרווח שנגמר ראשון, אפשר להחליף בו את המרווח\nהראשון שבפתרון — הוא נגמר מוקדם יותר, ולכן בוודאי לא יתנגש בהמשך, וגודל הפתרון לא נפגע.</p>\n<p>מיון לפי <b>התחלה</b> אינו עובד: מרווח ארוך שמתחיל מוקדם ייבחר ויחסום פתרונות רבים\nאחריו.</p>\n<p>ההשוואה <code>start &gt;= last_end</code> (ולא <code>&gt;</code>) מממשת את הכלל שנגיעה\nבקצה אינה חפיפה.</p>\n<p>לבסוף, \"כמה להסיר\" = \"כמה יש\" פחות \"כמה השארנו\".</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n log n)</code> - נשלט על ידי המיון; מקום\n<code>O(n)</code> לרשימה הממוינת.</p>",
  "tests": [
   {
    "name": "הסרה אחת",
    "code": "assert solve([[1,2],[2,3],[3,4],[1,3]]) == 1, 'ציפינו 1'"
   },
   {
    "name": "שלושה זהים",
    "code": "assert solve([[1,2],[1,2],[1,2]]) == 2, 'ציפינו 2'"
   },
   {
    "name": "בלי חפיפות",
    "code": "assert solve([[1,2],[2,3]]) == 0, 'נגיעה בקצה אינה חפיפה'"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == 0, 'ציפינו 0'"
   },
   {
    "name": "מרווח ארוך בולע",
    "code": "assert solve([[1,10],[2,3],[3,4],[4,5]]) == 1, 'ציפינו 1'"
   }
  ]
 },
 {
  "id": 193,
  "num": 193,
  "level": 7,
  "title": "תחנות דלק במעגל",
  "diff": "expert",
  "points": 60,
  "tags": [
   "greedy",
   "מערכים",
   "סכומים"
  ],
  "desc": "<p>לאורך מסלול מעגלי יש <code>n</code> תחנות דלק. בתחנה <code>i</code> אפשר לתדלק\n<code>gas[i]</code> ליטרים, והנסיעה מתחנה <code>i</code> לתחנה הבאה צורכת\n<code>cost[i]</code> ליטרים. המכל מתחיל ריק וקיבולתו בלתי מוגבלת.</p>\n<p>כתוב פונקציה <code>solve(gas, cost)</code> שמחזירה את <b>אינדקס תחנת ההתחלה</b>\nשממנה אפשר להשלים סיבוב שלם, או <code>-1</code> אם אין כזו. מובטח שאם קיים פתרון הוא\nיחיד.</p>\n<pre>solve([1,2,3,4,5], [3,4,5,1,2])  -&gt; 3\nsolve([2,3,4], [3,4,3])          -&gt; -1\nsolve([5], [4])                  -&gt; 0\nsolve([], [])                    -&gt; 0</pre>",
  "hint": "שתי תובנות פותרות את הבעיה במעבר יחיד. הראשונה: אם סכום הדלק קטן מסכום הצריכה, אין\nפתרון בכלל. השנייה: אם יצאת מתחנה <code>s</code> והמכל התרוקן בדרך לתחנה\n<code>i</code>, אז <b>אף</b> תחנה בין <code>s</code> ל-<code>i</code> אינה יכולה להיות\nנקודת התחלה — ולכן אפשר לקפוץ ישר ל-<code>i+1</code> ולאפס את המכל.",
  "starter": "def solve(gas, cost):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(gas, cost):\n    if sum(gas) < sum(cost):     # פיזיקלית אין מספיק דלק לסיבוב\n        return -1\n    start = 0\n    tank = 0\n    for i in range(len(gas)):\n        tank += gas[i] - cost[i]\n        if tank < 0:             # נתקענו: כל תחנה מ-start עד i פסולה\n            start = i + 1\n            tank = 0\n    return start\n",
  "explanation": "<p>הבעיה נראית כאילו היא דורשת <code>n</code> ניסיונות (אחד לכל תחנת התחלה), כלומר\n<code>O(n²)</code>. שתי טענות מקצרות אותה למעבר יחיד:</p>\n<p><b>טענת הקיום:</b> אם <code>sum(gas) &gt;= sum(cost)</code> אז פתרון תמיד קיים. לכן\nהבדיקה הגלובלית בתחילת הפונקציה מספיקה כדי להכריע את מקרה ה-<code>-1</code>, ואחריה\nמותר להחזיר את המועמד שנשאר בלי לאמת אותו שוב.</p>\n<p><b>טענת הדילוג:</b> נניח שיצאנו מ-<code>s</code> ונתקענו בדרך ל-<code>i</code>.\nלכל תחנה <code>k</code> בין <code>s</code> ל-<code>i</code>, הסכום החלקי מ-<code>s</code>\nעד <code>k</code> היה אי-שלילי (אחרת היינו נתקעים קודם), ולכן היציאה מ-<code>k</code>\nנותנת מאזן <b>קטן או שווה</b> לזה שהיה לנו — וגם היא תיתקע. מכאן שאפשר לפסול את כל\nהקטע בבת אחת ולהמשיך מ-<code>i+1</code>.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n)</code>, מקום <code>O(1)</code>.</p>",
  "tests": [
   {
    "name": "דוגמה קלאסית",
    "code": "assert solve([1,2,3,4,5], [3,4,5,1,2]) == 3, 'ציפינו 3'"
   },
   {
    "name": "אין מספיק דלק",
    "code": "assert solve([2,3,4], [3,4,3]) == -1, 'ציפינו -1'"
   },
   {
    "name": "מקרה קצה: רשימות ריקות",
    "code": "assert solve([], []) == 0, 'ציפינו 0'"
   },
   {
    "name": "תחנה אחת",
    "code": "assert solve([5], [4]) == 0, 'ציפינו 0'"
   },
   {
    "name": "התחלה באפס",
    "code": "assert solve([3,1,1], [1,2,2]) == 0, 'ציפינו 0'"
   }
  ]
 },
 {
  "id": 194,
  "num": 194,
  "level": 7,
  "title": "מספר קפיצות מינימלי",
  "diff": "expert",
  "points": 60,
  "tags": [
   "greedy",
   "jump game",
   "מערכים"
  ],
  "desc": "<p>נתונה רשימה <code>nums</code> שבה <code>nums[i]</code> הוא <b>מרחק הקפיצה המרבי</b>\nמהמיקום <code>i</code> (אפשר לקפוץ כל מרחק בין 1 ל-<code>nums[i]</code>). מתחילים\nבאינדקס 0.</p>\n<p>כתוב פונקציה <code>solve(nums)</code> שמחזירה את מספר הקפיצות המינימלי להגעה לאינדקס\nהאחרון, או <code>-1</code> אם אי אפשר להגיע.</p>\n<pre>solve([2,3,1,1,4])  -&gt; 2     # 0-&gt;1 ואז 1-&gt;4\nsolve([1,1,1,1])    -&gt; 3\nsolve([3,2,1,0,4])  -&gt; -1    # נתקעים באינדקס 3\nsolve([0])          -&gt; 0     # כבר בסוף\nsolve([])           -&gt; 0</pre>",
  "hint": "אל תבחר \"לאן לקפוץ\" — חשוב במונחים של <b>רמות</b>. הרמה הנוכחית היא טווח האינדקסים\nשניתן להגיע אליהם במספר הקפיצות הנוכחי. תוך כדי מעבר על הרמה, חשב מהו האינדקס הרחוק\nביותר שניתן להגיע אליו מתוכה; כשמגיעים לסוף הרמה, מגדילים את מונה הקפיצות והטווח החדש\nהוא עד אותו מקסימום. אם הגעת לסוף הרמה ולא התקדמת — אין דרך הלאה.",
  "starter": "def solve(nums):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(nums):\n    n = len(nums)\n    if n <= 1:\n        return 0                    # כבר ביעד\n    jumps = 0\n    end = 0                         # סוף הרמה הנוכחית\n    farthest = 0                    # הכי רחוק שניתן להגיע מהרמה הנוכחית\n    for i in range(n - 1):\n        if i > end:                 # עברנו את סוף הרמה בלי להרחיב אותה\n            return -1\n        if i + nums[i] > farthest:\n            farthest = i + nums[i]\n        if i == end:                # סיימנו את הרמה - קופצים\n            jumps += 1\n            end = farthest\n            if end >= n - 1:\n                return jumps\n    return -1 if end < n - 1 else jumps\n",
  "explanation": "<p>הפתרון הוא למעשה <b>BFS על ציר המספרים</b>, בלי תור: כל \"רמה\" היא קבוצת האינדקסים\nשנמצאים במרחק של אותו מספר קפיצות מההתחלה. במקום להחזיק את הרמה כרשימה, מספיק להחזיק\nאת הקצה הימני שלה (<code>end</code>) — כי הרמות הן קטעים רציפים.</p>\n<p>המשתנה <code>farthest</code> אוסף במהלך הסריקה את הקצה של הרמה <b>הבאה</b>. ברגע\nשמגיעים ל-<code>end</code> מבצעים \"מעבר רמה\": מונה הקפיצות עולה ב-1 והגבול מתעדכן.</p>\n<p>הלולאה רצה עד <code>n-1</code> ולא עד <code>n</code> בכוונה — הגעה לאינדקס האחרון\nהיא היעד, ואין צורך לקפוץ ממנו.</p>\n<p>המקרה הבלתי אפשרי מזוהה כאשר האינדקס הנוכחי חורג מ-<code>end</code>: המשמעות היא\nשאף אחד מהאינדקסים הקודמים לא הצליח להגיע לכאן.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n)</code>, מקום <code>O(1)</code>.</p>",
  "tests": [
   {
    "name": "שתי קפיצות",
    "code": "assert solve([2,3,1,1,4]) == 2, 'ציפינו 2'"
   },
   {
    "name": "קפיצות של 1",
    "code": "assert solve([1,1,1,1]) == 3, 'ציפינו 3'"
   },
   {
    "name": "נתקעים באפס",
    "code": "assert solve([3,2,1,0,4]) == -1, 'ציפינו -1'"
   },
   {
    "name": "מקרה קצה: איבר יחיד",
    "code": "assert solve([0]) == 0, 'כבר ביעד'"
   },
   {
    "name": "מקרה קצה: רשימה ריקה",
    "code": "assert solve([]) == 0, 'ציפינו 0'"
   },
   {
    "name": "אי אפשר לזוז",
    "code": "assert solve([0,1]) == -1, 'ציפינו -1'"
   }
  ]
 },
 {
  "id": 195,
  "num": 195,
  "level": 7,
  "title": "Union-Find: הרכיב הגדול ביותר",
  "diff": "expert",
  "points": 60,
  "tags": [
   "union-find",
   "גרפים",
   "מבני נתונים"
  ],
  "desc": "<p><b>Union-Find</b> (נקרא גם Disjoint Set Union) הוא מבנה נתונים שמנהל חלוקה לקבוצות\nזרות ותומך בשתי פעולות: <code>find</code> - מיהו הנציג של הקבוצה שאליה שייך איבר,\nו-<code>union</code> - איחוד שתי קבוצות.</p>\n<p>כתוב פונקציה <code>solve(n, edges)</code> שמקבלת <code>n</code> צמתים\n(<code>0..n-1</code>) ורשימת חיבורים, ומחזירה את <b>גודל הרכיב הגדול ביותר</b>.\nממש את הפתרון עם Union-Find (ולא עם סריקת גרף).</p>\n<pre>solve(6, [[0,1],[1,2],[3,4]])   -&gt; 3     # {0,1,2}\nsolve(4, [])                    -&gt; 1     # כל צומת לעצמו\nsolve(3, [[0,1],[1,2],[0,2]])   -&gt; 3\nsolve(0, [])                    -&gt; 0</pre>",
  "hint": "שמור מערך <code>parent</code> שבו כל צומת מצביע להורה שלו (בהתחלה לעצמו) ומערך\n<code>size</code> לגודל כל עץ. <code>find</code> מטפס עד לשורש; שפר אותו ב<b>כיווץ\nמסלול</b> — חיבור מחדש של כל הצמתים בדרך ישירות לשורש. ב-<code>union</code>, חבר תמיד\nאת העץ <b>הקטן</b> אל הגדול ועדכן את הגודל. התשובה היא המקסימום מבין גדלי השורשים.",
  "starter": "def solve(n, edges):\n    # כתוב כאן (Union-Find)\n    pass\n",
  "solution": "def solve(n, edges):\n    if n <= 0:\n        return 0\n    parent = list(range(n))     # בהתחלה כל צומת הוא קבוצה בפני עצמה\n    size = [1] * n              # גודל העץ ששורשו כאן\n\n    def find(x):\n        root = x\n        while parent[root] != root:\n            root = parent[root]\n        while parent[x] != root:        # כיווץ מסלול\n            parent[x], x = root, parent[x]\n        return root\n\n    for a, b in edges:\n        ra = find(a)\n        rb = find(b)\n        if ra == rb:\n            continue                    # כבר באותה קבוצה\n        if size[ra] < size[rb]:         # תמיד מחברים קטן אל גדול\n            ra, rb = rb, ra\n        parent[rb] = ra\n        size[ra] += size[rb]\n\n    return max(size[find(i)] for i in range(n))\n",
  "explanation": "<p>הייצוג הוא <b>יער</b>: כל קבוצה היא עץ, והשורש שלו הוא הנציג. שני צמתים באותה קבוצה\nאם ורק אם יש להם אותו שורש — ומכאן ש-<code>find</code> הוא כל מה שצריך כדי לענות על\n\"האם הם מחוברים\".</p>\n<p>שתי האופטימיזציות הן שמפרידות בין מבנה איטי למבנה כמעט-מיידי:</p>\n<ul>\n<li><b>איחוד לפי גודל</b> — חיבור העץ הקטן אל הגדול שומר על עומק לוגריתמי, במקום\n\"שרשרת\" ליניארית שנוצרת מחיבור שרירותי.</li>\n<li><b>כיווץ מסלול</b> — אחרי שמצאנו את השורש, מחברים אליו ישירות את כל הצמתים שבדרך,\nכך שקריאות עתידיות יהיו מיידיות. השורה <code>parent[x], x = root, parent[x]</code>\nמבצעת זאת בלולאה אחת בזכות ההשמה המקבילה, שמחשבת את שני האגפים לפני ההשמה.</li>\n</ul>\n<p>שים לב ש-<code>size[r]</code> תקף רק כאשר <code>r</code> הוא שורש — ולכן בסוף עוברים\nדרך <code>find</code>.</p>\n<p><b>סיבוכיות:</b> כמעט <code>O(1)</code> ממוצע לפעולה (פונקציית אקרמן ההפוכה), ובסך\nהכול <code>O((n + E) * alpha)</code>; מקום <code>O(n)</code>.</p>",
  "tests": [
   {
    "name": "רכיב בן שלושה",
    "code": "assert solve(6, [[0,1],[1,2],[3,4]]) == 3, 'ציפינו 3'"
   },
   {
    "name": "מקרה קצה: בלי חיבורים",
    "code": "assert solve(4, []) == 1, 'ציפינו 1'"
   },
   {
    "name": "מקרה קצה: בלי צמתים",
    "code": "assert solve(0, []) == 0, 'ציפינו 0'"
   },
   {
    "name": "צלע כפולה במעגל",
    "code": "assert solve(3, [[0,1],[1,2],[0,2]]) == 3, 'ציפינו 3'"
   },
   {
    "name": "שני רכיבים",
    "code": "assert solve(5, [[0,1],[2,3],[3,4],[2,4]]) == 3, 'ציפינו 3'"
   }
  ]
 },
 {
  "id": 196,
  "num": 196,
  "level": 7,
  "title": "הצלע המיותרת",
  "diff": "expert",
  "points": 60,
  "tags": [
   "union-find",
   "גרפים",
   "מעגלים"
  ],
  "desc": "<p>נתון גרף לא מכוון שנבנה מעץ עם <code>n</code> צמתים (ממוספרים <code>1..n</code>)\nשאליו הוסיפו <b>צלע אחת נוספת</b>, כך שנוצר בו בדיוק מעגל אחד. רשימת הצלעות ניתנת\nלפי סדר ההוספה.</p>\n<p>כתוב פונקציה <code>solve(edges)</code> שמחזירה את הצלע שיש להסיר כדי לחזור לעץ.\nאם יש כמה מועמדות — החזר את זו שמופיעה <b>אחרונה</b> ברשימה. אם אין מעגל כלל — החזר\nרשימה ריקה.</p>\n<pre>solve([[1,2],[1,3],[2,3]])              -&gt; [2,3]\nsolve([[1,2],[2,3],[3,4],[1,4],[1,5]])  -&gt; [1,4]\nsolve([[1,2],[2,3]])                    -&gt; []\nsolve([])                               -&gt; []</pre>",
  "hint": "הוסף את הצלעות אחת-אחת ל-Union-Find. צלע שמחברת שני צמתים שכבר <b>באותה קבוצה</b>\nסוגרת מעגל — והיא בדיוק התשובה: המעגל נסגר ברגע שנוספת הצלע האחרונה שלו,\nולכן הצלע הראשונה שסוגרת מעגל היא גם המאוחרת ביותר מבין צלעות המעגל.\nהצמתים ממוספרים מ-1, ולכן הקצה מערך <code>parent</code> בגודל של מספר הצומת\nהגדול ביותר ועוד 1 (האינדקס 0 פשוט לא בשימוש).",
  "starter": "def solve(edges):\n    # כתוב כאן (Union-Find)\n    pass\n",
  "solution": "def solve(edges):\n    if not edges:\n        return []\n    top = max(max(a, b) for a, b in edges)   # הצומת בעל המספר הגבוה ביותר\n    parent = list(range(top + 1))            # אינדקס 0 לא בשימוש (צמתים מ-1)\n\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]   # כיווץ חלקי: דילוג לסבא\n            x = parent[x]\n        return x\n\n    for a, b in edges:\n        ra = find(a)\n        rb = find(b)\n        if ra == rb:               # שני הקצוות כבר מחוברים - הצלע סוגרת מעגל\n            return [a, b]\n        parent[rb] = ra\n    return []\n",
  "explanation": "<p>זו ההמחשה הקלאסית לכוחו של Union-Find: <b>גילוי מעגל תוך כדי בנייה</b>. כשמוסיפים\nצלע <code>(a, b)</code>, אם <code>a</code> ו-<code>b</code> כבר באותו רכיב אז קיים\nביניהם מסלול, והצלע החדשה סוגרת מעגל. אם לא — הצלע מאחדת שני רכיבים ואינה יוצרת מעגל.</p>\n<p>מכיוון שהפונקציה חוזרת מיד עם המעגל הראשון, והצלעות מעובדות לפי סדרן, מובטח שהצלע\nהמוחזרת היא היחידה שסוגרת מעגל בגרף הזה (שבו יש בדיוק מעגל אחד).</p>\n<p>גרסת כיווץ המסלול כאן היא <b>path halving</b>: בכל צעד מחברים את הצומת לסבא שלו.\nהיא קצרה יותר מהגרסה הדו-שלבית וכמעט באותה יעילות.</p>\n<p>אותו רעיון משמש באלגוריתם <b>קרוסקל</b> לעץ פורש מינימלי: ממיינים צלעות לפי משקל\nומוסיפים כל צלע שאינה סוגרת מעגל.</p>\n<p><b>סיבוכיות:</b> זמן כמעט לינארי ב-<code>E</code>; מקום <code>O(n)</code>.</p>",
  "tests": [
   {
    "name": "משולש",
    "code": "assert solve([[1,2],[1,3],[2,3]]) == [2,3], 'ציפינו [2,3]'"
   },
   {
    "name": "מעגל ארוך",
    "code": "assert solve([[1,2],[2,3],[3,4],[1,4],[1,5]]) == [1,4], 'ציפינו [1,4]'"
   },
   {
    "name": "מקרה קצה: בלי צלעות",
    "code": "assert solve([]) == [], 'ציפינו רשימה ריקה'"
   },
   {
    "name": "בלי מעגל",
    "code": "assert solve([[1,2],[2,3]]) == [], 'ציפינו רשימה ריקה'"
   },
   {
    "name": "צלע כפולה",
    "code": "assert solve([[1,2],[2,1]]) == [2,1], 'ציפינו [2,1]'"
   }
  ]
 },
 {
  "id": 197,
  "num": 197,
  "level": 7,
  "title": "הריבוע הגדול ביותר של אחדות",
  "diff": "expert",
  "points": 60,
  "tags": [
   "תכנון דינמי",
   "מטריצות",
   "אופטימיזציה"
  ],
  "desc": "<p>נתונה מטריצה בינארית (<code>0</code>/<code>1</code>). כתוב פונקציה\n<code>solve(grid)</code> שמחזירה את <b>השטח</b> של הריבוע המלא הגדול ביותר שמורכב כולו\nמ-<code>1</code> (כלומר אורך הצלע כפול עצמו).</p>\n<pre>solve([[1,0,1,0,0],\n       [1,0,1,1,1],\n       [1,1,1,1,1],\n       [1,0,0,1,0]])   -&gt; 4      # ריבוע 2x2\n\nsolve([[1,1,1],\n       [1,1,1],\n       [1,1,1]])       -&gt; 9\nsolve([[0,0],[0,0]])   -&gt; 0\nsolve([])              -&gt; 0</pre>",
  "hint": "הגדר <code>dp[i][j]</code> = אורך הצלע של הריבוע הגדול ביותר ש<b>פינתו הימנית-תחתונה</b>\nהיא <code>(i,j)</code>. אם התא הוא <code>1</code>, הריבוע שם מוגבל על ידי שלושת שכניו —\nמלמעלה, משמאל ומהאלכסון — ולכן הצלע היא המינימום שלהם ועוד 1. שורה ראשונה ועמודה ראשונה\nהן מקרה בסיס. שמור את המקסימום תוך כדי, והחזר אותו בריבוע.",
  "starter": "def solve(grid):\n    # כתוב כאן\n    pass\n",
  "solution": "def solve(grid):\n    if not grid or not grid[0]:\n        return 0\n    n = len(grid)\n    m = len(grid[0])\n    best = 0\n    prev = [0] * m                 # שורה i-1 של הטבלה\n    for i in range(n):\n        cur = [0] * m\n        for j in range(m):\n            if grid[i][j] == 1:\n                if i == 0 or j == 0:\n                    cur[j] = 1     # על הגבול אפשר רק ריבוע 1x1\n                else:\n                    # שלושת השכנים חוסמים את גודל הריבוע\n                    cur[j] = min(prev[j], cur[j - 1], prev[j - 1]) + 1\n                if cur[j] > best:\n                    best = cur[j]\n        prev = cur\n    return best * best\n",
  "explanation": "<p>ההגדרה הנכונה של תת-הבעיה היא כל הסיפור: לא \"הריבוע הגדול ביותר בתת-המטריצה\", אלא\n\"הריבוע הגדול ביותר <b>שפינתו כאן</b>\". רק כך אפשר לכתוב יחס נסיגה מקומי.</p>\n<pre>dp[i][j] = min( dp[i-1][j], dp[i][j-1], dp[i-1][j-1] ) + 1</pre>\n<p>האינטואיציה: כדי שיהיה ריבוע בצלע <code>k</code> שפינתו ב-<code>(i,j)</code>, חייבים\nלהתקיים בו-זמנית ריבוע בצלע <code>k-1</code> מעל, משמאל ובאלכסון. החוליה החלשה מביניהם\nהיא שקובעת, ולכן <code>min</code>. שכן האלכסון הכרחי — בלעדיו צורת L של אחדות הייתה\nנחשבת בטעות לריבוע.</p>\n<p>הפלט הוא <b>שטח</b>, ולכן מעלים את אורך הצלע בריבוע בסוף.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n*m)</code>, מקום <code>O(m)</code> - שתי שורות בלבד.</p>",
  "tests": [
   {
    "name": "ריבוע 2x2",
    "code": "assert solve([[1,0,1,0,0],[1,0,1,1,1],[1,1,1,1,1],[1,0,0,1,0]]) == 4, 'ציפינו 4'"
   },
   {
    "name": "הכל אפסים",
    "code": "assert solve([[0,0],[0,0]]) == 0, 'ציפינו 0'"
   },
   {
    "name": "מקרה קצה: מטריצה ריקה",
    "code": "assert solve([]) == 0, 'ציפינו 0'"
   },
   {
    "name": "תא בודד",
    "code": "assert solve([[1]]) == 1, 'ציפינו 1'"
   },
   {
    "name": "מטריצה מלאה",
    "code": "assert solve([[1,1,1],[1,1,1],[1,1,1]]) == 9, 'ציפינו 9'"
   },
   {
    "name": "צורת L אינה ריבוע",
    "code": "assert solve([[1,0],[1,1]]) == 1, 'ציפינו 1'"
   }
  ]
 },
 {
  "id": 198,
  "num": 198,
  "level": 7,
  "title": "איפוס שורות ועמודות במקום",
  "diff": "expert",
  "points": 60,
  "tags": [
   "מטריצות",
   "מקום קבוע",
   "אלגוריתמים"
  ],
  "desc": "<p>נתונה מטריצה. לכל תא שערכו <code>0</code>, יש לאפס את <b>כל השורה וכל העמודה</b> שלו.\nהשינוי חייב להתבצע <b>במקום</b> (in-place) על המטריצה שהתקבלה, והפונקציה גם מחזירה\nאותה.</p>\n<p><b>האתגר:</b> אסור להשתמש במטריצת עזר או בקבוצות של שורות/עמודות — הזיכרון הנוסף\nחייב להיות <code>O(1)</code>.</p>\n<pre>solve([[1,1,1],\n       [1,0,1],\n       [1,1,1]])   -&gt; [[1,0,1],\n                       [0,0,0],\n                       [1,0,1]]\n\nsolve([[1,2],[3,4]])  -&gt; [[1,2],[3,4]]     # אין אפסים\nsolve([])             -&gt; []</pre>\n<p>שים לב למלכודת: אם מאפסים תוך כדי סריקה, האפסים החדשים \"מדביקים\" את המטריצה כולה.</p>",
  "hint": "השתמש בשורה הראשונה ובעמודה הראשונה של המטריצה עצמה כ<b>לוח סימונים</b>: אם\n<code>grid[i][j] == 0</code>, סמן <code>grid[i][0] = 0</code> ו-<code>grid[0][j] = 0</code>.\nלפני כן שמור בשני משתני <code>bool</code> האם השורה הראשונה והעמודה הראשונה עצמן מכילות\nאפס במקור — אחרת הסימונים ידרסו את המידע הזה. סדר הפעולות: איסוף סימונים, איפוס הפנים\nלפי הסימונים, ולבסוף טיפול בשורה ובעמודה הראשונות.",
  "starter": "def solve(grid):\n    # כתוב כאן (in-place, O(1) זיכרון נוסף)\n    pass\n",
  "solution": "def solve(grid):\n    if not grid or not grid[0]:\n        return grid\n    n = len(grid)\n    m = len(grid[0])\n\n    # 1. האם השורה/העמודה הראשונות מכילות אפס במקור?\n    first_row = any(grid[0][j] == 0 for j in range(m))\n    first_col = any(grid[i][0] == 0 for i in range(n))\n\n    # 2. סימון: משתמשים בשורה 0 ובעמודה 0 כזיכרון\n    for i in range(1, n):\n        for j in range(1, m):\n            if grid[i][j] == 0:\n                grid[i][0] = 0\n                grid[0][j] = 0\n\n    # 3. איפוס הפנים לפי הסימונים\n    for i in range(1, n):\n        for j in range(1, m):\n            if grid[i][0] == 0 or grid[0][j] == 0:\n                grid[i][j] = 0\n\n    # 4. לבסוף - השורה והעמודה הראשונות עצמן\n    if first_row:\n        for j in range(m):\n            grid[0][j] = 0\n    if first_col:\n        for i in range(n):\n            grid[i][0] = 0\n    return grid\n",
  "explanation": "<p>הפתרון הישיר דורש <code>O(n+m)</code> זיכרון: קבוצה של שורות לאיפוס וקבוצה של עמודות.\nהרעיון המתקדם הוא <b>לאחסן את הסימונים בתוך המטריצה עצמה</b> — בשורה ובעמודה הראשונות,\nשממילא יתאפסו אם יש בהן סימון כלשהו.</p>\n<p>הקושי היחיד הוא ה<b>התנגשות</b> בתא <code>grid[0][0]</code>, ששייך גם לשורה הראשונה\nוגם לעמודה הראשונה. הפתרון: מוציאים את המידע על השורה והעמודה הראשונות לשני משתנים\nבוליאניים <b>לפני</b> שמתחילים לסמן, ומטפלים בהן <b>אחרי</b> שהפנים כבר אופסו.</p>\n<p>סדר הפעולות הוא הדבר היחיד שיכול להישבר כאן: איפוס מוקדם של השורה הראשונה היה מוחק\nאת הסימונים ומאפס את כל המטריצה.</p>\n<p>הפונקציה גם משנה את הרשימה של הקורא וגם מחזירה אותה — דפוס נוח לבדיקות, אבל שים לב\nשזו תופעת לוואי מכוונת ולא עותק.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n*m)</code>, מקום נוסף <code>O(1)</code>.</p>",
  "tests": [
   {
    "name": "אפס במרכז",
    "code": "assert solve([[1,1,1],[1,0,1],[1,1,1]]) == [[1,0,1],[0,0,0],[1,0,1]], 'ציפינו איפוס צלב'"
   },
   {
    "name": "שינוי במקום",
    "code": "m = [[1,1,1],[1,0,1],[1,1,1]]\nsolve(m)\nassert m == [[1,0,1],[0,0,0],[1,0,1]], 'המטריצה המקורית חייבת להשתנות'"
   },
   {
    "name": "אפס בשורה הראשונה",
    "code": "assert solve([[0,1,2,0],[3,4,5,2],[1,3,1,5]]) == [[0,0,0,0],[0,4,5,0],[0,3,1,0]], 'ציפינו תוצאה אחרת'"
   },
   {
    "name": "בלי אפסים",
    "code": "assert solve([[1,2],[3,4]]) == [[1,2],[3,4]], 'ללא אפסים אין שינוי'"
   },
   {
    "name": "מקרה קצה: מטריצה ריקה",
    "code": "assert solve([]) == [], 'ציפינו []'"
   },
   {
    "name": "תא בודד",
    "code": "assert solve([[0]]) == [[0]], 'ציפינו [[0]]'"
   }
  ]
 },
 {
  "id": 199,
  "num": 199,
  "level": 7,
  "title": "חלונות אנגרמה",
  "diff": "expert",
  "points": 60,
  "tags": [
   "מחרוזות",
   "חלון מחליק",
   "Counter"
  ],
  "desc": "<p><b>אנגרמה</b> של מחרוזת היא סידור מחדש של אותיותיה. כתוב פונקציה\n<code>solve(s, p)</code> שמחזירה רשימה של <b>כל אינדקסי ההתחלה</b> ב-<code>s</code>\nשבהם מתחילה תת-מחרוזת באורך <code>len(p)</code> שהיא אנגרמה של <code>p</code>.\nהאינדקסים יוחזרו בסדר עולה.</p>\n<pre>solve(\"cbaebabacd\", \"abc\")  -&gt; [0, 6]     # \"cba\" ו-\"bac\"\nsolve(\"abab\", \"ab\")         -&gt; [0, 1, 2]\nsolve(\"aa\", \"bb\")           -&gt; []\nsolve(\"abc\", \"\")            -&gt; []\nsolve(\"a\", \"abc\")           -&gt; []</pre>\n<p>הפתרון הנאיבי (מיון כל חלון בנפרד) עולה <code>O(n * m log m)</code>. נדרש פתרון\nיעיל יותר.</p>",
  "hint": "שני מבנים של ספירת תווים: אחד קבוע עבור <code>p</code>, ואחד מתגלגל עבור החלון\nהנוכחי. בכל צעד <b>הזז</b> את החלון: הוסף את התו שנכנס מימין וגרע את זה שיוצא משמאל —\nבמקום לספור את החלון מחדש. חשוב למחוק מפתחות שהערך שלהם הגיע ל-0, אחרת השוואת\nהמילונים תיכשל. <code>collections.Counter</code> נוח כאן במיוחד.",
  "starter": "def solve(s, p):\n    # כתוב כאן\n    pass\n",
  "solution": "import collections\n\ndef solve(s, p):\n    n = len(s)\n    m = len(p)\n    if m == 0 or m > n:\n        return []\n    need = collections.Counter(p)          # הספירה הנדרשת\n    window = collections.Counter(s[:m])    # החלון הראשון\n    result = []\n    if window == need:\n        result.append(0)\n    for i in range(m, n):\n        window[s[i]] = window.get(s[i], 0) + 1     # נכנס מימין\n        left = s[i - m]\n        window[left] -= 1                          # יוצא משמאל\n        if window[left] == 0:\n            del window[left]                       # חובה: אחרת ההשוואה תיכשל\n        if window == need:\n            result.append(i - m + 1)\n    return result\n",
  "explanation": "<p>הרעיון הוא <b>חלון מחליק</b> (sliding window) עם \"טביעת אצבע\" של תדירויות. שתי\nמחרוזות הן אנגרמות אם ורק אם ספירת התווים שלהן זהה — ולכן במקום למיין כל חלון, מחזיקים\nמילון ספירה ומעדכנים אותו בשני שינויים בלבד בכל צעד.</p>\n<p>זו התובנה הכללית מאחורי חלון מחליק: כשעוברים מחלון לחלון עוקב, <b>רוב</b> התוכן זהה,\nולכן חבל לחשב הכול מחדש. המעבר הוא <code>O(1)</code> אמורטייז במקום <code>O(m)</code>.</p>\n<p>המחיקה <code>del window[left]</code> קריטית: <code>Counter</code> שומר מפתחות עם ערך\n0, ומילון כזה <b>אינו שווה</b> למילון שבו המפתח נעדר — ההשוואה הייתה נכשלת שלא בצדק.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n * k)</code> כאשר <code>k</code> הוא גודל האלפבית\n(עלות השוואת המילונים) — למעשה לינארי בטקסט; מקום <code>O(k)</code>.</p>",
  "tests": [
   {
    "name": "שני חלונות",
    "code": "assert solve('cbaebabacd', 'abc') == [0, 6], 'ציפינו [0, 6]'"
   },
   {
    "name": "חלונות חופפים",
    "code": "assert solve('abab', 'ab') == [0, 1, 2], 'ציפינו [0, 1, 2]'"
   },
   {
    "name": "אין התאמה",
    "code": "assert solve('aa', 'bb') == [], 'ציפינו []'"
   },
   {
    "name": "מקרה קצה: תבנית ריקה",
    "code": "assert solve('abc', '') == [], 'ציפינו []'"
   },
   {
    "name": "מקרה קצה: תבנית ארוכה מהטקסט",
    "code": "assert solve('a', 'abc') == [], 'ציפינו []'"
   },
   {
    "name": "התאמה מלאה",
    "code": "assert solve('ba', 'ab') == [0], 'ציפינו [0]'"
   }
  ]
 },
 {
  "id": 200,
  "num": 200,
  "level": 7,
  "title": "חיפוש תת-מחרוזת בשיטת KMP",
  "diff": "expert",
  "points": 60,
  "tags": [
   "מחרוזות",
   "KMP",
   "אלגוריתמים"
  ],
  "desc": "<p>כתוב פונקציה <code>solve(text, pattern)</code> שמחזירה רשימה של <b>כל האינדקסים</b>\nשבהם <code>pattern</code> מופיע בתוך <code>text</code>, כולל הופעות חופפות. אם התבנית\nריקה או ארוכה מהטקסט — החזר רשימה ריקה.</p>\n<pre>solve(\"aaaaa\", \"aa\")              -&gt; [0, 1, 2, 3]     # הופעות חופפות\nsolve(\"mississippi\", \"issi\")      -&gt; [1, 4]\nsolve(\"ababcabcabababd\", \"ababd\") -&gt; [10]\nsolve(\"abc\", \"d\")                 -&gt; []\nsolve(\"abc\", \"\")                  -&gt; []</pre>\n<p>המטרה היא לממש את <b>KMP</b> (Knuth-Morris-Pratt) — אלגוריתם שרץ בזמן\n<code>O(n + m)</code> ואינו \"חוזר אחורה\" בטקסט אף פעם.</p>",
  "hint": "שלב א: בנה עבור התבנית מערך <code>fail</code>, שבו <code>fail[i]</code> הוא האורך של\nהקידומת הארוכה ביותר של התבנית שהיא גם סיומת של <code>pattern[:i+1]</code> (ואינה כל\nהמחרוזת). בונים אותו בעזרת התבנית מול עצמה.\nשלב ב: סרוק את הטקסט עם מונה התאמה <code>k</code>; בכל אי-התאמה אל תחזור אחורה בטקסט\nאלא <b>הזז את התבנית</b> על ידי <code>k = fail[k-1]</code>. כשמגיעים ל-<code>k == m</code>\nרושמים הופעה וממשיכים באותה דרך כדי לתפוס חפיפות.",
  "starter": "def solve(text, pattern):\n    # כתוב כאן (KMP)\n    pass\n",
  "solution": "def solve(text, pattern):\n    n = len(text)\n    m = len(pattern)\n    if m == 0 or m > n:\n        return []\n\n    # שלב א: מערך הכישלון (prefix function) של התבנית\n    fail = [0] * m\n    k = 0\n    for i in range(1, m):\n        while k > 0 and pattern[i] != pattern[k]:\n            k = fail[k - 1]           # נסיגה לקידומת קצרה יותר\n        if pattern[i] == pattern[k]:\n            k += 1\n        fail[i] = k\n\n    # שלב ב: סריקת הטקסט - האינדקס i לעולם אינו חוזר אחורה\n    result = []\n    k = 0\n    for i in range(n):\n        while k > 0 and text[i] != pattern[k]:\n            k = fail[k - 1]\n        if text[i] == pattern[k]:\n            k += 1\n        if k == m:\n            result.append(i - m + 1)\n            k = fail[k - 1]           # ממשיכים כדי לתפוס הופעות חופפות\n    return result\n",
  "explanation": "<p>החיפוש הנאיבי מנסה כל היסט ומשווה מחדש, ולכן עלול להגיע ל-<code>O(n*m)</code>\n(למשל טקסט <code>\"aaaa...a\"</code> ותבנית <code>\"aaab\"</code>). KMP מנצל את המידע\nשנצבר: אחרי <code>k</code> תווים תואמים, אנחנו כבר <b>יודעים</b> מה היו התווים האחרונים\nבטקסט — הם בדיוק <code>pattern[:k]</code>.</p>\n<p><b>מערך הכישלון</b> <code>fail[i]</code> הוא אורך הקידומת-סיומת הארוכה ביותר של\n<code>pattern[:i+1]</code>. אם נשברה ההתאמה אחרי <code>k</code> תווים, ההיסט הבא\nשיכול להצליח משאיר אותנו עם <code>fail[k-1]</code> תווים תואמים — ולכן מספיק לעדכן\n<code>k</code> ולהמשיך מאותו תו בטקסט, בלי לחזור אחורה.</p>\n<p>בניית המערך היא בעצם הרצת האלגוריתם של התבנית <b>על עצמה</b>, וזו הסיבה ששני השלבים\nנראים כמעט זהים.</p>\n<p><code>k = fail[k-1]</code> אחרי התאמה מלאה — ולא <code>k = 0</code> - הוא מה שמאפשר\nלתפוס <b>הופעות חופפות</b> כמו ב-<code>\"aaaaa\"</code>.</p>\n<p><b>סיבוכיות:</b> זמן <code>O(n + m)</code>. אף שיש לולאת <code>while</code> פנימית,\nכל איטרציה שלה <b>מקטינה</b> את <code>k</code>, ו-<code>k</code> גדל לכל היותר פעם אחת\nלכל תו — ולכן סך הנסיגות חסום ב-<code>n</code>. מקום <code>O(m)</code>.</p>",
  "tests": [
   {
    "name": "הופעות חופפות",
    "code": "assert solve('aaaaa', 'aa') == [0, 1, 2, 3], 'ציפינו [0,1,2,3]'"
   },
   {
    "name": "שתי הופעות",
    "code": "assert solve('mississippi', 'issi') == [1, 4], 'ציפינו [1,4]'"
   },
   {
    "name": "תבנית עם קידומת חוזרת",
    "code": "assert solve('ababcabcabababd', 'ababd') == [10], 'ציפינו [10]'"
   },
   {
    "name": "אין התאמה",
    "code": "assert solve('abc', 'd') == [], 'ציפינו []'"
   },
   {
    "name": "מקרה קצה: תבנית ריקה",
    "code": "assert solve('abc', '') == [], 'ציפינו []'"
   },
   {
    "name": "מקרה קצה: תבנית ארוכה מהטקסט",
    "code": "assert solve('aaa', 'aaaa') == [], 'ציפינו []'"
   },
   {
    "name": "טקסט ארוך",
    "code": "big = 'ab' * 1500 + 'c'\nassert solve(big, 'ababc') == [2996], 'ציפינו [2996]'"
   }
  ]
 }
];

