import { builder } from "../builder";

builder.prismaObject("TodoList", {
    fields: t => ({
        id: t.exposeID("id"),
        name: t.exposeString("name"),
        isCompleted: t.exposeBoolean("isComplated"),
        createdAt: t.expose('createdAt', { type: "DateTime" })
    })
})