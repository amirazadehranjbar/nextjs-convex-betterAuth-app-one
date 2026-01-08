import z from "zod"

export const RegisterSchema = z.object({

    name:z.string().min(3).max(10),
    email:z.email(),
    password:z.string().min(5).max(30)

});
