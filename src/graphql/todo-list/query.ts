import { builder } from "../builder";

builder.queryFields((t) => ({
  todoLists: t.prismaField({
    type: "TodoList",
    nullable: true,
    args: { id: t.arg.string({ required: true }) },
    resolve: (query, _src, args, ctx) => {
      return ctx.prisma.todoList.findUnique({
        where: { id: args.id },
        ...query,
      });
    },
  }),
}));
