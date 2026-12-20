export type ContentBlock =
  | { type: "text"; value: string }
  | { type: "code"; value: string }
  | { type: "note"; value: string }
  | { type: "link"; label: string; href: string; description?: string }
  | {
      type: "quiz";
      question: string;
      options: string[];
      correctIndex: number;
      explanation: string;
    }
  | {
      type: "task";
      title: string;
      description: string;
      starterCode: string;
      solution: string;
    };

export type TheorySection = {
  heading: string;
  blocks: ContentBlock[];
};

export const module1Theory: TheorySection[] = [
  {
    heading: "Что такое база данных и зачем она нужна",
    blocks: [
      {
        type: "text",
        value:
          "База данных (БД) — это организованное хранилище данных, которым удобно управлять: искать, добавлять, изменять и удалять записи. Система управления базами данных (СУБД) — программа, которая этим хранилищем управляет. В нашем экзамене используется PostgreSQL, а работать с ней мы будем через pgAdmin — графическую оболочку к СУБД.",
      },
      {
        type: "text",
        value:
          "В предметной области «Чудо Обувь» нужно хранить: пользователей системы, роли, модели обуви, размеры, доступное количество по каждой модели и размеру, заказы и состав заказов. Если хранить всё в одной таблице, данные будут дублироваться и противоречить друг другу. Поэтому базу проектируют по правилам нормализации.",
      },
    ],
  },
  {
    heading: "Нормализация: 1НФ, 2НФ, 3НФ",
    blocks: [
      {
        type: "text",
        value:
          "Нормализация — это процесс разбиения данных на таблицы так, чтобы избежать дублирования и аномалий при изменении, вставке и удалении. На экзамене обязательна третья нормальная форма (3НФ).",
      },
      {
        type: "text",
        value:
          "Первая нормальная форма (1НФ): в каждой ячейке таблицы хранится одно неделимое значение. Нельзя хранить список размеров в одной ячейке — каждый размер должен быть отдельной строкой.",
      },
      {
        type: "text",
        value:
          "Вторая нормальная форма (2НФ): таблица находится в 1НФ, и каждый неключевой атрибут зависит от всего первичного ключа целиком, а не от его части. Это важно для таблиц составного ключа, например «товарная позиция = модель + размер».",
      },
      {
        type: "text",
        value:
          "Третья нормальная форма (3НФ): таблица находится в 2НФ, и в ней нет транзитивных зависимостей — неключевые атрибуты зависят только от первичного ключа, а не от других неключевых атрибутов. Например, нельзя в таблице заказов хранить ФИО клиента и его логин: ФИО зависит от клиента, а не от заказа. Клиента выносим в отдельную таблицу users.",
      },
      {
        type: "note",
        value:
          "Запомнить: 3НФ = «каждый факт хранится в одном месте». Если одно и то же значение повторяется в нескольких строках — это повод вынести его в отдельную таблицу.",
      },
    ],
  },
  {
    heading: "ER-диаграмма и сущности «Чудо Обувь»",
    blocks: [
      {
        type: "text",
        value:
          "ER-диаграмма (Entity-Relationship) — схема сущностей и связей между ними. На ней таблицы показаны прямоугольниками, а связи — линиями. Для системы оформления заказа обуви выделяются сущности: roles, users, products, sizes, stock_items, orders, order_items.",
      },
      {
        type: "text",
        value:
          "Связи: один пользователь имеет одну роль (users → roles), один заказ имеет много позиций (orders → order_items), одна модель может иметь много размеров через остатки (products → stock_items ← sizes), один заказ содержит много товарных позиций, каждая из которых ссылается на модель и размер.",
      },
      {
        type: "text",
        value:
          "На ER-диаграмме обозначают первичные ключи (PK) и внешние ключи (FK). Первичный ключ уникально идентифицирует строку, внешний ключ ссылается на первичный ключ другой таблицы и обеспечивает ссылочную целостность — нельзя создать заказ на несуществующего пользователя.",
      },
    ],
  },
  {
    heading: "SQL: INSERT, SELECT, JOIN",
    blocks: [
      {
        type: "text",
        value:
          "SQL — язык запросов к реляционным базам данных. В модуле 1 нужны четыре команды: CREATE TABLE (создать таблицу), INSERT (добавить строки), SELECT (выбрать данные), JOIN (соединить таблицы по ключам).",
      },
      {
        type: "code",
        value: `-- Заполнение справочника ролей
INSERT INTO public.roles (role_name)
VALUES
    ('Администратор'),
    ('Менеджер'),
    ('Авторизованный пользователь');

-- Проверка
SELECT *
FROM public.roles
ORDER BY role_id;`,
      },
      {
        type: "text",
        value:
          "SERIAL — это специальный тип PostgreSQL, который делает столбец автоинкрементным. Когда вы пишете role_id SERIAL PRIMARY KEY, PostgreSQL сам создаёт последовательность и при каждой вставке строки без указания role_id подставляет следующее число: 1, 2, 3 и так далее. Это удобно для первичных ключей: не нужно вручную следить за нумерацией. Важно: в INSERT не указывайте этот столбец — пусть PostgreSQL заполняет его сам. Если указать вручную, можно случайно создать дубликат или сбить последовательность.",
      },
      {
        type: "text",
        value:
          "Отличие SERIAL от INTEGER: INTEGER — обычное целое число, вы сами указываете значение при вставке. SERIAL — это INTEGER плюс автоматическая последовательность. В нашем скрипте все первичные ключи объявлены как SERIAL, а внешние ключи (role_id в users, product_id в order_items и т.д.) — как INTEGER, потому что они ссылаются на уже существующие значения и не должны генерироваться автоматически.",
      },
      {
        type: "text",
        value:
          "JOIN нужен, когда данные лежат в разных таблицах. Например, чтобы вывести пользователей вместе с названиями ролей, соединяем users и roles по role_id.",
      },
      {
        type: "code",
        value: `SELECT
    u.user_id,
    u.last_name,
    u.first_name,
    u.middle_name,
    u.login,
    r.role_name
FROM public.users AS u
JOIN public.roles AS r
    ON u.role_id = r.role_id
ORDER BY u.user_id;`,
      },
    ],
  },
  {
    heading: "Полный разбор скрипта создания базы данных",
    blocks: [
      {
        type: "text",
        value:
          "Скрипт ниже создаёт все семь таблиц системы «Чудо Обувь». Разберём его построчно: что делает каждая таблица, зачем нужны те или иные поля, типы и ограничения.",
      },
      {
        type: "code",
        value: `BEGIN;

CREATE TABLE public.roles (
    role_id SERIAL PRIMARY KEY,
    role_name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE public.users (
    user_id SERIAL PRIMARY KEY,
    last_name VARCHAR(100) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    middle_name VARCHAR(100),
    login VARCHAR(100) NOT NULL UNIQUE,
    role_id INTEGER NOT NULL REFERENCES public.roles(role_id)
);

CREATE TABLE public.products (
    product_id SERIAL PRIMARY KEY,
    category VARCHAR(100) NOT NULL,
    subcategory VARCHAR(100) NOT NULL,
    image_path VARCHAR(500),
    product_name VARCHAR(255) NOT NULL,
    manufacturer VARCHAR(200) NOT NULL,
    description TEXT,
    composition TEXT,
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0)
);

CREATE TABLE public.sizes (
    size_id SERIAL PRIMARY KEY,
    size_value NUMERIC(4, 1) NOT NULL UNIQUE
);

CREATE TABLE public.stock_items (
    stock_item_id SERIAL PRIMARY KEY,
    product_id INTEGER NOT NULL REFERENCES public.products(product_id),
    size_id INTEGER NOT NULL REFERENCES public.sizes(size_id),
    quantity_available INTEGER NOT NULL CHECK (quantity_available >= 0),
    CONSTRAINT uq_stock_product_size UNIQUE (product_id, size_id)
);

CREATE TABLE public.orders (
    order_id SERIAL PRIMARY KEY,
    order_date DATE NOT NULL,
    user_id INTEGER NOT NULL REFERENCES public.users(user_id)
);

CREATE TABLE public.order_items (
    order_item_id SERIAL PRIMARY KEY,
    order_id INTEGER NOT NULL REFERENCES public.orders(order_id),
    product_id INTEGER NOT NULL REFERENCES public.products(product_id),
    size_id INTEGER NOT NULL REFERENCES public.sizes(size_id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0)
);

COMMIT;`,
      },
      {
        type: "text",
        value:
          "BEGIN и COMMIT — начало и конец транзакции. Если на каком-то шаге произойдёт ошибка, вся транзакция откатится, и база не останется в полу готовом состоянии. Это хорошая практика для скриптов миграции.",
      },
      {
        type: "text",
        value:
          "Таблица roles — справочник ролей. role_id SERIAL PRIMARY KEY — первичный ключ. SERIAL означает, что PostgreSQL сам присваивает номер: первой вставленной роли достанется 1, второй — 2, третьей — 3. Вручную вставлять role_id не нужно. PRIMARY KEY означает, что значение уникально и не может быть NULL. role_name VARCHAR(100) NOT NULL UNIQUE — название роли, обязательное и уникальное: две роли с одинаковым названием создать нельзя. Именно этот справочник заполняется вручную через INSERT (Администратор, Менеджер, Авторизованный пользователь).",
      },
      {
        type: "text",
        value:
          "Таблица users — пользователи системы. user_id SERIAL PRIMARY KEY — первичный ключ, PostgreSQL сам присваивает номер. last_name, first_name — обязательные строки (NOT NULL), middle_name — необязательное отчество (может быть NULL). login VARCHAR(100) NOT NULL UNIQUE — уникальный логин для входа, по нему авторизация. role_id INTEGER NOT NULL REFERENCES public.roles(role_id) — внешний ключ на roles: у каждого пользователя ровно одна роль, и роль должна существовать в справочнике. Это и есть ссылочная целостность: нельзя создать пользователя с role_id = 99, если такой роли нет.",
      },
      {
        type: "text",
        value:
          "Таблица products — модели обуви. product_id SERIAL PRIMARY KEY — первичный ключ, PostgreSQL сам присваивает номер. category и subcategory — категория и подкатегория (обязательные). image_path VARCHAR(500) — путь к изображению, может быть NULL: на экзамене предусмотрена картинка-заглушка picture.png, если изображения нет. product_name VARCHAR(255) NOT NULL — наименование модели. manufacturer VARCHAR(200) NOT NULL — производство. description и composition — TEXT (длинные строки, без ограничения длины). price NUMERIC(10, 2) NOT NULL CHECK (price >= 0) — цена в рублях с двумя знаками после запятой, не может быть отрицательной. NUMERIC(10, 2) означает до 10 цифр всего, из них 2 после запятой: максимум 99 999 999.99.",
      },
      {
        type: "text",
        value:
          "Таблица sizes — справочник размеров. size_id SERIAL PRIMARY KEY — первичный ключ, PostgreSQL сам присваивает номер. size_value NUMERIC(4, 1) NOT NULL UNIQUE — значение размера, например 36.5 или 42.0. NUMERIC(4, 1) — до 4 цифр, одна после запятой. UNIQUE не даёт создать два одинаковых размера.",
      },
      {
        type: "text",
        value:
          "Таблица stock_items — товарные позиции: остатки по каждой модели и размеру. stock_item_id SERIAL PRIMARY KEY — первичный ключ, PostgreSQL сам присваивает номер. product_id и size_id — внешние ключи на products и sizes. quantity_available INTEGER NOT NULL CHECK (quantity_available >= 0) — доступное количество, не может быть отрицательным. CONSTRAINT uq_stock_product_size UNIQUE (product_id, size_id) — составное ограничение уникальности: одна пара «модель + размер» должна встречаться в таблице только один раз. Это как раз то место, где 2НФ и 3НФ себя проявляют: сочетание «модель + размер» — это отдельная сущность, а не список в одной ячейке.",
      },
      {
        type: "text",
        value:
          "Таблица orders — заказы. order_id SERIAL PRIMARY KEY — первичный ключ, PostgreSQL сам присваивает номер. order_date DATE NOT NULL — дата заказа, без времени. user_id INTEGER NOT NULL REFERENCES public.users(user_id) — кто оформил заказ. В таблице orders нет ФИО клиента — оно берётся из users через JOIN. Это и есть 3НФ: ФИО зависит от пользователя, а не от заказа, поэтому хранится в users.",
      },
      {
        type: "text",
        value:
          "Таблица order_items — состав заказа. order_item_id SERIAL PRIMARY KEY — первичный ключ, PostgreSQL сам присваивает номер. order_id — внешний ключ на orders, product_id — на products, size_id — на sizes. quantity INTEGER NOT NULL CHECK (quantity > 0) — количество пар в заказе, строго больше нуля. price NUMERIC(10, 2) NOT NULL CHECK (price >= 0) — цена за единицу товара на момент оформления заказа. Здесь цена дублируется осознанно: цена в products может измениться позже, а история заказа должна сохраниться. Это не нарушение 3НФ, а зафиксированный факт.",
      },
      {
        type: "note",
        value:
          "Обратите внимание на порядок создания таблиц: roles → users → products → sizes → stock_items → orders → order_items. Таблицы со внешними ключами создаются после тех, на которые они ссылаются. Если создать order_items раньше orders, PostgreSQL выдаст ошибку: ссылка на несуществующую таблицу.",
      },
    ],
  },
  {
    heading: "Импорт данных из Excel через pgAdmin",
    blocks: [
      {
        type: "text",
        value:
          "Исходные данные заказчика лежат в Excel-файлах Products_import.xlsx, Sizes_import.xlsx, Stock_Items_import.xlsx, Orders_import.xlsx, Users_import.xlsx. Порядок импорта: сначала справочники (roles, products, sizes), затем зависимые таблицы (users, stock_items, orders, order_items).",
      },
      {
        type: "text",
        value:
          "Шаг 1. Таблица roles заполняется вручную через INSERT (см. раздел выше). После выполнения проверяем, какие id получили роли: Администратор — 1, Менеджер — 2, Авторизованный пользователь — 3. Эти id понадобятся на следующем шаге.",
      },
      {
        type: "text",
        value:
          "Шаг 2. Users_import.xlsx. В этом файле нет числового role_id — есть название роли в столбце E. Нужно заменить название роли на её id. В Excel добавляем столбец F и в ячейку F2 пишем формулу: =ЕСЛИ(E2=\"Администратор\";1;ЕСЛИ(E2=\"Менеджер\";2;ЕСЛИ(E2=\"Авторизованный пользователь\";3;\"ПРОВЕРИТЬ\"))). Формула протягивается вниз. Затем столбец F копируется и вставляется в столбец E как значения (Paste Special → Values). После этого файл сохраняется как CSV (UTF-8).",
      },
      {
        type: "text",
        value:
          "Шаг 3. В pgAdmin: правой кнопкой по таблице users → Import/Export Data → вкладка General: Import, Filename — путь к Users_import.csv, Format — csv, Encoding — UTF8. Вкладка Columns: убрать колонку user_id (крестиком), потому что PostgreSQL сгенерирует её сам через SERIAL; оставить last_name, first_name, middle_name, login, role_id. Вкладка Options: включить Header (первая строка с названиями столбцов не импортируется), Delimiter — запятая, Quote — двойная кавычка. Нажать OK.",
      },
      {
        type: "text",
        value:
          "Шаг 4. Products_import.xlsx. Этот файл менять не нужно — сохраняем как CSV (UTF-8) как есть. В pgAdmin: Import/Export Data → Import → CSV → UTF8 → Columns: убрать product_id, оставить category, subcategory, image_path, product_name, manufacturer, description, composition, price → Options: Header, запятая, двойная кавычка.",
      },
      {
        type: "text",
        value:
          "Шаг 5. Sizes_import.xlsx. Сохраняем как CSV (UTF-8) как есть. Импортируем в таблицу sizes: убрать size_id, оставить size_value, включить Header.",
      },
      {
        type: "text",
        value:
          "Шаг 6. Stock_Items_import.xlsx и Orders_import.xlsx импортируются через промежуточные таблицы — подробная пошаговая инструкция со скриншотами и скриптами лежит в файле по ссылке ниже. Скачайте его и откройте перед выполнением шага.",
      },
      {
        type: "link",
        label: "Скачать подробную инструкцию по импорту (DOCX)",
        href: "/module1-import.docx",
      },
      {
        type: "text",
        value:
          "После каждого импорта проверяем результат запросом: SELECT * FROM users; SELECT * FROM products; SELECT * FROM sizes; SELECT * FROM stock_items; SELECT * FROM orders;.",
      },
      {
        type: "note",
        value:
          "Если импорт падает с ошибкой типа или кодировки — проверьте, что CSV сохранён в UTF-8, разделитель — запятая, первая строка с заголовками включена как Header, а колонка с автоинкрементным id убрана из списка Columns.",
      },
    ],
  },
  {
    heading: "Тестовое задание",
    blocks: [
      {
        type: "quiz",
        question:
          "Какое условие обязательно должно выполняться, чтобы таблица находилась в третьей нормальной форме (3НФ)?",
        options: [
          "В каждой ячейке хранится одно неделимое значение",
          "Каждый неключевой атрибут зависит от всего первичного ключа, а не от его части",
          "Нет транзитивных зависимостей: неключевые атрибуты зависят только от первичного ключа",
          "Все внешние ключи имеют тип INTEGER",
        ],
        correctIndex: 2,
        explanation:
          "3НФ — это 2НФ плюс отсутствие транзитивных зависимостей. Вариант 1 — это 1НФ, вариант 2 — 2НФ. Вариант 4 не относится к нормализации.",
      },
    ],
  },
  {
    heading: "Задание на написание кода",
    blocks: [
      {
        type: "task",
        title: "Создание таблицы order_items",
        description:
          "Напишите SQL-скрипт создания таблицы order_items для системы «Чудо Обувь». Таблица должна содержать: первичный ключ order_item_id (целое, автоинкрементное), внешний ключ order_id на orders, внешний ключ product_id на products, внешний ключ size_id на sizes, количество quantity (целое, строго больше нуля) и цену price (дробное, до 10 цифр, 2 знака после запятой, неотрицательная). Используйте схему public.",
        starterCode: `CREATE TABLE public.order_items (
    -- допишите поля здесь
);`,
        solution: `CREATE TABLE public.order_items (
    order_item_id SERIAL PRIMARY KEY,
    order_id INTEGER NOT NULL REFERENCES public.orders(order_id),
    product_id INTEGER NOT NULL REFERENCES public.products(product_id),
    size_id INTEGER NOT NULL REFERENCES public.sizes(size_id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0)
);`,
      },
    ],
  },
];