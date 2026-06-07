CREATE TABLE IF NOT EXISTS enquiries (
  id         VARCHAR(36)                             NOT NULL PRIMARY KEY,
  name       VARCHAR(255)                            NOT NULL,
  email      VARCHAR(255)                            NOT NULL,
  phone      VARCHAR(50),
  service    VARCHAR(255),
  message    TEXT,
  status     ENUM('new','read','replied','archived') NOT NULL DEFAULT 'new',
  created_at DATETIME                                NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
