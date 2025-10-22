import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { meetingsAPI } from "../utils/api";
import { useAuth } from "../context/AuthContext";
import Header from "../components/Header";
import MeetingList from "../components/MeetingList";
import MeetingForm from "../components/MeetingForm";

export default function Dashboard() {
  const { isAdmin, user } = useAuth();
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingMeeting, setEditingMeeting] = useState(null);

  useEffect(() => {
    fetchMeetings();
  }, []);

  const fetchMeetings = async () => {
    try {
      setLoading(true);
      const response = await meetingsAPI.getAll();
      setMeetings(response.data.meetings || []);
    } catch (error) {
      toast.error("Failed to fetch meetings");
    } finally {
      setLoading(false);
    }
  };

  const handleAddMeeting = (meeting) => {
    setMeetings([...meetings, meeting]);
    setShowForm(false);
    toast.success("Meeting created successfully!");
  };

  const handleUpdateMeeting = (updatedMeeting) => {
    setMeetings(
      meetings.map((m) => (m._id === updatedMeeting._id ? updatedMeeting : m))
    );
    setEditingMeeting(null);
    setShowForm(false);
    toast.success("Meeting updated successfully!");
  };

  const handleDeleteMeeting = async (id) => {
    try {
      await meetingsAPI.delete(id);
      setMeetings(meetings.filter((m) => m._id !== id));
      toast.success("Meeting deleted successfully!");
    } catch (error) {
      toast.error("Failed to delete meeting");
    }
  };

  const handleEditMeeting = (meeting) => {
    setEditingMeeting(meeting);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-gray-600 mt-2">
              Welcome back, {user?.name}! ({user?.role})
            </p>
          </div>
          {isAdmin && (
            <button
              onClick={() => {
                setEditingMeeting(null);
                setShowForm(!showForm);
              }}
              className="btn-primary"
            >
              {showForm ? "Cancel" : "+ New Meeting"}
            </button>
          )}
        </div>

        {showForm && isAdmin && (
          <div className="mb-8">
            <MeetingForm
              onSuccess={editingMeeting ? handleUpdateMeeting : handleAddMeeting}
              initialData={editingMeeting}
              onCancel={() => {
                setShowForm(false);
                setEditingMeeting(null);
              }}
            />
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-xl text-gray-600">Loading meetings...</p>
          </div>
        ) : (
          <MeetingList
            meetings={meetings}
            onEdit={handleEditMeeting}
            onDelete={handleDeleteMeeting}
            isAdmin={isAdmin}
          />
        )}
      </div>
    </div>
  );
}
