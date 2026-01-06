const validatecreateapp = (values) => {

    const errors = {};

    if (values.data && !isweekday (values.date)) {
        errors.date ="is not a weekday"
    }

    if (values.time  && ! isvalidtime (values.time)) {  
        errors.time = "is not a valid time ";
    }

    return errors;
};
export const isweekday=(datestring)=>{
    const date =new Date(datestring);
    const dayofweek = date.getDay();
    return dayofweek !==5 && dayofweek !==6
}

export const isvalidtime = (timestring)=>{
    const [hour,minutes] = timestring.split(':').map(Number)
    if(hour < 8 || hour>17||(hour ===17 &&minutes>0)){
        return false
    }
    return true
}


export default validatecreateapp;
