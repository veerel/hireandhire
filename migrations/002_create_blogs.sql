CREATE TABLE IF NOT EXISTS blogs (
  id              VARCHAR(36)                             NOT NULL PRIMARY KEY,
  title           VARCHAR(500)                            NOT NULL,
  slug            VARCHAR(500)                            NOT NULL UNIQUE,
  cover_image_url TEXT,
  author_name     VARCHAR(255)                            NOT NULL DEFAULT 'HIRE n HIRE',
  category        VARCHAR(100),
  body_html       LONGTEXT,
  seo_title       VARCHAR(255),
  seo_description VARCHAR(320),
  focus_keyword   VARCHAR(255),
  og_image_url    TEXT,
  status          ENUM('draft','published','archived')    NOT NULL DEFAULT 'draft',
  published_at    DATETIME,
  created_at      DATETIME                                NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME                                NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
