import { ACTIVECONTROLUSER, ACTIVEOPTIONS, ACTIVEOPTIONSUSER } from "../types";

export const ActiveOptions = (value: boolean) => ({ type: ACTIVEOPTIONS, value: value });
export const ActiveOptionsUser = (value: boolean) => ({ type: ACTIVEOPTIONSUSER, value: value });
export const ActiveControlUser = (value: boolean) => ({ type: ACTIVECONTROLUSER, value: value });
