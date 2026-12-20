import React, { useState } from 'react';
import { Box, Button, Input, Flex, Text, Dialog, Field, SimpleGrid, CloseButton } from '@chakra-ui/react';
import { LuUser, LuCreditCard } from 'react-icons/lu';
import { primaryButton } from './ui/buttonStyles';

function PaymentModal({ gymClass, onClose, onConfirm }) {
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentDetails, setPaymentDetails] = useState({
        cardNumber: '', expiryDate: '', cvv: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setPaymentDetails(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsProcessing(true);

        if (onConfirm) {
            onConfirm(gymClass.id);
        }
    };

    if (!gymClass) {
        return null;
    }

    return (
        <Dialog.Root open={!!gymClass} onOpenChange={onClose}>
            <Dialog.Backdrop bg="rgba(0,0,0,0.6)" />
            <Dialog.Positioner>
                <Dialog.Content bg="dark.card" border="1px solid #343b3d" borderRadius="20px" color="#f3f5f4">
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
                        <Dialog.Title fontSize="xl" fontWeight="800" color="#f3f5f4">הרשמה לחוג: {gymClass.name}</Dialog.Title>
                    </Dialog.Header>
                    <Dialog.Body>
                        <Flex direction="column" gap={4}>
                            <Flex align="center" justify="space-between" gap={4} bg="#1a1f20" borderRadius="14px" p={4}>
                                <Flex align="center" gap={2} color="#c4cbc8">
                                    <Box color="brand.400"><LuUser aria-hidden="true" /></Box>
                                    <Text color="#a9b2ae">מאמן/ה:</Text>
                                    <Text color="#f3f5f4" fontWeight="700">{gymClass.trainerName}</Text>
                                </Flex>
                                <Text color="brand.400" fontWeight="800" fontSize="xl">מחיר: 50.00 ₪</Text>
                            </Flex>

                            <form onSubmit={handleSubmit}>
                                <Flex direction="column" gap={4}>
                                    <Flex align="center" gap={2} color="#f3f5f4"><Box color="brand.400"><LuCreditCard aria-hidden="true" /></Box><Text fontWeight="700" color="#f3f5f4">פרטי תשלום</Text></Flex>

                                    <Field.Root>
                                        <Field.Label color="#a9b2ae">מספר כרטיס</Field.Label>
                                        <Input
                                            name="cardNumber"
                                            value={paymentDetails.cardNumber}
                                            onChange={handleInputChange}
                                            placeholder="1234 5678 1234 5678"
                                            dir="ltr"
                                            bg="#1a1f20"
                                            borderColor="#343b3d"
                                            borderRadius="10px"
                                            h="46px"
                                            color="white"
                                            _focus={{ borderColor: 'brand.400' }}
                                            required
                                        />
                                    </Field.Root>

                                    <SimpleGrid columns={2} gap={4}>
                                        <Field.Root>
                                            <Field.Label color="#a9b2ae">תוקף</Field.Label>
                                            <Input
                                                name="expiryDate"
                                                value={paymentDetails.expiryDate}
                                                onChange={handleInputChange}
                                                placeholder="MM/YY" dir="ltr"
                                                bg="#1a1f20"
                                                borderColor="#343b3d"
                                                borderRadius="10px"
                                                h="46px"
                                                color="white"
                                                _focus={{ borderColor: 'brand.400' }}
                                                required
                                            />
                                        </Field.Root>
                                        <Field.Root>
                                            <Field.Label color="#a9b2ae">CVV</Field.Label>
                                            <Input
                                                name="cvv"
                                                value={paymentDetails.cvv}
                                                onChange={handleInputChange}
                                                placeholder="123"
                                                dir="ltr"
                                                bg="#1a1f20"
                                                borderColor="#343b3d"
                                                borderRadius="10px"
                                                h="46px"
                                                color="white"
                                                _focus={{ borderColor: 'brand.400' }}
                                                required
                                            />
                                        </Field.Root>
                                    </SimpleGrid>

                                    <Button
                                        type="submit"
                                        {...primaryButton}
                                        w="full"
                                        loading={isProcessing}
                                        mt={4}
                                    >
                                        {isProcessing ? 'מעבד...' : 'שלם עכשיו והירשם'}
                                    </Button>
                                </Flex>
                            </form>
                        </Flex>
                    </Dialog.Body>
                </Dialog.Content>
            </Dialog.Positioner>
        </Dialog.Root>
    );
}

export default PaymentModal;