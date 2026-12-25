-- Receipts bucket: only what a receipt can be.
--
-- New uploads go through /api/files to R2, which already refuses anything but images and PDF.
-- This closes the same door on the legacy Supabase bucket, so a direct storage upload cannot park
-- an HTML file there. allowed_mime_types gates uploads, not reads: the 4 objects already in the
-- bucket are all image/png, so nothing that exists today falls outside the list.

update storage.buckets
set allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
where id = 'receipts';
