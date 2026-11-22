import { Box, Typography } from '@mui/material';
import { Reason } from './Reason';
import { reasonsData } from '../assets/reasonsData';


export const MoreReasons = () => {
    
    return (
        <Box
            sx={{
                marginLeft: 'auto',
                marginRight: 'auto',
                display: 'flex',
                position: 'relative',
                alignItems: 'center',
                width: '65%',
            }}
        >
            <Box>
                <Typography
                    sx={{
                        fontSize: '1.5vw',
                        fontWeight: 'bold',
                        margin: '1vw',
                    }}
                >
                    More Reasons to Join
                </Typography>

                <Box
                    sx={{
                        display: 'grid',
                        gap: 2,
                        gridTemplateColumns: 'repeat(4, 1fr)',
                    }}
                >
                    {reasonsData.map((reason) => (
                        < Reason
                            key={reason.id}
                            reasonTitle={reason.title}
                            reasonDescription={reason.description}
                            reasonImagePath={`../assets/images/r${reason.id}.png`}
                        />
                    ))}
                </Box>
            </Box>
        </Box>
    );
};