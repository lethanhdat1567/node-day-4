import taskModel from "../models/task.model.js";
import paginationService from "./pagination.service.js";

class TaskService {
    model = taskModel;

    constructor() {
        paginationService.apply(this);
    }
}

export default new TaskService();
