const Sponsor = require('../models/sponsor.model');
const Animal = require('../models/animal.model');
const {
    validationResult
} = require('express-validator');
const SponsorMessages = require('../messages/sponsor.messages');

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
    Sponsor.find({}).populate('animals', 'name').exec((error, sponsors) => {
        if (error) return res.status(SponsorMessages.error.e1.http).send(SponsorMessages.error.e1);
        const message = {
            ...SponsorMessages.success.s2,
            body: sponsors
        };
        return res.status(message.http).send(message);
    });
}

exports.getOne = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(400).send(errors);

    Sponsor.findOne({
        _id: req.params.id
    }).populate('animals', 'name').exec((error, sponsor) => {
        if (error) return res.status(SponsorMessages.error.e1.http).send(SponsorMessages.error.e1);
        if (!sponsor) return res.status(SponsorMessages.error.e0.http).send(SponsorMessages.error.e0);
        const message = {
            ...SponsorMessages.success.s2,
            body: sponsor
        };
        return res.status(message.http).send(message);
    });
}

exports.create = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(400).send(errors);

    checkAnimalsExist(req.body.animals, (error, exist) => {
        if (error) return res.status(SponsorMessages.error.e1.http).send(SponsorMessages.error.e1);
        if (!exist) return res.status(SponsorMessages.error.e2.http).send(SponsorMessages.error.e2);

        new Sponsor({
            name: req.body.name,
            website: req.body.website,
            logo: req.body.logo,
            description: req.body.description,
            animals: req.body.animals
        }).save((error, sponsor) => {
            if (error) return res.status(SponsorMessages.error.e1.http).send(SponsorMessages.error.e1);
            const message = {
                ...SponsorMessages.success.s0,
                body: sponsor
            };
            return res.header('location', '/sponsors/' + sponsor._id).status(message.http).send(message);
        });
    });
}

exports.delete = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(400).send(errors);

    Sponsor.deleteOne({
        _id: req.params.id
    }, (error, result) => {
        if (error) return res.status(SponsorMessages.error.e1.http).send(SponsorMessages.error.e1);
        if (result.deletedCount <= 0) return res.status(SponsorMessages.error.e0.http).send(SponsorMessages.error.e0);
        return res.status(SponsorMessages.success.s3.http).send(SponsorMessages.success.s3);
    });
}

exports.activate = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(400).send(errors);

    Sponsor.updateOne({
        _id: req.params.id
    }, {
        $set: {
            active: true
        }
    }, (error, result) => {
        if (error) return res.status(SponsorMessages.error.e1.http).send(SponsorMessages.error.e1);
        if (result.n <= 0) return res.status(SponsorMessages.error.e0.http).send(SponsorMessages.error.e0);
        return res.status(SponsorMessages.success.s6.http).send(SponsorMessages.success.s6);
    });
}

exports.deactivate = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(400).send(errors);

    Sponsor.updateOne({
        _id: req.params.id
    }, {
        $set: {
            active: false
        }
    }, (error, result) => {
        if (error) return res.status(SponsorMessages.error.e1.http).send(SponsorMessages.error.e1);
        if (result.n <= 0) return res.status(SponsorMessages.error.e0.http).send(SponsorMessages.error.e0);
        return res.status(SponsorMessages.success.s4.http).send(SponsorMessages.success.s4);
    });
}


exports.update = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(400).send(errors);

    checkAnimalsExist(req.body.animals, (error, exist) => {
        if (error) return res.status(SponsorMessages.error.e1.http).send(SponsorMessages.error.e1);
        if (!exist) return res.status(SponsorMessages.error.e2.http).send(SponsorMessages.error.e2);

        Sponsor.findById(req.params.id, (error, sponsor) => {
            if (error) return res.status(SponsorMessages.error.e1.http).send(SponsorMessages.error.e1);
            if (!sponsor) return res.status(SponsorMessages.error.e0.http).send(SponsorMessages.error.e0);

            sponsor.name = req.body.name;
            sponsor.website = req.body.website;
            sponsor.logo = req.body.logo;
            sponsor.description = req.body.description;
            sponsor.animals = req.body.animals || [];

            sponsor.save((error, updated) => {
                if (error) return res.status(SponsorMessages.error.e1.http).send(SponsorMessages.error.e1);
                const message = {
                    ...SponsorMessages.success.s1,
                    body: updated
                };
                return res.status(message.http).send(message);
            });
        });
    });
}

exports.patch = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(400).send(errors);

    const fields = ['name', 'website', 'logo', 'description', 'animals'];
    const changes = {};
    fields.forEach((field) => {
        if (req.body[field] !== undefined) changes[field] = req.body[field];
    });

    checkAnimalsExist(changes.animals, (error, exist) => {
        if (error) return res.status(SponsorMessages.error.e1.http).send(SponsorMessages.error.e1);
        if (!exist) return res.status(SponsorMessages.error.e2.http).send(SponsorMessages.error.e2);

        Sponsor.findById(req.params.id, (error, sponsor) => {
            if (error) return res.status(SponsorMessages.error.e1.http).send(SponsorMessages.error.e1);
            if (!sponsor) return res.status(SponsorMessages.error.e0.http).send(SponsorMessages.error.e0);

            sponsor.set(changes);

            sponsor.save((error, updated) => {
                if (error) return res.status(SponsorMessages.error.e1.http).send(SponsorMessages.error.e1);
                const message = {
                    ...SponsorMessages.success.s1,
                    body: updated
                };
                return res.status(message.http).send(message);
            });
        });
    });
}