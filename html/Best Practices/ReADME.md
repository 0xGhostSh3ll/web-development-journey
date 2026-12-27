# HTML — LESSON 12–15

## 📚 Агуулга

- Lesson 12: HTML Attributes
- Lesson 13: Meta Tags & SEO
- Lesson 14: HTML Accessibility
- Lesson 15: HTML Best Practices

---

# LESSON 12 — HTML Attributes

## 1. HTML Attribute гэж юу вэ?

HTML Attribute нь HTML element-д нэмэлт мэдээлэл өгдөг.

Ерөнхий бичиглэл:

```html
<tag attribute="value">Content</tag>
```

Жишээ:

```html
<a href="https://google.com">Google</a>
```

Энд:
- `a` — HTML element
- `href` — attribute
- `https://google.com` — attribute-ийн утга

## 2. id Attribute

`id` нь HTML element-д давтагдашгүй нэр өгдөг.

```html
<h1 id="title">Hello World</h1>
```

CSS дээр:

```css
#title {
    color: red;
}
```

JavaScript дээр:

```javascript
let title = document.getElementById("title");
```

**Санах зүйл:** Нэг HTML хуудсанд ижил `id`-г олон element-д ашиглахгүй.

## 3. class Attribute

`class` нь олон HTML element-д ижил нэр өгөх боломжтой.

```html
<p class="text">Hello</p>
<p class="text">Welcome</p>
<p class="text">HTML</p>
```

CSS дээр:

```css
.text {
    color: blue;
}
```

## 4. Түгээмэл ашиглагддаг Attributes

| Attribute | Үүрэг |
|---|---|
| `id` | Element-д давтагдашгүй нэр өгөх |
| `class` | Element-үүдийг бүлэглэх |
| `href` | Холбоосын хаяг заах |
| `src` | Зураг, видео зэрэг файлын зам заах |
| `alt` | Зургийн тайлбар өгөх |
| `title` | Нэмэлт тайлбар өгөх |
| `target` | Холбоосыг хэрхэн нээхийг заах |
| `style` | Element-д шууд CSS бичих |

## 5. Boolean Attributes

Boolean Attribute нь ихэвчлэн байгаа эсвэл байхгүй гэдгээрээ ажилладаг.

Жишээ:

```html
<input type="text" required>

<button disabled>Click Me</button>

<input type="checkbox" checked>
```

Түгээмэл Boolean Attributes:

- `required`
- `disabled`
- `checked`
- `readonly`
- `multiple`
- `autofocus`

---

# LESSON 13 — Meta Tags & SEO

## 1. Meta Tag гэж юу вэ?

Meta Tag нь веб хуудасны тухай нэмэлт мэдээллийг browser болон search engine-д өгдөг.

Meta Tag-уудыг HTML-ийн `<head>` хэсэгт бичдэг.

Жишээ:

```html
<head>
    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <meta name="description"
          content="My personal website">

    <meta name="author" content="My Name">

    <title>My Website</title>
</head>
```

## 2. Түгээмэл Meta Tags

### Charset

```html
<meta charset="UTF-8">
```

Монгол болон бусад хэлний тэмдэгтүүдийг зөв харуулахад тусална.

### Viewport

```html
<meta name="viewport"
      content="width=device-width, initial-scale=1.0">
```

Веб хуудсыг гар утас, таблет зэрэг төхөөрөмжийн дэлгэцэд тохируулан харуулахад тусална.

### Description

```html
<meta name="description"
      content="HTML суралцаж буй миний веб сайт">
```

Search engine-д веб хуудасны товч тайлбар өгнө.

### Author

```html
<meta name="author" content="My Name">
```

Веб хуудсыг бүтээсэн хүний нэрийг заана.

## 3. SEO гэж юу вэ?

SEO гэдэг нь Search Engine Optimization гэсэн үгийн товчлол.

Энэ нь Google зэрэг хайлтын системд веб хуудсыг илүү ойлгомжтой, олдоцтой болгох үйл ажиллагаа юм.

SEO-д чухал зүйлс:

- Зөв `<title>` ашиглах
- Description бичих
- Зөв heading дараалал ашиглах
- Зургуудад `alt` бичих
- Semantic HTML ашиглах
- Веб хуудсыг хурдан, mobile-friendly байлгах

## 4. Robots Meta Tag

```html
<meta name="robots" content="index, follow">
```

- `index` — хайлтын системд хуудсыг индексжүүлэхийг зөвшөөрнө.
- `noindex` — хуудсыг индексжүүлэхгүй байхыг заана.
- `follow` — хуудсан дээрх холбоосуудыг дагахыг зөвшөөрнө.
- `nofollow` — холбоосуудыг дагахгүй байхыг заана.

**Анхаарах зүйл:** `noindex` нь веб хуудсыг нууцлах хамгаалалт биш. Нууц мэдээлэлтэй хуудсыг хамгаалахын тулд authentication болон backend хамгаалалт шаардлагатай.

## 5. Open Graph

Open Graph нь Facebook, Discord зэрэг платформ дээр веб хуудасны холбоосыг хуваалцах үед гарч ирэх мэдээллийг тохируулахад ашиглагддаг.

```html
<meta property="og:title" content="My Website">

<meta property="og:description"
      content="Welcome to my website">

<meta property="og:image"
      content="images/preview.jpg">

<meta property="og:url"
      content="https://example.com">
```

---

# LESSON 14 — HTML Accessibility

## 1. Accessibility гэж юу вэ?

Accessibility гэдэг нь хөгжлийн бэрхшээлтэй болон өөр өөр хэрэгцээтэй хүмүүс веб сайтыг ашиглах боломжтой байлгахыг хэлнэ.

Жишээ нь:
- Харааны бэрхшээлтэй хүмүүс
- Сонсголын бэрхшээлтэй хүмүүс
- Гар ашиглан вебээр зорчдог хүмүүс
- Screen Reader ашигладаг хүмүүс

## 2. Зурагт alt ашиглах

```html
<img src="cat.jpg" alt="Цонхны дэргэд сууж буй муур">
```

`alt` нь зургийг харж чадахгүй хэрэглэгчдэд зургийн агуулгыг тайлбарлана.

Чимэглэлийн зураг бол:

```html
<img src="decoration.png" alt="">
```

## 3. Form Accessibility

`label` болон `input`-ийг холбох хэрэгтэй.

```html
<form>
    <label for="username">Username:</label>

    <input
        type="text"
        id="username"
        name="username"
        required
    >

    <button type="submit">Submit</button>
</form>
```

Энд:
- `for="username"` нь input-ийн `id="username"`-тай холбогдоно.
- Ингэснээр хэрэглэгч label дээр дарахад тухайн input идэвхжинэ.

## 4. Semantic HTML

Semantic HTML ашиглах нь Accessibility-д чухал.

Жишээ:

```html
<header>
    <h1>My Website</h1>
</header>

<nav>
    <a href="index.html">Home</a>
    <a href="about.html">About</a>
</nav>

<main>
    <section>
        <h2>About Me</h2>
        <p>Welcome to my website.</p>
    </section>
</main>

<footer>
    <p>Copyright 2026</p>
</footer>
```

## 5. Keyboard Navigation

Веб сайтыг зөвхөн гар ашиглан удирдах боломжтой байх хэрэгтэй.

Түгээмэл товчлуурууд:

| Товч | Үүрэг |
|---|---|
| Tab | Дараагийн элемент рүү шилжих |
| Shift + Tab | Өмнөх элемент рүү шилжих |
| Enter | Холбоос нээх, товч ажиллуулах |
| Space | Checkbox сонгох, товч ажиллуулах |
| Arrow Keys | Зарим цэс, сонголт дотор шилжих |

## 6. Link болон Button-ийн ялгаа

`<a>` нь өөр хуудас эсвэл URL руу шилжихэд ашиглагдана.

```html
<a href="about.html">About</a>
```

`<button>` нь ямар нэг үйлдэл хийхэд ашиглагдана.

```html
<button type="button">Click Me</button>
```

## 7. Video Captions

Видео дээр хадмал тайлбар нэмэхдээ `<track>` ашиглаж болно.

```html
<video controls width="500">
    <source src="video.mp4" type="video/mp4">

    <track
        src="subtitles.vtt"
        kind="captions"
        srclang="mn"
        label="Монгол"
        default
    >
</video>
```

## 8. ARIA

ARIA гэдэг нь Accessible Rich Internet Applications гэсэн үгийн товчлол.

Screen Reader зэрэг туслах технологид элементүүдийн зориулалт, төлөвийг ойлгоход тусалдаг.

Жишээ:

```html
<button aria-label="Close menu">
    X
</button>
```

**Санах зүйл:** Боломжтой үед эхлээд зөв Semantic HTML ашигла. Шаардлагагүй ARIA attribute нэмэх хэрэггүй.

---

# LESSON 15 — HTML Best Practices

## 1. HTML-ийн зөв бүтэц ашиглах

HTML файлаа дараах үндсэн бүтцээр эхлүүлнэ.

```html
<!DOCTYPE html>
<html lang="mn">
<head>
    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <title>My Website</title>
</head>

<body>

    <h1>Hello World</h1>

</body>
</html>
```

## 2. Semantic HTML ашиглах

Боломжтой үед зориулалтын HTML element ашиглах хэрэгтэй.

Жишээ:

- `<header>` — толгой хэсэг
- `<nav>` — навигац
- `<main>` — үндсэн агуулга
- `<section>` — агуулгын хэсэг
- `<article>` — бие даасан агуулга
- `<footer>` — хөл хэсэг

## 3. Indentation зөв хийх

Кодоо уншихад хялбар, цэгцтэй бичих хэрэгтэй.

VS Code дээр:

- `Shift + Alt + F` — код форматлах
- `Tab` — кодыг дотогшлуулах
- `Shift + Tab` — кодыг буцааж гаргах

## 4. Class болон ID нэрлэх

Утга учиртай, ойлгомжтой нэр сонгох хэрэгтэй.

Зөв:

```html
<div class="profile-card"></div>

<h1 id="main-title">My Website</h1>
```

Буруу:

```html
<div class="abc"></div>

<h1 id="x1">My Website</h1>
```

Олон үгтэй class болон id нэрэнд `kebab-case` ашиглаж болно.

## 5. HTML, CSS, JavaScript-ийг тусад нь хадгалах

Төслийн файлуудаа цэгцтэй байлгах хэрэгтэй.

Жишээ:

```text
my-website/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── images/
│   └── profile.jpg
│
└── README.md
```

HTML файлд CSS холбоно:

```html
<link rel="stylesheet" href="css/style.css">
```

JavaScript файл холбоно:

```html
<script src="js/script.js" defer></script>
```

## 6. HTML Comments

HTML код дотор тайлбар бичихдээ comment ашиглана.

```html
<!-- This is a comment -->

<h1>My Website</h1>
```

Comment нь browser дээр харагдахгүй.

## 7. HTML Validation

HTML кодоо шалгахын тулд W3C Validator ашиглаж болно.

https://validator.w3.org/

Энэ хэрэгсэл HTML кодын алдаа болон стандарттай холбоотой асуудлыг илрүүлэхэд тусална.

## 8. HTML Best Practices Checklist

- [ ] `<!DOCTYPE html>` ашиглах
- [ ] `<html lang="mn">` тохируулах
- [ ] `<meta charset="UTF-8">` ашиглах
- [ ] Viewport meta tag нэмэх
- [ ] Semantic HTML ашиглах
- [ ] Зөв heading дараалал баримтлах
- [ ] Зурагт `alt` бичих
- [ ] Form-д `label` ашиглах
- [ ] `id`-г давхардуулахгүй байх
- [ ] Class болон ID-д ойлгомжтой нэр өгөх
- [ ] Indentation зөв хийх
- [ ] HTML, CSS, JavaScript файлуудыг тусад нь хадгалах
- [ ] HTML Validator ашиглан шалгах

---

# 🎯 FINAL PROJECT — Personal Portfolio Website

HTML-ийн 15 хичээлээр сурсан зүйлсээ ашиглан өөрийн Portfolio Website бүтээнэ.

## Төслийн зорилго

Өөрийн тухай мэдээлэл, сурч буй технологи, хийсэн төслүүд болон холбоо барих хэсгийг агуулсан веб сайт бүтээх.

Энэ төслийг эхлээд зөвхөн HTML ашиглан хийнэ. Дараа нь CSS ашиглан дизайныг нь сайжруулна.

## Website-д байх шаардлагатай хэсгүүд

### 1. Header
- Өөрийн нэр
- Logo эсвэл зураг
- Navigation menu

### 2. About Me
- Өөрийн зураг
- Өөрийн тухай мэдээлэл
- Юу сурч байгаа тухай

### 3. My Skills
Дараах технологиудыг жагсаах:

- HTML
- CSS
- JavaScript
- Python
- C

### 4. My Projects
Өөрийн хийсэн төслүүдийг харуулах.

- Төслийн нэр
- Төслийн тайлбар
- Төслийн зураг
- GitHub холбоос

### 5. Favorite Media
- YouTube видео оруулах
- Google Maps оруулах

### 6. Contact Me
Form үүсгэх:

- Username
- Email
- Message
- Submit button

### 7. Footer
- Copyright
- Social media links
- GitHub холбоос

## Final Project Checklist

- [ ] HTML-ийн зөв бүтэц ашигласан
- [ ] Heading болон Paragraph ашигласан
- [ ] Links ашигласан
- [ ] Images ашигласан
- [ ] Text Formatting ашигласан
- [ ] Lists ашигласан
- [ ] Tables ашигласан
- [ ] Forms ашигласан
- [ ] Semantic HTML ашигласан
- [ ] Audio эсвэл Video ашигласан
- [ ] Iframe ашигласан
- [ ] Attributes зөв ашигласан
- [ ] Meta Tags нэмсэн
- [ ] Accessibility шаардлагуудыг хангасан
- [ ] Best Practices баримталсан

