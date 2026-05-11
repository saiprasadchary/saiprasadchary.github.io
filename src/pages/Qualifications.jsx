import { Box, Stack, Typography } from '@mui/material';
import { AnimatedInView, SectionHeading } from '@components';
import { colors } from '@utilities';
import { certifications, education, recognition } from '../data/portfolio.js';

export const Qualifications = () => {
    return (
        <Stack
            component="section"
            id="qualifications"
            className="section-shell"
            spacing={4.4}
            sx={{ py: { xs: 8, md: 10 }, scrollMarginTop: '6rem' }}
        >
            <AnimatedInView
                initialProps={{ opacity: 0, y: 40 }}
                animationProps={{ opacity: 1, y: 0 }}
            >
                <SectionHeading
                    eyebrow="Education and Recognition"
                    title="Academic depth and recognition that support the practical engineering story."
                    body="The portfolio is strongest when enterprise execution is paired with strong fundamentals in AI, systems, databases, and secure software design."
                />
            </AnimatedInView>

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', lg: '1.02fr 0.98fr' },
                    gap: 2.1,
                }}
            >
                <AnimatedInView
                    initialProps={{ opacity: 0, x: -36 }}
                    animationProps={{ opacity: 1, x: 0 }}
                >
                    <Box
                        className="editorial-panel"
                        sx={{ p: { xs: 2.5, md: 2.9 }, borderRadius: '1.8rem' }}
                    >
                        <Stack spacing={2.1}>
                            <Typography
                                variant="overline"
                                className="fine-label"
                                sx={{ fontWeight: 700 }}
                            >
                                Education
                            </Typography>
                            {education.map((item) => (
                                <Box key={item.degree}>
                                    <Typography
                                        variant="h6"
                                        sx={{ color: colors.textPrimary, fontWeight: 700 }}
                                    >
                                        {item.degree}
                                    </Typography>
                                    <Typography
                                        variant="subtitle1"
                                        sx={{ color: colors.accent, fontWeight: 700, mt: 0.4 }}
                                    >
                                        {item.school}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{ color: colors.textSecondary, lineHeight: 1.8, mt: 0.7 }}
                                    >
                                        {item.detail}
                                    </Typography>
                                    {item.coursework.length ? (
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                color: colors.textSecondary,
                                                lineHeight: 1.85,
                                                mt: 1,
                                            }}
                                        >
                                            <Box
                                                component="span"
                                                sx={{
                                                    color: colors.textPrimary,
                                                    fontWeight: 700,
                                                }}
                                            >
                                                Coursework:
                                            </Box>{' '}
                                            {item.coursework.join(' • ')}
                                        </Typography>
                                    ) : null}
                                </Box>
                            ))}
                        </Stack>
                    </Box>
                </AnimatedInView>

                <Stack spacing={2.1}>
                    <AnimatedInView
                        initialProps={{ opacity: 0, x: 36 }}
                        animationProps={{ opacity: 1, x: 0 }}
                    >
                        <Box
                            className="soft-panel"
                            sx={{ p: 2.3, borderRadius: '1.5rem' }}
                        >
                            <Typography
                                variant="overline"
                                className="fine-label"
                                sx={{ fontWeight: 700 }}
                            >
                                Certifications
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{
                                    mt: 1.1,
                                    color: colors.textSecondary,
                                    lineHeight: 1.9,
                                }}
                            >
                                {certifications.join(' • ')}
                            </Typography>
                        </Box>
                    </AnimatedInView>

                    <AnimatedInView
                        initialProps={{ opacity: 0, x: 36 }}
                        animationProps={{ opacity: 1, x: 0 }}
                        transitionProps={{ delay: 0.06 }}
                    >
                        <Box
                            className="soft-panel"
                            sx={{ p: 2.3, borderRadius: '1.5rem' }}
                        >
                            <Typography
                                variant="overline"
                                className="fine-label"
                                sx={{ fontWeight: 700 }}
                            >
                                Recognition
                            </Typography>
                            <Stack component="ul" spacing={1.1} sx={{ m: 0, pl: 2.1, mt: 1.1 }}>
                                {recognition.map((item) => (
                                    <Typography
                                        key={item}
                                        component="li"
                                        variant="body2"
                                        sx={{
                                            color: colors.textSecondary,
                                            lineHeight: 1.8,
                                        }}
                                    >
                                        {item}
                                    </Typography>
                                ))}
                            </Stack>
                        </Box>
                    </AnimatedInView>
                </Stack>
            </Box>
        </Stack>
    );
};
