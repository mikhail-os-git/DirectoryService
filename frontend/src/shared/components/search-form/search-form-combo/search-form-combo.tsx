import { Controller } from "react-hook-form";
import { SearchFormComboProps } from "./search.form.combo.props";
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "@/shared/ui/combobox";
import { ChoiceOption } from "../search.form.module";

export default function SearchFormCombo<K extends string>({
    group,
    form,
}: SearchFormComboProps<K>) {
    const itmes = group.options;
    return (
        <Controller
            name={`choices.${group.name}`}
            control={form.control}
            render={({ field }) => (
                <Combobox
                    items={itmes}
                    itemToStringLabel={(item: ChoiceOption) => item.label}
                    value={itmes.find((i) => i.value === field.value) ?? null}
                    onValueChange={(item: ChoiceOption | null) => field.onChange(item?.value ?? "")}
                >
                    <ComboboxInput placeholder={`Select a ${group.title}`} />
                    <ComboboxEmpty>No items found.</ComboboxEmpty>
                    <ComboboxContent>
                        <ComboboxList>
                            {(item: ChoiceOption) => (
                                <ComboboxItem key={item.value} value={item}>
                                    {item.label}
                                </ComboboxItem>
                            )}
                        </ComboboxList>
                    </ComboboxContent>
                </Combobox>
            )}
        />
    );
}
