import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { Button, Text, SimpleGrid, Flex, Link } from '@chakra-ui/react';
import AuthLayout from '../../components/ui/AuthLayout';
import FormAlert from '../../components/ui/FormAlert';
import { InputField, SelectInputField } from '../../components/ui/FormFields';
import { primaryButton } from '../../components/ui/buttonStyles';

function RegisterPage() {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        phone_number: '',
        date_of_birth: '',
        gender: '',
    });
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
        if (error) {
            setError('');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');

        const registrationData = {
            ...formData,
            user_type: 'trainee'
        };

        try {
            await register(registrationData);
            setSuccessMessage('ההרשמה הצליחה! מעבירים אותך לדף ההתחברות...');

            setFormData({
                first_name: '',
                last_name: '',
                email: '',
                password: '',
                phone_number: '',
                date_of_birth: '',
                gender: ''
            });

            setTimeout(() => {
                navigate('/login');
            }, 3000);
        } catch (err) {
            if (err.response?.data?.errors && Array.isArray(err.response.data.errors)) {
                setError(err.response.data.errors.map(error => `• ${error}`).join('\n'));
            } else {
                setError(err.response?.data?.error || 'ההרשמה נכשלה. נסו שוב.');
            }
        }
    };

    return (
        <AuthLayout
            title="הרשמה ל־GymFlow"
            wide
            footer={
                <Text color="gf.muted">
                    כבר יש לך חשבון?{' '}
                    <Link asChild color="brand.400" fontWeight="700">
                        <RouterLink to="/login">להתחברות</RouterLink>
                    </Link>
                </Text>
            }
        >
            <form onSubmit={handleSubmit}>
                <Flex direction="column" gap={5}>
                    <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
                        <InputField label="שם פרטי" name="first_name" autoComplete="given-name" value={formData.first_name} onChange={handleChange} required />
                        <InputField label="שם משפחה" name="last_name" autoComplete="family-name" value={formData.last_name} onChange={handleChange} required />
                    </SimpleGrid>

                    <InputField label="אימייל" type="email" name="email" autoComplete="email" dir="ltr" value={formData.email} onChange={handleChange} required />
                    <InputField label="סיסמה" type="password" name="password" autoComplete="new-password" dir="ltr" value={formData.password} onChange={handleChange} required />
                    <InputField label="טלפון (לא חובה)" type="tel" name="phone_number" autoComplete="tel" dir="ltr" value={formData.phone_number} onChange={handleChange} />

                    <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
                        <InputField label="תאריך לידה" type="date" name="date_of_birth" value={formData.date_of_birth} onChange={handleChange} required />
                        <SelectInputField label="מגדר" name="gender" value={formData.gender} onChange={handleChange} required>
                            <option value="" disabled>בחירה...</option>
                            <option value="male">זכר</option>
                            <option value="female">נקבה</option>
                            <option value="other">אחר</option>
                        </SelectInputField>
                    </SimpleGrid>

                    {error && <FormAlert>{error}</FormAlert>}
                    {successMessage && <FormAlert status="success">{successMessage}</FormAlert>}

                    <Button type="submit" {...primaryButton} h="52px" w="full" mt={2}>
                        יצירת חשבון
                    </Button>
                </Flex>
            </form>
        </AuthLayout>
    );
}

export default RegisterPage;
