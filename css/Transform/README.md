# CSS — LESSON 19: Transform

## 1. Transform гэж юу вэ?

`transform` гэдэг нь HTML element-ийн байрлал, хэмжээ, өнцөг болон хэлбэрийг өөрчлөх CSS property юм.

Үндсэн 4 функцтэй:

| Function | Үүрэг |
|---|---|
| `translate()` | Элементийг зөөх |
| `rotate()` | Элементийг эргүүлэх |
| `scale()` | Элементийг томруулах, жижигрүүлэх |
| `skew()` | Элементийг хазайлгах |

## 2. translate() — Элемент зөөх

`translate()` нь элементийг X болон Y тэнхлэгийн дагуу зөөнө.

- X = баруун, зүүн
- Y = доош, дээш

### HTML

```html
<div class="box">BOX</div>
```

### CSS

```css
.box {
    width: 150px;
    height: 150px;
    background-color: blue;
    color: white;

    transform: translate(100px, 50px);
}
```

Энэ жишээнд:

- `100px` — баруун тийш 100px.
- `50px` — доош 50px.

### Зөвхөн X тэнхлэгээр зөөх

```css
.box {
    transform: translateX(100px);
}
```

### Зөвхөн Y тэнхлэгээр зөөх

```css
.box {
    transform: translateY(100px);
}
```

## 3. rotate() — Элемент эргүүлэх

`rotate()` нь элементийг градусаар эргүүлнэ.

### HTML

```html
<div class="box">BOX</div>
```

### CSS

```css
.box {
    width: 150px;
    height: 150px;
    background-color: red;

    transform: rotate(45deg);
}
```

Жишээ утгууд:

| Утга | Үр дүн |
|---|---|
| `rotate(45deg)` | 45 градус эргүүлэх |
| `rotate(90deg)` | 90 градус эргүүлэх |
| `rotate(180deg)` | 180 градус эргүүлэх |
| `rotate(360deg)` | Бүтэн эргүүлэх |
| `rotate(-45deg)` | Эсрэг чиглэлд 45 градус эргүүлэх |

### Hover үед эргүүлэх

```css
.box {
    width: 150px;
    height: 150px;
    background-color: red;

    transition: transform 0.5s ease;
}

.box:hover {
    transform: rotate(45deg);
}
```

Mouse аваачихад box зөөлөн эргэнэ.

## 4. scale() — Томруулах, жижигрүүлэх

`scale()` нь элементийн хэмжээг өөрчилнө.

```css
.box {
    width: 150px;
    height: 150px;
    background-color: green;

    transform: scale(1.5);
}
```

Энэ жишээнд box анхны хэмжээнээсээ 1.5 дахин томорно.

| Утга | Үр дүн |
|---|---|
| `scale(0.5)` | 50% хэмжээтэй болно |
| `scale(1)` | Анхны хэмжээ |
| `scale(1.5)` | 1.5 дахин томорно |
| `scale(2)` | 2 дахин томорно |

### Зөвхөн X тэнхлэгээр томруулах

```css
.box {
    transform: scaleX(1.5);
}
```

### Зөвхөн Y тэнхлэгээр томруулах

```css
.box {
    transform: scaleY(1.5);
}
```

### Hover үед томруулах

```css
.box {
    width: 150px;
    height: 150px;
    background-color: blue;

    transition: transform 0.5s ease;
}

.box:hover {
    transform: scale(1.2);
}
```

Mouse аваачихад box 1.2 дахин томорно.

## 5. skew() — Элемент хазайлгах

`skew()` нь элементийг X болон Y тэнхлэгийн дагуу хазайлгадаг.

```css
.box {
    width: 150px;
    height: 150px;
    background-color: orange;

    transform: skew(20deg);
}
```

### Зөвхөн X тэнхлэгээр хазайлгах

```css
.box {
    transform: skewX(20deg);
}
```

### Зөвхөн Y тэнхлэгээр хазайлгах

```css
.box {
    transform: skewY(20deg);
}
```

## 6. Олон Transform-ийг хамтад нь ашиглах

Нэг элемент дээр олон transform function ашиглаж болно.

```css
.box {
    transform: translateX(50px) rotate(45deg) scale(1.2);
}
```

Энэ нь:

1. Баруун тийш 50px зөөнө.
2. 45 градус эргүүлнэ.
3. 1.2 дахин томруулна.

**Анхаарах зүйл:** Transform function-уудын дараалал үр дүнд нөлөөлдөг. Өөр дарааллаар бичвэл харагдах хөдөлгөөн өөр байж болно.

## 7. transform-origin

`transform-origin` нь элемент хаанаасаа эргэх, хувирахыг тодорхойлно.

```css
.box {
    width: 150px;
    height: 150px;
    background-color: red;

    transform: rotate(45deg);
    transform-origin: top left;
}
```

Энэ тохиолдолд box-ийн зүүн дээд буланг эргэх цэг болгон ашиглана.

Үндсэн утгууд:

- `center`
- `top`
- `bottom`
- `left`
- `right`
- `top left`
- `top right`
- `bottom left`
- `bottom right`

Жишээ:

```css
.box {
    transform-origin: center;
}
```

Элемент төв хэсгээсээ эргэнэ.

## 8. Бодит жишээ — Image Hover Effect

### HTML

```html
<div class="gallery">
    <img src="images/image1.jpg" alt="Image 1">
    <img src="images/image2.jpg" alt="Image 2">
    <img src="images/image3.jpg" alt="Image 3">
</div>
```

### CSS

```css
.gallery {
    display: flex;
    gap: 20px;
}

.gallery img {
    width: 200px;
    height: 200px;
    object-fit: cover;
    border-radius: 10px;

    transition: transform 0.5s ease;
}

.gallery img:hover {
    transform: scale(1.1) rotate(3deg);
}
```

Энэ жишээнд:

- Mouse аваачихад зураг томорно.
- Зураг бага зэрэг эргэнэ.
- Transition-ийн тусламжтай зөөлөн хөдөлнө.

## 9. Практик даалгаврууд

### Дасгал 1 — Translate

3 ширхэг box үүсгэ.

Шаардлага:

- Box бүр 150px × 150px.
- Box 1: `translateX(100px)`.
- Box 2: `translateY(100px)`.
- Box 3: `translate(100px, 100px)`.

### Дасгал 2 — Rotate

4 ширхэг box үүсгэ.

Шаардлага:

- Box 1: `rotate(45deg)`.
- Box 2: `rotate(90deg)`.
- Box 3: `rotate(180deg)`.
- Box 4: `rotate(-45deg)`.

### Дасгал 3 — Scale

3 ширхэг box үүсгэ.

Шаардлага:

- Box 1: `scale(0.5)`.
- Box 2: `scale(1.5)`.
- Box 3: `scale(2)`.

### Дасгал 4 — Skew

3 ширхэг box үүсгэ.

Шаардлага:

- Box 1: `skewX(20deg)`.
- Box 2: `skewY(20deg)`.
- Box 3: `skew(20deg, 10deg)`.

### Дасгал 5 — Hover Animation

Нэг button үүсгэ.

Шаардлага:

- Mouse аваачихад 1.2 дахин томрох.
- 5 градус эргэх.
- Transition: `0.5s`.

### Дасгал 6 — Image Gallery

3 зурагтай gallery хий.

Шаардлага:

- Зураг бүр 200px × 200px.
- Hover үед томрох.
- Бага зэрэг эргэх.
- `object-fit: cover` ашиглах.
- Transition ашиглах.

### Дасгал 7 — Profile Card

Profile card бүтээ.

Шаардлага:

- Profile зураг.
- Нэр.
- Мэргэжил.
- Button.
- Hover үед card дээш 10px зөөгдөх.
- Зураг hover үед томрох.
- Button hover үед эргэх.

### Дасгал 8 — Mini Website

Өмнөх хичээлүүдийн мэдлэгээ ашиглан жижиг website хий.

Шаардлага:

- Navigation bar.
- Hero section.
- 3 Profile card.
- Image gallery.
- Contact form.
- Button animation.
- Card hover effect.
- Image hover effect.

## 10. Хичээлийн дүгнэлт

| Property | Үүрэг |
|---|---|
| `translate()` | Элементийг зөөх |
| `translateX()` | X тэнхлэгээр зөөх |
| `translateY()` | Y тэнхлэгээр зөөх |
| `rotate()` | Элементийг эргүүлэх |
| `scale()` | Элементийг томруулах, жижигрүүлэх |
| `scaleX()` | Өргөнийг өөрчлөх |
| `scaleY()` | Өндрийг өөрчлөх |
| `skew()` | Элементийг хазайлгах |
| `transform-origin` | Хувирах эхлэх цэгийг тодорхойлох |

**Санах зүйл:**

- `transform` — элементийг хувиргана.
- `transition` — өөрчлөлтийг зөөлөн хөдөлгөөнтэй болгоно.
- Эдгээрийг хамтад нь ашиглавал илүү гоё animation effect үүсгэж болно.

---

