CREATE TABLE IF NOT EXISTS testimonials (
  id              VARCHAR(36)  NOT NULL PRIMARY KEY,
  author_name     VARCHAR(255) NOT NULL,
  author_role     VARCHAR(255),
  author_company  VARCHAR(255),
  quote           TEXT         NOT NULL,
  rating          TINYINT      NOT NULL DEFAULT 5,
  avatar_initials VARCHAR(3),
  is_visible      TINYINT(1)   NOT NULL DEFAULT 1,
  display_order   INT          NOT NULL DEFAULT 0,
  created_at      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_rating CHECK (rating BETWEEN 1 AND 5)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
