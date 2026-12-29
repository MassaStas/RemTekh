# Как залить проект «РемТех» на GitHub

Короткая шпаргалка для Windows / macOS / Linux. Все команды выполняются
в терминале в корне проекта — там, где лежат `package.json`, `README.md`, `src/`.

---

## Шаг 1. Проверьте git и подготовьте репозиторий

Git уже должен быть установлен; проверка:

```bash
git --version
```

Если команды нет:

- **Windows** — поставьте Git for Windows: <https://git-scm.com/download/win> (или `winget install Git.Git`);
- **macOS** — `brew install git` (или установите Xcode Command Line Tools: `xcode-select --install`);
- **Linux (Ubuntu/Debian)** — `sudo apt update && sudo apt install -y git`.

В проекте уже есть `.gitignore`: он исключает `node_modules/`, `.next/`, логи
и реальный файл `.env`, но оставляет `.env.example`.

Если папка ещё не является git-репозиторием (`fatal: not a git repository`):

```bash
git init -b main

# Укажите свои имя и email (email лучше тот, что привязан к GitHub-аккаунту):
git config user.name "Ваше Имя"
git config user.email "you@example.com"

git add .
git commit -m "Первый коммит: сайт РемТех (Next.js 16 + Drizzle + PostgreSQL)"
```

> Если git-репозиторий уже инициализирован и первый коммит есть — переходите к шагу 2.

### Проверка безопасности перед отправкой

```bash
git ls-files | grep -E '(^|/)\.env$'   # НЕ должно вывести ни строки (реальный .env не коммитим)
git ls-files | grep -c node_modules     # должно быть 0
git ls-files .env.example               # должен вывести: .env.example
```

---

## Шаг 2. Создайте пустой репозиторий на github.com

1. Откройте <https://github.com/new>.
2. **Repository name:** например `remtekh`.
3. Выберите **Public** (репозиторий виден всем, бесплатные Actions) или **Private**.
4. **НЕ ставьте** галочки *Add a README file*, *Add .gitignore*, *Choose a license* —
   эти файлы уже есть в проекте, иначе при первом push возникнет конфликт.
5. Нажмите **Create repository**.

GitHub покажет адрес вида:

```
https://github.com/ВАШ_USERNAME/remtekh.git
```

---

## Шаг 3. Свяжите локальный проект с GitHub и отправьте

```bash
git branch -M main
git remote add origin https://github.com/ВАШ_USERNAME/remtekh.git
git push -u origin main
```

При первом `push` появится окно/запрос аутентификации — см. раздел ниже.

После отправки обновите страницу репозитория на GitHub: все файлы должны быть на месте,
а файл `.env` — **отсутствовать** (в репозитории есть только `.env.example`).

---

## Аутентификация при push (важно!)

Пароль от аккаунта GitHub для `git push` по HTTPS **не принимается** (с августа 2021).
Используйте один из трёх способов.

### Способ A. Персональный токен (PAT) — универсально

1. GitHub → правый верхний угол → **Settings** → внизу слева **Developer settings**
   → **Personal access tokens** → **Tokens (classic)** → **Generate new token (classic)**.
2. Задайте имя, срок (например 90 дней) и отметьте правку **`repo`** (полный доступ к репозиториям).
3. Нажмите **Generate token** и **скопируйте токен** (он показывается только один раз).
4. В терминале при запросе `Username for 'https://github.com'` введите своё имя на GitHub,
   а в `Password` — **вставьте токен** (символы при вводе не отображаются — это нормально).
5. Windows (Диспетчер учётных данных) и macOS (Keychain) сохранят токен — повторно вводить не придётся.

### Способ B. GitHub CLI — самый быстрый (создаёт репозиторий сам)

```bash
# Установка CLI:
winget install GitHub.cli      # Windows
# brew install gh              # macOS
# sudo apt install gh          # Ubuntu/Debian

gh auth login
# Выберите: GitHub.com → HTTPS → Yes (Git креды) → Login with a web browser
```

После входа одна команда создаёт репозиторий и заливает проект — шаги 2–3 не нужны:

```bash
gh repo create remtekh --public --source=. --remote=origin --push
```

### Способ C. SSH-ключ (один раз настраивается, дальше push без паролей)

```bash
ssh-keygen -t ed25519 -C "you@example.com"   # на все вопросы жмите Enter
cat ~/.ssh/id_ed25519.pub                     # macOS/Linux
# Windows (PowerShell): type $env:USERPROFILE\.ssh\id_ed25519.pub
```

Скопируйте вывод (одну строку `ssh-ed25519 AAAA...`) и добавьте её на GitHub:
**Settings → SSH and GPG keys → New SSH key → Key** → **Add SSH key**.

Затем переключите remote на SSH и отправьте:

```bash
git remote set-url origin git@github.com:ВАШ_USERNAME/remtekh.git
git push -u origin main
```

### Способ D. GitHub Desktop — через графический интерфейс

1. Скачайте <https://desktop.github.com> и войдите в аккаунт GitHub.
2. **File → Add local repository…** → выберите папку проекта (где `package.json`).
3. Нажмите **Publish repository** → укажите имя `remtekh`, выберите Public/Private
   и снимите галочку *Keep this code private*, если нужен публичный репо → **Publish**.

---

## Последующие обновления

После правок кода:

```bash
git add .
git commit -m "Краткое описание того, что изменили"
git push
```

---

## Что делать после заливки на GitHub

- Подключите репозиторий к хостингу: **Vercel** (<https://vercel.com/new>) → *Import Git Repository*;
  переменные окружения и база данных — по инструкции в [`README.md`](./README.md)
  (разделы 4.1–4.3; бесплатная облачная PostgreSQL — Aiven).
- Для деплоя на своём VPS склонируйте репозиторий на сервере и поднимите стек:
  ```bash
  git clone https://github.com/ВАШ_USERNAME/remtekh.git
  cd remtekh
  cp .env.example .env && nano .env
  docker compose up -d --build
  ```
- Если работаете из веб-среды с терминалом — выполните шаги 1 и 3 прямо в её терминале;
  если платформа предлагает кнопку **Push to GitHub** или экспорт архива — можно
  воспользоваться ею, а локально выполнять эту инструкцию уже со скачанным проектом.
