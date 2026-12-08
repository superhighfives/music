-- The essay theme someone asked the daily email for (an id from ESSAY_THEMES in
-- src/theory/content/essays/index.ts), or NULL for every essay in order. When they've had every essay
-- in it, the email moves on to the next theme and stores that here.
ALTER TABLE theory_email ADD COLUMN theme TEXT;
