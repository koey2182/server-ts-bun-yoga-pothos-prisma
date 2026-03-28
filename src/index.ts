import { createYoga } from "graphql-yoga";
import { schema } from "./graphql/schema";
import { prisma } from "./prisma";


const yoga = createYoga({ schema, context: () => ({ prisma }) });

const port = Number(process.env.PORT || 3000);

const server = Bun.serve({ port, fetch: yoga })

console.log("Hello via Bun!");