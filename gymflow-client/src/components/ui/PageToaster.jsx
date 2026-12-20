import React from 'react';
import { Toaster, Toast, Portal, Stack } from '@chakra-ui/react';

// מציג את ההודעות הקופצות (toast) של toaster שנוצר עם createToaster.
// בלי הרכיב הזה ההודעות נוצרות אבל לא מוצגות על המסך.
export default function PageToaster({ toaster }) {
    return (
        <Portal>
            <Toaster toaster={toaster} insetInline={{ mdDown: '4' }}>
                {(toast) => (
                    <Toast.Root
                        width={{ md: 'sm' }}
                        bg="#22282a"
                        color="#f3f5f4"
                        border="1px solid"
                        borderColor={toast.type === 'error' ? 'red.400' : 'brand.500'}
                        borderRadius="14px"
                        dir="rtl"
                    >
                        <Toast.Indicator color={toast.type === 'error' ? 'red.300' : 'brand.400'} />
                        <Stack gap="1" flex="1" maxWidth="100%">
                            {toast.title && <Toast.Title fontWeight="700">{toast.title}</Toast.Title>}
                            {toast.description && <Toast.Description color="#a9b2ae">{toast.description}</Toast.Description>}
                        </Stack>
                        <Toast.CloseTrigger color="#a9b2ae" bg="transparent" boxShadow="none" />
                    </Toast.Root>
                )}
            </Toaster>
        </Portal>
    );
}
