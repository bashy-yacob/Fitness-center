// סגנון אחיד לשדות טופס כהים. ההגדרות המפורשות נחוצות כי theme.css מעצב
// את input, select ו-textarea ישירות וגובר על ברירות המחדל של Chakra.
export const fieldStyles = {
    bg: '#1a1f20',
    color: '#f3f5f4',
    border: '1.5px solid #343b3d',
    borderRadius: '12px',
    fontSize: 'md',
    fontWeight: '400',
    m: 0,
    boxShadow: 'none',
    _placeholder: { color: '#6f7a76' },
    _focus: { borderColor: 'brand.500', boxShadow: '0 0 0 1px #22db47', outline: 'none' },
};

export const labelStyles = {
    color: '#a9b2ae',
    fontSize: 'sm',
    fontWeight: '500',
    mb: 2,
};
