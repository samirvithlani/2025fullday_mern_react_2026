import React from 'react'
import { useForm } from 'react-hook-form'

export const FormDemo1 = () => {

    const {register,handleSubmit} = useForm()
    //register object function
    //handleSubmit function

    const submitHandler = (data)=>{

        console.log("data",data)
    }

  return (
    <div>
        <h1>FORM DEMO 1</h1>
        <form onSubmit={handleSubmit(submitHandler)}>
            <div>
                <label>NAME:</label>
                <input type='text'{...register("fname")}></input>
            </div>
            <div>
                <label>AGE:</label>
                <input type='text' {...register("age")}></input>
            </div>
            <div>
                <label>GENDER</label>
                <br></br>
                MALE : <input type='radio' value="male" {...register("gender")}></input>
                FEMALE : <input type='radio' value="female" {...register("gender")}></input>
            </div>
            <div>
                <label>SKILLS</label>
                <br></br>
                JS : <input type='checkbox' value="js" {...register("skills")}></input>
                c : <input type='checkbox' value="c" {...register("skills")}></input>
                cpp : <input type='checkbox' value="cpp" {...register("skills")}></input>
            </div>
            <div>
                <input type='submit'></input>
            </div>
        </form>
    </div>
  )
}
