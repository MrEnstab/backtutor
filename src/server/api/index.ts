import Elysia from "elysia";
import { z } from "zod";

import { Schmema1 } from "@/server/shared/sheme/categories"
import { Schmema2 } from "@/server/shared/sheme/categories"
let users = [
    {
        name: "yn",
        age: 120

    }
]

export const app = new Elysia({
    prefix: "/api"
})
    .get("/", async () => {
        return users
    })
    .post("/new", async ({ body }) => {
        users.push(body)
    }, { body: Schmema1 })

    .get("/find/:key", async ({ params }) => {
  
        return users.filter(user => user.name === params.key)

    }, { params: Schmema2 })

    .delete("/delete/:key", async ({ params }) => {
        users = users.filter((user) => user.name !== params.key)
        return users
   
    }, { params: Schmema2 });
    
