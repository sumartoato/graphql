const {
    GraphQLObjectType,
    GraphQLString,
    GraphQLInt,
    GraphQLList,
    GraphQLSchema
} = require("graphql");

// Dummy Database
const users = [
    {
        id: 1,
        name: "Sumarto",
        email: "sumarto@example.com",
        age: 42
    },
    {
        id: 2,
        name: "Budi",
        email: "budi@example.com",
        age: 30
    }
];

// Type User
const UserType = new GraphQLObjectType({
    name: "User",
    fields: () => ({
        id: { type: GraphQLInt },
        name: { type: GraphQLString },
        email: { type: GraphQLString },
        age: { type: GraphQLInt }
    })
});

// Root Query
const RootQuery = new GraphQLObjectType({
    name: "RootQueryType",
    fields: {

        users: {
            type: new GraphQLList(UserType),
            resolve() {
                return users;
            }
        },

        user: {
            type: UserType,
            args: {
                id: { type: GraphQLInt }
            },
            resolve(parent, args) {
                return users.find(x => x.id === args.id);
            }
        }
    }
});

module.exports = new GraphQLSchema({
    query: RootQuery
});