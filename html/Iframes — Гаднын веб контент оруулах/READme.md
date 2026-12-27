# HTML — LESSON 11
## Iframes — Гаднын веб контент оруулах

## 1. Iframe гэж юу вэ?

`<iframe>` нь өөр веб хуудас эсвэл гаднын контентыг өөрийн веб хуудасны дотор харуулахад ашигладаг HTML элемент юм.

Жишээ:
- YouTube бичлэг оруулах.
- Google Maps газрын зураг оруулах.
- Өөр веб хуудсыг харуулах.

## 2. Iframe-ийн үндсэн бүтэц

```html
<iframe src="https://example.com"></iframe>
```

- `<iframe>` — Iframe элемент үүсгэнэ.
- `src` — Харуулах веб хуудасны URL.
- `</iframe>` — Iframe-ийг хаана.

## 3. Width болон Height

Iframe-ийн өргөн, өндрийг тохируулна.

```html
<iframe
    src="https://example.com"
    width="600"
    height="400">
</iframe>
```

- `width="600"` — 600 пиксел өргөн.
- `height="400"` — 400 пиксел өндөр.

## 4. Title атрибут

`title` нь iframe дотор ямар контент байгааг тайлбарлана.

```html
<iframe
    src="https://example.com"
    width="600"
    height="400"
    title="Example Website">
</iframe>
```

`title` нь accessibility буюу хүртээмжтэй байдалд чухал.

## 5. YouTube бичлэг оруулах

YouTube бичлэгийг вебсайтдаа оруулахдаа:

1. YouTube бичлэгээ нээнэ.
2. Share дээр дарна.
3. Embed сонгоно.
4. Гарч ирсэн iframe кодыг хуулна.
5. HTML файлдаа оруулна.

Жишээ:

```html
<iframe
    width="560"
    height="315"
    src="https://www.youtube.com/embed/VIDEO_ID"
    title="YouTube Video"
    allowfullscreen>
</iframe>
```

`VIDEO_ID` хэсэгт YouTube бичлэгийн ID-г бичнэ.

Жишээ URL:

```text
https://www.youtube.com/watch?v=abc123
```

Embed URL:

```text
https://www.youtube.com/embed/abc123
```

## 6. Google Maps оруулах

Google Maps-ийг вебсайтдаа оруулахдаа:

1. Google Maps руу орно.
2. Байршлаа хайна.
3. Share дээр дарна.
4. Embed a map сонгоно.
5. HTML кодыг хуулна.

Жишээ:

```html
<iframe
    src="GOOGLE_MAPS_EMBED_URL"
    width="600"
    height="450"
    title="Google Map"
    loading="lazy">
</iframe>
```

`GOOGLE_MAPS_EMBED_URL` хэсэгт Google Maps-ээс хуулсан embed URL-ээ оруулна.

## 7. Allowfullscreen

`allowfullscreen` нь iframe доторх видеог бүтэн дэлгэцээр үзэх боломж олгоно.

```html
<iframe
    src="https://www.youtube.com/embed/VIDEO_ID"
    width="560"
    height="315"
    allowfullscreen>
</iframe>
```

## 8. Loading атрибут

`loading` нь iframe-ийн ачааллыг хэзээ эхлүүлэхийг браузерт зааж өгдөг.

| Утга | Үүрэг |
|---|---|
| `lazy` | Хэрэглэгчийн дэлгэцэнд ойртох үед ачаална |
| `eager` | Шууд ачаална |

Жишээ:

```html
<iframe
    src="https://example.com"
    width="600"
    height="400"
    loading="lazy"
    title="Example Website">
</iframe>
```

## 9. Бүрэн жишээ — My Media Website

```html
<!DOCTYPE html>
<html lang="mn">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Media Website</title>
</head>
<body>

    <header>
        <h1>My Media Website</h1>
        <p>Welcome to my website!</p>
    </header>

    <main>

        <section>
            <h2>My YouTube Video</h2>

            <iframe
                width="560"
                height="315"
                src="https://www.youtube.com/embed/VIDEO_ID"
                title="My YouTube Video"
                allowfullscreen>
            </iframe>
        </section>

        <section>
            <h2>My Google Map</h2>

            <iframe
                src="GOOGLE_MAPS_EMBED_URL"
                width="600"
                height="450"
                title="My Google Map"
                loading="lazy">
            </iframe>
        </section>

    </main>

    <footer>
        <p>Copyright © 2026</p>
    </footer>

</body>
</html>
```

**Санамж:** `VIDEO_ID` болон `GOOGLE_MAPS_EMBED_URL` хэсгийг өөрийн бодит мэдээллээр солино.

Бүх вебсайтыг iframe дотор харуулах боломжгүй. Зарим вебсайт аюулгүй байдлын үүднээс гаднын сайтад өөрийн хуудсыг оруулахыг хориглодог.

---

# 10. Дасгал даалгавар

### Assignment 1 — YouTube Embed

- HTML файл үүсгэ.
- `<h1>` ашиглан гарчиг бич.
- YouTube бичлэг сонго.
- `<iframe>` ашиглан бичлэгээ оруул.
- `width`, `height`, `title`, `allowfullscreen` ашигла.

### Assignment 2 — Google Maps Embed

- Google Maps-ээс дурын байршил сонго.
- Embed кодыг хуул.
- Веб хуудсандаа оруул.
- `width`, `height`, `title`, `loading` ашигла.

### Assignment 3 — My Favorite Website

Өөрийн дуртай вебсайтыг iframe ашиглан оруулахыг оролдоорой.

```html
<iframe
    src="https://example.com"
    width="800"
    height="500"
    title="My Favorite Website">
</iframe>
```

**Санамж:** Бүх вебсайт iframe дотор нээгдэхгүй байж болно.

### Assignment 4 — My Media Website

Дараах бүтэцтэй вебсайт хий:

- Header — My Media Website
- Section 1 — YouTube Video
- Section 2 — Google Maps
- Section 3 — My Favorite Website
- Footer — Copyright

---

# 11. Өөрийгөө шалгах асуултууд

1. `<iframe>` ямар үүрэгтэй вэ?
2. `src` ямар үүрэгтэй вэ?
3. `width` болон `height` юуг тохируулдаг вэ?
4. `title` яагаад хэрэгтэй вэ?
5. YouTube бичлэгийг iframe ашиглан яаж оруулах вэ?
6. `allowfullscreen` ямар үүрэгтэй вэ?
7. Бүх вебсайтыг iframe дотор нээж болдог уу?
8. `loading="lazy"` ямар үүрэгтэй вэ?

