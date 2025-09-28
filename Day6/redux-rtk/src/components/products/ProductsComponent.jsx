import React from 'react';
import DataTable from '../common/DataTable';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../features/products/productSlice';
import { useEffect } from 'react';

const ProductsComponent = () => {
    const dispatch = useDispatch();
    const status = useSelector(state => state.products.status);
    const products = useSelector(state => state.products.items);
    const error = useSelector(state => state.products.error);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchProducts());
        }
    }, [dispatch, status])

    if (error) {
        return (
            <div className="alert alert-danger" role="alert">
                Error: {error}
            </div>
        );
    } else {
        return (
            <div>
                <DataTable items={products}>
                    <h3>Products Data</h3>
                </DataTable>
            </div>
        );
    }
};

export default ProductsComponent;