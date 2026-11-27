USE game_vault;

INSERT INTO platforms (name) VALUES
  ('PC'), ('PlayStation 5'), ('Xbox Series X'), ('Nintendo Switch');

INSERT INTO games (title, genre, release_year, platform_id, copies) VALUES
  ('Minecraft',              'Sandbox',   2011, 1, 3),
  ('Elden Ring',             'RPG',       2022, 2, 2),
  ('Halo Infinite',          'Shooter',   2021, 3, 2),
  ('Mario Kart 8 Deluxe',    'Racing',    2017, 4, 4),
  ('The Legend of Zelda: Tears of the Kingdom', 'Adventure', 2023, 4, 2),
  ('Spider-Man 2',           'Action',    2023, 2, 2),
  ('Forza Horizon 5',        'Racing',    2021, 3, 1),
  ('Stardew Valley',         'Simulation',2016, 1, 3),
  ('Baldur''s Gate 3',       'RPG',       2023, 1, 2),
  ('Super Smash Bros. Ultimate', 'Fighting', 2018, 4, 3),
  ('God of War Ragnarok',    'Action',    2022, 2, 1),
  ('Starfield',              'RPG',       2023, 3, 1);
-- Users are created through the Register page so passwords get hashed with bcrypt.
