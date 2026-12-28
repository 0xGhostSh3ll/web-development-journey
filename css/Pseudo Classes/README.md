# CSS — LESSON 16: Pseudo Classes

## 1. Pseudo Class гэж юу вэ?

Pseudo Class гэдэг нь HTML element-ийн тодорхой төлөв эсвэл байрлалаас хамаарч CSS style өгөх боломж юм.

Жишээлбэл:
- Mouse-оо button дээр аваачихад өнгө өөрчлөгдөх.
- Input дээр дарахад хүрээ өөрчлөгдөх.
- Link дээр дарахад өнгө өөрчлөгдөх.
- Жагсаалтын эхний эсвэл сүүлийн элементийг өөрөөр харагдуулах.

Бичигдэх хэлбэр:

```css
selector:pseudo-class {
    property: value;
}
```

Жишээ:

```css
button:hover {
    background-color: red;
}
```

**Санах зүйл:** Pseudo Class нь нэг `:` тэмдэг ашигладаг.

## 2. :hover

`:hover` нь mouse-ийг element дээр аваачих үед ажиллана.

HTML:

```html
<button>Click Me</button>
```

CSS:

```css
button {
    background-color: blue;
    color: white;
    padding: 15px 30px;
    border: none;
}

button:hover {
    background-color: red;
}
```

Үр дүн:
- Mouse button дээр байхгүй үед цэнхэр.
- Mouse button дээр очих үед улаан.

`:hover`-ийг button, link, image, div зэрэг олон element дээр ашиглаж болно.

## 3. :active

`:active` нь element дээр mouse-оор дарж байх үед ажиллана.

```css
button {
    background-color: blue;
    color: white;
}

button:active {
    background-color: green;
}
```

Ялгаа:

| Pseudo Class | Үүрэг |
|---|---|
| `:hover` | Mouse element дээр очих |
| `:active` | Element дээр дарж байх |

## 4. :focus

`:focus` нь input зэрэг element сонгогдож, хэрэглэгч түүнийг ашиглахад бэлэн болсон үед ажиллана.

HTML:

```html
<input type="text" placeholder="Enter your name">
```

CSS:

```css
input {
    border: 2px solid gray;
    padding: 10px;
}

input:focus {
    border: 2px solid blue;
    outline: none;
}
```

Үр дүн:
- Input сонгогдоогүй үед саарал хүрээтэй.
- Input дээр дарахад цэнхэр хүрээтэй болно.

`:focus` нь keyboard ашиглан element сонгох үед ч ажиллана.

## 5. :visited болон :link

Эдгээр нь link-тэй холбоотой Pseudo Class юм.

HTML:

```html
<a href="https://google.com">Google</a>
```

CSS:

```css
a:link {
    color: blue;
}

a:visited {
    color: purple;
}
```

- `:link` — Өмнө нь нээгээгүй link.
- `:visited` — Өмнө нь нээж үзсэн link.

## 6. :first-child

`:first-child` нь parent element-ийн хамгийн эхний child element-ийг сонгоно.

HTML:

```html
<div class="container">
    <p>First paragraph</p>
    <p>Second paragraph</p>
    <p>Third paragraph</p>
</div>
```

CSS:

```css
.container p:first-child {
    color: red;
}
```

Үр дүн:
- First paragraph улаан болно.
- Бусад paragraph өөрчлөгдөхгүй.

## 7. :last-child

`:last-child` нь parent element-ийн хамгийн сүүлийн child element-ийг сонгоно.

```css
.container p:last-child {
    color: blue;
}
```

Энэ жишээнд Third paragraph цэнхэр болно.

## 8. :nth-child()

`:nth-child()` нь child element-ийн тодорхой дугаартай элементийг сонгоно.

HTML:

```html
<div class="container">
    <p>Student 1</p>
    <p>Student 2</p>
    <p>Student 3</p>
    <p>Student 4</p>
    <p>Student 5</p>
</div>
```

CSS:

```css
.container p:nth-child(2) {
    color: red;
}
```

Зөвхөн хоёр дахь paragraph улаан болно.

### Бусад хэрэглээ

**Тэгш дугаартай элементүүд:**

```css
.container p:nth-child(even) {
    background-color: lightblue;
}
```

**Сондгой дугаартай элементүүд:**

```css
.container p:nth-child(odd) {
    background-color: lightgreen;
}
```

**Гурав дахь элемент бүр:**

```css
.container p:nth-child(3n) {
    color: red;
}
```

## 9. :checked

`:checked` нь сонгогдсон checkbox болон radio input-д style өгөхөд ашиглагдана.

HTML:

```html
<input type="checkbox" id="agree">
<label for="agree">I agree</label>
```

CSS:

```css
input:checked {
    accent-color: green;
}
```

Checkbox сонгогдсон үед өнгө нь ногоон болно.

## 10. :disabled болон :enabled

Эдгээр нь form element-ийн идэвхтэй эсвэл идэвхгүй төлөвийг сонгоно.

HTML:

```html
<input type="text" placeholder="Your name">

<input type="text" placeholder="Disabled input" disabled>
```

CSS:

```css
input:disabled {
    background-color: lightgray;
}

input:enabled {
    border: 2px solid green;
}
```

- `:disabled` — Идэвхгүй element.
- `:enabled` — Идэвхтэй element.

## 11. Бодит жишээ — Interactive Navigation Bar

HTML:

```html
<nav class="navbar">
    <h2>My Website</h2>

    <ul class="menu">
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
    </ul>
</nav>
```

CSS:

```css
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #222;
    padding: 20px;
}

.navbar h2 {
    color: white;
}

.menu {
    display: flex;
    gap: 25px;
    list-style: none;
}

.menu a {
    color: white;
    text-decoration: none;
    font-size: 18px;
}

.menu a:hover {
    color: orange;
}

.menu a:active {
    color: red;
}
```

Энд:
- `:hover` — Mouse link дээр очиход улбар шар болно.
- `:active` — Link дээр дарах үед улаан болно.

## 12. Практик даалгаврууд

### Дасгал 1 — Button Hover

Нэг button үүсгэ.

Шаардлага:
- Эхний өнгө: blue.
- Hover үед: red.
- Text color: white.
- Padding: 15px 30px.
- Border-radius: 10px.

### Дасгал 2 — Active Button

Button үүсгээд:
- Энгийн үед background: blue.
- Hover үед background: orange.
- Active үед background: green.

### Дасгал 3 — Input Focus

Login form үүсгэ.

Дотор нь:
- Username input.
- Password input.
- Login button.

Input дээр дарахад хүрээ нь цэнхэр болдог болго.

### Дасгал 4 — First болон Last Child

5 ширхэг paragraph үүсгэ.

Шаардлага:
- Эхний paragraph улаан.
- Сүүлийн paragraph цэнхэр.
- Бусад paragraph хар.

### Дасгал 5 — nth-child

6 ширхэг box үүсгэ.

Шаардлага:
- Тэгш дугаартай box-ууд цэнхэр.
- Сондгой дугаартай box-ууд ногоон.
- Гурав дахь box-ийн text улаан.

### Дасгал 6 — Checkbox

Checkbox үүсгэ.

Шаардлага:
- Checkbox сонгогдоогүй үед энгийн өнгөтэй.
- Сонгогдсон үед ногоон өнгөтэй.
- Checkbox-ийн хажууд `I agree to the terms` гэсэн текст байна.

### Дасгал 7 — Interactive Profile Card

Profile card хий.

Шаардлага:
- Зураг.
- Нэр.
- Мэргэжил.
- Description.
- Follow button.

Нэмэлт CSS:
- Card дээр hover хийхэд background өөрчлөгдөх.
- Button дээр hover хийхэд өнгө өөрчлөгдөх.
- Button дээр дарахад active төлөв ажиллах.

### Дасгал 8 — Mini Website

Өөрийн жижиг website хий.

Шаардлага:
- Navigation bar.
- Home, About, Services, Contact link.
- Link дээр hover хийхэд өнгө өөрчлөгдөх.
- Login form.
- Input дээр focus хийхэд border өөрчлөгдөх.
- 5 ширхэг мэдээллийн card.
- Card бүрт hover effect ашиглах.

## 13. Хичээлийн дүгнэлт

| Pseudo Class | Үүрэг |
|---|---|
| `:hover` | Mouse element дээр очих |
| `:active` | Element дээр дарж байх |
| `:focus` | Element focus авах |
| `:link` | Нээгээгүй link |
| `:visited` | Өмнө нээсэн link |
| `:first-child` | Эхний child |
| `:last-child` | Сүүлийн child |
| `:nth-child()` | Тодорхой дугаартай child |
| `:checked` | Сонгогдсон checkbox/radio |
| `:disabled` | Идэвхгүй element |
| `:enabled` | Идэвхтэй element |

**Санах зүйл:**

Pseudo Classes нь website-ийг илүү интерактив, хэрэглэгчид ойлгомжтой болгоход ашиглагддаг.

