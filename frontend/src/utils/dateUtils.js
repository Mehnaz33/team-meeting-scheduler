export const formatDate = (dateString) => {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString("en-US", options);
};

export const formatTime = (timeString) => {
  const [hours, minutes] = timeString.split(":");
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
};

export const isPastMeeting = (dateString) => {
  const meetingDate = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return meetingDate < today;
};

export const isTodayMeeting = (dateString) => {
  const meetingDate = new Date(dateString);
  const today = new Date();
  return (
    meetingDate.getDate() === today.getDate() &&
    meetingDate.getMonth() === today.getMonth() &&
    meetingDate.getFullYear() === today.getFullYear()
  );
};
