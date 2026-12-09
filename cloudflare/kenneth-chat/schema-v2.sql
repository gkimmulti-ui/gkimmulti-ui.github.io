CREATE TABLE IF NOT EXISTS analytics_daily(day TEXT NOT NULL CHECK(length(day)=10),metric TEXT NOT NULL CHECK(metric IN ('question','unresolved','recommend','click','idea')),key TEXT NOT NULL CHECK(length(key)<=60),n INTEGER NOT NULL CHECK(n>=1),PRIMARY KEY(day,metric,key));
CREATE TABLE IF NOT EXISTS analytics_budget(day TEXT PRIMARY KEY CHECK(length(day)=10),used INTEGER NOT NULL CHECK(used>=1 AND used<=1200));
CREATE TABLE IF NOT EXISTS idea_budget(day TEXT PRIMARY KEY CHECK(length(day)=10),used INTEGER NOT NULL CHECK(used>=1 AND used<=30));
CREATE TABLE IF NOT EXISTS ideas(id TEXT PRIMARY KEY,day TEXT NOT NULL CHECK(length(day)=10),kind TEXT NOT NULL CHECK(kind IN ('feature','new-app')),app_slug TEXT,text TEXT NOT NULL CHECK(length(text)>=20 AND length(text)<=400),status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','reviewed','dismissed')));
CREATE INDEX IF NOT EXISTS ideas_status_day ON ideas(status,day DESC);
