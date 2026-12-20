import React, { useState, useEffect } from 'react';
import apiService from '../../api/apiService';
import { useAuth } from '../../hooks/useAuth';
import { Box, Button, Text, SimpleGrid, Flex } from '@chakra-ui/react';
import { LuImageUp, LuLock, LuSave, LuUser } from 'react-icons/lu';
import { PageShell, LoadingState, Panel, PanelTitle } from '../../components/ui/Page';
import { StatusBadge } from '../../components/ui/DataTable';
import FormAlert from '../../components/ui/FormAlert';
import { InputField, SelectInputField } from '../../components/ui/FormFields';
import { primaryButton } from '../../components/ui/buttonStyles';
import { toaster } from '../../components/ui/toaster';

// תאריך לשדה date לפי השעון המקומי (toISOString היה מזיז את התאריך יום אחורה בישראל)
const toDateInput = (value) => {
    if (!value) return '';
    if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
    const d = new Date(value);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

function ProfilePage() {
    const { user, updateUserContext } = useAuth();

    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone_number: '',
        date_of_birth: '',
        gender: '',
        user_type: '',
        profile_picture_url: ''
    });

    const [password, setPassword] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                setLoading(true);
                const data = await apiService.get('/users/me');

                const initialData = {
                    first_name: data.first_name || '',
                    last_name: data.last_name || '',
                    email: data.email || '',
                    phone_number: data.phone_number || '',
                    date_of_birth: toDateInput(data.date_of_birth),
                    gender: data.gender || '',
                    user_type: data.user_type || user?.user_type || '',
                    profile_picture_url: data.profile_picture_url || ''
                };

                setFormData(initialData);
            } catch {
                setError('טעינת פרטי הפרופיל נכשלה.');
            } finally {
                setLoading(false);
            }
        };
        fetchUserData();
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleDetailsSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        const dataToSend = {
            first_name: formData.first_name,
            last_name: formData.last_name,
            email: formData.email,
            phone_number: formData.phone_number
        };

        if (formData.user_type === 'trainee') {
            dataToSend.date_of_birth = formData.date_of_birth;
            dataToSend.gender = formData.gender;
        }

        if (password) {
            dataToSend.password = password;
        }

        try {
            await apiService.put('/users/me', dataToSend);
            setSuccess('הפרטים עודכנו בהצלחה.');
            setPassword('');
        } catch (err) {
            setError(err.message || 'העדכון נכשל.');
        }
    };

    const handlePictureUpload = async () => {
        if (!selectedFile) return;

        const uploadData = new FormData();
        uploadData.append('profilePicture', selectedFile);

        setUploading(true);

        try {
            const response = await apiService.post('/users/me/profile-picture', uploadData);

            setFormData(prev => ({ ...prev, profile_picture_url: response.profile_picture_url }));
            updateUserContext({ ...user, profile_picture_url: response.profile_picture_url });
            toaster.success({ title: 'התמונה הועלתה בהצלחה.' });
            setSelectedFile(null);
        } catch (err) {
            toaster.error({ title: err.message || 'העלאת התמונה נכשלה.' });
        } finally {
            setUploading(false);
        }
    };

    if (loading) {
        return <PageShell title="פרופיל"><LoadingState /></PageShell>;
    }

    const baseImageUrl = 'http://localhost:3000/uploads/';
    const roleLabel = { trainee: 'מתאמן', trainer: 'מאמן', admin: 'מנהל' }[formData.user_type] || '';
    const initials = `${formData.first_name.charAt(0)}${formData.last_name.charAt(0)}`;

    return (
        <PageShell title="פרופיל" subtitle="הפרטים האישיים שלך">
            <SimpleGrid columns={{ base: 1, lg: 3 }} gap={6} alignItems="start">
                <Panel textAlign="center">
                    <PanelTitle>תמונת פרופיל</PanelTitle>
                    <Box position="relative" w="148px" h="148px" mx="auto" mb={4}>
                        {formData.profile_picture_url ? (
                            <Box
                                as="img"
                                src={`${baseImageUrl}${formData.profile_picture_url}`}
                                alt={`תמונת הפרופיל של ${formData.first_name}`}
                                borderRadius="full"
                                w="full"
                                h="full"
                                objectFit="cover"
                                border="3px solid"
                                borderColor="brand.500"
                            />
                        ) : (
                            <Flex w="full" h="full" borderRadius="full" bg="gf.mint" border="3px solid" borderColor="brand.500" align="center" justify="center" color="brand.400" fontSize="44px" fontWeight="800" aria-label="אין תמונה">
                                {initials || <LuUser aria-hidden="true" />}
                            </Flex>
                        )}
                    </Box>
                    <Text color="gf.text" fontSize="lg" fontWeight="800">{formData.first_name} {formData.last_name}</Text>
                    {roleLabel && <Box mt={2} mb={5}><StatusBadge tone="success">{roleLabel}</StatusBadge></Box>}

                    <Box
                        as="label"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        gap={2}
                        h="48px"
                        px={4}
                        borderRadius="12px"
                        border="1px dashed"
                        borderColor="#4a5452"
                        color="gf.soft"
                        cursor="pointer"
                        fontSize="sm"
                        _hover={{ borderColor: 'brand.400', color: 'gf.text' }}
                        _focusWithin={{ outline: '2px solid', outlineColor: 'brand.400', outlineOffset: '2px' }}
                    >
                        <LuImageUp aria-hidden="true" />
                        <Text as="span" truncate>{selectedFile ? selectedFile.name : 'בחירת תמונה (PNG או JPG)'}</Text>
                        <input
                            type="file"
                            accept="image/png, image/jpeg, image/jpg"
                            onChange={e => setSelectedFile(e.target.files[0])}
                            style={{ position: 'absolute', width: 1, height: 1, opacity: 0, overflow: 'hidden' }}
                        />
                    </Box>

                    <Button
                        {...primaryButton}
                        onClick={handlePictureUpload}
                        loading={uploading}
                        loadingText="מעלה..."
                        disabled={!selectedFile}
                        w="full"
                        mt={3}
                    >
                        העלאת תמונה
                    </Button>
                </Panel>

                <Panel gridColumn={{ lg: 'span 2' }}>
                    <PanelTitle>עריכת פרטים</PanelTitle>
                    <form onSubmit={handleDetailsSubmit}>
                        <Flex direction="column" gap={4}>
                            <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
                                <InputField label="שם פרטי" name="first_name" value={formData.first_name} onChange={handleChange} required />
                                <InputField label="שם משפחה" name="last_name" value={formData.last_name} onChange={handleChange} required />
                            </SimpleGrid>
                            <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
                                <InputField label="אימייל" name="email" type="email" dir="ltr" value={formData.email} onChange={handleChange} required />
                                <InputField label="טלפון" name="phone_number" type="tel" dir="ltr" value={formData.phone_number} onChange={handleChange} />
                            </SimpleGrid>

                            {formData.user_type === 'trainee' && (
                                <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
                                    <InputField label="תאריך לידה" name="date_of_birth" type="date" value={formData.date_of_birth} onChange={handleChange} />
                                    <SelectInputField label="מגדר" name="gender" value={formData.gender} onChange={handleChange}>
                                        <option value="">בחירה...</option>
                                        <option value="male">זכר</option>
                                        <option value="female">נקבה</option>
                                        <option value="other">אחר</option>
                                    </SelectInputField>
                                </SimpleGrid>
                            )}

                            <Box borderTop="1px solid" borderColor="gf.line" pt={5} mt={2}>
                                <Flex align="center" gap={2} mb={3} color="gf.text" fontWeight="700">
                                    <LuLock aria-hidden="true" />
                                    <Text as="h3">שינוי סיסמה</Text>
                                </Flex>
                                <InputField
                                    label="סיסמה חדשה"
                                    name="password"
                                    type="password"
                                    dir="ltr"
                                    autoComplete="new-password"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    helperText="השאירו ריק כדי לא לשנות"
                                />
                            </Box>

                            {error && <FormAlert>{error}</FormAlert>}
                            {success && <FormAlert status="success">{success}</FormAlert>}

                            <Flex justify="flex-end">
                                <Button type="submit" {...primaryButton} minW="180px">
                                    <LuSave aria-hidden="true" /> שמירת פרטים
                                </Button>
                            </Flex>
                        </Flex>
                    </form>
                </Panel>
            </SimpleGrid>
        </PageShell>
    );
}

export default ProfilePage;
