const getErrorMessage = (error: unknown): string => {
  if (typeof error === 'string' && error.trim().length > 0) return error;

  if (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof error.message === 'string'
  )
    return error.message;

  return 'Something went wrong';
};

export { getErrorMessage };
