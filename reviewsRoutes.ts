import { Router } from 'express';
import ReviewsController from '../controllers/reviewsController';

const router = Router();
const reviewsController = new ReviewsController();

export function setRoutes(app) {
    app.use('/api/reviews', router);
    router.get('/', reviewsController.getReviews.bind(reviewsController));
    router.post('/', reviewsController.addReview.bind(reviewsController));
    router.get('/filter', reviewsController.filterReviews.bind(reviewsController));
}