# CSS — LESSON 9
## Flexbox (Flexible Box Layout)

---

## 1. Flexbox гэж юу вэ?

Flexbox гэдэг нь HTML элементүүдийг нэг контейнер дотор уян хатан байдлаар байрлуулах CSS layout систем юм.

Flexbox ашиглан:
- Элементүүдийг нэг мөрөнд байрлуулах.
- Элементүүдийг босоо чиглэлд байрлуулах.
- Элементүүдийг голд байрлуулах.
- Элементүүдийн хооронд зай үүсгэх.
- Navigation bar хийх.
- Profile card-уудыг зэрэгцүүлэн байрлуулах боломжтой.

### Жишээ:

```html
<div class="container">
    <div class="box">Box 1</div>
    <div class="box">Box 2</div>
    <div class="box">Box 3</div>
</div>
```

```css
.container {
    display: flex;
}

.box {
    width: 100px;
    height: 100px;
    background-color: lightblue;
    border: 2px solid black;
}
```

`display: flex;` ашигласнаар container-ийн шууд хүүхэд элементүүд Flexbox layout-д орно.

---

## 2. Flex Container ба Flex Items

Flexbox-д хоёр чухал ойлголт байдаг.

### Flex Container

`display: flex;` property авсан эцэг элемент.

### Flex Items

Flex Container-ийн шууд дотор байрлаж байгаа хүүхэд элементүүд.

Жишээ:

```html
<div class="container">
    <div class="box">1</div>
    <div class="box">2</div>
    <div class="box">3</div>
</div>
```

```css
.container {
    display: flex;
}
```

- `.container` → Flex Container
- `.box` → Flex Items

---

## 3. flex-direction

`flex-direction` нь Flex Items-үүдийг ямар чиглэлд байрлуулахыг шийддэг.

Үндсэн 4 утгатай.

### 1. row

Элементүүдийг зүүнээс баруун тийш нэг мөрөнд байрлуулна.

```css
.container {
    display: flex;
    flex-direction: row;
}
```

### 2. column

Элементүүдийг дээрээс доош босоо чиглэлд байрлуулна.

```css
.container {
    display: flex;
    flex-direction: column;
}
```

### 3. row-reverse

Элементүүдийн дарааллыг урвуу болгож нэг мөрөнд байрлуулна.

```css
.container {
    display: flex;
    flex-direction: row-reverse;
}
```

### 4. column-reverse

Элементүүдийн дарааллыг урвуу болгож босоо чиглэлд байрлуулна.

```css
.container {
    display: flex;
    flex-direction: column-reverse;
}
```

Анхдагч утга нь `row` байдаг.

---

## 4. justify-content

`justify-content` нь Flexbox-ийн үндсэн тэнхлэгийн дагуу элементүүдийг хэрхэн байрлуулахыг шийддэг.

### 1. flex-start

Элементүүдийг үндсэн тэнхлэгийн эхлэлд байрлуулна.

```css
.container {
    display: flex;
    justify-content: flex-start;
}
```

### 2. center

Элементүүдийг голд байрлуулна.

```css
.container {
    display: flex;
    justify-content: center;
}
```

### 3. flex-end

Элементүүдийг үндсэн тэнхлэгийн төгсгөлд байрлуулна.

```css
.container {
    display: flex;
    justify-content: flex-end;
}
```

### 4. space-between

Эхний болон сүүлийн элементүүдийг хоёр захад байрлуулж, дунд хэсгийн зайг тэнцүү хуваарилна.

```css
.container {
    display: flex;
    justify-content: space-between;
}
```

### 5. space-around

Элемент бүрийн хоёр талд зай үүсгэнэ.

```css
.container {
    display: flex;
    justify-content: space-around;
}
```

### 6. space-evenly

Элементүүдийн хооронд болон контейнерийн захуудтай үүсэх зайг тэнцүү болгоно.

```css
.container {
    display: flex;
    justify-content: space-evenly;
}
```

---

## 5. align-items

`align-items` нь Flexbox-ийн хөндлөн тэнхлэгийн дагуу элементүүдийг хэрхэн байрлуулахыг шийддэг.

### 1. flex-start

Хөндлөн тэнхлэгийн эхлэлд байрлуулна.

```css
.container {
    display: flex;
    align-items: flex-start;
}
```

### 2. center

Хөндлөн тэнхлэгийн голд байрлуулна.

```css
.container {
    display: flex;
    align-items: center;
}
```

### 3. flex-end

Хөндлөн тэнхлэгийн төгсгөлд байрлуулна.

```css
.container {
    display: flex;
    align-items: flex-end;
}
```

### 4. stretch

Элементүүдийг хөндлөн тэнхлэгийн дагуу боломжтой хэмжээнд сунгана.

```css
.container {
    display: flex;
    align-items: stretch;
}
```

### 5. baseline

Элементүүдийн текстийн baseline-ийг тааруулна.

```css
.container {
    display: flex;
    align-items: baseline;
}
```

Анхдагч утга нь `stretch` байдаг.

---

## 6. gap

`gap` нь Flex Items хоорондын зайг тохируулдаг.

```css
.container {
    display: flex;
    gap: 20px;
}
```

Ингэснээр элементүүдийн хооронд 20px зай үүснэ.

Мөн босоо болон хэвтээ зайг тусад нь тохируулж болно.

```css
.container {
    display: flex;
    row-gap: 20px;
    column-gap: 30px;
}
```

- `row-gap` → Мөрүүдийн хоорондох зай.
- `column-gap` → Багануудын хоорондох зай.

---

## 7. Flexbox ашиглан элементүүдийг голд байрлуулах

Flexbox-ийн хамгийн түгээмэл хэрэглээний нэг бол элементийг container-ийн яг голд байрлуулах юм.

```html
<div class="container">
    <div class="box">Hello World</div>
</div>
```

```css
.container {
    width: 800px;
    height: 500px;
    background-color: lightgray;

    display: flex;
    justify-content: center;
    align-items: center;
}

.box {
    width: 150px;
    height: 150px;
    background-color: dodgerblue;
}
```

Энд:

- `justify-content: center;` → Үндсэн тэнхлэгийн голд байрлуулна.
- `align-items: center;` → Хөндлөн тэнхлэгийн голд байрлуулна.

Ингэснээр box container-ийн яг голд байрлана.

---

## 8. Flexbox дотор Flexbox ашиглах

Flexbox-ийг өөр Flexbox-ийн дотор ашиглаж болно.

```html
<div class="container">
    <div class="box">Box 1</div>
    <div class="box">Box 2</div>
    <div class="box">Box 3</div>
</div>
```

```css
.container {
    display: flex;
    justify-content: center;
    gap: 20px;
}

.box {
    width: 120px;
    height: 120px;
    background-color: dodgerblue;
    color: white;

    display: flex;
    justify-content: center;
    align-items: center;
}
```

Энд:

- `.container` нь 3 box-ийг нэг мөрөнд байрлуулна.
- `.box` бүр өөрийн доторх текстийг голд байрлуулна.

---

# 9. Дадлага ажил (Assignments)

### Даалгавар 1 — Horizontal Layout

3 ширхэг box үүсгэ.

Шаардлага:
- Бүх box нэг мөрөнд байрлах.
- Box бүр 150px өргөнтэй.
- Box бүр 150px өндөртэй.
- Өөр өөр background color-той байх.
- Хоорондоо 20px зайтай байх.

Ашиглах property:
- `display`
- `flex-direction`
- `gap`

### Даалгавар 2 — Vertical Layout

3 ширхэг box-ийг босоо байрлалд оруул.

Шаардлага:
- `flex-direction: column;` ашиглах.
- Box бүр 100px × 100px байх.
- Хоорондоо 15px зайтай байх.

### Даалгавар 3 — Center Layout

Нэг container үүсгээд дотор нь 3 box байрлуул.

Шаардлага:
- Container-ийн өргөн 800px.
- Container-ийн өндөр 500px.
- Box-уудыг хэвтээ болон босоо чиглэлд голд байрлуулах.
- `justify-content` болон `align-items` ашиглах.

### Даалгавар 4 — Navigation Bar

Дараах navigation bar-ийг Flexbox ашиглан бүтээ.

```text
My Website          Home   About   Services   Contact
```

Шаардлага:
- Logo зүүн талд байх.
- Menu баруун талд байх.
- Menu item-ууд нэг мөрөнд байх.
- Хоорондоо 25px зайтай байх.
- `justify-content: space-between;` ашиглах.

### Даалгавар 5 — Profile Cards

3 ширхэг Profile Card-ийг нэг мөрөнд байрлуул.

Card бүр:
- 250px өргөнтэй.
- 350px өндөртэй.
- Өөрийн зурагтай.
- Нэртэй.
- Товч тайлбартай.
- Border болон border-radius-тэй байх.

Шаардлага:
- Flexbox ашиглах.
- Card-уудыг нэг мөрөнд байрлуулах.
- Хооронд нь 20px зайтай байлгах.

---

# 10. Lesson 9 — Дүгнэлт

Энэ хичээлээр дараах CSS property-нуудыг сурлаа.

| Property | Үүрэг |
|---|---|
| `display: flex` | Flexbox идэвхжүүлэх |
| `flex-direction` | Элементүүдийн чиглэл |
| `justify-content` | Үндсэн тэнхлэгийн байрлал |
| `align-items` | Хөндлөн тэнхлэгийн байрлал |
| `gap` | Элементүүдийн хоорондох зай |
| `row-gap` | Мөрүүдийн хоорондох зай |
| `column-gap` | Багануудын хоорондох зай |

## Санах зүйлс

- Flexbox нь HTML элементүүдийг уян хатан байрлуулахад ашиглагддаг.
- `display: flex` нь тухайн элементийг Flex Container болгоно.
- `justify-content` нь үндсэн тэнхлэгийн дагуу байрлуулна.
- `align-items` нь хөндлөн тэнхлэгийн дагуу байрлуулна.
- `flex-direction` нь үндсэн тэнхлэгийн чиглэлийг өөрчилнө.
- `gap` нь элементүүдийн хооронд зай үүсгэнэ.

---

