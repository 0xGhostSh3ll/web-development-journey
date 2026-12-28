# CSS — LESSON 26
## CSS Units (px, %, em, rem, vw, vh)

## 1. CSS Unit гэж юу вэ?

CSS Unit гэдэг нь элементийн хэмжээ, зай, өргөн, өндөр, үсгийн хэмжээ зэргийг тодорхойлоход ашигладаг хэмжих нэгж юм.

Жишээ:

```css
.box {
    width: 200px;
    height: 100px;
    padding: 20px;
    font-size: 18px;
}
```

CSS Units-ийг үндсэндээ хоёр ангилна.

| Ангилал | Тайлбар |
|---|---|
| Absolute Units | Тогтмол хэмжээтэй нэгж |
| Relative Units | Өөр элементийн хэмжээ эсвэл дэлгэцээс хамаардаг нэгж |

Энэ хичээлээр хамгийн их ашиглагддаг 6 нэгжийг судална.

---

## 2. px — Pixel

`px` бол CSS дээр өргөн ашиглагддаг тогтмол хэмжээсийн нэгж юм.

```css
.box {
    width: 200px;
    height: 100px;
}
```

Энд:
- Өргөн: 200px
- Өндөр: 100px

Өөр нэг жишээ:

```css
h1 {
    font-size: 32px;
}
```

Гарчгийн үсгийн хэмжээг 32px болгож байна.

### Хэзээ ашиглах вэ?

- Border-ийн зузаан.
- Нарийн жижиг зай.
- Icon-ийн хэмжээ.
- Тогтмол хэмжээ шаардлагатай үед.

---

## 3. % — Percentage

`%` нь ихэвчлэн эцэг элементийн хэмжээнээс хамаардаг.

### HTML

```html
<div class="parent">
    <div class="child"></div>
</div>
```

### CSS

```css
.parent {
    width: 500px;
    height: 300px;
    background-color: lightgray;
}

.child {
    width: 50%;
    height: 50%;
    background-color: blue;
}
```

Үр дүн:

- Parent-ийн өргөн: 500px
- Child-ийн өргөн: 250px
- Parent-ийн өндөр: 300px
- Child-ийн өндөр: 150px

50% гэдэг нь эцэг элементийн холбогдох хэмжээсийн 50% гэсэн үг.

### Хэзээ ашиглах вэ?

- Responsive layout.
- Зургийн өргөнийг тохируулах.
- Container доторх элементийн өргөнийг тохируулах.

---

## 4. em — Font Size-тэй холбоотой

`em` нь тухайн элементийн тооцоологдсон `font-size`-тэй холбоотой хэмжээс юм.

Жишээ:

```css
.parent {
    font-size: 20px;
}

.child {
    font-size: 2em;
}
```

Тооцоолбол:

`2em = 20px × 2 = 40px`

Тэгэхээр `.child`-ийн font-size 40px болно.

Өөр нэг жишээ:

```css
.box {
    font-size: 16px;
    padding: 2em;
}
```

Энд:

`2em = 16px × 2 = 32px`

Тэгэхээр padding 32px болно.

### Хэзээ ашиглах вэ?

- Тексттэйгээ уялдсан зай.
- Текстийн хэмжээнээс хамаарсан padding.
- Component-ийн дотоод зай.

**Анхаарах зүйл:**
- `font-size` дээр `em` ашиглахад эцэг элементийн font-size-тэй харьцуулж тооцно.
- `padding`, `margin` зэрэгт тухайн элементийн өөрийн тооцоологдсон font-size-тэй харьцуулж тооцно.

---

## 5. rem — Root Font Size-тэй холбоотой

`rem` нь HTML-ийн үндсэн font-size буюу root font-size-тэй харьцдаг.

Ихэнх browser дээр анхдагч root font-size 16px байдаг.

```css
html {
    font-size: 16px;
}

h1 {
    font-size: 2rem;
}

p {
    font-size: 1rem;
}
```

Тооцоолбол:

| rem | px |
|---|---:|
| 0.5rem | 8px |
| 1rem | 16px |
| 1.5rem | 24px |
| 2rem | 32px |
| 3rem | 48px |

### Хэзээ ашиглах вэ?

- Font-size.
- Padding.
- Margin.
- Component-ийн хэмжээ.

`rem` нь олон элемент дээр хэмжээсийг нэг стандартаар удирдахад тохиромжтой.

---

## 6. vw — Viewport Width

`vw` нь дэлгэцийн өргөнтэй холбоотой хэмжээс юм.

`1vw` гэдэг нь viewport-ийн өргөний 1% гэсэн үг.

Жишээ:

```css
.box {
    width: 50vw;
}
```

Хэрвээ viewport-ийн өргөн 1000px бол:

`50vw = 500px`

Өөрөөр хэлбэл дэлгэцийн өргөний 50%-ийг эзэлнэ.

### Хэзээ ашиглах вэ?

- Том Hero Section.
- Дэлгэцийн өргөнтэй уялдсан элемент.
- Responsive хэмжээ.

---

## 7. vh — Viewport Height

`vh` нь viewport-ийн өндрөөс хамаардаг.

`1vh` гэдэг нь viewport-ийн өндрийн 1% гэсэн үг.

Жишээ:

```css
.hero {
    height: 100vh;
}
```

`100vh` гэдэг нь viewport-ийн өндрийг бүхэлд нь эзэлнэ.

Жишээ нь viewport-ийн өндөр 800px бол:

`100vh = 800px`

### Хэзээ ашиглах вэ?

- Full-screen Hero Section.
- Full-screen background.
- Дэлгэцийн өндөртэй уялдсан layout.

---

## 8. Бүх нэгжийн ялгааг харьцуулах

| Unit | Юутай холбоотой вэ? | Жишээ |
|---|---|---|
| `px` | Тогтмол CSS хэмжээс | `width: 200px;` |
| `%` | Эцэг элементийн хэмжээ | `width: 50%;` |
| `em` | Font-size-тэй холбоотой | `padding: 2em;` |
| `rem` | Root font-size | `font-size: 2rem;` |
| `vw` | Viewport-ийн өргөн | `width: 50vw;` |
| `vh` | Viewport-ийн өндөр | `height: 100vh;` |

---

# PRACTICE — ДАСГАЛУУД

## Дасгал 1 — PX

`.box` үүсгэ.

- Width: 300px
- Height: 200px
- Padding: 20px
- Font-size: 18px

## Дасгал 2 — Percentage

Parent болон Child гэсэн хоёр div үүсгэ.

- Parent width: 600px
- Parent height: 400px
- Child width: 50%
- Child height: 50%

Child-ийн бодит хэмжээг тооцоолж үзээрэй.

## Дасгал 3 — EM

```css
.parent {
    font-size: 20px;
}
```

Child дээр дараах хэмжээсүүдийг турш:

- `font-size: 2em`
- `font-size: 1.5em`
- `font-size: 0.5em`

Үр дүнг тооцоолоорой.

## Дасгал 4 — REM

Дараах CSS-ийг бич:

```css
html {
    font-size: 16px;
}
```

Дараа нь:

- h1: 2rem
- h2: 1.5rem
- p: 1rem
- small: 0.75rem

Үсгийн хэмжээг харьцуул.

## Дасгал 5 — VW

Дэлгэцийн өргөний 50%-ийг эзэлдэг box үүсгэ.

```css
.box {
    width: 50vw;
}
```

Browser-ийн хэмжээг өөрчилж үр дүнг ажигла.

## Дасгал 6 — VH

Дэлгэцийн өндрийг бүхэлд нь эзэлдэг Hero Section үүсгэ.

```css
.hero {
    height: 100vh;
}
```

Hero Section-ийн дотор гарчиг болон button байрлуул.

## Дасгал 7 — Mini Responsive Website

Дараах бүтэцтэй вебсайт хий:

1. Navbar
2. Full-screen Hero Section
3. About Section
4. 3 Card
5. Footer

Шаардлага:

- Font-size дээр `rem` ашиглах.
- Container-ийн өргөнд `%` ашиглах.
- Hero Section дээр `vh` ашиглах.
- Зарим responsive хэмжээнд `vw` ашиглах.
- Media Query ашиглан Mobile дэлгэцэд тохируулах.

---

# LESSON 26 — ДҮГНЭЛТ

Өнөөдрийн хичээлээр дараах CSS хэмжих нэгжүүдийг судаллаа.

- `px` — Тогтмол хэмжээ.
- `%` — Эцэг элементийн хэмжээнээс хамаарна.
- `em` — Font-size-тэй холбоотой.
- `rem` — Root font-size-тэй холбоотой.
- `vw` — Viewport-ийн өргөнтэй холбоотой.
- `vh` — Viewport-ийн өндөртэй холбоотой.

