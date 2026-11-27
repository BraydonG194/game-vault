-- Game Vault database schema
CREATE DATABASE IF NOT EXISTS game_vault;
USE game_vault;

DROP TABLE IF EXISTS checkouts;
DROP TABLE IF EXISTS games;
DROP TABLE IF EXISTS platforms;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  username      VARCHAR(50)  NOT NULL UNIQUE,
  email         VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,          -- bcrypt hash, never plain text
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE platforms (
  id   INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE games (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  title        VARCHAR(100) NOT NULL,
  genre        VARCHAR(50),
  release_year INT,
  platform_id  INT NOT NULL,
  copies       INT NOT NULL DEFAULT 1,
  FOREIGN KEY (platform_id) REFERENCES platforms(id),
  INDEX idx_games_platform (platform_id)      -- scalability: faster JOINs
);

CREATE TABLE checkouts (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  user_id       INT NOT NULL,
  game_id       INT NOT NULL,
  checkout_date DATE NOT NULL,
  due_date      DATE NOT NULL,
  status        ENUM('active', 'returned') NOT NULL DEFAULT 'active',
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (game_id) REFERENCES games(id),
  INDEX idx_checkouts_user (user_id),          -- scalability: fast "My Games" lookup
  INDEX idx_checkouts_game (game_id)
);
