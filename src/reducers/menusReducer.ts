import { ACTIVECONTROLUSER, ACTIVEOPTIONS, ACTIVEOPTIONSUSER } from "../types";

const initalState: object = {
    options: false,
    optionsUser: false,
    controlUser: false
}

export default function navingBarReducer(state = initalState, action: any) {
    switch (action.type) {
        case ACTIVEOPTIONS: {
            return {
                ...state,
                options: action.value
            }
        }
        case ACTIVEOPTIONSUSER: {
            return {
                ...state,
                optionsUser: action.value
            }
        } case ACTIVECONTROLUSER: {
            return {
                ...state,
                controlUser: action.value
            }
        }
        default:
            return state;
    }
}