# Koodin osien tunnistaminen (قاموس المصطلحات البرمجية بالفنلندية)

هذا الملخص مصمم خصيصاً لأسئلة مطابقة المصطلحات مع أجزاء الكود في امتحانات **Metropolia AMK**.

---

## 1. جدول المصطلحات الأساسية وأمثلتها

| المصطلح بالفنلندي | المعنى (EN / AR) | مثال من الكود | ملاحظات مهمة للامتحان |
| :--- | :--- | :--- | :--- |
| **`muuttuja`** | Variable (متغير) | `let summa = 0;` <br> `const nimi = "Matti";` | أي اسم يخزن قيمة باستخدام `let` أو `const`. |
| **`taulukko`** | Array / List (مصفوفة) | `const luvut = [1, 2, 3];` | تُعرف دائماً بالأقواس المربعة `[ ]`. |
| **`taulukon alkio`** | Array element (عنصر مصفوفة) | `luvut[0]` أو `"kissa"` | قيمة واحدة داخل المصفوفة. |
| **`olio`** | Object (كائن) | `{ nimi: "Aino", ika: 20 }` | يُعرف بالأقواس المعقوفة `{ }` ويحتوي أزواج (مفتاح: قيمة). |
| **`olion ominaisuus`** | Object property (خاصية كائن) | `henkilo.nimi` أو `ika: 20` | الوصول لقيمة داخل الكائن باستخدام النقطة `.`. |
| **`ehtolause`** | Conditional statement (جملة شرطية) | `if (x > 5) { ... } else { ... }` | الكتلة الشرطية كاملة (`if` مع أقواسها). |
| **`ehto`** | Condition (الشرط نفسه) | `x > 5` أو `i < lista.length` | التعبير الموجود **داخل** أقواس الـ `if` أو `while` والذي ينتج `true`/`false`. |
| **`silmukka`** / **`toistorakenne`** | Loop (حلقة تكرار) | `for (let i = 0; ...)` <br> `while (...)` | كلا الكلمتين (`silmukka` و `toistorakenne`) تعنيان حلقة تكرار. |
| **`funktion määrittely`** | Function definition (تعريف دالة) | `function laske(a, b) { ... }` | المكان الذي نبني فيه الدالة ونكتب كودها. |
| **`funktion kutsu`** | Function call (استدعاء دالة) | `laske(5, 10);` | المكان الذي نشغّل فيه الدالة باسمها مع أقواس `()`. |
| **`parametri`** | Parameter (معامل التعريف) | `a` و `b` في `function laske(a, b)` | الأسماء الموجودة في سطر **تعريف** الدالة. |
| **`argumentti`** | Argument (وسيط الاستدعاء) | `5` و `10` في `laske(5, 10)` | القيم الفعلية الممررة عند **استدعاء** الدالة. |
| **`paluuarvo`** | Return value (قيمة الإرجاع) | `return tulos;` | القيمة التي تُرجعها الدالة بعد جملة `return`. |
| **`merkkijono`** | String (نص) | `"Tervetuloa"` أو `'Moi'` | أي نص محصور بين علامات تنصيص `" "` أو `' '` أو `` ` ` ``. |
| **`totuusarvo`** | Boolean (قيمة منطقية) | `true` أو `false` | قيم الصواب والخطأ فقط. |
| **`vertailuoperaattori`** | Comparison operator (أداة مقارنة) | `===`, `!==`, `<=`, `>=`, `<`, `>` | تُستخدم للمقارنة داخل الشروط. |
| **`sijoitusoperaattori`** | Assignment operator (أداة إسناد) | `=`, `+=`, `-=` | تُستخدم لإعطاء قيمة لمتغير. |
| **`looginen operaattori`** | Logical operator (أداة منطقية) | `&&` (ja), `||` (tai), `!` (ei) | لربط أكثر من شرط معاً. |

---

## 2. فخاخ شائعة في هذا السؤال (انتبه لها!)

1. **`parametri` vs `argumentti`:**
   * في `function tervehdi(nimi)` ← كلمة `nimi` هي **`parametri`**.
   * في `tervehdi("Aino")` ← القيمة `"Aino"` هي **`argumentti`**.
2. **`funktion määrittely` vs `funktion kutsu`:**
   * السطر الذي يبدأ بكلمة `function` (أو `const fn = () =>`) هو **`funktion määrittely`**.
   * السطر الذي يكتب اسم الدالة لتشغيلها هو **`funktion kutsu`**.
3. **`ehtolause` vs `ehto`:**
   * الجملة كاملة `if (ika >= 18) { ... }` هي **`ehtolause`**.
   * الجزء `ika >= 18` لوحده هو **`ehto`**.

---

## 3. التمرين العملي مع الحلول للمراجعة

### الكود:
```javascript
// [A]
const opiskelijat = [
  { nimi: "Liisa", pisteet: 85 }, // [B]
  { nimi: "Kalle", pisteet: 40 }
];

// [C]
function tarkistaKurssi(lista, raja) { // [D] = lista, raja
  let lapaisseet = 0; // [E]

  // [F]
  for (const opiskelija of lista) {
    // [G]
    if (opiskelija.pisteet >= raja) { // [H] = opiskelija.pisteet >= raja
      lapaisseet++;
    }
  }
  return lapaisseet; // [I]
}

const tulos = tarkistaKurssi(opiskelijat, 50); // [J] = tarkistaKurssi(opiskelijat, 50) , [K] = opiskelijat, 50
console.log("Läpäisseet:", tulos); // [L] = "Läpäisseet:"
```

### جدول المطابقة الصحيح:

| الرقم | المصطلح الفنلندي | الرمز الصحيح | الشرح |
| :---: | :--- | :---: | :--- |
| **1** | `taulukko` | **A** | مصفوفة `opiskelijat` المحصورة بين `[ ]`. |
| **2** | `olio` | **B** | كائن الطالب `{ nimi: "Liisa", pisteet: 85 }`. |
| **3** | `funktion määrittely` | **C** | تعريف الدالة `function tarkistaKurssi(...)`. |
| **4** | `parametri` | **D** | المعاملات `lista, raja` في رأس تعريف الدالة. |
| **5** | `muuttuja` | **E** | المتغير `let lapaisseet = 0;`. |
| **6** | `toistorakenne / silmukka` | **F** | حلقة التكرار `for (const opiskelija of lista)`. |
| **7** | `ehtolause` | **G** | جملة `if` الشرطية كاملة. |
| **8** | `ehto` | **H** | الشرط `opiskelija.pisteet >= raja` داخل الأقواس. |
| **9** | `paluuarvo` | **I** | قيمة الإرجاع في `return lapaisseet;`. |
| **10** | `funktion kutsu` | **J** | استدعاء الدالة `tarkistaKurssi(opiskelijat, 50)`. |
| **11** | `argumentti` | **K** | القيم الممررة عند الاستدعاء `opiskelijat, 50`. |
| **12** | `merkkijono` | **L** | النص `"Läpäisseet:"`. |