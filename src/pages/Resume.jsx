import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import { Box, Button, Stack, Typography } from '@mui/material';
import { AnimatedInView, SectionHeading } from '@components';
import { colors, openInNewTab } from '@utilities';
import { siteConfig } from '../data/portfolio.js';

export const Resume = () => {
    return (
        <Stack
            component="section"
            id="resume"
            className="section-shell"
            spacing={4}
            sx={{ py: { xs: 8, md: 10 }, scrollMarginTop: '6rem' }}
        >
            <AnimatedInView
                initialProps={{ opacity: 0, y: 40 }}
                animationProps={{ opacity: 1, y: 0 }}
            >
                <SectionHeading
                    eyebrow="Resume"
                    title="A direct PDF download is built into the portfolio for recruiters and hiring managers."
                    body="The goal is simple: make it easy to evaluate the portfolio and then move straight into a structured version of the experience when needed."
                />
            </AnimatedInView>

            <AnimatedInView
                initialProps={{ opacity: 0, y: 30 }}
                animationProps={{ opacity: 1, y: 0 }}
            >
                <Box
                    className="editorial-panel"
                    sx={{
                        p: { xs: 2.6, md: 3 },
                        borderRadius: '1.8rem',
                    }}
                >
                    <Stack
                        direction={{ xs: 'column', md: 'row' }}
                        spacing={2.2}
                        justifyContent="space-between"
                        alignItems={{ xs: 'flex-start', md: 'center' }}
                    >
                        <Stack spacing={0.9} maxWidth="36rem">
                            <Typography
                                variant="overline"
                                className="fine-label"
                                sx={{ fontWeight: 700 }}
                            >
                                General Resume
                            </Typography>
                            <Typography
                                variant="h6"
                                sx={{ color: colors.textPrimary, fontWeight: 700 }}
                            >
                                Download the portfolio-linked resume PDF.
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{ color: colors.textSecondary, lineHeight: 1.85 }}
                            >
                                Use this when you want a concise, recruiter-ready summary of
                                enterprise engineering experience, AI/RAG work, and systems
                                depth alongside the portfolio.
                            </Typography>
                        </Stack>
                        <Button
                            href={siteConfig.resumeUrl}
                            startIcon={<DownloadRoundedIcon />}
                            variant="contained"
                            size="large"
                            {...openInNewTab}
                        >
                            Download Resume
                        </Button>
                    </Stack>
                </Box>
            </AnimatedInView>
        </Stack>
    );
};
