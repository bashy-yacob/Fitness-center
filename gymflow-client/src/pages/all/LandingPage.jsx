import React, { useEffect, useState } from 'react';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import {
    Box,
    Heading,
    Text,
    Button,
    SimpleGrid,
    Flex,
    Accordion,
    Spinner,
} from '@chakra-ui/react';
import { motion, MotionConfig } from 'framer-motion';
import PricingSection from '../../components/PricingSection';
import HeroSection from '../../components/landing/HeroSection';
import SectionHeader from '../../components/landing/SectionHeader';
import { classService } from '../../api/classService';
import { useAuth } from '../../hooks/useAuth';
import { LuDumbbell, LuUsers, LuTarget, LuClock, LuSmartphone, LuCupSoda, LuCalendarDays, LuMapPin, LuQuote, LuArrowLeft } from 'react-icons/lu';

// Motion components
const MotionBox = motion.create(Box);

const LandingPage = () => {
    const [classes, setClasses] = useState([]);
    const [classesLoading, setClassesLoading] = useState(true);
    const [classesError, setClassesError] = useState(null);
    const { isAuthenticated, setRedirectPath } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const features = [
        { icon: LuDumbbell, title: 'ציוד מתקדם', description: 'הציוד החדיש והמתקדם ביותר בתעשייה, מותאם לכל רמות האימון' },
        { icon: LuUsers, title: 'מאמנים מוסמכים', description: 'צוות מאמנים מקצועי עם ניסיון של שנים בליווי אישי' },
        { icon: LuTarget, title: 'אימונים מותאמים אישית', description: 'תוכנית אימונים מותאמת למטרות ולקצב ההתקדמות שלך' },
        { icon: LuClock, title: 'פתוח 24/7', description: 'גישה למכון בכל שעה, כל יום, כולל סופי שבוע וחגים' },
        { icon: LuSmartphone, title: 'אפליקציה חכמה', description: 'מעקב אחר ההתקדמות והזמנת שיעורים דרך האפליקציה' },
        { icon: LuCupSoda, title: 'בר משקאות בריאות', description: 'שייקים, מיצים טבעיים ותוספי תזונה מותאמים אישית' }
    ];

    const testimonials = [
        { quote: 'המאמנים המקצועיים והאווירה הנהדרת גורמים לי לרצות להגיע כל יום למכון!', name: 'דנה כהן' },
        { quote: 'התוצאות שהשגתי ב-GymFlow עולות על כל הציפיות שלי. ממליץ בחום!', name: 'יוסי לוי' },
    ];

    const faqs = [
        { question: "איך מתחילים להתאמן?", answer: "פשוט מאוד! נרשמים באתר, קובעים פגישת היכרות עם מאמן אישי שיבנה עבורכם תוכנית אימונים מותאמת אישית, ומתחילים להתאמן. המאמן ילווה אתכם בצעדים הראשונים ויוודא שאתם מבצעים את התרגילים בצורה נכונה ובטוחה." },
        { question: "האם יש חניה במקום?", answer: "כן, יש לנו חניון גדול וחינם ללקוחות המכון. בנוסף, אנחנו ממוקמים במרחק הליכה מתחנת האוטובוס." },
        { question: "מה כוללת החברות במכון?", answer: "החברות כוללת גישה לכל מתקני המכון, כולל אזור המשקולות, אזור הקרדיו, ומלתחות. בחבילת הפרימיום מקבלים גם גישה לכל השיעורים הקבוצתיים וייעוץ תזונה חודשי." },
        { question: "האם אפשר לבטל מנוי?", answer: "כן, ניתן לבטל את המנוי בכל עת עם הודעה מראש של 30 יום. אנחנו מאמינים בגמישות ובשירות ללא התחייבות ארוכת טווח." },
        { question: "האם יש מקלחות ולוקרים?", answer: "כן, המכון מצויד במלתחות מודרניות עם מקלחות, לוקרים אישיים, ומייבשי שיער. הלוקרים מופעלים באמצעות אפליקציית המכון." },
        { question: "האם מתאים למתחילים?", answer: "בהחלט! הצוות שלנו מיומן בעבודה עם מתאמנים בכל הרמות, כולל מתחילים לגמרי. נבנה יחד איתכם תוכנית הדרגתית שתתאים לרמתכם ולמטרות שלכם." }
    ];

    useEffect(() => {
        const fetchClasses = async () => {
            try {
                setClassesLoading(true);
                const data = await classService.getAllClasses();
                setClasses(data);
            } catch (err) {
                setClassesError('שגיאה בטעינת החוגים');
            } finally {
                setClassesLoading(false);
            }
        };
        fetchClasses();
    }, []);

    // גלילה למקטע לפי ה-hash בכתובת (למשל /#classes מהתפריט)
    useEffect(() => {
        if (!location.hash) return;
        const el = document.getElementById(location.hash.slice(1));
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, [location.hash, classesLoading]);

    const classImages = [
        'workout-5031071_1280.jpg',
        'kelly-sikkema-IZOAOjvwhaM-unsplash.jpg',
        'alora-griffiths-zEAX0E0KJxs-unsplash.jpg',
        'samuel-girven-VJ2s0c20qCo-unsplash.jpg',
        'fitness-4998981_1280.jpg',
    ];

    const formatClassTime = (iso) => {
        if (!iso) return '';
        return new Date(iso).toLocaleString('he-IL', { weekday: 'long', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
    };

    const handleClassRegister = () => {
        if (isAuthenticated) {
            navigate('/trainee/classes');
        } else {
            setRedirectPath('/trainee/classes');
            navigate('/login');
        }
    };

    const sectionInner = { maxW: '1200px', mx: 'auto', px: { base: 5, md: 10 } };

    return (
        <MotionConfig reducedMotion="user">
        <Box bg="dark.bg" minH="100vh" overflowX="hidden">
            {/* Hero Section */}
            <HeroSection />

            {/* Features Section */}
            <Box as="section" aria-labelledby="features-title" py={{ base: 16, md: 24 }} bg="#1d2122">
                <Box {...sectionInner}>
                    <SectionHeader id="features-title" title="למה לבחור בנו?" />
                    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={5}>
                        {features.map((feature) => (
                            <MotionBox
                                key={feature.title}
                                bg="dark.card"
                                p={7}
                                borderRadius="20px"
                                border="1px solid #343b3d"
                                whileHover={{ y: -4 }}
                                transition={{ duration: 0.2 }}
                                _hover={{ borderColor: 'brand.400' }}
                            >
                                <Flex
                                    w="48px"
                                    h="48px"
                                    borderRadius="14px"
                                    bg="#1d3324"
                                    color="brand.400"
                                    align="center"
                                    justify="center"
                                    fontSize="24px"
                                    mb={5}
                                >
                                    <feature.icon aria-hidden="true" />
                                </Flex>
                                <Text as="h3" fontFamily="body" textShadow="none" letterSpacing="normal" fontSize="xl" fontWeight="700" color="#f3f5f4" m={0} mb={2}>{feature.title}</Text>
                                <Text color="#a9b2ae" lineHeight="1.7">{feature.description}</Text>
                            </MotionBox>
                        ))}
                    </SimpleGrid>
                </Box>
            </Box>

            {/* Classes Section */}
            <Box as="section" aria-labelledby="classes-title" py={{ base: 16, md: 24 }} bg="dark.bg" id="classes" scrollMarginTop="90px">
                <Box {...sectionInner}>
                    <SectionHeader id="classes-title" title="השיעורים שלנו" />
                    {classesLoading ? (
                        <Flex justify="center"><Spinner size="xl" color="brand.500" /></Flex>
                    ) : classesError ? (
                        <Text color="red.300">{classesError}</Text>
                    ) : (
                        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
                            {classes.map((classItem, index) => {
                                const registered = classItem.registeredCount || 0;
                                const capacity = classItem.maxCapacity || 0;
                                const fill = capacity ? Math.min(100, Math.round((registered / capacity) * 100)) : 0;
                                return (
                                    <Flex
                                        key={classItem.id}
                                        direction="column"
                                        bg="dark.card"
                                        borderRadius="20px"
                                        border="1px solid #343b3d"
                                        overflow="hidden"
                                        transition="border-color 0.2s"
                                        _hover={{ borderColor: 'brand.400' }}
                                    >
                                        <Box
                                            aria-hidden="true"
                                            h="160px"
                                            bgImage={`url(/images/${classItem.image || classImages[index % classImages.length]})`}
                                            bgSize="cover"
                                            bgPosition="center"
                                            position="relative"
                                            _after={{ content: '""', position: 'absolute', inset: 0, bg: 'linear-gradient(to top, #22282a 0%, rgba(34,40,42,0.15) 60%)' }}
                                        />
                                        <Flex direction="column" flex="1" p={6} pt={2} gap={3}>
                                            <Text as="h3" fontFamily="body" textShadow="none" letterSpacing="normal" fontSize="xl" fontWeight="700" color="#f3f5f4" m={0}>{classItem.name}</Text>
                                            <Text color="#a9b2ae" lineHeight="1.6" lineClamp={2}>{classItem.description}</Text>
                                            <Flex direction="column" gap={2} fontSize="sm" color="#c4cbc8" mt={1}>
                                                <Flex align="center" gap={2}><LuCalendarDays aria-hidden="true" color="#5ad472" />{formatClassTime(classItem.startTime)}</Flex>
                                                <Flex align="center" gap={2}><LuMapPin aria-hidden="true" color="#5ad472" />{classItem.roomName}{classItem.trainerName ? ` · ${classItem.trainerName}` : ''}</Flex>
                                            </Flex>
                                            <Box mt="auto" pt={3}>
                                                <Flex justify="space-between" fontSize="sm" color="#98a29e" mb={2}>
                                                    <Text>תפוסה</Text>
                                                    <Text dir="ltr">{registered}/{capacity}</Text>
                                                </Flex>
                                                <Box h="6px" borderRadius="full" bg="#3b4547" overflow="hidden" mb={5}>
                                                    <Box w={`${fill}%`} h="full" bg="brand.500" borderRadius="full" />
                                                </Box>
                                                <Button
                                                    w="full"
                                                    h="48px"
                                                    borderRadius="12px"
                                                    variant="outline"
                                                    color="brand.400"
                                                    borderColor="brand.400"
                                                    bg="transparent"
                                                    border="1.5px solid"
                                                    fontSize="md"
                                                    letterSpacing="normal"
                                                    boxShadow="none"
                                                    fontWeight="700"
                                                    _hover={{ bg: 'brand.400', color: '#08210f' }}
                                                    onClick={handleClassRegister}
                                                >
                                                    הרשם עכשיו
                                                </Button>
                                            </Box>
                                        </Flex>
                                    </Flex>
                                );
                            })}
                        </SimpleGrid>
                    )}
                </Box>
            </Box>

            {/* Pricing Section */}
            <PricingSection />

            {/* Testimonials Section */}
            <Box as="section" aria-labelledby="testimonials-title" py={{ base: 16, md: 24 }} bg="dark.bg">
                <Box {...sectionInner}>
                    <SectionHeader id="testimonials-title" title="מה אומרים המתאמנים שלנו" />
                    <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
                        {testimonials.map((t) => (
                            <Box as="figure" key={t.name} m={0} bg="dark.card" p={{ base: 7, md: 9 }} borderRadius="20px" border="1px solid #343b3d">
                                <Box color="brand.500" fontSize="32px" mb={4} aria-hidden="true"><LuQuote /></Box>
                                <Text as="blockquote" m={0} fontSize="xl" lineHeight="1.7" color="#e3e7e5">{t.quote}</Text>
                                <Flex as="figcaption" align="center" gap={3} mt={6}>
                                    <Box w="24px" h="4px" borderRadius="full" bg="brand.500" aria-hidden="true" />
                                    <Text fontWeight="700" color="brand.400">{t.name}</Text>
                                </Flex>
                            </Box>
                        ))}
                    </SimpleGrid>
                </Box>
            </Box>

            {/* FAQ Section */}
            <Box as="section" aria-labelledby="faq-title" py={{ base: 16, md: 24 }} bg="#1d2122">
                <Box maxW="860px" mx="auto" px={{ base: 5, md: 10 }}>
                    <SectionHeader id="faq-title" title="שאלות נפוצות" />
                    <Accordion.Root collapsible>
                        {faqs.map((faq, index) => (
                            <Accordion.Item
                                key={index}
                                value={`faq-${index}`}
                                mb={3}
                                bg="dark.card"
                                borderRadius="16px"
                                border="1px solid #343b3d"
                                overflow="hidden"
                                _open={{ borderColor: 'brand.500' }}
                            >
                                <Accordion.ItemTrigger
                                    cursor="pointer"
                                    px={6}
                                    py={5}
                                    bg="transparent"
                                    color="#f3f5f4"
                                    fontSize="lg"
                                    fontWeight="700"
                                    borderRadius="0"
                                    boxShadow="none"
                                    letterSpacing="normal"
                                    _hover={{ bg: 'transparent', color: 'brand.400' }}
                                    _focusVisible={{ outline: '2px solid', outlineColor: 'brand.400', outlineOffset: '-2px' }}
                                >
                                    <Box flex="1" textAlign="start">{faq.question}</Box>
                                    <Accordion.ItemIndicator color="brand.400" />
                                </Accordion.ItemTrigger>
                                <Accordion.ItemContent>
                                    <Accordion.ItemBody px={6} pb={6} pt={0} color="#a9b2ae" lineHeight="1.8">
                                        {faq.answer}
                                    </Accordion.ItemBody>
                                </Accordion.ItemContent>
                            </Accordion.Item>
                        ))}
                    </Accordion.Root>
                </Box>
            </Box>

            {/* CTA Section */}
            <Box as="section" aria-labelledby="cta-title" py={{ base: 16, md: 24 }} bg="dark.bg">
                <Box {...sectionInner}>
                    <Box
                        position="relative"
                        overflow="hidden"
                        bg="#1f2425"
                        border="1px solid #2e3a31"
                        borderRadius="28px"
                        px={{ base: 6, md: 16 }}
                        py={{ base: 12, md: 16 }}
                        textAlign="center"
                        _before={{
                            content: '""',
                            position: 'absolute',
                            inset: 0,
                            backgroundImage: "url('/images/workout-5031071_1280.jpg')",
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            opacity: 0.08,
                            filter: 'grayscale(1)',
                        }}
                    >
                        <Box position="relative">
                            <Flex aria-hidden="true" justify="center" gap="10px" mb={6}>
                                <Box w="48px" h="8px" borderRadius="full" bg="brand.500" />
                                <Box w="16px" h="8px" borderRadius="full" bg="#3a4547" />
                            </Flex>
                            <Heading
                                as="h2"
                                id="cta-title"
                                fontFamily="body"
                                fontWeight="800"
                                fontSize={{ base: '32px', md: '44px' }}
                                textShadow="none"
                                letterSpacing="-0.5px"
                                color="#f3f5f4"
                                m={0}
                                mb={4}
                            >
                                מוכנים להתחיל?
                            </Heading>
                            <Text fontSize={{ base: 'lg', md: 'xl' }} color="#a9b2ae" mb={9} maxW="560px" mx="auto">
                                הצטרפו אלינו עוד היום והתחילו את המסע שלכם לחיים בריאים יותר
                            </Text>
                            <Button
                                asChild
                                colorPalette="brand"
                                h="56px"
                                px={10}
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
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
        </MotionConfig>
    );
};

export default LandingPage;
