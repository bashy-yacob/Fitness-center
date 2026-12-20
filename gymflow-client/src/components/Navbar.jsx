import React from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { Box, Flex, Link, Button, IconButton, Drawer, Stack, CloseButton } from '@chakra-ui/react';
import { LuDumbbell, LuMenu, LuUser, LuLogOut } from 'react-icons/lu';
import { useAuth } from '../hooks/useAuth';
import { primaryButton, outlineButton } from './ui/buttonStyles';

// קישורי התפריט לכל תפקיד
const roleLinks = {
  admin: [
    { to: '/admin/dashboard', label: 'לוח בקרה' },
    { to: '/admin/users', label: 'משתמשים' },
    { to: '/admin/classes', label: 'חוגים' },
    { to: '/admin/packages', label: 'מנויים' },
    { to: '/admin/payments', label: 'תשלומים' },
    { to: '/admin/broadcast-messages', label: 'הודעות' },
  ],
  trainer: [
    { to: '/trainer/dashboard', label: 'לוח בקרה' },
    { to: '/trainer/schedule', label: 'מערכת שעות' },
    { to: '/trainer/classes', label: 'החוגים שלי' },
    { to: '/trainer/messages', label: 'הודעות' },
  ],
  trainee: [
    { to: '/trainee/dashboard', label: 'לוח בקרה' },
    { to: '/trainee/classes', label: 'חוגים' },
    { to: '/trainee/schedule', label: 'המערכת שלי' },
    { to: '/trainee/subscription', label: 'המנוי שלי' },
    { to: '/trainee/messages', label: 'הודעות' },
  ],
};

const guestLinks = [
  { to: '/', label: 'דף הבית' },
  { to: '/#classes', label: 'שיעורים' },
];

const smallButton = { h: '40px', px: 4, fontSize: 'sm' };

function NavLink({ to, label, active, onClick, block = false }) {
  return (
    <Link
      asChild
      px={3}
      py={2}
      borderRadius="10px"
      fontSize={block ? 'md' : 'sm'}
      fontWeight={active ? '700' : '500'}
      color={active ? 'brand.400' : 'gf.soft'}
      bg={active ? 'gf.mint' : 'transparent'}
      display={block ? 'block' : 'inline-flex'}
      textDecoration="none"
      _hover={{ textDecoration: 'none', color: 'gf.text', bg: active ? 'gf.mint' : '#262d2f' }}
      _focusVisible={{ outline: '2px solid', outlineColor: 'brand.400', outlineOffset: '2px' }}
    >
      <RouterLink to={to} onClick={onClick} aria-current={active ? 'page' : undefined}>
        {label}
      </RouterLink>
    </Link>
  );
}

export default function Navbar({ onLogout }) {
  const { isAuthenticated, user } = useAuth();
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const links = isAuthenticated ? roleLinks[user?.user_type] || [] : guestLinks;
  const homePath = isAuthenticated ? links[0]?.to || '/' : '/';
  const isActive = (to) => !to.includes('#') && location.pathname === to;
  const close = () => setIsOpen(false);

  return (
    <Box
      as="header"
      bg="rgba(26, 31, 32, 0.92)"
      backdropFilter="blur(10px)"
      px={{ base: 4, md: 6 }}
      py={3}
      borderBottom="1px solid"
      borderColor="gf.line"
      position="sticky"
      top={0}
      zIndex={1000}
    >
      <Flex h={16} align="center" justify="space-between" maxW="1440px" mx="auto" gap={6}>
        <Link asChild _hover={{ textDecoration: 'none' }} _focusVisible={{ outline: '2px solid', outlineColor: 'brand.400', outlineOffset: '4px', borderRadius: '12px' }}>
          <RouterLink to={homePath} aria-label="GymFlow, לדף הבית">
            <Flex align="center" gap={2}>
              <Flex w="40px" h="40px" borderRadius="12px" bg="brand.500" color="#08210f" align="center" justify="center" fontSize="22px" aria-hidden="true">
                <LuDumbbell />
              </Flex>
              <Box fontSize="22px" fontWeight="800" color="gf.text" dir="ltr">
                Gym<Box as="span" color="brand.500">Flow</Box>
              </Box>
            </Flex>
          </RouterLink>
        </Link>

        {/* תפריט במסך רחב */}
        <Flex as="nav" aria-label="ניווט ראשי" display={{ base: 'none', lg: 'flex' }} align="center" gap={1} flex="1">
          {links.map((link) => (
            <NavLink key={link.to} {...link} active={isActive(link.to)} />
          ))}
        </Flex>

        <Flex display={{ base: 'none', lg: 'flex' }} align="center" gap={2}>
          {isAuthenticated ? (
            <>
              <Button asChild {...outlineButton} {...smallButton} borderColor="gf.line" color="gf.soft" _hover={{ borderColor: 'brand.400', color: 'brand.400', bg: 'transparent' }}>
                <RouterLink to="/profile" aria-current={isActive('/profile') ? 'page' : undefined}>
                  <LuUser aria-hidden="true" />
                  {[user?.first_name, user?.last_name].filter(Boolean).join(' ') || 'פרופיל'}
                </RouterLink>
              </Button>
              <IconButton
                onClick={onLogout}
                aria-label="התנתקות"
                title="התנתקות"
                variant="ghost"
                color="gf.muted"
                borderRadius="10px"
                h="40px"
                minW="40px"
                _hover={{ bg: '#262d2f', color: 'gf.text' }}
              >
                <LuLogOut />
              </IconButton>
            </>
          ) : (
            <>
              <NavLink to="/login" label="התחבר" active={isActive('/login')} />
              <Button asChild {...primaryButton} {...smallButton}>
                <RouterLink to="/register">הרשם</RouterLink>
              </Button>
            </>
          )}
        </Flex>

        {/* כפתור תפריט בטלפון */}
        <IconButton
          display={{ base: 'flex', lg: 'none' }}
          onClick={() => setIsOpen(true)}
          aria-label="פתיחת תפריט"
          bg="gf.mint"
          color="brand.400"
          borderRadius="12px"
          h="44px"
          minW="44px"
          _hover={{ bg: '#24402c' }}
        >
          <LuMenu />
        </IconButton>
      </Flex>

      {/* תפריט נפתח בטלפון */}
      <Drawer.Root open={isOpen} onOpenChange={(e) => setIsOpen(e.open)} placement="end">
        <Drawer.Backdrop bg="rgba(0,0,0,0.6)" />
        <Drawer.Positioner>
          <Drawer.Content bg="dark.card" borderInlineStart="1px solid" borderColor="gf.line" color="gf.text">
            <Drawer.Header borderBottom="1px solid" borderColor="gf.line" display="flex" justifyContent="space-between" alignItems="center">
              <Drawer.Title fontWeight="800" color="gf.text">תפריט</Drawer.Title>
              <Drawer.CloseTrigger asChild position="static">
                <CloseButton aria-label="סגירת התפריט" size="sm" color="gf.muted" _hover={{ bg: '#2f3739', color: 'gf.text' }} />
              </Drawer.CloseTrigger>
            </Drawer.Header>
            <Drawer.Body>
              <Stack as="nav" aria-label="ניווט ראשי" gap={1} mt={2}>
                {links.map((link) => (
                  <NavLink key={link.to} {...link} active={isActive(link.to)} onClick={close} block />
                ))}
                {isAuthenticated && (
                  <NavLink to="/profile" label="פרופיל" active={isActive('/profile')} onClick={close} block />
                )}
              </Stack>
              <Stack gap={3} mt={6} pt={6} borderTop="1px solid" borderColor="gf.line">
                {isAuthenticated ? (
                  <Button {...outlineButton} onClick={() => { onLogout(); close(); }}>
                    <LuLogOut aria-hidden="true" /> התנתק
                  </Button>
                ) : (
                  <>
                    <Button asChild {...outlineButton}>
                      <RouterLink to="/login" onClick={close}>התחבר</RouterLink>
                    </Button>
                    <Button asChild {...primaryButton}>
                      <RouterLink to="/register" onClick={close}>הרשם</RouterLink>
                    </Button>
                  </>
                )}
              </Stack>
            </Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.Root>
    </Box>
  );
}
