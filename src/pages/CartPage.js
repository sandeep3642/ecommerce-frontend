import React from 'react';
import { Container, Box, Typography } from '@mui/material';

const CartPage = () => {
    return (
        <Container maxWidth="lg">
            <Box sx={{ py: 4 }}>
                <Typography variant="h3">Shopping Cart</Typography>
            </Box>
        </Container>
    );
};

export default CartPage;
