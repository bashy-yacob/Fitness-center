// סגנונות כפתור אחידים. ההגדרות המפורשות (רקע, ריווח אותיות, צל) נחוצות
// כי theme.css מעצב את תגית button ישירות וגובר על ברירות המחדל של Chakra.

const base = {
    h: '48px',
    px: 6,
    borderRadius: '12px',
    fontSize: 'md',
    fontWeight: '700',
    letterSpacing: 'normal',
    boxShadow: 'none',
    border: '1.5px solid',
};

export const primaryButton = {
    ...base,
    bg: 'brand.500',
    color: '#08210f',
    borderColor: 'brand.500',
    _hover: { bg: 'brand.400', borderColor: 'brand.400', color: '#08210f' },
    _disabled: { bg: '#2f3739', borderColor: '#2f3739', color: '#8a9591', opacity: 1, cursor: 'not-allowed' },
};

export const outlineButton = {
    ...base,
    bg: 'transparent',
    color: 'brand.400',
    borderColor: 'brand.400',
    _hover: { bg: 'brand.400', color: '#08210f' },
    _disabled: { bg: 'transparent', borderColor: '#3a4547', color: '#8a9591', opacity: 1, cursor: 'not-allowed' },
};

// תוספת לכפתור מתאר עבור פעולה מסוכנת (מחיקה)
export const dangerOutline = {
    color: 'red.300',
    borderColor: 'red.400',
    _hover: { bg: 'red.500', borderColor: 'red.500', color: 'white' },
};
