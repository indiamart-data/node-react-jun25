import React, { Component } from 'react';
import { connect } from 'react-redux';

import * as productActions from '../../actions/productActions';

import LoaderAnimation from '../../components/common/LoaderAnimation';
import DataTable from '../../components/common/DataTable';

class ProductsContainer extends Component {
    render() {
        return (
            <>
            {
                this.props.flag?
                    <>
                        <DataTable items={this.props.products}>
                            <h3>Products Data</h3>
                        </DataTable>
                    </>
                    : <LoaderAnimation />
            }
            </>
        );
    }

    componentDidMount() {
        this.props.loadProducts();
    }
}

function mapStateToProps(state, ownProps) {
    return {
        products: state.productReducer.products,
        status: state.productReducer.status,
        flag: state.productReducer.flag
    };
}

function mapDispatchToProps(dispatch) {
    return {
        loadProducts: (by) => { dispatch(productActions.loadProducts()); },
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(ProductsContainer);