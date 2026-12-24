CREATE TABLE IF NOT EXISTS web_config (
  id INTEGER PRIMARY KEY CHECK(id=1), started_at INTEGER NOT NULL
);
INSERT OR IGNORE INTO web_config VALUES(1, unixepoch());
CREATE TABLE IF NOT EXISTS web_hour (
  day TEXT NOT NULL CHECK(length(day)=10),
  hr INTEGER NOT NULL CHECK(hr BETWEEN 0 AND 23),
  country TEXT NOT NULL CHECK(country GLOB '[A-Z][A-Z]'),
  views INTEGER NOT NULL CHECK(views>=1),
  visits INTEGER NOT NULL CHECK(visits BETWEEN 0 AND views),
  PRIMARY KEY(day,hr,country)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS web_block (
  day TEXT NOT NULL CHECK(length(day)=10),
  hr INTEGER NOT NULL CHECK(hr BETWEEN 0 AND 23),
  source TEXT NOT NULL CHECK(source IN ('question','idea','event','web','auth')),
  reason TEXT NOT NULL CHECK(reason IN ('rate','duplicate','link','repeat','ad','trap','burst')),
  n INTEGER NOT NULL CHECK(n>=1),
  PRIMARY KEY(day,hr,source,reason)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS web_meter (
  day TEXT NOT NULL, category TEXT NOT NULL, n INTEGER NOT NULL,
  PRIMARY KEY(day,category)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS idea_guard (
  signature TEXT PRIMARY KEY, expires INTEGER NOT NULL
) WITHOUT ROWID;
