"use client";

import { useId, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/shared/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/shared/ui/card";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";

type TextFormProps = {
    onSubmit: (value: string) => void | Promise<void>;
    title?: string;
    description?: string;
    label?: string;
    hint?: string;
    placeholder?: string;
    submitText?: string;
    defaultValue?: string;
    minLength?: number;
    maxLength?: number;
    multiline?: boolean; // true → Textarea, false → Input
    resetOnSubmit?: boolean;
    className?: string;
};

export default function TextForm({
    onSubmit,
    title,
    description,
    label,
    hint,
    placeholder,
    submitText = "Save",
    defaultValue = "",
    minLength = 1,
    maxLength = 500,
    multiline = false,
    resetOnSubmit = false,
    className,
}: TextFormProps) {
    const formId = useId();
    const fieldId = `${formId}-value`;

    const schema = useMemo(
        () =>
            z.object({
                value: z
                    .string()
                    .trim()
                    .min(minLength, `max ${minLength} characters.`)
                    .max(maxLength, `min ${maxLength} characters.`),
            }),
        [minLength, maxLength],
    );

    const form = useForm<{ value: string }>({
        resolver: zodResolver(schema),
        defaultValues: { value: defaultValue },
    });

    async function handleSubmit(data: { value: string }) {
        await onSubmit(data.value);
        if (resetOnSubmit) form.reset({ value: "" });
    }

    const isSubmitting = form.formState.isSubmitting;

    return (
        <Card className={className ?? "w-full sm:max-w-md"}>
            {(title || description) && (
                <CardHeader>
                    {title && <CardTitle className="text-center">{title}</CardTitle>}
                    {description && <CardDescription>{description}</CardDescription>}
                </CardHeader>
            )}

            <CardContent>
                <form id={formId} onSubmit={form.handleSubmit(handleSubmit)}>
                    <FieldGroup>
                        <Controller
                            name="value"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    {label && <FieldLabel htmlFor={fieldId}>{label}</FieldLabel>}

                                    {multiline ? (
                                        <Textarea
                                            {...field}
                                            id={fieldId}
                                            aria-invalid={fieldState.invalid}
                                            placeholder={placeholder}
                                            className="min-h-[120px]"
                                        />
                                    ) : (
                                        <Input
                                            {...field}
                                            id={fieldId}
                                            aria-invalid={fieldState.invalid}
                                            placeholder={placeholder}
                                        />
                                    )}

                                    {hint && <FieldDescription>{hint}</FieldDescription>}
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                    </FieldGroup>
                </form>
            </CardContent>

            <CardFooter>
                <Field orientation="horizontal">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => form.reset()}
                        disabled={isSubmitting}
                    >
                        Reset
                    </Button>
                    <Button type="submit" form={formId} disabled={isSubmitting}>
                        {submitText}
                    </Button>
                </Field>
            </CardFooter>
        </Card>
    );
}
