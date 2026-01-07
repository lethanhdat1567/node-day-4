import Task from "../models/task.model.js";
import taskService from "../services/task.service.js";

class TaskController {
    async getAll(req, res) {
        try {
            const page = req.query.page || 1;
            const limit = req.query.limit || 20;
            const user_id = req.query.user_id;
            const tasks = await taskService.pagination(page, limit, {
                user_id,
            });
            return res.success(tasks);
        } catch (error) {
            return res.error(500, "Failed to fetch tasks", error);
        }
    }

    async show(req, res) {
        try {
            const { id } = req.params;
            const task = await Task.findOne(id);

            if (!task) {
                return res.error(404, "Task not found");
            }

            return res.success(task);
        } catch (error) {
            return res.error(500, "Failed to fetch task", error);
        }
    }

    async store(req, res) {
        try {
            const task = await Task.create(req.body);
            return res.success(task, 201);
        } catch (error) {
            console.log(error);

            return res.error(500, "Failed to create task", error);
        }
    }

    async update(req, res) {
        try {
            const { id } = req.params;
            const affectedRows = await Task.update(id, req.body);

            if (!affectedRows) {
                return res.error(404, "Task not found or no changes");
            }

            return res.success({ affectedRows });
        } catch (error) {
            return res.error(500, "Failed to update task", error);
        }
    }

    async destroy(req, res) {
        try {
            const { id } = req.params;
            const affectedRows = await Task.destroy(id);

            if (!affectedRows) {
                return res.error(404, "Task not found");
            }

            return res.success({ affectedRows });
        } catch (error) {
            return res.error(500, "Failed to delete task", error);
        }
    }
}

export default new TaskController();
