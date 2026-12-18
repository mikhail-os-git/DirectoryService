"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

import SearchFormCombo from "./search-form-combo/search-form-combo";
import { ChoiceGroup } from "./search.form.module";

type SearchFormProps<K extends string> = {
    groups: ChoiceGroup<K>[];
    onSearch: (query: string, choices: Record<K, string>) => void | Promise<void>;
    defaultQuery?: string;
    placeholder?: string;
};

export type SearchValues = {
    query: string;
    choices: Record<string, string>;
};

export function SearchForm<K extends string>({
    groups,
    onSearch,
    defaultQuery = "",
    placeholder = "Search...",
}: SearchFormProps<K>) {
    const form = useForm<SearchValues>({
        defaultValues: {
            query: defaultQuery,
            choices: Object.fromEntries(groups.map((g) => [g.name, g.defaultValue])),
        },
    });

    async function handleSubmit(data: SearchValues) {
        await onSearch(data.query.trim(), data.choices as Record<K, string>);
    }

    return (
        <section aria-label="search section">
            <form onSubmit={form.handleSubmit(handleSubmit)} className="flex flex-col gap-3">
                <div className="flex flex-col gap-3 md:flex-row">
                    {groups.map((group) => (
                        <fieldset key={group.name} className="flex flex-col gap-1">
                            <SearchFormCombo key={group.name} group={group} form={form} />
                        </fieldset>
                    ))}
                </div>

                <div className="flex gap-2">
                    <Input
                        {...form.register("query", { maxLength: 100 })}
                        placeholder={placeholder}
                    />
                    <Button type="submit" disabled={form.formState.isSubmitting}>
                        Search
                    </Button>
                </div>
            </form>
        </section>
    );
}
