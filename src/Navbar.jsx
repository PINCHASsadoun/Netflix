import { Box } from '@mui/material';
import netflixLogo from '../assets/images/NetflixLogo.webp';


export const Navbar = () => {

    return (
        <Box
            sx={{
                display: 'flex',
                paddingTop: '2vh',
                paddingLeft: '10vw',
            }}
        >
            <Box
                sx={{
                    width: '10vw',
                    minWidth: '100px',
                }}
                alt="Movie image" component="img" src={netflixLogo}
            >
            </Box>
        </Box>
    );
};
