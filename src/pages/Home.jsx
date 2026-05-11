import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { Box, Button, Chip, Stack, Typography } from '@mui/material';
import { AnimatedInView } from '@components';
import { colors, openInNewTab } from '@utilities';
import { siteConfig } from '../data/portfolio.js';

const briefPoints = [
    {
        title: 'Identity modernization',
        detail: 'Okta OIDC, secure sessions, role-based routing, and legacy-to-modern integration.',
    },
    {
        title: 'Operational AI systems',
        detail: 'RAG tooling, contract intelligence, grounded answers, and workflow-oriented AI assistants.',
    },
    {
        title: 'Production reliability',
        detail: 'Latency tuning, observability, incident response, CI/CD, and distributed troubleshooting.',
    },
];

export const Home = () => {
    return (
        <Stack
            component="section"
            id="home"
            className="section-shell"
            spacing={5}
            sx={{
                minHeight: 'calc(100vh - 5rem)',
                pt: { xs: 6, md: 8 },
                pb: { xs: 8, md: 10 },
                scrollMarginTop: '6rem',
            }}
        >
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', lg: '1.02fr 0.98fr' },
                    gap: { xs: 3.8, lg: 4 },
                    alignItems: 'start',
                }}
            >
                <AnimatedInView
                    initialProps={{ opacity: 0, y: 40 }}
                    animationProps={{ opacity: 1, y: 0 }}
                >
                    <Stack spacing={4.2}>
                        <Stack spacing={2.2}>
                            <Typography
                                variant="overline"
                                className="fine-label"
                                sx={{ fontWeight: 700 }}
                            >
                                Portfolio / Systems Brief
                            </Typography>
                            <Typography
                                variant="h1"
                                sx={{
                                    maxWidth: '11ch',
                                    fontSize: { xs: '2.75rem', sm: '3rem', md: '5.1rem' },
                                    lineHeight: 0.93,
                                    letterSpacing: '-0.05em',
                                    fontWeight: 800,
                                    color: colors.textPrimary,
                                }}
                            >
                                Engineering secure enterprise software for{' '}
                                <span className="gradient-text">
                                    operations-heavy teams
                                </span>
                                .
                            </Typography>
                            <Typography
                                variant="body1"
                                sx={{
                                    maxWidth: '42rem',
                                    color: colors.textSecondary,
                                    fontSize: { xs: '1rem', md: '1.08rem' },
                                    lineHeight: 1.9,
                                }}
                            >
                                {siteConfig.heroDescription}
                            </Typography>
                        </Stack>

                        <Box
                            className="editorial-panel"
                            sx={{
                                p: { xs: 2.1, md: 2.4 },
                                borderRadius: '1.6rem',
                            }}
                        >
                            <Stack
                                direction={{ xs: 'column', md: 'row' }}
                                justifyContent="space-between"
                                spacing={1.5}
                                alignItems={{ xs: 'flex-start', md: 'center' }}
                            >
                                <Stack spacing={0.45}>
                                    <Typography
                                        variant="overline"
                                        sx={{
                                            color: colors.accent,
                                            letterSpacing: '0.16em',
                                            fontWeight: 700,
                                        }}
                                    >
                                        Current Brief
                                    </Typography>
                                    <Typography
                                        variant="subtitle1"
                                        sx={{
                                            color: colors.textPrimary,
                                            fontWeight: 700,
                                        }}
                                    >
                                        FedEx • Full Stack Developer II • Airline operations systems
                                    </Typography>
                                </Stack>
                                <Chip
                                    label="Open to full-stack, backend, platform, and applied AI roles"
                                    sx={{
                                        width: { xs: '100%', md: 'auto' },
                                        maxWidth: '100%',
                                        height: 'auto',
                                        color: colors.textPrimary,
                                        backgroundColor: 'rgba(125, 211, 252, 0.08)',
                                        border: `1px solid ${colors.border}`,
                                        '& .MuiChip-label': {
                                            display: 'block',
                                            whiteSpace: 'normal',
                                            py: 0.7,
                                        },
                                    }}
                                />
                            </Stack>
                        </Box>

                        <Stack
                            direction={{ xs: 'column', sm: 'row' }}
                            spacing={1.5}
                            flexWrap="wrap"
                        >
                            <Button
                                href="#projects"
                                endIcon={<ArrowOutwardIcon />}
                                variant="contained"
                                size="large"
                            >
                                View Projects
                            </Button>
                            <Button
                                href={siteConfig.resumeUrl}
                                startIcon={<DownloadRoundedIcon />}
                                variant="outlined"
                                size="large"
                                {...openInNewTab}
                            >
                                Download Resume
                            </Button>
                            <Button
                                href="#contact"
                                startIcon={<EmailRoundedIcon />}
                                variant="text"
                                size="large"
                            >
                                Contact Me
                            </Button>
                        </Stack>

                        <Stack
                            direction={{ xs: 'column', md: 'row' }}
                            gap={1.6}
                            alignItems={{ xs: 'flex-start', md: 'stretch' }}
                        >
                            <Box
                                className="soft-panel"
                                sx={{
                                    flex: 1.1,
                                    p: 2.1,
                                    borderRadius: '1.45rem',
                                }}
                            >
                                <Typography
                                    variant="overline"
                                    className="fine-label"
                                    sx={{ fontWeight: 700 }}
                                >
                                    Where I Create Value
                                </Typography>
                                <Stack spacing={1.25} sx={{ mt: 1.2 }}>
                                    {siteConfig.jobSignals.map((item) => (
                                        <Box key={item.title}>
                                            <Typography
                                                variant="subtitle2"
                                                sx={{
                                                    color: colors.textPrimary,
                                                    fontWeight: 700,
                                                    mb: 0.35,
                                                }}
                                            >
                                                {item.title}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    color: colors.textSecondary,
                                                    lineHeight: 1.8,
                                                }}
                                            >
                                                {item.detail}
                                            </Typography>
                                        </Box>
                                    ))}
                                </Stack>
                            </Box>

                            <Box
                                className="soft-panel"
                                sx={{
                                    flex: 0.9,
                                    p: 2.1,
                                    borderRadius: '1.45rem',
                                }}
                            >
                                <Typography
                                    variant="overline"
                                    className="fine-label"
                                    sx={{ fontWeight: 700 }}
                                >
                                    Best Fit Roles
                                </Typography>
                                <Typography
                                    variant="body1"
                                    sx={{
                                        mt: 1.2,
                                        color: colors.textPrimary,
                                        lineHeight: 1.9,
                                        fontWeight: 600,
                                    }}
                                >
                                    {siteConfig.roleTargets.join(' • ')}
                                </Typography>
                                <Stack direction="row" spacing={1.3} sx={{ mt: 2.1 }}>
                                    <Button
                                        href={siteConfig.github}
                                        startIcon={<GitHubIcon />}
                                        variant="text"
                                        sx={{ color: colors.textPrimary, px: 0 }}
                                        {...openInNewTab}
                                    >
                                        GitHub
                                    </Button>
                                    <Button
                                        href={siteConfig.linkedin}
                                        startIcon={<LinkedInIcon />}
                                        variant="text"
                                        sx={{ color: colors.textPrimary, px: 0 }}
                                        {...openInNewTab}
                                    >
                                        LinkedIn
                                    </Button>
                                </Stack>
                            </Box>
                        </Stack>
                    </Stack>
                </AnimatedInView>

                <AnimatedInView
                    initialProps={{ opacity: 0, scale: 0.96, y: 50 }}
                    animationProps={{ opacity: 1, scale: 1, y: 0 }}
                >
                    <Stack spacing={2}>
                        <Box
                            className="editorial-panel"
                            sx={{
                                borderRadius: '2rem',
                                overflow: 'hidden',
                            }}
                        >
                            <Box
                                component="img"
                                src={siteConfig.heroPortrait}
                                alt="Sai Prasad Komuroju"
                                sx={{
                                    width: '100%',
                                    height: { xs: 360, sm: 390, md: 455 },
                                    backgroundColor: '#060b12',
                                    objectFit: 'cover',
                                    objectPosition: { xs: 'center 20%', sm: 'center 18%', md: 'center 18%' },
                                    filter:
                                        'grayscale(1) brightness(1.16) contrast(1.12) saturate(0.92)',
                                }}
                            />
                            <Stack
                                spacing={2}
                                sx={{
                                    p: { xs: 2.1, md: 2.4 },
                                    borderTop: `1px solid ${colors.border}`,
                                }}
                            >
                                <Stack
                                    direction={{ xs: 'column', sm: 'row' }}
                                    justifyContent="space-between"
                                    spacing={1.3}
                                >
                                    <Stack spacing={0.55}>
                                        <Typography
                                            variant="overline"
                                            className="fine-label"
                                            sx={{ fontWeight: 700 }}
                                        >
                                            Operations Brief
                                        </Typography>
                                        <Typography
                                            variant="h5"
                                            sx={{
                                                color: colors.textPrimary,
                                                fontWeight: 700,
                                                maxWidth: '15ch',
                                            }}
                                        >
                                            Secure systems for operations-heavy domains.
                                        </Typography>
                                    </Stack>
                                    <Chip
                                        label="Flight Ops • Identity • AI"
                                        sx={{
                                            alignSelf: 'flex-start',
                                            color: colors.textPrimary,
                                            backgroundColor: 'rgba(125, 211, 252, 0.08)',
                                            border: `1px solid ${colors.border}`,
                                        }}
                                    />
                                </Stack>

                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: colors.textSecondary,
                                        lineHeight: 1.85,
                                    }}
                                >
                                    I work at the seam between frontend experiences, backend
                                    services, authentication layers, deployment pipelines,
                                    and AI-assisted workflows where operational reliability
                                    matters just as much as feature delivery.
                                </Typography>

                                <Box
                                    sx={{
                                        display: 'grid',
                                        gridTemplateColumns: {
                                            xs: '1fr',
                                            sm: 'repeat(3, minmax(0, 1fr))',
                                        },
                                        gap: 1.2,
                                    }}
                                >
                                    {briefPoints.map((item) => (
                                        <Box
                                            key={item.title}
                                            className="soft-panel"
                                            sx={{
                                                p: 1.5,
                                                borderRadius: '1.15rem',
                                            }}
                                        >
                                            <Typography
                                                variant="subtitle2"
                                                sx={{
                                                    color: colors.textPrimary,
                                                    fontWeight: 700,
                                                    mb: 0.45,
                                                }}
                                            >
                                                {item.title}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    color: colors.textSecondary,
                                                    lineHeight: 1.7,
                                                }}
                                            >
                                                {item.detail}
                                            </Typography>
                                        </Box>
                                    ))}
                                </Box>
                            </Stack>
                        </Box>

                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: {
                                    xs: '1fr',
                                    sm: 'repeat(3, minmax(0, 1fr))',
                                },
                                gap: 1.4,
                            }}
                        >
                            {siteConfig.heroStats.map((item) => (
                                <Box
                                    key={item.label}
                                    className="soft-panel"
                                    sx={{
                                        p: 1.8,
                                        borderRadius: '1.3rem',
                                        minHeight: '100%',
                                    }}
                                >
                                    <Typography
                                        variant="h4"
                                        sx={{
                                            color: colors.textPrimary,
                                            fontWeight: 800,
                                            mb: 0.8,
                                        }}
                                    >
                                        {item.value}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: colors.textSecondary,
                                            lineHeight: 1.75,
                                        }}
                                    >
                                        {item.label}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>
                    </Stack>
                </AnimatedInView>
            </Box>
        </Stack>
    );
};
