# CSS — LESSON 24
## CSS Variables (Custom Properties)

## 1. CSS Variable гэж юу вэ?

CSS Variable гэдэг нь CSS дотор тодорхой утгыг хувьсагчид хадгалж, олон газар дахин ашиглах боломж юм.

Жишээ нь нэг өнгийг олон элементэд ашиглаж байгаа үед өнгийг өөрчлөх шаардлага гарвал бүх газраас хайж солих шаардлагагүй. Харин хувьсагчийн утгыг нэг газраас өөрчилнө.

### CSS Variable ашиглаагүй жишээ

```css
h1 {
    color: blue;
}

button {
    background-color: blue;
}

.card {
    border: 2px solid blue;
}
```

### CSS Variable ашигласан жишээ

```css
:root {
    --main-color: blue;
}

h1 {
    color: var(--main-color);
}

button {
    background-color: var(--main-color);
}

.card {
    border: 2px solid var(--main-color);
}
```

---

## 2. CSS Variable үүсгэх

CSS Variable үүсгэхдээ `--` тэмдэг ашиглана.

```css
:root {
    --main-color: blue;
}
```

- `:root` — HTML баримтын үндсэн элемент буюу `html` элементийг сонгоно.
- `--main-color` — хувьсагчийн нэр.
- `blue` — хувьсагчид хадгалсан утга.

**Санах зүйл:** CSS Variable-ийн нэр `--` тэмдгээр эхэлдэг.

---

## 3. var() ашиглах

Үүсгэсэн хувьсагчаа ашиглахдаа `var()` функцийг ашиглана.

```css
:root {
    --main-color: blue;
}

h1 {
    color: var(--main-color);
}

button {
    background-color: var(--main-color);
}

.card {
    border: 2px solid var(--main-color);
}
```

Одоо `--main-color` хувьсагчийн утгыг өөрчлөхөд тухайн хувьсагчийг ашиглаж байгаа бүх элемент өөрчлөгдөнө.

```css
:root {
    --main-color: red;
}
```

---

## 4. Өөр өөр төрлийн утга хадгалах

CSS Variable зөвхөн өнгө хадгалах зориулалттай биш.

Хэмжээ, зай, font-size, border-radius зэрэг олон төрлийн утга хадгалж болно.

```css
:root {
    --main-color: #3498db;
    --text-color: #333;
    --background-color: #f4f4f4;

    --main-padding: 20px;
    --main-radius: 10px;
    --main-font-size: 18px;
}
```

Ашиглах:

```css
body {
    background-color: var(--background-color);
    color: var(--text-color);
}

button {
    background-color: var(--main-color);
    padding: var(--main-padding);
    border-radius: var(--main-radius);
    font-size: var(--main-font-size);
}
```

---

## 5. Fallback Value

Хувьсагч тодорхойлогдоогүй үед орлуулах утга ашиглаж болно.

```css
h1 {
    color: var(--main-color, red);
}
```

- `--main-color` хувьсагч байвал түүний утгыг ашиглана.
- Хувьсагч байхгүй бол `red` өнгийг ашиглана.

---

## 6. Dark Mode хийх

CSS Variable-ийн нэг том давуу тал бол Dark Mode болон Light Mode хийхэд ашиглаж болдог.

```css
:root {
    --bg-color: white;
    --text-color: black;
}

.dark-mode {
    --bg-color: #222;
    --text-color: white;
}

body {
    background-color: var(--bg-color);
    color: var(--text-color);
}
```

HTML:

```html
<body class="dark-mode">

    <h1>Hello World</h1>
    <p>Welcome to my website.</p>

</body>
```

`.dark-mode` class-ийг `body`-оос авбал Light Mode болно.

**Анхаарах зүйл:** `.dark-mode` дотор хувьсагчдын утгыг дахин тодорхойлж байгаа тул тухайн элемент болон түүний хүүхэд элементүүд шинэ утгыг ашиглана.

---

# PRACTICE — ДАСГАЛУУД

## Дасгал 1 — Үндсэн өнгө

CSS Variable ашиглан:

- Үндсэн өнгө `purple` болго.
- Гарчгийн өнгийг үндсэн өнгөтэй ижил болго.
- Button-ийн background үндсэн өнгөтэй ижил болго.

## Дасгал 2 — Хэмжээ

Дараах хувьсагчдыг үүсгэ:

```css
:root {
    --main-padding: 20px;
    --main-radius: 15px;
    --main-font-size: 20px;
}
```

Эдгээр хувьсагчийг ашиглан `.card` элемент хий.

Шаардлага:

- Padding ашиглах.
- Border-radius ашиглах.
- Font-size ашиглах.

## Дасгал 3 — Profile Card

Дараах шаардлагатай Profile Card хий:

- Background өнгийг CSS Variable ашиглаж тохируулах.
- Text өнгийг CSS Variable ашиглах.
- Padding-ийг CSS Variable ашиглах.
- Border-radius-ийг CSS Variable ашиглах.
- Button-ийн өнгийг CSS Variable ашиглах.

## Дасгал 4 — Dark Mode

`:root` болон `.dark-mode` ашиглан Dark Mode, Light Mode хоёрын өнгийг сольдог болго.

Шаардлага:

- Light Mode үед background цагаан байна.
- Light Mode үед text хар байна.
- Dark Mode үед background бараан байна.
- Dark Mode үед text цагаан байна.

## Дасгал 5 — Mini Website

CSS Variable ашиглан дараах бүтэцтэй жижиг вебсайт хий:

- Navbar
- Hero section
- 3 ширхэг Card
- Button
- Footer

Шаардлага:

- Үндсэн өнгөнүүдийг CSS Variable ашиглах.
- Padding болон margin-д зориулсан хувьсагч үүсгэх.
- Border-radius-д зориулсан хувьсагч үүсгэх.
- Өнгө эсвэл хэмжээг өөрчлөхөд нэг газраас засдаг байх.

---

# LESSON 24 — ДҮГНЭЛТ

| CSS | Үүрэг |
|---|---|
| `--main-color` | CSS Variable үүсгэнэ |
| `:root` | Global variable үүсгэнэ |
| `var()` | Хувьсагчийн утгыг ашиглана |
| `fallback` | Хувьсагч байхгүй үед орлуулах утга өгнө |
| `.dark-mode` | Dark Mode-ийн хувьсагчдыг дахин тодорхойлно |

