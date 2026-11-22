import { Box } from '@mui/material';
import {Navbar} from './Navbar';
import {TitleHolder} from './TitleHolder';
import backgroundImage from '../assets/images/NetflixBackground.jpg';



export const UpperSection = () => {

    return (
        <Box
            sx={{
                height: '80vh',
                minHeight: '600px',
                backgroundImage: `url(${backgroundImage})`,
                backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 0.9) 0, rgba(0, 0, 0, 0.4) 60%, rgba(0, 0, 0, 0.9) 100%), url(${backgroundImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <Navbar />
            <TitleHolder />
        </Box >
    );
};

