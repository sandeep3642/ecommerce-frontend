import { createStore, applyMiddleware, combineReducers } from 'redux';
import thunk from 'redux-thunk';
import { composeWithDevTools } from 'redux-devtools-extension';

// Sample reducers - you can expand these
const authReducer = (state = { user: null, isAuthenticated: false }, action) => {
    switch (action.type) {
        case 'LOGIN_SUCCESS':
            return { ...state, user: action.payload, isAuthenticated: true };
        case 'LOGOUT':
            return { user: null, isAuthenticated: false };
        default:
            return state;
    }
};

const productReducer = (state = { products: [], total: 0 }, action) => {
    switch (action.type) {
        case 'GET_PRODUCTS':
            return { ...state, products: action.payload };
        default:
            return state;
    }
};

const rootReducer = combineReducers({
    auth: authReducer,
    products: productReducer,
});

const store = createStore(
    rootReducer,
    composeWithDevTools(applyMiddleware(thunk))
);

export default store;
