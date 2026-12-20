import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { Flex, Button, Link, Text } from '@chakra-ui/react';
import AuthLayout from '../../components/ui/AuthLayout';
import FormAlert from '../../components/ui/FormAlert';
import { InputField } from '../../components/ui/FormFields';
import { primaryButton } from '../../components/ui/buttonStyles';

function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const auth = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const token = await auth.login(email, password);
            const decodedToken = jwtDecode(token);
            let targetPath = '/dashboard';
            if (decodedToken.user_type === 'trainer') {
                targetPath = '/trainer/dashboard';
            } else if (decodedToken.user_type === 'trainee') {
                targetPath = '/trainee/dashboard';
            } else if (decodedToken.user_type === 'admin') {
                targetPath = '/admin/dashboard';
            }
            navigate(targetPath, { replace: true });
        } catch (err) {
            let msg = 'התחברות נכשלה. ודא/י שהאימייל והסיסמה נכונים.';
            if (err.response?.data?.message) {
                msg += `\nפרטי שגיאה: ${err.response.data.message}`;
            } else if (err.message) {
                msg += `\n${err.message}`;
            }
            setError(msg);
        }
    };

    return (
        <AuthLayout
            title="התחברות ל־GymFlow"
            footer={
                <Text color="gf.muted">
                    עדיין אין לך חשבון?{' '}
                    <Link asChild color="brand.400" fontWeight="700">
                        <RouterLink to="/register">להרשמה</RouterLink>
                    </Link>
                </Text>
            }
        >
            <form onSubmit={handleSubmit}>
                <Flex direction="column" gap={5}>
                    <InputField
                        label="אימייל"
                        type="email"
                        autoComplete="email"
                        dir="ltr"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <InputField
                        label="סיסמה"
                        type="password"
                        autoComplete="current-password"
                        dir="ltr"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && <FormAlert>{error}</FormAlert>}

                    <Button type="submit" {...primaryButton} h="52px" w="full" mt={2}>
                        התחברות
                    </Button>
                </Flex>
            </form>
        </AuthLayout>
    );
}

export default LoginPage;
