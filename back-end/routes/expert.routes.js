const express = require('express');
const router = express.Router();
const {
    body,
    param
} = require('express-validator');
const ExpertController = require('../controllers/expert.controller');
const AuthController = require('../controllers/auth.controller');

const admin = [AuthController.checkAuth, AuthController.checkAdmin];

const rules = (optional) => {
    const field = (chain) => optional ? chain.optional() : chain;
    return [
        field(body('name')).isString().isLength({
            min: 2
        }),
        field(body('email')).isEmail(),
        field(body('specialty')).isString().isLength({
            min: 2
        }),
        body('photo').optional({ checkFalsy: true }).isURL(),
        body('bio').optional().isString().isLength({
            max: 300
        }),
        body('animals').optional().isArray(),
        body('animals.*').isMongoId()
    ];
};

router.route('/')
    .get(admin, ExpertController.get)
    .post(admin, rules(false), ExpertController.create);

router.route('/deactivate/:id')
    .put(admin, [param('id').isMongoId()], ExpertController.deactivate);

router.route('/activate/:id')
    .put(admin, [param('id').isMongoId()], ExpertController.activate);

router.route('/:id')
    .get(admin, [param('id').isMongoId()], ExpertController.getOne)
    .put(admin, [param('id').isMongoId(), ...rules(false)], ExpertController.update)
    .patch(admin, [param('id').isMongoId(), ...rules(true)], ExpertController.patch)
    .delete(admin, [param('id').isMongoId()], ExpertController.delete);

module.exports = router;