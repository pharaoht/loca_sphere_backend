const CountryCallingCode = require("./countryCode/countryCode.model");
const Nationality = require("./nationality/nationality.model");
const Occupation = require("./occupation/occupation.model");
const UserModel = require("./users.model");

class UserService {

    static get userMapModel(){

        return {
            nationality: Nationality,
            occupation: Occupation,
            countryCode: CountryCallingCode
        }
    }

    static get userFieldsAllowList(){

        return [
            UserModel.Fields.GIVEN_NAME,
            UserModel.Fields.SURNAME,
            UserModel.Fields.SECOND_SURNAME,
        ]
        
    }

    static mapOptionsToModel(optionParam = ''){
   
        if(!Object.hasOwn(UserService.userMapModel, optionParam)) return undefined;

        return UserService.userMapModel[optionParam];
    }

    static userProfileUpdateValidation(reqBody = {}){

        if(
            !reqBody || 
            typeof reqBody !== 'object' || 
            Array.isArray(reqBody) || 
            Object.keys(reqBody).length === 0
        ) return {
            success: false,
            validFields: {},
            rejectedFields: []
        };

        const validFields = {};
        const rejectedFields = [];
        const allowFields = UserService.userFieldsAllowList;

        for(const key of Object.keys(reqBody)){
            if(allowFields.includes(key)){
                validFields[key] = reqBody[key]
            }
            else {
                rejectedFields.push(key)
            }
        }

        return {
            validFields,
            rejectedFields,
            success: Object.keys(validFields).length > 0 //indicates at least 1 valid field
        }

    }
}

module.exports = UserService;