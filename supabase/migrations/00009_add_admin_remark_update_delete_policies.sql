
-- Add policy for admins to update their own remarks
CREATE POLICY "Admins can update their own remarks"
ON admin_remarks
FOR UPDATE
TO authenticated
USING (admin_id = auth.uid())
WITH CHECK (admin_id = auth.uid());

-- Add policy for admins to delete their own remarks
CREATE POLICY "Admins can delete their own remarks"
ON admin_remarks
FOR DELETE
TO authenticated
USING (admin_id = auth.uid());
