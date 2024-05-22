import { OBTENERDATOS, VALIDATEDATESAPI } from "../types";

export const GetData = (value: object) => ({ type: OBTENERDATOS, value: value });
export const ValidateAccess = (value:Boolean) => ({ type: VALIDATEDATESAPI, value: value })