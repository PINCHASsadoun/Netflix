import { Box, Typography } from '@mui/material';


export const Reason = ({reasonTitle, reasonDescription, reasonImagePath }) => {

    return (
        <Box
            sx={{
                width: '100%',
                height: '150%',
                background: 'linear-gradient(150deg, rgb(25, 33, 69), rgb(229, 9, 20, 0.2))',
                borderRadius: '1vw',
                padding: '1vw',
                position: 'relative',
            }}
        >
            <Typography
                sx={{
                    fontSize: '1.25vw',
                    fontWeight: 'bold',
                    marginBottom: '0.5vw'
                }}
            >
                {reasonTitle}
            </Typography>

            <Typography
                sx={{
                    fontSize: '0.75vw',
                }}
            >
                {reasonDescription}
            </Typography>

            <Box
                sx={{
                    position: 'absolute',
                    width: '35%',
                    height: 'auto',
                    top: '60%',
                    left: '60%',
                }}
                alt="Reason" component="img" src={reasonImagePath}
            >
            </Box>
        </Box>
    );
};
