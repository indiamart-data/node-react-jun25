import PropTypesRoot from "../1_prop-types/PropTypesComponent";
import ComponentWithBehavior from "../2_comp-methods/ComponentWithBehavior";
import EventComponent from "../3_synthetic-event-object/EventComponent";
import CounterAssignment from "../4_assignment/CounterAssignment";
import ErrorHandler from "../common/ErrorHandler";
import TestComponent from "./TestComponent";

const RootComponent = () => {
    return (
        <div className='container'>
            <ErrorHandler>
                {/* <PropTypesRoot />
                <TestComponent /> */}
                {/* <ComponentWithBehavior /> */}
                {/* <EventComponent /> */}
                <CounterAssignment />
            </ErrorHandler>
        </div>
    );
}

export default RootComponent;