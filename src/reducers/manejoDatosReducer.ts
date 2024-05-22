import { useNavigate } from "react-router-dom";
import { OBTENERDATOS, VALIDATEDATESAPI } from "../types"
import { ValidateAccess } from "../actions/actionsApi";

const initialState: object = {
    dataPerson: {},
    validateAccess: false
}
export default function manejoDatosReducer(state = initialState, action: any) {
    switch (action.type) {
        case OBTENERDATOS: {
            return {
                ...state,
                dataPerson: action.value
            }
        }

        case VALIDATEDATESAPI: {
            return {
                ...state,
                validateAccess: action.value
            }
        }

        default: {
            return state
        }
    }
}