-- Festival / genre fields for concerts
ALTER TABLE public.concerts
  ADD COLUMN IF NOT EXISTS event_type text NOT NULL DEFAULT 'not_festival'
    CHECK (event_type IN ('festival', 'not_festival')),
  ADD COLUMN IF NOT EXISTS genre text NOT NULL DEFAULT 'other'
    CHECK (genre IN ('country', 'rap', 'rock', 'other'));
