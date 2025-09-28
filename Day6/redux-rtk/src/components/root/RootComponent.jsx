import NavigationComponent from "../bs-nav/NavigationComponent";
import { BrowserRouter as Router } from 'react-router-dom';

import ErrorHandler from "../common/ErrorHandler";

const RootComponent = () => {
    return (
        <div className='container'>
            <Router>
                <ErrorHandler>
                    <NavigationComponent />
                </ErrorHandler>
            </Router>
        </div>
    );
}

export default RootComponent;