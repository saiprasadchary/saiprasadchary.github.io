import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import { Box, Button, Chip, Stack, Typography } from '@mui/material';
import { AnimatedInView, SectionHeading } from '@components';
import { colors, openInNewTab } from '@utilities';
import {
    additionalProjects,
    featuredProjects,
    githubShowcaseProjects,
} from '../data/portfolio.js';

const flagshipProjects = featuredProjects.slice(0, 3);
const supportingProjects = featuredProjects.slice(3);

export const Projects = () => {
    return (
        <Stack
            component="section"
            id="projects"
            className="section-shell"
            spacing={4.6}
            sx={{ py: { xs: 8, md: 10 }, scrollMarginTop: '6rem' }}
        >
            <AnimatedInView
                initialProps={{ opacity: 0, y: 40 }}
                animationProps={{ opacity: 1, y: 0 }}
            >
                <SectionHeading
                    eyebrow="Selected Projects"
                    title="The strongest portfolio pieces are the ones that show systems thinking, not just technology usage."
                    body="I’ve prioritized projects that reinforce the same story as my experience: secure platforms, practical AI, operational support, and full-stack ownership."
                />
            </AnimatedInView>

            <Stack spacing={2}>
                {flagshipProjects.map((project, index) => (
                    <AnimatedInView
                        key={project.title}
                        initialProps={{ opacity: 0, y: 30 }}
                        animationProps={{ opacity: 1, y: 0 }}
                        transitionProps={{ delay: index * 0.05 }}
                    >
                        <Box
                            className="editorial-panel"
                            sx={{
                                borderRadius: '1.9rem',
                                overflow: 'hidden',
                            }}
                        >
                            <Box
                                sx={{
                                    display: 'grid',
                                    gridTemplateColumns: { xs: '1fr', lg: '0.82fr 1.18fr' },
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
                                            {project.category}
                                        </Typography>
                                        <Typography
                                            variant="h4"
                                            sx={{
                                                color: colors.textPrimary,
                                                fontWeight: 700,
                                                maxWidth: '14ch',
                                            }}
                                        >
                                            {project.title}
                                        </Typography>
                                        <Typography
                                            variant="body1"
                                            sx={{
                                                color: colors.textPrimary,
                                                lineHeight: 1.85,
                                            }}
                                        >
                                            {project.summary}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                color: colors.textSecondary,
                                                lineHeight: 1.85,
                                            }}
                                        >
                                            {project.detail}
                                        </Typography>
                                    </Stack>
                                </Box>

                                <Stack spacing={1.4} sx={{ p: { xs: 2.2, md: 2.8 } }}>
                                    <Box
                                        className="soft-panel"
                                        sx={{ p: 1.7, borderRadius: '1.25rem' }}
                                    >
                                        <Typography
                                            variant="subtitle2"
                                            sx={{
                                                color: colors.textPrimary,
                                                fontWeight: 700,
                                                mb: 0.55,
                                            }}
                                        >
                                            Why this matters
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                color: colors.textSecondary,
                                                lineHeight: 1.8,
                                            }}
                                        >
                                            {project.spotlight}
                                        </Typography>
                                    </Box>

                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: colors.textSecondary,
                                            lineHeight: 1.85,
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
                                        {project.stack.join(' • ')}
                                    </Typography>

                                    <Stack direction="row" gap={1} flexWrap="wrap">
                                        {project.repoUrl ? (
                                            <Button
                                                href={project.repoUrl}
                                                variant="outlined"
                                                endIcon={<OpenInNewRoundedIcon />}
                                                {...openInNewTab}
                                            >
                                                {project.ctaLabel || 'Open GitHub Repo'}
                                            </Button>
                                        ) : (
                                            <Chip
                                                label="Enterprise / internal project"
                                                variant="outlined"
                                                sx={{
                                                    borderColor: colors.borderStrong,
                                                    color: colors.textSecondary,
                                                }}
                                            />
                                        )}
                                    </Stack>
                                </Stack>
                            </Box>
                        </Box>
                    </AnimatedInView>
                ))}
            </Stack>

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
                    gap: 1.6,
                }}
            >
                {supportingProjects.map((project, index) => (
                    <AnimatedInView
                        key={project.title}
                        initialProps={{ opacity: 0, y: 26 }}
                        animationProps={{ opacity: 1, y: 0 }}
                        transitionProps={{ delay: index * 0.05 }}
                    >
                        <Box
                            className="soft-panel"
                            sx={{
                                p: 2.1,
                                borderRadius: '1.45rem',
                                minHeight: '100%',
                            }}
                        >
                            <Stack spacing={1.2}>
                                <Typography
                                    variant="overline"
                                    className="fine-label"
                                    sx={{ fontWeight: 700 }}
                                >
                                    {project.category}
                                </Typography>
                                <Typography
                                    variant="h6"
                                    sx={{ color: colors.textPrimary, fontWeight: 700 }}
                                >
                                    {project.title}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: colors.textSecondary,
                                        lineHeight: 1.8,
                                    }}
                                >
                                    {project.summary}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: colors.textSecondary,
                                        lineHeight: 1.8,
                                    }}
                                >
                                    {project.stack.join(' • ')}
                                </Typography>
                                {project.repoUrl ? (
                                    <Button
                                        href={project.repoUrl}
                                        variant="outlined"
                                        endIcon={<OpenInNewRoundedIcon />}
                                        sx={{ alignSelf: 'flex-start' }}
                                        {...openInNewTab}
                                    >
                                        Open Repo
                                    </Button>
                                ) : null}
                            </Stack>
                        </Box>
                    </AnimatedInView>
                ))}
            </Box>

            <AnimatedInView
                initialProps={{ opacity: 0, y: 36 }}
                animationProps={{ opacity: 1, y: 0 }}
            >
                <SectionHeading
                    eyebrow="Open Code"
                    title="Public repositories that let reviewers inspect real implementation choices."
                    body="Some of my strongest enterprise work is internal, so these repositories help bridge the gap by showing how I structure projects, think about product scope, and build AI/full-stack systems in public."
                />
            </AnimatedInView>

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
                    gap: 1.6,
                }}
            >
                {githubShowcaseProjects.map((project, index) => (
                    <AnimatedInView
                        key={project.title}
                        initialProps={{ opacity: 0, y: 24 }}
                        animationProps={{ opacity: 1, y: 0 }}
                        transitionProps={{ delay: index * 0.05 }}
                    >
                        <Box
                            className="soft-panel"
                            sx={{
                                p: 2.1,
                                borderRadius: '1.45rem',
                                minHeight: '100%',
                            }}
                        >
                            <Stack spacing={1.2}>
                                <Typography
                                    variant="h6"
                                    sx={{ color: colors.textPrimary, fontWeight: 700 }}
                                >
                                    {project.title}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{ color: colors.accent, fontWeight: 700 }}
                                >
                                    {project.repoName}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: colors.textSecondary,
                                        lineHeight: 1.8,
                                    }}
                                >
                                    {project.summary}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: colors.textSecondary,
                                        lineHeight: 1.8,
                                    }}
                                >
                                    {project.stack.join(' • ')}
                                </Typography>
                                <Button
                                    href={project.repoUrl}
                                    variant="outlined"
                                    endIcon={<OpenInNewRoundedIcon />}
                                    sx={{ alignSelf: 'flex-start' }}
                                    {...openInNewTab}
                                >
                                    Open on GitHub
                                </Button>
                            </Stack>
                        </Box>
                    </AnimatedInView>
                ))}
            </Box>

            <AnimatedInView
                initialProps={{ opacity: 0, y: 30 }}
                animationProps={{ opacity: 1, y: 0 }}
            >
                <Box
                    className="soft-panel"
                    sx={{ p: 2.3, borderRadius: '1.5rem' }}
                >
                    <Typography
                        variant="subtitle1"
                        sx={{ color: colors.textPrimary, fontWeight: 700, mb: 0.8 }}
                    >
                        Additional builds and experiments
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{ color: colors.textSecondary, lineHeight: 1.85 }}
                    >
                        {additionalProjects.join(' • ')}
                    </Typography>
                </Box>
            </AnimatedInView>
        </Stack>
    );
};
