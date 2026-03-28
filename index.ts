import { createYoga } from "graphql-yoga";
import { schema } from "./src/graphql/schema";

const yoga = createYoga({schema});

const port = Number(process.env.PORT || 3000);

const server = Bun.serve({port, fetch: yoga})

console.log("Hello via Bun!");