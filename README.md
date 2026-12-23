# Stationery APP — Интернет-магазин канцтоваров

Учебный проект по дисциплине «Базы данных». Серверное приложение на **Node.js** и **Express** работает с базой **PostgreSQL** через ORM **Sequelize** и хранит данные о категориях, товарах, брендах, покупателях и заказах.

Возможности проекта:

- создание, чтение, изменение и удаление записей (CRUD) для 7 таблиц;
- 7 пользовательских SQL-запросов (raw query) с параметрами;
- постраничная выгрузка товаров;
- интерактивная документация API в Swagger.

## Схема базы данных

![Схема базы данных stationery_db](db-schema.png)

## Инструкции по установке

Потребуются [Git](https://git-scm.com/) и [Docker Desktop](https://www.docker.com/products/docker-desktop/).

1. Клонируйте репозиторий:

```bash
git clone https://github.com/W1RON31/BD_PROJECT.git
cd BD_PROJECT
```

2. Создайте в корне проекта файл `.env` (пароль замените на свой):

```env
POSTGRESDB_USER=postgres
POSTGRESDB_ROOT_PASSWORD=your_password
POSTGRESDB_DATABASE=stationery_db
POSTGRESDB_LOCAL_PORT=5432
POSTGRESDB_DOCKER_PORT=5432

NODE_LOCAL_PORT=6868
NODE_DOCKER_PORT=8080
```

3. Соберите и запустите контейнеры:

```bash
docker compose up -d --build
```

## Использование

После запуска приложение доступно по адресу `http://localhost:6868`.

Пример: создать категорию.

```http
POST http://localhost:6868/api/categories
Content-Type: application/json

{ "name": "Ручки" }
```

| Адрес | Что содержит |
|---|---|
| `/api/categories` | категории товаров |
| `/api/products` | товары |
| `/api/products/paged?page=1&size=5` | товары постранично |
| `/api/brands` | бренды |
| `/api/customers` | покупатели |
| `/api/orders` | заказы |
| `/api/product-brands` | связь товаров и брендов |
| `/api/order-items` | позиции заказов |

## Вклад в проект

1. Сделайте fork репозитория.
2. Создайте ветку: `git checkout -b feature/my-change`.
3. Зафиксируйте изменения: `git commit -m "Описание изменения"`.
4. Отправьте ветку и откройте Pull Request.

## Документация

- Swagger UI (после запуска): <http://localhost:6868/api-docs>
- [Документация Sequelize](https://sequelize.org/docs/v6/)
- [Документация Express](https://expressjs.com/)

## Лицензия

Проект создан в учебных целях.

## Контактная информация

Автор: Джеппаров Эрвин, группа И-3-25.
GitHub: [W1RON31](https://github.com/W1RON31)

## Благодарности

В проекте используются открытые библиотеки [Express](https://github.com/expressjs/express), [Sequelize](https://github.com/sequelize/sequelize), [node-postgres](https://github.com/brianc/node-postgres), [swagger-jsdoc](https://github.com/Surnet/swagger-jsdoc) и [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express).
