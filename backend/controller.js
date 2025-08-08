import { Data } from "./Module.js"




// Add data Api

export const AddData = async (req, res) => {
    try {
        const { title, description } = req.body

        if (!title || !description) {
            return res.status(400).json({ message: "Title and Description are required." });

        }

        const newTask = new Data({ title, description });
        await newTask.save();

        res.status(201).json({
            message: "Task created successfully",
            task: newTask,
        });
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
}


// get all the 

export const getData = async (req, res) => {
    try {
        const allData = await Data.find();
        res.status(201).json({
            message: "Task created successfully",
            tasks: allData,
        });
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "field to get all the data", error: error.message })
    }
}

// delete single task Api

export const DeleteData =async (req,res) =>{
    try {
            const deletedTask = await Data.findByIdAndDelete(req.params.id);
            if(!deletedTask){
                res.status(400).json({
                    message:"no data found"
                })
            }
            res.status(200).json({
                message:"task delete successfully",
                task:deletedTask

            })
    } catch (error) {
        res.status(500).json({
            message:"field to delete the data",
            error:error.message
        })
    }



}



// edit data 

export const EditData = async (req, res) => {
    try {
        const { title, description } = req.body;

        const updatedTask = await Data.findByIdAndUpdate( req.params.id,
            { title, description },  
            { new: true }           
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: "No task found to update"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task: updatedTask
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update the task",
            error: error.message
        });
    }
};

