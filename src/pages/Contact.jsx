import EastRoundedIcon from '@mui/icons-material/EastRounded';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { Box, Button, Stack, Typography } from '@mui/material';
import { AnimatedInView, SectionHeading } from '@components';
import { colors, openInNewTab } from '@utilities';
import { siteConfig } from '../data/portfolio.js';

const contactMethods = [
    {
        label: siteConfig.email,
        href: `mailto:${siteConfig.email}`,
        icon: <EmailRoundedIcon />,
    },
    {
        label: 'LinkedIn Profile',
        href: siteConfig.linkedin,
        icon: <LinkedInIcon />,
        external: true,
    },
    {
        label: 'GitHub Profile',
        href: siteConfig.github,
        icon: <GitHubIcon />,
        external: true,
    },
];

export const Contact = () => {
    return (
        <Stack
            component="section"
            id="contact"
            className="section-shell"
            spacing={4.2}
            sx={{ py: { xs: 8, md: 10 }, scrollMarginTop: '6rem' }}
        >
            <AnimatedInView
                initialProps={{ opacity: 0, y: 40 }}
                animationProps={{ opacity: 1, y: 0 }}
            >
                <SectionHeading
                    eyebrow="Contact"
                    title="Looking for teams building reliable products, modern platforms, or practical AI applications."
                    body="If you need an engineer who can work across secure frontend, backend, deployment, authentication, and production support layers, I’d be glad to connect."
                />
            </AnimatedInView>

            <AnimatedInView
                initialProps={{ opacity: 0, y: 30 }}
                animationProps={{ opacity: 1, y: 0 }}
            >
                <Box
                    className="editorial-panel"
                    sx={{
                        p: { xs: 2.6, md: 3.2 },
                        borderRadius: '2rem',
                    }}
                >
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', lg: '0.95fr 1.05fr' },
                            gap: 2.2,
                            alignItems: 'stretch',
                        }}
                    >
                        <Box
                            className="soft-panel"
                            sx={{
                                p: 2.3,
                                borderRadius: '1.45rem',
                                display: 'flex',
                            }}
                        >
                            <Stack spacing={2} justifyContent="space-between">
                                <Stack spacing={1.2}>
                                    <Typography
                                        variant="overline"
                                        className="fine-label"
                                        sx={{ fontWeight: 700 }}
                                    >
                                        Best Aligned Opportunities
                                    </Typography>
                                    <Typography
                                        variant="h4"
                                        sx={{
                                            color: colors.textPrimary,
                                            fontWeight: 700,
                                            maxWidth: '16ch',
                                        }}
                                    >
                                        Software, backend, platform, and applied AI engineering roles.
                                    </Typography>
                                    <Typography
                                        variant="body1"
                                        sx={{
                                            color: colors.textSecondary,
                                            lineHeight: 1.9,
                                        }}
                                    >
                                        My strongest fit is where teams need more than feature
                                        implementation alone: modernized access, reliable
                                        delivery, better troubleshooting, and AI that solves
                                        real workflow problems.
                                    </Typography>
                                </Stack>
                                <Button
                                    href={`mailto:${siteConfig.email}?subject=Engineering Opportunity`}
                                    variant="contained"
                                    size="large"
                                    startIcon={<EmailRoundedIcon />}
                                    sx={{ alignSelf: 'flex-start' }}
                                >
                                    Start a Conversation
                                </Button>
                            </Stack>
                        </Box>

                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, minmax(0, 1fr))' },
                                gap: 1.2,
                            }}
                        >
                            {contactMethods.map((item) => (
                                <Button
                                    key={item.label}
                                    href={item.href}
                                    variant="outlined"
                                    endIcon={<EastRoundedIcon />}
                                    sx={{
                                        p: 2,
                                        minHeight: '100%',
                                        borderRadius: '1.35rem',
                                        alignItems: 'flex-start',
                                        justifyContent: 'space-between',
                                        textAlign: 'left',
                                        flexDirection: 'column',
                                        gap: 1.3,
                                        color: colors.textPrimary,
                                        borderColor: colors.borderStrong,
                                    }}
                                    {...(item.external ? openInNewTab : {})}
                                >
                                    <Box sx={{ color: colors.accent }}>{item.icon}</Box>
                                    <Typography
                                        variant="subtitle1"
                                        sx={{
                                            width: '100%',
                                            color: colors.textPrimary,
                                            fontWeight: 700,
                                            wordBreak: 'break-word',
                                        }}
                                    >
                                        {item.label}
                                    </Typography>
                                </Button>
                            ))}
                        </Box>
                    </Box>
                </Box>
            </AnimatedInView>
        </Stack>
    );
};
