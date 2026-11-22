import { Box, Typography } from '@mui/material';
import {MailSender} from './MailSender';


export const TitleHolder = () => {

    return (
        <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: '10%'
        }}>
            <Typography sx={{
                fontSize: '3.5vw',
                fontWeight: 'bold',
            }}>
                Unlimited movies, TV<br />shows, and more
            </Typography>

            <Typography>
                Starts at ₪32.90. Cancel anytime.
            </Typography>
            <MailSender />
        </Box>
    );
};

