CREATE TABLE IF NOT EXISTS blogs (
  id              VARCHAR(36)  NOT NULL PRIMARY KEY,
  title           VARCHAR(500) NOT NULL,
  slug            VARCHAR(500) NOT NULL UNIQUE,
  cover_image_url TEXT,
  author_name     VARCHAR(255) NOT NULL DEFAULT 'HIRE n HIRE',
  category        VARCHAR(100),
  body_html       TEXT,
  seo_title       VARCHAR(255),
  seo_description VARCHAR(320),
  focus_keyword   VARCHAR(255),
  og_image_url    TEXT,
  status          VARCHAR(20)  NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  published_at    TIMESTAMPTZ,
  created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
