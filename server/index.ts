import app from "./app";
import {z} from "zod";

const ServeEnv = z.object({
  // A blank PORT counts as not set
  PORT: z.preprocess(
    (v) => (v === "" ? undefined : v),
    z.string().regex(/^\d+$/).default("3000").transform(Number)
  ),
});
const ProcessEnv = ServeEnv.parse(Bun.env);

const server = Bun.serve({
  port: ProcessEnv.PORT,
  hostname: "0.0.0.0",
  fetch: app.fetch,
});

console.log(`Server Running on port: ${server.port}`);

