const validateLoginform = (values) => {
    const errors = {};

    if (!values.username) {
        errors.username = "Username is required";
    }

    if (!values.password) {  // ✅ Aquí corregimos el error
        errors.password = "Password is required";
    }

    return errors;
};
export default validateLoginform;
