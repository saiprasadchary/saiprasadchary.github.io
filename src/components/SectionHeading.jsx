import { Stack, Typography } from '@mui/material';
import { colors } from '@utilities';

export const SectionHeading = ({ eyebrow, title, body, align = 'left' }) => {
    return (
        <Stack
            spacing={1.7}
            maxWidth="46rem"
            textAlign={align}
            alignItems={align === 'center' ? 'center' : 'flex-start'}
        >
            {eyebrow ? (
                <Typography
                    variant="overline"
                    sx={{
                        color: colors.accent,
                        letterSpacing: '0.18em',
                        fontWeight: 700,
                        borderBottom: `1px solid ${colors.border}`,
                        pb: 0.8,
                    }}
                >
                    {eyebrow}
                </Typography>
            ) : null}
            <Typography
                variant="h2"
                sx={{
                    color: colors.textPrimary,
                    fontSize: { xs: '2rem', md: '3rem' },
                    lineHeight: 1.02,
                    fontWeight: 700,
                    letterSpacing: '-0.03em',
                }}
            >
                {title}
            </Typography>
            {body ? (
                <Typography
                    variant="body1"
                    sx={{
                        color: colors.textSecondary,
                        fontSize: { xs: '1rem', md: '1.03rem' },
                        lineHeight: 1.9,
                    }}
                >
                    {body}
                </Typography>
            ) : null}
        </Stack>
    );
};
