import { FormSing } from "../../components/sing_in/FormSing"
import { HeaderSing } from "../../components/sing_in/HeaderSing"

export const SingInPage=()=>{
    return <>
      <div className="w-full max-w-[420px] z-10 flex flex-col gap-6">
        <HeaderSing/>
        <FormSing/>
      </div>
    </> 
   
}
