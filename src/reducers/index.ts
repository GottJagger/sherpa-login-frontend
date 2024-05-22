import { combineReducers } from "redux";
import conexApiReducer from "./manejoDatosReducer";
import menusReducer from "./menusReducer";

const reducer = combineReducers({
    conexionesApi: conexApiReducer,
    menus: menusReducer
})
export default reducer;