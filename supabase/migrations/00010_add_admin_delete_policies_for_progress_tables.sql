
-- Add policy for admins to delete lecture completions
CREATE POLICY "Admins can delete all lecture completions"
ON lecture_completions
FOR DELETE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = auth.uid()
    AND profiles.role = 'admin'
  )
);

-- Add policy for admins to delete ebook readings
CREATE POLICY "Admins can delete all ebook readings"
ON ebook_readings
FOR DELETE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = auth.uid()
    AND profiles.role = 'admin'
  )
);

-- Add policy for admins to delete quiz results
CREATE POLICY "Admins can delete all quiz results"
ON quiz_results
FOR DELETE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = auth.uid()
    AND profiles.role = 'admin'
  )
);
