import { Box, Typography } from '@mui/material';


export const Movie = ({ movieNumber, movieImagePath }) => {

    return (
        <Box
            sx={{
                position: 'relative',
                flexShrink: 0,
                cursor: 'pointer',
                transition: 'transform 0.25s ease',

                '&:hover': {
                    transform: 'scale(1.06)',
                },
            }}
        >
            <Typography
                sx={{
                    fontSize: '6vw',
                    WebkitTextStroke: '0.5vw white',
                    fontWeight: 'bold',
                    position: 'absolute',
                    zIndex: '1',
                    top: '30%',
                    right: '70%',
                    color: 'black',
                    paintOrder: 'stroke fill',
                }}
            >
                {movieNumber}
            </Typography>

            <Box
                sx={{
                    borderRadius: '2vw',
                }}
                alt="Netflix" component="img" src={movieImagePath}
            >
            </Box>
        </Box>
    );
};


