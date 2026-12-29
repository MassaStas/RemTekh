# РемТех — сайт сервиса по ремонту бытовой техники

Полнофункциональный сайт сервисного центра: каталог из 10 видов техники с ценами
и типовыми поломками, интерактивный калькулятор, приём заявок с сохранением в
PostgreSQL, отслеживание статуса заявки по номеру/телефону, отзывы с модерацией,
FAQ, контакты и админ-панель (`/admin`) для заявок, отзывов и прайс-листа.

**Стек:** Next.js 16 (App Router, Server Components, Route Handlers) · React 19 ·
TypeScript · Tailwind CSS 4 · Drizzle ORM · PostgreSQL · Docker / Docker Compose ·
Lucide иконки · локальные шрифты Manrope / Unbounded.

---

## 1. Самый быстрый запуск — одной командой через Docker Compose

Не нужны ни локальный PostgreSQL, ни облачные базы (Neon и т.п.): Postgres,
создание таблиц и сайт поднимаются контейнерами. Нужен только [Docker](https://docs.docker.com/get-docker/)
(Windows/macOS — Docker Desktop, Ubuntu — `curl -fsSL https://get.docker.com | sh`).

```bash
git clone <url-вашего-репозитория> remtekh
cd remtekh
cp .env.example .env          # при желании поменяйте ADMIN_PIN и POSTGRES_PASSWORD
docker compose up -d --build
```

- Сайт: <http://localhost:3000>
- Админ-панель: <http://localhost:3000/admin>, PIN — значение `ADMIN_PIN` (по умолчанию `1234`)
- Остановить: `docker compose down` (данные БД сохраняются в volume `pgdata`)
- Полностью пересоздать с нуля: `docker compose down -v && docker compose up -d --build`

При первом старте контейнер `migrate` сам применит схему через `drizzle-kit push`,
а сайт при первом открытии автоматически заполнит каталог демо-данными.

---

## 2. Запуск без Docker (Node.js 22+ и PostgreSQL 15+)

```bash
npm install

# Поднимите PostgreSQL любым способом, например одним контейнером:
docker run -d --name remtekh-db \
  -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=app_db -p 5432:5432 postgres:16

cp .env.example .env
npx drizzle-kit push --force     # создать таблицы (DATABASE_URL читается из .env)
npm run dev                      # http://localhost:3000
```

Проверка production-сборки: `npm run build && npm start`.

---

## 3. Переменные окружения

См. `.env.example`. Главные:

| Переменная | Назначение |
| --- | --- |
| `DATABASE_URL` | строка подключения к PostgreSQL (локальной или облачной) |
| `ADMIN_PIN` | PIN для входа в `/admin` (обязательно смените в продакшене) |
| `SESSION_SECRET` | случайная строка для подписи cookie администратора |
| `NEXT_PUBLIC_SITE_URL` | публичный адрес сайта для `sitemap.xml` / `robots.txt` |
| `POSTGRES_PASSWORD`, `APP_PORT` | используются только `docker compose` |

Сгенерировать `SESSION_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 4. Деплой в интернет

### 4.1 Если neon.tech не открывается / заблокирован — бесплатная облачная БД Aiven

[Neon](https://neon.tech) — не единственный бесплатный serverless Postgres.
**[Aiven for PostgreSQL Free](https://aiven.io/free-postgresql-database)** даёт
постоянный бесплатный тариф без банковской карты и срока: 1 ГБ хранилища,
1 CPU / 1 ГБ RAM, TLS, бэкапы, обычная строка `postgresql://...` (лимит
`max_connections=20`, не для высокой нагрузки; неактивный сервис может
автоматически останавливаться — включается обратно из консоли).

1. Зарегистрируйтесь на <https://console.aiven.io> (вход через GitHub/Google).
2. **Create service → PostgreSQL → Free plan**, выберите ближайший регион.
3. На странице сервиса скопируйте **Service URI** вида
   `postgresql://avnadmin:ПАРОЛЬ@хост.aivencloud.com:порт/defaultdb?sslmode=require`.
4. Примените схему к облачной базе со своего компьютера:

   ```bash
   # Linux / macOS:
   DATABASE_URL="сюда-вставьте-Service-URI" npx drizzle-kit push --force

   # Windows PowerShell:
   $env:DATABASE_URL="сюда-вставьте-Service-URI"; npx drizzle-kit push --force
   ```

5. Эту же строку (`DATABASE_URL`) впишите в переменные окружения хостинга
   (Vercel / Render / ваш VPS — см. ниже).

Запасной бесплатный вариант — **[Supabase](https://supabase.com)** (500 МБ,
2 проекта), но бесплатный проект засыпает после недели неактивности
(восстанавливается кнопкой в панели), а доступ из некоторых сетей РФ нестабилен.
Строку подключения берите в **Project Settings → Database → URI**.

### 4.2 Vercel (хостинг Next.js) + облачная БД (Aiven/Neon)

Проект собирается на Vercel без дополнительной конфигурации.

1. Залейте код на GitHub и импортируйте репозиторий на <https://vercel.com/new>.
2. В **Environment Variables** добавьте `DATABASE_URL` (строка Aiven/Neon/Supabase
   с `?sslmode=require`), `ADMIN_PIN`, `SESSION_SECRET`, `NEXT_PUBLIC_SITE_URL`.
3. Таблицы уже созданы на шаге 4.1 (`drizzle-kit push`); если пропустили —
   выполните push один раз с локальной машины к облачной БД.
4. **Deploy**. Демо-данные зальются при первом открытии сайта.

> ⚠️ Бесплатный тариф **Vercel Hobby — только для личного/некоммерческого
> использования**. Сайт реального сервиса ремонта, привлекающий клиентов и
> заявки, по правилам Vercel коммерческий: нужен Pro ($20/мес) либо площадка ниже.

### 4.3 Render + бесплатная БД Aiven (есть `render.yaml`)

В корне лежит `render.yaml` — на <https://dashboard.render.com/blueprints>
можно создать веб-сервис в один клик по репозиторию. Базу возьмите на Aiven
(шаг 4.1; бесплатная БД самого Render живёт только 30 дней). В переменных
Render задайте `DATABASE_URL`, `ADMIN_PIN`, `NEXT_PUBLIC_SITE_URL`;
`SESSION_SECRET` сгенерируется автоматически. Бесплатный веб-сервис Render
засыпает после 15 минут простоя (холодный старт ~30–60 c).

### 4.4 Свой VPS в России — самый подходящий боевой вариант (Docker Compose)

Для работающего бизнеса ремонтной мастерской надёжнее и без ограничений
«некоммерческое использование» поднять всё на российском VPS с оплатой картой
РФ и ЦОД в Москве/СПб: **Selectel** (VDS от ~200 ₽/мес, 1 GB/10 GB),
**FirstVDS** («Старт» 2 GB/40 GB ~519 ₽/мес — комфортно для сборки и Postgres),
**AdminVPS** (от ~349 ₽/мес), **Timeweb Cloud** (от ~200–700 ₽/мес в зависимости
от линейки), **Cloud.ru** (новым аккаунтам дают бонусные рубли). Для всей стены
(Next + Postgres на одной машине) рекомендуется **1–2 ГБ RAM и диск от 20 ГБ**.

На сервере Ubuntu 22.04/24.04:

```bash
curl -fsSL https://get.docker.com | sh
git clone <url-репозитория> /opt/remtekh && cd /opt/remtekh
cp .env.example .env
nano .env                     # ADMIN_PIN, SESSION_SECRET, POSTGRES_PASSWORD, NEXT_PUBLIC_SITE_URL
docker compose up -d --build  # приложение слушает :3000, БД — в internal-сети compose
```

Дальше — Nginx reverse-proxy на 3000 и бесплатный TLS:

```bash
sudo apt install -y nginx certbot python3-certbot-nginx
# server_name your-domain.ru; location / { proxy_pass http://127.0.0.1:3000; ... }
sudo certbot --nginx -d your-domain.ru
```

Альтернатива без Docker — Node 22 + PostgreSQL + PM2 + systemd по схеме из
предыдущей версии инструкции (стандартный `npm ci && npx drizzle-kit push &&
npm run build && pm2 start "npm start -- start"`).

**Amvera Cloud** ([amvera.ru](https://amvera.ru)) — российский PaaS с деплоем из
Git/Docker и управляемым PostgreSQL (приложение от ~170 ₽/мес + БД от ~290 ₽/мес
за инстанс и диск; при регистрации начисляют пробный баланс): создайте проект из
репозитория с Docker-окружением и подключите их PostgreSQL как `DATABASE_URL`.

### 4.5 Oracle Cloud Always Free

Единственный по-настоящему бесплатный постоянный VPS (ARM Ampere до 4 OCPU/24 ГБ
или micro AMD), но требует банковскую карту для верификации (российские карты
могут не подойти). На нём по шагам 4.4 поднимается полный стек в Docker.

---

## 5. Полезное

- **Админ-панель** `/admin`: заявки (статусы и комментарии, клиент видит историю
  на `/track`), модерация отзывов, редактирование прайса. PIN = `$ADMIN_PIN`.
- **Отслеживание заявки** `/track`: номер вида `RT-48213` или телефон.
- **Демо-данные** (телефон, адрес, реквизиты ИП, отзывы, статистика) вымышлены —
  перед реальным запуском замените их в `src/lib/catalog.ts`,
  `src/components/Footer.tsx` и `src/app/contacts/page.tsx`.
- `sitemap.xml` и `robots.txt` генерируются автоматически.
- Схема БД описана в `src/db/schema.ts`; после её изменения применяйте
  `npx drizzle-kit push --force` (или пересоберите compose — контейнер `migrate`
  сделает это сам).
