import React from 'react';
import { Container, Box, Typography } from '@mui/material';

const HomePage = () => {
    return (
        <Container maxWidth="lg">
            <Box sx={{ py: 5 }}>
                <Typography variant="h2" component="h1" gutterBottom>
                    Welcome to Flipkart
                </Typography>
                <Typography variant="h6" color="textSecondary">
                    Your One Stop Shopping Destination
                </Typography>
            </Box>
        </Container>
    );
};

export default HomePage;
