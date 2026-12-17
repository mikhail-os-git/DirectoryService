import { Controller } from "react-hook-form";
import { SearchFormTabProps } from "./search.form.tab.props";
import { Tabs, TabsList, TabsTrigger } from "@/shared/ui/tabs";

export default function SearchFormTab<K extends string>({ group, form }: SearchFormTabProps<K>) {
    return (
        <>
            <legend className="text-xs text-muted-foreground">{group.title}</legend>
            <Controller
                name={`choices.${group.name}`}
                control={form.control}
                render={({ field }) => (
                    <Tabs value={field.value} onValueChange={field.onChange}>
                        <TabsList>
                            {group.options.map((o) => (
                                <TabsTrigger key={o.value} value={o.value}>
                                    {o.label}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </Tabs>
                )}
            />
        </>
    );
}
