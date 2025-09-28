import PropTypesRoot from "../1_prop-types/PropTypesComponent";
import ComponentWithBehavior from "../2_comp-methods/ComponentWithBehavior";
import EventComponent from "../3_synthetic-event-object/EventComponent";
import CounterAssignment from "../4_assignment/CounterAssignment";
import ControlledVsUncontrolledComponent from "../5_controlled-uncontrolled/ControlledVsUncontrolledComponent";
import CalculatorAssignment from "../6_assignment/CalculatorAssignment";
import CrudAssignment from "../6_assignment/Crud_Assignment";
import CounterWithReducer from "../7_context-reducer/CounterWithReducer";
import CounterWithContext from "../8_counter-context/CounterWithContext";
import AjaxComponent from "../9_ajax/AjaxComponent";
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
                {/* <CounterAssignment /> */}
                {/* <ControlledVsUncontrolledComponent /> */}
                {/* <CalculatorAssignment /> */}
                {/* <CrudAssignment /> */}
                {/* <CounterWithReducer /> */}
                {/* <CounterWithContext /> */}
                <AjaxComponent />
            </ErrorHandler>
        </div>
    );
}

export default RootComponent;