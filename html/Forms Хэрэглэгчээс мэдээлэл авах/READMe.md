# HTML — LESSON 8
## Forms — Хэрэглэгчээс мэдээлэл авах

## 1. Form гэж юу вэ?

`<form>` нь вебсайт дээр хэрэглэгчээс мэдээлэл авах хэсэг үүсгэдэг HTML tag юм.

Жишээ:
- Login Form
- Register Form
- Search Form
- Contact Form
- Feedback Form

```html
<form>
    <!-- Form elements -->
</form>
```

---

## 2. `<form>` tag

Формын эхлэл болон төгсгөлийг тодорхойлно.

```html
<form>
    <h2>Login</h2>
</form>
```

- `<form>` — формын эхлэл.
- `</form>` — формын төгсгөл.

---

## 3. `<input>` tag

`<input>` нь хэрэглэгчээс мэдээлэл авах талбар үүсгэдэг.

### Input-ийн төрлүүд

| Type | Үүрэг |
|---|---|
| `text` | Энгийн текст оруулах |
| `password` | Нууц үг оруулах |
| `email` | Имэйл оруулах |
| `number` | Тоо оруулах |
| `date` | Огноо сонгох |
| `checkbox` | Олон сонголт тэмдэглэх |
| `radio` | Нэг сонголт сонгох |
| `file` | Файл сонгох |
| `submit` | Form илгээх товч үүсгэх |

### Жишээ

```html
<form>
    <input type="text">
    <br><br>

    <input type="password">
    <br><br>

    <input type="email">
    <br><br>

    <input type="number">
    <br><br>

    <input type="date">
</form>
```

---

## 4. `<label>` tag

`<label>` нь Input талбарын нэр эсвэл тайлбарыг харуулдаг.

```html
<form>
    <label>Username:</label>
    <input type="text">
</form>
```

### Label болон Input холбох

`for` болон `id` ашиглан Label болон Input-ийг хооронд нь холбоно.

```html
<form>
    <label for="username">Username:</label>
    <input type="text" id="username">
</form>
```

- `for="username"` — Label аль Input-тэй холбогдохыг заана.
- `id="username"` — Input-ийн өвөрмөц ID.

**Анхаарах:** `for` болон `id`-ийн утга ижил байх ёстой.

---

## 5. `placeholder` attribute

Input дотор түр зааварчилгаа харуулдаг.

```html
<input type="text" placeholder="Enter your username">
```

Хэрэглэгч бичиж эхлэхэд placeholder текст алга болно.

---

## 6. `required` attribute

Тухайн Input-ийг заавал бөглөх шаардлагатай болгодог.

```html
<input type="email" required>
```

Хэрэглэгч талбарыг хоосон орхивол браузер Form илгээхээс өмнө бөглөхийг шаардана.

---

## 7. `id` болон `name` attribute

### id

Элементийг өвөрмөцөөр тодорхойлдог.

```html
<input type="text" id="username">
```

### name

Form илгээх үед тухайн талбарын өгөгдлийг ямар нэрээр дамжуулахыг тодорхойлдог.

```html
<input type="text" name="username">
```

Жишээ:

```html
<input
    type="text"
    id="username"
    name="username"
>
```

---

## 8. `<button>` tag

Товч үүсгэдэг.

```html
<button type="submit">Login</button>
```

`type="submit"` нь Form-ийг илгээх үйлдэлтэй.

---

## 9. Бүрэн Login Form жишээ

```html
<!DOCTYPE html>
<html lang="mn">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Form</title>
</head>
<body>

    <h1>Login</h1>

    <form>

        <label for="username">Username:</label>
        <input
            type="text"
            id="username"
            name="username"
            placeholder="Enter your username"
            required
        >

        <br><br>

        <label for="password">Password:</label>
        <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            required
        >

        <br><br>

        <button type="submit">Login</button>

    </form>

</body>
</html>Form илгээх үед тухайн талбарын өгөгдлийг ямар нэрээр дамжуу
```

---

# 10. Өнөөдрийн даалгаврууд

### Даалгавар 1 — Login Form

Дараах зүйлсийг агуулсан Login Form хий:

1. Username
2. Password
3. Login button

Шаардлага:
- `<form>` ашиглах
- `<label>` ашиглах
- `<input>` ашиглах
- `placeholder` ашиглах
- `required` ашиглах

### Даалгавар 2 — Register Form

Дараах мэдээллийг авдаг Register Form хий:

1. Full Name
2. Email
3. Password
4. Age
5. Birthday

Input-ийн төрлийг өөрөө зөв сонго.

### Даалгавар 3 — Input Types

Дараах Input төрлүүдийг ашиглаж, тус бүр ямар үүрэгтэйг туршиж үз:

```html
<input type="checkbox">
<input type="radio">
<input type="file">
<input type="date">
<input type="number">
```

---

# 11. Өөрийгөө шалгах асуултууд

1. `<form>` ямар үүрэгтэй вэ?
2. `<input>` гэж юу вэ?
3. `type="password"` ямар үүрэгтэй вэ?
4. `<label>` яагаад ашигладаг вэ?
5. `for` болон `id` ямар холбоотой вэ?
6. `placeholder` гэж юу вэ?
7. `required` ямар үүрэгтэй вэ?
8. `id` болон `name` хоёрын ялгаа юу вэ?
9. `type="submit"` ямар үйлдэл хийдэг вэ?
10. `checkbox` болон `radio` хоёрын ялгаа юу вэ?

---

