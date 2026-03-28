import { builder } from "../builder";

builder.queryType({
    fields: t => (
        {
            hello: t.string({resolve: () => "hello, world!"})
        })
})