# CSS — LESSON 1
## Introduction to CSS (CSS гэж юу вэ?)

### 1. CSS гэж юу вэ?

CSS гэдэг нь **Cascading Style Sheets** гэсэн үгийн товчлол.

CSS нь HTML дээр бичсэн веб хуудсыг гоё харагдуулах, загварчлах зориулалттай хэл юм.

CSS ашиглан:
- Текстийн өнгө өөрчлөх
- Үсгийн хэмжээ өөрчлөх
- Арын өнгө өөрчлөх
- Элементийн хэмжээ тохируулах
- Элементүүдийн байрлалыг өөрчлөх
- Веб сайтын дизайныг бүтээх боломжтой.

### 2. HTML, CSS, JavaScript-ийн ялгаа

| Technology | Үүрэг |
|---|---|
| HTML | Веб хуудасны бүтэц |
| CSS | Веб хуудасны загвар, дизайн |
| JavaScript | Веб хуудсанд үйлдэл, хөдөлгөөн оруулах |

### 3. CSS бичих 3 арга

#### 3.1 Inline CSS

HTML tag дотор `style` attribute ашиглан CSS бичнэ.

```html
<h1 style="color: red;">Hello World</h1>
```

- `style` — CSS бичих attribute.
- `color` — Текстийн өнгө.
- `red` — Улаан өнгө.

#### 3.2 Internal CSS

HTML файлын `<head>` хэсэгт `<style>` tag ашиглан CSS бичнэ.

```html
<!DOCTYPE html>
<html>
<head>
    <title>My Website</title>

    <style>
        h1 {
            color: red;
        }
    </style>

</head>
<body>

    <h1>Hello World</h1>

</body>
</html>
```

#### 3.3 External CSS

CSS кодоо тусдаа `.css` файлд бичнэ.

Файлын бүтэц:

```text
my-website/
│
├── index.html
└── style.css
```

**index.html**

```html
<!DOCTYPE html>
<html>
<head>
    <title>My Website</title>

    <link rel="stylesheet" href="style.css">

</head>
<body>

    <h1>Hello World</h1>
    <p>Welcome to my website</p>

</body>
</html>
```

**style.css**

```css
h1 {
    color: red;
}

p {
    color: blue;
}
```

`<link rel="stylesheet" href="style.css">`

Энэ код нь HTML болон CSS файлыг хооронд нь холбоно.

- `rel="stylesheet"` — Холбож байгаа файл CSS stylesheet гэдгийг заана.
- `href="style.css"` — CSS файлын замыг заана.

### 4. CSS-ийн үндсэн бичиглэл

CSS дараах бүтэцтэй байдаг.

```css
selector {
    property: value;
}
```

Жишээ:

```css
h1 {
    color: red;
}
```

| Хэсэг | Үүрэг |
|---|---|
| `h1` | Selector — HTML элементийг сонгоно |
| `color` | Property — Өөрчлөх шинж чанар |
| `red` | Value — Өгөх утга |
| `{ }` | CSS дүрмийн хүрээ |
| `;` | Дүрмийн төгсгөл |

### 5. Текстийн өнгө өөрчлөх — color

`color` property ашиглан текстийн өнгийг өөрчилнө.

```css
h1 {
    color: red;
}

p {
    color: blue;
}

h2 {
    color: green;
}
```

Өнгийг нэрээр болон HEX, RGB утгаар бичиж болно.

```css
h1 {
    color: red;
}

h2 {
    color: #00ff00;
}

p {
    color: rgb(255, 0, 0);
}
```

### 6. Үсгийн хэмжээ өөрчлөх — font-size

`font-size` property ашиглан текстийн хэмжээг өөрчилнө.

```css
h1 {
    font-size: 40px;
}

p {
    font-size: 20px;
}
```

- `px` — Pixel гэсэн үг.
- Тоо ихсэх тусам текст томорно.
- Тоо багасах тусам текст жижиг болно.

### 7. Арын өнгө өөрчлөх — background-color

`background-color` property ашиглан элементийн арын өнгийг өөрчилнө.

Бүх веб хуудасны арын өнгийг өөрчлөх:

```css
body {
    background-color: lightblue;
}
```

Зөвхөн нэг элементийн арын өнгийг өөрчлөх:

```css
h1 {
    background-color: yellow;
}
```

---

# PRACTICE — LESSON 1

## Assignment 1: My First Website

### HTML код

Дараах HTML элементүүдийг үүсгэ.

```html
<h1>My First Website</h1>

<h2>About Me</h2>

<p>My name is Student.</p>

<button>Click Me</button>
```

### CSS код

Дараах шаардлагуудыг биелүүл.

1. `h1`-ийг улаан өнгөтэй болго.
2. `h1`-ийн хэмжээг `40px` болго.
3. `h2`-ийг ногоон өнгөтэй болго.
4. `p`-ийг цэнхэр өнгөтэй болго.
5. `body`-ийн арын өнгийг саарал болго.

### Assignment 2: CSS холбох

1. `index.html` файл үүсгэ.
2. `style.css` файл үүсгэ.
3. External CSS ашиглан хоёр файлыг холбо.
4. CSS кодоо зөвхөн `style.css` файлд бич.

