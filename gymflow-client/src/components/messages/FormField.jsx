import React from 'react';
import { Field, Input, Textarea, NativeSelect } from '@chakra-ui/react';
import { fieldStyles, labelStyles } from '../ui/fieldStyles';

// שדות טופס בעיצוב האחיד של מסך ההודעות

export function TextField({ label, value, onChange, placeholder, required, disabled }) {
    return (
        <Field.Root required={required} disabled={disabled}>
            <Field.Label {...labelStyles}>{label}</Field.Label>
            <Input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} {...fieldStyles} h="46px" />
        </Field.Root>
    );
}

export function TextAreaField({ label, value, onChange, placeholder, required, rows = 5 }) {
    return (
        <Field.Root required={required}>
            <Field.Label {...labelStyles}>{label}</Field.Label>
            <Textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={rows} resize="vertical" {...fieldStyles} p={3} />
        </Field.Root>
    );
}

export function SelectField({ label, value, onChange, children, required }) {
    return (
        <Field.Root required={required}>
            <Field.Label {...labelStyles}>{label}</Field.Label>
            <NativeSelect.Root>
                <NativeSelect.Field value={value} onChange={(e) => onChange(e.target.value)} {...fieldStyles} h="46px">
                    {children}
                </NativeSelect.Field>
                <NativeSelect.Indicator color="#a9b2ae" />
            </NativeSelect.Root>
        </Field.Root>
    );
}
