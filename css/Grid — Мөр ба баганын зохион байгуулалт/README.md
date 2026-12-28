# CSS — LESSON 11
## CSS Grid — Мөр ба баганын зохион байгуулалт

### 📌 Хичээлийн зорилго

Энэ хичээлээр CSS Grid ашиглан вебсайтын элементүүдийг мөр (Rows) болон багана (Columns) хэлбэрээр зохион байгуулж сурна.

CSS Grid нь вебсайтын layout хийхэд ашиглагддаг чухал CSS систем юм.

---

## 1. CSS Grid гэж юу вэ?

CSS Grid нь HTML элементүүдийг мөр болон баганаар зохион байгуулах зориулалттай CSS layout систем юм.

Жишээ:

```text
+----------+----------+----------+
|  Box 1   |  Box 2   |  Box 3   |
+----------+----------+----------+
|  Box 4   |  Box 5   |  Box 6   |
+----------+----------+----------+
```

- Rows — Мөр
- Columns — Багана
- Grid Container — Grid ашиглаж байгаа parent element
- Grid Items — Container доторх шууд child элементүүд

---

## 2. display: grid

Grid ашиглахын тулд parent element дээр `display: grid` бичнэ.

```css
.container {
    display: grid;
}
```

Ингэснээр тухайн element Grid Container болно.

---

## 3. grid-template-columns

Баганын тоо болон өргөнийг тодорхойлно.

```css
.container {
    display: grid;
    grid-template-columns: 200px 200px 200px;
}
```

Энэ нь тус бүр 200px өргөнтэй 3 багана үүсгэнэ.

Өөр өөр хэмжээтэй багана үүсгэж болно.

```css
.container {
    display: grid;
    grid-template-columns: 100px 200px 300px;
}
```

---

## 4. fr нэгж

`fr` нь Grid container доторх боломжтой зайг харьцаагаар хуваарилдаг нэгж юм.

```css
.container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
}
```

Энэ нь 3 тэнцүү багана үүсгэнэ.

Харьцаагаар хуваах:

```css
.container {
    display: grid;
    grid-template-columns: 1fr 2fr 1fr;
}
```

- 1-р багана: 1 хэсэг
- 2-р багана: 2 хэсэг
- 3-р багана: 1 хэсэг

Хоёр дахь багана бусдаасаа хоёр дахин өргөн байна.

---

## 5. grid-template-rows

Мөрүүдийн өндрийг тодорхойлно.

```css
.container {
    display: grid;
    grid-template-columns: 200px 200px 200px;
    grid-template-rows: 100px 200px;
}
```

- Эхний мөр: 100px
- Хоёр дахь мөр: 200px

---

## 6. gap

Grid элементүүдийн хооронд зай гаргана.

```css
.container {
    display: grid;
    grid-template-columns: 200px 200px 200px;
    gap: 20px;
}
```

Мөр болон баганын хооронд тус бүр 20px зай гаргана.

Тус тусад нь тохируулах:

```css
.container {
    row-gap: 20px;
    column-gap: 30px;
}
```

- `row-gap` — Мөр хоорондын зай.
- `column-gap` — Багана хоорондын зай.

---

## 7. repeat()

Ижил хэмжээтэй олон багана эсвэл мөр үүсгэхэд ашиглана.

Дараах хоёр код ижил үр дүнтэй:

```css
grid-template-columns: 200px 200px 200px;
```

```css
grid-template-columns: repeat(3, 200px);
```

Мөн:

```css
grid-template-columns: repeat(4, 1fr);
```

Энэ нь 4 тэнцүү багана үүсгэнэ.

---

## 8. minmax()

Багана эсвэл мөрийн хамгийн бага болон хамгийн их хэмжээг тодорхойлно.

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, minmax(150px, 1fr));
}
```

- Хамгийн бага хэмжээ: 150px
- Хамгийн их хэмжээ: 1fr

Боломжтой зайнаас хамаарч баганын хэмжээ өөрчлөгдөнө.

---

## 9. Бүрэн жишээ

### HTML

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Grid</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">
        <div class="box">Box 1</div>
        <div class="box">Box 2</div>
        <div class="box">Box 3</div>
        <div class="box">Box 4</div>
        <div class="box">Box 5</div>
        <div class="box">Box 6</div>
    </div>

</body>
</html>
```

### CSS

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: 150px 150px;
    gap: 20px;
    padding: 20px;
}

.box {
    background-color: dodgerblue;
    color: white;
    font-size: 25px;

    display: flex;
    justify-content: center;
    align-items: center;
}
```

### Тайлбар

- `display: grid` — Grid layout идэвхжүүлнэ.
- `repeat(3, 1fr)` — 3 тэнцүү багана үүсгэнэ.
- `grid-template-rows` — 2 мөрийн өндрийг тус бүр 150px болгоно.
- `gap` — Элементүүдийн хооронд зай гаргана.
- `padding` — Container-ийн дотор зай гаргана.
- `display: flex` — Box доторх текстийг голлуулна.

**Санамж:** Grid болон Flexbox-ийг хамтад нь ашиглаж болно. Жишээ нь гаднах container Grid, харин доторх box Flexbox байж болно.

---

# 📝 ДАСГАЛУУД

## Дасгал 1 — 3 Columns

- 6 ширхэг box үүсгэ.
- 3 баганатай болго.
- Багана бүр 150px өргөнтэй байна.
- Box бүр 150px өндөртэй байна.
- Box бүр өөр өөр background өнгөтэй байна.

## Дасгал 2 — 4 Columns

- 8 ширхэг box үүсгэ.
- `repeat()` ашигла.
- 4 тэнцүү баганатай болго.
- `gap: 15px` ашигла.

## Дасгал 3 — Different Rows

- 6 ширхэг box үүсгэ.
- 3 баганатай болго.
- Эхний мөр 100px.
- Хоёр дахь мөр 200px.
- Гурав дахь мөр 150px.

## Дасгал 4 — Different Columns

Дараах layout-ийг хий:

```text
+----------+--------------------+
|          |                    |
|  Box 1   |       Box 2        |
|          |                    |
+----------+--------------------+
|          |                    |
|  Box 3   |       Box 4        |
|          |                    |
+----------+--------------------+
```

Шаардлага:

- 2 багана ашигла.
- Эхний багана 1fr.
- Хоёр дахь багана 2fr.
- 2 мөртэй байна.

## Дасгал 5 — Image Gallery

6 зурагтай Image Gallery хий.

Шаардлага:

- 3 баганатай.
- Зургууд ижил хэмжээтэй.
- `gap: 15px`.
- Зураг бүр `width: 100%`.
- `height: 200px`.
- `object-fit: cover`.

## Дасгал 6 — Mini Website Layout

Дараах бүтэцтэй вебсайт хий:

```text
+--------------------------------------+
|               HEADER                 |
+--------------------------------------+
|          |                           |
| SIDEBAR  |          MAIN             |
|          |                           |
|          |                           |
+--------------------------------------+
|               FOOTER                 |
+--------------------------------------+
```

Шаардлага:

- Header хэсэгтэй.
- Sidebar хэсэгтэй.
- Main content хэсэгтэй.
- Footer хэсэгтэй.
- CSS Grid ашиглан зохион байгуул.

---

# 📚 ХИЧЭЭЛЭЭР ҮЗСЭН PROPERTY-НУУД

| Property | Үүрэг |
|---|---|
| `display: grid` | Grid layout үүсгэнэ |
| `grid-template-columns` | Баганын тоо, өргөнийг тохируулна |
| `grid-template-rows` | Мөрийн тоо, өндрийг тохируулна |
| `fr` | Боломжтой зайг харьцаагаар хуваана |
| `gap` | Мөр, баганын хооронд зай гаргана |
| `row-gap` | Мөр хоорондын зай |
| `column-gap` | Багана хоорондын зай |
| `repeat()` | Давтагдах мөр, баганыг хялбар үүсгэнэ |
| `minmax()` | Хамгийн бага, их хэмжээг тогтооно |

---

# 🎯 ХИЧЭЭЛИЙН ҮР ДҮН

Энэ хичээлийг үзэж дууссаны дараа:

- CSS Grid гэж юу болохыг ойлгоно.
- Grid Container болон Grid Items-ийн ялгааг мэднэ.
- Мөр болон багана үүсгэж чадна.
- `fr` ашиглан зайг харьцаагаар хуваарилж чадна.
- `gap`, `repeat()`, `minmax()` ашиглаж чадна.
- Image Gallery болон энгийн вебсайтын layout хийж чадна.
- Flexbox болон Grid-ийг хамтад нь ашиглаж чадна.

