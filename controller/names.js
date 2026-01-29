import Names from "../models/Names.js"

const getNames = async(req,res)=>{
  try{
const name = await Names.find();
res.json(name)
  }
  catch(error){
    res.status(500).json({message:error.message})
  }
}

const CreateNames = async(req,res)=>{
  try{
    const fistName = req.params.myName;
    const { lastname} = req.body;
    const name = new Names({fistName,lastname});
    await name.save();
    res.send(name)
  }
  catch(error){
    res.status(500).json({message:error.message})
  }
}

export {getNames,CreateNames}