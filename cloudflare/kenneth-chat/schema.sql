CREATE TABLE IF NOT EXISTS ai_daily (day TEXT PRIMARY KEY CHECK(length(day)=10), calls INTEGER NOT NULL CHECK(calls>=1 AND calls<=80));
