"use client"

import * as React from "react"
import {zodResolver} from "@hookform/resolvers/zod"
import {Controller, useForm} from "react-hook-form"
import {toast} from "sonner"
import * as z from "zod"

import {Button} from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import {Input} from "@/components/ui/input"
import {RegisterSchema} from "@/app/(auth-layout)/auth/register/schemas/RegisterSchema";
import {authClient} from "@/lib/auth-client";


export default function RegisterPage() {

    const form = useForm<z.infer<typeof RegisterSchema>>({
        resolver: zodResolver(RegisterSchema),
        defaultValues: {
            name: "",
            email: "",
            password: ""
        },
    })

    async function onSubmit(data: z.infer<typeof RegisterSchema>) {
        try {
            await authClient.signUp.email(
                {
                    name: data.name,
                    email: data.email,
                    password: data.password
                }
            )

            toast.success("user register successfully")

        } catch (e) {
            toast.error("error")
        }
    }

    return (
        <div className="bg-slate-800 flex justify-center items-center h-full w-full">
            <Card className="sm:max-w-md w-1/2">
                <CardHeader>
                    <CardTitle>register</CardTitle>
                    <CardDescription>
                        create an account to get started
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form id="register" onSubmit={form.handleSubmit(onSubmit)}>
                        <FieldGroup className="gap-y-4">

                            {/*region ✅name*/}
                            <Controller
                                name="name"
                                control={form.control}
                                render={({field, fieldState}) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="form-rhf-demo-name">
                                            name
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="form-rhf-demo-name"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="name"
                                            autoComplete="off"
                                        />
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]}/>
                                        )}
                                    </Field>
                                )}
                            />
                            {/*endregion*/}

                            {/*region ✅email*/}
                            <Controller
                                name="email"
                                control={form.control}
                                render={({field, fieldState}) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="email">
                                            email
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="email"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="email"
                                            autoComplete="off"
                                        />
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]}/>
                                        )}
                                    </Field>
                                )}
                            />
                            {/*endregion*/}

                            {/*region ✅password*/}
                            <Controller
                                name="password"
                                control={form.control}
                                render={({field, fieldState}) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="password">
                                            password
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="password"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="password"
                                            autoComplete="off"
                                            type="password"
                                        />
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]}/>
                                        )}
                                    </Field>
                                )}
                            />
                            {/*endregion*/}

                        </FieldGroup>

                        {/*region✅ buttons */}
                        <CardFooter className="mt-4">
                            <Field orientation="horizontal">
                                <Button type="button" variant="outline" onClick={() => form.reset()}>
                                    Reset
                                </Button>
                                <Button type="submit">
                                    Submit
                                </Button>
                            </Field>
                        </CardFooter>
                        {/*endregion*/}
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}