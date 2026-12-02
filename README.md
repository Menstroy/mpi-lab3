# Конвертер длительности

Статическое веб-приложение преобразует ЧЧ:ММ:СС в секунды. Например, 02:15:30 даёт 8130.

```text
node --test tests/duration.test.mjs
node scripts/build-pages.mjs
```

Собранный сайт находится в `dist/pages`. Для сборки нужен Node.js 22, сторонних зависимостей нет.
GitHub Actions проверяет main и pull request, а после успешной сборки main публикует сайт на GitHub Pages.
В Settings → Pages источником должен быть выбран GitHub Actions.
