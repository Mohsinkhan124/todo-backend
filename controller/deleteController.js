import todoModel from "../model/todomodel.js";

const DltTodo = async (req, res) => {
    try {
        const {id} = req.params;

        const dlttodo = await todoModel.findByIdAndDelete(id);

        // Check karo todo exist karta hai ya nahi
        if (!dlttodo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Todo deleted successfully",
            data: dlttodo  // ← YAHAN "dlttodo" USE KARO, "todo" NAHI
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
            status: false,
        });
    }
}

export default DltTodo;