
-- Drop existing admin policies
DROP POLICY IF EXISTS "Admins can manage all remarks" ON admin_remarks;
DROP POLICY IF EXISTS "Admins can manage all sessions" ON study_sessions;

-- Recreate admin_remarks policy with direct role check
CREATE POLICY "Admins can manage all remarks"
ON admin_remarks
FOR ALL
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
  )
);

-- Recreate study_sessions policy with direct role check
CREATE POLICY "Admins can manage all sessions"
ON study_sessions
FOR ALL
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
  )
);
