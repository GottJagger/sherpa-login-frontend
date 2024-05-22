import { ACTIVENAVBAR, ACTIVEPREVIEWUSER } from "../types";

export const ActiveNavBar = (value: boolean) => ({ type: ACTIVENAVBAR, value: value });
export const ActivePreviewUser = (value: boolean) => ({ type: ACTIVEPREVIEWUSER, value: value })