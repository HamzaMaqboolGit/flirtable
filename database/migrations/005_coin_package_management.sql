ALTER TABLE coin_packages ADD COLUMN IF NOT EXISTS description VARCHAR(500) NULL;
ALTER TABLE coin_packages ADD COLUMN IF NOT EXISTS archived_at DATETIME NULL;
CREATE INDEX idx_coin_packages_filters ON coin_packages(active,popular,currency,display_order);
INSERT INTO schema_migrations(version) VALUES ('005_coin_package_management') ON DUPLICATE KEY UPDATE version=VALUES(version);
