# CSS — LESSON 2
## CSS Selectors (Tag, Class, ID)

### 1. Selector гэж юу вэ?

Selector гэдэг нь HTML доторх аль элементийг CSS-ээр өөрчлөхөө сонгох арга юм.

Жишээ:

```html
<h1>Hello World</h1>
<p>Welcome to CSS</p>
```

```css
h1 {
    color: red;
}
```

Энд `h1` бол Selector юм.

Өөрөөр хэлбэл CSS-д HTML дотор байгаа `h1` элементийг сонгоод улаан өнгөтэй болго гэж хэлж байна.

CSS Selector-ийн үндсэн 3 төрөл байдаг:

1. Tag Selector
2. Class Selector
3. ID Selector

---

### 2. Tag Selector

Tag Selector гэдэг нь HTML tag-ийн нэрээр нь элементийг сонгохыг хэлнэ.

Жишээ:

**HTML:**

```html
<h1>Hello</h1>
<h1>Welcome</h1>

<p>First paragraph</p>
<p>Second paragraph</p>
```

**CSS:**

```css
h1 {
    color: red;
}

p {
    color: blue;
}
```

Үр дүн:

- Бүх `h1` улаан өнгөтэй болно.
- Бүх `p` цэнхэр өнгөтэй болно.

**Анхаарах зүйл:**

Tag Selector ашиглахад тухайн tag-ийн бүх элементэд CSS үйлчилнэ.

---

### 3. Class Selector (.)

Class Selector нь HTML элементүүдэд `class` нэр өгч, тэр нэрээр нь сонгох арга юм.

Class Selector бичихдээ CSS дээр `.` тэмдэг ашиглана.

**HTML:**

```html
<h1 class="title">Hello World</h1>

<p class="text">First paragraph</p>
<p class="text">Second paragraph</p>

<p>Third paragraph</p>
```

**CSS:**

```css
.title {
    color: red;
}

.text {
    color: blue;
}
```

Үр дүн:

- `title` class-тай h1 улаан болно.
- `text` class-тай хоёр p цэнхэр болно.
- Class байхгүй гурав дахь p өөрчлөгдөхгүй.

#### Class-ийн чухал онцлог

Нэг class нэрийг олон HTML элементэд ашиглаж болно.

Жишээ:

```html
<p class="student">Bat</p>
<p class="student">Bold</p>
<p class="student">Dorj</p>
```

```css
.student {
    color: green;
}
```

Гурван нэр бүгд ногоон болно.

---

### 4. ID Selector (#)

ID Selector нь HTML элементийг `id` нэрээр нь сонгоно.

CSS дээр `#` тэмдэг ашиглана.

**HTML:**

```html
<h1 id="mainTitle">My Website</h1>

<p id="description">Welcome to my website</p>
```

**CSS:**

```css
#mainTitle {
    color: red;
}

#description {
    color: blue;
}
```

Үр дүн:

- `mainTitle` ID-тай h1 улаан болно.
- `description` ID-тай p цэнхэр болно.

#### ID-ийн чухал онцлог

ID нь тухайн HTML хуудсан дахь нэг элементийг онцгойлон таних зориулалттай.

Тиймээс нэг ID-г олон элементэд давтаж ашиглахгүй байх хэрэгтэй.

---

### 5. Class болон ID-ийн ялгаа

| Class | ID |
|---|---|
| `.` ашиглана | `#` ашиглана |
| Олон элементэд ашиглаж болно | Нэг хуудсанд давтагдахгүй байх ёстой |
| Нэг элемент олон class-тай байж болно | Нэг элемент нэг ID-тай байна |
| Давтагдах загварт тохиромжтой | Тодорхой нэг элементийг сонгоход тохиромжтой |

Жишээ:

```html
<h1 class="title">Hello</h1>

<p class="title">Welcome</p>

<h2 id="subtitle">About Me</h2>
```

```css
.title {
    color: red;
}

#subtitle {
    color: blue;
}
```

---

### 6. Нэг элементэд олон Class ашиглах

Нэг HTML элементэд хэд хэдэн class өгч болдог.

**HTML:**

```html
<p class="text red">Hello World</p>
```

**CSS:**

```css
.text {
    font-size: 30px;
}

.red {
    color: red;
}
```

Энд:

- `text` → Үсгийн хэмжээг 30px болгоно.
- `red` → Текстийг улаан болгоно.

Хоёр class хоёулаа нэг элементэд үйлчилнэ.

---

# PRACTICE — LESSON 2

## Assignment 1 — Tag Selector

Дараах HTML кодыг бич:

```html
<h1>My Website</h1>

<p>Hello World</p>

<p>Learning CSS</p>

<h2>About Me</h2>
```

CSS ашиглан:

1. Бүх h1-ийг улаан болго.
2. Бүх p-г цэнхэр болго.
3. Бүх h2-г ногоон болго.

---

## Assignment 2 — Class Selector

HTML:

```html
<h1 class="title">My Website</h1>

<p class="text">HTML</p>

<p class="text">CSS</p>

<p class="text">JavaScript</p>

<p>Python</p>
```

CSS ашиглан:

1. `title` class-тай элементийг улаан болго.
2. `text` class-тай бүх элементийг цэнхэр болго.
3. Python гэсэн текстэд CSS үйлчлэх ёсгүй.

---

## Assignment 3 — ID Selector

HTML:

```html
<h1 id="main">Welcome</h1>

<p id="description">This is my website.</p>

<h2 id="subtitle">About Me</h2>
```

CSS ашиглан:

1. `main` ID-г purple болго.
2. `description` ID-г green болго.
3. `subtitle` ID-г orange болго.

---

## Assignment 4 — Challenge

Дараах HTML кодыг ашигла:

```html
<h1 class="title">My Students</h1>

<p class="student">Bat</p>

<p class="student">Bold</p>

<p class="student">Dorj</p>

<p id="best">Best Student: Anu</p>
```

Дараах шаардлагуудыг биелүүл:

1. `title` class-тай элементийг red болго.
2. `student` class-тай бүх элементийг blue болго.
3. `best` ID-тай элементийг green болго.
4. `student` class-тай бүх элементийн үсгийн хэмжээг 25px болго.



# CSS — LESSON 2
## CSS Selectors (Tag, Class, ID)

### 1. Selector гэж юу вэ?

Selector гэдэг нь HTML доторх аль элементийг CSS-ээр өөрчлөхөө сонгох арга юм.

Жишээ:

```html
<h1>Hello World</h1>
<p>Welcome to CSS</p>
```

```css
h1 {
    color: red;
}
```

Энд `h1` бол Selector юм.

Өөрөөр хэлбэл CSS-д HTML дотор байгаа `h1` элементийг сонгоод улаан өнгөтэй болго гэж хэлж байна.

CSS Selector-ийн үндсэн 3 төрөл байдаг:

1. Tag Selector
2. Class Selector
3. ID Selector

---

### 2. Tag Selector

Tag Selector гэдэг нь HTML tag-ийн нэрээр нь элементийг сонгохыг хэлнэ.

Жишээ:

**HTML:**

```html
<h1>Hello</h1>
<h1>Welcome</h1>

<p>First paragraph</p>
<p>Second paragraph</p>
```

**CSS:**

```css
h1 {
    color: red;
}

p {
    color: blue;
}
```

Үр дүн:

- Бүх `h1` улаан өнгөтэй болно.
- Бүх `p` цэнхэр өнгөтэй болно.

**Анхаарах зүйл:**

Tag Selector ашиглахад тухайн tag-ийн бүх элементэд CSS үйлчилнэ.

---

### 3. Class Selector (.)

Class Selector нь HTML элементүүдэд `class` нэр өгч, тэр нэрээр нь сонгох арга юм.

Class Selector бичихдээ CSS дээр `.` тэмдэг ашиглана.

**HTML:**

```html
<h1 class="title">Hello World</h1>

<p class="text">First paragraph</p>
<p class="text">Second paragraph</p>

<p>Third paragraph</p>
```

**CSS:**

```css
.title {
    color: red;
}

.text {
    color: blue;
}
```

Үр дүн:

- `title` class-тай h1 улаан болно.
- `text` class-тай хоёр p цэнхэр болно.
- Class байхгүй гурав дахь p өөрчлөгдөхгүй.

#### Class-ийн чухал онцлог

Нэг class нэрийг олон HTML элементэд ашиглаж болно.

Жишээ:

```html
<p class="student">Bat</p>
<p class="student">Bold</p>
<p class="student">Dorj</p>
```

```css
.student {
    color: green;
}
```

Гурван нэр бүгд ногоон болно.

---

### 4. ID Selector (#)

ID Selector нь HTML элементийг `id` нэрээр нь сонгоно.

CSS дээр `#` тэмдэг ашиглана.

**HTML:**

```html
<h1 id="mainTitle">My Website</h1>

<p id="description">Welcome to my website</p>
```

**CSS:**

```css
#mainTitle {
    color: red;
}

#description {
    color: blue;
}
```

Үр дүн:

- `mainTitle` ID-тай h1 улаан болно.
- `description` ID-тай p цэнхэр болно.

#### ID-ийн чухал онцлог

ID нь тухайн HTML хуудсан дахь нэг элементийг онцгойлон таних зориулалттай.

Тиймээс нэг ID-г олон элементэд давтаж ашиглахгүй байх хэрэгтэй.

---

### 5. Class болон ID-ийн ялгаа

| Class | ID |
|---|---|
| `.` ашиглана | `#` ашиглана |
| Олон элементэд ашиглаж болно | Нэг хуудсанд давтагдахгүй байх ёстой |
| Нэг элемент олон class-тай байж болно | Нэг элемент нэг ID-тай байна |
| Давтагдах загварт тохиромжтой | Тодорхой нэг элементийг сонгоход тохиромжтой |

Жишээ:

```html
<h1 class="title">Hello</h1>

<p class="title">Welcome</p>

<h2 id="subtitle">About Me</h2>
```

```css
.title {
    color: red;
}

#subtitle {
    color: blue;
}
```

---

### 6. Нэг элементэд олон Class ашиглах

Нэг HTML элементэд хэд хэдэн class өгч болдог.

**HTML:**

```html
<p class="text red">Hello World</p>
```

**CSS:**

```css
.text {
    font-size: 30px;
}

.red {
    color: red;
}
```

Энд:

- `text` → Үсгийн хэмжээг 30px болгоно.
- `red` → Текстийг улаан болгоно.

Хоёр class хоёулаа нэг элементэд үйлчилнэ.

---

# PRACTICE — LESSON 2

## Assignment 1 — Tag Selector

Дараах HTML кодыг бич:

```html
<h1>My Website</h1>

<p>Hello World</p>

<p>Learning CSS</p>

<h2>About Me</h2>
```

CSS ашиглан:

1. Бүх h1-ийг улаан болго.
2. Бүх p-г цэнхэр болго.
3. Бүх h2-г ногоон болго.

---

## Assignment 2 — Class Selector

HTML:

```html
<h1 class="title">My Website</h1>

<p class="text">HTML</p>

<p class="text">CSS</p>

<p class="text">JavaScript</p>

<p>Python</p>
```

CSS ашиглан:

1. `title` class-тай элементийг улаан болго.
2. `text` class-тай бүх элементийг цэнхэр болго.
3. Python гэсэн текстэд CSS үйлчлэх ёсгүй.

---

## Assignment 3 — ID Selector

HTML:

```html
<h1 id="main">Welcome</h1>

<p id="description">This is my website.</p>

<h2 id="subtitle">About Me</h2>
```

CSS ашиглан:

1. `main` ID-г purple болго.
2. `description` ID-г green болго.
3. `subtitle` ID-г orange болго.

---

## Assignment 4 — Challenge

Дараах HTML кодыг ашигла:

```html
<h1 class="title">My Students</h1>

<p class="student">Bat</p>

<p class="student">Bold</p>

<p class="student">Dorj</p>

<p id="best">Best Student: Anu</p>
```

Дараах шаардлагуудыг биелүүл:

1. `title` class-тай элементийг red болго.
2. `student` class-тай бүх элементийг blue болго.
3. `best` ID-тай элементийг green болго.
4. `student` class-тай бүх элементийн үсгийн хэмжээг 25px болго.



