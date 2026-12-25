// Runs when no route matched.
export const notFound = (req, res) => {
  res
    .status(404)
    .json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
};

// Must keep all four parameters, or Express will not treat it as an error handler.
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      errors: Object.values(err.errors).map((e) => e.message),
    });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid id format" });
  }

  const status = err.status || 500;
  if (status === 500) console.error(err);
  res
    .status(status)
    .json({ message: status === 500 ? "Server error" : err.message });
};
