# HTML — LESSON 4
## Images (`<img>`) — Вебсайт дээр зураг оруулах

Өнөөдрийн хичээлээр вебсайт дээр зураг оруулах, зургийн хэмжээ тохируулах, зургийн зам (`src`) болон тайлбар (`alt`) ашиглаж сурна.

---

## 1. `<img>` гэж юу вэ?

HTML дээр зураг оруулахдаа `<img>` tag ашигладаг.

### Жишээ:

```html
<img src="photo.jpg">
```

### Тайлбар:

- `<img>` — зураг оруулах tag.
- `src` — зургийн байршлыг заана.
- `photo.jpg` — зургийн файлын нэр.

**Анхаарах зүйл:** `<img>` нь хаах tag шаарддаггүй элемент юм.

---

## 2. src Attribute гэж юу вэ?

`src` гэдэг нь Source гэсэн үг.

Өөрөөр хэлбэл браузерт зургийг хаанаас авахыг зааж өгдөг.

Зургийг оруулах хоёр түгээмэл арга бий.

### A. Local Image

Өөрийн компьютерт байгаа зургийг оруулах.

Жишээ файлын бүтэц:

```text
mywebsite/
│
├── index.html
│
└── images/
    └── hacker.jpg
```

HTML код:

```html
<img src="images/hacker.jpg">
```

Энд `images/hacker.jpg` гэдэг нь зургийн зам юм.

### B. Online Image

Интернэтэд байрлаж байгаа зургийг URL ашиглан оруулж болно.

```html
<img src="https://example.com/image.jpg">
```

Энэ жишээ нь тайлбарлах зориулалттай URL бөгөөд бодит зураг заавал ачаалахгүй.

---

## 3. alt Attribute гэж юу вэ?

`alt` нь Alternative Text гэсэн үг.

Зураг ачаалагдахгүй үед тухайн зургийн тухай тайлбар харуулахад ашигладаг.

### Жишээ:

```html
<img src="hacker.jpg" alt="Person working on a computer">
```

### alt яагаад чухал вэ?

1. Зураг ачаалагдахгүй үед тайлбар харуулна.
2. Screen reader ашигладаг хүмүүст зургийн утгыг ойлгоход тусална.
3. Хайлтын системд зургийн агуулгыг ойлгоход тусална.

Тиймээс утга агуулгатай зурагт зөв тайлбар бичих хэрэгтэй.

---

## 4. Width болон Height гэж юу вэ?

Зургийн хэмжээг тохируулахад ашиглана.

```html
<img src="hacker.jpg" width="300" height="200">
```

- `width` — зургийн өргөн.
- `height` — зургийн өндөр.

### Жишээ:

```html
<img
    src="hacker.jpg"
    alt="Hacker working on a computer"
    width="300"
    height="200"
>
```

**Зөвлөгөө:** Зургийн анхны харьцааг хадгалах хэрэгтэй. Зөвхөн `width` тохируулаад `height`-ийг автоматаар тооцуулах боломжтой.

---

## 5. Figure болон Figcaption

Зурагтайгаа хамт тайлбар харуулахад ашигладаг.

```html
<figure>

    <img src="hacker.jpg" alt="Computer workstation" width="300">

    <figcaption>
        My Cyber Security Workspace
    </figcaption>

</figure>
```

### Тайлбар:

- `<figure>` — зураг болон түүнтэй холбоотой агуулгыг бүлэглэнэ.
- `<figcaption>` — зургийн тайлбар гаргана.

---

## 6. Lazy Loading гэж юу вэ?

Вебсайтын хурд болон ачаалалд хэрэгтэй ойлголт.

```html
<img
    src="hacker.jpg"
    alt="Computer"
    loading="lazy"
>
```

`loading="lazy"` нь зураг дэлгэцэнд ойртох хүртэл ачааллыг хойшлуулдаг.

Ингэснээр доод хэсэгт байгаа олон зургийг эхнээс нь ачаалах шаардлагагүй болно.

---

## 7. Бүрэн HTML жишээ

Одоо бүх сурсан зүйлээ нэгтгэе.

`index.html` файлдаа дараах кодыг бичээрэй.

```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>My Image Website</title>
</head>

<body>

    <h1>My Cyber Security Website</h1>

    <h2>My Workspace</h2>

    <img
        src="images/hacker.jpg"
        alt="Person working on a computer"
        width="400"
    >

    <hr>

    <h2>My Favorite Image</h2>

    <figure>

        <img
            src="images/computer.jpg"
            alt="Computer workstation"
            width="300"
        >

        <figcaption>
            My Programming Workspace
        </figcaption>

    </figure>

    <hr>

    <h2>More Images</h2>

    <img
        src="images/security.jpg"
        alt="Cyber security illustration"
        width="300"
        loading="lazy"
    >

</body>

</html>
```

Энэ кодыг ажиллуулахын тулд `images` хавтас дотор нэр нь таарч байгаа гурван зураг байх хэрэгтэй.

---

## 8. HTML Image Tags and Attributes Summary

| Tag / Attribute | Үүрэг |
|---|---|
| `<img>` | Зураг оруулна. |
| `src` | Зургийн замыг заана. |
| `alt` | Зургийн тайлбар бичнэ. |
| `width` | Зургийн өргөнийг тохируулна. |
| `height` | Зургийн өндрийг тохируулна. |
| `<figure>` | Зураг болон холбоотой агуулгыг бүлэглэнэ. |
| `<figcaption>` | Зургийн тайлбар гаргана. |
| `loading="lazy"` | Зургийн ачааллыг хойшлуулна. |

---



---

## 9. Practice Exercise

**Project: My Cyber Security Gallery**

Дараах шаардлагыг биелүүлээрэй.

1. `h1` ашиглан `My Cyber Security Gallery` гаргах.
2. `h2` ашиглан `My Favorite Images` гаргах.
3. Өөрийн компьютероос 3 зураг оруулах.
4. Зураг бүрд `alt` бичих.
5. Зургийн `width`-ийг тохируулах.
6. Нэг зураг дээр `loading="lazy"` ашиглах.
7. Нэг зураг дээр `<figure>` болон `<figcaption>` ашиглах.
8. Хэсгүүдийн хооронд `<hr>` ашиглах.

### Self Test

1. `<img>` ямар үүрэгтэй вэ?
2. `src` гэж юу вэ?
3. `alt` яагаад хэрэгтэй вэ?
4. `width` болон `height` ямар үүрэгтэй вэ?
5. `<figure>` болон `<figcaption>` ямар ялгаатай вэ?
6. `loading="lazy"` ямар зориулалттай вэ?
7. `<img>` яагаад хаах tag шаарддаггүй вэ?

---

