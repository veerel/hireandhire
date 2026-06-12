CREATE TABLE IF NOT EXISTS packages (
  id            VARCHAR(36)               NOT NULL PRIMARY KEY,
  name          VARCHAR(255)              NOT NULL,
  type          ENUM('blog','caas')       NOT NULL DEFAULT 'blog',
  price_display VARCHAR(100)              NOT NULL,
  price_period  VARCHAR(100)              NOT NULL DEFAULT 'per month',
  is_featured   TINYINT(1)               NOT NULL DEFAULT 0,
  is_visible    TINYINT(1)               NOT NULL DEFAULT 1,
  badge_text    VARCHAR(100),
  cta_text      VARCHAR(100)              NOT NULL DEFAULT 'Get Started',
  display_order INT                       NOT NULL DEFAULT 0,
  created_at    DATETIME                  NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME                  NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS package_features (
  id         VARCHAR(36)  NOT NULL PRIMARY KEY,
  package_id VARCHAR(36)  NOT NULL,
  feature    VARCHAR(500) NOT NULL,
  sort_order INT          NOT NULL DEFAULT 0,
  CONSTRAINT fk_package_features_package FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
