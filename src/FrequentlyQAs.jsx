import { Box, Typography, Collapse } from '@mui/material';
import { QA } from './QA';
import { qaData } from '../assets/qaData';
import { useState } from 'react';


export const FrequentlyQAs = () => {

    const [openQuestionId, setOpenQuestionId] = useState(null);

    const handleSelectedQuestion = (id) => {
        if (openQuestionId === id) {
            setOpenQuestionId(null);
        } else {
            setOpenQuestionId(id);
        }
    };

    return (
        <Box
            sx={{
                marginTop: '15vh',
                marginLeft: 'auto',
                marginRight: 'auto',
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
                    Frequently Asked Questions
                </Typography>

                <Box
                    sx={{
                        display: 'grid',
                        gap: 1,
                    }}
                >
                    {qaData.map((qa) => (
                        < QA
                            key={qa.id}
                            question={qa.question}
                            answer={qa.answer}
                            isOpen={openQuestionId === qa.id}
                            onSelect={() => handleSelectedQuestion(qa.id)}
                        />
                    ))}
                </Box>
            </Box>
        </Box>
    );

};

