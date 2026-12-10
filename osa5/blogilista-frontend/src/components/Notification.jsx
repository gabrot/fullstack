const Notification = ({ message }) => {
  if (!message) return null;
  return <p role={message.error ? 'alert' : 'status'}>{message.text}</p>;
};

export default Notification;
