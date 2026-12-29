import { messageGreaterThen, messageLessThen, STRING_LENGTHS } from "@/shared/config/constants";
import { cn, isValidTimeZone } from "@/shared/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { ComponentProps } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import z from "zod";
import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSeparator,
    FieldSet,
} from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { useCreateLocation } from "../../hooks/use-create-location";
import { ICreateLocationRequest } from "../../api/types/create-location/create-location-request";
import { request } from "http";
import { ICreateLocationResponse } from "../../api/types/create-location/create-location-response";

const reqMessage = "Required field";
const schema = z.object({
    name: z
        .string()
        .trim()
        .nonempty(reqMessage)
        .min(STRING_LENGTHS.min_3, messageGreaterThen(STRING_LENGTHS.min_3))
        .max(STRING_LENGTHS.max_120, messageLessThen(STRING_LENGTHS.max_120)),
    timezone: z
        .string()
        .trim()
        .nonempty(reqMessage)
        .refine((value: string) => isValidTimeZone(value), {
            message: "The time zone was specified incorrectly.",
            path: ["timezone"],
        }),
    address: z.object({
        country: z.string().trim().min(STRING_LENGTHS.min_1, reqMessage),
        city: z.string().trim().min(STRING_LENGTHS.min_1, reqMessage),
        street: z.string().trim().min(STRING_LENGTHS.min_1, reqMessage),
        houseNumber: z
            .string()
            .trim()
            .regex(/^[A-Za-z0-9\u0400-\u04FF/\-\.]+$/, "Incorrect house number."),
        postalCode: z
            .string()
            .refine((value) => /^\d{3,10}$/.test(value.toString()), "Incorrect postal code."),
    }),
});
type CreateLocationType = z.infer<typeof schema>;

interface CreateLocationFormParams extends Omit<ComponentProps<"form">, "onSubmit"> {
    createLocation: (request: ICreateLocationRequest) => void;
    isPending: boolean;
}

const defaultValues = {
    name: "",
    timezone: "",
    address: {
        country: "",
        city: "",
        street: "",
        houseNumber: "",
        postalCode: "",
    },
};
export function CreateLocationForm({
    createLocation,
    isPending,
    className,
    ...props
}: CreateLocationFormParams) {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<CreateLocationType>({
        resolver: zodResolver(schema),
        defaultValues,
        mode: "onChange",
    });

    const onSubmit: SubmitHandler<CreateLocationType> = (data: CreateLocationType) => {
        createLocation(data);
    };

    return (
        <form
            id="create-location-form"
            onSubmit={handleSubmit(onSubmit)}
            className={cn("flex flex-col gap-1", className)}
            {...props}
        >
            <FieldGroup>
                <Field>
                    <FieldLabel htmlFor="location-name">Name</FieldLabel>
                    <Input
                        id="location-name"
                        placeholder="Main office"
                        autoComplete="off"
                        {...register("name", { required: true })}
                    />
                    {errors.name?.message && <FieldError errors={[errors.name]} />}
                </Field>

                <Field>
                    <FieldLabel htmlFor="location-timezone">Time zone</FieldLabel>
                    <Input
                        id="location-timezone"
                        placeholder="Europe/Moscow"
                        autoComplete="off"
                        {...register("timezone", { required: true })}
                    />
                    <FieldDescription>Region and city, for example Europe/Berlin</FieldDescription>
                    {errors.timezone?.message && <FieldError errors={[errors.timezone]} />}
                </Field>

                <FieldSeparator />

                <FieldSet>
                    <FieldLegend>Address</FieldLegend>
                    <FieldDescription>Where this location is situated</FieldDescription>

                    <FieldGroup className="gap-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field>
                                <FieldLabel htmlFor="location-country">Country</FieldLabel>
                                <Input
                                    id="location-country"
                                    placeholder="Russia"
                                    {...register("address.country", { required: true })}
                                />
                                {errors.address?.country?.message && (
                                    <FieldError errors={[errors.address.country]} />
                                )}
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="location-city">City</FieldLabel>
                                <Input
                                    id="location-city"
                                    placeholder="Moscow"
                                    {...register("address.city", { required: true })}
                                />
                                {errors.address?.city?.message && (
                                    <FieldError errors={[errors.address.city]} />
                                )}
                            </Field>
                        </div>

                        <Field>
                            <FieldLabel htmlFor="location-street">Street</FieldLabel>
                            <Input
                                id="location-street"
                                placeholder="Tverskaya"
                                {...register("address.street", { required: true })}
                            />
                            {errors.address?.street?.message && (
                                <FieldError errors={[errors.address.street]} />
                            )}
                        </Field>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field>
                                <FieldLabel htmlFor="location-house-number">
                                    House number
                                </FieldLabel>
                                <Input
                                    id="location-house-number"
                                    placeholder="12A"
                                    {...register("address.houseNumber")}
                                />
                                {errors.address?.houseNumber?.message && (
                                    <FieldError errors={[errors.address.houseNumber]} />
                                )}
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="location-postal-code">Postal code</FieldLabel>
                                <Input
                                    id="location-postal-code"
                                    type="number"
                                    placeholder="125009"
                                    {...register("address.postalCode", { required: true })}
                                />
                                {errors.address?.postalCode?.message && (
                                    <FieldError errors={[errors.address.postalCode]} />
                                )}
                            </Field>
                        </div>
                    </FieldGroup>
                </FieldSet>

                <div className="flex justify-end gap-1">
                    <Button
                        type="button"
                        className="w-full sm:w-auto"
                        onClick={() => reset(defaultValues)}
                    >
                        Reset
                    </Button>
                    <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
                        {isPending ? "Creating…" : "Create location"}
                    </Button>
                </div>
            </FieldGroup>
        </form>
    );
}
