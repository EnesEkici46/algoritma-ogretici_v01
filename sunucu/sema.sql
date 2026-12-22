-- Algoritma Atölyesi veri tabanı (D1)
CREATE TABLE IF NOT EXISTS ogrenciler (
  numara TEXT PRIMARY KEY,
  ilk_giris TEXT NOT NULL,
  son_giris TEXT NOT NULL,
  giris_sayisi INTEGER NOT NULL DEFAULT 1,
  bolum TEXT
);
CREATE TABLE IF NOT EXISTS girisler (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  numara TEXT NOT NULL,
  zaman TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS girisler_zaman ON girisler (zaman);
