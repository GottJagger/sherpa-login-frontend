import { legacy_createStore as createStore, combineReducers } from "redux";
import conexApiReducer from "../reducers/manejoDatosReducer";
import menusReducer from "../reducers/menusReducer";
import authReducer from '../reducers/authReducer';

const reducer = combineReducers({
    conexionesApi: conexApiReducer,
    menus: menusReducer,
    auth: authReducer,
});

const store = createStore(reducer);
export default store;
