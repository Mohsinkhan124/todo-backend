import todoModel from "../model/todomodel.js";

const createTodo = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title) {
            return res.status(400).json({
                success: false,
                message: 'Title is required'
            });
        }

        const todo = await todoModel.create({
            title,
            description: description || "",
        })

        res.status(200).json({
            success: true,
            message: "Todo is created....",
            data: todo
        })
    } catch (error) {
        res.status(500).json({
            message: error.message,
            status: false,
        });
    }
}

export default createTodo;