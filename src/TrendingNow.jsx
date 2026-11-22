import { Box, IconButton, Typography } from '@mui/material';
import { Movie } from './Movie';
import { useRef } from 'react';


export const TrendingNow = () => {

    const moviesArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const scrollableMoviesRow = useRef(null)

    const handleScroll = (direction) => {
        if (!scrollableMoviesRow.current) return;

        const scrollAmount = scrollableMoviesRow.current.clientWidth * 0.35;

        if (direction === 'left') {
            scrollableMoviesRow.current.scrollBy({ left: -scrollAmount, behavior: 'smooth'})
        } else if (direction === 'right') {
            scrollableMoviesRow.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
        }
    }

    return (
        <Box
            sx={{
                marginLeft: 'auto',
                marginRight: 'auto',
                display: 'flex',
                position: 'relative',
                alignItems: 'center',
                width: '65%',
            }}>

            <Box

                sx={{
                    display: 'column',
                    alignItems: 'center',
                    overflowX: 'auto',
                    gap: '2%',
                }}>

                <Typography
                    sx={{
                        fontSize: '1.5vw',
                        fontWeight: 'bold',
                        margin: '1vw',
                    }}
                >
                    Trending Now
                </Typography>

                <Box
                    ref={scrollableMoviesRow}
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        overflowX: 'auto',
                        gap: '2%',
                        paddingY: '2vw',

                        '&::-webkit-scrollbar': {
                            display: 'none'
                        },
                    }}
                >
                    {moviesArray.map((movie) => (
                        < Movie
                            key={movie}
                            movieNumber={movie}
                            movieImagePath={`../assets/images/${movie}.webp`}
                        />
                    ))}

                    <IconButton
                        onClick={() => handleScroll('right')}
                        sx={{
                            position: 'absolute',
                            right: 0,
                            color: 'white',
                            borderRadius: '0.5vw',
                            height: '60%',
                            backgroundColor: 'rgba(20, 20, 20, 0.9)',
                            '&:hover': {
                                backgroundColor: 'rgba(20, 20, 20, 0.95)',
                            },
                        }}
                    >
                        {">"}
                    </IconButton>

                    <IconButton
                        onClick={() => handleScroll('left')}
                        sx={{
                            position: 'absolute',
                            color: 'white',
                            borderRadius: '0.5vw',
                            height: '60%',
                            zIndex: '2',

                            backgroundColor: 'rgba(20, 20, 20, 0.9)',
                            '&:hover': {
                                backgroundColor: 'rgba(20, 20, 20, 0.95)',
                            },
                        }}
                    >
                        {"<"}
                    </IconButton>
                </Box>
            </Box>
        </Box>
    );
};
