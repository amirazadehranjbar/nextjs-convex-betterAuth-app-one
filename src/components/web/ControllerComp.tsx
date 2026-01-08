import React from 'react'
import {Field, FieldError, FieldLabel} from "../ui/field";
import {Input} from "../ui/input";
import {Control, Controller, ControllerFieldState, ControllerRenderProps, FieldValues} from "react-hook-form";

function ControllerComp(
    {name , formControl , field , fieldState , label , placeholder}
    :{name:string
        , formControl: Control<FieldValues, FieldValues> | undefined
        , field: ControllerRenderProps<FieldValues, string>
        , fieldState : ControllerFieldState
        , label : string
        , placeholder : string
    }
) {
    return (
        <Controller
            name={name}
            control={formControl}
            render={({field, fieldState}) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-name">
                        {label}
                    </FieldLabel>
                    <Input
                        {...field}
                        id="form-rhf-demo-name"
                        aria-invalid={fieldState.invalid}
                        placeholder={placeholder}
                        autoComplete="off"
                    />
                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]}/>
                    )}
                </Field>
            )}
        />
    )
}

export default ControllerComp
