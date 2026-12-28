# CSS — LESSON 17: Pseudo Elements

## 1. Pseudo Element гэж юу вэ?

Pseudo Element гэдэг нь HTML element-ийн тодорхой хэсгийг сонгож style өгөх эсвэл CSS-ээр нэмэлт агуулга үүсгэх боломж юм.

Жишээлбэл:

- Paragraph-ийн эхний үсгийг томруулах.
- Текстийн эхний мөрийг өөр өнгөтэй болгох.
- Button-ийн өмнө icon эсвэл тэмдэг нэмэх.
- Input-ийн placeholder-ийн өнгийг өөрчлөх.
- Текстийг сонгоход background өнгийг өөрчлөх.

Бичигдэх хэлбэр:

```css
selector::pseudo-element {
    property: value;
}
```

**Санах зүйл:** Pseudo Element нь орчин үеийн CSS-д хоёр `::` тэмдэг ашигладаг.

## 2. ::first-letter

`::first-letter` нь текстийн эхний үсэгт style өгөхөд ашиглагдана.

HTML:

```html
<p class="text">
    Welcome to my website!
</p>
```

CSS:

```css
.text::first-letter {
    color: red;
    font-size: 50px;
    font-weight: bold;
}
```

Үр дүн:

- Эхний `W` үсэг улаан болно.
- Эхний үсгийн хэмжээ томорно.
- Бусад текст хэвийн байна.

## 3. ::first-line

`::first-line` нь текстийн эхний мөрөнд style өгөхөд ашиглагдана.

HTML:

```html
<p class="description">
    CSS is a styling language used to design websites.
    It controls colors, layouts, fonts and many other visual properties.
</p>
```

CSS:

```css
.description::first-line {
    color: blue;
    font-weight: bold;
}
```

Үр дүн:

- Paragraph-ийн эхний мөр цэнхэр, bold болно.
- Дараагийн мөрүүд хэвийн байна.

**Анхаарах зүйл:** Эхний мөрийн урт нь дэлгэц болон element-ийн өргөнөөс хамаарч өөрчлөгдөнө.

## 4. ::before

`::before` нь HTML element-ийн агуулгын өмнө CSS-ээр нэмэлт агуулга үүсгэнэ.

HTML:

```html
<h2 class="title">My Website</h2>
```

CSS:

```css
.title::before {
    content: "🔥 ";
}
```

Үр дүн:

```text
🔥 My Website
```

Өөр жишээ:

```css
.title::before {
    content: "";
    display: inline-block;
    width: 20px;
    height: 20px;
    background-color: red;
    margin-right: 10px;
}
```

Энэ тохиолдолд гарчгийн өмнө жижиг улаан дөрвөлжин гарна.

## 5. ::after

`::after` нь HTML element-ийн агуулгын дараа CSS-ээр нэмэлт агуулга үүсгэнэ.

HTML:

```html
<h2 class="title">My Website</h2>
```

CSS:

```css
.title::after {
    content: " ⭐";
}
```

Үр дүн:

```text
My Website ⭐
```

Өөр жишээ:

```css
.title::after {
    content: "";
    display: block;
    width: 100px;
    height: 3px;
    background-color: blue;
    margin-top: 10px;
}
```

Энэ нь гарчгийн доор цэнхэр зураас үүсгэнэ.

**Санах зүйл:** `::before` болон `::after` ашиглахдаа `content` property тодорхойлох хэрэгтэй.

## 6. ::placeholder

`::placeholder` нь input болон textarea доторх placeholder текстэд style өгнө.

HTML:

```html
<input type="text" placeholder="Enter your name">
```

CSS:

```css
input::placeholder {
    color: gray;
    font-size: 16px;
    font-style: italic;
}
```

Үр дүн:

- Placeholder саарал өнгөтэй болно.
- Font size 16px болно.
- Текст налуу болно.

## 7. ::selection

`::selection` нь хэрэглэгч mouse-оор текст сонгох үед сонгогдсон хэсгийн өнгийг өөрчилнө.

CSS:

```css
::selection {
    background-color: orange;
    color: white;
}
```

Одоо website дээрх текстийг mouse-оор сонгоход:

- Background orange болно.
- Text white болно.

Үүнийг бүх website дээр ашиглаж болно.

## 8. ::marker

`::marker` нь жагсаалтын bullet болон дугаарын харагдах байдлыг өөрчилнө.

HTML:

```html
<ul>
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
</ul>
```

CSS:

```css
li::marker {
    color: red;
    font-size: 25px;
}
```

Үр дүн:

- Жагсаалтын bullet улаан болно.
- Bullet-ийн хэмжээ томорно.
- Жагсаалтын текст хэвээр үлдэнэ.

## 9. ::file-selector-button

`::file-selector-button` нь file input-ийн файл сонгох товчны style-ийг өөрчилнө.

HTML:

```html
<input type="file">
```

CSS:

```css
input::file-selector-button {
    background-color: blue;
    color: white;
    padding: 10px 20px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}
```

Ингэснээр файл сонгох товч өөрийн хүссэн загвартай болно.

## 10. Бодит жишээ — Styled Blog Article

### HTML

```html
<article class="blog">
    <h1>Learning CSS</h1>

    <p class="intro">
        CSS is an important language for web development.
        It helps us create beautiful and responsive websites.
    </p>

    <p>
        We can use CSS to change colors, layouts, fonts,
        spacing and many other visual properties.
    </p>
</article>
```

### CSS

```css
.blog {
    width: 600px;
    padding: 30px;
    border: 2px solid #ddd;
    border-radius: 10px;
    font-family: Arial, sans-serif;
}

.blog h1::after {
    content: "";
    display: block;
    width: 100px;
    height: 4px;
    background-color: orange;
    margin-top: 10px;
}

.blog .intro::first-letter {
    color: red;
    font-size: 45px;
    font-weight: bold;
}

.blog p::selection {
    background-color: orange;
    color: white;
}
```

Энэ жишээнд:

- Гарчгийн доор улбар шар зураас үүснэ.
- Intro paragraph-ийн эхний үсэг томорно.
- Текст сонгох үед өнгө өөрчлөгдөнө.

## 11. Pseudo Class болон Pseudo Element-ийн ялгаа

| Pseudo Class | Pseudo Element |
|---|---|
| Element-ийн төлөв эсвэл байрлалыг сонгоно | Element-ийн тодорхой хэсгийг сонгоно |
| Нэг `:` ашиглана | Хоёр `::` ашиглана |
| `:hover` | `::before` |
| `:focus` | `::after` |
| `:active` | `::first-letter` |
| `:checked` | `::placeholder` |

Жишээ:

```css
/* Pseudo Class */
button:hover {
    background-color: red;
}

/* Pseudo Element */
p::first-letter {
    color: blue;
}
```

## 12. Практик даалгаврууд

### Дасгал 1 — First Letter

Нэг paragraph үүсгэ.

Шаардлага:

- Эхний үсэг улаан.
- Font size: 50px.
- Font weight: bold.

### Дасгал 2 — First Line

3–4 мөр тексттэй paragraph үүсгэ.

Шаардлага:

- Эхний мөр цэнхэр.
- Font weight: bold.
- Бусад мөр хэвийн.

### Дасгал 3 — Before

`My Skills` гэсэн гарчиг үүсгэ.

Шаардлага:

- Гарчгийн өмнө ⭐ тэмдэг нэм.
- Тэмдгийн өнгийг өөрчлөх боломжийг судал.

### Дасгал 4 — After

`About Me` гэсэн гарчиг үүсгэ.

Шаардлага:

- Гарчгийн дараа тэмдэг нэм.
- Дараа нь гарчгийн доор 100px өргөнтэй зураас үүсгэ.

### Дасгал 5 — Placeholder

Login form үүсгэ.

Шаардлага:

- Username input.
- Password input.
- Placeholder-ийн өнгө саарал.
- Font size: 16px.
- Font style: italic.

### Дасгал 6 — Selection

Өөрийн website дээр текст сонгох үед:

- Background: orange.
- Text color: white.

### Дасгал 7 — Marker

HTML дээр дараах жагсаалтыг үүсгэ:

- HTML
- CSS
- JavaScript
- Python

Шаардлага:

- Bullet-ийн өнгө улаан.
- Bullet-ийн хэмжээ 25px.

### Дасгал 8 — File Input

File input үүсгэ.

Шаардлага:

- Browse товчны background blue.
- Text white.
- Padding 10px 20px.
- Border-radius 5px.

### Дасгал 9 — Blog Article

Өөрийн жижиг Blog Article хий.

Шаардлага:

- Гарчгийн доор `::after` ашиглан зураас үүсгэ.
- Эхний paragraph-ийн эхний үсгийг томруул.
- Текст сонгох үед background өнгө өөрчил.
- Гарчгийн өмнө `::before` ашиглан тэмдэг нэм.

### Дасгал 10 — Mini Website

Өөрийн жижиг website хий.

Шаардлага:

- Navigation bar.
- About section.
- Skills section.
- Blog section.
- Contact form.

Дараах Pseudo Elements-ийг ашигла:

- `::before`
- `::after`
- `::first-letter`
- `::selection`
- `::placeholder`
- `::marker`

## 13. Хичээлийн дүгнэлт

| Pseudo Element | Үүрэг |
|---|---|
| `::first-letter` | Эхний үсгийг сонгоно |
| `::first-line` | Эхний мөрийг сонгоно |
| `::before` | Element-ийн өмнө агуулга нэмнэ |
| `::after` | Element-ийн дараа агуулга нэмнэ |
| `::placeholder` | Placeholder текстийг загварчилна |
| `::selection` | Сонгогдсон текстийг загварчилна |
| `::marker` | Жагсаалтын bullet, дугаарыг загварчилна |
| `::file-selector-button` | File input-ийн товчийг загварчилна |

**Санах зүйл:**

Pseudo Elements нь HTML-ийн үндсэн бүтцийг өөрчлөхгүйгээр CSS ашиглан нэмэлт харагдах элемент болон текст үүсгэх боломж олгодог.

