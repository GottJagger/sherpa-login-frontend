import { ACTIVEERRORLOGIN } from "../types";

const initialState = {
    errorType: ''
};

const errorLoginReducer = (state = initialState, action: any) => {
    switch (action.type) {
        case ACTIVEERRORLOGIN: {
            return {
                ...state,
                errorType: action.value
            }
        }
        default:
            return state;
    }
};

export default errorLoginReducer;