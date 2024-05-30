// reducers/authReducer.ts

const initialState = {
    user: null,
    isAuthenticated: false
};

const authReducer = (state = initialState, action: any) => {
    switch (action.type) {
        case 'LOGIN_SUCCESS':
            return {
                ...state,
                user: action.payload,
                isAuthenticated: true
            };
        case 'LOGOUT':
            return {
                ...state,
                user: null,
                isAuthenticated: false
            };
        default:
            return state;   
    }
};

export default authReducer;
