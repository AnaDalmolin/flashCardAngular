import { IOptions } from "./i-options.interface";

export interface IQuestion {
    id: number;
    title: string;
    question: string;
    options: IOptions[];
}