import connection from "../config/database.js";

class Task {
    async findAll(limit = 20, offset = 0, condition = {}) {
        console.log(condition);

        const queryStr = Object.entries(condition)
            .filter(([_, value]) => value !== undefined && value !== null)
            .map(([key, value]) => {
                value = typeof value === "number" ? value : `"${value}"`;
                return `${key}=${value}`;
            })
            .join(" AND ");

        const [rows] = await connection.execute(
            `SELECT * FROM tasks ${
                queryStr ? `WHERE ${queryStr}` : ""
            } ORDER BY created_at DESC LIMIT ${limit} OFFSET ${offset}`
        );
        return rows;
    }

    async findOne(id) {
        const [rows] = await connection.execute(
            "SELECT * FROM tasks WHERE id = ? LIMIT 1",
            [id]
        );

        return rows.length ? rows[0] : null;
    }

    async count() {
        const [[{ count }]] = await connection.execute(
            "SELECT COUNT(*) as count FROM tasks"
        );
        return count;
    }

    async create(taskData) {
        const { title, completed = false } = taskData;

        const [result] = await connection.execute(
            "INSERT INTO tasks (title, completed) VALUES (?, ?)",
            [title, completed]
        );

        return {
            id: result.insertId,
            title,
            completed,
        };
    }

    async update(id, taskData) {
        const fields = [];
        const values = [];

        if (taskData.title !== undefined) {
            fields.push("title = ?");
            values.push(taskData.title);
        }

        if (taskData.completed !== undefined) {
            fields.push("completed = ?");
            values.push(taskData.completed);
        }

        if (!fields.length) return 0;

        values.push(id);

        const [result] = await connection.execute(
            `UPDATE tasks SET ${fields.join(", ")} WHERE id = ?`,
            values
        );

        return result.affectedRows;
    }

    async destroy(id) {
        const [result] = await connection.execute(
            "DELETE FROM tasks WHERE id = ?",
            [id]
        );

        return result.affectedRows;
    }
}

export default new Task();
