const Joi = require('joi')

const categaryValidationSchema = Joi.object({
    name: Joi.string().required()
})

module.exports = categaryValidationSchema;