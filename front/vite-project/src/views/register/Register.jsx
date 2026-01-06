import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import validateRegisterform from "../../helpers/validate";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate  = useNavigate();
  const handleSubmit=async (formdata)=>{
    try {
      const response=await axios.post('http://localhost:3000/users/register', formdata)
      if (response.status ===200){
        alert("user logged succesfully")
        navigate("/login")
      }else{
        alert("user not logged succesfully")
      }
    } catch (error) {
      console.log(error)

      alert("user not logged succesfully")
    }
      
  }




  return (

  
    <div>
      <h1>Register to x Bank</h1>
      <Formik
        initialValues={{ name:'',email: "",birthdate:'',nDni:'',username:'', password: "" }}
        validate={validateRegisterform}
        onSubmit={(values, {setSubmitting}) => {
          handleSubmit(values)
          setSubmitting(false)
        }}
      >
        {({ isSubmitting }) => (
          <Form>
            <label>name:</label>
            <Field type="text" name="name" />
            <ErrorMessage name="name" component="div" />


            <label>email:</label>
            <Field type="email" name="email" />
            <ErrorMessage name="email" component="div" />

            <label>birthdate:</label>
            <Field type="text" name="birthdate" />
            <ErrorMessage name="birthdate" component="div" />

            <label>nDni:</label>
            <Field type="text" name="nDni" />
            <ErrorMessage name="nDni" component="div" />

            <label>username:</label>
            <Field type="username" name="username" />
            <ErrorMessage name="username" component="div" />

            <label>password:</label>
            <Field type="password" name="password" />
            <ErrorMessage name="password" component="div" />



            <button type="submit" disabled={isSubmitting}>
              Submit
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Register;
