
-- Fix study_sessions policies to allow admins to delete any user's sessions
DROP POLICY IF EXISTS "Admins can manage all sessions" ON study_sessions;

CREATE POLICY "Admins can manage all sessions"
ON study_sessions
FOR ALL
TO authenticated
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

-- Fix admin_remarks policy to properly allow admins to insert remarks
DROP POLICY IF EXISTS "Admins can manage all remarks" ON admin_remarks;

CREATE POLICY "Admins can manage all remarks"
ON admin_remarks
FOR ALL
TO authenticated
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));
