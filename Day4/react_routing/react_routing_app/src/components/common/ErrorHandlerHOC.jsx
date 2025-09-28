import React, { Component } from 'react';

const ErrorHandlerHOC = function (InputComponent) {
    return class extends Component {
        constructor(props) {
            super(props);
            this.state = { hasError: false };
        }

        render() {
            if (this.state.hasError) {
                var cError = require('../../assets/component-error.png');
                return (
                    <div className="text-center">
                        <img src={cError} alt="Component Loading Error" className="rounded" />
                    </div>
                );
            } else {
                return <InputComponent {...this.state} {...this.props} />
            }
        }

        static getDerivedStateFromError(error) {
            return { hasError: true };
        }
    }
}

export default ErrorHandlerHOC;