import Task from '../Models/moduel.task.js';
export const getDashbordStats=async(req,res)=>{
    try{
const userId=req.userId;
const totalTasks=await Task.countDocuments({user:userId});
const completed=await Task.countDocuments({
    user:userId,
    status:"completed",
});
const pending=await Task.countDocuments({
    user:userId,
    status:"pending",
});

    res.status(200).json({
        success:true,
        data:{
               totalTasks,
        completed,
        pending,
        },
    });

    }
    catch(error){
        res.status(500).json({
            success:false,
            message:error.message,
        })
    }
}