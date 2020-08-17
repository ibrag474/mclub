const permissions = {
    basic: {
        GET: {
            own: ["advert", "profile"],
            any: ["advert", "profile"]
        },

        POST: {
            own: ["advert", "profile"],
            any: []
        },

        PUT: {
            own: ["advert", "profile"],
            any: []
        },

        DELETE: {
            own: ["advert", "profile"],
            any: []
        }
    },

    moderator: {
        GET: {
            own: ["advert", "profile"],
            any: ["advert", "profile"]
        },

        POST: {
            own: ["advert", "profile"],
            any: []
        },

        PUT: {
            own: ["advert", "profile"],
            any: []
        },

        DELETE: {
            own: ["advert", "profile"],
            any: ["advert"]
        }
    }
}

const roles = {
    0: permissions.basic,
    1: permissions.moderator
}

exports.roles = roles