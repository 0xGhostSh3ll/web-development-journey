# HTML — LESSON 9
## Semantic HTML — Утга агуулгатай HTML

---

## 1. Semantic HTML гэж юу вэ?

Semantic HTML гэдэг нь HTML tag-уудыг тухайн агуулгынхаа утга, зориулалтад тохируулан ашиглахыг хэлнэ.

Жишээ нь:

Энгийн HTML:

```html
<div>
    <h1>My Website</h1>
</div>

<div>
    <a href="#">Home</a>
    <a href="#">About</a>
</div>
```

Semantic HTML:

```html
<header>
    <h1>My Website</h1>
</header>

<nav>
    <a href="#">Home</a>
    <a href="#">About</a>
</nav>
```

Semantic HTML ашигласнаар кодын бүтэц илүү ойлгомжтой болно.

---

## 2. `<header>` tag

`<header>` нь вебсайт эсвэл тодорхой хэсгийн толгой хэсгийг тодорхойлдог.

Ихэвчлэн:
- Website Logo
- Website Name
- Introduction
- Navigation

зэрэг мэдээллийг агуулдаг.

### Жишээ:

```html
<header>
    <h1>My Website</h1>
    <p>Welcome to my website!</p>
</header>
```

---

## 3. `<nav>` tag

`<nav>` нь вебсайтын Navigation буюу цэсний хэсгийг тодорхойлдог.

### Жишээ:

```html
<nav>
    <a href="index.html">Home</a>
    <a href="about.html">About</a>
    <a href="contact.html">Contact</a>
</nav>
```

---

## 4. `<main>` tag

`<main>` нь веб хуудасны үндсэн агуулгыг тодорхойлдог.

Нэг веб хуудсанд ерөнхийдөө нэг л `<main>` элемент ашиглана.

### Жишээ:

```html
<main>
    <h1>About Me</h1>
    <p>My name is Bat.</p>
    <p>I am learning HTML.</p>
</main>
```

---

## 5. `<section>` tag

`<section>` нь веб хуудасны агуулгыг сэдэвчилсэн хэсгүүдэд хуваадаг.

### Жишээ:

```html
<main>

    <section>
        <h2>About Me</h2>
        <p>My name is Bat.</p>
    </section>

    <section>
        <h2>My Skills</h2>
        <p>HTML, CSS, JavaScript</p>
    </section>

</main>
```

---

## 6. `<article>` tag

`<article>` нь бие даасан, тусдаа ойлгогдох боломжтой агуулгыг тодорхойлдог.

Жишээ:
- Blog Post
- News Article
- Forum Post
- Product Review

### Жишээ:

```html
<article>
    <h2>HTML Learning</h2>

    <p>
        HTML бол веб хуудасны бүтцийг үүсгэдэг хэл юм.
    </p>
</article>
```

---

## 7. `<aside>` tag

`<aside>` нь үндсэн агуулгатай холбоотой нэмэлт мэдээллийг тодорхойлдог.

Жишээ:
- Sidebar
- Related Articles
- Additional Information
- Advertisement

### Жишээ:

```html
<aside>
    <h3>Related Articles</h3>

    <ul>
        <li>Learn CSS</li>
        <li>Learn JavaScript</li>
        <li>Learn Python</li>
    </ul>
</aside>
```

---

## 8. `<footer>` tag

`<footer>` нь вебсайт эсвэл тодорхой хэсгийн төгсгөлийн мэдээллийг агуулдаг.

Ихэвчлэн:
- Copyright
- Contact Information
- Social Media Links
- Privacy Policy

зэрэг мэдээлэл байрладаг.

### Жишээ:

```html
<footer>
    <p>Copyright © 2026 My Website</p>
    <a href="contact.html">Contact Us</a>
</footer>
```

---

## 9. Semantic HTML болон `<div>`-ийн ялгаа

| Tag | Үүрэг |
|---|---|
| `<div>` | Ерөнхий зориулалтын контейнер |
| `<header>` | Толгой хэсэг |
| `<nav>` | Цэсний хэсэг |
| `<main>` | Үндсэн агуулга |
| `<section>` | Сэдэвчилсэн хэсэг |
| `<article>` | Бие даасан агуулга |
| `<aside>` | Нэмэлт мэдээлэл |
| `<footer>` | Төгсгөлийн хэсэг |

---

## 10. Бүрэн Semantic HTML жишээ

```html
<!DOCTYPE html>
<html lang="mn">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>My Website</title>
</head>

<body>

    <header>
        <h1>My Website</h1>
        <p>Welcome to my website!</p>
    </header>

    <nav>
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
    </nav>

    <main>

        <section>
            <h2>About Me</h2>
            <p>My name is Bat.</p>
        </section>

        <section>
            <h2>My Skills</h2>
            <p>HTML, CSS, JavaScript</p>
        </section>

        <article>
            <h2>My First Blog</h2>
            <p>I am learning HTML Semantic Elements.</p>
        </article>

        <aside>
            <h3>Related Links</h3>
            <a href="#">Learn CSS</a>
        </aside>

    </main>

    <footer>
        <p>Copyright © 2026</p>
    </footer>

</body>
</html>
```

---

# 11. Өнөөдрийн даалгаврууд

### Даалгавар 1 — Personal Website

Өөрийн тухай веб хуудас бүтээ.

Заавал ашиглах tag:
- `<header>`
- `<nav>`
- `<main>`
- `<section>`
- `<footer>`

Агуулга:
- Өөрийн нэр
- Өөрийн тухай мэдээлэл
- Сурч байгаа програмчлалын хэлүүд
- Холбоо барих хэсэг

### Даалгавар 2 — Blog Website

Жижиг Blog Website бүтээ.

Шаардлага:
- `<header>` — Blog-ийн нэр
- `<nav>` — Цэс
- `<main>` — Үндсэн хэсэг
- `<article>` — Blog нийтлэл
- `<aside>` — Нэмэлт мэдээлэл
- `<footer>` — Copyright

### Даалгавар 3 — Semantic HTML Challenge

Дараах кодыг Semantic HTML ашиглан өөрчил.

```html
<div>
    <h1>My Website</h1>
</div>

<div>
    <a href="#">Home</a>
    <a href="#">About</a>
</div>

<div>
    <h2>My Skills</h2>
    <p>HTML, CSS, JavaScript</p>
</div>

<div>
    Copyright 2026
</div>
```

---

# 12. Өөрийгөө шалгах асуултууд

1. Semantic HTML гэж юу вэ?
2. `<header>` ямар үүрэгтэй вэ?
3. `<nav>` ямар зориулалттай вэ?
4. `<main>` болон `<section>` хоёрын ялгаа юу вэ?
5. `<article>` ямар үед ашигладаг вэ?
6. `<aside>` ямар үүрэгтэй вэ?
7. `<footer>` ямар мэдээлэл агуулдаг вэ?
8. Semantic HTML ашиглахын давуу тал юу вэ?

