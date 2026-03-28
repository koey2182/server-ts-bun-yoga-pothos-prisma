import { builder } from "../builder";

builder.queryType({
    fields: t => (
        {
            hello: t.string({ resolve: () => "hello, world!" })
        })
})

builder.prismaObject("TodoList", {
    fields: t => ({
        id: t.exposeID("id"),
        name: t.exposeString("name"),
        isCompleted: t.exposeBoolean("isComplated"),
        createdAt: t.expose('createdAt', { type: "DateTime" })
    })
})