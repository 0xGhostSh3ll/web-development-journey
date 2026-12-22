# CSS — LESSON 5
## Margin & Padding

### 🎯 Хичээлийн зорилго

Энэ хичээлээр CSS-ийн `margin` болон `padding` property-уудыг сурна.

Хичээлийн дараа:
- `margin` гэж юу болохыг ойлгоно.
- `padding` гэж юу болохыг ойлгоно.
- Margin болон Padding-ийн ялгааг мэддэг болно.
- Элементийн дөрвөн талд тус тусад нь зай өгч сурна.
- Элементийг хэвтээ чиглэлд голлуулж сурна.
- Profile Card бүтээж чаддаг болно.

---

## 1. Margin гэж юу вэ?

`margin` гэдэг нь HTML элементийн гаднах зай юм.

Өөрөөр хэлбэл тухайн элементийг бусад элементээс холдуулахад ашигладаг.

### Жишээ:

HTML:

```html
<h1>Hello World</h1>
<p>Welcome to my website.</p>
```

CSS:

```css
h1 {
    margin: 50px;
}

p {
    margin: 30px;
}
```

**Тайлбар:**
- `h1` элементийн гадна талд 50px зай үүснэ.
- `p` элементийн гадна талд 30px зай үүснэ.

---

## 2. Padding гэж юу вэ?

`padding` гэдэг нь HTML элементийн доторх зай юм.

Өөрөөр хэлбэл элементийн текст болон элементийн ирмэгийн хоорондох зайг тохируулдаг.

### Жишээ:

HTML:

```html
<div class="box">
    Hello World
</div>
```

CSS:

```css
.box {
    background-color: lightblue;
    padding: 30px;
}
```

**Тайлбар:**

- `background-color` — элементийн дэвсгэр өнгө.
- `padding: 30px` — текст болон элементийн ирмэгийн хооронд 30px зай үүсгэнэ.

---

## 3. Margin болон Padding-ийн ялгаа

Энэ хоёр property-ийн ялгааг сайн ойлгох хэрэгтэй.

| Property | Үүрэг |
|---|---|
| `margin` | Элементийн гаднах зай |
| `padding` | Элементийн доторх зай |

### Жишээ:

```css
.box {
    background-color: lightblue;

    margin: 30px;
    padding: 20px;
}
```

Энд:

- `margin: 30px` — box-ийн гадна талд 30px зай.
- `padding: 20px` — box-ийн дотор талд 20px зай.

---

## 4. Margin-ийн дөрвөн тал

Margin-ийг дөрвөн талаас нь тус тусад нь тохируулж болно.

```css
.box {
    margin-top: 20px;
    margin-bottom: 30px;
    margin-left: 40px;
    margin-right: 50px;
}
```

| Property | Үүрэг |
|---|---|
| `margin-top` | Дээд талын гаднах зай |
| `margin-bottom` | Доод талын гаднах зай |
| `margin-left` | Зүүн талын гаднах зай |
| `margin-right` | Баруун талын гаднах зай |

---

## 5. Padding-ийн дөрвөн тал

Padding мөн адил дөрвөн талтай.

```css
.box {
    padding-top: 20px;
    padding-bottom: 30px;
    padding-left: 40px;
    padding-right: 50px;
}
```

| Property | Үүрэг |
|---|---|
| `padding-top` | Дээд талын дотор зай |
| `padding-bottom` | Доод талын дотор зай |
| `padding-left` | Зүүн талын дотор зай |
| `padding-right` | Баруун талын дотор зай |

---

## 6. Margin-ийг богино хэлбэрээр бичих

Margin-ийг нэг мөрөөр бичиж болно.

### Бүх талд ижил зай:

```css
.box {
    margin: 20px;
}
```

Дөрвөн талдаа 20px зай өгнө.

### Дээд/доод болон зүүн/баруун:

```css
.box {
    margin: 20px 40px;
}
```

- Дээд, доод: 20px
- Зүүн, баруун: 40px

### Дээд, зүүн/баруун, доод:

```css
.box {
    margin: 10px 20px 30px;
}
```

- Дээд: 10px
- Зүүн, баруун: 20px
- Доод: 30px

### Дөрвөн талыг тус тусад нь:

```css
.box {
    margin: 10px 20px 30px 40px;
}
```

Дараалал:

1. Top — Дээд
2. Right — Баруун
3. Bottom — Доод
4. Left — Зүүн

**Санамж:** Дөрвөн утга бичихэд цагийн зүүний дагуу явдаг.

---

## 7. Padding-ийг богино хэлбэрээр бичих

Padding ч мөн Margin-тэй адилхан бичигдэнэ.

### Бүх талд ижил:

```css
.box {
    padding: 20px;
}
```

### Дээд/доод болон зүүн/баруун:

```css
.box {
    padding: 20px 40px;
}
```

### Дээд, зүүн/баруун, доод:

```css
.box {
    padding: 10px 20px 30px;
}
```

### Дөрвөн тал:

```css
.box {
    padding: 10px 20px 30px 40px;
}
```

---

## 8. Margin: auto гэж юу вэ?

`margin: auto` нь элементийг хэвтээ чиглэлд голлуулахад ашиглагддаг.

### HTML:

```html
<div class="box">
    <h1>Hello World</h1>
</div>
```

### CSS:

```css
.box {
    width: 300px;
    background-color: lightblue;
    margin: auto;
}
```

**Тайлбар:**

- `width: 300px` — элементийн өргөнийг 300px болгоно.
- `background-color` — дэвсгэр өнгө өгнө.
- `margin: auto` — элементийг хэвтээ чиглэлд голлуулна.

**Анхаарах зүйл:** Энэ жишээнд `width` өгсөн учраас элемент голд байрлаж байна.

---

# 📝 PRACTICE ASSIGNMENTS

## Даалгавар 1 — Margin

Дараах HTML кодыг ашиглаарай.

```html
<h1>Hello World</h1>
<p>This is my website.</p>
```

CSS дээр:

- `h1`-д 50px margin өг.
- `p`-д 30px margin өг.
- Үр дүнг browser дээр шалга.

## Даалгавар 2 — Padding

HTML:

```html
<div class="box">
    <h2>My First Box</h2>
    <p>Welcome to CSS!</p>
</div>
```

CSS дээр:

- Background color-ийг `lightblue` болго.
- Padding-ийг 30px болго.
- Margin-ийг 20px болго.
- Үр дүнг browser дээр шалга.

## Даалгавар 3 — Margin-ийн дөрвөн тал

Нэг `.box` үүсгээрэй.

Дараах утгуудыг ашигла:

- Дээд margin: 10px
- Баруун margin: 20px
- Доод margin: 30px
- Зүүн margin: 40px

Дараа нь эдгээрийг нэг мөрөөр бичиж үзээрэй.

## Даалгавар 4 — Padding-ийн дөрвөн тал

Нэг `.box` үүсгээд:

- Дээд padding: 10px
- Баруун padding: 20px
- Доод padding: 30px
- Зүүн padding: 40px

Эхлээд тус тусад нь бичээд, дараа нь нэг мөрөөр бичиж туршаарай.

## Даалгавар 5 — Box Center

HTML:

```html
<div class="container">
    <h1>Welcome</h1>
    <p>Hello CSS</p>
</div>
```

CSS дээр:

- `.container`-ийн өргөнийг 400px болго.
- Background color-ийг `lightgreen` болго.
- Padding-ийг 30px болго.
- `margin: auto` ашиглан голлуул.

## Даалгавар 6 — Multiple Boxes

HTML:

```html
<div class="box box1">
    Box 1
</div>

<div class="box box2">
    Box 2
</div>

<div class="box box3">
    Box 3
</div>
```

CSS дээр:

- Box бүрт өөр background color өг.
- Box бүрт өөр margin өг.
- Box бүрт өөр padding өг.
- Box