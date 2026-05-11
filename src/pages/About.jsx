import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import CloudQueueRoundedIcon from '@mui/icons-material/CloudQueueRounded';
import HubRoundedIcon from '@mui/icons-material/HubRounded';
import LockPersonRoundedIcon from '@mui/icons-material/LockPersonRounded';
import { Box, Stack, Typography } from '@mui/material';
import { AnimatedInView, SectionHeading } from '@components';
import { colors } from '@utilities';
import { aboutHighlights } from '../data/portfolio.js';

const icons = [
    <BoltRoundedIcon key="enterprise" />,
    <HubRoundedIcon key="ai" />,
    <CloudQueueRoundedIcon key="cloud" />,
    <LockPersonRoundedIcon key="security" />,
];

export const About = () => {
    return (
        <Stack
            component="section"
            id="about"
            className="section-shell"
            spacing={4.8}
            sx={{ py: { xs: 8, md: 10 }, scrollMarginTop: '6rem' }}
        >
            <AnimatedInView
                initialProps={{ opacity: 0, y: 40 }}
                animationProps={{ opacity: 1, y: 0 }}
            >
                <SectionHeading
                    eyebrow="About"
                    title="I work best where product delivery, production reliability, and technical depth all matter at once."
                    body="My profile is strongest in environments where the engineering job stretches beyond writing isolated features: systems must be secure, observable, maintainable, and useful under real operational pressure."
                />
            </AnimatedInView>

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', lg: '1.04fr 0.96fr' },
                    gap: 2.2,
                }}
            >
                <AnimatedInView
                    initialProps={{ opacity: 0, x: -50 }}
                    animationProps={{ opacity: 1, x: 0 }}
                >
                    <Box
                        className="editorial-panel"
                        sx={{ p: { xs: 2.5, md: 3 }, borderRadius: '1.8rem' }}
                    >
                        <Stack spacing={2.2}>
                            <Typography
                                variant="overline"
                                className="fine-label"
                                sx={{ fontWeight: 700 }}
                            >
                                Operating Profile
                            </Typography>
                            <Typography
                                variant="body1"
                                sx={{
                                    color: colors.textSecondary,
                                    lineHeight: 1.95,
                                }}
                            >
                                I earned my M.S. in Computer Science at Georgia State
                                University with a 4.0 GPA, building depth in secure and
                                private AI, advanced machine learning, text processing,
                                database systems, and modern web development. Before FedEx,
                                I worked at Accenture on a commercial auto insurance
                                platform, which gave me a strong foundation in enterprise
                                delivery, releases, debugging, testing, and production
                                accountability.
                            </Typography>
                            <Typography
                                variant="body1"
                                sx={{
                                    color: colors.textSecondary,
                                    lineHeight: 1.95,
                                }}
                            >
                                What makes me especially valuable is range with credibility.
                                I can move from frontend UX and backend APIs into
                                authentication, CI/CD, cloud routing, incident triage, and
                                AI-assisted knowledge systems without losing sight of business
                                impact or maintainability.
                            </Typography>
                            <Box
                                className="soft-panel"
                                sx={{
                                    p: 2,
                                    borderRadius: '1.35rem',
                                }}
                            >
                                <Typography
                                    variant="subtitle1"
                                    sx={{
                                        color: colors.textPrimary,
                                        fontWeight: 700,
                                        mb: 0.8,
                                    }}
                                >
                                    Core engineering story
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: colors.textSecondary,
                                        lineHeight: 1.85,
                                    }}
                                >
                                    I build secure enterprise systems, modernize legacy
                                    workflows, debug production issues across multiple layers,
                                    and create AI/RAG tools that solve operational knowledge
                                    problems rather than demo-only use cases.
                                </Typography>
                            </Box>
                        </Stack>
                    </Box>
                </AnimatedInView>

                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                        gap: 1.6,
                    }}
                >
                    {aboutHighlights.map((item, index) => (
                        <AnimatedInView
                            key={item.title}
                            initialProps={{ opacity: 0, y: 24 }}
                            animationProps={{ opacity: 1, y: 0 }}
                            transitionProps={{ delay: index * 0.06 }}
                        >
                            <Box
                                className="soft-panel"
                                sx={{
                                    p: 2,
                                    borderRadius: '1.35rem',
                                    minHeight: '100%',
                                }}
                            >
                                <Stack spacing={1.2}>
                                    <Box
                                        sx={{
                                            width: 40,
                                            height: 40,
                                            borderRadius: '0.95rem',
                                            display: 'grid',
                                            placeItems: 'center',
                                            background: 'rgba(125, 211, 252, 0.08)',
                                            color: colors.accent,
                                        }}
                                    >
                                        {icons[index]}
                                    </Box>
                                    <Typography
                                        variant="subtitle1"
                                        sx={{
                                            color: colors.textPrimary,
                                            fontWeight: 700,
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
                                        {item.description}
                                    </Typography>
                                </Stack>
                            </Box>
                        </AnimatedInView>
                    ))}
                </Box>
            </Box>
        </Stack>
    );
};
