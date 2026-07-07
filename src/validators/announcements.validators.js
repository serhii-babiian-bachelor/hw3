import { celebrate, Joi, Segments } from 'celebrate';

// Валідація ID в параметрах (для GET/:id, PATCH/:id, DELETE/:id)
export const idParamValidator = celebrate({
  [Segments.PARAMS]: Joi.object().keys({
    id: Joi.number().integer().required()
  })
});

// Валідація query-параметрів для списку GET /announcements
export const listQueryValidator = celebrate({
  [Segments.QUERY]: Joi.object().keys({
    search: Joi.string().allow('').optional(),
    sort: Joi.string().valid('newest', 'oldest').optional(),
    page: Joi.number().integer().min(1).optional()
  })
});

// Валідація тіла для створення POST /announcements
export const createBodyValidator = celebrate({
  [Segments.BODY]: Joi.object().keys({
    title: Joi.string().min(5).max(100).required(),
    description: Joi.string().min(10).required(),
    price: Joi.number().positive().required(),
    category: Joi.string().valid('sale', 'service', 'job', 'other').required(),
    contactInfo: Joi.string().min(5).required()
  })
});

// Валідація тіла для оновлення PATCH /announcements/:id
export const updateBodyValidator = celebrate({
  [Segments.BODY]: Joi.object().keys({
    title: Joi.string().min(5).max(100).optional(),
    description: Joi.string().min(10).optional(),
    price: Joi.number().positive().optional(),
    category: Joi.string().valid('sale', 'service', 'job', 'other').optional(),
    contactInfo: Joi.string().min(5).optional()
  }).min(1) // КРИТИЧНО: порожній {} не пройде валідацію, потрібне хоча б 1 поле
});