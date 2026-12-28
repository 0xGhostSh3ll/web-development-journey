# CSS — LESSON 29
## CSS Architecture & Best Practices

Энэ хичээлээр CSS кодоо хэрхэн зөв зохион байгуулах, class нэрийг ойлгомжтой өгөх, дахин ашиглах боломжтой CSS бичих талаар судална.

### Хичээлийн агуулга

1. CSS Code Organization
2. Class Naming Conventions
3. BEM Methodology
4. CSS File Organization
5. Reusable CSS
6. CSS Variables
7. CSS Best Practices

---

# 1. CSS Code Organization

CSS кодоо цэгцтэй, ойлгомжтой бичих нь том хэмжээний вебсайт хөгжүүлэхэд чухал.

### Замбараагүй CSS

```css
h1 {
    color: red;
}

.box {
    padding: 20px;
}

.text {
    font-size: 18px;
}

.box2 {
    padding: 30px;
}
```

### Цэгцтэй CSS

```css
/* =====================
   GLOBAL STYLES
===================== */

body {
    font-family: Arial, sans-serif;
    margin: 0;
}

/* =====================
   BUTTONS
===================== */

.button {
    padding: 12px 20px;
    border: none;
    border-radius: 8px;
}

/* =====================
   CARDS
===================== */

.card {
    padding: 20px;
    border-radius: 12px;
}
```

CSS comment:

```css
/* This is a CSS comment */
```

Comment ашиглан CSS кодоо хэсэгчилж болно.

---

# 2. Class Naming Conventions

Class naming гэдэг нь HTML дээр class нэрийг хэрхэн зөв өгөхийг хэлнэ.

### Тохиромжгүй нэршил

```html
<div class="box1">
    <h2 class="text2">Hello</h2>
</div>
```

### Илүү ойлгомжтой нэршил

```html
<div class="profile-card">
    <h2 class="profile-name">Bat</h2>
</div>
```

### Class нэр өгөх зөвлөмж

| Тохиромжгүй нэр | Илүү сайн нэр |
|---|---|
| `.box1` | `.profile-card` |
| `.text2` | `.profile-description` |
| `.red` | `.error-message` |
| `.blue` | `.primary-button` |
| `.img1` | `.profile-image` |

Class нэр нь тухайн элементийн үүргийг илэрхийлж байх хэрэгтэй.

---

# 3. BEM Methodology

BEM гэдэг нь CSS class нэрийг системтэй зохион байгуулах арга юм.

BEM = Block + Element + Modifier

## 3.1 Block

Block гэдэг нь бие даасан component буюу хэсэг юм.

```html
<div class="card"></div>
```

Энд `card` бол Block.

## 3.2 Element

Element гэдэг нь тухайн Block-ийн дотор байрлах хэсэг юм.

BEM-д Element-ийг `__` ашиглан тэмдэглэнэ.

```html
<div class="card">
    <h2 class="card__title">My Profile</h2>
    <p class="card__description">Welcome!</p>
</div>
```

- `card` — Block
- `card__title` — Element
- `card__description` — Element

## 3.3 Modifier

Modifier гэдэг нь Block эсвэл Element-ийн өөр хувилбар, төлөвийг илэрхийлдэг.

BEM-д Modifier-ийг `--` ашиглан тэмдэглэнэ.

```html
<button class="button button--primary">
    Submit
</button>

<button class="button button--danger">
    Delete
</button>
```

CSS:

```css
.button {
    padding: 12px 20px;
    border: none;
    border-radius: 8px;
}

.button--primary {
    background-color: blue;
    color: white;
}

.button--danger {
    background-color: red;
    color: white;
}
```

### BEM-ийн ерөнхий бүтэц

```text
block
block__element
block--modifier
block__element--modifier
```

Жишээ:

```text
card
card__title
card__image
card--featured
card__title--large
```

---

# 4. CSS File Organization

Том хэмжээний вебсайт дээр CSS кодоо олон файлд хувааж болно.

### Project Structure

```text
my-website/
│
├── index.html
│
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── global.css
│   ├── navbar.css
│   ├── buttons.css
│   ├── cards.css
│   └── footer.css
│
└── images/
    ├── logo.png
    └── profile.jpg
```

### Файлуудын үүрэг

| File | Үүрэг |
|---|---|
| `reset.css` | Browser-ийн default загваруудыг жигдлэх |
| `variables.css` | CSS variables хадгалах |
| `global.css` | Вебсайтын ерөнхий загвар |
| `navbar.css` | Navigation bar |
| `buttons.css` | Button загварууд |
| `cards.css` | Card загварууд |
| `footer.css` | Footer загвар |

### HTML дээр CSS файлуудыг холбох

```html
<head>
    <link rel="stylesheet" href="css/reset.css">
    <link rel="stylesheet" href="css/variables.css">
    <link rel="stylesheet" href="css/global.css">
    <link rel="stylesheet" href="css/navbar.css">
    <link rel="stylesheet" href="css/buttons.css">
    <link rel="stylesheet" href="css/cards.css">
    <link rel="stylesheet" href="css/footer.css">
</head>
```

Энгийн төслүүдэд заавал олон файл үүсгэх шаардлагагүй. Төслийн хэмжээ нэмэгдэх үед CSS-ээ хуваах нь илүү хэрэгтэй.

---

# 5. Reusable CSS

Reusable CSS гэдэг нь нэг удаа бичсэн CSS загварыг олон элементэд ашиглахыг хэлнэ.

### Давхардсан CSS

```css
.login-button {
    padding: 12px 20px;
    border-radius: 8px;
}

.register-button {
    padding: 12px 20px;
    border-radius: 8px;
}

.submit-button {
    padding: 12px 20px;
    border-radius: 8px;
}
```

### Reusable CSS

```css
.button {
    padding: 12px 20px;
    border-radius: 8px;
    border: none;
}

.button--login {
    background-color: blue;
}

.button--register {
    background-color: green;
}

.button--submit {
    background-color: orange;
}
```

HTML:

```html
<button class="button button--login">Login</button>

<button class="button button--register">Register</button>

<button class="button button--submit">Submit</button>
```

Ингэснээр үндсэн button-ийн загварыг нэг газраас удирдаж болно.

---

# 6. CSS Variables

CSS Variables ашиглан өнгө, хэмжээ, зай, font зэрэг утгуудыг нэг газраас удирдаж болно.

`variables.css`:

```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #64748b;
    --danger-color: #dc2626;

    --main-padding: 20px;
    --card-radius: 12px;

    --main-font: Arial, sans-serif;
}
```

`buttons.css`:

```css
.button {
    background-color: var(--primary-color);
    padding: var(--main-padding);
    border-radius: var(--card-radius);
    font-family: var(--main-font);
}
```

`cards.css`:

```css
.card {
    padding: var(--main-padding);
    border-radius: var(--card-radius);
}
```

Ингэснээр нэг утгыг өөрчлөхөд тухайн variable ашигласан бүх элемент шинэ утгыг авна.

---

# 7. CSS Best Practices

## 7.1 Ойлгомжтой class нэр ашиглах

Зөв:

```css
.profile-card {
    padding: 20px;
}
```

Тохиромжгүй:

```css
.x1 {
    padding: 20px;
}
```

## 7.2 Хэт урт selector бичихгүй байх

Тохиромжгүй:

```css
body main section div article h2.title {
    color: blue;
}
```

Илүү сайн:

```css
.article-title {
    color: blue;
}
```

## 7.3 Давхардсан CSS-ээс зайлсхийх

```css
.card {
    padding: 20px;
}
```

HTML:

```html
<div class="card profile-card"></div>

<div class="card product-card"></div>
```

Хоёр элемент хоёулаа `.card`-ийн үндсэн загварыг ашиглана.

## 7.4 CSS-ийн хэсгүүдийг comment-оор ангилах

```css
/* GLOBAL */

body {
    margin: 0;
}

/* NAVBAR */

.navbar {
    display: flex;
}

/* CARD */

.card {
    padding: 20px;
}

/* FOOTER */

.footer {
    background-color: black;
}
```

## 7.5 !important-ийг шаардлагагүй үед ашиглахгүй байх

```css
.title {
    color: red;
}
```

Энгийн selector ашиглах боломжтой байхад `!important` нэмэх хэрэггүй.

---

# PRACTICE — ДАСГАЛУУД

## Дасгал 1 — Class Naming

Дараах class нэрүүдийг илүү ойлгомжтой болгож өөрчил.

```html
<div class="box1">
    <h2 class="text1">My Profile</h2>
    <p class="text2">Welcome to my website</p>
    <img class="img1" src="profile.jpg" alt="Profile">
</div>
```

Зорилго: Элемент бүрийн үүргийг илэрхийлсэн class нэр өгөх.

## Дасгал 2 — BEM

Дараах Card-ийг BEM ашиглан бич.

Card дотор:

- Title
- Image
- Description
- Button

Мөн дараах хоёр хувилбар үүсгэ:

- Featured Card
- Normal Card

## Дасгал 3 — Reusable Button

3 өөр button хий:

- Login
- Register
- Delete

Шаардлага:

- Нэг үндсэн `.button` class ашиглах.
- Modifier ашиглан өнгийг өөрчлөх.
- Ижил CSS кодыг давхар бичихгүй байх.

## Дасгал 4 — CSS Variables

Дараах CSS variables-ийг үүсгэ:

- Primary color
- Secondary color
- Background color
- Main font
- Main padding
- Border radius

Дараа нь эдгээрийг Card болон Button дээр ашигла.

## Дасгал 5 — CSS File Organization

Дараах бүтэцтэй project үүсгэ:

```text
my-project/
│
├── index.html
│
├── css/
│   ├── variables.css
│   ├── global.css
│   ├── navbar.css
│   ├── cards.css
│   └── footer.css
│
└── images/
```

HTML дээр бүх CSS файлыг зөв дарааллаар холбо.

## Дасгал 6 — Mini Website Project

Дараах бүтэцтэй вебсайт хий:

1. Navbar
2. Hero Section
3. About Section
4. 3 Profile Card
5. Contact Section
6. Footer

Шаардлага:

- BEM naming ашиглах.
- Reusable button үүсгэх.
- CSS variables ашиглах.
- CSS файлуудаа хэсэгчилж хуваах.
- Comment ашиглан CSS-ээ ангилах.
- Responsive Design ашиглах.
- Давхардсан CSS-ээс зайлсхийх.

---

# LESSON 29 — ДҮГНЭЛТ

Өнөөдрийн хичээлээр дараах зүйлсийг сурлаа.

| Сэдэв | Тайлбар |
|---|---|
| CSS Architecture | CSS кодын зохион байгуулалт |
| Naming Convention | Class нэрийг зөв өгөх |
| BEM | Block, Element, Modifier |
| CSS File Organization | CSS файлуудыг хуваах |
| Reusable CSS | CSS загварыг дахин ашиглах |
| CSS Variables | Нэг газраас утгуудыг удирдах |
| Best Practices | Цэвэр, ойлгомжтой код бичих |

**Гол санаа:** Сайн CSS гэдэг нь зөвхөн гоё харагддаг вебсайт хийх биш. Мөн кодоо унших, өөрчлөх, өргөжүүлэхэд хялбар зохион байгуулахыг хэлнэ.

