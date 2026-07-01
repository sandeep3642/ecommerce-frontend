import React from 'react';
import { Container, Box, Typography } from '@mui/material';

const ProductDetailsPage = () => {
    return (
        <Container maxWidth="lg">
            <Box sx={{ py: 4 }}>
                <Typography variant="h3">Product Details</Typography>
            </Box>
        </Container>
    );
};

export default ProductDetailsPage;
