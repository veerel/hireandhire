# HIRE n HIRE — Database Spec
> Reference when writing migrations, API routes, or seed scripts.

## Connection
```typescript
// src/lib/db.ts
import mysql from 'mysql2/promise';
const pool = mysql.createPool({ uri: process.env.DATABASE_URL, waitForConnections: true, connectionLimit: 10 });
export const query = async <T = unknown>(sql: string, params?: unknown[]): Promise<T[]> => {
  const [rows] = await pool.execute(sql, params);
  return rows as T[];
};
export const queryOne = async <T = unknown>(sql: string, params?: unknown[]): Promise<T | null> => {
  const rows = await query<T>(sql, params);
  return rows[0] ?? null;
};
```

## Rules
- Raw SQL only — NO ORM, NO Prisma
- Always `?` placeholders — no string concatenation
- UUIDs via `crypto.randomUUID()` in app layer — never MySQL UUID()
- ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 on all tables

---

## Migrations (run in order)

### 001_create_users.sql
```sql
CREATE TABLE users (
  id            CHAR(36)     NOT NULL PRIMARY KEY,
  email         VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at    DATETIME     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

### 002_create_blogs.sql
```sql
CREATE TABLE blogs (
  id              CHAR(36)     NOT NULL PRIMARY KEY,
  title           VARCHAR(500) NOT NULL,
  slug            VARCHAR(500) NOT NULL UNIQUE,
  cover_image_url TEXT,
  author_name     VARCHAR(255) DEFAULT 'HIRE n HIRE',
  category        ENUM('SEO','Strategy','Writing','Case Study','CaaS') DEFAULT 'SEO',
  body_html       LONGTEXT,
  seo_title       VARCHAR(255),
  seo_description VARCHAR(320),
  focus_keyword   VARCHAR(255),
  og_image_url    TEXT,
  status          ENUM('draft','published','archived') DEFAULT 'draft',
  published_at    DATETIME,
  created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

### 003_create_testimonials.sql
```sql
CREATE TABLE testimonials (
  id              CHAR(36)    NOT NULL PRIMARY KEY,
  author_name     VARCHAR(255) NOT NULL,
  author_role     VARCHAR(255),
  author_company  VARCHAR(255),
  quote           TEXT        NOT NULL,
  rating          TINYINT     DEFAULT 5,
  avatar_initials VARCHAR(3),
  is_visible      TINYINT(1)  DEFAULT 1,
  display_order   INT         DEFAULT 0,
  created_at      DATETIME    DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

### 004_create_packages.sql
```sql
CREATE TABLE packages (
  id             CHAR(36)    NOT NULL PRIMARY KEY,
  type           ENUM('blog','caas') NOT NULL DEFAULT 'blog',
  name           VARCHAR(255) NOT NULL,
  price_display  VARCHAR(100) NOT NULL,
  price_period   VARCHAR(100) DEFAULT 'per month',
  word_range     VARCHAR(100),
  price_per_word VARCHAR(50),
  is_featured    TINYINT(1)  DEFAULT 0,
  is_visible     TINYINT(1)  DEFAULT 1,
  badge_text     VARCHAR(100),
  cta_text       VARCHAR(100) DEFAULT 'Get Started',
  display_order  INT         DEFAULT 0,
  created_at     DATETIME    DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE package_features (
  id         CHAR(36)    NOT NULL PRIMARY KEY,
  package_id CHAR(36)    NOT NULL,
  feature    VARCHAR(500) NOT NULL,
  sort_order INT         DEFAULT 0,
  FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

### 005_create_enquiries.sql
```sql
CREATE TABLE enquiries (
  id         CHAR(36)    NOT NULL PRIMARY KEY,
  name       VARCHAR(255) NOT NULL,
  email      VARCHAR(255) NOT NULL,
  phone      VARCHAR(50),
  service    VARCHAR(255),
  message    TEXT,
  status     ENUM('new','read','replied','archived') DEFAULT 'new',
  created_at DATETIME    DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

---

## Seed Data — scripts/seed-admin.js

Script must:
1. Connect via DATABASE_URL
2. Generate IDs with crypto.randomUUID()
3. Hash `Admin@HnH2024` with bcrypt (12 rounds)
4. Upsert user `admin@hireandhire.in`
5. Insert all 6 packages + their features

### Blog Packages (type='blog')
| name | price_display | is_featured | features |
|---|---|---|---|
| Starter Spark | ₹4,599 | 0 | 4 SEO blog articles/mo · Keyword research · Up to 1,500 words · 2 revisions · 7-day delivery |
| Growth Engine | ₹7,499 | 1 | 6–8 SEO blog articles/mo · Full SEO support · Up to 2,000 words · 3 revisions · Priority 5-day delivery · Dedicated writer |
| Authority Builder | ₹10,499 | 0 | 10–12 SEO blog articles/mo · Complete content strategy · Up to 2,500 words · Unlimited revisions · 5-day SLA · Dedicated writer + editor |

### CaaS Plans (type='caas')
| name | price_display | word_range | price_per_word | is_featured | features |
|---|---|---|---|---|---|
| Starter Plus | ₹13,499 | 10,000–15,000 words/mo | ₹1.2–1.35/word | 0 | Keyword optimised · 2 revisions · All formats · Monthly delivery |
| Growth Deck | ₹21,999 | 20,000–25,000 words/mo | ₹0.88–1.1/word | 1 | SEO support · Priority delivery · 3 revisions · Dedicated writer · Monthly strategy review |
| Growth Vault | ₹27,999 | Scalable & customisable | <₹0.85/word | 0 | Complete SEO · Unlimited revisions · Scalable · Dedicated team · Custom packages welcome |

---

## API Route Conventions

```
GET  /api/packages?type=blog   → public — visible blog packages + features
GET  /api/packages?type=caas   → public — visible caas packages + features
GET  /api/packages             → admin JWT — all packages
POST /api/packages             → admin JWT
PUT  /api/packages/[id]        → admin JWT
DELETE /api/packages/[id]      → admin JWT

GET  /api/blogs                → public — published only, newest first
GET  /api/blogs?category=SEO   → public — filtered
GET  /api/blogs/[slug]         → public — single post
POST /api/blogs                → admin JWT
PUT  /api/blogs/[id]           → admin JWT
DELETE /api/blogs/[id]         → admin JWT

GET  /api/testimonials         → public — visible, ordered by display_order
POST /api/testimonials         → admin JWT
PUT  /api/testimonials/[id]    → admin JWT
DELETE /api/testimonials/[id]  → admin JWT

POST /api/enquiries            → public — contact form submission
GET  /api/enquiries            → admin JWT
GET  /api/enquiries?status=new → admin JWT — filtered
PUT  /api/enquiries/[id]       → admin JWT — update status
```

All admin routes verify JWT inside the route handler — don't rely on middleware alone.

---

## Auth

- Provider: Credentials (email + password)
- Strategy: JWT, HttpOnly cookie, SameSite=Strict
- Session expiry: 8 hours
- JWT payload: `{ email, role: 'admin' }`
- Admin credentials: `admin@hireandhire.in` / `Admin@HnH2024`
- Middleware: protect all /admin/* except /admin/login
- Rate limit /api/auth/signin: max 5 attempts per 15 min per IP
