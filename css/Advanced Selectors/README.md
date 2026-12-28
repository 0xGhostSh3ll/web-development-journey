# CSS — LESSON 30
## Advanced Selectors (CSS-ийн ахисан түвшний Selector-ууд)

Энэ хичээлээр CSS-ийн ахисан түвшний selector-уудыг сурна. Эдгээр selector-ууд нь HTML элементүүдийг илүү нарийн сонгож, тодорхой нөхцөлөөр CSS style өгөх боломж олгодог.

---

## 1. Descendant Selector (`A B`)

Нэг элементийн дотор байрлаж байгаа бүх тохирох descendant элементүүдийг сонгоно.

**HTML:**
```html
<div class="container">
    <p>Paragraph 1</p>

    <div>
        <p>Paragraph 2</p>
    </div>
</div>
```

**CSS:**
```css
.container p {
    color: red;
}
```

`.container` дотор байгаа бүх `p` элемент улаан өнгөтэй болно.

**Санах зүйл:**
- Зайгаар тусгаарлаж бичнэ.
- Шууд хүүхэд байх шаардлагагүй.
- Дотор нь хэдэн давхар элемент байсан ч сонгоно.

---

## 2. Child Selector (`A > B`)

Зөвхөн тухайн элементийн шууд хүүхэд элементүүдийг сонгоно.

**HTML:**
```html
<div class="container">
    <p>Paragraph 1</p>

    <div>
        <p>Paragraph 2</p>
    </div>
</div>
```

**CSS:**
```css
.container > p {
    color: blue;
}
```

Зөвхөн `container`-ийн шууд дотор байгаа `p` элемент цэнхэр болно.

`Paragraph 2` сонгогдохгүй. Учир нь тэр `div` элементийн дотор байрлаж байгаа.

**Ялгаа:**

```css
.container p {
    color: red;
}

.container > p {
    color: blue;
}
```

- `.container p` — бүх доторх `p`.
- `.container > p` — зөвхөн шууд хүүхэд `p`.

---

## 3. Adjacent Sibling Selector (`A + B`)

Нэг элементийн яг дараа байрлаж байгаа дараагийн тохирох sibling элементийг сонгоно.

**HTML:**
```html
<h2>Title</h2>
<p>First paragraph</p>
<p>Second paragraph</p>
```

**CSS:**
```css
h2 + p {
    color: red;
}
```

Зөвхөн `h2`-ын яг дараа байгаа эхний `p` улаан болно.

---

## 4. General Sibling Selector (`A ~ B`)

Нэг элементийн дараа байрлаж байгаа ижил parent-тай бүх тохирох sibling элементүүдийг сонгоно.

**HTML:**
```html
<h2>Title</h2>

<p>Paragraph 1</p>
<p>Paragraph 2</p>
<div>Content</div>
<p>Paragraph 3</p>
```

**CSS:**
```css
h2 ~ p {
    color: green;
}
```

`h2`-ын дараа байрлаж байгаа бүх sibling `p` элемент ногоон болно.

**Ялгаа:**

| Selector | Үүрэг |
|---|---|
| `A B` | A доторх бүх тохирох B |
| `A > B` | A-ийн шууд хүүхэд B |
| `A + B` | A-ийн яг дараах B |
| `A ~ B` | A-ийн дараах бүх тохирох sibling B |

---

## 5. Attribute Selectors

HTML элементийн attribute-ийг ашиглан сонголт хийдэг.

### 5.1 Attribute байгаа эсэхээр сонгох

```css
input[type] {
    border: 2px solid blue;
}
```

`type` attribute-тай бүх `input` сонгогдоно.

### 5.2 Attribute-ийн утгаар сонгох

```css
input[type="text"] {
    background-color: lightyellow;
}
```

Зөвхөн `type="text"` гэсэн утгатай input сонгогдоно.

### 5.3 `^=` — Эхэлж байгаа утга

```css
a[href^="https"] {
    color: green;
}
```

`href` нь `https`-ээр эхэлсэн холбоосууд сонгогдоно.

### 5.4 `$=` — Төгсөж байгаа утга

```css
a[href$=".pdf"] {
    color: red;
}
```

`.pdf` өргөтгөлөөр төгссөн холбоосууд сонгогдоно.

### 5.5 `*=` — Дотроо агуулж байгаа утга

```css
a[href*="google"] {
    color: orange;
}
```

`href` дотроо `google` гэсэн текст агуулсан холбоосууд сонгогдоно.

### 5.6 Attribute байгаа бүх элементийг сонгох

```css
input[disabled] {
    background-color: lightgray;
}
```

`disabled` attribute-тай input сонгогдоно.

---

## 6. `:not()` Selector

Тодорхой selector-т тохирохгүй элементүүдийг сонгоно.

**HTML:**
```html
<p class="active">Active</p>
<p class="inactive">Inactive</p>
<p class="active">Active</p>
```

**CSS:**
```css
p:not(.active) {
    color: red;
}
```

`.active` class-гүй `p` элемент улаан болно.

Өөрөөр хэлбэл:
- `.active` элементүүд сонгогдохгүй.
- Бусад `p` элементүүд сонгогдоно.

---

## 7. `:is()` Selector

Олон selector-ийг нэг дор бүлэглэж бичих боломж олгоно.

**HTML:**
```html
<h1>Main Title</h1>
<h2>Sub Title</h2>
<h3>Small Title</h3>
```

**CSS:**
```css
:is(h1, h2, h3) {
    color: blue;
}
```

`h1`, `h2`, `h3` бүгд цэнхэр болно.

Үүнтэй адил:

```css
h1,
h2,
h3 {
    color: blue;
}
```

гэж бичиж болно.

---

# 8. Дасгалууд

## Дасгал 1 — Descendant Selector

Дараах HTML кодыг бич:

```html
<div class="box">
    <p>First paragraph</p>

    <div>
        <p>Second paragraph</p>
    </div>
</div>
```

CSS ашиглан:
- `.box` дотор байгаа бүх `p` элементийг улаан болго.

## Дасгал 2 — Child Selector

Дараах HTML кодыг ашигла:

```html
<div class="parent">
    <p>Child 1</p>

    <div>
        <p>Child 2</p>
    </div>
</div>
```

CSS ашиглан:
- Зөвхөн шууд хүүхэд `p` элементийг цэнхэр болго.

## Дасгал 3 — Adjacent Sibling

```html
<h2>About Me</h2>
<p>Paragraph 1</p>
<p>Paragraph 2</p>
```

Даалгавар:
- `h2`-ын яг дараах `p` элементийг улаан болго.

## Дасгал 4 — General Sibling

```html
<h2>My Skills</h2>
<p>HTML</p>
<p>CSS</p>
<div>JavaScript</div>
<p>Python</p>
```

Даалгавар:
- `h2`-ын дараах бүх sibling `p` элементийг ногоон болго.

## Дасгал 5 — Attribute Selector

Дараах HTML кодыг бич:

```html
<input type="text" placeholder="Username">
<input type="password" placeholder="Password">
<input type="email" placeholder="Email">
<input type="submit" value="Login">
```

Даалгавар:
1. `type="text"` input-ийн background-ийг шар болго.
2. `type="password"` input-ийн border-ийг улаан болго.
3. `type="email"` input-ийн background-ийг цэнхэр болго.
4. `type="submit"` input-ийн background-ийг ногоон болго.

## Дасгал 6 — `:not()`

```html
<p class="active">HTML</p>
<p class="active">CSS</p>
<p class="inactive">JavaScript</p>
<p class="inactive">Python</p>
```

Даалгавар:
- `.active` class-гүй бүх `p` элементийг улаан болго.

## Дасгал 7 — `:is()`

```html
<h1>HTML</h1>
<h2>CSS</h2>
<h3>JavaScript</h3>
<p>Python</p>
```

Даалгавар:
- `h1`, `h2`, `h3` элементүүдийг нэг selector ашиглан цэнхэр болго.

---

# 9. Бие даалтын том даалгавар

## Mini Website — Advanced Selectors Practice

HTML болон CSS ашиглан жижиг website хийнэ.

Website дараах хэсгүүдтэй байна:

1. Header
2. Navigation menu
3. About section
4. Skills section
5. Contact form
6. Footer

**Заавал ашиглах CSS selector-ууд:**

- Descendant Selector
- Child Selector
- Adjacent Sibling Selector
- General Sibling Selector
- Attribute Selector
- `:not()`
- `:is()`

**Нэмэлт шаардлага:**
- Flexbox ашиглан navigation menu хий.
- Grid ашиглан skills хэсгийг зохион байгуул.
- Media Query ашиглан mobile responsive болго.
- CSS кодоо тусдаа `style.css` файлд бич.

---

# 10. Энэ хичээлээр юу сурсан бэ?

Энэ хичээлийн дараа чи:

- Элементийн доторх бүх элементийг сонгож чадна.
- Зөвхөн шууд хүүхэд элементийг сонгож чадна.
- Дараагийн sibling элементүүдийг сонгож чадна.
- HTML attribute ашиглан элемент сонгож чадна.
- `:not()` ашиглан тодорхой элементийг хасаж чадна.
- `:is()` ашиглан олон selector-ийг бүлэглэж чадна.

