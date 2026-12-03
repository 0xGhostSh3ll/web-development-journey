# JavaScript сурсан тэмдэглэл

> JavaScript-ийг эхнээс нь алхам алхмаар сурсан тэмдэглэл. Хичээл бүр тайлбар, жишээ, дасгалтай.

## Агуулга

1. [Эхлэх: код хаана бичиж ажиллуулах вэ](#1-эхлэх-код-хаана-бичиж-ажиллуулах-вэ)
2. [console.log ба хувьсагч](#2-consolelog-ба-хувьсагч)
3. [Өгөгдлийн төрөл ба үйлдлүүд](#3-өгөгдлийн-төрөл-ба-үйлдлүүд)
4. [Template literal](#4-template-literal)
5. [if / else (нөхцөл)](#5-if--else-нөхцөл)
6. [Давталт](#6-давталт)
7. [Функц](#7-функц)
8. [Массив](#8-массив)
9. [Объект](#9-объект)
10. [for...of ба for...in](#10-forof-ба-forin)
11. [Гараас утга унших (readline)](#11-гараас-утга-унших-readline)
12. [Math.random ба Math.floor](#12-mathrandom-ба-mathfloor)
13. [Сумт функц (arrow function)](#13-сумт-функц-arrow-function)
14. [forEach, map, filter ба бусад массивын функцүүд](#14-foreach-map-filter-ба-бусад-массивын-функцүүд)
15. [Текстийн функцүүд](#15-текстийн-функцүүд)
16. [DOM](#16-dom)
17. [Төслүүд](#17-төслүүд)
18. [Түгээмэл алдаанууд](#18-түгээмэл-алдаанууд)

-



## 2. console.log ба хувьсагч

`console.log()` нь дэлгэцэнд юм хэвлэнэ.

```javascript
console.log("Сайн уу, дэлхий!");
```

Нэг `console.log` бүр шинэ мөрөнд хэвлэнэ. Таслалаар олон утга өгвөл нэг мөрөнд зайгаар тусгаарлагдан гарна:

```javascript
console.log("Бат", 21, "UB");   // Бат 21 UB
```

### Хувьсагч

Хувьсагч бол утга хадгалдаг "хайрцаг".

```javascript
let name = "0xGhostShell";   // дараа нь өөрчилж болно
const age = 21;              // өөрчилж болохгүй
let city = "Ulaanbaatar";

name = "Ghost";              // болно
// age = 22;                 // Алдаа: const-ийг солих боломжгүй
```

| Түлхүүр үг | Хэзээ хэрэглэх |
|---|---|
| `const` | Утга өөрчлөгдөхгүй бол (эхлээд үүнийг сонго) |
| `let` | Утга өөрчлөгдөх бол (тоолуур, нийлбэр гэх мэт) |
| `var` | Хуучин, хэрэглэхгүй |

Нэг нэрээр хоёр удаа зарлаж болохгүй:

```javascript
let x = 1;
let x = 2;   // Алдаа
```

### Тайлбар (comment)

```javascript
// Энэ бол тайлбар. Код ажиллахад нөлөөлөхгүй.
```

### Нэр өгөх дүрэм

- Үсэг, тоо, `_`, `$` ашиглаж болно
- Тоогоор эхэлж болохгүй
- Зай орж болохгүй
- Том, жижиг үсэг ялгаатай (`age` ба `Age` өөр)
- Хэд хэдэн үгтэй бол **camelCase**: `userName`, `totalPrice`

---

## 3. Өгөгдлийн төрөл ба үйлдлүүд

```javascript
let text = "Сайн уу";      // string (текст)
let number = 42;           // number (тоо)
let isStudent = true;      // boolean (үнэн/худал)
let nothing = null;        // хоосон утга
```

Текст үргэлж хашилттай. Тоо, `true`/`false` хашилтгүй.

| Бичлэг | JavaScript юу гэж ойлгох вэ |
|---|---|
| `42` | тоо |
| `"42"` | текст |
| `tsagaan` | хувьсагчийн нэр |
| `"tsagaan"` | текст |

### Тооцоолол

```javascript
let a = 10;
let b = 3;

console.log(a + b);   // 13
console.log(a - b);   // 7
console.log(a * b);   // 30
console.log(a / b);   // 3.3333...
console.log(a % b);   // 1 (хуваасны үлдэгдэл)

console.log("Сайн " + "уу");   // текст залгах
```

Хоёр товчлол:

```javascript
count++;          // count = count + 1
sum += 5;         // sum = sum + 5
```

---

## 4. Template literal

Текст дотор хувьсагч оруулахдаа **backtick** (`` ` ``) ашиглана. Энгийн хашилт `' '` эсвэл `" "` биш.

```javascript
const name = "Бат";
const age = 20;

console.log(`Нэр: ${name}`);
console.log(`Нас: ${age}`);
console.log(`${name} ${age} настай`);
```

| Хашилт | `${}` ажиллах уу? |
|---|---|
| `' '` | Үгүй |
| `" "` | Үгүй |
| `` ` ` `` | Тийм |


---

## 5. if / else (нөхцөл)

Код нөхцөл шалгаад, үнэн бол нэг зүйл, худал бол өөр зүйл хийнэ.

```javascript
const age = 15;

if (age >= 18) {
  console.log("Насанд хүрсэн");
} else {
  console.log("Хүүхэд");
}
```

### Олон сонголт

```javascript
const score = 75;

if (score >= 90) {
  console.log("A");
} else if (score >= 70) {
  console.log("B");
} else if (score >= 50) {
  console.log("C");
} else {
  console.log("Тэнцээгүй");
}
```

Дээрээс доош шалгаж, **эхний үнэн болсон** хэсгийг ажиллуулаад бусдыг алгасна.

### Харьцуулах тэмдэг

| Тэмдэг | Утга |
|---|---|
| `>` `<` | их, бага |
| `>=` `<=` | их буюу тэнцүү, бага буюу тэнцүү |
| `===` | тэнцүү |
| `!==` | тэнцүү биш |

Тэнцүү эсэхийг шалгахдаа **`===`** хэрэглэнэ. Нэг `=` нь утга оноох үйлдэл.

### Нөхцөл хослуулах

- `&&` гэвэл **бөгөөд** (хоёулаа үнэн)
- `||` гэвэл **эсвэл** (аль нэг нь үнэн)

```javascript
if (age >= 18 && hasTicket) {
  console.log("Орж болно");
}
```

### Алдаа: `18 <= age <= 64`

```javascript
// ❌ Буруу: ямар ч насанд үнэн болно
else if (18 <= age <= 64)

// ✅ Зөв
else if (age >= 18 && age <= 64)
```

JavaScript үүнийг `(18 <= age) <= 64` гэж уншдаг. `true` нь `1` болдог тул үргэлж үнэн гарна.

### Тэгш, сондгой

```javascript
if (number % 2 === 0) {
  console.log("Тэгш");
} else {
  console.log("Сондгой");
}
```

---

## 6. Давталт

### for

```javascript
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
```

| Хэсэг | Жишээ | Утга |
|---|---|---|
| Эхлэл | `let i = 1` | Тоолуур үүсгэнэ |
| Нөхцөл | `i <= 5` | Үнэн байх хугацаанд давтана |
| Алхам | `i++` | Давталт бүрт 1-ээр нэмнэ |

### Урагш ба хойш

| Чиглэл | Эхлэл | Нөхцөл | Алхам |
|---|---|---|---|
| Урагш | `i = 1` | `i <= 10` | `i++` |
| Хойш | `i = 10` | `i >= 1` | `i--` |

### while

```javascript
let count = 1;

while (count <= 5) {
  console.log(count);
  count++;   // мартвал төгсгөлгүй давталт болно (Ctrl + C-ээр зогсооно)
}
```

### Нийлбэр хуримтлуулах

```javascript
let sum = 0;

for (let i = 1; i <= 100; i++) {
  sum = sum + i;
}

console.log(sum);   // 5050
```

`sum`-ийг `let`-ээр зарлана (`const` биш), `console.log`-ийг давталтын **гадна** бичнэ.

### Үржих хүрээ

```javascript
for (let i = 1; i <= 10; i++) {
  console.log(`5 x ${i} = ${5 * i}`);
}
```

### break ба continue

```javascript
for (let i = 1; i <= 10; i++) {
  if (i === 3) continue;   // энэ удаагийг алгасна
  if (i === 6) break;      // давталтыг бүр зогсооно
  console.log(i);
}
// 1 2 4 5
```

---

## 7. Функц

Функц нь кодын нэг хэсгийг нэрлээд, хэрэгтэй болгондоо дуудаж ашигладаг арга.

```javascript
function greet(name) {
  console.log(`Сайн уу, ${name}!`);
}

greet("Бат");
greet("Болд");
```

- `name` бол **параметр**
- `"Бат"` бол **аргумент** (дуудахдаа өгч байгаа утга)
- Зөвхөн зарласнаар ажиллахгүй, `greet(...)` гэж **дуудаж** байж ажиллана
- Параметр болон функцийн нэрийг өөрөө сонгож болно

### return

`console.log` нь зөвхөн хэвлэнэ. `return` нь үр дүнг **буцаана**, түүнийг хувьсагчид хадгалж болно.

```javascript
function add(a, b) {
  return a + b;
}

const result = add(3, 5);
console.log(result);   // 8
```

`return` дуудагдмагц функц тэнд дуусна.

### Жишээнүүд

```javascript
function square(n) {
  return n * n;
}

function isAdult(age) {
  return age >= 18;     // шууд true эсвэл false буцаана
}

function maxOf(a, b) {
  if (a > b) {
    return a;
  } else {
    return b;
  }
}

function multiplicationTable(n) {
  for (let i = 1; i <= 10; i++) {
    console.log(`${n} x ${i} = ${n * i}`);
  }
}
```

### Функц дотроос функц дуудах

```javascript
function maxOf3(a, b, c) {
  return maxOf(maxOf(a, b), c);
}
```

### Анхдагч утга

```javascript
function greet(name = "Нөхөр") {
  console.log(`Сайн уу, ${name}!`);
}

greet();   // Сайн уу, Нөхөр!
```

---

## 8. Массив

Массив нь олон утгыг **нэг хувьсагчид, дараалалтайгаар** хадгалдаг жагсаалт.

100 хүний нэрийг хадгалахад 100 хувьсагч бичихгүй, нэг массив үүсгэнэ.

### 8.1 Массив үүсгэх

```javascript
const fruits = ["алим", "банана", "жүрж"];
const numbers = [10, 20, 30, 40];
const mixed = ["Бат", 21, true];    // янз бүрийн төрөл хольж болно
const empty = [];                   // хоосон массив
```

- `[ ]` хаалтаар бичнэ
- утгуудыг таслалаар тусгаарлана
- текст бол хашилттай, тоо бол хашилтгүй

### 8.2 Индекс (байрлал)

Элемент бүр **индекс** буюу дугаартай. Индекс **0-ээс** эхэлнэ.

```javascript
const fruits = ["алим", "банана", "жүрж"];
//                 0        1         2

console.log(fruits[0]);   // алим
console.log(fruits[1]);   // банана
console.log(fruits[2]);   // жүрж
console.log(fruits[5]);   // undefined (ийм индекс байхгүй)
```

Утга солих:

```javascript
fruits[1] = "лийр";
console.log(fruits);   // ["алим", "лийр", "жүрж"]
```

`const`-оор зарласан ч массивын **дотрох утгыг** солиж, нэмж, хасаж болно. Харин массивыг бүхэлд нь өөр массивоор солиж болохгүй:

```javascript
const arr = [1, 2];
arr.push(3);        // ✅ болно
arr = [5, 6];       // ❌ алдаа
```

### 8.3 length (урт)

```javascript
const fruits = ["алим", "банана", "жүрж"];

console.log(fruits.length);                  // 3
console.log(fruits[fruits.length - 1]);      // жүрж (сүүлийн элемент)
```

Сүүлийн индекс нь үргэлж `length - 1`, учир нь индекс 0-ээс эхэлдэг.

| Массив | `length` | Сүүлийн индекс |
|---|---|---|
| `["a", "b", "c"]` | 3 | 2 |
| `[10, 20]` | 2 | 1 |
| `[]` | 0 | байхгүй |

### 8.4 Нэмэх, хасах

```javascript
const arr = [1, 2, 3];

arr.push(4);       // төгсгөлд нэмнэ     → [1, 2, 3, 4]
arr.pop();         // төгсгөлөөс хасна   → [1, 2, 3]
arr.unshift(0);    // эхэнд нэмнэ        → [0, 1, 2, 3]
arr.shift();       // эхнээс хасна       → [1, 2, 3]
```

| Функц | Хаана | Үйлдэл | Юу буцаах |
|---|---|---|---|
| `push(x)` | төгсгөл | нэмнэ | шинэ урт |
| `pop()` | төгсгөл | хасна | хасагдсан элемент |
| `unshift(x)` | эхэн | нэмнэ | шинэ урт |
| `shift()` | эхэн | хасна | хасагдсан элемент |

Эдгээр нь **хуучин массивыг өөрөө өөрчилдөг**.

```javascript
const last = arr.pop();    // хасагдсан утгыг хадгалж болно
console.log(last);         // 3
```

### 8.5 Хайх, шалгах

```javascript
const nums = [5, 3, 8, 1];

nums.includes(8);     // true (байгаа эсэх)
nums.includes(100);   // false
nums.indexOf(3);      // 1 (хэддүгээр индекст байгааг)
nums.indexOf(100);    // -1 (олдсонгүй)
```

### 8.6 Хэсэг авах, залгах, текст болгох

```javascript
const nums = [10, 20, 30, 40, 50];

nums.slice(1, 3);     // [20, 30]  (төгсөх индекс орохгүй)
nums.slice(2);        // [30, 40, 50]
nums.slice(-2);       // [40, 50]  (сүүлийн 2)

[1, 2].concat([3, 4]);        // [1, 2, 3, 4]
[...[1, 2], ...[3, 4]];       // [1, 2, 3, 4] (spread: залгах орчин үеийн арга)

["a", "b", "c"].join("-");    // "a-b-c"
```

`slice` хуучин массивыг **өөрчлөхгүй**, шинэ массив буцаана.

### 8.7 Эрэмбэлэх, эргүүлэх

```javascript
[1, 2, 3].reverse();            // [3, 2, 1]  (өөрийг нь өөрчилнө)

["c", "a", "b"].sort();         // ["a", "b", "c"]
```

**Анхаар:** `sort()` нь тоог **текст шиг** эрэмбэлдэг.

```javascript
[10, 9, 1, 100].sort();                  // [1, 10, 100, 9] ❌
[10, 9, 1, 100].sort((a, b) => a - b);   // [1, 9, 10, 100] ✅ (өсөх)
[10, 9, 1, 100].sort((a, b) => b - a);   // [100, 10, 9, 1] ✅ (буурах)
```

`sort` ба `reverse` нь массивыг **өөрийг нь** өөрчилдөг. Хуучныг нь хадгалмаар бол хуулж аваад эрэмбэл:

```javascript
const sorted = [...nums].sort((a, b) => a - b);
```

### 8.8 Давталттай хамт

```javascript
const fruits = ["алим", "банана", "жүрж"];

// 1. Энгийн for (индекс хэрэгтэй үед)
for (let i = 0; i < fruits.length; i++) {
  console.log(`${i}: ${fruits[i]}`);
}

// 2. for...of (утга л хэрэгтэй үед, хамгийн цэвэр)
for (const fruit of fruits) {
  console.log(fruit);
}
```

Нөхцөл нь `i < fruits.length` (`<=` биш). `<=` бичвэл сүүлд нь байхгүй индекс (`undefined`) хүртэл гүйнэ.

### 8.9 Массив доторх массив

```javascript
const grid = [
  [1, 2, 3],
  [4, 5, 6],
];

console.log(grid[0]);      // [1, 2, 3]
console.log(grid[1][2]);   // 6 (1-р мөр, 2-р багана)
```

### 8.10 Объектын массив

Хамгийн түгээмэл хэрэглээ.

```javascript
const students = [
  { name: "Бат", score: 85 },
  { name: "Болд", score: 92 },
  { name: "Ганаа", score: 70 },
];

console.log(students[1].name);    // Болд
students.push({ name: "Саруул", score: 95 });
```

### 8.11 Массив ба хувьсагчийн нэг онцлог: хуулбар биш, холбоос

```javascript
const a = [1, 2, 3];
const b = a;          // b нь хуулбар биш, ижил массивыг заана
b.push(4);

console.log(a);       // [1, 2, 3, 4] ← a ч өөрчлөгдсөн!

const c = [...a];     // жинхэнэ хуулбар
c.push(5);
console.log(a);       // [1, 2, 3, 4] (өөрчлөгдөөгүй)
```

### 8.12 Массив дээр ажилладаг функцүүд

```javascript
function sumArray(arr) {
  let sum = 0;
  for (const n of arr) {
    sum += n;
  }
  return sum;
}

function average(arr) {
  return sumArray(arr) / arr.length;
}

function countEven(arr) {
  let count = 0;
  for (const n of arr) {
    if (n % 2 === 0) {
      count++;
    }
  }
  return count;
}

function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

function reverseArray(arr) {
  const result = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }
  return result;
}
```

### 8.13 Түгээмэл алдаа

| Алдаа | Шалтгаан | Засвар |
|---|---|---|
| `tsagaan is not defined` | текст хашилтгүй | `["tsagaan"]` |
| давталтад бүх массив хэвлэгдэнэ | `console.log(arr)` | `console.log(arr[i])` |
| сүүлийн элемент `undefined` | `i <= arr.length` | `i < arr.length` |
| `arr[arr.length]` `undefined` | сүүлийн индекс `length - 1` | `arr[arr.length - 1]` |
| `[10, 9, 100].sort()` буруу | текстээр эрэмбэлдэг | `.sort((a, b) => a - b)` |
| хуулсан массив хамт өөрчлөгдөнө | `const b = a` холбоос | `const b = [...a]` |


## 9. Объект

Объект нь холбоотой мэдээллийг **нэр (key)**-тэй нь хамт нэг дор хадгална.

```javascript
const person = {
  name: "0xGhostShell",
  age: 21,
  city: "Ulaanbaatar",
};

console.log(person.name);       // цэгээр хандах
console.log(person["city"]);    // хаалтаар хандах

person.age = 22;                // солих
person.job = "student";         // шинээр нэмэх
delete person.city;             // устгах
```

### Method (объект доторх функц)

```javascript
const user = {
  name: "Бат",
  greet() {
    console.log(`Намайг ${this.name} гэдэг`);
  },
};

user.greet();
```

`this` нь "энэ объект өөрөө".

### Объектын массив

```javascript
const students = [
  { name: "Бат", score: 85 },
  { name: "Болд", score: 92 },
  { name: "Ганаа", score: 70 },
];

console.log(students[1].name);   // Болд
```

```javascript
function topStudent(arr) {
  let best = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i].score > best.score) {
      best = arr[i];
    }
  }
  return best.name;
}
```

### Массив ба объектын ялгаа

| | Массив | Объект |
|---|---|---|
| Хаалт | `[ ]` | `{ }` |
| Хандах | `arr[0]` | `obj.name` |
| Хэзээ | ижил төрлийн жагсаалт | нэг зүйлийн олон шинж чанар |

---

## 10. for...of ба for...in

| | Юуг гүйдэг | Хэнд |
|---|---|---|
| `for...of` | **утгуудыг** | массив |
| `for...in` | **key-үүдийг** (нэрсийг) | объект |

Санах арга: **of = утга**, **in = нэр / индекс**.

```javascript
const colors = ["tsagaan", "har", "ulaan"];
for (const color of colors) {
  console.log(color);        // tsagaan, har, ulaan
}

const person = { name: "Бат", age: 20 };
for (const key in person) {
  console.log(`${key}: ${person[key]}`);   // name: Бат, age: 20
}
```

- `person[key]` гэж бичнэ. `person.key` гэвэл "key гэдэг нэртэй шинж чанар" хайж `undefined` өгнө.
- Массив дээр `for...in` хэрэглэвэл индекс (`0, 1, 2`) өгнө. Хэрэглэхгүй.
- Объект дээр `for...of` шууд ажиллахгүй. `Object.values(person)` ашиглана.

```javascript
for (const student of students) {
  sum += student.score;   // student нь нэг объект
}
```

`students` нь бүх жагсаалт, `student` нь жагсаалтын одоогийн нэг гишүүн.

---

## 11. Гараас утга унших (readline)

```javascript
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,      // гар
  output: process.stdout,    // дэлгэц
});

rl.question("Нэр: ", (answer) => {
  console.log(`Сайн уу, ${answer}!`);
  rl.close();                // хаахгүй бол програм дуусахгүй
});
```

- `rl.question` нь асуулт гаргаад хэрэглэгч Enter дарахыг хүлээнэ
- `(answer) => {...}` нь **callback**: Enter дарсны дараа ажиллана
- Гараас авсан утга **үргэлж текст** тул тоо хэрэгтэй бол `Number(answer)`

```javascript
"9" > "10"   // true (текстээр харьцуулна, буруу)
9 > 10       // false
```

`Number("abc")` нь `NaN` болдог. `isNaN(guess)`-ээр шалгана.

Бусад арга:

```javascript
const age = Number(process.argv[2]);   // node app.js 66
```

```javascript
const name = prompt("Нэр:");           // зөвхөн browser дээр
```

---

## 12. Math.random ба Math.floor

- `Math.random()` нь 0-ээс 1 хүртэл санамсаргүй бутархай тоо өгнө (1 гарахгүй)
- `Math.floor(x)` нь бутархайг доош нь тайрна (`3.9` → `3`)

```javascript
Math.floor(Math.random() * 6) + 1;     // шоо: 1-6
Math.floor(Math.random() * 100) + 1;   // 1-100
```

**Дүрэм:**

```javascript
Math.floor(Math.random() * боломжийн_тоо) + эхлэх_утга
```

| Хүрээ | Томьёо |
|---|---|
| 1-6 | `Math.floor(Math.random() * 6) + 1` |
| 0-9 | `Math.floor(Math.random() * 10)` |
| 5-15 | `Math.floor(Math.random() * 11) + 5` |

`+ 1`-гүй бол 0-ээс эхэлнэ, хамгийн их тоо нь гарахгүй.

```javascript
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
```

---

## 13. Сумт функц (arrow function)

Энгийн функцийн богино бичлэг.

```javascript
// Энгийн
function square(n) {
  return n * n;
}

// Сумт
const square = (n) => {
  return n * n;
};

// Нэг мөр бол { } ба return-ийг хасч болно
const square = (n) => n * n;

// Нэг параметртэй бол () хасч болно
const square = n => n * n;
```

`function` ба `=>`-ийг хамт бичихгүй:

```javascript
function square(n) => n * n;   // ❌ SyntaxError
```

`{ }` хэрэглэвэл `return` заавал хэрэгтэй:

```javascript
nums.map((n) => { n * 2; });          // ❌ [undefined, ...]
nums.map((n) => { return n * 2; });   // ✅
```

---

## 14. forEach, map, filter ба бусад массивын функцүүд

### 14.1 Үндсэн санаа: функцийг функцэд өгөх (callback)

Массивын эдгээр функцүүд нь **өөр функцийг аргумент болгон авдаг**. Тэр өгсөн функцийг **callback** гэнэ.

```javascript
nums.map((n) => n * 2);
//        ^^^^^^^^^^^^ энэ бол callback
```

Утга нь: **"массивын элемент бүрт энэ функцийг ажиллуул."**

`(n) => n * 2` дахь `n` нь параметр. Массивын функц элемент бүрийг нэг нэгээр нь танай функцэд өгөхөд `n` түүнийг барьж авна. Нэрийг өөрөө сонгож болно (`n`, `x`, `item`, `word`).

Үүнийг `for` давталттай харьцуулбал:

```javascript
// for давталт
const doubled = [];
for (const n of nums) {
  doubled.push(n * 2);
}

// map
const doubled = nums.map((n) => n * 2);
```

`map` дотрох `n` нь `for (const n of nums)` дахь `n`-тэй яг адил: **тухайн мөчид авч байгаа элемент**.

### 14.2 forEach: элемент бүрт үйлдэл хийх

```javascript
const fruits = ["алим", "банана", "жүрж"];

fruits.forEach((fruit) => {
  console.log(fruit);
});
```

Индекс авах (2-р параметр нь индекс):

```javascript
fruits.forEach((fruit, index) => {
  console.log(`${index + 1}. ${fruit}`);
});
// 1. алим
// 2. банана
// 3. жүрж
```

Нийлбэр:

```javascript
let sum = 0;
[5, 10, 15].forEach((n) => {
  sum += n;
});
console.log(sum);   // 30
```

Онцлог:
- **Юу ч буцаадаггүй** (`undefined`). Зөвхөн үйлдэл хийнэ (хэвлэх, DOM-д нэмэх, нийлбэр хуримтлуулах).
- Дундаас нь `break`-ээр зогсоож **болохгүй**. Хэрэгтэй бол `for...of` хэрэглэнэ.

### 14.3 map: элемент бүрийг өөрчилж шинэ массив үүсгэх

```javascript
const nums = [1, 2, 3];
const doubled = nums.map((n) => n * 2);

console.log(doubled);   // [2, 4, 6]
console.log(nums);      // [1, 2, 3] (хуучин нь өөрчлөгдөхгүй)
```

| Давталт | `n` | Буцаасан утга |
|---|---|---|
| 1-р | 1 | 2 |
| 2-р | 2 | 4 |
| 3-р | 3 | 6 |

`map` нь буцаасан утгуудыг цуглуулаад **ижил урттай шинэ массив** болгоно.

Жишээнүүд:

```javascript
[1, 2, 3, 4, 5].map((n) => n * n);              // [1, 4, 9, 16, 25]
["alim", "kiwi"].map((w) => w.toUpperCase());   // ["ALIM", "KIWI"]
[10, 20].map((n) => `${n} төгрөг`);             // ["10 төгрөг", "20 төгрөг"]

// объектын массиваас зөвхөн нэрсийг авах
students.map((s) => s.name);                    // ["Бат", "Болд", "Ганаа"]

// объектыг өөрчилж шинэ объект гаргах
students.map((s) => ({ name: s.name, score: s.score + 5 }));
```

**Анхаар (1):** `{ }` хэрэглэвэл `return` заавал хэрэгтэй:

```javascript
nums.map((n) => n * 2);               // ✅ автоматаар буцаана
nums.map((n) => { return n * 2; });   // ✅
nums.map((n) => { n * 2; });          // ❌ [undefined, undefined, undefined]
```

**Анхаар (2):** объект буцаах бол заавал `( )`-д хаана:

```javascript
students.map((s) => ({ name: s.name }));   // ✅
students.map((s) => { name: s.name });     // ❌ { } нь функцийн бие гэж ойлгогдоно
```

### 14.4 filter: нөхцөл хангасныг шинэ массив болгох

```javascript
const nums = [5, 12, 8, 20, 3];
const big = nums.filter((n) => n > 10);

console.log(big);   // [12, 20]
```

Callback нь **`true` эсвэл `false`** буцаах ёстой. `true` бол элемент үлдэнэ, `false` бол хасагдана.

| `n` | `n > 10` | Үр дүн |
|---|---|---|
| 5 | false | хасна |
| 12 | true | үлдээнэ |
| 8 | false | хасна |
| 20 | true | үлдээнэ |
| 3 | false | хасна |

Жишээнүүд:

```javascript
[1, 2, 3, 4, 5, 6].filter((n) => n % 2 === 0);     // [2, 4, 6]
["alim", "banana", "kiwi"].filter((w) => w.length > 4);   // ["banana"]
students.filter((s) => s.score >= 75);             // 75-аас дээш сурагчид
```

`filter` нь шинэ массивын урт хуучнаасаа **богино эсвэл ижил** байж болно.

### 14.5 map ба filter-ийг хослуулах

`filter` нь шинэ массив буцаадаг тул дээр нь шууд `.map` залгаж болно:

```javascript
const result = [1, 2, 3, 4, 5, 6]
  .filter((n) => n % 2 === 0)   // [2, 4, 6]
  .map((n) => n * n);           // [4, 16, 36]
```

Тэнцсэн сурагчдын нэр:

```javascript
const passedNames = students
  .filter((s) => s.score >= 75)
  .map((s) => s.name);          // ["Бат", "Болд"]
```

Дараалал чухал: эхлээд сонгоод (`filter`), дараа нь хувиргана (`map`).

### 14.6 find, some, every

```javascript
const nums = [5, 12, 8, 20, 3];

nums.find((n) => n > 10);      // 12 (нөхцөл хангасан ЭХНИЙ элемент)
nums.find((n) => n > 100);     // undefined (олдохгүй бол)

nums.some((n) => n > 10);      // true  (ядаж НЭГ нь хангаж байна уу?)
nums.every((n) => n > 0);      // true  (БҮГД нь хангаж байна уу?)
nums.every((n) => n > 10);     // false
```

| Функц | Юу буцаах |
|---|---|
| `find` | нөхцөл хангасан эхний элемент (эсвэл `undefined`) |
| `findIndex` | тэр элементийн индекс (эсвэл `-1`) |
| `some` | `true` / `false` (ядаж нэг нь) |
| `every` | `true` / `false` (бүгд нь) |

```javascript
students.find((s) => s.name === "Болд");   // { name: "Болд", score: 92 }
```

### 14.7 reduce: массивыг нэг утга болгох

Нийлбэр, дундаж, хамгийн их зэргийг олоход хэрэглэнэ.

```javascript
const nums = [10, 20, 30];

const sum = nums.reduce((total, n) => total + n, 0);
console.log(sum);   // 60
```

| Хэсэг | Утга |
|---|---|
| `total` | хуримтлуулсан утга (өмнөх алхмын үр дүн) |
| `n` | одоогийн элемент |
| `0` (сүүлийн аргумент) | `total`-ийн эхний утга |

Алхам алхмаар:

| Давталт | `total` (өмнө) | `n` | Буцаасан (`total + n`) |
|---|---|---|---|
| 1 | 0 | 10 | 10 |
| 2 | 10 | 20 | 30 |
| 3 | 30 | 30 | 60 |

Энэ нь `let sum = 0; for (...) sum += n;`-тэй яг адил санаа.

```javascript
// сурагчдын онооны нийлбэр
const totalScore = students.reduce((total, s) => total + s.score, 0);
const avg = totalScore / students.length;
```

### 14.8 sort: callback-тай эрэмбэлэх

```javascript
[10, 9, 1, 100].sort((a, b) => a - b);   // [1, 9, 10, 100] (өсөх)
[10, 9, 1, 100].sort((a, b) => b - a);   // [100, 10, 9, 1] (буурах)

// оноогоор нь буурах дарааллаар
students.sort((a, b) => b.score - a.score);
```

`sort` нь массивыг **өөрийг нь өөрчилдөг**.

### 14.9 Хураангуй хүснэгт

| Функц | Хийх зүйл | Юу буцаах | Хуучин массив |
|---|---|---|---|
| `forEach` | элемент бүрт үйлдэл хийх | юу ч үгүй | өөрчлөгдөхгүй |
| `map` | элемент бүрийг хувиргах | ижил урттай шинэ массив | өөрчлөгдөхгүй |
| `filter` | нөхцөл хангасныг сонгох | шинэ массив | өөрчлөгдөхгүй |
| `find` | эхний тохирохыг олох | 1 элемент | өөрчлөгдөхгүй |
| `some` / `every` | нөхцөл шалгах | `true` / `false` | өөрчлөгдөхгүй |
| `reduce` | нэг утга болгон нэгтгэх | 1 утга | өөрчлөгдөхгүй |
| `sort` | эрэмбэлэх | эрэмбэлсэн массив | **өөрчлөгдөнө** |

### 14.10 Хэзээ юуг сонгох вэ

| Хүсэж байгаа зүйл | Хэрэглэх |
|---|---|
| Бүх элементийг хэвлэх, DOM-д нэмэх | `forEach` |
| Бүх элементийг өөрчилж шинэ жагсаалт хийх | `map` |
| Зарим элементийг сонгох | `filter` |
| Нэгийг нь хайх | `find` |
| "Байгаа юу?", "бүгд мөн үү?" | `some`, `every` |
| Нийлбэр, дундаж гэх мэт нэг тоо гаргах | `reduce` |
| Дундаас нь зогсоох хэрэгтэй | `for...of` + `break` |

### 14.11 `for` давталтыг сумт функц болгох жишээ

```javascript
// Өмнө: for давталттай
function passed(arr) {
  const result = [];
  for (const student of arr) {
    if (student.score >= 75) {
      result.push(student.name);
    }
  }
  return result;
}

// Одоо: filter + map
const passed = (arr) =>
  arr.filter((s) => s.score >= 75).map((s) => s.name);
```

Нэр өгсөн функцийг шууд өгч болно:

```javascript
const capitalize = (w) => w[0].toUpperCase() + w.slice(1).toLowerCase();
["bat", "boLd"].map(capitalize);   // ["Bat", "Bold"]
```

### 14.12 Түгээмэл алдаа

| Алдаа | Шалтгаан | Засвар |
|---|---|---|
| `map` үр дүн `[undefined, ...]` | `{ }` хэрэглээд `return` мартсан | `return` нэмэх |
| `forEach` үр дүн `undefined` | `forEach` юу ч буцаадаггүй | шинэ массив хэрэгтэй бол `map` |
| `filter` хоосон `[]` гарав | нөхцөл хэзээ ч үнэн болохгүй | нөхцөл, `>`/`>=`-г шалга |
| `filter` дотор `=` бичсэн | `=` оноох үйлдэл | `===` |
| `find` үр дүн `undefined` | тохирох элемент байхгүй | үр дүнг шалгаад ашигла |
| `sort` тоог буруу эрэмбэлсэн | текстээр харьцуулдаг | `(a, b) => a - b` |
| `reduce`-ийн нийлбэр `NaN` | эхний утга `0` өгөөгүй | `.reduce(..., 0)` |

### 14.13 Дасгал

1. `[1, 2, 3, 4, 5]`-ийн квадратуудыг `map`-аар гарга: `[1, 4, 9, 16, 25]`
2. `[5, 12, 8, 20, 3]`-аас 10-аас их тоог `filter`-ээр ол: `[12, 20]`
3. `["alim", "banana", "kiwi"]`-г `map`-аар том үсэгтэй болго.
4. `[1, 2, 3, 4, 5, 6]`-аас тэгш тоог олоод квадратыг нь гарга: `[4, 16, 36]`
5. `students`-аас оноо нь 90-ээс дээш сурагчийг `find`-аар ол.
6. `[10, 20, 30]`-ийн нийлбэрийг `reduce`-ээр ол.
7. **Сорилт:** `students`-ийн дундаж оноог `reduce`-ээр ол.

---

## 15. Текстийн функцүүд

```javascript
"alim".toUpperCase();          // "ALIM"
"BAT".toLowerCase();           // "bat"
"hello".length;                // 5
```

Текст өөрчлөгддөггүй, функц **шинэ текст буцаадаг**. Үр дүнг хадгалах хэрэгтэй.

### slice

```javascript
текст.slice(эхлэх, төгсөх)   // төгсөх индекс ОРОХГҮЙ
```

```javascript
const word = "javascript";
word.slice(0, 4);    // "java"
word.slice(4);       // "script"
word.slice(-6);      // "script" (төгсгөлөөс тоолно)
word.slice(0, -1);   // "javascrip"
```

Массив дээр яг адилхан ажиллана.

### Эхний үсгийг том болгох

```javascript
const capitalize = (word) =>
  word[0].toUpperCase() + word.slice(1).toLowerCase();

["bat", "boLd", "ganAa"].map(capitalize);   // ["Bat", "Bold", "Ganaa"]
```

### Эгшиг тоолох, анхны тоо

```javascript
function countVowels(text) {
  const vowels = "aeiou";
  let count = 0;
  for (const char of text.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i < n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}
```

---

## 16. DOM

**DOM (Document Object Model)** нь браузер HTML хуудсыг **объектуудын мод** болгон хадгалсан хэлбэр. Элемент бүр нь объект тул `person.age = 21` шиг `title.textContent = "..."` гэж өөрчилбөл дэлгэц дээр шууд өөрчлөгдөнө.

DOM нь **браузер дээр** ажиллана (`node` командаар биш).

### Файлууд

**index.html**
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>DOM</title>
</head>
<body>
  <h1 id="title">Сайн уу</h1>
  <button id="btn">Өнгө солих</button>

  <script src="script.js"></script>
</body>
</html>
```

`<script>` нь `</body>`-ийн өмнө байх ёстой. Тэгэхгүй бол элемент үүсэхээс өмнө код ажиллаж `null` олдоно.

### Гурван алхам

Бүх DOM код энэ загварт орно:

```javascript
// 1. ОЛОХ
const title = document.getElementById("title");
const btn = document.getElementById("btn");

// 2. СОНСОХ
btn.addEventListener("click", () => {
  // 3. ӨӨРЧЛӨХ
  title.style.color = "red";
});
```

### Элемент олох

| Арга | Юу сонгох |
|---|---|
| `getElementById("title")` | `id="title"` элемент |
| `querySelector(".text")` | CSS-ээр эхний тохирох элемент |
| `querySelectorAll("p")` | бүх тохирох элементүүд |

HTML-ийн `id="title"` ба JS-ийн `getElementById("title")` яг ижил байх ёстой. JS-ийн хувьсагчийн нэр өөр байж болно.

### Өөрчлөх

```javascript
title.textContent = "Шинэ текст";
title.style.color = "red";
title.style.fontSize = "40px";      // CSS-ийн font-size нь camelCase болно
title.classList.add("active");
title.classList.remove("active");
title.classList.toggle("active");
```

### Event

```javascript
btn.addEventListener("click", () => { ... });
```

Утга: **"btn товчийг дарах үед `{ }` доторх кодыг ажиллуул."** Хаалганы хонх шиг: хонх залгахад (`addEventListener`) хүн ирэхэд (дарагдахад) юу хийхээ бэлдсэн байна. `rl.question`-ийн callback-тэй ижил санаа.

Үйлдлүүд: `"click"`, `"input"`, `"mouseover"`, `"keydown"`.

### Тоолуур

```html
<h2 id="count">0</h2>
<button id="plus">+1</button>
```

```javascript
const countEl = document.getElementById("count");
const plus = document.getElementById("plus");

let count = 0;

plus.addEventListener("click", () => {
  count++;                          // хувьсагч өсөнө
  countEl.textContent = count;      // дэлгэц дээр харуулна
});
```

`count` нь JS-ийн тоо, `countEl` нь хуудасны элемент. Хоёр дахь мөрийг мартвал дэлгэц өөрчлөгдөхгүй.

### Input-аас утга авах

```javascript
const input = document.getElementById("nameInput");
const name = input.value;           // үргэлж текст
const num = Number(input.value);    // тоо хэрэгтэй бол
```

### Шинэ элемент үүсгэх

```javascript
const li = document.createElement("li");
li.textContent = "Шинэ зүйл";
list.appendChild(li);
```

```javascript
fruits.forEach((fruit) => {
  const li = document.createElement("li");
  li.textContent = fruit;
  list.appendChild(li);
});
```

### Алдаа: `Cannot read properties of null`

Элемент олдохгүй бол `querySelector` нь `null` буцаана. Шалгах зүйл:
- id/class нэр HTML-тэй яг ижил эсэх
- `<script>` нь `</body>`-ийн өмнө байгаа эсэх

---

## 17. Төслүүд

### Тооны таавар тоглоом

```javascript
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const secret = Math.floor(Math.random() * 100) + 1;
let tries = 0;

function ask() {
  rl.question("1-100 хоорондох тоог таа: ", (answer) => {
    const guess = Number(answer);
    tries++;

    if (guess === secret) {
      console.log(`${tries} оролдлогоор таалаа! 🎉`);
      rl.close();
    } else if (guess < secret) {
      console.log("Бага байна, дахин оролд.");
      ask();
    } else {
      console.log("Их байна, дахин оролд.");
      ask();
    }
  });
}

ask();
```



### Дараагийн төслүүд
- Тооцоолуур
- To-do жагсаалт (input, товч, `<ul>`, `createElement`)
- DOM тоолуур (`+1`, `-1`, reset)

---

## 18. Түгээмэл алдаанууд

| Алдаа | Шалтгаан | Засвар |
|---|---|---|
| `'Name: ${name}'` утга орлуулахгүй | энгийн хашилт | backtick `` ` `` хэрэглэх |
| `tsagaan is not defined` | текст хашилтгүй | `"tsagaan"` |
| `console.lof is not a function` | үсгийн алдаа | `console.log` |
| `18 <= age <= 64` үргэлж үнэн | холбож бичсэн | `age >= 18 && age <= 64` |
| нийлбэр 0 хэвээр | `sum + i` хадгалаагүй | `sum = sum + i` |
| `const sum` солигдохгүй | `const` хэрэглэсэн | `let sum` |
| давталт ажиллахгүй (`i=10; i<=1`) | нөхцөл буруу чиглэлд | хойш тоолбол `i >= 1` |
| давталтад бүх массив хэвлэгдэнэ | `console.log(colors)` | `console.log(colors[i])` |
| `max0f` ба `maxOf` өөр нэр | `0` (тоо) ба `O` (үсэг) | нэрээ шалгах |
| `"37" === 37` үргэлж худал | гарнаас текст орж ирдэг | `Number(answer)` |
| тоолуур харагдахгүй | `tries++` мартсан | `tries++` нэмэх |
| `prompt is not defined` | Node.js-д `prompt` байхгүй | `readline` ашиглах |
| `function f(n) => n*n` | `function` ба `=>` хольсон | `const f = (n) => n * n` |
| `map` дотор `undefined` | `{ }` хэрэглээд `return` мартсан | `return` бичих эсвэл `{ }` хасах |
| `Cannot read properties of null` | DOM элемент олдоогүй | id, `<script>`-ийн байрлал шалгах |




