# CSS — LESSON 14: Box Model

## 1. Box Model гэж юу вэ?

CSS дээр HTML element бүрийг тэгш өнцөгт хайрцаг буюу **Box** гэж үздэг.

CSS Box Model нь element-ийн хэмжээ болон эргэн тойрны зай хэрхэн бүрддэгийг тодорхойлдог.

Box Model нь үндсэн 4 хэсэгтэй:

1. **Content** — Element-ийн үндсэн агуулга.
2. **Padding** — Content болон border-ийн хоорондох дотоод зай.
3. **Border** — Element-ийн хүрээ.
4. **Margin** — Element-ийн гаднах зай.

## 2. Content

Content бол HTML element-ийн үндсэн агуулга юм.

Жишээ нь текст, зураг болон бусад HTML element байж болно.

```html
<div class="box">
    Hello World!
</div>
```

```css
.box {
    width: 200px;
    height: 100px;
    background-color: lightblue;
}
```

- `width` — Content-ийн өргөн.
- `height` — Content-ийн өндөр.

Default тохиргоо болох `box-sizing: content-box` үед width болон height нь зөвхөн content-ийн хэмжээг заана.

## 3. Padding

Padding нь content-ийн эргэн тойрон дахь дотоод зай юм.

```css
.box {
    width: 200px;
    height: 100px;
    padding: 20px;
    background-color: lightblue;
}
```

`padding: 20px` гэдэг нь content-ийн дөрвөн талд 20px зай гаргана гэсэн үг.

Padding-ийн тал бүрийг тусад нь тохируулж болно.

```css
.box {
    padding-top: 10px;
    padding-right: 20px;
    padding-bottom: 30px;
    padding-left: 40px;
}
```

## 4. Border

Border нь element-ийн хүрээ юм.

```css
.box {
    width: 200px;
    height: 100px;
    padding: 20px;
    border: 5px solid black;
}
```

Border-ийн үндсэн тохиргоонууд:

- `border-width` — Хүрээний зузаан.
- `border-style` — Хүрээний төрөл.
- `border-color` — Хүрээний өнгө.
- `border-radius` — Хүрээний буланг дугуйруулах.

Жишээ:

```css
.box {
    border: 3px solid red;
    border-radius: 15px;
}
```

## 5. Margin

Margin нь element-ийн гаднах зай юм.

```css
.box {
    width: 200px;
    height: 100px;
    margin: 30px;
    background-color: lightblue;
}
```

`margin: 30px` гэдэг нь element-ийн дөрвөн талд 30px гаднах зай гаргана гэсэн үг.

Margin-ийн тал бүрийг тусад нь тохируулж болно.

```css
.box {
    margin-top: 10px;
    margin-right: 20px;
    margin-bottom: 30px;
    margin-left: 40px;
}
```

## 6. Box Model-ийн нийт хэмжээг тооцоолох

Дараах CSS кодыг харъя.

```css
.box {
    width: 200px;
    height: 100px;
    padding: 20px;
    border: 5px solid black;
    margin: 30px;
}
```

Default `box-sizing: content-box` үед нийт хэмжээг дараах байдлаар тооцно.

### Нийт өргөн

```text
Content width  = 200px

Padding left   = 20px
Padding right  = 20px

Border left    = 5px
Border right   = 5px

Margin left    = 30px
Margin right   = 30px
```

Тооцоолол:

```text
200 + 20 + 20 + 5 + 5 + 30 + 30 = 310px
```

### Нийт өндөр

```text
Content height = 100px

Padding top    = 20px
Padding bottom = 20px

Border top     = 5px
Border bottom  = 5px

Margin top     = 30px
Margin bottom  = 30px
```

Тооцоолол:

```text
100 + 20 + 20 + 5 + 5 + 30 + 30 = 210px
```

**Үр дүн:**

- Нийт өргөн: 310px
- Нийт өндөр: 210px

Анхаарах зүйл: Margin нь element-ийн өөрийн box-ийн хэмжээнд орохгүй. Харин бусад element-ээс тусгаарлах гаднах зайг нэмэгдүүлдэг.

## 7. Box Model-ийн бодит жишээ

HTML:

```html
<div class="box">
    <h2>My Profile</h2>
    <p>Welcome to my website!</p>
</div>
```

CSS:

```css
.box {
    width: 300px;
    padding: 20px;
    border: 3px solid black;
    margin: 30px;
    background-color: lightblue;
}
```

Энэ жишээнд:

- Content — h2 болон p текстүүд.
- Padding — Текст болон хүрээний хоорондох зай.
- Border — Хар хүрээ.
- Margin — Хайрцгийн гаднах зай.

## 8. Browser DevTools дээр Box Model харах

Browser-ийн DevTools ашиглан element-ийн Box Model-ийг шалгаж болно.

Алхам:

1. Website-ээ browser дээр нээнэ.
2. Шалгах element дээрээ mouse-ийн баруун товч дарна.
3. `Inspect` сонгоно.
4. DevTools дотроос `Computed` хэсэг рүү орно.
5. Box Model diagram-ийг харна.

Эндээс дараах хэмжээнүүдийг харж болно:

- Content
- Padding
- Border
- Margin

Энэ нь CSS дээр element-ийн хэмжээ яагаад өөр харагдаж байгааг ойлгоход тусална.

## 9. Практик даалгаврууд

### Дасгал 1 — Basic Box Model

HTML дээр нэг div үүсгэ.

CSS шаардлага:

- Width: 200px
- Height: 100px
- Padding: 20px
- Border: 5px solid black
- Margin: 30px
- Background color: lightblue

### Дасгал 2 — Хоёр Box харьцуулах

Хоёр div үүсгэ.

**Box 1:**
- Width: 200px
- Padding: 10px
- Border: 5px solid red

**Box 2:**
- Width: 200px
- Padding: 30px
- Border: 5px solid blue

Хоёр box-ийн гаднах өргөн яагаад өөр байгааг тайлбарла.

### Дасгал 3 — Profile Card

Profile card хий.

Шаардлага:

- Width: 300px
- Padding: 20px
- Border: 2px solid black
- Margin: 30px
- Border-radius: 15px
- Background color: lightblue

Дотор нь:

- Profile зураг
- Нэр
- Мэргэжил
- Товч тайлбар

### Дасгал 4 — Three Boxes

Гурван box үүсгэ.

Шаардлага:

- Box бүр өөр background color-той.
- Өөр өөр padding ашигла.
- Border-ийг өөр өөр өнгөтэй болго.
- Margin ашиглан хооронд нь зай гарга.

### Дасгал 5 — Нийт хэмжээг тооцоол

Дараах CSS-ийн нийт өргөн болон өндрийг тооцоолоорой.

```css
.box {
    width: 250px;
    height: 150px;
    padding: 15px;
    border: 4px solid black;
    margin: 20px;
}
```

### Дасгал 6 — DevTools

Өмнө хийсэн website-ээсээ нэг element сонгоод DevTools ашиглан:

- Content
- Padding
- Border
- Margin

хэмжээнүүдийг олж хараарай.

## 10. Хичээлийн дүгнэлт

| Property | Үүрэг |
|---|---|
| `content` | Үндсэн агуулга |
| `padding` | Дотоод зай |
| `border` | Хүрээ |
| `margin` | Гаднах зай |
| `width` | Өргөн |
| `height` | Өндөр |

**Санах зүйл:**

CSS Box Model-ийг сайн ойлговол website-ийн layout, card, button, container зэрэг element-ийн хэмжээ болон зайг зөв тохируулахад илүү амар болно.

