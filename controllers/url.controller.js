import planModel from "../models/plan.model.js";
import urlModel from "../models/url.model.js";
import userModel from "../models/user.model.js";
import { generateUniqueShortCode } from "../utils/ShortCodeGenerator.js";
import { isReachableUrl } from "../validators/url.check.js";


const getBaseUrl = (req) => {
    return `${req.protocol}://${req.get("host")}`;
};


//helper function to create url and save into database
const CreateAndSaveUrl = async (OriginalUrl, shortCode, owner, isActive = true) => {
    const doc = await urlModel.create({
        originalUrl: OriginalUrl,
        shortCode: shortCode,
        owner: owner,
        isActive: isActive
    });

    return doc;
}

export const createUrl = async (req, res) => {
    try {
        const { originalUrl, customAlias } = req.body;

        const getUserUrlsCount = await urlModel.countDocuments({owner: req.user.sub});
        const maxUrls = await planModel.findOne({name: req.user.plan});

        if(getUserUrlsCount>maxUrls.maxLinks){
            return res.status(400).json({message: "You have reached your url limits"});
        }

        const reachable = await isReachableUrl(originalUrl);

        if (!reachable) {
            return res.status(400).json({ message: "url is not reachable" });
        }

        const user = await userModel.findById(req.user.sub);

        console.log(user);

        if (customAlias && user.plan === 'FREE') {
            return res.status(403).json({ message: "custom alias is only for pro users" });
        }

        if (customAlias) {
            const checkAlias = await urlModel.findOne({ shortCode: customAlias });

            if (checkAlias) {
                return res.status(400).json({ message: "this alias already exist please choose another one" })
            }


            const saveURL = await CreateAndSaveUrl(originalUrl, customAlias, user._id);


            return res.status(201).json({ message: "url saved successfully", newUrl: `${getBaseUrl(req)}/${saveURL.shortCode}` });


        }

        const uniqueShortCode = await generateUniqueShortCode();



        const SaveAndGenerateUrl = await CreateAndSaveUrl(originalUrl, uniqueShortCode, user._id);


        return res.status(201).json({ message: "url saved successfully", newUrl: `${getBaseUrl(req)}/${SaveAndGenerateUrl.shortCode}` });


    }
    catch (e) {
        console.log(`error while generating url: ${e.message}`)
        return res.status(500).json({ message: "Internal Server Error" });
    }
}


export const getOriginalUrl = async (req, res) => {
    try {
        const { shortCode } = req.params;

        console.log(req.params);

        const getUrlInfo = await urlModel.findOne({ shortCode, isActive: true });

        if (!getUrlInfo) {
            return res.status(404).json({ message: "no URL found" });
        }

        res.redirect(getUrlInfo.originalUrl);
    }
    catch (e) {
        console.log(`${e.message}`);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}


export const getAllUrls = async(req, res) => {
    try{
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

        const skip = (page - 1) * limit;

        const totalUrls = await urlModel.countDocuments();
        const totalPages = Math.ceil(totalUrls/limit);

        const urls = await urlModel.find()
        .limit(limit)
        .skip(skip)
        .sort({createdAt: -1});

        return res.json({
            page,
            limit,
            totalUrls,
            totalPages,
            hasNextPage: page < totalPages,
            hasPrevPage: page > 1,
            urls: urls
        });

    }
    catch(e){
        console.log(`${e.message}`);
        return res.status(500).json({message: "Internal Server Error"});
    }
}


//infinite scroll pagination

export const getInfiniteUrls = async(req, res) => {
    try{
        const limit = parseInt(req.query.limit);
        const cursor = req.query.cursor;

        const query = {};

        if(cursor){
            query.createdAt = {$lt: new Date(cursor)};
        }

        const urls = await urlModel.find(query)
            .sort({created: -1})
            .limit(limit + 1);

        const hasMore = urls.length > limit;

        if(hasMore){
            query.pop();
        }

        const nextCursor = urls.length > 0 ? urls[urls.post - 1].createdAt : null;

        return res.status(200).json({
            data: urls,
            nextCursor,
            hasMore,
            limit,
        })
    }
    catch(e){
        console.log(`${e.message}`);
        return res.status(500).json({message: "Internal Server Error"});
    }
}