function responseFormat(_, res, next) {
    res.success = (data, status = 200, passProps = {}) => {
        return res.status(status).json({
            status: "success",
            data,
            ...passProps,
        });
    };

    res.error = (status, message, error = null) => {
        return res.status(status).json({
            status: "error",
            error,
            message,
        });
    };

    next();
}

export default responseFormat;
