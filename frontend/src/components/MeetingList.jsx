import React from "react";
import { formatDate, formatTime, isPastMeeting } from "../utils/dateUtils";

export default function MeetingList({ meetings, onEdit, onDelete, isAdmin }) {
  const upcomingMeetings = meetings.filter(
    (m) => m.status !== "Cancelled" && !isPastMeeting(m.date)
  );
  const pastMeetings = meetings.filter((m) => isPastMeeting(m.date));
  const cancelledMeetings = meetings.filter((m) => m.status === "Cancelled");

  const MeetingCard = ({ meeting }) => (
    <div
      className={`card ${
        meeting.status === "Cancelled"
          ? "bg-gray-100 opacity-75"
          : isPastMeeting(meeting.date)
          ? "bg-blue-50"
          : "bg-white"
      }`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800">{meeting.title}</h3>
          <p className="text-sm text-gray-600 mt-1">{meeting.description}</p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            meeting.status === "Scheduled"
              ? "bg-green-100 text-green-800"
              : meeting.status === "Rescheduled"
              ? "bg-yellow-100 text-yellow-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {meeting.status}
        </span>
      </div>

      <div className="space-y-2 text-sm text-gray-700 mb-4">
        <p>
          <strong>Date:</strong> {formatDate(meeting.date)}
        </p>
        <p>
          <strong>Time:</strong> {meeting.time}
        </p>
        <p>
  <strong>Location:</strong> {meeting.location || "Not specified"}
</p>
        <p>
          <strong>Participants:</strong> {meeting.participants.join(", ")}
        </p>
        <p>
          <strong>Created by:</strong> {meeting.createdBy?.name || "Unknown"}
        </p>
      </div>

      {isAdmin && (
        <div className="flex gap-2 pt-4 border-t">
          <button
            onClick={() => onEdit(meeting)}
            className="btn btn-primary flex-1"
          >
            Edit
          </button>
          <button
            onClick={() => {
              if (
                confirm(
                  "Are you sure you want to delete this meeting?"
                )
              ) {
                onDelete(meeting._id);
              }
            }}
            className="btn btn-danger flex-1"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-8">
      {upcomingMeetings.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            📅 Upcoming Meetings
          </h2>
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {upcomingMeetings.map((meeting) => (
              <MeetingCard key={meeting._id} meeting={meeting} />
            ))}
          </div>
        </section>
      )}

      {pastMeetings.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            📋 Past Meetings
          </h2>
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {pastMeetings.map((meeting) => (
              <MeetingCard key={meeting._id} meeting={meeting} />
            ))}
          </div>
        </section>
      )}

      {cancelledMeetings.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            ❌ Cancelled Meetings
          </h2>
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {cancelledMeetings.map((meeting) => (
              <MeetingCard key={meeting._id} meeting={meeting} />
            ))}
          </div>
        </section>
      )}

      {meetings.length === 0 && (
        <div className="text-center py-12">
          <p className="text-2xl text-gray-500">No meetings scheduled yet</p>
          <p className="text-gray-400 mt-2">
            {isAdmin
              ? "Click 'New Meeting' to create your first meeting"
              : "Check back later for upcoming meetings"}
          </p>
        </div>
      )}
    </div>
  );
}
