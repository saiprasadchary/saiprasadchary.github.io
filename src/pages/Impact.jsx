import { Box, Stack, Typography } from '@mui/material';
import { AnimatedInView, SectionHeading } from '@components';
import { colors } from '@utilities';
import { impactMetrics } from '../data/portfolio.js';

export const Impact = () => {
    const [leadMetric, ...supportingMetrics] = impactMetrics;

    return (
        <Stack
            component="section"
            id="impact"
            className="section-shell"
            spacing={4.4}
            sx={{ py: { xs: 8, md: 10 }, scrollMarginTop: '6rem' }}
        >
            <AnimatedInView
                initialProps={{ opacity: 0, y: 40 }}
                animationProps={{ opacity: 1, y: 0 }}
            >
                <SectionHeading
                    eyebrow="Engineering Impact"
                    title="The proof points are strongest where system reliability and user outcomes meet."
                    body="These metrics matter because they reflect work on real enterprise systems: access, performance, releases, troubleshooting, and the ability to improve how teams operate."
                />
            </AnimatedInView>

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', lg: '0.82fr 1.18fr' },
                    gap: 2,
                }}
            >
                <AnimatedInView
                    initialProps={{ opacity: 0, x: -36 }}
                    animationProps={{ opacity: 1, x: 0 }}
                >
                    <Box
                        className="editorial-panel"
                        sx={{
                            p: { xs: 2.6, md: 3.1 },
                            borderRadius: '1.8rem',
                            height: '100%',
                            display: 'flex',
                        }}
                    >
                        <Stack justifyContent="space-between" spacing={2}>
                            <Stack spacing={1.1}>
                                <Typography
                                    variant="overline"
                                    className="fine-label"
                                    sx={{ fontWeight: 700 }}
                                >
                                    Lead Outcome
                                </Typography>
                                <Typography
                                    variant="h2"
                                    sx={{
                                        color: colors.textPrimary,
                                        fontWeight: 800,
                                        fontSize: { xs: '3rem', md: '4.25rem' },
                                    }}
                                >
                                    {leadMetric.value}
                                </Typography>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        color: colors.accent,
                                        fontWeight: 700,
                                    }}
                                >
                                    {leadMetric.label}
                                </Typography>
                            </Stack>
                            <Typography
                                variant="body1"
                                sx={{
                                    color: colors.textSecondary,
                                    lineHeight: 1.9,
                                }}
                            >
                                {leadMetric.detail}
                            </Typography>
                        </Stack>
                    </Box>
                </AnimatedInView>

                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            sm: 'repeat(2, minmax(0, 1fr))',
                            xl: 'repeat(3, minmax(0, 1fr))',
                        },
                        gap: 1.4,
                    }}
                >
                    {supportingMetrics.map((metric, index) => (
                        <AnimatedInView
                            key={metric.label}
                            initialProps={{ opacity: 0, y: 24 }}
                            animationProps={{ opacity: 1, y: 0 }}
                            transitionProps={{ delay: index * 0.05 }}
                        >
                            <Box
                                className="soft-panel"
                                sx={{
                                    p: 1.9,
                                    borderRadius: '1.35rem',
                                    minHeight: '100%',
                                }}
                            >
                                <Stack spacing={0.9}>
                                    <Typography
                                        variant="h4"
                                        sx={{
                                            color: colors.textPrimary,
                                            fontWeight: 800,
                                        }}
                                    >
                                        {metric.value}
                                    </Typography>
                                    <Typography
                                        variant="subtitle2"
                                        sx={{
                                            color: colors.accent,
                                            fontWeight: 700,
                                        }}
                                    >
                                        {metric.label}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: colors.textSecondary,
                                            lineHeight: 1.78,
                                        }}
                                    >
                                        {metric.detail}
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
