import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.js';
import { ChakraProvider, LocaleProvider } from '@chakra-ui/react';
import system from './theme';
import '@fontsource/heebo/400.css';
import '@fontsource/heebo/500.css';
import '@fontsource/heebo/700.css';
import '@fontsource/heebo/800.css';
import '@fontsource/rubik/500.css';
import '@fontsource/rubik/700.css';
import '@fontsource/rubik/900.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <React.StrictMode>
        <ChakraProvider value={system}>
            {/* עברית מימין לשמאל גם ברכיבים הצפים של Chakra (חלונות, הודעות, תפריטים) */}
            <LocaleProvider locale="he-IL">
                <BrowserRouter>
                    <AuthProvider>
                        <App />
                    </AuthProvider>
                </BrowserRouter>
            </LocaleProvider>
        </ChakraProvider>
    </React.StrictMode>
);