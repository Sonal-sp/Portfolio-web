-- Contact Station messages table for Sonal Parmar's Interactive 3D Digital World
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text,
  message text NOT NULL,
  source text NOT NULL DEFAULT 'contact_station',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT contact_messages_name_len CHECK (char_length(trim(name)) BETWEEN 1 AND 120),
  CONSTRAINT contact_messages_email_len CHECK (char_length(trim(email)) BETWEEN 3 AND 254),
  CONSTRAINT contact_messages_email_format CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  CONSTRAINT contact_messages_subject_len CHECK (subject IS NULL OR char_length(trim(subject)) <= 200),
  CONSTRAINT contact_messages_message_len CHECK (char_length(trim(message)) BETWEEN 5 AND 2000)
);

CREATE INDEX IF NOT EXISTS contact_messages_created_at_idx
  ON public.contact_messages (created_at DESC);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Least privilege: public visitors can only insert validated messages, never read/modify others'
REVOKE SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER ON TABLE public.contact_messages FROM anon, authenticated;
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT INSERT (name, email, subject, message, source) ON TABLE public.contact_messages TO anon, authenticated;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'contact_messages'
      AND policyname = 'Allow public contact form submissions'
  ) THEN
    CREATE POLICY "Allow public contact form submissions"
      ON public.contact_messages
      FOR INSERT
      TO anon, authenticated
      WITH CHECK (
        char_length(trim(name)) BETWEEN 1 AND 120
        AND char_length(trim(email)) BETWEEN 3 AND 254
        AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
        AND (subject IS NULL OR char_length(trim(subject)) <= 200)
        AND char_length(trim(message)) BETWEEN 5 AND 2000
      );
  END IF;
END $$;
