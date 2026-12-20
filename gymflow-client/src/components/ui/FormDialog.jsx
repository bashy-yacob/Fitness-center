import React from 'react';
import { Dialog, CloseButton, Button, Flex, Text } from '@chakra-ui/react';
import { primaryButton, outlineButton } from './buttonStyles';

// חלון אחיד לטפסים ולאישור פעולות (כתיבה, עריכה, מחיקה)
export default function FormDialog({
    open,
    onClose,
    title,
    children,
    submitLabel = 'שליחה',
    onSubmit,
    submitting = false,
    submitDisabled = false,
    error,
    danger = false,
    hideCancel = false,
}) {
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit();
    };

    return (
        <Dialog.Root open={open} onOpenChange={(e) => { if (!e.open) onClose(); }} size="md">
            <Dialog.Backdrop bg="rgba(0,0,0,0.6)" />
            <Dialog.Positioner>
                <Dialog.Content as="form" onSubmit={handleSubmit} bg="dark.card" border="1px solid #343b3d" borderRadius="20px" color="#f3f5f4">
                    <Dialog.CloseTrigger asChild>
                        <CloseButton
                            aria-label="סגירה"
                            size="sm"
                            color="#a9b2ae"
                            bg="transparent"
                            boxShadow="none"
                            p={0}
                            minW="36px"
                            h="36px"
                            borderRadius="full"
                            _hover={{ bg: '#2f3739', color: '#f3f5f4' }}
                            _focus={{ bg: 'transparent', color: '#a9b2ae' }}
                            _focusVisible={{ outline: '2px solid', outlineColor: 'brand.400', outlineOffset: '2px' }}
                        />
                    </Dialog.CloseTrigger>
                    <Dialog.Header>
                        <Dialog.Title fontSize="xl" fontWeight="800" color="#f3f5f4">{title}</Dialog.Title>
                    </Dialog.Header>
                    <Dialog.Body>
                        <Flex direction="column" gap={4}>
                            {children}
                            {error && <Text color="red.300" fontSize="sm">{error}</Text>}
                        </Flex>
                    </Dialog.Body>
                    <Dialog.Footer gap={3}>
                        {!hideCancel && <Button {...outlineButton} type="button" onClick={onClose}>ביטול</Button>}
                        <Button
                            {...primaryButton}
                            {...(danger ? { bg: 'red.500', borderColor: 'red.500', color: 'white', _hover: { bg: 'red.600', borderColor: 'red.600', color: 'white' } } : {})}
                            type="submit"
                            loading={submitting}
                            disabled={submitDisabled}
                        >
                            {submitLabel}
                        </Button>
                    </Dialog.Footer>
                </Dialog.Content>
            </Dialog.Positioner>
        </Dialog.Root>
    );
}
