const express = require('express');
const router = express.Router();
const {
    body,
    param
} = require('express-validator');
const SponsorController = require('../controllers/sponsor.controller');
const AuthController = require('../controllers/auth.controller');

const rules = (optional) => {
    const field = (chain) => optional ? chain.optional() : chain;
    return [
        field(body('name')).isString().isLength({
            min: 2
        }),
        field(body('website')).isURL(),
        body('logo').optional().isURL(),
        body('description').optional().isString().isLength({
            max: 300
        }),
        body('animals').optional().isArray(),
        body('animals.*').isMongoId()
    ];
};

router.route('/')
    .get(AuthController.checkAuth, SponsorController.get)
    .post(AuthController.checkAuth, rules(false), SponsorController.create);

router.route('/deactivate/:id')
    .put(AuthController.checkAuth, [param('id').isMongoId()], SponsorController.deactivate);

router.route('/activate/:id')
    .put(AuthController.checkAuth, [param('id').isMongoId()], SponsorController.activate);

router.route('/:id')
    .get(AuthController.checkAuth, [param('id').isMongoId()], SponsorController.getOne)
    .put(AuthController.checkAuth, [param('id').isMongoId(), ...rules(false)], SponsorController.update)
    .patch(AuthController.checkAuth, [param('id').isMongoId(), ...rules(true)], SponsorController.patch)
    .delete(AuthController.checkAuth, [param('id').isMongoId()], SponsorController.delete);

module.exports = router;