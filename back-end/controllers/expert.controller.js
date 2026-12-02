const Expert = require('../models/expert.model');
const Animal = require('../models/animal.model');
const {
    validationResult
} = require('express-validator');
const ExpertMessages = require('../messages/expert.messages');

function checkAnimalsExist(ids, callback) {
    if (!ids || ids.length === 0) return callback(null, true);
    Animal.countDocuments({
        _id: {
            $in: ids
        }
    }, (error, count) => {
        if (error) return callback(error);
        callback(null, count === ids.length);
    });
}

exports.get = (req, res) => {
    Expert.find({}).populate('animals', 'name').exec((error, experts) => {
        if (error) return res.status(ExpertMessages.error.e1.http).send(ExpertMessages.error.e1);
        const message = {
            ...ExpertMessages.success.s2,
            body: experts
        };
        return res.status(message.http).send(message);
    });
}

exports.getOne = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Expert.findOne({
        _id: req.params.id
    }).populate('animals', 'name').exec((error, expert) => {
        if (error) return res.status(ExpertMessages.error.e1.http).send(ExpertMessages.error.e1);
        if (!expert) return res.status(ExpertMessages.error.e0.http).send(ExpertMessages.error.e0);
        const message = {
            ...ExpertMessages.success.s2,
            body: expert
        };
        return res.status(message.http).send(message);
    });
}

exports.create = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    checkAnimalsExist(req.body.animals, (error, exist) => {
        if (error) return res.status(ExpertMessages.error.e1.http).send(ExpertMessages.error.e1);
        if (!exist) return res.status(ExpertMessages.error.e2.http).send(ExpertMessages.error.e2);

        new Expert({
            name: req.body.name,
            email: req.body.email,
            specialty: req.body.specialty,
            photo: req.body.photo,
            bio: req.body.bio,
            animals: req.body.animals
        }).save((error, expert) => {
            if (error) return res.status(ExpertMessages.error.e1.http).send(ExpertMessages.error.e1);
            const message = {
                ...ExpertMessages.success.s0,
                body: expert
            };
            return res.header('location', '/experts/' + expert._id).status(message.http).send(message);
        });
    });
}

exports.update = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    checkAnimalsExist(req.body.animals, (error, exist) => {
        if (error) return res.status(ExpertMessages.error.e1.http).send(ExpertMessages.error.e1);
        if (!exist) return res.status(ExpertMessages.error.e2.http).send(ExpertMessages.error.e2);

        Expert.findById(req.params.id, (error, expert) => {
            if (error) return res.status(ExpertMessages.error.e1.http).send(ExpertMessages.error.e1);
            if (!expert) return res.status(ExpertMessages.error.e0.http).send(ExpertMessages.error.e0);

            expert.name = req.body.name;
            expert.email = req.body.email;
            expert.specialty = req.body.specialty;
            expert.photo = req.body.photo;
            expert.bio = req.body.bio;
            expert.animals = req.body.animals || [];

            expert.save((error, updated) => {
                if (error) return res.status(ExpertMessages.error.e1.http).send(ExpertMessages.error.e1);
                const message = {
                    ...ExpertMessages.success.s1,
                    body: updated
                };
                return res.status(message.http).send(message);
            });
        });
    });
}

exports.patch = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    const fields = ['name', 'email', 'specialty', 'photo', 'bio', 'animals'];
    const changes = {};
    fields.forEach((field) => {
        if (req.body[field] !== undefined) changes[field] = req.body[field];
    });

    checkAnimalsExist(changes.animals, (error, exist) => {
        if (error) return res.status(ExpertMessages.error.e1.http).send(ExpertMessages.error.e1);
        if (!exist) return res.status(ExpertMessages.error.e2.http).send(ExpertMessages.error.e2);

        Expert.findById(req.params.id, (error, expert) => {
            if (error) return res.status(ExpertMessages.error.e1.http).send(ExpertMessages.error.e1);
            if (!expert) return res.status(ExpertMessages.error.e0.http).send(ExpertMessages.error.e0);

            expert.set(changes);

            expert.save((error, updated) => {
                if (error) return res.status(ExpertMessages.error.e1.http).send(ExpertMessages.error.e1);
                const message = {
                    ...ExpertMessages.success.s1,
                    body: updated
                };
                return res.status(message.http).send(message);
            });
        });
    });
}

exports.delete = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Expert.deleteOne({
        _id: req.params.id
    }, (error, result) => {
        if (error) return res.status(ExpertMessages.error.e1.http).send(ExpertMessages.error.e1);
        if (result.deletedCount <= 0) return res.status(ExpertMessages.error.e0.http).send(ExpertMessages.error.e0);
        return res.status(ExpertMessages.success.s3.http).send(ExpertMessages.success.s3);
    });
}

exports.activate = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Expert.updateOne({
        _id: req.params.id
    }, {
        $set: {
            active: true
        }
    }, (error, result) => {
        if (error) return res.status(ExpertMessages.error.e1.http).send(ExpertMessages.error.e1);
        if (result.n <= 0) return res.status(ExpertMessages.error.e0.http).send(ExpertMessages.error.e0);
        return res.status(ExpertMessages.success.s6.http).send(ExpertMessages.success.s6);
    });
}

exports.deactivate = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Expert.updateOne({
        _id: req.params.id
    }, {
        $set: {
            active: false
        }
    }, (error, result) => {
        if (error) return res.status(ExpertMessages.error.e1.http).send(ExpertMessages.error.e1);
        if (result.n <= 0) return res.status(ExpertMessages.error.e0.http).send(ExpertMessages.error.e0);
        return res.status(ExpertMessages.success.s4.http).send(ExpertMessages.success.s4);
    });
}