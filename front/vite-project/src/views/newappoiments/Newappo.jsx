import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import axios from "axios";
import { useUser } from "../../context/Usercontext";

import validatecreateapp from "../../helpers/validateformturno";

const Newappo = () => {
    const {user}=useUser();
    
    const handleSubmit = async (formdata) => {
        try {
            const response = await axios.post('http://localhost:3000/appoinments/schedule', {
                date:formdata.date,
                time:formdata.time,
                description:formdata.description, 
                userId:user.id
            })
            if (response.status === 200) {
                alert("app crate succesfully")

                
                
                
            } else {
                alert("app not create succesfully")
            }
        } catch (error) {
            console.log(error)

            alert("app not create succesfully")
        }

    }




    return (
        <div>
            <h1>new appoinment</h1>
            <Formik
                initialValues={{
                    date: "",
                    time: "",
                    description: "",

                }}
                validate={validatecreateapp}

                onSubmit={(values, { setSubmitting, actions}) => {
                    handleSubmit(values, actions)

                    setSubmitting(false);
                    
                }}
            >
                {({ isSubmitting, isValid}) => (
                    <Form>
                        <label>date:</label>
                        <Field type="date" name="date" />
                        <ErrorMessage name="date" component="div" />

                        <label>time:</label>
                        <Field type="time" name="time" />
                        <ErrorMessage name="time" component="div" />

                        <label>description:</label>
                        <Field type="text" name="description" />
                        <ErrorMessage name="description" component="div" />



                        <button type="submit" disabled={isSubmitting||!isValid}>
                            create appoinmetns
                        </button>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default Newappo;
