# CSS — LESSON 31
## Advanced Positioning & Layering

Энэ хичээлээр CSS-ийн элементүүдийг давхарлах, урд болон хойд талд байрлуулах, stacking context үүсэх зарчмыг судална.

### Энэ хичээлээр сурах зүйлс

- `z-index`
- Negative z-index
- Stacking Context
- `isolation: isolate`
- `inset`
- Image Badge
- Modal Overlay
- Fixed Navbar-ийн давхарга

---

# 1. z-index

`z-index` нь HTML элементүүдийн давхаргын дарааллыг удирддаг CSS property юм.

Өөрөөр хэлбэл аль элемент нь бусдынхаа урд эсвэл ард харагдахыг тодорхойлно.

### Жишээ

**HTML:**
```html
<div class="box box1">Box 1</div>
<div class="box box2">Box 2</div>
<div class="box box3">Box 3</div>
```

**CSS:**
```css
.box {
    width: 150px;
    height: 150px;
    position: absolute;
}

.box1 {
    background-color: red;
    left: 50px;
    top: 50px;
    z-index: 1;
}

.box2 {
    background-color: blue;
    left: 100px;
    top: 100px;
    z-index: 2;
}

.box3 {
    background-color: green;
    left: 150px;
    top: 150px;
    z-index: 3;
}
```

### Үр дүн

- Box 1 хамгийн ард.
- Box 2 Box 1-ийн урд.
- Box 3 хамгийн урд.

**Санах зүйл:**

- `z-index: 1` — бага давхаргын утга.
- `z-index: 2` — түүнээс урд.
- `z-index: 3` — хамгийн урд.

Тоо их байх тусам тухайн stacking context дотор урд талд харагдана.

`z-index` нь ихэнхдээ position-той элементүүдэд ашиглагддаг. Мөн Flexbox болон Grid item зэрэг зарим элементэд `position` заахгүйгээр ажиллаж болно.

---

# 2. Negative z-index

`z-index`-ийн утга сөрөг байж болно.

```css
.background {
    position: absolute;
    z-index: -1;
}
```

`z-index: -1` нь тухайн элементийг өөрийн stacking context дотор арын давхарга руу байрлуулна.

Анхаарах зүйл: Зарим тохиолдолд элемент parent-ийн background-ийн ард орж, харагдахгүй болж болно.

---

# 3. Stacking Context

Stacking Context гэдэг нь өөрийн гэсэн давхаргын дараалалтай тусдаа орчин юм.

### Жишээ

**HTML:**
```html
<div class="parent">
    <div class="child">Child</div>
</div>

<div class="other">Other</div>
```

**CSS:**
```css
.parent {
    position: relative;
    z-index: 1;
}

.child {
    position: absolute;
    z-index: 9999;
}

.other {
    position: relative;
    z-index: 2;
}
```

### Яагаад Child урд гарч чадахгүй байна вэ?

- `.parent` өөрийн stacking context үүсгэсэн.
- `.child` нь `.parent`-ийн stacking context дотор байна.
- `.other` нь тусдаа stacking context үүсгэсэн.
- `.other`-ийн stacking context бүхэлдээ `.parent`-ийн stacking context-ийн урд байрлаж байна.

**Гол санаа:**

Хүүхэд элемент өөрийн parent-ийн stacking context-оос гарч, өөр stacking context-ийн элементтэй шууд өрсөлдөж чаддаггүй.

---

# 4. Stacking Context үүсгэдэг CSS Properties

Дараах нөхцөлүүд stacking context үүсгэж болно.

### 4.1 Position + z-index

```css
.box {
    position: relative;
    z-index: 1;
}
```

### 4.2 Opacity

```css
.box {
    opacity: 0.9;
}
```

`opacity` нь 1-ээс бага үед stacking context үүсгэнэ.

### 4.3 Transform

```css
.box {
    transform: translateX(20px);
}
```

### 4.4 Filter

```css
.box {
    filter: blur(2px);
}
```

### 4.5 Isolation

```css
.container {
    isolation: isolate;
}
```

`isolation: isolate` нь тухайн элементийн тусдаа stacking context үүсгэнэ.

---

# 5. inset

`inset` нь `top`, `right`, `bottom`, `left` гэсэн дөрвөн property-г богино хэлбэрээр бичих боломж олгодог.

```css
.overlay {
    position: fixed;
    inset: 0;
}
```

Энэ нь дараах кодтой ижил:

```css
.overlay {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
}
```

Өөрөөр хэлбэл overlay дэлгэцийн бүх хэсгийг эзэлнэ.

---

# 6. Image Badge

Зурагны баруун дээд буланд NEW гэсэн тэмдэглэгээ байрлуулах жишээ.

**HTML:**
```html
<div class="card">
    <img src="images/product.jpg" alt="Product">

    <span class="badge">NEW</span>
</div>
```

**CSS:**
```css
.card {
    width: 300px;
    position: relative;
}

.card img {
    width: 100%;
    display: block;
}

.badge {
    position: absolute;
    top: 10px;
    right: 10px;

    background-color: red;
    color: white;

    padding: 8px 15px;
    border-radius: 5px;

    z-index: 2;
}
```

### Тайлбар

- `.card` — absolute элементийн байрлах хүрээ.
- `position: relative` — badge-ийг card-тай харьцуулж байрлуулна.
- `position: absolute` — badge-ийг чөлөөтэй байрлуулна.
- `top: 10px` — дээд талаас 10px.
- `right: 10px` — баруун талаас 10px.
- `z-index: 2` — badge-ийг зургийн урд харуулна.

Энэ аргыг онлайн дэлгүүрийн `NEW`, `SALE`, `HOT` тэмдэглэгээнд ашигладаг.

---

# 7. Modal Overlay

Modal гэдэг нь website дээр гарч ирдэг popup цонх юм.

**HTML:**
```html
<div class="overlay">
    <div class="modal">
        <h2>Welcome!</h2>
        <p>This is a modal popup.</p>
        <button>Close</button>
    </div>
</div>
```

**CSS:**
```css
.overlay {
    position: fixed;
    inset: 0;

    background-color: rgba(0, 0, 0, 0.6);

    display: flex;
    justify-content: center;
    align-items: center;

    z-index: 1000;
}

.modal {
    background-color: white;
    padding: 30px;
    border-radius: 10px;

    width: 300px;
}
```

### Тайлбар

- `position: fixed` — дэлгэцтэй харьцуулж байрлуулна.
- `inset: 0` — дэлгэцийг бүхэлд нь эзэлнэ.
- `rgba(0, 0, 0, 0.6)` — хар өнгийн тунгалаг background.
- `display: flex` — modal-ийг төвд байрлуулахад ашиглана.
- `z-index: 1000` — overlay-ийг бусад энгийн давхаргын урд байрлуулна.

**Анхаарах зүйл:** Энэ жишээ зөвхөн харагдах байдлыг харуулна. Modal-ийг товчоор нээж, хаахын тулд JavaScript хэрэгтэй.

---

# 8. Fixed Navbar + z-index

Scroll хийсэн ч дэлгэцийн дээд хэсэгт байрлах navbar хийх жишээ.

**HTML:**
```html
<nav class="navbar">
    <h2>My Website</h2>
</nav>

<div class="content">
    <h1>Welcome</h1>
    <p>Website content...</p>
</div>
```

**CSS:**
```css
.navbar {
    position: fixed;
    top: 0;
    left: 0;

    width: 100%;
    background-color: black;
    color: white;

    padding: 15px;

    z-index: 100;
}

.content {
    margin-top: 100px;
}
```

### Тайлбар

- `position: fixed` — navbar дэлгэцийн дээд хэсэгт тогтоно.
- `z-index: 100` — бусад элементүүдийн урд байрлана.
- `margin-top: 100px` — content navbar-ийн доороос эхлэх зай гаргана.

---

# 9. Дасгалууд

## Дасгал 1 — Z-index

Гурван div үүсгэ.

Шаардлага:

- Box 1 — улаан.
- Box 2 — цэнхэр.
- Box 3 — ногоон.
- Гурван box давхарласан байх.
- Box 3 хамгийн урд байх.
- `z-index` ашиглах.

## Дасгал 2 — Stacking Context

Дараах кодыг ажиллуулж туршаарай.

**HTML:**
```html
<div class="parent">
    <div class="child">Child</div>
</div>

<div class="other">Other</div>
```

**CSS:**
```css
.parent {
    position: relative;
    z-index: 1;
}

.child {
    position: absolute;
    z-index: 9999;
}

.other {
    position: relative;
    z-index: 2;
}
```

Асуултууд:

1. Яагаад `child` 9999 гэсэн утгатай ч `other`-ийн урд гарч чадахгүй байна вэ?
2. `.parent`-ийн `z-index`-ийг 3 болговол юу болох вэ?
3. `.child`-ийн `z-index`-ийг 1 болговол юу болох вэ?

## Дасгал 3 — Image Badge

Бүтээгдэхүүний card хий.

Шаардлага:

- 300px өргөнтэй зураг.
- Зургийн баруун дээд буланд `NEW` badge.
- Badge улаан өнгөтэй.
- `position: relative`, `position: absolute`, `z-index` ашиглах.

## Дасгал 4 — Modal Overlay

Modal popup хий.

Шаардлага:

- Дэлгэцийг бүхэлд нь хар саарал overlay бүрхэх.
- Modal дэлгэцийн яг голд байрлах.
- Modal цагаан background-тай байх.
- `position: fixed`, `inset`, `z-index`, Flexbox ашиглах.

## Дасгал 5 — Fixed Navbar

Website-ийн дээд хэсэгт navbar үүсгэ.

Шаардлага:

- Scroll хийсэн ч navbar байрандаа үлдэх.
- Content navbar-ийн доороос эхлэх.
- Navbar бусад элементийн урд харагдах.
- `position: fixed`, `z-index` ашиглах.

---

# 10. Бие даалтын том даалгавар

## Mini E-commerce Product Page

Жижиг онлайн дэлгүүрийн бүтээгдэхүүний хуудас хийнэ.

### Шаардлага

1. Дээд хэсэгт fixed navbar байрлуулах.
2. Бүтээгдэхүүний зураг оруулах.
3. Зурагны баруун дээд буланд `NEW` badge байрлуулах.
4. Бүтээгдэхүүний нэр, үнэ, тайлбар харуулах.
5. SALE гэсэн тэмдэглэгээ нэмэх.
6. `z-index` ашиглан давхаргыг удирдах.
7. Бүтээгдэхүүний зураг болон мэдээллийг зөв байрлуулахын тулд Flexbox ашиглах.

### Ашиглах CSS

- `position`
- `z-index`
- `inset`
- `display: flex`
- `gap`
- `padding`
- `margin`
- `border-radius`
- `background-color`

---

# 11. Энэ хичээлээр юу сурсан бэ?

Энэ хичээлийн дараа чи:

- `z-index` ашиглан элементүүдийг давхарлаж чадна.
- Элементүүдийн урд болон хойд давхаргыг удирдаж чадна.
- Stacking Context гэж юу болохыг ойлгоно.
- Яагаад өндөр `z-index` заримдаа ажиллахгүй байгааг тайлбарлаж чадна.
- `inset` property ашиглаж чадна.
- Image Badge хийж чадна.
- Modal Overlay-ийн layout хийж чадна.
- Fixed Navbar-ийн давхаргыг удирдаж чадна.

