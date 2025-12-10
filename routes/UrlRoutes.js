import express from 'express';
import { createUrl, getAllUrls, getInfiniteUrls, getOriginalUrl } from '../controllers/url.controller.js';
import { validate } from '../middlewares/validate.js';
import { authMiddleWare } from '../middlewares/user.middle.js';
import { validateUrl } from '../validators/url.validator.js';

const UrlRouter = express.Router();

UrlRouter.post('/generate-url', authMiddleWare,validate(validateUrl), createUrl);
UrlRouter.get('/urls', authMiddleWare,validate(validateUrl), getAllUrls);
UrlRouter.get('/urls-infinite', authMiddleWare,validate(validateUrl), getInfiniteUrls);

UrlRouter.get('/:shortCode', getOriginalUrl);

export default UrlRouter;