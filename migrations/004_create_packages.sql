CREATE TABLE IF NOT EXISTS packages (
  id            VARCHAR(36)  NOT NULL PRIMARY KEY,
  name          VARCHAR(255) NOT NULL,
  type          VARCHAR(20)  NOT NULL DEFAULT 'blog' CHECK (type IN ('blog', 'caas')),
  price_display VARCHAR(100) NOT NULL,
  price_period  VARCHAR(100) NOT NULL DEFAULT 'per month',
  is_featured   BOOLEAN      NOT NULL DEFAULT FALSE,
  is_visible    BOOLEAN      NOT NULL DEFAULT TRUE,
  badge_text    VARCHAR(100),
  cta_text      VARCHAR(100) NOT NULL DEFAULT 'Get Started',
  display_order INT          NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS package_features (
  id         VARCHAR(36)  NOT NULL PRIMARY KEY,
  package_id VARCHAR(36)  NOT NULL,
  feature    VARCHAR(500) NOT NULL,
  sort_order INT          NOT NULL DEFAULT 0,
  CONSTRAINT fk_package_features_package FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE
);
