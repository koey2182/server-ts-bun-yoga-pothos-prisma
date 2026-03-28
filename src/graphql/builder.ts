import SchemaBuilder from "@pothos/core";
import PrismaPlugin from "@pothos/plugin-prisma";
import { DateTimeResolver, JSONResolver } from "graphql-scalars";
import { GraphQLScalarType, Kind } from "graphql";
import { Decimal } from "@prisma/client/runtime/client";
import type PrismaTypes from "../generated/pothos-prisma-types";
import { getDatamodel } from "../generated/pothos-prisma-types";
import type { PrismaClient } from "../generated/prisma/client";
import { GraphQLError } from "graphql/error";

const DecimalResolver = new GraphQLScalarType({
  name: "Decimal",
  serialize: (value) => String(value),
  parseValue: (value) => {
    if (typeof value !== "string" && typeof value !== "number")
      throw new GraphQLError("Decimal must be a string or number");
    return new Decimal(value);
  },
  parseLiteral: (ast) => {
    if (
      ast.kind !== Kind.STRING &&
      ast.kind !== Kind.INT &&
      ast.kind !== Kind.FLOAT
    )
      throw new GraphQLError("Decimal must be a string, int, or float literal");
    return new Decimal(ast.value);
  },
});

const builder = new SchemaBuilder<{
  PrismaTypes: PrismaTypes;
  Scalars: {
    DateTime: { Input: Date; Output: Date };
    Json: { Input: unknown; Output: unknown };
    Decimal: { Input: unknown; Output: unknown };
  };
  Context: {
    prisma: PrismaClient;
  };
}>({
  plugins: [PrismaPlugin],
  prisma: {
    client: (ctx) => ctx.prisma,
    dmmf: getDatamodel(),
    exposeDescriptions: { fields: true },
  },
});

builder.queryType({});
builder.mutationType({});
builder.subscriptionType({});

builder.addScalarType("DateTime", DateTimeResolver);
builder.addScalarType("Json", JSONResolver);
builder.addScalarType("Decimal", DecimalResolver);

export { builder };
