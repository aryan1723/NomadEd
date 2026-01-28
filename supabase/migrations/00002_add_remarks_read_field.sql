-- Add read field to admin_remarks table
ALTER TABLE admin_remarks ADD COLUMN IF NOT EXISTS read BOOLEAN NOT NULL DEFAULT FALSE;

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_admin_remarks_read ON admin_remarks(user_id, read);