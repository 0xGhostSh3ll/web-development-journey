# CSS — LESSON 10
## Flexbox Advanced

---

## 1. flex-wrap

`flex-wrap` нь Flex Items-үүд container-ийн өргөнд багтахгүй үед дараагийн мөрөнд шилжих эсэхийг тохируулдаг.

### nowrap

Бүх элемент нэг мөрөнд байрлахыг оролдоно. Энэ нь анхдагч утга.

```css
.container {
    display: flex;
    flex-wrap: nowrap;
}
```

### wrap

Зай хүрэлцэхгүй бол элементүүдийг дараагийн мөрөнд шилжүүлнэ.

```css
.container {
    display: flex;
    flex-wrap: wrap;
}
```

### wrap-reverse

Элементүүдийг дараагийн мөрөнд шилжүүлэхдээ мөрүүдийн дарааллыг урвуулна.

```css
.container {
    display: flex;
    flex-wrap: wrap-reverse;
}
```

---

## 2. flex-grow

`flex-grow` нь Flex Item-д container доторх сул зайнаас хэр их хэмжээгээр авахыг тохируулдаг.

Жишээ:

```html
<div class="container">
    <div class="box box1">Box 1</div>
    <div class="box box2">Box 2</div>
    <div class="box box3">Box 3</div>
</div>
```

```css
.container {
    display: flex;
    width: 800px;
}

.box {
    height: 150px;
}

.box1 {
    background-color: red;
    flex-grow: 1;
}

.box2 {
    background-color: blue;
    flex-grow: 2;
}

.box3 {
    background-color: green;
    flex-grow: 1;
}
```

Энд:

- Box 1 → 1 хэсэг сул зай авна.
- Box 2 → 2 хэсэг сул зай авна.
- Box 3 → 1 хэсэг сул зай авна.

Сул зайг 1:2:1 харьцаагаар хуваарилна.

---

## 3. flex-shrink

`flex-shrink` нь container-ийн зай хүрэлцэхгүй үед Flex Item хэр хэмжээгээр агшихыг тохируулдаг.

Жишээ:

```css
.container {
    display: flex;
    width: 500px;
}

.box {
    width: 200px;
    height: 150px;
}

.box1 {
    background-color: red;
    flex-shrink: 1;
}

.box2 {
    background-color: blue;
    flex-shrink: 1;
}

.box3 {
    background-color: green;
    flex-shrink: 0;
}
```

Энд:

- Box 1 → Агшиж болно.
- Box 2 → Агшиж болно.
- Box 3 → Агшихгүй.

`flex-shrink: 0` нь тухайн элементийг Flexbox-ийн shrink үйлдлээр агшаахгүй гэсэн үг.

Анхдагч утга нь `1`.

---

## 4. flex-basis

`flex-basis` нь Flex Item-ийн үндсэн хэмжээг тохируулдаг.

Жишээ:

```css
.box1 {
    flex-basis: 200px;
}
```

Энэ нь тухайн box-ийн үндсэн хэмжээг 200px болгоно.

`flex-direction`-оос хамаарч үндсэн хэмжээ нь өөрчлөгдөнө.

- `row` үед → Өргөнтэй холбоотой.
- `column` үед → Өндөртэй холбоотой.

---

## 5. flex shorthand

`flex-grow`, `flex-shrink`, `flex-basis` гэсэн гурван property-г нэг мөрөнд бичиж болно.

Жишээ:

```css
.box {
    flex: 1 1 200px;
}
```

Энэ нь дараах кодтой адил:

```css
.box {
    flex-grow: 1;
    flex-shrink: 1;
    flex-basis: 200px;
}
```

Мөн:

```css
.box {
    flex: 1;
}
```

гэж бичих нь түгээмэл.

Энэ нь Flex Item-д сул зайг хуваарилан авах боломж олгодог.

---

## 6. align-self

`align-self` нь бусад Flex Item-үүдээс ялгаатайгаар зөвхөн нэг элементийн хөндлөн тэнхлэгийн байрлалыг өөрчилдөг.

Жишээ:

```html
<div class="container">
    <div class="box box1">Box 1</div>
    <div class="box box2">Box 2</div>
    <div class="box box3">Box 3</div>
</div>
```

```css
.container {
    display: flex;
    height: 400px;
    align-items: flex-start;
}

.box {
    width: 100px;
    height: 100px;
}

.box1 {
    background-color: red;
}

.box2 {
    background-color: blue;
    align-self: center;
}

.box3 {
    background-color: green;
    align-self: flex-end;
}
```

Энд:

- Box 1 → Эхлэлд байрлана.
- Box 2 → Голд байрлана.
- Box 3 → Төгсгөлд байрлана.

### align-self-ийн утгууд

- `auto`
- `flex-start`
- `center`
- `flex-end`
- `stretch`
- `baseline`

---

## 7. align-content

`align-content` нь олон мөртэй Flexbox-ийн мөрүүдийг хөндлөн тэнхлэгийн дагуу хэрхэн байрлуулахыг тохируулдаг.

Үүнийг ашиглахын тулд:

- `display: flex` байх.
- `flex-wrap: wrap` байх.
- Мөрүүдийн хооронд хуваарилах сул зай байх шаардлагатай.

Жишээ:

```css
.container {
    display: flex;
    flex-wrap: wrap;
    align-content: center;

    width: 400px;
    height: 500px;
}
```

### align-content-ийн утгууд

| Утга | Үйлдэл |
|---|---|
| `flex-start` | Мөрүүдийг эхлэлд байрлуулна |
| `center` | Мөрүүдийг голд байрлуулна |
| `flex-end` | Мөрүүдийг төгсгөлд байрлуулна |
| `space-between` | Мөрүүдийн хооронд зай үүсгэнэ |
| `space-around` | Мөрүүдийн эргэн тойронд зай үүсгэнэ |
| `space-evenly` | Бүх зайг тэнцүү болгоно |
| `stretch` | Мөрүүдийг сунгана |

### align-items ба align-content-ийн ялгаа

- `align-items` → Нэг мөр доторх элементүүдийг байрлуулна.
- `align-content` → Олон мөрийг бүхэлд нь байрлуулна.

---

# 8. Responsive Card Layout

Flexbox ашиглан Responsive Card Layout хийж болно.

### HTML

```html
<div class="container">

    <div class="card">
        <h2>HTML</h2>
        <p>Learn HTML</p>
    </div>

    <div class="card">
        <h2>CSS</h2>
        <p>Learn CSS</p>
    </div>

    <div class="card">
        <h2>JavaScript</h2>
        <p>Learn JavaScript</p>
    </div>

    <div class="card">
        <h2>Python</h2>
        <p>Learn Python</p>
    </div>

    <div class="card">
        <h2>Linux</h2>
        <p>Learn Linux</p>
    </div>

    <div class="card">
        <h2>Cyber Security</h2>
        <p>Learn Security</p>
    </div>

</div>
```

### CSS

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

.container {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;

    padding: 30px;
}

.card {
    flex: 1 1 250px;
    max-width: 300px;
    min-height: 200px;

    background-color: lightblue;
    border: 2px solid black;
    border-radius: 15px;

    padding: 20px;
    text-align: center;
}
```

### Үр дүн

- Дэлгэц өргөн үед card-ууд нэг мөрөнд хэд хэдээрээ байрлана.
- Зай хүрэлцэхгүй үед дараагийн мөрөнд шилжинэ.
- Card-уудын хооронд 20px зайтай байна.
- Card бүрийн өргөн 300px-ээс хэтрэхгүй.

---

# 9. Дадлага ажил (Assignments)

### Даалгавар 1 — Flex Wrap

6 ширхэг box үүсгэ.

Шаардлага:

- Container-ийн өргөн 500px байх.
- Box бүр 150px өргөнтэй байх.
- Box бүр 150px өндөртэй байх.
- `flex-wrap: wrap` ашиглах.
- Box-уудын хооронд 15px зайтай байх.

### Даалгавар 2 — Flex Grow

3 ширхэг box үүсгэ.

Шаардлага:

- Container-ийн өргөн 900px байх.
- Box 1 → `flex-grow: 1`
- Box 2 → `flex-grow: 2`
- Box 3 → `flex-grow: 1`

Box-уудын хэмжээ хэрхэн өөрчлөгдөж байгааг ажиглаарай.

### Даалгавар 3 — Flex Shrink

3 ширхэг box үүсгэ.

Шаардлага:

- Container-ийн өргөн 500px байх.
- Box бүрийн өргөн 200px байх.
- Box 1 болон Box 2 → `flex-shrink: 1`
- Box 3 → `flex-shrink: 0`

Аль box агшиж байгааг ажиглаарай.

### Даалгавар 4 — Align Self

3 ширхэг box үүсгэ.

Шаардлага:

- Container-ийн өндөр 400px байх.
- `align-items: flex-start` ашиглах.
- Box 2 дээр `align-self: center` ашиглах.
- Box 3 дээр `align-self: flex-end` ашиглах.

### Даалгавар 5 — Responsive Card Layout

6 ширхэг card үүсгэ.

Card бүр:

- 250px үндсэн өргөнтэй.
- 200px өндөртэй.
- Өөр background color-той.
- Border болон border-radius-тэй.

Шаардлага:

- `display: flex`
- `flex-wrap: wrap`
- `justify-content: center`
- `gap: 20px`

ашиглана.

---

# 10. Lesson 10 — Дүгнэлт

| Property | Үүрэг |
|---|---|
| `flex-wrap` | Элементүүдийг дараагийн мөрөнд шилжүүлэх |
| `flex-grow` | Сул зайг хэрхэн хуваарилах |
| `flex-shrink` | Зай хүрэлцэхгүй үед хэрхэн агших |
| `flex-basis` | Үндсэн хэмжээг тохируулах |
| `flex` | Grow, shrink, basis-ийг нэгтгэх |
| `align-self` | Нэг элементийн байрлалыг тусад нь өөрчлөх |
| `align-content` | Олон мөрийг хөндлөн тэнхлэгт байрлуулах |

## Санах зүйлс

- `flex-wrap: wrap` нь Responsive Layout хийхэд чухал.
- `flex-grow` нь сул зайг хуваарилна.
- `flex-shrink` нь зай хүрэлцэхгүй үед элементийг агшаана.
- `flex-basis` нь үндсэн хэмжээг тодорхойлно.
- `align-self` нь нэг элементийн байрлалыг өөрчилнө.
- `align-content` нь олон мөртэй Flexbox-д хэрэглэгдэнэ.

---

