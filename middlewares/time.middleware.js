export function timeLogger(req, res, next) {
  const currentTime = new Date().toISOString();

  req.time = currentTime
  next();
}