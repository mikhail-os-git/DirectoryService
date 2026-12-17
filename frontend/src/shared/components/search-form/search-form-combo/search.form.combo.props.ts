"use client";
import { UseFormReturn } from "react-hook-form";
import { SearchValues } from "../search-form";
import { ChoiceGroup } from "../search.form.module";

export type SearchFormComboProps<K extends string> = {
    group: ChoiceGroup<K>;
    form: UseFormReturn<SearchValues>;
};
