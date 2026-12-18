export type ChoiceOption = {
    value: string;
    label: string;
};

export type ChoiceGroup<K extends string> = {
    name: K;
    title: string;
    options: ChoiceOption[];
    defaultValue: string;
};
