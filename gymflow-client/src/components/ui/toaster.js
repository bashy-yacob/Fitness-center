import { createToaster } from '@chakra-ui/react';

// מנהל הודעות קופצות (toast) אחד לכל האפליקציה. הרכיב שמציג אותן נמצא ב-App.
export const toaster = createToaster({
    placement: 'top',
    duration: 4000,
});
