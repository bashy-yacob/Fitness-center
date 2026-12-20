import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';

const customConfig = defineConfig({
    // עיצוב בסיס לכל האתר: רקע כהה, טקסט בהיר וגופן Heebo
    globalCss: {
        'html, body': {
            bg: 'dark.bg',
            color: 'gf.text',
            fontFamily: 'body',
            WebkitFontSmoothing: 'antialiased',
        },
        '::selection': {
            bg: 'brand.500',
            color: '#08210f',
        },
    },
    theme: {
        tokens: {
            colors: {
                brand: {
                    50: { value: '#e3f9e5' },
                    100: { value: '#c1eac5' },
                    200: { value: '#a3d9a5' },
                    300: { value: '#7bc47f' },
                    400: { value: '#5ad472' }, // Accent color
                    500: { value: '#22db47' }, // H3 Primary / Success
                    600: { value: '#0d6e20' }, // Primary color
                    700: { value: '#065014' },
                    800: { value: '#03360b' },
                    900: { value: '#012005' },
                },
                secondary: {
                    50: { value: '#fce4f7' },
                    100: { value: '#f7bce9' },
                    200: { value: '#f293db' },
                    300: { value: '#ed6acd' },
                    400: { value: '#d45abc' }, // Secondary Pink
                    500: { value: '#c918a6' }, // Accent Soft
                    600: { value: '#a01284' },
                    700: { value: '#780d63' },
                    800: { value: '#500842' },
                    900: { value: '#280421' },
                },
                dark: {
                    bg: { value: '#1a1a1a' },
                    section: { value: '#232323' },
                    card: { value: '#22282a' },
                    border: { value: '#333333' },
                },
                // צבעי הממשק של העיצוב החדש
                gf: {
                    panel: { value: '#1f2425' },
                    surface: { value: '#1a1f20' },
                    line: { value: '#343b3d' },
                    mint: { value: '#1d3324' },
                    text: { value: '#f3f5f4' },
                    soft: { value: '#c4cbc8' },
                    muted: { value: '#a9b2ae' },
                    subtle: { value: '#8a9591' },
                    faint: { value: '#6f7a76' },
                },
            },
            fonts: {
                heading: { value: `'Heebo', 'Arial', sans-serif` },
                body: { value: `'Heebo', 'Arial', sans-serif` },
            },
        },
        // טוקנים סמנטיים כדי ש-colorPalette="brand" יעבוד בכפתורים ורכיבים של Chakra v3
        semanticTokens: {
            colors: {
                brand: {
                    solid: { value: '{colors.brand.500}' },
                    contrast: { value: '#08210f' },
                    fg: { value: '{colors.brand.400}' },
                    muted: { value: '{colors.brand.800}' },
                    subtle: { value: '{colors.brand.900}' },
                    emphasized: { value: '{colors.brand.700}' },
                    focusRing: { value: '{colors.brand.400}' },
                },
            },
        },
    },
});

const system = createSystem(defaultConfig, customConfig);

export default system;
