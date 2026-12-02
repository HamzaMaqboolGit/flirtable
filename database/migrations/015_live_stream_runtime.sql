ALTER TABLE live_streams MODIFY COLUMN status ENUM('starting','live','ended') NOT NULL DEFAULT 'starting';
