
export const validate = (schema) => (req, res, next) =>{
    const options = {
        abortEarly: false,
        allowUnknown: false,
        stripUnknown: true,
    };

    const {error, value } = schema.validate(req.body, options);

    if(error){
        return res.status(400).json({message: "Validation Error", errors: error.details.map((d)=>d.message)});
    }

    req.body = value;

    next();
}