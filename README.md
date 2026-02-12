# Will you be my Valentine?

Односторінковий Valentine-сайт: одне питання і два екрани.

## Що це

- **Екран 1:** Питання "Will you be my Valentine?" з двома кнопками (Yes / No).
- **Клік по No:** кнопка Yes плавно збільшується, текст кнопки No змінюється на наступну фразу зі списку.
- **Клік по Yes:** показується екран підтвердження "Knew you would say yes!" з картинкою та підписом.

## Стек

- Vanilla HTML, CSS, JS (без фреймворків).

## Структура

```
index.html    — точка входу, контейнер #app
styles.css    — змінні :root, BEM-подібні класи, анімації
script.js     — стан (noClickCount, currentScale), renderQuestionView, renderSuccessView, handleNoClick, handleYesClick
assets/       — valentine.svg, hearts.svg, success.svg
```

## Запуск

Відкрити `index.html` у браузері або підняти локальний сервер (наприклад `npx serve .`).

## Acceptance criteria

- На старті: картинка, заголовок, кнопки Yes і No.
- Клік по No: Yes збільшується (scale), текст No змінюється по списку фраз.
- Клік по Yes: екран "Knew you would say yes!" + картинка.
- Код без інлайн-стилів у HTML, семантична розмітка, доступність (кнопки, focus, alt), адаптивність.
