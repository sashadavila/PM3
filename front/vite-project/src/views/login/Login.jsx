import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";

import axios from "axios";
import validateLoginform from "../../helpers/validateloginform";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/Usercontext";

const Login = () => {
    const{setuser}=useUser();
    const navigate  = useNavigate();
    const handleSubmit = async (values) => {
        try {
            const response = await axios.post(
                "http://localhost:3000/users/login",values);
                
            if (response.status === 200) {
                alert("user logged succesfully");
                setuser(response.data.user)
                navigate("/myappoinments")
            } else {
                alert("user not logged succesfully");
            }
        } catch (error) {
            console.log(error);

            alert("user not logged succesfully");
        }
    };

    return (
        <div>
            <h1>Login to x Bank</h1>
            <Formik
                initialValues={{ username: "", password: "" }}
                validate={validateLoginform}
                onSubmit={(values, { setSubmitting }) => {
                    handleSubmit(values);
                    setSubmitting(false);
                }}
            >
                {({ isSubmitting }) => (
                    <Form>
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

export default Login;
