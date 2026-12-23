/* Global Imports */
import type { FC } from 'react';

/* Application Imports */
// import * as UI from '@/components';
import * as Hooks from '@/hooks';

/* Local Imports */
// import { useLogic } from './useLogic.hook';
import './TemplateName.style.css';

export interface TemplateNameProps {
}

type FormInputs = {
   example: string
   exampleRequired: string
 }

const TemplateName: FC<TemplateNameProps> = () => {

   // const { ... } = useLogic();

   /**
    * This is an example of how to use react-hook-form in your component.
    * Replace or remove as needed.
    * @see https://react-hook-form.com/get-started
    */
   const {
      register,
      handleSubmit,
      formState: { errors },
   } = Hooks.useForm<FormInputs>();

   const onSubmit = (data: FormInputs) => {
      console.log(data);
   }
   return (
      <div className="TemplateName card shadow-sm" data-testid="TemplateName">
         <div className="card-header fw-semibold">TemplateName Component</div>

         {/* Similar to the example above, you can add more fields as needed or remove completely */}
         <form className="card-body" onSubmit={handleSubmit(onSubmit)}>

            {/* register your input into the hook by invoking the "register" function */}
            <input className="form-control mb-3" defaultValue="test" {...register("example")} />

            {/* include validation with required or other standard HTML validation rules */}
            <input className={`form-control ${errors.exampleRequired ? 'is-invalid' : ''}`} {...register("exampleRequired", { required: true })} />

            {/* errors will return when field validation fails  */}
            {errors.exampleRequired && <div className="invalid-feedback">This field is required</div>}

            <button type="submit" className="btn btn-primary mt-3">Submit</button>
         </form>
      </div>
   )
};

export default TemplateName;
