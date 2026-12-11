function ErrorMessage({ message }) {
  if (!message) return null;
  return <div className="error-message" role="alert"><strong>Weather update failed</strong><p>{message}</p></div>;
}
export default ErrorMessage;