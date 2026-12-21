# CSS — LESSON 3
## Colors & Backgrounds (Өнгө болон арын өнгө)

---

# 1. CSS Colors гэж юу вэ?

CSS дээр өнгө ашиглан HTML элементүүдийн харагдах байдлыг өөрчилдөг.

CSS Colors ашиглан:

- Текстийн өнгө өөрчлөх.
- Элементийн арын өнгө өөрчлөх.
- Хүрээний өнгө өөрчлөх.
- Веб сайтын өнгөний загвар гаргах.
- Background зурагтай ажиллах боломжтой.

CSS дээр өнгө тодорхойлох үндсэн 4 арга байдаг:

1. Color Names
2. HEX
3. RGB
4. RGBA

---

# 2. Color Names

Өнгөний нэрийг шууд бичиж ашиглана.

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

Түгээмэл өнгөнүүд:

| Color | Өнгө |
|---|---|
| red | Улаан |
| blue | Цэнхэр |
| green | Ногоон |
| yellow | Шар |
| black | Хар |
| white | Цагаан |
| purple | Нил ягаан |
| orange | Улбар шар |
| gray | Саарал |
| pink | Ягаан |
| brown | Бор |
| lightblue | Цайвар цэнхэр |
| azure | Цайвар хөх |
| gold | Алтан шар |

---

# 3. HEX Color

HEX гэдэг нь өнгийг 16-тын тооллын системээр илэрхийлэх арга юм.

HEX өнгө `#` тэмдгээр эхэлдэг.

Жишээ:

```css
h1 {
    color: #ff0000;
}

p {
    color: #0000ff;
}

h2 {
    color: #00ff00;
}
```

HEX өнгөний бүтэц:

```text
#RRGGBB
```

| Хэсэг | Утга |
|---|---|
| RR | Red буюу улаан |
| GG | Green буюу ногоон |
| BB | Blue буюу цэнхэр |

Жишээ:

| HEX | Өнгө |
|---|---|
| #ff0000 | Улаан |
| #00ff00 | Ногоон |
| #0000ff | Цэнхэр |
| #000000 | Хар |
| #ffffff | Цагаан |
| #ffff00 | Шар |

HEX-ийн утга `00`-оос `ff` хүртэл байна.

---

# 4. RGB Color

RGB гэдэг нь:

- R → Red
- G → Green
- B → Blue

гэсэн үг.

RGB ашиглан өнгө үүсгэнэ.

```css
h1 {
    color: rgb(255, 0, 0);
}

p {
    color: rgb(0, 0, 255);
}

h2 {
    color: rgb(0, 255, 0);
}
```

RGB-ийн утгууд 0-оос 255 хүртэл байна.

| RGB | Өнгө |
|---|---|
| rgb(255, 0, 0) | Улаан |
| rgb(0, 255, 0) | Ногоон |
| rgb(0, 0, 255) | Цэнхэр |
| rgb(0, 0, 0) | Хар |
| rgb(255, 255, 255) | Цагаан |

---

# 5. RGBA Color

RGBA нь RGB-тэй адил боловч Alpha буюу тунгалаг байдлыг тохируулдаг.

```css
h1 {
    color: rgba(255, 0, 0, 0.5);
}
```

Энд:

- 255 → Red
- 0 → Green
- 0 → Blue
- 0.5 → 50% тунгалаг байдал

Alpha утгууд:

| Alpha | Үүрэг |
|---|---|
| 0 | Бүрэн тунгалаг |
| 0.5 | 50% тунгалаг |
| 1 | Бүрэн тод |

---

# 6. Background Properties

Background гэдэг нь HTML элементийн арын хэсгийг хэлнэ.

CSS ашиглан арын өнгө болон зураг тохируулж болно.

## 6.1 background-color

Элементийн арын өнгийг өөрчилнө.

```css
body {
    background-color: lightblue;
}

h1 {
    background-color: yellow;
}
```

## 6.2 background-image

Элементийн арын хэсэгт зураг оруулна.

```css
body {
    background-image: url("background.jpg");
}
```

Энд:

- `background-image` → Арын зураг тохируулах property.
- `url()` → Зургийн замыг заана.
- `background.jpg` → Ашиглах зургийн файл.

Файлын бүтэц:

```text
my-website/
│
├── index.html
├── style.css
│
└── images/
    └── background.jpg
```

CSS:

```css
body {
    background-image: url("images/background.jpg");
}
```

**Анхаарах зүйл:** Зургийн замыг CSS файлын байрлалаас тооцож бичнэ.

---

## 6.3 background-repeat

Арын зургийг давтах эсэхийг тохируулна.

```css
body {
    background-image: url("images/background.jpg");
    background-repeat: no-repeat;
}
```

Утгууд:

| Value | Үүрэг |
|---|---|
| repeat | Зургийг давтана |
| no-repeat | Зургийг давтахгүй |
| repeat-x | Хэвтээ чиглэлд давтана |
| repeat-y | Босоо чиглэлд давтана |

Жишээ:

```css
body {
    background-image: url("images/pattern.jpg");
    background-repeat: repeat;
}
```

---

## 6.4 background-size

Арын зургийн хэмжээг тохируулна.

```css
body {
    background-image: url("images/background.jpg");
    background-size: cover;
}
```

Түгээмэл утгууд:

| Value | Үүрэг |
|---|---|
| cover | Элементийн арын хэсгийг бүхэлд нь дүүргэнэ |
| contain | Зургийг бүхэлд нь багтаана |
| auto | Зургийн анхны хэмжээг хадгална |
| 100% 100% | Өргөн болон өндрийг элементийн хэмжээнд тааруулна |

**Анхаарах зүйл:**

`cover` ашиглахад зургийн зарим хэсэг тайрагдаж болно.

`contain` ашиглахад зураг бүхэлдээ харагдах боловч хоосон зай үлдэж болно.

---

## 6.5 background-position

Арын зургийн байрлалыг тохируулна.

```css
body {
    background-image: url("images/background.jpg");
    background-position: center;
}
```

Түгээмэл утгууд:

- center
- top
- bottom
- left
- right
- top left
- top right
- bottom left
- bottom right

Жишээ:

```css
body {
    background-image: url("images/background.jpg");
    background-position: center top;
}
```

---

## 6.6 background-attachment

Арын зураг хуудсыг гүйлгэхэд хэрхэн хөдөлж байгааг тохируулна.

```css
body {
    background-image: url("images/background.jpg");
    background-attachment: fixed;
}
```

Утгууд:

| Value | Үүрэг |
|---|---|
| scroll | Хуудастай хамт гүйлгэнэ |
| fixed | Дэлгэцтэй харьцуулахад тогтмол байрлана |

---

# 7. Background Shorthand

Олон background property-г нэг мөрөнд бичиж болно.

```css
body {
    background: lightblue url("images/background.jpg") no-repeat center / cover;
}
```

Энэ нь дараах тохиргоонуудыг нэгтгэсэн хэлбэр юм:

- Background color
- Background image
- Background repeat
- Background position
- Background size

Эхлээд property бүрийг тус тусад нь бичиж сур.

---

# 8. HTML img болон CSS Background Image-ийн ялгаа

Энэ хоёрын ялгааг сайн ойлгох хэрэгтэй.

### HTML img

```html
<img src="images/cat.jpg" alt="Cat">
```

`img` нь веб хуудсанд бодит зураг оруулахад ашиглагдана.

Жишээ:

- Бүтээгдэхүүний зураг.
- Хүний зураг.
- Амьтны зураг.
- Галерейн зураг.

### CSS Background Image

```css
body {
    background-image: url("images/background.jpg");
}
```

Background image нь элементийн арын хэсэгт зураг оруулахад ашиглагдана.

Жишээ:

- Веб сайтын арын зураг.
- Banner-ийн background.
- Нүүр хуудасны арын зураг.
- Чимэглэлийн зураг.

---

# PRACTICE — LESSON 3

## Assignment 1 — Color Names

HTML:

```html
<h1>My Website</h1>

<h2>Welcome</h2>

<p>Learning CSS is fun!</p>

<p>I love programming.</p>
```

CSS ашиглан:

1. h1-ийг purple болго.
2. h2-ийг orange болго.
3. Эхний p-г blue болго.
4. Хоёр дахь p-г green болго.

---

## Assignment 2 — HEX Colors

Дараах HEX өнгүүдийг ашигла:

1. h1 → #ff0000
2. h2 → #00ff00
3. p → #0000ff
4. body → #f0f0f0

---

## Assignment 3 — RGB Colors

Дараах өнгүүдийг RGB ашиглан үүсгэ:

1. Улаан
2. Ногоон
3. Цэнхэр
4. Хар
5. Цагаан

---

# IMAGE PRACTICE — ЗУРАГТАЙ ХОЛБООТОЙ ДАСГАЛУУД

## Assignment 4 — HTML img ашиглан зураг оруулах

1. HTML файлдаа 3 зураг оруул.
2. Зурагнуудаа өөрийн `images` folder дотор хадгал.
3. Зураг бүрд `alt` attribute ашигла.
4. Зургуудын хооронд текст оруул.

Жишээ:

```html
<h1>My Favorite Images</h1>

<img src="images/cat.jpg" alt="Cat">

<p>This is a cat.</p>

<img src="images/dog.jpg" alt="Dog">

<p>This is a dog.</p>

<img src="images/nature.jpg" alt="Nature">
```

## Assignment 5 — Зургийн хэмжээ өөрчлөх

3 зураг оруулж дараах хэмжээг тохируул:

1. Эхний зураг: 200px өргөн.
2. Хоёр дахь зураг: 300px өргөн.
3. Гурав дахь зураг: 400px өргөн.

CSS ашигла.

## Assignment 6 — Зургийг голд байрлуулах

1. HTML дээр нэг зураг оруул.
2. CSS ашиглан зургийг голд байрлуул.
3. Зургийн өргөнийг 400px болго.

Hint:

```css
img {
    display: block;
    margin: auto;
}
```

## Assignment 7 — Зургуудыг зэрэгцүүлэх

1. 3 зураг оруул.
2. Зургуудыг нэг мөрөнд байрлуул.
3. Зургийн хооронд 20px зай гарга.

Hint:

```css
.container {
    display: flex;
    gap: 20px;
}
```

## Assignment 8 — Background Image

1. Веб хуудсандаа background зураг оруул.
2. Зургаа `images` folder дотор хадгал.
3. CSS ашиглан background image тохируул.

## Assignment 9 — Background Repeat

Нэг background зураг ашиглан дараах 4 туршилтыг хий:

1. repeat
2. no-repeat
3. repeat-x
4. repeat-y

Туршилт бүрийн үр дүнг ажигла.

## Assignment 10 — Background Size

Нэг background зураг ашиглан дараах 3 утгыг турш:

1. cover
2. contain
3. auto

Тэдгээрийн ялгааг ажиглаж README дээрээ тайлбарла.

## Assignment 11 — Background Position

Background зураг ашиглан дараах байрлалуудыг турш:

1. center
2. top
3. bottom
4. left
5. right
6. top left
7. top right
8. bottom left
9. bottom right

## Assignment 12 — Background Attachment

1. Background image оруул.
2. background-attachment: scroll ашигла.
3. background-attachment: fixed ашигла.
4. Веб хуудсаа доош гүйлгэж ялгааг ажигла.

---

# ADVANCED IMAGE PRACTICE

## Assignment 13 — Image Gallery

Өөрийн зурагны галерей хий.

Шаардлага:

1. HTML дээр 6 зураг оруул.
2. Зураг бүрд alt attribute ашигла.
3. Зургуудыг 3 баганаар байрлуул.
4. Зургийн хэмжээ ижил байх ёстой.
5. Зургуудын хооронд 15px зай гарга.
6. Веб хуудсанд гарчиг оруул.

## Assignment 14 — Nature Website

Байгалийн зураг ашиглан жижиг веб хуудас хий.

Шаардлага:

1. Background image ашигла.
2. Background size cover болго.
3. Background repeat no-repeat болго.
4. Background position center болго.
5. h1 гарчиг оруул.
6. p текст оруул.
7. Гарчиг болон текстийн өнгийг тохируул.

## Assignment 15 — Travel Website

Аяллын веб сайтын нүүр хэсгийг бүтээ.

Шаардлага:

1. Том background зураг ашигла.
2. Гарчиг: "Explore The World".
3. Тайлбар текст оруул.
4. Зураг дэлгэцийн арын хэсгийг дүүргэх ёстой.
5. Текстийг цагаан өнгөтэй болго.
6. Background position тохируул.

## Assignment 16 — Food Website

Хоолны веб хуудас хий.

Шаардлага:

1. Хоолны 4 зураг оруул.
2. Зураг бүрийн доор хоолны нэр бич.
3. Background color ашигла.
4. Зураг бүрийн хэмжээг тохируул.
5. Зургуудыг зэрэгцүүлэн байрлуул.

