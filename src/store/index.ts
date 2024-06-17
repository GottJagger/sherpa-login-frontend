import { legacy_createStore as createStore, combineReducers } from "redux";
import conexApiReducer from "../reducers/manejoDatosReducer";
import menusReducer from "../reducers/menusReducer";
import authReducer from '../reducers/authReducer';
import errorLoginReducer from "../reducers/errorLoginReducer";

const reducer = combineReducers({
    conexionesApi: conexApiReducer,
    menus: menusReducer,
    auth: authReducer,
    errorLogin: errorLoginReducer
});

const store = createStore(reducer);
export default store;
