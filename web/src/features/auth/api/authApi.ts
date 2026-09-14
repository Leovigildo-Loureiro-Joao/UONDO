export const authApi={
    async findById(id:string):Promise<{ data: string; error: string }>{
        return {
            data:"vazio",
            error:"erro"
        }
    }


}