import { ACTIVENAVBAR, ACTIVEPREVIEWUSER } from "../types";

const initalState: object = {
    options: false,
    previewUser: false
}

export default function navingBarReducer(state = initalState, action: any) {
    switch (action.type) {
        case ACTIVENAVBAR: {
            return {
                ...state,
                options: action.value
            }
        }
        case ACTIVEPREVIEWUSER: {
            return {
                ...state,
                previewUser: action.value
            }
        }
        default:
            return state;
    }
}