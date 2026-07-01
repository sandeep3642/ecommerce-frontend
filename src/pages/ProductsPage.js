import React, { useState, useEffect } from 'react';
import { Container, Box, Grid, Card, CardMedia, CardContent, Typography, Button } from '@mui/material';
import { getAllProducts } from '../utils/api';

const ProductsPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const response = await getAllProducts();
                setProducts(response.data.products);
            } catch (error) {
                console.error('Error fetching products:', error);
            }
            setLoading(false);
        };

        fetchProducts();
    }, []);

    return (
        <Container maxWidth="lg">
            <Box sx={{ py: 4 }}>
                <Typography variant="h3" component="h1" gutterBottom>
                    All Products
                </Typography>

                {loading ? (
                    <Typography>Loading...</Typography>
                ) : (
                    <Grid container spacing={3}>
                        {products.map((product) => (
                            <Grid item xs={12} sm={6} md={4} lg={3} key={product._id}>
                                <Card>
                                    <CardMedia
                                        component="img"
                                        height="200"
                                        image={product.images[0]?.url || 'https://via.placeholder.com/200'}
                                        alt={product.name}
                                    />
                                    <CardContent>
                                        <Typography variant="h6" noWrap>
                                            {product.name}
                                        </Typography>
                                        <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                                            {product.description.substring(0, 50)}...
                                        </Typography>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <Typography variant="h6" color="error">
                                                ₹{product.price}
                                            </Typography>
                                            <Button variant="contained" color="primary" size="small">
                                                View
                                            </Button>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                )}
            </Box>
        </Container>
    );
};

export default ProductsPage;
