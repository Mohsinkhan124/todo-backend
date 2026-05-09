import todoModel from "../model/todomodel.js";

const updateController = async (req, res) => {
    try {
        const {id} = req.params;
        const {title, description, completed} = req.body;
        
        const todo = await todoModel.findByIdAndUpdate(
            id,
            {title, description, completed},
            {new: true}
        );
        
        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }

        res.status(200).json({
            success: true,
            data: todo
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
            status: false,
        });
    }
}

export default updateController;