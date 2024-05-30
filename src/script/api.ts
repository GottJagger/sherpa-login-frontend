/*
import { useDispatch, useSelector } from "react-redux";
import { ValidateAccess } from "../actions/actionsApi";

export const peticion = async () => {
    const dispatch = useDispatch();
    const datosInputLogin = useSelector((state: any) => state.conexionesApi.dataPerson);
    const respons = await fetch("https://663589b1415f4e1a5e24bf8e.mockapi.io/pruebas", {
        method: "GET",
        // body: JSON.stringify({
        //     id_cli,
        //     nombre_cli,
        //     dir_cli,
        //     tel_cli,
        //     celular_cli,
        //     correo_cli,
        //     empresa_cli
        // })
    });
    await respons.json().then((e) => {
        e.forEach((element: any) => {
            if (datosInputLogin.role === 'user') {
                if (datosInputLogin.role == element.role && datosInputLogin.name == element.name
                    && datosInputLogin.pass == element.pass) {
                    dispatch(ValidateAccess(true))
                }
            }
            if (datosInputLogin.role === 'company') {
                if (datosInputLogin.role == element.role && datosInputLogin.nit == element.nit
                    && datosInputLogin.name == element.name && datosInputLogin.pass == element.pass) {
                    dispatch(ValidateAccess(true))
                }
            }
        });
    })
}
*/
