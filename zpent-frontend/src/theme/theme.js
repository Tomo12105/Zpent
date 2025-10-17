import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#001F54', // Navy blue from your logo
            light: '#1a3d7a',
            dark: '#00152e',
        },
        secondary: {
            main: '#40E0D0', // Turquoise from your logo
            light: '#6fe8db',
            dark: '#2db3a6',
        },
        background: {
            default: '#F5F7FA',
            paper: '#FFFFFF',
        },
        text: {
            primary: '#2C3E50',
            secondary: '#7F8C8D',
        },
        success: {
            main: '#27AE60',
        },
        warning: {
            main: '#F39C12',
        },
        error: {
            main: '#E74C3C',
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontWeight: 700,
            fontSize: '2.5rem',
        },
        h2: {
            fontWeight: 600,
            fontSize: '2rem',
        },
        h3: {
            fontWeight: 600,
            fontSize: '1.75rem',
        },
        button: {
            textTransform: 'none', // Keep button text normal case (not ALL CAPS)
            fontWeight: 600,
        },
    },
    shape: {
        borderRadius: 12, // Rounded corners for modern look
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    padding: '10px 24px',
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                },
            },
        },
    },
});

export default theme;
