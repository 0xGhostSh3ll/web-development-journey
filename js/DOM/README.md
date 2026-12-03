# JavaScript DOM хичээл

> JavaScript-ээр вэб хуудсыг хэрхэн удирдахыг сурсан тэмдэглэл.

## Агуулга
1. [DOM гэж юу вэ?](#1-dom-гэж-юу-вэ)
2. [JavaScript хуудсыг яаж барьдаг вэ?](#2-javascript-хуудсыг-яаж-барьдаг-вэ)
3. [Элемент олох](#3-элемент-олох)
4. [Өөрчлөх](#4-өөрчлөх)
5. [Event](#5-event)

---

## 1. DOM гэж юу вэ?

Браузер HTML хуудсыг **объектуудын мод** болгон хадгалдаг. Үүнийг **DOM (Document Object Model)** гэнэ.

```html
<h1 id="title">Сайн уу</h1>
<button id="btn">Дар</button>
```

```
document
 ├── h1 (id="title")
 └── button (id="btn")
```

Элемент бүр нь объект тул `person.age = 21` шиг `title.textContent = "..."` гэж өөрчилж болно.

## 2. JavaScript хуудсыг яаж барьдаг вэ?

Гурван алхам үргэлж давтагдана:

1. **Олох**: элементийг олоод хувьсагчид хадгална
2. **Сонсох**: үйлдэл (дарах гэх мэт) хүлээнэ
3. **Өөрчлөх**: үйлдэл болоход элементийг өөрчилнө

## 3. Элемент олох

```javascript
const title = document.getElementById("title");
```

| Хэсэг | Утга |
|---|---|
| `document` | бүхэл хуудас |
| `.getElementById("title")` | id нь `title` элементийг ол |
| `const title =` | хувьсагчид хадгал |

## 4. Өөрчлөх

```javascript
title.textContent = "Сайн байна уу!";
title.style.color = "red";
```

## 5. Event

```javascript
btn.addEventListener("click", () => {
  title.style.color = "red";
});
```

> Энгийнээр: **"btn товчийг дарах үед `{ }` доторх кодыг ажиллуул."**

## Нэг загвар

```javascript
// ОЛОХ
const el = document.getElementById("...");

// СОНСОХ
el.addEventListener("click", () => {
  // ӨӨРЧЛӨХ
  el.textContent = "...";
});
```