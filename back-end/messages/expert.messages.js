module.exports = {
    success: {
        s0: {
            code: "ExpertCreated",
            http: 201,
            type: "success"
        },
        s1: {
            code: "ExpertUpdated",
            http: 200,
            type: "success"
        },
        s2: {
            code: "ExpertFound",
            http: 200,
            type: "success"
        },
        s3: {
            code: "ExpertDeleted",
            http: 200,
            type: "success"
        },
        s4: {
            code: "Deactivated",
            http: 200,
            type: "success"
        },
        s6: {
            code: "Activated",
            http: 200,
            type: "success"
        }
    },
    error: {
        e0: {
            code: "ExpertNotFound",
            http: 404,
            type: "error"
        },
        e1: {
            code: "ServerError",
            http: 500,
            type: "error"
        },
        e2: {
            code: "AnimalNotFound",
            http: 404,
            type: "error"
        }
    }
}