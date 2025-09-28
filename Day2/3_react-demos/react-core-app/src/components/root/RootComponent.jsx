// import React, { Component } from 'react';
// import ComponentOne from '../2_multi-components/ComponentOne';
// import ComponentTwo from '../2_multi-components/ComponentTwo';

import ComponentOne from "../5_css-module/comp-one/ComponentOne";
import ComponentTwo from "../5_css-module/comp-two/ComponentTwo";
import ComponentWithState from "../6_comp-state/ComponentWithState";
import ComponentWithProps from "../7_comp-props/ComponentWithProps";





// class RootComponent extends Component {
//     render() {
//         return (
//             <div className='container'>
//                 <ComponentOne/>
//                 <ComponentTwo />
//             </div>
//         );
//     }
// }

// export default RootComponent;

// import ComponentOne from '../2_multi-components/ComponentOne';
// import ComponentTwo from '../2_multi-components/ComponentTwo';

// import ComponentOne from "../3_inline-css/ComponentOne";
// import ComponentTwo from "../3_inline-css/ComponentTwo";

// import ComponentOne from "../4_external-css/comp-one/ComponentOne";
// import ComponentTwo from "../4_external-css/comp-two/ComponentTwo";


const RootComponent = () => {
    return (
        <div className='container'>
            {/* <ComponentOne />
            <ComponentTwo /> */}

            {/* <ComponentWithState /> */}
            <ComponentWithProps id={1} name={"Manish"} address={{ city: "Pune", state: "MH" }} />
        </div>
    );
}

export default RootComponent;