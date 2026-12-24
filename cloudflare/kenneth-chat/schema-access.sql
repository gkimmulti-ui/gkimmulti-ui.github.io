CREATE TABLE IF NOT EXISTS security_key (
 id INTEGER PRIMARY KEY CHECK(id=1),
 secret TEXT NOT NULL
);
INSERT OR IGNORE INTO security_key(id,secret) VALUES(1,lower(hex(randomblob(32))));
CREATE TABLE IF NOT EXISTS access_lock (
 digest TEXT PRIMARY KEY,
 ref TEXT NOT NULL UNIQUE,
 area TEXT NOT NULL, mask TEXT NOT NULL,
 failures INTEGER NOT NULL CHECK(failures BETWEEN 1 AND 3),
 first_at INTEGER NOT NULL, second_at INTEGER, blocked_at INTEGER,
 CHECK((failures=3)=(blocked_at IS NOT NULL))
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS lock_active ON access_lock(failures,blocked_at DESC);
CREATE TABLE IF NOT EXISTS access_history(
 ref TEXT PRIMARY KEY,area TEXT NOT NULL,
 first_at INTEGER NOT NULL,second_at INTEGER NOT NULL,
 blocked_at INTEGER NOT NULL, released_at INTEGER NOT NULL
) WITHOUT ROWID;
