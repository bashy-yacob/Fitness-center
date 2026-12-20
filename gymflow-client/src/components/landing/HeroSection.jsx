import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Flex, Heading, Text, Button } from '@chakra-ui/react';
import { motion, MotionConfig } from 'framer-motion';
import { LuArrowLeft } from 'react-icons/lu';
import DashboardPreview from './DashboardPreview';
import PhonePreview from './PhonePreview';

const MotionBox = motion.create(Box);

// מסך הפתיחה: כותרת וכפתורים מימין, ותצוגה של המערכת (דשבורד ואזור אישי בטלפון) משמאל
export default function HeroSection() {
    return (
        <MotionConfig reducedMotion="user">
            <Box
                as="section"
                aria-labelledby="hero-title"
                position="relative"
                overflow="hidden"
                bg="dark.bg"
                minH={{ base: 'auto', xl: 'calc(100vh - 89px)' }}
                display="flex"
                alignItems="center"
            >
                {/* משטח הרקע שעליו מונחת תצוגת המערכת, עם תמונת המשקולות המקורית בעמעום חזק */}
                <Box
                    aria-hidden="true"
                    display={{ base: 'none', xl: 'block' }}
                    position="absolute"
                    insetY={0}
                    left={0}
                    w="57%"
                    bg="#1f2425"
                    borderTopRightRadius="56px"
                    overflow="hidden"
                    _before={{
                        content: '""',
                        position: 'absolute',
                        inset: 0,
                        backgroundImage: "url('/images/cyril-saulnier-TsVN31Dzyv4-unsplash.jpg')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        opacity: 0.07,
                        filter: 'grayscale(1)',
                    }}
                />

                <Flex
                    position="relative"
                    w="full"
                    maxW="1440px"
                    mx="auto"
                    px={{ base: 5, md: 10, xl: '64px' }}
                    py={{ base: 12, xl: 10 }}
                    direction={{ base: 'column', xl: 'row' }}
                    align="center"
                    gap={{ base: 12, xl: 10 }}
                >
                    {/* טקסט */}
                    <Box flex={{ xl: '0 0 460px', '2xl': '0 0 520px' }} w="full" textAlign={{ base: 'center', xl: 'start' }}>
                        <Box
                            aria-hidden="true"
                            w="36px"
                            h="6px"
                            borderRadius="full"
                            bg="brand.500"
                            mb={6}
                            mx={{ base: 'auto', xl: 0 }}
                        />
                        <MotionBox
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <Heading
                                as="h1"
                                id="hero-title"
                                fontFamily="body"
                                fontWeight="800"
                                fontSize={{ base: '44px', md: '58px', xl: '66px' }}
                                lineHeight="1.08"
                                letterSpacing="-1px"
                                textShadow="none"
                                textTransform="none"
                                color="#f3f5f4"
                                m={0}
                                mb={5}
                            >
                                ברוכים הבאים
                                <br />
                                ל־
                                <Box as="span" color="brand.500" fontWeight="inherit">GymFlow</Box>
                            </Heading>
                        </MotionBox>
                        <MotionBox
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                        >
                            <Text fontSize={{ base: 'lg', md: 'xl' }} lineHeight="1.6" color="#a9b2ae" mb={9}>
                                הדרך שלך לכושר מושלם מתחילה כאן
                            </Text>
                        </MotionBox>
                        <Flex
                            direction={{ base: 'column', sm: 'row' }}
                            gap={4}
                            justify={{ base: 'center', xl: 'flex-start' }}
                            align="center"
                        >
                            <Button
                                asChild
                                colorPalette="brand"
                                h="56px"
                                px={8}
                                fontSize="lg"
                                fontWeight="700"
                                borderRadius="12px"
                                _hover={{ transform: 'translateY(-2px)', bg: 'brand.400' }}
                            >
                                <RouterLink to="/register">
                                    הצטרף עכשיו
                                    <LuArrowLeft aria-hidden="true" />
                                </RouterLink>
                            </Button>
                            <Button
                                asChild
                                variant="outline"
                                h="56px"
                                px={8}
                                fontSize="lg"
                                fontWeight="500"
                                borderRadius="12px"
                                color="brand.400"
                                borderColor="brand.400"
                                bg="transparent"
                                _hover={{ bg: 'brand.400', color: 'gray.900' }}
                            >
                                <RouterLink to="/login">התחבר</RouterLink>
                            </Button>
                        </Flex>
                    </Box>

                    {/* תצוגת המערכת במחשב: דשבורד ניהול וטלפון שחופף אליו */}
                    <Box
                        display={{ base: 'none', xl: 'block' }}
                        flex="1"
                        minW={0}
                        position="relative"
                        h="640px"
                        role="img"
                        aria-label="תצוגה של מערכת GymFlow: דשבורד ההנהלה, ובטלפון האזור האישי של מתאמן"
                    >
                        <Box aria-hidden="true" position="absolute" top="-8px" left="24px" display="flex" gap="12px">
                            <Box w="140px" h="10px" borderRadius="full" bg="brand.500" />
                            <Box w="48px" h="10px" borderRadius="full" bg="#2f3739" />
                        </Box>
                        <MotionBox
                            position="absolute"
                            top="28px"
                            left="56px"
                            right={0}
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                        >
                            <DashboardPreview />
                        </MotionBox>
                        <MotionBox
                            position="absolute"
                            top="226px"
                            left={0}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.45, duration: 0.8 }}
                        >
                            <PhonePreview />
                        </MotionBox>
                    </Box>

                    {/* בטלפון: רק תצוגת האזור האישי */}
                    <Box
                        display={{ base: 'block', xl: 'none' }}
                        role="img"
                        aria-label="תצוגה של האזור האישי של מתאמן ב־GymFlow"
                    >
                        <PhonePreview />
                    </Box>
                </Flex>
            </Box>
        </MotionConfig>
    );
}
