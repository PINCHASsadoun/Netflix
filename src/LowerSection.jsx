import { Box } from '@mui/material';
import { TrendingNow } from './TrendingNow';
import { MoreReasons } from './MoreReasons';
import { FrequentlyQAs } from './FrequentlyQAs';
import { MailSender } from './MailSender';


export const LowerSection = () => {

    return (
        <Box
            sx={{
                position: 'relative',
            }}
        >
            <Box component="svg"
                viewBox="0 0 1440 100"
                preserveAspectRatio="none"
                sx={{
                    position: 'relative',
                    marginTop: '-45px',
                    width: '100%',
                    height: '90px',
                    display: 'block',
                }}>

                <path
                    d="M 0,100 L 0,55 Q 720,0 1440,55 L 1440,100 Z"
                    fill="black"
                >
                </path>
                <path
                    d="M 0,55 Q 720,0 1440,55"
                    fill="none"
                    stroke="#e50914"
                    strokeWidth="3"
                >
                </path>
            </Box>

            <Box
                sx={{
                    bgcolor: 'black',
                }}>
                <TrendingNow />
                <MoreReasons />
                <FrequentlyQAs />
                <MailSender />
            </Box>

        </Box>
    );
};
