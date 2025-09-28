import React, { Component } from 'react';
import { connect } from 'react-redux';

import CounterComponent from '../../components/counter/CounterComponent';
import * as counterActions from '../../actions/counterActions';
import CounterSiblingComponent from '../../components/counter/CounterSiblingComponent';

class CounterContainer extends Component {
    render() {
        return (
            <>
                <CounterComponent {...this.props} />
                <hr />
                <CounterSiblingComponent {...this.props} />
            </>
        );
    }
}

function mapStateToProps(state, ownProps) {
    return {
        count: state.counterReducer
    }
}

function mapDispatchToProps(dispatch) {
    return {
        inc: (by) => { dispatch(counterActions.incCounter(by)); },
        dec: (by) => { dispatch(counterActions.decCounter(by)); },
        mul: (by) => { dispatch(counterActions.mulCounter(by)); }
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(CounterContainer);

// export default CounterContainer;