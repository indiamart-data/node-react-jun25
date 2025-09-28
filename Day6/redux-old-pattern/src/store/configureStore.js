// // 1. Basic Configuration
// import { createStore } from "redux";
// import rootReducer from "../reducers/rootReducer";

// export default function configureStore(preloadedState) {
//     return createStore(
//         rootReducer,
//         preloadedState
//     );
// }

// 2. Thunk Middleware with Redux Devtools Configuration
import { createStore, applyMiddleware } from "redux";
import thunk from 'redux-thunk';
import { composeWithDevTools } from 'redux-devtools-extension';

import rootReducer from "../reducers/rootReducer";

export default function configureStore(preloadedState) {
    return createStore(
        rootReducer,
        preloadedState,
        composeWithDevTools(applyMiddleware(thunk))
    );
}