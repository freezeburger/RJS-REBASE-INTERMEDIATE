import { axios } from "@/vendors/axios";
import type { AxiosResponse } from "axios";
import * as Generics from "../types/generic.types";



export abstract class CrudAbstract<T extends Generics.WithUniqueId>{

    abstract API:string;

    protected http = axios;

    create(item: Omit<T, "id">): Promise<T> {
        return this.http.post<T>(this.API, item).then((res: AxiosResponse<T>) => res.data);
    }

    read(): Promise<T[]>;
    read(id: Generics.UniqueId): Promise<T | null>;
    read(id?: Generics.UniqueId): Promise<T | T[] | null>{
        if(!id) return this.http.get<T[]>(this.API).then( (res:AxiosResponse<T[]>) => res.data);
        return this.http.get<T>(`${this.API}/${id}`).then((res: AxiosResponse<T>) => res.data);
    }

    update(target: T, update: Partial<Omit<T, "id">>): Promise<T> {
        return this.http.put<T>(`${this.API}/${target.id}`, update).then((res: AxiosResponse<T>) => res.data);
    }

    delete(target: T): Promise<T> {
        return this.http.delete<T>(`${this.API}/${target.id}`).then((res: AxiosResponse<T>) => res.data);
    }

    

}