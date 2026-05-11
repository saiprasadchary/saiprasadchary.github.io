import { Box, Stack, Typography } from '@mui/material';
import { AnimatedInView, SectionHeading } from '@components';
import { colors } from '@utilities';
import { experiences } from '../data/portfolio.js';

export const Experience = () => {
    return (
        <Stack
            component="section"
            id="experience"
            className="section-shell"
            spacing={4.5}
            sx={{ py: { xs: 8, md: 10 }, scrollMarginTop: '6rem' }}
        >
            <AnimatedInView
                initialProps={{ opacity: 0, y: 40 }}
                animationProps={{ opacity: 1, y: 0 }}
            >
                <SectionHeading
                    eyebrow="Experience"
                    title="I’ve built my career in environments where delivery quality and operational accountability both count."
                    body="That combination is what shaped my engineering style: practical, production-aware, and comfortable across application, platform, and troubleshooting layers."
                />
            </AnimatedInView>

            <Stack spacing={2}>
                {experiences.map((item, index) => (
                    <AnimatedInView
                        key={`${item.company}-${item.role}`}
                        initialProps={{ opacity: 0, y: 34 }}
                        animationProps={{ opacity: 1, y: 0 }}
                        transitionProps={{ delay: index * 0.05 }}
                    >
                        <Box
                            className="editorial-panel"
                            sx={{
                                borderRadius: '1.85rem',
                                overflow: 'hidden',
                            }}
                        >
                            <Box
                                sx={{
                                    display: 'grid',
                                    gridTemplateColumns: { xs: '1fr', lg: '0.78fr 1.22fr' },
                                }}
                            >
                                <Box
                                    sx={{
                                        p: { xs: 2.4, md: 2.8 },
                                        borderRight: {
                                            lg: `1px solid ${colors.border}`,
                                        },
                                        borderBottom: {
                                            xs: `1px solid ${colors.border}`,
                                            lg: 'none',
                                        },
                                    }}
                                >
                                    <Stack spacing={1.1}>
                                        <Typography
                                            variant="overline"
                                            className="fine-label"
                                            sx={{ fontWeight: 700 }}
                                        >
                                            {item.timeline}
                                        </Typography>
                                        <Typography
                                            variant="h5"
                                            sx={{
                                                color: colors.textPrimary,
                                                fontWeight: 700,
                                            }}
                                        >
                                            {item.role}
                                        </Typography>
                                        <Typography
                                            variant="subtitle1"
                                            sx={{
                                                color: colors.accent,
                                                fontWeight: 700,
                                            }}
                                        >
                                            {item.company}
                                        </Typography>
                                        <Typography
                                            variant="body1"
                                            sx={{
                                                color: colors.textPrimary,
                                                fontWeight: 600,
                                            }}
                                        >
                                            {item.domain}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                color: colors.textSecondary,
                                                lineHeight: 1.85,
                                            }}
                                        >
                                            {item.summary}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                color: colors.textSecondary,
                                                lineHeight: 1.8,
                                                pt: 1,
                                            }}
                                        >
                                            <Box
                                                component="span"
                                                sx={{
                                                    color: colors.textPrimary,
                                                    fontWeight: 700,
                                                }}
                                            >
                                                Stack:
                                            </Box>{' '}
                                            {item.stack.join(' • ')}
                                        </Typography>
                                    </Stack>
                                </Box>

                                <Stack spacing={1.2} sx={{ p: { xs: 2.2, md: 2.8 } }}>
                                    {item.highlights.map((highlight, highlightIndex) => (
                                        <Box
                                            key={highlight}
                                            className="soft-panel"
                                            sx={{
                                                p: 1.5,
                                                borderRadius: '1.2rem',
                                            }}
                                        >
                                            <Stack
                                                direction={{ xs: 'column', sm: 'row' }}
                                                spacing={1.4}
                                                alignItems={{ xs: 'flex-start', sm: 'flex-start' }}
                                            >
                                                <Typography
                                                    variant="overline"
                                                    sx={{
                                                        color: colors.accent,
                                                        fontWeight: 700,
                                                        letterSpacing: '0.18em',
                                                        minWidth: '2rem',
                                                    }}
                                                >
                                                    {String(highlightIndex + 1).padStart(2, '0')}
                                                </Typography>
                                                <Typography
                                                    variant="body1"
                                                    sx={{
                                                        color: colors.textSecondary,
                                                        lineHeight: 1.8,
                                                    }}
                                                >
                                                    {highlight}
                                                </Typography>
                                            </Stack>
                                        </Box>
                                    ))}
                                </Stack>
                            </Box>
                        </Box>
                    </AnimatedInView>
                ))}
            </Stack>
        </Stack>
    );
};
