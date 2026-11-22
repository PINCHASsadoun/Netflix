import { Box, Collapse, Typography } from '@mui/material';


export const QA = ({ question, answer, isOpen, onSelect }) => {

    return (
        <Box>
            <Box
                onClick={onSelect}

                sx={{
                    bgcolor: 'rgb(45, 45, 45)',
                    padding: '2%',
                    marginBottom: '0.25%',
                    cursor: 'pointer',

                    '&:hover': {
                        bgcolor: 'rgb(65, 65, 65)',
                    },
                }}
            >
                <Typography
                    sx={{
                        fontSize: '1.5vw',
                        fontWeight: 'bold',
                    }}
                >
                    {question}
                </Typography>
            </Box>

            <Collapse
                in={isOpen}
            >
                <Box
                    sx={{
                        bgcolor: 'rgb(45, 45, 45)',
                        padding: '2%'
                    }}
                >
                    <Typography>
                        {answer}
                    </Typography>
                </Box>
            </Collapse>
        </Box>
    );
};