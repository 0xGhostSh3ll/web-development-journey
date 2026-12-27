# HTML — LESSON 10
## Audio & Video — Веб хуудсанд дуу, бичлэг оруулах

---

## 1. `<audio>` tag

`<audio>` нь веб хуудсанд аудио буюу дуу оруулах зориулалттай HTML tag юм.

Жишээ:
- Music
- Podcast
- Audio lessons
- Voice recordings

### Жишээ:

```html
<audio src="music.mp3" controls></audio>
```

### `controls` attribute

`controls` нь хэрэглэгчид аудиог удирдах боломж олгодог.

Үүнд:
- Play
- Pause
- Volume
- Progress

---

## 2. Audio-ийн attribute-ууд

| Attribute | Үүрэг |
|---|---|
| `controls` | Тоглуулах удирдлага харуулах |
| `autoplay` | Автоматаар тоглуулахыг оролдох |
| `muted` | Дууг хаалттай эхлүүлэх |
| `loop` | Дуу дуусахад дахин тоглуулах |
| `preload` | Аудиог урьдчилан ачаалах тохиргоо |

### Loop

```html
<audio src="music.mp3" controls loop></audio>
```

Дуу дуусахад автоматаар дахин тоглоно.

### Muted

```html
<audio src="music.mp3" controls muted></audio>
```

Аудио дуугүй төлөвтэй эхэлнэ.

### Autoplay

```html
<audio src="music.mp3" controls autoplay></audio>
```

Аудиог автоматаар тоглуулахыг оролдоно.

**Анхаарах:** Орчин үеийн браузерууд хэрэглэгчийн үйлдэлгүйгээр дуу гаргах autoplay-г ихэвчлэн хориглодог.

### Preload

```html
<audio src="music.mp3" controls preload="metadata"></audio>
```

| Утга | Үүрэг |
|---|---|
| `none` | Урьдчилан ачаалахгүй |
| `metadata` | Зөвхөн файлын мэдээллийг ачаална |
| `auto` | Браузер боломжтой гэж үзвэл аудиог ачаална |

---

## 3. `<source>` tag

`<source>` нь Audio болон Video файлын эх сурвалжийг заадаг.

Олон төрлийн файлын хувилбар оруулах боломжтой.

### Жишээ:

```html
<audio controls>

    <source src="music.mp3" type="audio/mpeg">

    <source src="music.ogg" type="audio/ogg">

    Your browser does not support audio.

</audio>
```

Браузер эхний файлыг тоглуулах боломжгүй бол дараагийн файлыг оролдоно.

---

## 4. `<video>` tag

`<video>` нь веб хуудсанд видео буюу бичлэг оруулах зориулалттай HTML tag юм.

### Жишээ:

```html
<video src="video.mp4" controls width="500"></video>
```

- `src` — Видео файлын зам.
- `controls` — Видео тоглуулах удирдлага.
- `width` — Видеоны өргөн.

---

## 5. Video-ийн attribute-ууд

| Attribute | Үүрэг |
|---|---|
| `controls` | Видео тоглуулах удирдлага харуулах |
| `autoplay` | Автоматаар тоглуулахыг оролдох |
| `muted` | Дуугүй эхлүүлэх |
| `loop` | Видео дуусахад дахин тоглуулах |
| `width` | Видеоны өргөн |
| `height` | Видеоны өндөр |
| `poster` | Видео эхлэхээс өмнө харагдах зураг |

### Width болон Height

```html
<video
    src="video.mp4"
    controls
    width="600"
    height="350">
</video>
```

Видеоны өргөн болон өндрийг тохируулна.

### Poster

```html
<video
    src="video.mp4"
    controls
    width="600"
    poster="thumbnail.jpg">
</video>
```

`poster` нь видео тоглож эхлэхээс өмнө харагдах зураг юм.

### Muted болон Autoplay

```html
<video
    src="video.mp4"
    controls
    autoplay
    muted>
</video>
```

Видео автоматаар тоглуулахыг оролдох бөгөөд дуугүй эхэлнэ.

---

## 6. Video дотор `<source>` ашиглах

```html
<video controls width="600">

    <source src="video.mp4" type="video/mp4">

    <source src="video.webm" type="video/webm">

    Your browser does not support video.

</video>
```

Браузер эхний файлыг тоглуулах боломжгүй бол дараагийн файлыг оролдоно.

---

## 7. Audio болон Video-ийн ялгаа

| HTML tag | Үүрэг |
|---|---|
| `<audio>` | Дуу оруулах |
| `<video>` | Видео оруулах |
| `<source>` | Медиа файлын эх сурвалж заах |

---

## 8. Файлын бүтэц

Audio болон Video файлуудаа HTML файлтайгаа холбохдоо файлын замыг зөв заах хэрэгтэй.

### Жишээ бүтэц:

```text
HTML-Lesson-10/
│
├── index.html
│
├── audio/
│   └── music.mp3
│
├── video/
│   └── lesson.mp4
│
└── images/
    └── thumbnail.jpg
```

HTML дээр:

```html
<audio src="audio/music.mp3" controls></audio>

<video
    src="video/lesson.mp4"
    controls
    width="500"
    poster="images/thumbnail.jpg">
</video>
```

**Анхаарах:** Файлын зам буруу байвал браузер Audio болон Video файлыг олж чадахгүй.

---

## 9. Бүрэн Media Website жишээ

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
        <p>Audio and Video Examples</p>
    </header>

    <nav>
        <a href="#">Home</a>
        <a href="#">Music</a>
        <a href="#">Videos</a>
    </nav>

    <main>

        <section>
            <h2>My Favorite Music</h2>

            <audio controls>
                <source src="audio/music.mp3" type="audio/mpeg">
                Your browser does not support audio.
            </audio>

        </section>

        <section>
            <h2>My Favorite Video</h2>

            <video controls width="600" poster="images/thumbnail.jpg">

                <source src="video/video.mp4" type="video/mp4">

                Your browser does not support video.

            </video>

        </section>

    </main>

    <footer>
        <p>Copyright © 2026</p>
    </footer>

</body>
</html>
```

---

# 10. Өнөөдрийн даалгаврууд

### Даалгавар 1 — Audio Player

Дараах шаардлагатай Audio Player бүтээ:

- `<audio>` ашиглах
- `controls` ашиглах
- `loop` ашиглах
- `<source>` ашиглах
- MP3 файл оруулах

### Даалгавар 2 — Video Player

Дараах шаардлагатай Video Player бүтээ:

- `<video>` ашиглах
- `controls` ашиглах
- `width="500"` ашиглах
- `poster` ашиглах
- MP4 файл оруулах

### Даалгавар 3 — Media Website

Бүрэн Media Website бүтээ.

Шаардлага:

- `<header>` — Вебсайтын нэр
- `<nav>` — Navigation
- `<main>` — Үндсэн хэсэг
- `<section>` — Audio хэсэг
- `<section>` — Video хэсэг
- `<footer>` — Copyright

### Даалгавар 4 — Судалж турших

Дараах attribute-уудыг тус тусад нь турш:

```html
autoplay
muted
loop
preload
poster
```

Ямар өөрчлөлт гарч байгааг ажигла.

---

# 11. Өөрийгөө шалгах асуултууд

1. `<audio>` ямар үүрэгтэй вэ?
2. `<video>` ямар үүрэгтэй вэ?
3. `controls` ямар зориулалттай вэ?
4. `autoplay` болон `loop` хоёрын ялгаа юу вэ?
5. `muted` ямар үүрэгтэй вэ?
6. `<source>` яагаад ашигладаг вэ?
7. `poster` ямар үүрэгтэй вэ?
8. `preload` ямар зориулалттай вэ?
9. `width` болон `height` юу өөрчилдөг вэ?
10. HTML файл болон Audio/Video файлуудын замыг яагаад зөв бичих хэрэгтэй вэ?



