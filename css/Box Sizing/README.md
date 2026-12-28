# CSS — LESSON 15: Box Sizing

## 1. Box Sizing гэж юу вэ?

`box-sizing` нь HTML element-ийн `width` болон `height` хэмжээнд `padding`, `border` хэрхэн тооцогдохыг тодорхойлдог CSS property юм.

Үндсэн хоёр утгатай:

1. `content-box`
2. `border-box`

## 2. content-box

`content-box` бол CSS-ийн default тохиргоо юм.

Өөрөөр хэлбэл `box-sizing`-ийг өөрөө зааж өгөөгүй үед browser ихэнхдээ `content-box` ашиглана.

Жишээ:

```css
.box {
    width: 200px;
    height: 100px;
    padding: 20px;
    border: 5px solid black;
    box-sizing: content-box;
}
```

Энд `width: 200px` гэдэг нь зөвхөн content-ийн өргөн юм.

Нийт өргөн:

```text
Content       = 200px
Padding left  = 20px
Padding right = 20px
Border left   = 5px
Border right  = 5px

Total width = 250px
```

Тооцоолол:

```text
200 + 20 + 20 + 5 + 5 = 250px
```

Нийт өндөр:

```text
Content height = 100px
Padding top    = 20px
Padding bottom = 20px
Border top     = 5px
Border bottom  = 5px

Total height = 150px
```

## 3. border-box

`border-box` үед `width` болон `height` нь content + padding + border-ийн нийлбэр нийт хэмжээг заана.

Жишээ:

```css
.box {
    width: 200px;
    height: 100px;
    padding: 20px;
    border: 5px solid black;
    box-sizing: border-box;
}
```

Энд нийт өргөн 200px хэвээр байна.

Content-ийн өргөн:

```text
200 - 20 - 20 - 5 - 5 = 150px
```

Content-ийн өндөр:

```text
100 - 20 - 20 - 5 - 5 = 50px
```

**Анхаарах зүйл:** `margin` нь `border-box`-ийн width болон height-ийн тооцоонд багтахгүй.

## 4. content-box болон border-box-ийн ялгаа

| Шинж чанар | content-box | border-box |
|---|---|---|
| Width | Зөвхөн content | Content + Padding + Border |
| Height | Зөвхөн content | Content + Padding + Border |
| Padding | Нийт хэмжээг нэмэгдүүлнэ | Заасан хэмжээнд багтана |
| Border | Нийт хэмжээг нэмэгдүүлнэ | Заасан хэмжээнд багтана |
| Margin | Гаднах зай | Гаднах зай |

Жишээ:

Хоёр element хоёулаа:

```css
width: 200px;
padding: 20px;
border: 5px solid black;
```

- `content-box` → Нийт өргөн 250px.
- `border-box` → Нийт өргөн 200px.

## 5. Бүх element-д border-box тохируулах

Бодит website хийх үед ихэвчлэн бүх element-д `box-sizing: border-box` тохируулдаг.

```css
* {
    box-sizing: border-box;
}
```

`*` нь Universal Selector бөгөөд HTML-ийн бүх element-ийг сонгоно.

Мөн дараах хувилбарыг ашиглаж болно:

```css
*,
*::before,
*::after {
    box-sizing: border-box;
}
```

Энэ нь pseudo-element-үүдэд ч адилхан тохиргоо үйлчлэхэд тусална.

**Зөвлөмж:** Шинэ website эхлүүлэхдээ энэ тохиргоог CSS-ийнхээ эхэнд бичиж хэвшээрэй.

## 6. Бодит жишээ — Profile Card

### HTML

```html
<div class="card">
    <img src="images/profile.jpg" alt="Profile">

    <h2>My Profile</h2>

    <p>Welcome to my website!</p>
</div>
```

### CSS

```css
* {
    box-sizing: border-box;
}

.card {
    width: 300px;
    padding: 20px;
    border: 2px solid black;
    border-radius: 15px;
    background-color: lightblue;
}

.card img {
    width: 100%;
    height: 200px;
    object-fit: cover;
}

.card h2 {
    text-align: center;
}

.card p {
    text-align: center;
}
```

Энэ жишээнд:

- `.card`-ийн нийт өргөн 300px байна.
- Padding болон border нь 300px дотор багтана.
- Зураг card-ийн доторх боломжтой өргөнийг дүүргэнэ.
- `object-fit: cover` нь зургийн харьцааг хадгалж, шаардлагатай хэсгийг тайрна.

## 7. Практик даалгаврууд

### Дасгал 1 — content-box

Дараах CSS кодыг бич:

```css
.box {
    width: 200px;
    height: 100px;
    padding: 20px;
    border: 5px solid red;
    box-sizing: content-box;
}
```

Асуултууд:

1. Нийт өргөн хэд болох вэ?
2. Нийт өндөр хэд болох вэ?
3. Content-ийн өргөн хэд вэ?

### Дасгал 2 — border-box

Дараах CSS кодыг бич:

```css
.box {
    width: 200px;
    height: 100px;
    padding: 20px;
    border: 5px solid blue;
    box-sizing: border-box;
}
```

Асуултууд:

1. Нийт өргөн хэд вэ?
2. Content-ийн өргөн хэд вэ?
3. Content-ийн өндөр хэд вэ?

### Дасгал 3 — Хоёр box харьцуулах

HTML дээр хоёр div үүсгэ.

```html
<div class="box box1">Content Box</div>

<div class="box box2">Border Box</div>
```

CSS шаардлага:

- Хоёуланд нь width: 200px.
- Хоёуланд нь padding: 20px.
- Хоёуланд нь border: 5px solid black.
- Эхнийх нь `content-box`.
- Хоёр дахь нь `border-box`.

Browser дээр нээж, хоёр element-ийн өргөнийг харьцуул.

### Дасгал 4 — Universal Selector

CSS-ийн эхэнд:

```css
* {
    box-sizing: border-box;
}
```

гэж бич.

Дараа нь 3 өөр box үүсгэж, өөр өөр width, padding, border өгч туршаарай.

### Дасгал 5 — Profile Card

Өөрийн Profile Card-ийг хий.

Шаардлага:

- Width: 300px
- Padding: 20px
- Border: 2px solid black
- Border-radius: 15px
- `box-sizing: border-box`
- Зураг: width 100%, height 200px
- Зурагт `object-fit: cover` ашиглах

### Дасгал 6 — Тооцооллын сорил

Дараах кодын content-ийн өргөнийг ол.

```css
.box {
    width: 400px;
    padding: 30px;
    border: 10px solid black;
    box-sizing: border-box;
}
```

## 8. Хичээлийн дүгнэлт

| Property | Үүрэг |
|---|---|
| `box-sizing` | Element-ийн хэмжээг хэрхэн тооцохыг тодорхойлно |
| `content-box` | Width, height нь зөвхөн content-ийн хэмжээ |
| `border-box` | Width, height-д padding болон border багтана |
| `*` | Бүх HTML element-ийг сонгоно |

Хамгийн чухал тохиргоо:

```css
* {
    box-sizing: border-box;
}
```

Энэ тохиргоог CSS бичихдээ хэвшүүлээрэй.
