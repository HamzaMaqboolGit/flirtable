CREATE TABLE IF NOT EXISTS earnings_conversion_rates (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  coin_rate_minor_units BIGINT UNSIGNED NOT NULL,
  currency CHAR(3) NOT NULL,
  platform_percent DECIMAL(5,2) NOT NULL,
  user_percent DECIMAL(5,2) NOT NULL,
  effective_from DATETIME NOT NULL,
  created_by BIGINT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_conversion_rate_admin FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_conversion_rate_effective (effective_from)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS coin_conversion_requests (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  rate_id BIGINT UNSIGNED NOT NULL,
  earned_coins BIGINT UNSIGNED NOT NULL,
  gross_amount_minor BIGINT UNSIGNED NOT NULL,
  platform_fee_minor BIGINT UNSIGNED NOT NULL,
  user_amount_minor BIGINT UNSIGNED NOT NULL,
  currency CHAR(3) NOT NULL,
  status ENUM('pending','completed','rejected','cancelled') NOT NULL DEFAULT 'pending',
  idempotency_key VARCHAR(160) NOT NULL UNIQUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  completed_at DATETIME NULL,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (rate_id) REFERENCES earnings_conversion_rates(id),
  INDEX idx_conversion_user_status (user_id,status,created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
