CREATE TABLE IF NOT EXISTS testimonials (
  id              VARCHAR(36)  NOT NULL PRIMARY KEY,
  author_name     VARCHAR(255) NOT NULL,
  author_role     VARCHAR(255),
  author_company  VARCHAR(255),
  quote           TEXT         NOT NULL,
  rating          SMALLINT     NOT NULL DEFAULT 5,
  avatar_initials VARCHAR(3),
  is_visible      BOOLEAN      NOT NULL DEFAULT TRUE,
  display_order   INT          NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_rating CHECK (rating BETWEEN 1 AND 5)
);
