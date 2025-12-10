import planModel from "../models/plan.model.js";

export const createPlan = async(req, res) =>{
    try{
        const {name, maxLinks, features} = req.body;
        const plan = new planModel({
            name: name,
            maxLinks: maxLinks,
            features: features,
        });

        await plan.save();

        return res.status(201).json({message: "Plan Created Successfully", plan: plan});
    }
    catch(e){
        console.log(`${e.message}`);
        return res.status(500).json({message: "Internal Server Error"});
    }
}

export const getAllPlans = async(req, res) =>{
    try{
        const plans = await planModel.find();

        if(!plans){
            return res.status(404).json({message: "no plans found"});
        }

        return res.status(200).json({plans: plans});
    }
    catch(e){
        console.log(`${e.message}`);
        return res.status(500).json({message: "Internal Server Error"});
    }
}