import { Box, Typography, Button, TextField } from '@mui/material';


export const MailSender = () => {

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                padding: '2%',
            }}
        >
            <Typography
                sx={{
                    marginTop: '2%',
                }}
            >
                Ready to watch? Enter your email to create or restart your membership.
            </Typography>

            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'row',
                }}
            >
                <TextField
                    id="outlined-basic"
                    label="Email address"
                    variant="outlined"

                    autoComplete='off'
                    sx={{
                        width: '30vw',
                        flex: 2,

                        '& .MuiOutlinedInput-notchedOutline': {
                            borderColor: 'rgba(255, 255, 255, 0.5)',
                        },
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: 'rgba(255, 255, 255)',
                        },
                        '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: 'white',
                        },


                        '& .MuiInputLabel-root': {
                            color: 'rgba(255, 255, 255, 0.5)',
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                            color: 'white',
                        },


                        '& .MuiInputBase-input': {
                            color: 'white',
                        },
                    }}
                />

                <Button
                    sx={{
                        flex: 1,
                        '&:hover': {
                            bgcolor: 'rgb(180, 7, 15)',
                        },
                        bgcolor: 'rgb(229, 9, 20)',
                        color: 'white',
                        fontSize: '1vw',
                        fontWeight: 'bold',
                    }}
                >Get Started</Button>
            </Box>
        </Box>
    );
};
