import { Box, Stack, Typography } from '@mui/material';
import { AnimatedInView, SectionHeading } from '@components';
import { colors } from '@utilities';
import { skillGroups } from '../data/portfolio.js';

export const Skills = () => {
    return (
        <Stack
            component="section"
            id="skills"
            className="section-shell"
            spacing={4.4}
            sx={{ py: { xs: 8, md: 10 }, scrollMarginTop: '6rem' }}
        >
            <AnimatedInView
                initialProps={{ opacity: 0, y: 40 }}
                animationProps={{ opacity: 1, y: 0 }}
            >
                <SectionHeading
                    eyebrow="Skills"
                    title="My stack is broad, but the value comes from how I connect these layers in production."
                    body="I’m most effective when the work requires crossing concerns cleanly: UI, APIs, auth, data, deployment, observability, and AI workflows."
                />
            </AnimatedInView>

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        md: 'repeat(2, minmax(0, 1fr))',
                        xl: 'repeat(3, minmax(0, 1fr))',
                    },
                    gap: 1.6,
                }}
            >
                {skillGroups.map((group, index) => (
                    <AnimatedInView
                        key={group.title}
                        initialProps={{ opacity: 0, y: 24 }}
                        animationProps={{ opacity: 1, y: 0 }}
                        transitionProps={{ delay: index * 0.04 }}
                    >
                        <Box
                            className="soft-panel"
                            sx={{
                                p: 2.1,
                                borderRadius: '1.45rem',
                                minHeight: '100%',
                            }}
                        >
                            <Typography
                                variant="subtitle1"
                                sx={{
                                    color: colors.textPrimary,
                                    fontWeight: 700,
                                    mb: 0.85,
                                }}
                            >
                                {group.title}
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{
                                    color: colors.textSecondary,
                                    lineHeight: 1.9,
                                }}
                            >
                                {group.items.join(' • ')}
                            </Typography>
                        </Box>
                    </AnimatedInView>
                ))}
            </Box>
        </Stack>
    );
};
