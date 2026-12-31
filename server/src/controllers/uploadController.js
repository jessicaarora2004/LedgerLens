export const receivePhotos = (req, res) => {
  const files = req.files ?? [];
  if (files.length === 0) return res.status(400).json({ error: "No photos sent" });
  res.json({ received: files.map((f) => f.originalname) });
};
