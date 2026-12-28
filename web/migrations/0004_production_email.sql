-- Production lessons by email, beside the theory essays. `active` stays the theory list's switch; these
-- columns are the production list's. Someone can get neither, one or both, and both is two emails a day.
ALTER TABLE theory_email ADD COLUMN production INTEGER NOT NULL DEFAULT 0;
-- The production theme they asked for (an id from THEMES in src/production/catalog.ts), or NULL for every
-- lesson in order. When it runs out, the email moves on to the next theme and stores that here.
ALTER TABLE theory_email ADD COLUMN production_theme TEXT;
-- The UTC day (YYYY-MM-DD) of the last production email, so a failure on one list doesn't hold up the other.
ALTER TABLE theory_email ADD COLUMN production_last_sent_on TEXT;
