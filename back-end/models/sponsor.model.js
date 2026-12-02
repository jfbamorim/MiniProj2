const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const CONFIG = require('../config/config');

const sponsorSchema = new Schema({
    name: {
        type: String,
        required: true,
        minlength: 2
    },
    website: {
        type: String,
        required: true
    },
    logo: String,
    description: {
        type: String,
        maxlength: 300
    },
    animals: [{
        type: Schema.Types.ObjectId,
        ref: CONFIG.mongodb.collections.animal
    }],
    active: {
        type: Boolean,
        default: true
    }
});

module.exports = global.mongoConnection.model(CONFIG.mongodb.collections.sponsor, sponsorSchema);