import ErrorHandlerHOC from "../common/ErrorHandlerHOC";

const TestComponent = () => {
    throw new Error("Test Component Failed...");
    return (
        <div className='container'>
        </div>
    );
}

export default ErrorHandlerHOC(TestComponent);