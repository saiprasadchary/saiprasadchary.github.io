import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createTheme, CssBaseline, ThemeProvider } from '@mui/material';
import { colors } from '@utilities';
import App from './App.jsx';
import './styles.css';

const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: { main: colors.accent },
        secondary: { main: colors.accentStrong },
        background: {
            default: colors.background,
            paper: colors.surfaceStrong,
        },
        text: {
            primary: colors.textPrimary,
            secondary: colors.textSecondary,
        },
    },
    typography: {
        fontFamily: '"Manrope", Arial, sans-serif',
        h1: {
            fontFamily: '"Space Grotesk", "Manrope", sans-serif',
        },
        h2: {
            fontFamily: '"Space Grotesk", "Manrope", sans-serif',
        },
        h3: {
            fontFamily: '"Space Grotesk", "Manrope", sans-serif',
        },
        h4: {
            fontFamily: '"Space Grotesk", "Manrope", sans-serif',
        },
        h5: {
            fontFamily: '"Space Grotesk", "Manrope", sans-serif',
        },
    },
    shape: {
        borderRadius: 18,
    },
    components: {
        MuiButton: {
            defaultProps: {
                disableElevation: true,
            },
            styleOverrides: {
                root: {
                    borderRadius: 999,
                    paddingInline: '1.2rem',
                    paddingBlock: '0.8rem',
                    textTransform: 'none',
                    fontWeight: 700,
                },
                contained: {
                    background: colors.gradient,
                    color: colors.background,
                },
                outlined: {
                    borderColor: colors.borderStrong,
                    color: colors.textPrimary,
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: 999,
                    fontWeight: 600,
                },
            },
        },
        MuiCssBaseline: {
            styleOverrides: {
                html: {
                    scrollBehavior: 'smooth',
                },
                body: {
                    fontFamily: '"Manrope", Arial, sans-serif',
                },
            },
        },
    },
});

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <App />
        </ThemeProvider>
    </StrictMode>,
);
