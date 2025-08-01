exports.successResponse = (res, message, data = null, code = 200) => {
  return res.status(code).json({
    code,
    message,
    data
  });
};

exports.errorResponse = (res, message, code = 500, error = null) => {
  return res.status(code).json({
    code,
    message,
    data: error || null
  });
};
