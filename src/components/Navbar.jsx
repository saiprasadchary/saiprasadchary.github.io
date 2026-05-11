import { useState } from 'react';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import {
    AppBar,
    Box,
    Button,
    Drawer,
    IconButton,
    Stack,
    Toolbar,
    Typography,
} from '@mui/material';
import { colors, openInNewTab } from '@utilities';
import { siteConfig } from '../data/portfolio.js';

const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Impact', href: '#impact' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
];

const linkStyles = {
    color: colors.textSecondary,
    fontWeight: 600,
    textTransform: 'none',
    px: 1.2,
    '&:hover': {
        color: colors.textPrimary,
        backgroundColor: 'transparent',
    },
};

export const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                top: 16,
                background: 'rgba(8, 16, 28, 0.8)',
                border: `1px solid ${colors.border}`,
                borderRadius: '1.15rem',
                backdropFilter: 'blur(18px)',
                boxShadow: colors.shadow,
            }}
        >
            <Toolbar
                disableGutters
                sx={{
                    minHeight: '4.35rem',
                    px: { xs: 2, md: 3 },
                    justifyContent: 'space-between',
                    gap: 2,
                }}
            >
                <Stack component="a" href="#home" direction="row" spacing={1.2}>
                    <Box
                        sx={{
                            width: 40,
                            height: 40,
                            borderRadius: '0.95rem',
                            display: 'grid',
                            placeItems: 'center',
                            background: colors.gradient,
                            color: colors.background,
                            fontWeight: 800,
                        }}
                    >
                        {siteConfig.shortName}
                    </Box>
                    <Stack spacing={0.1}>
                        <Typography
                            variant="subtitle1"
                            sx={{ fontWeight: 700, color: colors.textPrimary }}
                        >
                            {siteConfig.name}
                        </Typography>
                        <Typography
                            variant="caption"
                            sx={{ color: colors.textSecondary, letterSpacing: '0.08em' }}
                        >
                            Enterprise Systems + Applied AI
                        </Typography>
                    </Stack>
                </Stack>

                <Stack
                    direction="row"
                    spacing={0.4}
                    sx={{ display: { xs: 'none', md: 'flex' } }}
                >
                    {navItems.map((item) => (
                        <Button
                            key={item.href}
                            href={item.href}
                            sx={linkStyles}
                        >
                            {item.label}
                        </Button>
                    ))}
                </Stack>

                <Stack direction="row" spacing={1} alignItems="center">
                    <Button
                        href={siteConfig.resumeUrl}
                        startIcon={<DescriptionOutlinedIcon sx={{ fontSize: '1rem' }} />}
                        sx={{
                            display: { xs: 'none', sm: 'inline-flex' },
                            color: colors.textPrimary,
                            borderColor: colors.borderStrong,
                            textTransform: 'none',
                            fontWeight: 700,
                        }}
                        variant="outlined"
                        {...openInNewTab}
                    >
                        Resume
                    </Button>
                    <Button
                        href={siteConfig.github}
                        endIcon={<OpenInNewIcon sx={{ fontSize: '1rem' }} />}
                        sx={{
                            display: { xs: 'none', sm: 'inline-flex' },
                            color: colors.textPrimary,
                            borderColor: colors.borderStrong,
                            textTransform: 'none',
                            fontWeight: 700,
                        }}
                        variant="outlined"
                        {...openInNewTab}
                    >
                        GitHub
                    </Button>
                    <IconButton
                        aria-label="Open navigation menu"
                        onClick={() => setOpen(true)}
                        sx={{
                            display: { xs: 'inline-flex', md: 'none' },
                            color: colors.textPrimary,
                        }}
                    >
                        <MenuIcon />
                    </IconButton>
                </Stack>
            </Toolbar>

            <Drawer
                anchor="right"
                open={open}
                onClose={() => setOpen(false)}
                PaperProps={{
                    sx: {
                        width: '18rem',
                        background: colors.backgroundSoft,
                        borderLeft: `1px solid ${colors.border}`,
                        px: 2.5,
                        py: 3,
                    },
                }}
            >
                <Stack spacing={2.2}>
                    <Typography
                        variant="subtitle2"
                        sx={{ color: colors.textSecondary, letterSpacing: '0.12em' }}
                    >
                        Navigation
                    </Typography>
                    {navItems.map((item) => (
                        <Button
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            sx={{
                                justifyContent: 'flex-start',
                                color: colors.textPrimary,
                                textTransform: 'none',
                                fontWeight: 600,
                                px: 0,
                            }}
                        >
                            {item.label}
                        </Button>
                    ))}
                    <Button
                        href={siteConfig.resumeUrl}
                        variant="outlined"
                        sx={{
                            mt: 1,
                            color: colors.textPrimary,
                            borderColor: colors.borderStrong,
                            textTransform: 'none',
                            justifyContent: 'flex-start',
                        }}
                        {...openInNewTab}
                    >
                        Resume
                    </Button>
                    <Button
                        href={siteConfig.linkedin}
                        variant="outlined"
                        sx={{
                            color: colors.textPrimary,
                            borderColor: colors.borderStrong,
                            textTransform: 'none',
                            justifyContent: 'flex-start',
                        }}
                        {...openInNewTab}
                    >
                        LinkedIn
                    </Button>
                </Stack>
            </Drawer>
        </AppBar>
    );
};
