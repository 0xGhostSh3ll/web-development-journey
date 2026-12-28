# CSS — LESSON 13
## Overflow — Элементийн хүрээнээс хэтэрсэн контентыг удирдах

### 📌 Хичээлийн зорилго

Энэ хичээлээр HTML элемент доторх текст, зураг болон бусад контент тухайн элементийн хэмжээнээс хэтэрсэн үед хэрхэн харагдахыг удирдаж сурна.

Өнөөдрийн хичээлээр дараах property-нуудыг үзнэ:

1. `overflow`
2. `overflow: visible`
3. `overflow: hidden`
4. `overflow: scroll`
5. `overflow: auto`
6. `overflow-x`
7. `overflow-y`
8. `white-space`
9. `text-overflow`

---

# 1. Overflow гэж юу вэ?

`overflow` гэдэг нь HTML элемент доторх контент тухайн элементийн хэмжээнээс хэтэрсэн үед хэрхэн харагдахыг удирддаг CSS property юм.

Жишээ нь:

- Box-ийн өндөр 200px.
- Доторх текст 500px өндөртэй.
- Текст box-оосоо хэтэрнэ.

Үүнийг `overflow` ашиглан удирдана.

### HTML:

```html
<div class="box">
    <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
    </p>
</div>
```

### CSS:

```css
.box {
    width: 200px;
    height: 200px;
    border: 3px solid black;
}
```

---

# 2. overflow: visible

`visible` нь overflow-ийн default утга юм.

Контент элементийн хүрээнээс хэтэрсэн ч харагдсаар байна.

```css
.box {
    width: 200px;
    height: 200px;
    border: 3px solid black;
    overflow: visible;
}
```

Үр дүн:

- Хэтэрсэн текст харагдана.
- Контент box-ийн гадна талд гарч ирнэ.

---

# 3. overflow: hidden

`hidden` нь элементийн хүрээнээс хэтэрсэн контентыг нууна.

```css
.box {
    width: 200px;
    height: 200px;
    border: 3px solid black;
    overflow: hidden;
}
```

Үр дүн:

- Box-ийн дотор багтсан хэсэг харагдана.
- Гадна гарсан хэсэг нуугдана.
- Scroll хийх боломжгүй.

**Тайлбар:** `border-radius` болон `overflow: hidden`-ийг хамтад нь ашиглан зургийг дугуй хүрээнд багтааж болно.

---

# 4. overflow: scroll

`scroll` нь контент хэтэрсэн эсэхээс үл хамааран scroll хийх боломжтой болгоно.

```css
.box {
    width: 200px;
    height: 200px;
    border: 3px solid black;
    overflow: scroll;
}
```

Үр дүн:

- Контент хэтэрвэл scroll хийж уншина.
- Хэтрээгүй байсан ч scroll bar гарч болно.

---

# 5. overflow: auto

`auto` нь контент хэтэрсэн үед шаардлагатай scroll bar-ийг харуулна.

```css
.box {
    width: 200px;
    height: 200px;
    border: 3px solid black;
    overflow: auto;
}
```

Үр дүн:

- Контент багтаж байвал scroll bar шаардлагагүй.
- Контент хэтэрвэл scroll хийх боломжтой болно.

`auto` нь вебсайт хийхэд түгээмэл ашиглагддаг.

---

# 6. overflow-x болон overflow-y

Зарим үед зөвхөн хэвтээ эсвэл босоо чиглэлд overflow удирдах шаардлагатай болдог.

## overflow-x

Хэвтээ чиглэлийн overflow-ийг удирдана.

```css
.box {
    width: 200px;
    height: 200px;
    overflow-x: auto;
}
```

## overflow-y

Босоо чиглэлийн overflow-ийг удирдана.

```css
.box {
    width: 200px;
    height: 200px;
    overflow-y: scroll;
}
```

### Хоёуланг нь хамтад нь ашиглах:

```css
.box {
    width: 300px;
    height: 200px;

    overflow-x: hidden;
    overflow-y: auto;
}
```

- `overflow-x` — Хэвтээ чиглэлийн overflow.
- `overflow-y` — Босоо чиглэлийн overflow.

---

# 7. white-space: nowrap

`white-space: nowrap` нь текстийг дараагийн мөр рүү шилжүүлэхгүй, нэг мөрөнд байлгана.

```css
.text {
    width: 200px;
    white-space: nowrap;
    overflow: hidden;
}
```

Үр дүн:

- Текст нэг мөрөнд байрлана.
- Хайрцгаас хэтэрсэн хэсэг `overflow: hidden`-ийн улмаас нуугдана.

---

# 8. text-overflow: ellipsis

`text-overflow: ellipsis` нь хайрцгаасаа хэтэрсэн текстийн төгсгөлд `...` тэмдэг харуулна.

```css
.text {
    width: 200px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
```

Үр дүн:

```text
This is a very long text...
```

Энд гурван property хамтдаа ажиллана:

- `white-space: nowrap` — Текстийг нэг мөрөнд байлгана.
- `overflow: hidden` — Хэтэрсэн хэсгийг нууна.
- `text-overflow: ellipsis` — Төгсгөлд гурван цэг харуулна.

Энэ аргыг бүтээгдэхүүний нэр, мэдээний гарчиг болон Card доторх урт текстэд ашиглаж болно.

---

# 9. Бүрэн жишээ — Scrollable Box

### HTML:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Overflow</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="box">
        <h2>CSS Overflow</h2>

        <p>
            CSS is used to style websites.
            HTML creates the structure of a website.
            JavaScript makes websites interactive.
            Python is a programming language.
            CSS Grid and Flexbox help us create layouts.
            Overflow controls content that exceeds its container.
        </p>
    </div>

</body>
</html>
```

### CSS:

```css
.box {
    width: 300px;
    height: 200px;

    border: 3px solid black;
    padding: 15px;

    overflow: auto;
}
```

Энэ жишээнд текст хайрцагт багтахгүй бол scroll гарч ирнэ.

---

# 📝 ДАСГАЛУУД

## Дасгал 1 — Overflow Visible

- 200px өргөнтэй box үүсгэ.
- 150px өндөртэй болго.
- Дотор нь урт текст бич.
- `overflow: visible` ашигла.
- Контент хэрхэн харагдаж байгааг ажигла.

## Дасгал 2 — Overflow Hidden

- Өмнөх box-оо ашигла.
- `overflow: hidden` болго.
- Контентын аль хэсэг харагдахгүй болсныг ажигла.

## Дасгал 3 — Overflow Scroll

- 250px өргөнтэй box үүсгэ.
- 200px өндөртэй болго.
- Дотор нь олон paragraph бич.
- `overflow: scroll` ашигла.

## Дасгал 4 — Overflow Auto

- Өмнөх box-оо ашигла.
- `overflow: auto` ашигла.
- Текстээ багтааж болон хэтрүүлж турш.
- `scroll` болон `auto` хоёрын ялгааг ажигла.

## Дасгал 5 — Overflow X болон Y

- 300px өргөнтэй box үүсгэ.
- 200px өндөртэй болго.
- `overflow-x: hidden` ашигла.
- `overflow-y: auto` ашигла.
- Хэвтээ болон босоо overflow-ийн ялгааг ажигла.

## Дасгал 6 — Text Ellipsis

Дараах үр дүнг гарга:

```text
This is a very long text...
```

Шаардлага:

- Box-ийн өргөн 200px байна.
- Текст нэг мөрөнд байна.
- Хэтэрсэн хэсгийг нууж харуулна.
- `text-overflow: ellipsis` ашиглана.

## Дасгал 7 — Mini Card

Дараах бүтэцтэй Card хий:

```text
+---------------------------+
|         PRODUCT           |
|                           |
|  Product Name             |
|  This is a very long      |
|  description of the       |
|  product...               |
|                           |
|         BUTTON            |
+---------------------------+
```

Шаардлага:

- Card-ийн өргөн 300px.
- Card-ийн өндөр 350px.
- Description хэсэг `overflow: auto` ашиглана.
- Product name хэсэг `text-overflow: ellipsis` ашиглана.

---

# 📚 ХИЧЭЭЛЭЭР ҮЗСЭН PROPERTY-НУУД

| Property | Үүрэг |
|---|---|
| `overflow` | Хэтэрсэн контентыг удирдана |
| `overflow: visible` | Хэтэрсэн контентыг харуулна |
| `overflow: hidden` | Хэтэрсэн контентыг нууна |
| `overflow: scroll` | Scroll bar гаргана |
| `overflow: auto` | Шаардлагатай үед scroll гаргана |
| `overflow-x` | Хэвтээ overflow-ийг удирдана |
| `overflow-y` | Босоо overflow-ийг удирдана |
| `white-space: nowrap` | Текстийг нэг мөрөнд байлгана |
| `text-overflow: ellipsis` | Хэтэрсэн текстийн төгсгөлд ... харуулна |

---

# 🎯 ХИЧЭЭЛИЙН ҮР ДҮН

Энэ хичээлийг үзэж дууссаны дараа:

- Overflow гэж юу болохыг ойлгоно.
- `visible`, `hidden`, `scroll`, `auto` утгуудын ялгааг мэднэ.
- Хэвтээ болон босоо overflow удирдаж чадна.
- Scrollable box хийж чадна.
- Урт текстийг нэг мөрөнд багтааж чадна.
- `text-overflow: ellipsis` ашиглаж чадна.
- Card болон бусад элементүүдийн контентыг зөв удирдаж чадна.

