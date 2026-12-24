# CSS — LESSON 8
## Position (static, relative, absolute, fixed, sticky)

Энэ хичээлээр HTML элементүүдийг веб хуудсан дээр хүссэн байрлалд нь байрлуулж сурна.

### Өнөөдрийн зорилго

- HTML элементүүдийн байрлалыг өөрчлөх.
- Нэг элементийн дээр өөр элемент байрлуулах.
- Scroll хийх үед элементүүдийг тогтмол байрлуулах.
- Website-ийн navigation bar болон profile card хийх.

---

# 1. Position гэж юу вэ?

`position` бол HTML элементүүдийг веб хуудсан дээр хэрхэн байрлуулахыг удирддаг CSS property юм.

Жишээ нь:

- Зургийн дээр текст байрлуулах.
- Зургийн буланд жижиг icon байрлуулах.
- Website-ийн menu-г дээд хэсэгт тогтоох.
- Scroll хийх үед navigation bar-ийг дээд талд үлдээх.

`position` нь үндсэн 5 утгатай.

| Position | Үүрэг |
|---|---|
| `static` | Үндсэн байрлал |
| `relative` | Өөрийн анхны байрлалаас харьцуулан шилжинэ |
| `absolute` | Байрлалын суурь болсон эцэг элементтэй харьцуулан байрлана |
| `fixed` | Дэлгэцтэй харьцуулан тогтмол байрлана |
| `sticky` | Scroll хийх үед тодорхой байрлалд наалдана |

---

# 2. Position: static

`static` бол HTML элементүүдийн анхдагч байрлал юм.

Өөрөөр хэлбэл, чи position огт бичээгүй байсан ч элементүүд ихэнхдээ `static` байдаг.

### HTML:

```html
<div class="box">
    Box 1
</div>

<div class="box">
    Box 2
</div>

<div class="box">
    Box 3
</div>
```

### CSS:

```css
.box {
    width: 150px;
    height: 100px;
    background-color: lightblue;
    border: 2px solid black;
    position: static;
}
```

Үр дүн:

- Box 1
- Box 2
- Box 3

Гурван box дарааллаараа дээрээс доош байрлана.

**Анхаарах зүйл:**

`position: static` үед `top`, `bottom`, `left`, `right` нь элементийн байрлалыг өөрчлөхгүй.

---

# 3. Position: relative

`relative` нь элементийг өөрийн анхны байрлалаас нь харьцуулан шилжүүлдэг.

### HTML:

```html
<div class="box">
    Hello World
</div>
```

### CSS:

```css
.box {
    width: 150px;
    height: 150px;
    background-color: red;

    position: relative;
    top: 50px;
    left: 100px;
}
```

### Тайлбар:

- `position: relative;` → Элементийг relative байрлалтай болгоно.
- `top: 50px;` → Анхны байрлалаасаа доош 50px шилжинэ.
- `left: 100px;` → Анхны байрлалаасаа баруун тийш 100px шилжинэ.

**Чухал ойлголт:**

Relative ашигласан үед элемент анх байсан орон зайгаа хадгалдаг.

Өөрөөр хэлбэл, Box анхны байрлалаасаа шилжсэн ч бусад элемент түүний анхны байрыг эзэлсээр байна.

---

# 4. Position: absolute

`absolute` нь элементийг байрлалын суурь болсон хамгийн ойрын position тохируулсан эцэг элементтэй харьцуулан байрлуулдаг.

### HTML:

```html
<div class="parent">

    <div class="child">
        Hello
    </div>

</div>
```

### CSS:

```css
.parent {
    width: 300px;
    height: 300px;
    background-color: lightblue;

    position: relative;
}

.child {
    width: 100px;
    height: 100px;
    background-color: red;

    position: absolute;
    top: 0;
    right: 0;
}
```

### Тайлбар:

1. `.parent` нь 300 × 300 хэмжээтэй.
2. `.parent` дээр `position: relative` өгсөн.
3. `.child` дээр `position: absolute` өгсөн.
4. `top: 0` → Parent-ийн дээд ирмэгт байрлана.
5. `right: 0` → Parent-ийн баруун ирмэгт байрлана.

Үр дүнд нь улаан дөрвөлжин цэнхэр дөрвөлжний баруун дээд буланд байрлана.

### Яагаад parent дээр relative бичсэн бэ?

Child элементийн байрлалыг parent-тай нь харьцуулж тохируулахын тулд.

**Санах дүрэм:**

```css
.parent {
    position: relative;
}

.child {
    position: absolute;
}
```

Энэ хослолыг веб хөгжүүлэлтэд маш их ашигладаг.

---

# 5. Position: fixed

`fixed` нь элементийг browser-ийн харагдаж буй дэлгэцтэй харьцуулан тогтмол байрлуулдаг.

Чи доошоо scroll хийсэн ч элемент дэлгэц дээрээ хэвээр байна.

### HTML:

```html
<button class="top-button">
    TOP
</button>
```

### CSS:

```css
.top-button {
    position: fixed;

    bottom: 20px;
    right: 20px;

    background-color: red;
    color: white;

    padding: 15px;
    border: none;
}
```

### Тайлбар:

- `position: fixed` → Дэлгэц дээр тогтмол байрлана.
- `bottom: 20px` → Дэлгэцийн доод талаас 20px зайтай.
- `right: 20px` → Дэлгэцийн баруун талаас 20px зайтай.

Үүнийг website дээрх:
- Back to top button.
- Chat button.
- Floating navigation.

зэрэгт ашигладаг.

---

# 6. Position: sticky

`sticky` нь scroll хийх үед тодорхой байрлалд хүрмэгц наалдаж үлддэг.

### HTML:

```html
<nav class="navbar">
    My Website
</nav>

<div class="content">
    <h1>Welcome</h1>
    <p>Scroll down to see the effect.</p>
</div>
```

### CSS:

```css
.navbar {
    position: sticky;
    top: 0;

    background-color: black;
    color: white;

    padding: 20px;
}

.content {
    height: 1500px;
}
```

### Тайлбар:

- `position: sticky` → Scroll хийх үед наалдаж үлдэх боломжтой болгоно.
- `top: 0` → Дэлгэцийн дээд ирмэгт хүрэхэд наалдаж үлдэнэ.
- `height: 1500px` → Scroll хийх боломжтой урт агуулга үүсгэнэ.

**Анхаарах зүйл:**

Sticky ажиллахын тулд `top`, `bottom`, `left`, `right`-ийн аль нэгийг тохируулах шаардлагатай.

Мөн эцэг элементийн хэмжээ болон `overflow` тохиргоо нь ажиллахад нөлөөлж болно.

---

# 7. Top, Bottom, Left, Right

Эдгээр нь position ашиглаж байгаа элементийн байрлалыг тохируулдаг property-ууд юм.

| Property | Үүрэг |
|---|---|
| `top: 20px` | Дээд талаас 20px |
| `bottom: 20px` | Доод талаас 20px |
| `left: 20px` | Зүүн талаас 20px |
| `right: 20px` | Баруун талаас 20px |

### Жишээ:

```css
.box {
    position: absolute;

    top: 20px;
    left: 30px;
}
```

Элемент байрлалын суурь болсон эцэг элементээсээ дээд талаас 20px, зүүн талаас 30px зайтай байрлана.

---

# 8. Практик жишээ — Profile Card

Одоо сурсан зүйлсээ нэгтгэе.

### HTML:

```html
<div class="profile">

    <img src="images/myheroacademie.jpeg" alt="My Hero">

    <span class="badge">NEW</span>

    <h2>My Profile</h2>

    <p>Welcome to my website!</p>

</div>
```

### CSS:

```css
.profile {
    width: 300px;
    padding: 20px;

    border: 2px solid black;
    border-radius: 15px;

    position: relative;
}

.profile img {
    width: 200px;
    height: 200px;

    border-radius: 50%;
    object-fit: cover;
}

.badge {
    position: absolute;

    top: 10px;
    right: 10px;

    background-color: red;
    color: white;

    padding: 5px 10px;
    border-radius: 5px;
}
```

### Энэ кодонд юу болж байна вэ?

- `.profile` → Profile Card-ийн үндсэн хайрцаг.
- `position: relative` → Badge-ийн байрлалын суурь болно.
- `.badge` → Absolute ашиглан Profile Card-ийн баруун дээд буланд байрлана.
- `top: 10px` → Дээд талаас 10px.
- `right: 10px` → Баруун талаас 10px.

Ингэснээр Profile Card-ийн баруун дээд буланд NEW гэсэн улаан тэмдэглэгээ гарна.

---

# 9. ДААЛГАВАР

Одоо өөрөө код бичиж туршаарай.

## Даалгавар 1 — Static

3 ширхэг box үүсгэ.

Шаардлага:
- Box бүр 150 × 150px.
- Өөр өөр өнгөтэй.
- `position: static` ашигла.

## Даалгавар 2 — Relative

Нэг box үүсгэ.

Шаардлага:
- Өргөн 150px.
- Өндөр 150px.
- `position: relative`.
- `top: 50px`.
- `left: 100px`.

## Даалгавар 3 — Absolute

Parent болон Child гэсэн хоёр div үүсгэ.

Шаардлага:
- Parent 300 × 300px.
- Child 100 × 100px.
- Parent дээр relative ашигла.
- Child дээр absolute ашигла.
- Child-ийг баруун дээд буланд байрлуул.

## Даалгавар 4 — Fixed

TOP гэсэн button үүсгэ.

Шаардлага:
- Дэлгэцийн баруун доод буланд байрлуул.
- Scroll хийсэн ч харагдаж байх ёстой.

## Даалгавар 5 — Sticky

Navigation bar үүсгэ.

Шаардлага:
- Дээд хэсэгт байрлана.
- Scroll хийх үед дээд талдаа наалдаж үлдэнэ.

## Даалгавар 6 — Image Badge

Зураг оруул.

Шаардлага:
- Зургийн баруун дээд буланд NEW гэсэн badge байрлуул.
- `relative` болон `absolute` ашигла.

## Даалгавар 7 — Том Challenge

Өөрийн Profile Card бүтээ.

Шаардлага:
- Profile зураг.
- Зургийн баруун дээд буланд NEW badge.
- Нэр болон тайлбар.
- Follow button.
- Card-ийн хүрээ.
- Card-ийн булан дугуй.
- Badge-ийн байрлалыг absolute ашиглан тохируулах.

---

