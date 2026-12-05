import { timingSafeEqual } from 'node:crypto';

export default function authenticate(req, res, next) {
  const secret = process.env.API_TOKEN;
  const header = req.headers.authorization;
  if (secret && header?.startsWith('Bearer ')) {
    const expected = Buffer.from(secret);
    const supplied = Buffer.from(header.slice(7));
    if (expected.length === supplied.length && timingSafeEqual(expected, supplied)) return next();
  }
  return res.status(401).json({ message: 'Unauthorized' });
}
