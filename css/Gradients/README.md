# CSS — LESSON 22
## CSS Gradients

Энэ хичээлээр CSS ашиглан олон өнгийг хооронд нь уусгаж, Gradient Background болон Gradient Text үүсгэж сурна.

CSS Gradient нь ямар нэгэн зураг ашиглахгүйгээр олон өнгийн background үүсгэх боломж олгодог.

---

## 1. Linear Gradient

`linear-gradient()` нь өнгөнүүдийг тодорхой чиглэлд шилжүүлж харуулдаг.

### Жишээ

```html
<div class="box"></div>
```

```css
.box {
    width: 300px;
    height: 200px;

    background: linear-gradient(red, blue);
}
```

Энд:
- Дээд хэсэгт улаан өнгө байна.
- Доод хэсэгт цэнхэр өнгө байна.
- Хоёр өнгө хоорондоо аажмаар шилжинэ.

**Санах зүйл:** `linear-gradient()`-ийг `background` эсвэл `background-image` property дотор ашиглана.

---

## 2. Gradient Direction

Gradient-ийн чиглэлийг өөрчилж болно.

```css
.box1 {
    background: linear-gradient(to right, red, blue);
}

.box2 {
    background: linear-gradient(to left, red, blue);
}

.box3 {
    background: linear-gradient(to bottom, red, blue);
}

.box4 {
    background: linear-gradient(to top, red, blue);
}
```

| Утга | Чиглэл |
|---|---|
| `to right` | Зүүнээс баруун |
| `to left` | Баруунаас зүүн |
| `to bottom` | Дээрээс доош |
| `to top` | Доороос дээш |

### Өнцөг ашиглах

Градус ашиглан gradient-ийн чиглэлийг илүү нарийн тохируулж болно.

```css
.box {
    background: linear-gradient(45deg, red, blue);
}
```

Жишээ:

```css
.box1 {
    background: linear-gradient(90deg, red, blue);
}

.box2 {
    background: linear-gradient(180deg, red, blue);
}

.box3 {
    background: linear-gradient(45deg, red, blue);
}
```

---

## 3. Multiple Colors

Зөвхөн хоёр өнгө ашиглах албагүй. Гурав болон түүнээс олон өнгө ашиглаж болно.

```css
.box {
    background: linear-gradient(
        to right,
        red,
        yellow,
        green,
        blue
    );
}
```

Өөр жишээ:

```css
.box {
    background: linear-gradient(
        90deg,
        purple,
        blue,
        pink
    );
}
```

---

## 4. Color Stop

Color stop нь тухайн өнгө Gradient дотор хаана байрлахыг хувиар тохируулах боломж юм.

```css
.box {
    background: linear-gradient(
        to right,
        red 0%,
        yellow 50%,
        blue 100%
    );
}
```

Энд:

- `red 0%` → эхлэл хэсэгт улаан.
- `yellow 50%` → дунд хэсэгт шар.
- `blue 100%` → төгсгөл хэсэгт цэнхэр.

Өөр жишээ:

```css
.box {
    background: linear-gradient(
        to right,
        red 0%,
        red 30%,
        blue 70%,
        blue 100%
    );
}
```

Ингэснээр өнгөний шилжилтийн байрлалыг удирдаж болно.

---

## 5. Radial Gradient

`radial-gradient()` нь өнгийг төвөөс гадагш дугуй эсвэл эллипс хэлбэрээр тараадаг.

```css
.box {
    width: 300px;
    height: 200px;

    background: radial-gradient(red, blue);
}
```

Энд:
- Төв хэсэгт улаан өнгө байна.
- Гадагшлах тусам цэнхэр өнгө рүү шилжинэ.

### Circle ашиглах

```css
.box {
    background: radial-gradient(
        circle,
        yellow,
        orange,
        red
    );
}
```

`circle` нь дугуй хэлбэрийн Gradient үүсгэнэ.

### Ellipse ашиглах

```css
.box {
    background: radial-gradient(
        ellipse,
        white,
        blue
    );
}
```

`ellipse` нь эллипс хэлбэрийн Gradient үүсгэнэ.

---

## 6. Conic Gradient

`conic-gradient()` нь өнгийг төв цэгийг тойруулан өнцгийн дагуу тараадаг.

```css
.box {
    width: 250px;
    height: 250px;

    background: conic-gradient(
        red,
        yellow,
        green,
        blue,
        red
    );

    border-radius: 50%;
}
```

### Эхлэх өнцгийг өөрчлөх

```css
.box {
    background: conic-gradient(
        from 90deg,
        red,
        yellow,
        blue,
        red
    );
}
```

`from 90deg` нь Gradient эхлэх өнцгийг өөрчилнө.

---

## 7. Gradient Button

Gradient ашиглан вебсайтын товч хийж болно.

### HTML

```html
<button class="btn">Get Started</button>
```

### CSS

```css
.btn {
    padding: 15px 30px;

    border: none;
    border-radius: 10px;

    background: linear-gradient(
        to right,
        purple,
        blue
    );

    color: white;
    font-size: 18px;

    cursor: pointer;
}
```

### Hover эффект

```css
.btn {
    background: linear-gradient(
        to right,
        purple,
        blue
    );

    transition: 0.3s;
}

.btn:hover {
    background: linear-gradient(
        to right,
        red,
        orange
    );
}
```

---

## 8. Gradient Card

### HTML

```html
<div class="card">
    <h2>Cyber Security</h2>

    <p>Learn about web security.</p>

    <button>Learn More</button>
</div>
```

### CSS

```css
.card {
    width: 300px;
    padding: 30px;

    border-radius: 15px;

    background: linear-gradient(
        135deg,
        purple,
        blue
    );

    color: white;

    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
}

.card button {
    padding: 10px 20px;

    border: none;
    border-radius: 8px;

    background: white;
    color: blue;

    cursor: pointer;
}
```

---

## 9. Gradient Text

Gradient-ийг текст дээр ашиглаж болно.

### HTML

```html
<h1 class="gradient-text">Cyber Security</h1>
```

### CSS

```css
.gradient-text {
    background: linear-gradient(
        to right,
        purple,
        blue,
        red
    );

    background-clip: text;
    -webkit-background-clip: text;

    color: transparent;
}
```

Энд:

- `background-clip: text` → Background-ийн өнгийг текстийн хэлбэрээр харуулна.
- `color: transparent` → Текстийн үндсэн өнгийг тунгалаг болгоно.

Ингэснээр текст Gradient өнгөтэй харагдана.

---

# 10. Дасгал ажил

### Дасгал 1 — Basic Linear Gradient

- 300px өргөнтэй div үүсгэ.
- 200px өндөртэй байг.
- Улаанаас цэнхэр рүү шилждэг Gradient хий.

### Дасгал 2 — Gradient Direction

Дөрвөн div үүсгээд дараах чиглэлүүдийг турш:

- `to right`
- `to left`
- `to top`
- `to bottom`

### Дасгал 3 — Multiple Colors

Дараах өнгүүдийг ашиглан Gradient хий:

- Purple
- Blue
- Pink
- Orange

### Дасгал 4 — Color Stop

`0%`, `30%`, `70%`, `100%` ашиглан өнгөний байрлалыг өөрчил.

### Дасгал 5 — Radial Gradient

- 300px хэмжээтэй div үүсгэ.
- `radial-gradient()` ашигла.
- Төвөөс гадагш өнгө шилжүүл.

### Дасгал 6 — Conic Gradient

- 250px хэмжээтэй div үүсгэ.
- `border-radius: 50%` ашигла.
- `conic-gradient()` ашиглан өнгөт дугуй үүсгэ.

### Дасгал 7 — Gradient Button

Дараах шаардлагатай товч хий:

- Gradient background.
- Цагаан текст.
- Border radius.
- Hover үед өнгө өөрчлөгдөх.

### Дасгал 8 — Gradient Text

`Cyber Security` гэсэн гарчиг үүсгээд Gradient текст болго.

### Дасгал 9 — Mini Project: Gradient Profile Card

Дараах шаардлагатай Profile Card бүтээ:

1. Profile зурагтай.
2. Нэр болон мэргэжилтэй.
3. Card-ийн background Gradient байна.
4. Button Gradient background-тай байна.
5. Card shadow-той байна.
6. Button hover эффекттэй байна.

---

# 11. Энэ хичээлээр сурсан зүйлс

| CSS Property / Function | Үүрэг |
|---|---|
| `linear-gradient()` | Шулуун чиглэлд өнгө шилжүүлэх |
| `radial-gradient()` | Төвөөс гадагш өнгө шилжүүлэх |
| `conic-gradient()` | Төвийг тойруулан өнгө шилжүүлэх |
| `background-clip` | Background-ийг текстийн хэлбэрээр харуулах |
| `color: transparent` | Текстийн үндсэн өнгийг тунгалаг болгох |

