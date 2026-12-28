# CSS — LESSON 25
## Media Queries (Responsive Design)

## 1. Responsive Design гэж юу вэ?

Responsive Design гэдэг нь вебсайтын харагдах байдал дэлгэцийн хэмжээнээс хамаарч автоматаар өөрчлөгдөхийг хэлнэ.

Жишээ нь:

**Computer:**
- Navbar нэг мөрөнд байна.
- 3 Card зэрэгцэж харагдана.
- Зураг том хэмжээтэй байна.

**Tablet:**
- Card-уудын байрлал өөрчлөгдөнө.
- Текст болон зурагны хэмжээ багасна.

**Mobile:**
- Navbar босоо байрлалтай болно.
- Card-ууд нэг нэгээрээ харагдана.
- Зураг дэлгэцэндээ таарна.

Responsive Design нь вебсайтыг бүх төрлийн төхөөрөмж дээр зөв харагдуулахад ашиглагддаг.

---

## 2. Media Query гэж юу вэ?

Media Query гэдэг нь дэлгэцийн хэмжээ болон төхөөрөмжийн нөхцөлөөс хамаарч CSS өөрчлөх боломж юм.

Бичих хэлбэр:

```css
@media (max-width: 768px) {
    h1 {
        color: red;
    }
}
```

Энд:

- `@media` — Media Query эхлүүлнэ.
- `max-width: 768px` — дэлгэцийн өргөн 768px буюу түүнээс бага үед.
- `h1` — сонгосон элемент.
- `color: red` — тухайн нөхцөл биелсэн үед хэрэгжих CSS.

Өөрөөр хэлбэл дэлгэцийн өргөн 768px эсвэл түүнээс бага бол `h1` улаан болно.

---

## 3. max-width ба min-width

### max-width

Тухайн хэмжээнээс бага буюу тэнцүү үед CSS ажиллана.

```css
@media (max-width: 600px) {
    body {
        background-color: lightblue;
    }
}
```

600px болон түүнээс бага дэлгэц дээр background цэнхэр болно.

### min-width

Тухайн хэмжээнээс их буюу тэнцүү үед CSS ажиллана.

```css
@media (min-width: 768px) {
    body {
        background-color: lightgreen;
    }
}
```

768px болон түүнээс том дэлгэц дээр background ногоон болно.

| Media Query | Үүрэг |
|---|---|
| `max-width` | Тухайн хэмжээнээс бага буюу тэнцүү |
| `min-width` | Тухайн хэмжээнээс их буюу тэнцүү |

---

## 4. Гар утасны дэлгэцэд тохируулах

Компьютер дээр 3 Card зэрэгцүүлж харуулъя.

### HTML

```html
<div class="container">
    <div class="card">Card 1</div>
    <div class="card">Card 2</div>
    <div class="card">Card 3</div>
</div>
```

### CSS

```css
.container {
    display: flex;
    gap: 20px;
}

.card {
    background-color: lightblue;
    padding: 30px;
    flex: 1;
}
```

Одоо гар утасны дэлгэц дээр Card-уудыг босоо болгоё.

```css
@media (max-width: 600px) {
    .container {
        flex-direction: column;
    }
}
```

Үр дүн:

- Computer дээр Card-ууд зэрэгцэнэ.
- 600px болон түүнээс бага дэлгэц дээр Card-ууд босоо байрлана.

---

## 5. Tablet болон Mobile тохиргоо

Нэг вебсайтад хэд хэдэн Media Query ашиглаж болно.

```css
/* Computer */
.container {
    display: flex;
    gap: 20px;
}

.card {
    flex: 1;
}

/* Tablet */
@media (max-width: 900px) {
    .card {
        flex: 1 1 45%;
    }
}

/* Mobile */
@media (max-width: 600px) {
    .container {
        flex-direction: column;
    }
}
```

Энд:

- 900px-ээс бага үед Card-ууд хоёр баганад багтах боломжтой.
- 600px-ээс бага үед Card-ууд босоо байрлана.

---

## 6. Mobile First гэж юу вэ?

Mobile First гэдэг нь эхлээд гар утасны дэлгэцэд зориулж CSS бичээд, дараа нь том дэлгэцэд тохируулах арга юм.

Жишээ:

```css
/* Mobile First */
.container {
    display: flex;
    flex-direction: column;
}

/* Tablet болон Computer */
@media (min-width: 768px) {
    .container {
        flex-direction: row;
    }
}
```

Энэ тохиолдолд:

- Анхдагч байдлаар Card-ууд босоо байна.
- 768px болон түүнээс том дэлгэц дээр зэрэгцэнэ.

Mobile First нь орчин үеийн Responsive Design-д өргөн ашиглагддаг арга юм.

---

## 7. HTML дээр viewport тохируулах

Responsive Design хийхдээ HTML-ийн `<head>` дотор дараах кодыг бичнэ.

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

Энэ кодын үүрэг:

- `width=device-width` — вебсайтын өргөнийг төхөөрөмжийн дэлгэцийн өргөнтэй тааруулна.
- `initial-scale=1.0` — эхний томруулалтын хэмжээг 100% болгоно.

Энэ тохиргоог мартвал гар утсан дээр вебсайт буруу хэмжээтэй харагдаж болно.

---

## 8. Responsive Image

Зураг дэлгэцийн хэмжээнээс хамаарч хэт томрохгүй байлгахын тулд:

```css
img {
    max-width: 100%;
    height: auto;
}
```

- `max-width: 100%` — зураг эцэг элементийн өргөнөөс хэтрэхгүй.
- `height: auto` — зургийн харьцааг хадгалж өндрийг автоматаар тохируулна.

---

# PRACTICE — ДАСГАЛУУД

## Дасгал 1 — Background өөрчлөх

Дэлгэцийн хэмжээнээс хамаарч background өнгийг өөрчил.

- Computer: white
- Tablet: lightblue
- Mobile: lightgreen

## Дасгал 2 — Text Responsive

`h1` гарчгийн хэмжээг дэлгэцийн хэмжээнээс хамаарч өөрчил.

- Computer: 40px
- Tablet: 30px
- Mobile: 22px

## Дасгал 3 — Card Responsive

3 Card үүсгэ.

- Computer: 3 Card зэрэгцээ.
- Tablet: 2 Card нэг мөрөнд багтах боломжтой.
- Mobile: 1 Card нэг мөрөнд.

## Дасгал 4 — Image Responsive

Зураг дэлгэцийн хэмжээнээс хамаарч хэт томрохгүй, дэлгэцэндээ багтаж харагддаг болго.

Дараах CSS-ийг ашигла:

```css
img {
    max-width: 100%;
    height: auto;
}
```

## Дасгал 5 — Responsive Navbar

Navbar үүсгэ.

- Computer: Logo зүүн талд, Menu баруун талд.
- Mobile: Logo дээр, Menu доор байрлана.

## Дасгал 6 — Responsive Profile Card

Profile Card үүсгэ.

Шаардлага:

- Profile зураг.
- Нэр.
- Мэргэжил.
- Тайлбар.
- Contact Button.

Computer болон Mobile дээр өөр өөр байрлалтай болго.

## Дасгал 7 — Mini Responsive Website

Дараах бүтэцтэй вебсайт хий:

1. Navbar
2. Hero Section
3. About Section
4. 3 ширхэг Card
5. Contact Section
6. Footer

Бүх хэсгийг Computer, Tablet, Mobile дэлгэцэд тохируул.

---

# LESSON 25 — ДҮГНЭЛТ

| CSS | Үүрэг |
|---|---|
| `@media` | Media Query эхлүүлнэ |
| `max-width` | Тухайн өргөнөөс бага буюу тэнцүү |
| `min-width` | Тухайн өргөнөөс их буюу тэнцүү |
| `flex-direction` | Элементүүдийн чиглэлийг өөрчилнө |
| `max-width: 100%` | Элементийн өргөнийг эцэг элементийн өргөнөөс хэтрүүлэхгүй |
| `Mobile First` | Эхлээд Mobile-д зориулж CSS бичих арга |
| `viewport` | Вебсайтын харагдах өргөнийг төхөөрөмжид тохируулна |

