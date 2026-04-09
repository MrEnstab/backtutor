import { z } from "zod";


export const Schmema1 = z.object({
    name: z.string({ message: "Name is required 2" }).min(2, "Name must be at least 2 characters long"),
    age: z.number()

});

export const Schmema2 = z.object({
  
    
    key: z.string()
    
});

const schmema3 = z.object({
    login: z.string({ message: "Login must be a string" }).min(3, "Login must be at least 3 characters long"),
    password: z.any(),
    key: z.string()
});
 
const schmema4 = z.object({
    pochta: z.number(),
    pasport: z.string().array(),
    key: z.string()
});