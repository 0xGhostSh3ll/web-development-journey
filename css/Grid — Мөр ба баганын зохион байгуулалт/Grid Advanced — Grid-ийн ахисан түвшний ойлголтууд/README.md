# CSS — LESSON 12
## CSS Grid Advanced — Grid-ийн ахисан түвшний ойлголтууд

### 📌 Хичээлийн зорилго

Энэ хичээлээр CSS Grid ашиглан элементүүдийг илүү нарийн зохион байгуулж, вебсайтын layout хийхэд суралцана.

Өмнөх хичээлээр:
- `display: grid`
- `grid-template-columns`
- `grid-template-rows`
- `fr`
- `gap`
- `repeat()`
- `minmax()`

зэрэг property-нуудыг үзсэн.

Харин энэ хичээлээр дараах ойлголтуудыг сурна:

1. `grid-column`
2. `grid-row`
3. `grid-column-start`
4. `grid-column-end`
5. `grid-row-start`
6. `grid-row-end`
7. `grid-template-areas`
8. `grid-area`
9. `auto-fit`
10. `auto-fill`

---

# 1. grid-column

`grid-column` нь Grid элементүүдийг олон багана дамнуулан байрлуулахад ашиглагдана.

### Жишээ:

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
}

.box1 {
    grid-column: 1 / 3;
}
```

`grid-column: 1 / 3;` гэдэг нь тухайн элементийг 1-р баганын эхлэлээс 3-р баганын эхлэл хүртэл байрлуулна гэсэн үг.

Ингэснээр Box 1 нь хоёр баганын зайг эзэлнэ.

---

# 2. grid-row

`grid-row` нь Grid элементүүдийг олон мөр дамнуулан байрлуулахад ашиглагдана.

### Жишээ:

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 100px);
    gap: 10px;
}

.box1 {
    grid-row: 1 / 3;
}
```

`grid-row: 1 / 3;` гэдэг нь тухайн элементийг 1-р мөрийн эхлэлээс 3-р мөрийн эхлэл хүртэл байрлуулна гэсэн үг.

---

# 3. grid-column-start болон grid-column-end

Эдгээр property нь элементийн баганын эхлэл болон төгсгөлийг тус тус тодорхойлно.

### Жишээ:

```css
.box1 {
    grid-column-start: 1;
    grid-column-end: 3;
}
```

Дээрх кодыг дараах байдлаар товчилж болно:

```css
.box1 {
    grid-column: 1 / 3;
}
```

- `grid-column-start` — Баганын эхлэх шугам.
- `grid-column-end` — Баганын дуусах шугам.

---

# 4. grid-row-start болон grid-row-end

Эдгээр property нь элементийн мөрийн эхлэл болон төгсгөлийг тодорхойлно.

### Жишээ:

```css
.box1 {
    grid-row-start: 1;
    grid-row-end: 3;
}
```

Дээрх кодыг дараах байдлаар товчилж болно:

```css
.box1 {
    grid-row: 1 / 3;
}
```

- `grid-row-start` — Мөрийн эхлэх шугам.
- `grid-row-end` — Мөрийн дуусах шугам.

---

# 5. grid-template-areas

`grid-template-areas` нь Grid layout-ийн бүтцийг нэр өгч тодорхойлоход ашиглагдана.

Жишээ нь вебсайтыг дараах бүтэцтэй зохион байгуулж болно:

```text
+---------------------------+
|          HEADER           |
+-------------+-------------+
|             |             |
|   SIDEBAR   |    MAIN     |
|             |             |
+-------------+-------------+
|          FOOTER           |
+---------------------------+
```

### HTML:

```html
<div class="container">
    <header>Header</header>
    <aside>Sidebar</aside>
    <main>Main Content</main>
    <footer>Footer</footer>
</div>
```

### CSS:

```css
.container {
    display: grid;

    grid-template-columns: 200px 1fr;

    grid-template-rows: 100px 300px 100px;

    grid-template-areas:
        "header header"
        "sidebar main"
        "footer footer";

    gap: 10px;
}
```

Энд:

- Header хоёр баганыг эзэлнэ.
- Sidebar эхний баганад байрлана.
- Main хоёр дахь баганад байрлана.
- Footer хоёр баганыг эзэлнэ.

---

# 6. grid-area

`grid-area` нь HTML элементийг `grid-template-areas` дотор тодорхойлсон хэсэгт байрлуулна.

### Жишээ:

```css
header {
    grid-area: header;
}

aside {
    grid-area: sidebar;
}

main {
    grid-area: main;
}

footer {
    grid-area: footer;
}
```

`grid-area: header;` гэдэг нь тухайн элементийг `header` нэртэй Grid area-д байрлуулна гэсэн үг.

---

# 7. auto-fit

`auto-fit` нь Grid container-ийн боломжтой өргөнд багтах багануудыг автоматаар байрлуулж, хоосон track-уудыг эвхдэг.

### Жишээ:

```css
.container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
}
```

Энэ кодын үр дүнд:

- Багана бүр хамгийн багадаа 200px өргөнтэй байна.
- Боломжтой хэмжээгээр багана үүснэ.
- Боломжтой зайг байгаа багануудад хуваарилна.
- Дэлгэцийн өргөн өөрчлөгдөхөд layout автоматаар зохицно.

Responsive Card Layout хийхэд их ашиглагдана.

---

# 8. auto-fill

`auto-fill` нь боломжтой өргөнд багтах Grid track-уудыг автоматаар үүсгэнэ.

### Жишээ:

```css
.container {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 20px;
}
```

Хэрэв container дотор бүх баганыг дүүргэх хангалттай элемент байхгүй бол хоосон track-уудын зай хадгалагдаж болно.

### auto-fit болон auto-fill ялгаа

| auto-fit | auto-fill |
|---|---|
| Хоосон track-уудыг эвхэнэ | Хоосон track-уудыг хадгална |
| Байгаа элементүүд тэлэх боломжтой | Хоосон track-ийн зай үлдэж болно |
| Responsive card layout-д тохиромжтой | Тогтмол track-ийн зай хадгалахад тохиромжтой |

---

# 9. Бүрэн жишээ — Responsive Card Layout

### HTML:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Grid Advanced</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">

        <div class="card">
            <h2>HTML</h2>
            <p>HTML is used to create website structure.</p>
        </div>

        <div class="card">
            <h2>CSS</h2>
            <p>CSS is used to style websites.</p>
        </div>

        <div class="card">
            <h2>JavaScript</h2>
            <p>JavaScript makes websites interactive.</p>
        </div>

        <div class="card">
            <h2>Python</h2>
            <p>Python is a programming language.</p>
        </div>

    </div>

</body>
</html>
```

### CSS:

```css
.container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    padding: 30px;
}

.card {
    background-color: lightblue;
    padding: 20px;
    border-radius: 15px;
    text-align: center;
}
```

### Тайлбар:

- `display: grid` — Grid layout идэвхжүүлнэ.
- `auto-fit` — Багануудын тоог боломжит өргөнд тохируулна.
- `minmax(200px, 1fr)` — Багана хамгийн багадаа 200px байна.
- `gap: 20px` — Card хооронд зай гаргана.
- `padding: 30px` — Container-ийн дотор зай гаргана.

---

# 📝 ДАСГАЛУУД

## Дасгал 1 — Grid Column

- 6 ширхэг box үүсгэ.
- 3 баганатай Grid хий.
- Box 1-ийг 2 багана дамнуул.
- Бусад box-уудыг хэвийн байрлуул.
- Box бүр өөр background өнгөтэй байна.

## Дасгал 2 — Grid Row

- 6 ширхэг box үүсгэ.
- 3 багана, 3 мөртэй Grid хий.
- Box 1-ийг 2 мөр дамнуул.
- Box бүр өөр өнгөтэй байна.

## Дасгал 3 — Grid Template Areas

Дараах layout-ийг хий:

```text
+--------------------------------+
|             HEADER             |
+---------------+----------------+
|               |                |
|    SIDEBAR    |      MAIN      |
|               |                |
+---------------+----------------+
|             FOOTER             |
+--------------------------------+
```

Шаардлага:

- `grid-template-areas` ашигла.
- Header, Sidebar, Main, Footer хэсгүүдтэй байна.
- Хэсэг бүр өөр background өнгөтэй байна.

## Дасгал 4 — Responsive Cards

- 6 ширхэг card үүсгэ.
- `auto-fit` ашигла.
- `minmax()` ашигла.
- Card бүр хамгийн багадаа 200px өргөнтэй байна.
- `gap: 20px` ашигла.
- Дэлгэцийн хэмжээг өөрчлөхөд card-уудын байрлал хэрхэн өөрчлөгдөж байгааг ажигла.

## Дасгал 5 — Mini Website

Дараах бүтэцтэй вебсайт хий:

```text
+--------------------------------------+
|                HEADER                |
+--------------------------------------+
|          |                           |
|          |                           |
| SIDEBAR  |          MAIN             |
|          |                           |
|          |                           |
+--------------------------------------+
|                FOOTER                |
+--------------------------------------+
```

Шаардлага:

- `grid-template-areas` ашигла.
- Sidebar 200px өргөнтэй байна.
- Main үлдсэн зайг эзэлнэ.
- Header болон Footer бүтэн өргөнтэй байна.

---

# 📚 ХИЧЭЭЛЭЭР ҮЗСЭН PROPERTY-НУУД

| Property | Үүрэг |
|---|---|
| `grid-column` | Элементийг олон багана дамнуулна |
| `grid-row` | Элементийг олон мөр дамнуулна |
| `grid-column-start` | Баганын эхлэлийг тодорхойлно |
| `grid-column-end` | Баганын төгсгөлийг тодорхойлно |
| `grid-row-start` | Мөрийн эхлэлийг тодорхойлно |
| `grid-row-end` | Мөрийн төгсгөлийг тодорхойлно |
| `grid-template-areas` | Grid layout-ийн бүтцийг нэрээр тодорхойлно |
| `grid-area` | Элементийг тодорхой area-д байрлуулна |
| `auto-fit` | Хоосон track-уудыг эвхэж, байгаа багануудыг тэлнэ |
| `auto-fill` | Боломжтой track-уудыг үүсгэж, хоосон track-ийн зайг хадгална |

---

# 🎯 ХИЧЭЭЛИЙН ҮР ДҮН

Энэ хичээлийг үзэж дууссаны дараа:

- Grid элементүүдийг олон мөр, багана дамнуулан байрлуулж чадна.
- `grid-column` болон `grid-row` ашиглаж чадна.
- `grid-template-areas` ашиглан вебсайтын layout зохион байгуулж чадна.
- `grid-area` ашиглан элементүүдийг нэрлэсэн хэсгүүдэд байрлуулж чадна.
- `auto-fit` болон `auto-fill`-ийн ялгааг ойлгоно.
- Responsive Card Layout хийж чадна.
- Mini Website Layout зохион байгуулж чадна.

---

