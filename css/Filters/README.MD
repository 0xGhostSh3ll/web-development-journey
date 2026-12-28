# CSS — LESSON 23
## CSS Filters

Энэ хичээлээр CSS ашиглан зураг болон HTML элементүүдэд визуал эффект оруулж сурна.

Жишээлбэл:
- Зургийг бүдэгрүүлэх.
- Хар цагаан зураг болгох.
- Гэрэлтүүлгийг нэмэх, багасгах.
- Өнгийг илүү тод болгох.
- Хуучны фото эффект үүсгэх.
- Зурагт сүүдэр оруулах.

---

## 1. Filter гэж юу вэ?

CSS дээр `filter` property ашиглан зураг болон HTML элементүүдийн харагдах байдлыг өөрчилдөг.

### HTML

```html
<img class="photo" src="images/photo.jpg" alt="Nature">
```

### CSS

```css
.photo {
    width: 300px;
    filter: grayscale(100%);
}
```

Энэ код зургийг хар цагаан болгоно.

Ерөнхий бүтэц:

```css
filter: function(value);
```

---

## 2. Blur()

`blur()` нь зургийг бүдэгрүүлдэг.

```css
.photo {
    filter: blur(5px);
}
```

Утгыг ихэсгэх тусам зураг илүү бүдэг болно.

```css
.photo1 {
    filter: blur(2px);
}

.photo2 {
    filter: blur(5px);
}

.photo3 {
    filter: blur(10px);
}
```

**Хэрэглээ:**
- Background зургийг бүдэгрүүлэх.
- Popup гарч ирэх үед арын хэсгийг бүдэгрүүлэх.
- Зурагт тусгай эффект оруулах.

---

## 3. Grayscale()

`grayscale()` нь зургийг хар цагаан болгодог.

```css
.photo {
    filter: grayscale(100%);
}
```

| Утга | Үр дүн |
|---|---|
| `0%` | Өнгө хэвээр |
| `50%` | Өнгө хэсэгчлэн арилна |
| `100%` | Бүрэн хар цагаан |

### Hover үед өнгөтэй болгох

```css
.photo {
    filter: grayscale(100%);
    transition: 0.4s;
}

.photo:hover {
    filter: grayscale(0%);
}
```

---

## 4. Brightness()

`brightness()` нь зургийн гэрэлтүүлгийг өөрчилдөг.

```css
.photo {
    filter: brightness(150%);
}
```

| Утга | Үр дүн |
|---|---|
| `0%` | Бүрэн хар |
| `50%` | Бараан |
| `100%` | Эх хувилбар |
| `150%` | Илүү гэрэлтэй |
| `200%` | Маш гэрэлтэй |

Жишээ:

```css
.photo1 {
    filter: brightness(50%);
}

.photo2 {
    filter: brightness(100%);
}

.photo3 {
    filter: brightness(150%);
}
```

---

## 5. Contrast()

`contrast()` нь зургийн өнгөний ялгаралтыг өөрчилдөг.

```css
.photo {
    filter: contrast(150%);
}
```

| Утга | Үр дүн |
|---|---|
| `0%` | Нэг өнгийн саарал дүрс |
| `50%` | Ялгарал багасна |
| `100%` | Эх хувилбар |
| `150%` | Ялгарал нэмэгдэнэ |
| `200%` | Маш өндөр ялгарал |

---

## 6. Sepia()

`sepia()` нь зургийг хуучны гэрэл зураг шиг бор шаргал өнгөтэй болгодог.

```css
.photo {
    filter: sepia(100%);
}
```

```css
.photo1 {
    filter: sepia(0%);
}

.photo2 {
    filter: sepia(50%);
}

.photo3 {
    filter: sepia(100%);
}
```

---

## 7. Invert()

`invert()` нь зургийн өнгийг эсрэг өнгөөр хувиргадаг.

```css
.photo {
    filter: invert(100%);
}
```

```css
.photo1 {
    filter: invert(0%);
}

.photo2 {
    filter: invert(50%);
}

.photo3 {
    filter: invert(100%);
}
```

`invert(100%)` үед өнгөнүүд эсрэг өнгө рүү хувирна.

---

## 8. Saturate()

`saturate()` нь өнгөний ханалтыг өөрчилдөг.

```css
.photo {
    filter: saturate(200%);
}
```

| Утга | Үр дүн |
|---|---|
| `0%` | Өнгөний ханалтгүй |
| `100%` | Эх хувилбар |
| `200%` | Өнгө илүү тод |
| `300%` | Маш өндөр ханалт |

---

## 9. Opacity()

`opacity()` нь элементийн тунгалаг байдлыг өөрчилдөг.

```css
.photo {
    filter: opacity(50%);
}
```

Үүнтэй төстэйгээр `opacity` property ашиглаж болно.

```css
.photo {
    opacity: 0.5;
}
```

**Ялгаа:**

- `opacity` → CSS property.
- `opacity()` → `filter` функц.

Энгийн тунгалаг байдлыг тохируулахдаа ихэвчлэн `opacity` property ашигладаг.

---

## 10. Drop Shadow()

`drop-shadow()` нь элементийн хэлбэрийг дагасан сүүдэр үүсгэдэг.

```css
.photo {
    filter: drop-shadow(5px 5px 10px gray);
}
```

`box-shadow`-тэй төстэй боловч ялгаатай.

Жишээлбэл, PNG зурагны арын хэсэг тунгалаг байвал `drop-shadow()` нь зургийн бодит хэлбэрийг дагаж сүүдэр үүсгэж чадна.

```css
.logo {
    width: 200px;
    filter: drop-shadow(5px 5px 10px black);
}
```

---

## 11. Multiple Filters

Нэг элементэд олон Filter-ийг хамтад нь ашиглаж болно.

```css
.photo {
    filter: grayscale(50%) blur(2px) brightness(120%);
}
```

Энэ код:

1. Зургийн өнгийг 50% саармагжуулна.
2. 2px бүдэгрүүлнэ.
3. Гэрэлтүүлгийг 120% болгоно.

Өөр жишээ:

```css
.photo {
    filter:
        contrast(150%)
        saturate(200%)
        sepia(30%);
}
```

Нэг `filter` property дотор олон функцийг зайгаар тусгаарлана.

---

## 12. Image Gallery хийх

### HTML

```html
<div class="gallery">
    <img src="images/image1.jpg" alt="Nature">
    <img src="images/image2.jpg" alt="Mountain">
    <img src="images/image3.jpg" alt="Forest">
</div>
```

### CSS

```css
.gallery {
    display: flex;
    gap: 20px;
}

.gallery img {
    width: 250px;
    height: 200px;

    object-fit: cover;

    filter: grayscale(100%);

    transition: 0.4s;
}

.gallery img:hover {
    filter: grayscale(0%);
    transform: scale(1.05);
}
```

Энд:
- Эхэндээ бүх зураг хар цагаан байна.
- Mouse зураг дээр очиход өнгөтэй болно.
- Зураг бага зэрэг томорно.
- `transition` өөрчлөлтийг аажмаар харуулна.

---

# 13. Дасгал ажил

### Дасгал 1 — Blur

Гурван зураг оруулаад:

- `blur(2px)`
- `blur(5px)`
- `blur(10px)`

ашиглаж ялгааг ажигла.

### Дасгал 2 — Grayscale

Зургийг бүрэн хар цагаан болго.

### Дасгал 3 — Hover Grayscale

- Эхэндээ зураг хар цагаан байна.
- Mouse дээр очиход өнгөтэй болно.
- `transition` ашигла.

### Дасгал 4 — Brightness

Гурван зураг үүсгээд:

- 50%
- 100%
- 150%

гэрэлтүүлэгтэй болго.

### Дасгал 5 — Contrast

`contrast()` ашиглан зургийн өнгөний ялгаралтыг өөрчил.

### Дасгал 6 — Sepia

Зургаа хуучны фото зураг шиг харагдуул.

### Дасгал 7 — Multiple Filters

Нэг зураг дээр дараах Filter-үүдийг хамтад нь ашигла:

- `grayscale()`
- `blur()`
- `brightness()`
- `contrast()`

### Дасгал 8 — Drop Shadow

PNG зураг оруулаад `drop-shadow()` ашиглан сүүдэр үүсгэ.

### Дасгал 9 — Mini Project: Image Gallery

Дараах шаардлагатай Image Gallery бүтээ:

1. Дор хаяж 6 зурагтай.
2. CSS Grid эсвэл Flexbox ашигла.
3. Эхэндээ зургууд grayscale байна.
4. Mouse зураг дээр очиход өнгөтэй болно.
5. Hover үед зураг томорно.
6. `transition` ашиглана.
7. Зураг бүрт `drop-shadow()` эсвэл `box-shadow` ашиглаж болно.

---

# 14. Энэ хичээлээр сурсан зүйлс

| CSS Filter | Үүрэг |
|---|---|
| `blur()` | Зургийг бүдэгрүүлэх |
| `grayscale()` | Хар цагаан болгох |
| `brightness()` | Гэрэлтүүлэг өөрчлөх |
| `contrast()` | Өнгөний ялгарал өөрчлөх |
| `sepia()` | Хуучны фото эффект |
| `invert()` | Өнгийг эсрэгээр хувиргах |
| `saturate()` | Өнгөний ханалт өөрчлөх |
| `opacity()` | Тунгалаг байдлыг өөрчлөх |
| `drop-shadow()` | Хэлбэр дагасан сүүдэр үүсгэх |

