class PaginationService {
    apply(service) {
        if (!service.model) {
            throw Error("Model is required for pagination");
        }

        service.pagination = async (page, limit = 20, condition) => {
            if (limit > 500) limit = 500;
            if (limit < 1) limit = 1;

            const offset = (page - 1) * limit;
            const rows = await service.model.findAll(limit, offset, condition);
            const count = await service.model.count();
            const pagination = {
                current_page: page,
                total: count,
                per_page: limit,
            };

            if (rows.length) {
                pagination.from = offset + 1;
                pagination.to = offset + rows.length;
            }

            return {
                rows,
                pagination,
            };
        };
    }
}

export default new PaginationService();
