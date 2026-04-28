import dotenv from "dotenv";
import { z } from "zod";

// Load environment variables
dotenv.config();

const configSchema = z.object({
  env: z.enum(["development", "production", "test"]).default("development"),
  port: z.coerce.number().default(3001),
  cors: z.object({
    origin: z.union([z.string(), z.array(z.string())]).transform(val => 
      typeof val === 'string' ? val.split(',').map(s => s.trim()) : val
    ).default("http://localhost:3000"),
  }),
  database: z.object({
    url: z
      .string()
      .default("postgresql://postgres:password@localhost:5432/chess_analytics"),
  }),
  redis: z.object({
    url: z.string().default("redis://localhost:6379"),
  }),
  chesscom: z.object({
    baseUrl: z.string().default("https://api.chess.com/pub"),
    rateLimit: z.object({
      requests: z.coerce.number().default(100),
      windowMs: z.coerce.number().default(60000), // 1 minute
    }),
  }),
  stockfish: z.object({
    depth: z.coerce.number().default(15),
    timeLimit: z.coerce.number().default(1000), // 1 second
  }),
  jwt: z.object({
    secret: z.string(),
    expiresIn: z.string().default("7d"),
  }),
});

const rawConfig = {
  env: process.env.NODE_ENV,
  port: process.env.PORT,
  cors: {
    origin: process.env.CORS_ORIGIN,
  },
  database: {
    url: process.env.DATABASE_URL,
  },
  redis: {
    url: process.env.REDIS_URL,
  },
  chesscom: {
    baseUrl: process.env.CHESSCOM_API_URL,
    rateLimit: {
      requests: process.env.CHESSCOM_RATE_LIMIT_REQUESTS,
      windowMs: process.env.CHESSCOM_RATE_LIMIT_WINDOW_MS,
    },
  },
  stockfish: {
    depth: process.env.STOCKFISH_DEPTH,
    timeLimit: process.env.STOCKFISH_TIME_LIMIT,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN,
  },
};

export const config = configSchema.parse(rawConfig);

console.log('--- CONFIG LOADED ---');
console.log('ENV:', config.env);
console.log('PORT:', config.port);
console.log('CORS ORIGIN:', config.cors.origin);
console.log('---------------------');
