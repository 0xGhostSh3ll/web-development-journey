# CSS — LESSON 18: Transitions

## 1. Transition гэж юу вэ?

`transition` гэдэг нь CSS property-ийн өөрчлөлтийг шууд биш, тодорхой хугацаанд аажмаар өөрчлөх боломж юм.

Жишээлбэл:

- Button дээр mouse аваачихад өнгө аажмаар өөрчлөгдөх.
- Зураг дээр mouse аваачихад томрох.
- Card дээр mouse аваачихад дээш хөдлөх.
- Navigation menu-ийн өнгө зөөлөн өөрчлөгдөх.

## 2. transition

`transition` нь CSS property-ийн өөрчлөлтийг зөөлөн болгоно.

### HTML

```html
<button class="btn">Click Me</button>
```

### CSS

```css
.btn {
    background-color: blue;
    color: white;
    padding: 15px 30px;
    border: none;

    transition: 0.5s;
}

.btn:hover {
    background-color: red;
}
```

Үр дүн:

- Mouse аваачихад button-ийн өнгө өөрчлөгдөнө.
- Өнгө 0.5 секундын хугацаанд аажмаар солигдоно.

## 3. transition-duration

`transition-duration` нь transition хэдэн секунд үргэлжлэхийг тодорхойлно.

```css
.btn {
    background-color: blue;
    transition-duration: 1s;
}

.btn:hover {
    background-color: red;
}
```

| Утга | Хугацаа |
|---|---|
| `0.2s` | 0.2 секунд |
| `0.5s` | 0.5 секунд |
| `1s` | 1 секунд |
| `2s` | 2 секунд |

## 4. transition-property

`transition-property` нь яг ямар CSS property-д transition үйлчлэхийг тодорхойлно.

```css
.box {
    background-color: blue;
    width: 150px;

    transition-property: background-color;
    transition-duration: 1s;
}

.box:hover {
    background-color: red;
    width: 250px;
}
```

Энэ жишээнд:

- Background color аажмаар өөрчлөгдөнө.
- Width шууд өөрчлөгдөнө.

Бүх property-д transition өгөх бол:

```css
.box {
    transition-property: all;
    transition-duration: 1s;
}
```

## 5. transition-timing-function

Энэ property нь transition хэрхэн хурдасч, удаашрахыг тодорхойлдог.

| Утга | Тайлбар |
|---|---|
| `ease` | Эхэндээ удаан, дунд хэсэгт хурдан, төгсгөлдөө удаан |
| `linear` | Нэгэн жигд хурдтай |
| `ease-in` | Удаанаар эхэлж, хурд нэмэгдэнэ |
| `ease-out` | Хурдан эхэлж, удааширна |
| `ease-in-out` | Эхлэл болон төгсгөлдөө удаан |

Жишээ:

```css
.box {
    width: 150px;
    height: 150px;
    background-color: blue;

    transition: width 1s ease-in-out;
}

.box:hover {
    width: 300px;
}
```

## 6. transition-delay

`transition-delay` нь transition эхлэхээс өмнө хэдий хугацаанд хүлээхийг тодорхойлно.

```css
.box {
    width: 150px;
    height: 150px;
    background-color: blue;

    transition: background-color 1s;
    transition-delay: 0.5s;
}

.box:hover {
    background-color: red;
}
```

Mouse аваачсаны дараа 0.5 секунд хүлээгээд өнгө өөрчлөгдөж эхэлнэ.

## 7. Transition Shorthand

Дээрх property-уудыг нэг мөрөөр бичиж болно.

Бичигдэх хэлбэр:

```css
transition: property duration timing-function delay;
```

Жишээ:

```css
.box {
    transition: background-color 1s ease-in-out 0.5s;
}
```

Тайлбар:

- `background-color` — ямар property өөрчлөгдөх.
- `1s` — өөрчлөлтийн хугацаа.
- `ease-in-out` — хөдөлгөөний хурдны хэлбэр.
- `0.5s` — эхлэхээс өмнөх хүлээлт.

Бүх property-д transition өгөх:

```css
.box {
    transition: all 0.5s ease;
}
```

## 8. Button Hover Animation

### HTML

```html
<button class="button">Get Started</button>
```

### CSS

```css
.button {
    background-color: dodgerblue;
    color: white;
    padding: 15px 30px;
    border: none;
    border-radius: 10px;
    font-size: 18px;
    cursor: pointer;

    transition: all 0.3s ease;
}

.button:hover {
    background-color: darkblue;
    transform: scale(1.1);
}
```

Энэ жишээнд:

- Button-ийн өнгө өөрчлөгдөнө.
- Button бага зэрэг томорно.
- Өөрчлөлт 0.3 секундэд зөөлөн явагдана.

`transform: scale(1.1)` нь элементийг анхны хэмжээнээс нь 1.1 дахин томруулна.

## 9. Profile Card Hover

### HTML

```html
<div class="card">
    <img src="images/profile.jpg" alt="Profile">

    <h2>My Profile</h2>

    <p>Frontend Developer</p>

    <button>View Profile</button>
</div>
```

### CSS

```css
.card {
    width: 250px;
    padding: 20px;
    border: 2px solid #ddd;
    border-radius: 15px;
    text-align: center;

    transition: all 0.3s ease;
}

.card img {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    object-fit: cover;
}

.card:hover {
    transform: translateY(-10px);
    box-shadow: 0 10px 20px gray;
}

.card button {
    background-color: blue;
    color: white;
    padding: 10px 20px;
    border: none;
    border-radius: 5px;

    transition: background-color 0.3s ease;
}

.card button:hover {
    background-color: darkblue;
}
```

Энэ жишээнд:

- Card дээр mouse аваачихад дээш хөдлөнө.
- Shadow нэмэгдэнэ.
- Button-ийн өнгө зөөлөн өөрчлөгдөнө.

## 10. Практик даалгаврууд

### Дасгал 1 — Simple Button

Button үүсгэ.

Шаардлага:

- Background: blue.
- Hover үед red.
- Transition duration: `0.5s`.

### Дасгал 2 — Button Size

Button үүсгэ.

Шаардлага:

- Эхний хэмжээ: `150px`.
- Hover үед `200px` өргөнтэй болно.
- Transition: `1s`.

### Дасгал 3 — Transition Timing

4 ширхэг box үүсгэ.

Шаардлага:

- Box 1: `ease`
- Box 2: `linear`
- Box 3: `ease-in`
- Box 4: `ease-out`

Бүгд hover үед өргөнөө `300px` болгодог байхаар хий.

### Дасгал 4 — Transition Delay

Box үүсгэ.

Шаардлага:

- Эхний өнгө: blue.
- Hover үед green.
- Duration: `1s`.
- Delay: `0.5s`.

### Дасгал 5 — Image Hover

3 зурагтай gallery хий.

Шаардлага:

- Зураг бүр `200px × 200px`.
- Hover үед зураг томорно.
- `transform: scale(1.1)` ашигла.
- Transition: `0.5s`.

### Дасгал 6 — Profile Card

Profile card үүсгэ.

Шаардлага:

- Зураг.
- Нэр.
- Мэргэжил.
- Button.
- Hover үед card дээш хөдлөх.
- Shadow нэмэгдэх.
- Button-ийн өнгө өөрчлөгдөх.

### Дасгал 7 — Navigation Hover

Navigation bar үүсгэ.

Шаардлага:

- Home
- About
- Services
- Contact

Mouse аваачихад:

- Text-ийн өнгө өөрчлөгдөх.
- Доогуур нь зураас гарч ирэх.
- Transition ашиглах.

### Дасгал 8 — Mini Website

Өмнөх хичээлүүдийн мэдлэгээ ашиглан жижиг website бүтээ.

Шаардлага:

- Navigation bar.
- Hero section.
- 3 Profile card.
- Image gallery.
- Contact form.
- Button hover effect.
- Card hover effect.
- Image hover effect.

## 11. Хичээлийн дүгнэлт

| Property | Үүрэг |
|---|---|
| `transition` | Transition-ийн shorthand |
| `transition-duration` | Өөрчлөлтийн хугацаа |
| `transition-property` | Ямар property өөрчлөгдөх |
| `transition-timing-function` | Хөдөлгөөний хурдны хэлбэр |
| `transition-delay` | Эхлэхээс өмнөх хүлээлт |

**Санах зүйл:** Transition нь CSS property-ийн өөрчлөлтийг зөөлөн, аажмаар харуулахад ашиглагддаг.

