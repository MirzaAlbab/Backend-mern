export const corsOptions = {
  origin(origin) {
    return Boolean(origin && process.env.CORS_ORIGIN?.split(',').map(value => value.trim()).includes(origin));
  },
};
