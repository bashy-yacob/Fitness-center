import React from 'react';
import { Field, Input, Textarea, NativeSelect } from '@chakra-ui/react';
import { fieldStyles, labelStyles } from './fieldStyles';

// שדות טופס כלליים בעיצוב האחיד. onChange מקבל את האירוע המקורי, כמו בשדה רגיל.

export function InputField({ label, required, disabled, helperText, invalid, errorText, ...inputProps }) {
    return (
        <Field.Root required={required} disabled={disabled} invalid={invalid}>
            {label && (
                <Field.Label {...labelStyles}>
                    {label}
                    {required && <Field.RequiredIndicator color="brand.400" />}
                </Field.Label>
            )}
            <Input {...fieldStyles} h="48px" {...inputProps} />
            {helperText && <Field.HelperText color="gf.subtle">{helperText}</Field.HelperText>}
            {errorText && <Field.ErrorText>{errorText}</Field.ErrorText>}
        </Field.Root>
    );
}

export function TextareaField({ label, required, ...textareaProps }) {
    return (
        <Field.Root required={required}>
            {label && (
                <Field.Label {...labelStyles}>
                    {label}
                    {required && <Field.RequiredIndicator color="brand.400" />}
                </Field.Label>
            )}
            <Textarea {...fieldStyles} p={3} resize="vertical" {...textareaProps} />
        </Field.Root>
    );
}

export function SelectInputField({ label, required, children, ...selectProps }) {
    return (
        <Field.Root required={required}>
            {label && (
                <Field.Label {...labelStyles}>
                    {label}
                    {required && <Field.RequiredIndicator color="brand.400" />}
                </Field.Label>
            )}
            <NativeSelect.Root>
                <NativeSelect.Field {...fieldStyles} h="48px" {...selectProps}>
                    {children}
                </NativeSelect.Field>
                <NativeSelect.Indicator color="gf.muted" />
            </NativeSelect.Root>
        </Field.Root>
    );
}
