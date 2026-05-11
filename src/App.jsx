import { Box, Container } from '@mui/material';
import { motion, useScroll, useSpring } from 'framer-motion';
import { colors } from '@utilities';
import { Navbar, Footer } from '@components';
import {
    About,
    Contact,
    Experience,
    Home,
    Impact,
    Projects,
    Qualifications,
    Resume,
    Skills,
} from '@pages';

function App() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    return (
        <Box
            sx={{
                minHeight: '100vh',
                color: colors.textPrimary,
            }}
        >
            <Box
                sx={{
                    position: 'fixed',
                    inset: 0,
                    pointerEvents: 'none',
                    background:
                        'radial-gradient(circle at 12% 18%, rgba(96,165,250,0.12), transparent 20%), radial-gradient(circle at 88% 12%, rgba(34,211,238,0.1), transparent 18%), radial-gradient(circle at 60% 75%, rgba(52,211,153,0.08), transparent 18%)',
                }}
            />
            <Container
                maxWidth="lg"
                sx={{
                    position: 'relative',
                    zIndex: 1,
                    px: { xs: 2, md: 3 },
                    pb: { xs: 5, md: 8 },
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        bottom: 0,
                        left: { xs: 12, md: 24 },
                        width: '1px',
                        background:
                            'linear-gradient(180deg, rgba(125, 211, 252, 0.18), rgba(125, 211, 252, 0.03) 24%, transparent 65%)',
                        pointerEvents: 'none',
                    },
                    '&::after': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        bottom: 0,
                        right: { xs: 12, md: 24 },
                        width: '1px',
                        background:
                            'linear-gradient(180deg, rgba(125, 211, 252, 0.12), rgba(125, 211, 252, 0.02) 18%, transparent 60%)',
                        pointerEvents: 'none',
                    },
                }}
            >
                <motion.div
                    style={{
                        scaleX,
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        margin: '0 auto',
                        height: '.3rem',
                        background: colors.gradient,
                        transformOrigin: '0% 0%',
                        zIndex: 9999,
                    }}
                />

                <Navbar />
                <Home />
                <About />
                <Impact />
                <Experience />
                <Projects />
                <Skills />
                <Qualifications />
                <Resume />
                <Contact />
                <Footer />
            </Container>
        </Box>
    );
}

export default App;
