# CSS — LESSON 6
## Borders & Border Radius

### 🎯 Хичээлийн зорилго

Энэ хичээлээр CSS-ийн `border` болон `border-radius` property-уудыг сурна.

Хичээлийн дараа:

- `border` гэж юу болохыг ойлгоно.
- Хүрээний өнгө, зузаан, төрлийг тохируулж сурна.
- `border-radius` ашиглан буланг дугуйруулж чадна.
- Элементийн зөвхөн нэг талд border хийж чадна.
- Дугуй дүрс үүсгэж сурна.
- Зураг болон logo-г дугуй хүрээн дотор байрлуулж чадна.
- Card болон Button-ийн хүрээг өөрөө загварчилж чадна.

---

# 1. Border гэж юу вэ?

`border` гэдэг нь HTML элементийн гадуур хүрээ үүсгэдэг CSS property юм.

### HTML:

```html
<div class="box">
    Hello World
</div>
```

### CSS:

```css
.box {
    width: 300px;
    padding: 20px;
    background-color: lightblue;

    border: 3px solid black;
}
```

### Тайлбар:

- `width: 300px` — элементийн өргөн.
- `padding: 20px` — элементийн доторх зай.
- `background-color: lightblue` — дэвсгэр өнгө.
- `border: 3px solid black` — хар өнгийн, 3px зузаантай хүрээ.

Үр дүнд нь box-ийн гадуур хар хүрээ үүснэ.

---

# 2. Border-ийн төрлүүд

CSS-д border-ийн хэд хэдэн төрөл байдаг.

```css
.box1 {
    border: 3px solid red;
}

.box2 {
    border: 3px dashed blue;
}

.box3 {
    border: 3px dotted green;
}

.box4 {
    border: 5px double purple;
}
```

### Border Style-ийн төрлүүд

| Value | Үүрэг |
|---|---|
| `solid` | Үргэлжилсэн хүрээ |
| `dashed` | Тасархай хүрээ |
| `dotted` | Цэгэн хүрээ |
| `double` | Давхар хүрээ |
| `none` | Хүрээгүй |
| `groove` | Ховилтой мэт 3D хүрээ |
| `ridge` | Товойсон мэт 3D хүрээ |
| `inset` | Дотогш хонхойсон мэт хүрээ |
| `outset` | Гадагш товойсон мэт хүрээ |

---

# 3. Border-ийн үндсэн Property-ууд

Border-ийг гурван үндсэн property ашиглан тохируулж болно.

## 3.1 border-width

Хүрээний зузааныг тохируулна.

```css
.box {
    border-width: 5px;
}
```

## 3.2 border-style

Хүрээний төрлийг тохируулна.

```css
.box {
    border-style: solid;
}
```

## 3.3 border-color

Хүрээний өнгийг тохируулна.

```css
.box {
    border-color: red;
}
```

### Гурвууланг нь хамтад нь ашиглах:

```css
.box {
    border-width: 5px;
    border-style: solid;
    border-color: red;
}
```

---

# 4. Border Shorthand

Дээрх гурван property-г нэг мөрөөр бичиж болно.

```css
.box {
    border: 5px solid red;
}
```

Бичих дараалал:

```css
border: width style color;
```

Жишээ:

```css
.box {
    border: 2px dashed blue;
}
```

- `2px` — зузаан.
- `dashed` — хүрээний төрөл.
- `blue` — хүрээний өнгө.

---

# 5. Зөвхөн нэг талд Border хийх

Элементийн дөрвөн талд өөр өөр хүрээ хийж болно.

```css
.box {
    border-top: 3px solid red;
    border-bottom: 3px solid blue;
    border-left: 3px solid green;
    border-right: 3px solid orange;
}
```

| Property | Үүрэг |
|---|---|
| `border-top` | Дээд талын хүрээ |
| `border-bottom` | Доод талын хүрээ |
| `border-left` | Зүүн талын хүрээ |
| `border-right` | Баруун талын хүрээ |

### Зөвхөн доод талд хүрээ хийх жишээ:

```css
.title {
    border-bottom: 3px solid blue;
}
```

Энэ аргыг вебсайтын гарчиг болон хэсгүүдийг хооронд нь ялгахад ашиглаж болно.

---

# 6. Border Radius гэж юу вэ?

`border-radius` нь элементийн буланг дугуйруулахад ашиглагддаг.

### HTML:

```html
<div class="box">
    Hello World
</div>
```

### CSS:

```css
.box {
    width: 300px;
    padding: 30px;
    background-color: lightblue;
    border: 2px solid black;

    border-radius: 20px;
}
```

`border-radius: 20px` гэдэг нь элементийн дөрвөн буланг дугуйруулна гэсэн үг.

### Өөр өөр утга туршиж үзээрэй:

```css
.box1 {
    border-radius: 5px;
}

.box2 {
    border-radius: 20px;
}

.box3 {
    border-radius: 50px;
}

.box4 {
    border-radius: 50%;
}
```

Утга ихсэх тусам булан илүү дугуй хэлбэртэй болно.

---

# 7. Circle буюу дугуй дүрс үүсгэх

`border-radius: 50%` ашиглан дугуй дүрс үүсгэж болно.

### HTML:

```html
<div class="circle"></div>
```

### CSS:

```css
.circle {
    width: 150px;
    height: 150px;

    background-color: red;
    border: 3px solid black;

    border-radius: 50%;
}
```

### Тайлбар:

- `width` — өргөн.
- `height` — өндөр.
- `background-color` — дэвсгэр өнгө.
- `border` — хүрээ.
- `border-radius: 50%` — дугуй хэлбэр үүсгэнэ.

**Анхаарах зүйл:** Жинхэнэ дугуй үүсгэхийн тулд `width` болон `height` ижил байх хэрэгтэй.

---

# 8. Дугуй дүрсэн дотор зураг байрлуулах

Дугуй дүрс дотор logo, profile зураг эсвэл өөрийн хүссэн зургаа байрлуулж болно.

### HTML:

```html
<div class="circle">
    <img src="logo.png" alt="My Logo">
</div>
```

### CSS:

```css
.circle {
    width: 150px;
    height: 150px;

    border-radius: 50%;
    overflow: hidden;

    border: 3px solid black;
}

.circle img {
    width: 100%;
    height: 100%;

    object-fit: cover;
}
```

### Тайлбар:

| Property | Үүрэг |
|---|---|
| `width: 150px` | Дугуйн өргөн |
| `height: 150px` | Дугуйн өндөр |
| `border-radius: 50%` | Дугуй хэлбэр үүсгэнэ |
| `overflow: hidden` | Дугуйн хүрээнээс илүү гарсан хэсгийг нуух |
| `object-fit: cover` | Зургийг хүрээг дүүргэж харуулах |
| `width: 100%` | Зургийг контейнерийн өргөнтэй ижил болгох |
| `height: 100%` | Зургийг контейнерийн өндөртэй ижил болгох |

**Жишээ:** Facebook, Instagram зэрэг сайтын profile зураг шиг дугуй зураг хийж болно.

### Файлын бүтэц:

```text
my-website/
│
├── index.html
├── style.css
│
└── images/
    └── logo.png
```

HTML дээр:

```html
<img src="images/logo.png" alt="My Logo">
```

---

# 9. Border Radius-ийг булан бүрээр тохируулах

Булан бүрийг тус тусад нь дугуйруулж болно.

```css
.box {
    border-top-left-radius: 10px;
    border-top-right-radius: 20px;

    border-bottom-right-radius: 30px;
    border-bottom-left-radius: 40px;
}
```

| Property | Үүрэг |
|---|---|
| `border-top-left-radius` | Зүүн дээд булан |
| `border-top-right-radius` | Баруун дээд булан |
| `border-bottom-right-radius` | Баруун доод булан |
| `border-bottom-left-radius` | Зүүн доод булан |

### Shorthand ашиглах:

```css
.box {
    border-radius: 10px 20px 30px 40px;
}
```

Дараалал:

1. Top-left — Зүүн дээд
2. Top-right — Баруун дээд
3. Bottom-right — Баруун доод
4. Bottom-left — Зүүн доод

---

# 10. Border болон Padding, Margin-ийг хамтад нь ашиглах

Эдгээр property-уудыг хамтад нь ашиглаж болно.

### HTML:

```html
<div class="card">
    <h1>My Website</h1>
    <p>Welcome to my website!</p>
</div>
```

### CSS:

```css
.card {
    width: 300px;

    background-color: lightblue;

    padding: 30px;
    margin: 20px;

    border: 3px solid blue;
    border-radius: 20px;
}
```

### Тайлбар:

- `margin` — Card-ийн гаднах зай.
- `border` — Card-ийн хүрээ.
- `padding` — Card-ийн доторх зай.
- `border-radius` — Card-ийн буланг дугуйруулна.

---

# 📝 PRACTICE ASSIGNMENTS

## Даалгавар 1 — Simple Border

HTML:

```html
<div class="box">
    Hello World
</div>
```

CSS дээр:

- Width: 300px
- Height: 150px
- Background: lightblue
- Border: 3px solid black

**Зорилго:** Энгийн хүрээтэй box үүсгэх.

---

## Даалгавар 2 — Border Styles

HTML:

```html
<div class="box box1">Solid Border</div>
<div class="box box2">Dashed Border</div>
<div class="box box3">Dotted Border</div>
<div class="box box4">Double Border</div>
```

CSS дээр:

- Box бүрт өөр border style өг.
- Border бүрийн өнгийг өөрчил.
- Border-ийн зузааныг өөр өөр болго.

**Зорилго:** Border-ийн төрлүүдийг ялгаж сурах.

---

## Даалгавар 3 — Border Radius

HTML:

```html
<div class="box box1">Box 1</div>
<div class="box box2">Box 2</div>
<div class="box box3">Box 3</div>
```

CSS дээр:

- Box 1: `border-radius: 5px`
- Box 2: `border-radius: 20px`
- Box 3: `border-radius: 50px`

**Зорилго:** Булангийн дугуйралтын ялгааг ойлгох.

---

## Даалгавар 4 — Circle

HTML:

```html
<div class="circle"></div>
```

CSS дээр:

- Width: 150px
- Height: 150px
- Background color: blue
- Border: 3px solid black
- Border radius: 50%

**Зорилго:** Дугуй дүрс үүсгэх.

---

## Даалгавар 5 — Different Borders

Нэг `.box` үүсгээрэй.

Дараах шаардлагыг биелүүл:

- Дээд талд улаан хүрээ.
- Доод талд цэнхэр хүрээ.
- Зүүн талд ногоон хүрээ.
- Баруун талд шар хүрээ.

**Зорилго:** Border-ийн дөрвөн талыг тус тусад нь ашиглаж сурах.

---

## Даалгавар 6 — Logo Circle

HTML:

```html
<div class="logo">
    <img src="images/logo.png" alt="My Logo">
</div>
```

CSS дээр:

- Logo-ийн өргөнийг 150px болго.
- Logo-ийн өндрийг 150px болго.
- `border-radius: 50%` ашигла.
- `overflow: hidden` ашигла.
- `object-fit: cover` ашигла.
- Хар хүрээ нэм.

**Зорилго:** Дугуй хэлбэртэй logo зураг хийх.

---

## Даалгавар 7 — Profile Card

HTML:

```html
<div class="profile">
    <img src="images/profile.jpg" alt="Profile">

    <h1>My Profile</h1>

    <h2>Name: Student</h2>

    <p>I am learning HTML and CSS.</p>

    <button>Contact Me</button>
</div>
```

CSS ашиглан:

- Profile card-д border өг.
- Border-ийн өнгийг өөрчил.
- Border radius ашиглан буланг дугуйруул.
- Profile зургийг дугуй болго.
- Padding болон Margin ашигла.
- Button-д мөн border radius өг.

**Зорилго:** Profile Card-ийн дизайн хийх.

---

## Даалгавар 8 — Button Design

HTML:

```html
<button class="btn1">Login</button>

<button class="btn2">Register</button>

<button class="btn3">Contact</button>
```

CSS ашиглан:

- Гурван button-д өөр өөр border өг.
- Border radius ашигла.
- Өнгө болон зузааныг өөрчил.
- Padding ашиглан button-ийн хэмжээг тохируул.
- Button бүрийг өөр өөр загвартай болго.

**Зорилго:** Гоёмсог Button дизайн хийх.

---

## Даалгавар 9 — Image Gallery

HTML:

```html
<div class="gallery">

    <div class="image">
        <img src="images/image1.jpg" alt="Image 1">
    </div>

    <div class="image">
        <img src="images/image2.jpg" alt="Image 2">
    </div>

    <div class="image">
        <img src="images/image3.jpg" alt="Image 3">
    </div>

</div>
```

CSS ашиглан:

- Зураг бүрт border өг.
- Зураг бүрийн буланг дугуйруул.
- Зургийн хэмжээг ижил болго.
- Зураг бүрт өөр өөр border color турш.
- Зургийг дугуй болгох хувилбар турш.

**Зорилго:** Зурагны хүрээ болон дугуй хэлбэрийг ашиглаж сурах.

---

## Даалгавар 10 — Final Challenge

Өөрийн **Personal Website** бүтээ.

Дараах хэсгүүдтэй байна:

1. Header
2. Profile Card
3. About Me
4. My Skills
5. My Projects
6. Contact
7. Footer

### Шаардлага:

- Бүх хэсэгт border ашигла.
- Card-уудын буланг дугуйруул.
- Button-уудыг өөрийн хүссэнээр загварчил.
- Circle ашиглан profile зурагны хүрээ үүсгэ.
- Profile зураг эсвэл logo-г дугуй хүрээн дотор байрлуул.
- Өөр өөр border style турш.
- Өөрийн хүссэн өнгө, дизайн ашигла.

---

