CREATE TABLE IF NOT EXISTS enquiries (
  id         VARCHAR(36)  NOT NULL PRIMARY KEY,
  name       VARCHAR(255) NOT NULL,
  email      VARCHAR(255) NOT NULL,
  phone      VARCHAR(50),
  service    VARCHAR(255),
  message    TEXT,
  status     VARCHAR(20)  NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied', 'archived')),
  created_at TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
