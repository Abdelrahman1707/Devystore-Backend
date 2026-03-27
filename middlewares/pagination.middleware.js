const paginationMiddleware = (model) => {
    return async (req, res, next) => {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skipIndex = (page - 1) * limit;

        const results = {};

        try {
            const total = await model.countDocuments();
            results.total = total;
            results.page = page;
            results.limit = limit;
            results.totalPages = Math.ceil(total / limit);

            results.data = await model.find()
                .sort({ _id: -1 })
                .limit(limit)
                .skip(skipIndex)
                .exec();

            res.paginatedResult = results;
            next();
        } catch (e) {
            res.status(500).json({ message: 'Error occurred while paginating' });
        }
    };
};

module.exports = paginationMiddleware;
