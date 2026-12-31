# Игры разума (JS)

[![hexlet-check](https://github.com/vxdbxn18/backend-project-44/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/vxdbxn18/backend-project-44/actions)

Пять математических игр в терминале. Введи имя и ответь правильно на три вопроса подряд. После первой ошибки игра покажет верный ответ и завершится. Чтобы попробовать снова, запусти ту же команду.

Учебный проект Хекслета: https://ru.hexlet.io/programs/backend


## Установка

Понадобятся Git, Node.js 22.14 или новее и npm. Удобнее всего использовать актуальную LTS-версию Node.js.

```bash
git clone https://github.com/vxdbxn18/backend-project-44.git
cd backend-project-44
npm ci
npm link
```

Команда `npm link` делает игры доступными из любого каталога. Без неё можно запускать скрипты из корня проекта, например `node bin/brain-even.js`.

## Как играть

Для знакомства запусти `brain-games`. Программа спросит имя, поприветствует тебя и завершится. Для игры выбери команду из таблицы.

| Команда | Задача | Установка, победа и ошибка |
| --- | --- | --- |
| `brain-even` | Определи, чётное ли число. Ответь `yes` или `no`. | [Смотреть](https://asciinema.org/a/PoWt2QgFKr6oXxH4) · [Запись](docs/brain-even.cast) |
| `brain-calc` | Вычисли сумму, разность или произведение. | [Смотреть](https://asciinema.org/a/Z9voKWS3HT0r2VYX) · [Запись](docs/brain-calc.cast) |
| `brain-gcd` | Найди наибольший общий делитель двух чисел. | [Смотреть](https://asciinema.org/a/6b8Zp2QqY1Cks7MG) · [Запись](docs/brain-gcd.cast) |
| `brain-progression` | Восстанови число на месте `..` в арифметической прогрессии. | [Смотреть](https://asciinema.org/a/RDHkxAjcJS3yYN4q) · [Запись](docs/brain-progression.cast) |
| `brain-prime` | Определи, простое ли число. Ответь `yes` или `no`. | [Смотреть](https://asciinema.org/a/bE8qa0uN4Hr7TY38) · [Запись](docs/brain-prime.cast) |

Ссылки «Смотреть» открывают временные демонстрации на asciinema.org. Копии в столбце «Запись» остаются в репозитории. Чтобы воспроизвести их локально, установи [asciinema](https://docs.asciinema.org/) и выполни, например, `asciinema play docs/brain-even.cast`.

## Разработка

| Команда | Действие |
| --- | --- |
| `make install` | Установить зависимости из `package-lock.json` |
| `make brain-games` | Запустить приветствие |
| `make lint` | Проверить код через Oxlint и оформление через Oxfmt |
| `make lint-fix` | Отформатировать код и исправить замечания линтера |
| `make publish` | Проверить состав npm-пакета без публикации |

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
