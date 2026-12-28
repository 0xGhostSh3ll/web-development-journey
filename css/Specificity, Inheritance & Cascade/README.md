# CSS — LESSON 28
## Specificity, Inheritance & Cascade

Энэ хичээлээр CSS-ийн маш чухал 3 ойлголтыг судална.

1. Specificity
2. Inheritance
3. Cascade

Эдгээр ойлголтыг мэдсэнээр CSS-ийн дүрмүүд хоорондоо зөрчилдөх үед аль дүрэм үйлчлэхийг ойлгоно.

---

# 1. CSS Cascade гэж юу вэ?

Нэг HTML элементэд хэд хэдэн CSS дүрэм үйлчилж болно.

HTML:

```html
<h1 class="title">Hello World</h1>
```

CSS:

```css
h1 {
    color: red;
}

.title {
    color: blue;
}
```

Үр дүн: Цэнхэр өнгөтэй.

Учир нь `.title` class selector нь `h1` tag selector-оос илүү өндөр specificity-тэй.

CSS дээр олон дүрэм давхцах үед аль дүрэм үйлчлэхийг шийддэг механизмыг Cascade гэдэг.

---

# 2. CSS Specificity гэж юу вэ?

Specificity гэдэг нь CSS selector-ийн давуу эрхийн түвшин юм.

Үндсэн дараалал:

| Selector | Specificity |
|---|---:|
| `*` | 0 |
| `h1` | 1 |
| `.title` | 10 |
| `#title` | 100 |
| Inline style | 1000 |

### Жишээ 1 — Tag selector

HTML:

```html
<h1>Hello</h1>
```

CSS:

```css
h1 {
    color: red;
}
```

Үр дүн: Улаан өнгөтэй.

### Жишээ 2 — Class selector

HTML:

```html
<h1 class="title">Hello</h1>
```

CSS:

```css
h1 {
    color: red;
}

.title {
    color: blue;
}
```

Үр дүн: Цэнхэр өнгөтэй.

Учир нь:

- `h1` = 1
- `.title` = 10

### Жишээ 3 — ID selector

HTML:

```html
<h1 id="title" class="heading">Hello</h1>
```

CSS:

```css
h1 {
    color: red;
}

.heading {
    color: blue;
}

#title {
    color: green;
}
```

Үр дүн: Ногоон өнгөтэй.

Учир нь:

- `h1` = 1
- `.heading` = 10
- `#title` = 100

### Жишээ 4 — Inline CSS

HTML:

```html
<h1 id="title" style="color: purple;">
    Hello World
</h1>
```

CSS:

```css
#title {
    color: red;
}
```

Үр дүн: Нил ягаан өнгөтэй.

Учир нь inline style нь энгийн ID selector-оос давуу.

---

# 3. Олон selector ашиглах

Заримдаа нэг элементэд хэд хэдэн selector зэрэг үйлчилдэг.

HTML:

```html
<p id="text" class="description">
    Welcome to CSS
</p>
```

CSS:

```css
p {
    color: red;
}

.description {
    color: blue;
}

#text {
    color: green;
}
```

Үр дүн: Ногоон өнгөтэй.

Учир нь ID selector хамгийн өндөр specificity-тэй.

---

# 4. Specificity тооцоолох

Selector-ийн specificity-г дараах байдлаар ойлгож болно:

- ID selector — 100
- Class, attribute, pseudo-class — 10
- Element, pseudo-element — 1

Жишээ:

```css
div .card p {
    color: red;
}
```

Оноо:

- `div` = 1
- `.card` = 10
- `p` = 1

Нийт = 12.

Өөр нэг жишээ:

```css
#main .card p {
    color: blue;
}
```

Оноо:

- `#main` = 100
- `.card` = 10
- `p` = 1

Нийт = 111.

Тиймээс хоёр дахь selector илүү өндөр specificity-тэй.

**Анхаарах зүйл:** Энэ оноо нь ойлгоход зориулсан загвар юм. Бодит CSS specificity нь ID, class, element гэсэн тусдаа багануудаар харьцуулагддаг.

---

# 5. CSS Inheritance гэж юу вэ?

Inheritance гэдэг нь CSS-ийн зарим шинж чанар эцэг элементээсээ хүүхэд элемент рүү өвлөгдөхийг хэлнэ.

HTML:

```html
<div class="parent">
    <h1>Hello</h1>
    <p>Welcome to CSS</p>
</div>
```

CSS:

```css
.parent {
    color: red;
    font-size: 20px;
}
```

Үр дүн:

- `h1` улаан өнгөтэй болно.
- `p` улаан өнгөтэй болно.
- Хүүхэд элементүүд font-size-ийн утгыг өвлөнө.

### Өвлөгддөг түгээмэл properties

- `color`
- `font-family`
- `font-size`
- `font-weight`
- `line-height`
- `text-align`

### Өвлөгддөггүй түгээмэл properties

- `margin`
- `padding`
- `border`
- `width`
- `height`
- `background`
- `display`

Жишээ:

```css
.parent {
    color: blue;
    border: 2px solid red;
}
```

Хүүхэд элементүүд текстийн цэнхэр өнгийг өвлөнө.

Гэхдээ эцэг элементийн улаан border-ийг тус тусдаа өвлөхгүй.

---

# 6. inherit, initial, unset

CSS дээр шинж чанарын утгыг удирдах тусгай keyword-үүд байдаг.

### inherit

Эцэг элементээс утгыг өвлөнө.

```css
.child {
    color: inherit;
}
```

### initial

Тухайн CSS property-ийн анхны утгыг ашиглана.

```css
.child {
    color: initial;
}
```

`color`-ийн initial утга нь хар өнгө байдаг.

### unset

Өвлөгддөг property бол `inherit` шиг ажиллана.

Өвлөгддөггүй property бол `initial` шиг ажиллана.

```css
.child {
    color: unset;
}
```

---

# 7. Ижил specificity үед яах вэ?

HTML:

```html
<h1 class="title">Hello</h1>
```

CSS:

```css
.title {
    color: red;
}

.title {
    color: blue;
}
```

Үр дүн: Цэнхэр өнгөтэй.

Яагаад?

Хоёр selector ижил specificity-тэй.

Тэгэхээр бусад нөхцөл ижил үед дараа бичигдсэн дүрэм үйлчилнэ.

Үүнийг Source Order гэж нэрлэдэг.

---

# 8. !important гэж юу вэ?

`!important` нь тухайн CSS declaration-д өндөр ач холбогдол өгдөг.

Жишээ:

```css
.title {
    color: red !important;
}

.title {
    color: blue;
}
```

Үр дүн: Улаан өнгөтэй.

Учир нь эхний дүрэм `!important` ашигласан.

Гэхдээ `!important`-ийг хэт их ашиглах хэрэггүй.

Яагаад?

- CSS-ийг удирдахад төвөгтэй болгоно.
- Дараа нь өөрчлөлт хийхэд хүндрэлтэй.
- Өөр CSS дүрмүүдтэй зөрчилдөх магадлалтай.

Тиймээс эхлээд selector болон specificity-гээ зөв зохион байгуулах хэрэгтэй.

---

# 9. Практик жишээ — Profile Card

HTML:

```html
<div class="card">
    <h2 class="title">My Profile</h2>
    <p>Hello! My name is Bat.</p>
    <button>View Profile</button>
</div>
```

CSS:

```css
.card {
    color: #333;
    font-family: Arial, sans-serif;
    padding: 20px;
    border: 2px solid black;
}

.title {
    color: blue;
}

p {
    font-size: 18px;
}

button {
    background-color: blue;
    color: white;
    padding: 10px 20px;
}
```

Энд:

- `.card`-ийн `color` болон `font-family` хүүхэд элементүүдэд өвлөгдөнө.
- `.title` нь өөрийн өнгийг цэнхэр болгож байна.
- `p` нь өөрийн font-size-ийг 18px болгож байна.
- `button` өөрийн background болон text color-той байна.
- `.card`-ийн border хүүхэд элементүүдэд өвлөгдөхгүй.

---

# 10. PRACTICE — ДАСГАЛУУД

## Дасгал 1 — Specificity

Дараах кодыг ажиллуулж ямар өнгө гарахыг таамагла.

HTML:

```html
<h1 id="heading" class="title">Hello CSS</h1>
```

CSS:

```css
h1 {
    color: red;
}

.title {
    color: blue;
}

#heading {
    color: green;
}
```

Асуулт:

1. Ямар өнгө гарах вэ?
2. Яагаад?

## Дасгал 2 — Selector харьцуулах

HTML:

```html
<p class="text">Welcome</p>
```

CSS:

```css
.text {
    color: red;
}

p.text {
    color: blue;
}
```

Асуулт:

1. Ямар өнгө гарах вэ?
2. `.text` болон `p.text` хоёрын specificity хэд вэ?

## Дасгал 3 — Source Order

HTML:

```html
<h1 class="title">CSS Lesson</h1>
```

CSS:

```css
.title {
    color: red;
}

.title {
    color: green;
}

.title {
    color: blue;
}
```

Асуулт:

1. Ямар өнгө гарах вэ?
2. Яагаад?

## Дасгал 4 — Inheritance

HTML:

```html
<div class="parent">
    <h1>Title</h1>
    <p>Description</p>
    <button>Click</button>
</div>
```

CSS:

```css
.parent {
    color: red;
    font-family: Arial;
    border: 2px solid blue;
}
```

Асуулт:

1. h1 ямар өнгөтэй болох вэ?
2. p ямар өнгөтэй болох вэ?
3. button ямар өнгөтэй болох вэ?
4. Border хүүхэд элементүүдэд өвлөгдөх үү?

## Дасгал 5 — !important

HTML:

```html
<p class="text">Hello</p>
```

CSS:

```css
.text {
    color: red !important;
}

.text {
    color: blue;
}
```

Асуулт:

1. Ямар өнгө гарах вэ?
2. Яагаад?

## Дасгал 6 — Profile Card Project

Дараах бүтэцтэй Profile Card хий:

- Profile зураг
- Нэр
- Мэргэжил
- Тайлбар
- Button

Шаардлага:

1. Parent element дээр `font-family` тохируулах.
2. Parent element дээр `color` тохируулах.
3. Child element-үүд inheritance ашиглах.
4. Нэрийн өнгийг class selector ашиглан өөрчлөх.
5. ID selector ашиглаж specificity турших.
6. Ижил specificity-тэй хоёр дүрэм бичиж турших.

---

# LESSON 28 — ДҮГНЭЛТ

Өнөөдрийн хичээлээр CSS-ийн үндсэн 3 ойлголтыг судаллаа.

| Сэдэв | Утга |
|---|---|
| Specificity | Selector-ийн давуу эрх |
| Inheritance | Эцэг элементээс CSS шинж чанар өвлөгдөх |
| Cascade | Олон дүрмээс аль нь үйлчлэхийг шийдэх механизм |

Мөн дараах зүйлсийг үзлээ:

- ID, Class, Tag selector-ийн ялгаа
- Source Order
- `inherit`
- `initial`
- `unset`
- `!important`

