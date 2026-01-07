function exceptionHandler(err, req, res, next) {
    res.error(500, err.message, err);
}

export default exceptionHandler;
