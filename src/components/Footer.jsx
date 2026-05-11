import { Stack, Typography } from '@mui/material';
import { colors } from '@utilities';

export const Footer = () => {
    return (
        <Stack
            component="footer"
            spacing={1}
            alignItems="center"
            justifyContent="center"
            sx={{
                py: 6,
                mt: 6,
                borderTop: `1px solid ${colors.border}`,
            }}
        >
            <Typography variant="body2" sx={{ color: colors.textSecondary }}>
                Designed as a recruiter-facing engineering portfolio for enterprise systems and applied AI roles.
            </Typography>
            <Typography variant="body2" sx={{ color: colors.textSecondary }}>
                Sai Prasad Komuroju
            </Typography>
        </Stack>
    );
};
