## Install

```bash
npx prisma init --datasourse-provider <sql-engine>
npm install @prisma/client
```

## Write DB models

> **It was written in `prisma/schema.prisma`** > **Written in this pattern**

```javascript
// model ModelName {
//	 column datatype options
// }

model User {
	id Int @id @default(autoincrement())
	firstName String
	lastName String
	age Int
	createdAt DateTime @default(now())
	updatedAt DateTime @updatedAt
}
```

## Migrations

> **Create the database migration file**

```bash
npx prisma generate
npx prisma migrate dev --name init --create-only # create a new migration file inside prisma/migrations, and not apply it in database
# without --create-only apply it direct to database
```

> **Result will be like that**

```sql
-- CreateTable
CREATE TABLE `User` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `username` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `User_username_key`(`username`),
    UNIQUE INDEX `User_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

```

## Implement the migration file into database

> **Implement the migration file into db**

```bash
npx prisma migrate deploy # apply the migration files inside database
```

> **Database after migration deploy**

```bash
MariaDB [Users]> describe User;
+-----------+--------------+------+-----+----------------------+----------------+
| Field     | Type         | Null | Key | Default              | Extra          |
+-----------+--------------+------+-----+----------------------+----------------+
| id        | int(11)      | NO   | PRI | NULL                 | auto_increment |
| username  | varchar(191) | NO   | UNI | NULL                 |                |
| email     | varchar(191) | NO   | UNI | NULL                 |                |
| createdAt | datetime(3)  | NO   |     | current_timestamp(3) |                |
| updatedAt | datetime(3)  | NO   |     | NULL                 |                |
+-----------+--------------+------+-----+----------------------+----------------+
5 rows in set (0.000 sec)
```

---

## Simple codes

> **Insert data**

```javascript
// prisma.<table>.create
app.post("/user", async (req, res) => {
    const { firstName, lastName, age } = req.body;
    const user = await prisma.user.create({
        data: { firstName, lastName, age },
    });

    res.json(user);
});
```

> **Retrieve all table data**

```javascript
// prisma.<table>.findMany
app.get("/user", async (req, res) => {
    const allUser = await prisma.user.findMany();
    res.json(allUser);
});
```

> **Retrieve specific data**

```javascript
// prisma.<table>.findUnique
// use `where` object with the specific value like `id` to identify the row
app.get("/user/:id", async (req, res) => {
    const user = await prisma.user.findUnique({
        where: {
            id: +req.params.id,
        },
    });
    res.json(user);
});
```

> **Update specific row**

```javascript
// prisma.<table>.update
// use `where` object with the specific value like `id` to identify the row
// use `data` object with the new data like `age, firstName`.
app.patch("/user/:id", async (req, res) => {
    const { age, firstName } = req.body;
    const user = await prisma.user.update({
        where: { id: +req.params.id },
        data: { age, firstName },
    });
    res.json(user);
});
```

> **Delete specific row**

```javascript
// prisma.<table>.delete
// use `where` object with the specific value like `id` to identify the row

app.delete("/user/:id", async (req, res) => {
    await prisma.user.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: "User deleted successfully." });
});
```

---

## Relations in Prisma

> **One to Many**

```javascript
// User -> Post
// 1 -> M
model User {
  id            Int      @id @default(autoincrement())
  firstName     String
  lastName      String
  age           Int
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  posts         Post[]   @relation("author")
  favoritePosts Post[]   @relation("favoritePost")
}

model Post {
  id            String   @id @default(uuid())
  title         String
  active        Boolean
  data          Json
  author        User     @relation("author", fields: [userId], references: [id])
  userId        Int
  favoritedBy   User?    @relation("favoritePost", fields: [favoritedById], references: [id])
  favoritedById Int?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}
```

-   **In user model:**
    -   Add new column and his _type_ from the `Many relation` model with square brackets.
    -   Add `@relation` attribute and pass the relation key to it.
        -   Like `posts`, and `favoritePosts` in `User` model.
-   **In Post model:**
    -   Add new column and his _type_ from the `One relation` model
    -   Add `@relation` attribute and pass `relation_key`, `fields`, and `references` args.
        -   `relation_key` its a key to link the two models together.
        -   `fields` to pass the column that will save the another model id.
        -   `references` to pass the name of another id column.

> **Many to Many**

```javascript
model Post {
  id            String     @id @default(uuid())
  title         String
  active        Boolean
  data          Json
  author        User       @relation("author", fields: [userId], references: [id])
  userId        Int
  favoritedBy   User?      @relation("favoritePost", fields: [favoritedById], references: [id])
  favoritedById Int?
  categories      Category[]
  createdAt     DateTime   @default(now())
  updatedAt     DateTime   @updatedAt
}

model Category {
  id     String @id @default(uuid())
  title  String
  posts  Post[]
  createdAt     DateTime   @default(now())
  updatedAt     DateTime   @updatedAt
}
```

-   **In both models**
    -   Add new column and make his `type` from another model with brackets.

> **One to One**

```javascript
model User {
  id            Int           @id @default(autoincrement())
  firstName     String
  lastName      String
  age           Int
  createdAt     DateTime      @default(now())
  updatedAt     DateTime      @updatedAt
  posts         Post[]        @relation("author")
  favoritePosts Post[]        @relation("favoritePost")
  profileImage  profileImage?
}

model profileImage {
  id        String   @id @default(uuid())
  url       String
  user      User     @relation(fields: [userId], references: [id])
  userId    Int      @unique
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

-   **In User model:**
    -   Add new column and make his `type` optional from another `model`
-   **In profileImage model:**
    -   Add new column and make his `type` from another `model`.
        -   Add `@relation` attribute and pass `relation_key`, `fields`, and `references` args.
    -   Add another column with `@unique` attribute.

---

## Block Attributes

> **It written in the bottom of model and have double `@` before it:**

```javascript
// Like
model Post {
  id            String     @id @default(uuid())
  title         String
  active        Boolean
  data          Json
  author        User       @relation("author", fields: [userId], references: [id])
  userId        Int
  favoritedBy   User?      @relation("favoritePost", fields: [favoritedById], references: [id])
  favoritedById Int?
  categories      Category[]
  createdAt     DateTime   @default(now())
  updatedAt     DateTime   @updatedAt

  @@unique([title, author]) // this mean it will make both title, and author unique.
  @@index([title]) // to speed the process of search by title
  @@id([title, createdAt]) // Make a compain id from title and createdAt
}
```

---

## Enum

> **Add specific values for columns:**

```javascript
// enum Name { ... }
enum Role {
	user
	admin
	supervisor
	superadmin
}

model User {
  id            Int           @id @default(autoincrement())
  firstName     String
  lastName      String
  age           Int
  role          Role          @default(user)
  createdAt     DateTime      @default(now())
  updatedAt     DateTime      @updatedAt
  posts         Post[]        @relation("author")
  favoritePosts Post[]        @relation("favoritePost")
  profileImage  profileImage?
}
```

-   **In User model:**
    -   Add new column with `enum name`, and add `default value `from `values`.

## Complete [[#Simple codes]]

> **Control the returned data:**

```javascript
const add = async (req, res) => {
    const { title, userId, data } = req.body;
    const post = await PrismaConf.post.create({
        data: { title, userId, data },
        include: {
            author: {
                select: {
                    firstName: true,
                    lastName: true,
                },
            },
        },
    });

    res.json(post);
};
```

-   **`include`** used to identify what's the model will return like here author and it refer to User model.
-   **`select`** used to identify the columns of model like `firstName`, `lastName` here.

> **Filtering:**

```javascript
const items = async (req, res) => {
    const { page = 0, limit = 2, title } = req.query;
    const posts = await PrismaConf.post.findMany({
        orderBy: {
            createdAt: "asc", // desc -> newest first
            // asc -> oldest first
        },
        take: Number(limit),
        skip: Number(page) * Number(limit),
        where: title
            ? {
                  AND: [{ title: { contains: title } }, { active: true }],
              }
            : {},
    });

    res.json(posts);
};
```

-   **`orederBy`** used to sort results.
    -   `asc` oldest → newest.
    -   `desc` newest → oldest.
-   **`take`** used to identify the count of rows in result.
-   **`skip`** used to identify the number of page.
-   **`where`** used to return specific data.
    -   **`AND`** used to return just results that pass all conditions.

#### You can read about another condition and filters, by type {} in `findMany` and **CTRL + RIGHT CLICK** to see them, and in select, where {} the same thing to see them too.