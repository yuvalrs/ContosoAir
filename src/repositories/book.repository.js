const mongoose = require('mongoose');
const UserInfoModelSchema = require('./book.repository.model');

const UserInfoModel = mongoose.model('UserInfoModel', UserInfoModelSchema);

class BookFlightsRepository {
    constructor(options) {
        let { cosmosdb_name, cosmosdb_key, cosmosdb_url, database_name } = options;
        cosmosdb_url = cosmosdb_url  || `${cosmosdb_name}.documents.azure.com:10255`;
        database_name = database_name  || 'admin';
        const connectionString = `mongodb://${cosmosdb_name}:${encodeURIComponent(cosmosdb_key)}@${cosmosdb_url}/${database_name}?ssl=true&replicaSet=globaldb`;
        mongoose.connect(connectionString, { useNewUrlParser: true });
        mongoose.Promise = global.Promise;
    }
    async getUserInfo(username) {
        const result = await UserInfoModel.findOne({ user: username }).lean().exec();
        return result || { user: username, booked: null, purchased: [] };
    }

    async createOrUpdateUserInfo(userInfo) {
        await UserInfoModel.findOneAndUpdate({ user: userInfo.user }, userInfo, { upsert: true });
    }
}

module.exports = BookFlightsRepository;