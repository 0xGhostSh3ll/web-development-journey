# CSS — LESSON 20: CSS Animations

## 1. CSS Animation гэж юу вэ?

CSS Animation гэдэг нь HTML element-ийг тодорхой хугацаанд автоматаар хөдөлгөх, өнгийг нь өөрчлөх, томруулах, эргүүлэх боломж юм.

Жишээлбэл:

- Website нээгдэхэд текст аажмаар гарч ирэх.
- Loading icon эргэх.
- Button дээш доош хөдөлж байх.
- Зураг томорч, жижигрэх.
- Background өнгөө автоматаар солих.

CSS Animation хийхэд үндсэндээ хоёр зүйл хэрэгтэй:

1. `@keyframes`
2. `animation`

## 2. @keyframes гэж юу вэ?

`@keyframes` нь animation хэрхэн эхэлж, явцдаа яаж өөрчлөгдөж, хэрхэн дуусахыг тодорхойлдог.

Жишээ:

```css
@keyframes changeColor {
    from {
        background-color: red;
    }

    to {
        background-color: blue;
    }
}
```

Энэ animation:

- Эхлэхдээ улаан.
- Дуусахдаа цэнхэр болно.

Одоо үүнийг HTML element дээр ашиглая.

### HTML

```html
<div class="box"></div>
```

### CSS

```css
.box {
    width: 150px;
    height: 150px;
    background-color: red;

    animation-name: changeColor;
    animation-duration: 3s;
}

@keyframes changeColor {
    from {
        background-color: red;
    }

    to {
        background-color: blue;
    }
}
```

Одоо box автоматаар улаанаас цэнхэр болж өөрчлөгдөнө.

**Санах зүйл:**

- `@keyframes` — хөдөлгөөний дүрмийг тодорхойлно.
- `animation-name` — ямар animation ашиглахыг заана.
- `animation-duration` — хэдий хугацаанд үргэлжлэхийг заана.

## 3. from болон to

`from` болон `to` нь animation-ийн эхлэл болон төгсгөлийг тодорхойлно.

```css
@keyframes moveBox {
    from {
        transform: translateX(0);
    }

    to {
        transform: translateX(300px);
    }
}
```

Энэ animation:

- Эхлэхдээ анхны байрлалд байна.
- Дуусахдаа баруун тийш 300px хөдөлнө.

```css
.box {
    width: 100px;
    height: 100px;
    background-color: green;

    animation-name: moveBox;
    animation-duration: 2s;
}
```

## 4. Percentage ашиглах

`@keyframes` дотор `0%`, `25%`, `50%`, `75%`, `100%` гэх мэт хувь ашиглаж болно.

Ингэснээр animation-ийн олон үе шатыг тодорхойлох боломжтой.

Жишээ:

```css
@keyframes colorful {
    0% {
        background-color: red;
    }

    25% {
        background-color: yellow;
    }

    50% {
        background-color: blue;
    }

    75% {
        background-color: green;
    }

    100% {
        background-color: red;
    }
}
```

HTML:

```html
<div class="box"></div>
```

CSS:

```css
.box {
    width: 150px;
    height: 150px;

    animation: colorful 5s;
}
```

Box 5 секундын хугацаанд олон өнгөөр солигдоно.

## 5. Animation Properties

### 5.1 animation-name

Ямар animation ашиглахыг тодорхойлно.

```css
.box {
    animation-name: moveBox;
}
```

### 5.2 animation-duration

Animation хэдэн секунд үргэлжлэхийг тодорхойлно.

```css
.box {
    animation-duration: 3s;
}
```

### 5.3 animation-delay

Animation эхлэхээс өмнө хэр удаан хүлээхийг тодорхойлно.

```css
.box {
    animation-delay: 2s;
}
```

Энэ жишээнд animation 2 секунд хүлээсний дараа эхэлнэ.

### 5.4 animation-iteration-count

Animation хэдэн удаа давтагдахыг тодорхойлно.

```css
.box {
    animation-iteration-count: 3;
}
```

3 удаа давтагдана.

Хязгааргүй давтах бол:

```css
.box {
    animation-iteration-count: infinite;
}
```

### 5.5 animation-direction

Animation ямар чиглэлээр давтагдахыг тодорхойлно.

| Утга | Үүрэг |
|---|---|
| `normal` | Энгийн чиглэлээр |
| `reverse` | Урвуу чиглэлээр |
| `alternate` | Урагшаа, дараа нь буцаж |
| `alternate-reverse` | Урвуу чиглэлээс эхлээд ээлжилж |

Жишээ:

```css
.box {
    animation-name: moveBox;
    animation-duration: 2s;
    animation-iteration-count: infinite;
    animation-direction: alternate;
}
```

Box урагшаа хөдөлж, дараа нь буцаж хөдөлнө.

### 5.6 animation-timing-function

Animation ямар хурдтай явагдахыг тодорхойлно.

| Утга | Үүрэг |
|---|---|
| `ease` | Эхлэл, төгсгөлдөө удаан |
| `linear` | Нэгэн жигд хурдтай |
| `ease-in` | Удаанаар эхэлнэ |
| `ease-out` | Удаанаар дуусна |
| `ease-in-out` | Эхлэл, төгсгөлдөө удаан |

Жишээ:

```css
.box {
    animation-timing-function: linear;
}
```

### 5.7 animation-fill-mode

Animation дууссаны дараа element ямар style-тэй үлдэхийг тодорхойлно.

| Утга | Үүрэг |
|---|---|
| `none` | Animation дуусахад анхны style руу буцна |
| `forwards` | Animation-ийн сүүлийн төлөвт үлдэнэ |
| `backwards` | Delay-ийн хугацаанд эхний keyframe-ийн style хэрэглэнэ |
| `both` | Backwards болон forwards-ийн үйлдлийг хоёуланг нь хийнэ |

Жишээ:

```css
.box {
    animation: moveBox 2s forwards;
}
```

Animation дуусахад box сүүлийн байрлалдаа үлдэнэ.

## 6. Animation Shorthand

Дээрх property-уудыг нэг мөрөөр бичиж болно.

Жишээ:

```css
.box {
    animation: moveBox 3s ease 1s infinite alternate;
}
```

Энд:

- `moveBox` — animation-ийн нэр.
- `3s` — үргэлжлэх хугацаа.
- `ease` — хөдөлгөөний хурд.
- `1s` — эхлэхээс өмнөх хүлээлт.
- `infinite` — хязгааргүй давтах.
- `alternate` — урагшаа, буцаж хөдөлнө.

## 7. Бодит жишээ — Loading Animation

Website ачаалж байх үед харагддаг эргэлддэг дүрс хийе.

### HTML

```html
<div class="loader"></div>
```

### CSS

```css
.loader {
    width: 60px;
    height: 60px;
    border: 8px solid lightgray;
    border-top: 8px solid blue;
    border-radius: 50%;

    animation: spin 1s linear infinite;
}

@keyframes spin {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}
```

Энэ жишээнд:

- `border-radius: 50%` — дугуй хэлбэр үүсгэнэ.
- `rotate()` — эргүүлнэ.
- `1s` — нэг бүтэн эргэлт хийх хугацаа.
- `linear` — жигд хурдтай эргэнэ.
- `infinite` — тасралтгүй эргэнэ.

## 8. Бодит жишээ — Bouncing Ball

Дээш доош үсэрдэг бөмбөг хийе.

### HTML

```html
<div class="ball"></div>
```

### CSS

```css
.ball {
    width: 80px;
    height: 80px;
    background-color: red;
    border-radius: 50%;

    animation: bounce 1s ease-in-out infinite alternate;
}

@keyframes bounce {
    from {
        transform: translateY(0);
    }

    to {
        transform: translateY(150px);
    }
}
```

Үр дүн:

- Бөмбөг доош хөдөлнө.
- Дараа нь дээш буцна.
- Хязгааргүй давтагдана.

## 9. Transition болон Animation-ийн ялгаа

| Transition | Animation |
|---|---|
| Ихэвчлэн hover зэрэг үйлдлээр эхэлдэг | Автоматаар эхэлж болно |
| Эхлэл ба төгсгөлийн өөрчлөлтөд тохиромжтой | Олон үе шаттай хөдөлгөөн хийж болно |
| `transition` ашиглана | `@keyframes` болон `animation` ашиглана |
| Нэг өөрчлөлтийг зөөлрүүлэхэд тохиромжтой | Давтагддаг хөдөлгөөн хийхэд тохиромжтой |

### Transition

```css
.box {
    background-color: blue;
    transition: 0.5s;
}

.box:hover {
    background-color: red;
}
```

### Animation

```css
.box {
    animation: colorChange 3s infinite;
}

@keyframes colorChange {
    from {
        background-color: blue;
    }

    to {
        background-color: red;
    }
}
```

## 10. Практик даалгаврууд

### Дасгал 1 — Color Animation

Нэг box үүсгэ.

Шаардлага:

- Эхлэх өнгө: red.
- Дуусах өнгө: blue.
- Duration: 3s.
- Animation автоматаар эхлэх.

### Дасгал 2 — Moving Box

Нэг box үүсгэ.

Шаардлага:

- 100px × 100px.
- Баруун тийш 300px хөдөлнө.
- Duration: 2s.
- Animation нэг удаа ажиллана.

### Дасгал 3 — Infinite Animation

Нэг box үүсгэ.

Шаардлага:

- Баруун тийш 300px хөдөлнө.
- Буцаж анхны байрлалд ирнэ.
- Infinite ашигла.
- Alternate ашигла.

### Дасгал 4 — Rotate Animation

Дугуй үүсгэ.

Шаардлага:

- 100px × 100px.
- 360 градус эргэнэ.
- Duration: 2s.
- Linear.
- Infinite.

### Дасгал 5 — Bouncing Ball

Бөмбөг үүсгэ.

Шаардлага:

- Дугуй хэлбэртэй.
- Дээш доош хөдөлнө.
- Infinite.
- Alternate.

### Дасгал 6 — Loading Animation

Өөрийн loading animation хий.

Шаардлага:

- Дугуй хэлбэртэй.
- Дээд талын border өөр өнгөтэй.
- Тасралтгүй эргэдэг.
- Linear ашигла.

### Дасгал 7 — Text Animation

Website дээр гарч ирдэг Welcome текст хий.

Шаардлага:

- Текст зүүн талаас гарч ирэх.
- Opacity 0-ээс 1 болох.
- Duration: 2s.
- Animation нэг удаа ажиллах.

### Дасгал 8 — Mini Website Animation

Жижиг website бүтээ.

Шаардлага:

- Navigation bar.
- Hero section.
- 3 Profile card.
- Image gallery.
- Contact form.

Animation ашиглан:

- Hero текстийг аажмаар гаргаж ирэх.
- Card-уудыг дээш хөдөлгөх.
- Loading icon үүсгэх.
- Button-д hover effect хийх.
- Image-ийг hover үед томруулах.

## 11. Хичээлийн дүгнэлт

| Property | Үүрэг |
|---|---|
| `@keyframes` | Animation-ийн үе шатыг тодорхойлно |
| `animation-name` | Animation-ийн нэр |
| `animation-duration` | Үргэлжлэх хугацаа |
| `animation-delay` | Эхлэхээс өмнөх хүлээлт |
| `animation-iteration-count` | Давтагдах тоо |
| `animation-direction` | Хөдөлгөөний чиглэл |
| `animation-timing-function` | Хөдөлгөөний хурд |
| `animation-fill-mode` | Дууссаны дараах төлөв |
| `animation` | Бүх тохиргооны shorthand |

**Санах зүйл:**

- `transition` — CSS өөрчлөлтийг зөөлөн болгоно.
- `transform` — элементийг хувиргана.
- `animation` — автоматаар хөдөлгөөн үүсгэнэ.
- `@keyframes` — хөдөлгөөний үе шатуудыг тодорхойлно.

---

