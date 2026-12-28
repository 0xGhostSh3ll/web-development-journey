# CSS — LESSON 21
## Box Shadow & Text Shadow

Энэ хичээлээр CSS ашиглан HTML элемент болон текстэд сүүдэр үүсгэж сурна.

---

## 1. Box Shadow гэж юу вэ?

`box-shadow` нь HTML элементийн гадна талд сүүдэр үүсгэдэг CSS property юм.

### Жишээ

```html
<div class="box">
    Hello CSS
</div>
```

```css
.box {
    width: 200px;
    height: 150px;
    background-color: lightblue;

    box-shadow: 10px 10px 5px gray;
}
```

### Box Shadow-ийн бүтэц

```css
box-shadow: x-offset y-offset blur-radius color;
```

| Утга | Үүрэг |
|---|---|
| `x-offset` | Сүүдрийг хэвтээ чиглэлд шилжүүлнэ |
| `y-offset` | Сүүдрийг босоо чиглэлд шилжүүлнэ |
| `blur-radius` | Сүүдрийн бүдэгрэх хэмжээг тохируулна |
| `color` | Сүүдрийн өнгийг тохируулна |

### Сүүдрийн чиглэл

```css
.box1 {
    box-shadow: 10px 10px 5px gray;
}

.box2 {
    box-shadow: -10px -10px 5px gray;
}

.box3 {
    box-shadow: 0px 10px 5px gray;
}
```

- Эерэг X утга → баруун тийш.
- Сөрөг X утга → зүүн тийш.
- Эерэг Y утга → доош.
- Сөрөг Y утга → дээш.

---

## 2. Blur Radius

`blur-radius` нь сүүдрийн бүдэгрэх хэмжээг тохируулдаг.

```css
.box1 {
    box-shadow: 5px 5px 0px gray;
}

.box2 {
    box-shadow: 5px 5px 10px gray;
}

.box3 {
    box-shadow: 5px 5px 25px gray;
}
```

Blur утга ихсэх тусам сүүдэр илүү зөөлөн, бүдэг болно.

---

## 3. Spread Radius

`spread-radius` нь сүүдрийн хэмжээг томруулж эсвэл багасгадаг.

```css
.box {
    box-shadow: 5px 5px 10px 5px gray;
}
```

Бүтэц:

```css
box-shadow: x-offset y-offset blur-radius spread-radius color;
```

| Утга | Үүрэг |
|---|---|
| `5px` | Хэвтээ шилжилт |
| `5px` | Босоо шилжилт |
| `10px` | Бүдэгрэл |
| `5px` | Сүүдрийн тэлэлт |
| `gray` | Сүүдрийн өнгө |

---

## 4. Inset Shadow

`inset` ашигласнаар сүүдрийг элементийн гадна биш, дотор талд үүсгэнэ.

```css
.box {
    width: 200px;
    height: 150px;
    background-color: lightblue;

    box-shadow: inset 5px 5px 10px gray;
}
```

- `inset` байхгүй → гадна сүүдэр.
- `inset` байвал → дотор сүүдэр.

---

## 5. Text Shadow

`text-shadow` нь текстэд сүүдэр үүсгэдэг CSS property юм.

### Жишээ

```html
<h1>Cyber Security</h1>
```

```css
h1 {
    color: blue;
    text-shadow: 3px 3px 5px black;
}
```

### Text Shadow-ийн бүтэц

```css
text-shadow: x-offset y-offset blur-radius color;
```

### Гэрэлтэж байгаа мэт эффект

```css
h1 {
    color: white;
    text-shadow: 0px 0px 10px blue;
}
```

Энэ нь текстийн эргэн тойронд гэрэлтэж байгаа мэт эффект үүсгэнэ.

---

## 6. Multiple Shadows

Нэг элементэд олон сүүдэр үүсгэж болно.

```css
.box {
    box-shadow:
        5px 5px 10px gray,
        -5px -5px 10px lightblue;
}
```

Мөн текстэд:

```css
h1 {
    text-shadow:
        2px 2px 3px red,
        4px 4px 5px blue;
}
```

Олон сүүдрийг таслалаар тусгаарлана.

---

## 7. RGBA ашиглан сүүдэр үүсгэх

`rgba()` ашигласнаар сүүдрийн тунгалаг байдлыг тохируулж болно.

```css
.card {
    box-shadow: 0px 5px 20px rgba(0, 0, 0, 0.2);
}
```

`rgba(0, 0, 0, 0.2)` гэдэг нь хар өнгийн 20%-ийн тунгалаг сүүдэр гэсэн үг.

Энэ аргыг орчин үеийн вебсайтын Card, Button, Modal зэрэг элементүүдэд өргөн ашигладаг.

---

## 8. Hover үед Shadow өөрчлөх

Mouse-аа элемент дээр аваачихад сүүдрийг өөрчилж болно.

```css
.card {
    width: 300px;
    padding: 20px;

    background-color: white;

    box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.1);

    transition: box-shadow 0.3s ease;
}

.card:hover {
    box-shadow: 0px 10px 30px rgba(0, 0, 0, 0.3);
}
```

Энд:

- `:hover` → Mouse элемент дээр очих үед.
- `transition` → Сүүдрийн өөрчлөлтийг аажмаар харуулна.

---

# 9. Дасгал ажил

### Дасгал 1 — Basic Shadow

- 200px өргөнтэй, 150px өндөртэй div үүсгэ.
- Background нь `lightblue` байна.
- `box-shadow` ашиглан баруун доош сүүдэр үүсгэ.

### Дасгал 2 — Shadow Direction

Гурван өөр div үүсгээд:

- Эхнийх нь баруун доош сүүдэртэй.
- Хоёр дахь нь зүүн дээш сүүдэртэй.
- Гурав дахь нь зөвхөн доош сүүдэртэй байг.

### Дасгал 3 — Blur

Гурван div үүсгээд blur утгыг:

- `0px`
- `10px`
- `30px`

гэж тохируул. Ялгааг нь ажиглаарай.

### Дасгал 4 — Spread

`spread-radius` ашиглан сүүдрийн хэмжээг өөрчил.

### Дасгал 5 — Inset

`inset` ашиглан элементийн дотор сүүдэр үүсгэ.

### Дасгал 6 — Text Shadow

`Cyber Security` гэсэн гарчиг үүсгээд:

- Хар сүүдэр.
- Цэнхэр сүүдэр.
- Гэрэлтэж байгаа мэт сүүдэр.

гэж гурван янзаар турш.

### Дасгал 7 — Profile Card

Дараах шаардлагатай Profile Card бүтээ:

- Цагаан background.
- 300px өргөн.
- Border radius 15px.
- Зураг нь дугуй хэлбэртэй.
- Card гадна сүүдэртэй.
- Гарчиг нь text shadow-той.
- Button-той.

### Дасгал 8 — Mini Project: Product Card

Жижиг Product Card бүтээ.

Шаардлага:

1. Бүтээгдэхүүний зурагтай.
2. Бүтээгдэхүүний нэртэй.
3. Үнийн мэдээлэлтэй.
4. Buy Now button-той.
5. Card нь `box-shadow`-той.
6. Mouse-аа Card дээр аваачихад сүүдэр нь өөрчлөгддөг байх.
7. `transition` ашиглан өөрчлөлтийг аажмаар харуул.

---

# 10. Энэ хичээлээр сурсан зүйлс

| CSS Property | Үүрэг |
|---|---|
| `box-shadow` | Элементийн сүүдэр |
| `text-shadow` | Текстийн сүүдэр |
| `inset` | Дотор сүүдэр |
| `blur-radius` | Сүүдрийн бүдэгрэл |
| `spread-radius` | Сүүдрийн тэлэлт |
| `rgba()` | Тунгалаг өнгө үүсгэх |
| `:hover` | Mouse элемент дээр очих үеийн төлөв |
| `transition` | Өөрчлөлтийг аажмаар харуулах |

