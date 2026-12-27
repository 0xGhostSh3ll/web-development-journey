# HTML — Хичээл 6: HTML Lists (Жагсаалт)

## 📌 Танилцуулга

Энэ хичээлээр HTML дээр жагсаалт хэрхэн үүсгэх талаар сурлаа.

HTML-д жагсаалт үүсгэх үндсэн 3 төрөл байдаг:

1. Unordered List — Дугаарлаагүй жагсаалт
2. Ordered List — Дугаарласан жагсаалт
3. Description List — Тайлбарын жагсаалт

Жагсаалтыг вебсайт дээр цэс, ангилал, мэдээлэл, алхам дараалал зэргийг харуулахад ашигладаг.

---

## 1. `<ul>` — Unordered List (Дугаарлаагүй жагсаалт)

`<ul>` tag нь дугаарлаагүй жагсаалт үүсгэдэг.

Жагсаалтын элемент бүрийн эхэнд bullet буюу цэг гарч ирдэг.

### Жишээ:

```html
<h1>My Hobbies</h1>

<ul>
    <li>Programming</li>
    <li>Gaming</li>
    <li>Reading</li>
    <li>Learning Cyber Security</li>
</ul>
```

### Үр дүн:

- Programming
- Gaming
- Reading
- Learning Cyber Security

### Тайлбар:

- `<ul>` — Жагсаалт эхлүүлнэ.
- `<li>` — Жагсаалтын нэг элементийг үүсгэнэ.
- `</ul>` — Жагсаалтыг дуусгана.

**Ашиглах тохиолдол:**
- Хобби жагсаах.
- Бүтээгдэхүүний ангилал харуулах.
- Вебсайтын цэс үүсгэх.
- Дараалал чухал биш мэдээлэл жагсаах.

---

## 2. `<ol>` — Ordered List (Дугаарласан жагсаалт)

`<ol>` tag нь дугаарласан жагсаалт үүсгэдэг.

Жагсаалтын элементүүд 1, 2, 3 гэх мэт дугаартай харагдана.

### Жишээ:

```html
<h1>How to Learn HTML</h1>

<ol>
    <li>Learn HTML Basics</li>
    <li>Learn HTML Tags</li>
    <li>Practice Coding</li>
    <li>Build a Website</li>
</ol>
```

### Үр дүн:

1. Learn HTML Basics
2. Learn HTML Tags
3. Practice Coding
4. Build a Website

### Тайлбар:

- `<ol>` — Дугаарласан жагсаалт эхлүүлнэ.
- `<li>` — Жагсаалтын нэг элементийг үүсгэнэ.

**Ашиглах тохиолдол:**
- Алхам дараалал харуулах.
- Зааварчилгаа бичих.
- Эрэмбэлсэн мэдээлэл харуулах.
- Дараалал чухал мэдээлэл жагсаах.

---

## 3. `<ol>`-ийн `type` Attribute

`<ol>` tag дээр `type` attribute ашиглан дугаарын хэлбэрийг өөрчилж болно.

### ① Тоогоор дугаарлах

```html
<ol type="1">
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
</ol>
```

Үр дүн: 1, 2, 3

### ② Том үсгээр дугаарлах

```html
<ol type="A">
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
</ol>
```

Үр дүн: A, B, C

### ③ Жижиг үсгээр дугаарлах

```html
<ol type="a">
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
</ol>
```

Үр дүн: a, b, c

### ④ Том ром тоогоор дугаарлах

```html
<ol type="I">
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
</ol>
```

Үр дүн: I, II, III

### ⑤ Жижиг ром тоогоор дугаарлах

```html
<ol type="i">
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
</ol>
```

Үр дүн: i, ii, iii

### `type` Attribute-ийн хураангуй

| Type | Дугаарлалтын хэлбэр |
|---|---|
| `1` | 1, 2, 3 |
| `A` | A, B, C |
| `a` | a, b, c |
| `I` | I, II, III |
| `i` | i, ii, iii |

---

## 4. `<li>` — List Item (Жагсаалтын элемент)

`<li>` tag нь жагсаалтын нэг элементийг илэрхийлдэг.

Үүнийг ихэвчлэн `<ul>` болон `<ol>` дотор ашиглана.

### Жишээ:

```html
<ul>
    <li>Apple</li>
    <li>Banana</li>
    <li>Orange</li>
</ul>
```

Энэ жишээнд 3 ширхэг `<li>` байна.

Тус бүр нь жагсаалтын нэг элементийг илэрхийлнэ.

---

## 5. Nested List (Дотор жагсаалт)

Nested List гэдэг нь нэг жагсаалтын дотор өөр жагсаалт үүсгэхийг хэлнэ.

### Жишээ:

```html
<h1>Programming Languages</h1>

<ul>
    <li>Frontend
        <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
        </ul>
    </li>

    <li>Backend
        <ul>
            <li>Python</li>
            <li>PHP</li>
            <li>Java</li>
        </ul>
    </li>
</ul>
```

### Үр дүн:

- Frontend
  - HTML
  - CSS
  - JavaScript
- Backend
  - Python
  - PHP
  - Java

### Ашиглах тохиолдол:

- Вебсайтын цэс.
- Бүтээгдэхүүний ангилал.
- Хичээлийн жагсаалт.
- Олон түвшний мэдээлэл харуулах.

**Анхаарах зүйл:** Дотор жагсаалтыг тухайн гаднах `<li>` элементийн дотор байрлуулна.

---

## 6. `<dl>` — Description List (Тайлбарын жагсаалт)

`<dl>` tag нь нэр томьёо болон түүний тайлбарыг жагсаахад ашиглагддаг.

Үүнд дараах хоёр tag ашиглана:

- `<dt>` — Тайлбарлах нэр томьёо.
- `<dd>` — Тухайн нэр томьёоны тайлбар.

### Жишээ:

```html
<h1>Web Development Terms</h1>

<dl>

    <dt>HTML</dt>
    <dd>Веб хуудасны бүтцийг үүсгэдэг хэл.</dd>

    <dt>CSS</dt>
    <dd>Веб хуудасны загвар, дизайныг тодорхойлдог хэл.</dd>

    <dt>JavaScript</dt>
    <dd>Веб хуудаст үйлдэл, интерактив боломж нэмдэг хэл.</dd>

</dl>
```

### Тайлбар:

| Tag | Үүрэг |
|---|---|
| `<dl>` | Тайлбарын жагсаалт эхлүүлнэ. |
| `<dt>` | Тайлбарлах нэр томьёог бичнэ. |
| `<dd>` | Тухайн нэр томьёоны тайлбарыг бичнэ. |

### Ашиглах тохиолдол:

- Техникийн нэр томьёо тайлбарлах.
- Толь бичиг хийх.
- Асуулт болон тайлбар харуулах.
- Веб хөгжүүлэлтийн ойлголтуудыг тайлбарлах.

---

## 7. `<ul>` болон `<ol>` хоёрын ялгаа

| `<ul>` | `<ol>` |
|---|---|
| Дугаарлаагүй жагсаалт | Дугаарласан жагсаалт |
| Bullet буюу цэг ашиглана | Тоо, үсэг, ром тоо ашиглана |
| Дараалал чухал биш үед ашиглана | Дараалал чухал үед ашиглана |

### Жишээ:

**Дугаарлаагүй жагсаалт:**

```html
<ul>
    <li>CS2</li>
    <li>Minecraft</li>
    <li>GTA V</li>
</ul>
```

**Дугаарласан жагсаалт:**

```html
<ol>
    <li>HTML сурах</li>
    <li>CSS сурах</li>
    <li>JavaScript сурах</li>
</ol>
```

---

## 💻 Бүх сэдвийг нэгтгэсэн жишээ

```html
<!DOCTYPE html>
<html lang="mn">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HTML Lists</title>
</head>
<body>

    <h1>HTML Lists</h1>

    <h2>My Hobbies</h2>

    <ul>
        <li>Programming</li>
        <li>Gaming</li>
        <li>Reading</li>
    </ul>

    <h2>My Learning Steps</h2>

    <ol>
        <li>Learn HTML</li>
        <li>Learn CSS</li>
        <li>Learn JavaScript</li>
    </ol>

    <h2>Programming Languages</h2>

    <ol type="A">
        <li>C</li>
        <li>Python</li>
        <li>JavaScript</li>
    </ol>

    <h2>Programming Categories</h2>

    <ul>
        <li>Frontend
            <ul>
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
            </ul>
        </li>

        <li>Backend
            <ul>
                <li>Python</li>
                <li>PHP</li>
                <li>C</li>
            </ul>
        </li>
    </ul>

    <h2>Web Development Terms</h2>

    <dl>
        <dt>HTML</dt>
        <dd>Веб хуудасны бүтцийг үүсгэдэг хэл.</dd>

        <dt>CSS</dt>
        <dd>Веб хуудасны дизайныг тодорхойлдог хэл.</dd>

        <dt>JavaScript</dt>
        <dd>Веб хуудаст интерактив үйлдэл нэмдэг хэл.</dd>
    </dl>

</body>
</html>
```

---

## 📝 Дадлага ажил (Assignment)

### Assignment: My Learning Roadmap

`index.html` файл үүсгээд дараах даалгавруудыг хийгээрэй.

**Даалгавар 1 — My Hobbies**

`<ul>` ашиглан өөрийн 5 хоббиг жагсаа.

**Даалгавар 2 — My Learning Steps**

`<ol>` ашиглан HTML сурах 5 алхмыг дугаарлан бич.

**Даалгавар 3 — Programming Languages**

`<ol type="A">` ашиглан дараах хэлнүүдийг жагсаа:

- C
- Python
- JavaScript
- Java

**Даалгавар 4 — Nested List**

`<ul>` ашиглан дараах бүтэцтэй жагсаалт үүсгэ:

- Frontend
  - HTML
  - CSS
  - JavaScript
- Backend
  - Python
  - PHP
  - C

**Даалгавар 5 — Description List**

`<dl>`, `<dt>`, `<dd>` ашиглан дараах ойлголтуудыг тайлбарла:

- HTML
- CSS
- JavaScript
- Cyber Security

---

## 🧠 Өөрийгөө шалгах асуултууд

1. `<ul>` болон `<ol>` хоёр ямар ялгаатай вэ?
2. `<li>` ямар үүрэгтэй вэ?
3. `<ol type="A">` ямар үр дүн гаргах вэ?
4. Nested List гэж юу вэ?
5. `<dl>`, `<dt>`, `<dd>` гурвын үүрэг юу вэ?

---

