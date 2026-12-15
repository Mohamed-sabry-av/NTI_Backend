export function validateBody (req,res,next){
    const {name,track}  =req.body;

    if(!name || !track){
        return res.status(400).json({message: "Name and track are required"})
    }

    next()
}
