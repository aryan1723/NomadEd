
-- Add policy for users to update their own remarks (mark as read)
DROP POLICY IF EXISTS "Users can update their own remarks" ON admin_remarks;

CREATE POLICY "Users can update their own remarks"
ON admin_remarks
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);
