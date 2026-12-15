import { FormSing } from "@/features/auth/components/sing_in/FormSing"
import { HeaderSing } from "@/features/auth/components/sing_in/HeaderSing"

export const SingInPage=()=>{
    return <>
      <div className="w-full max-w-[420px] z-10 flex flex-col gap-6">
        <HeaderSing/>
        <FormSing/>
      </div>
    </> 
   
}
