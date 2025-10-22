import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { meetingsAPI } from "../utils/api";

export default function MeetingForm({ onSuccess, initialData, onCancel }) {
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
      location: "", // 🆕 Added field
    
    participants: "",
    description: "",
    status: "Scheduled",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || "",
        date: initialData.date
          ? new Date(initialData.date).toISOString().split("T")[0]
          : "",
        time: initialData.time || "",
           location: initialData.location || "", // 🆕
        participants: initialData.participants?.join(", ") || "",
        description: initialData.description || "",
        status: initialData.status || "Scheduled",
      
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const submitData = {
        ...formData,
        participants: formData.participants
          .split(",")
          .map((p) => p.trim())
          .filter((p) => p),
      };

      if (!submitData.participants.length) {
        toast.error("Please add at least one participant");
        setLoading(false);
        return;
      }

      if (initialData) {
        const response = await meetingsAPI.update(initialData._id, submitData);
        onSuccess(response.data.meeting);
      } else {
        const response = await meetingsAPI.create(submitData);
        onSuccess(response.data.meeting);
      }

      setFormData({
        title: "",
        date: "",
        time: "",
        participants: "",
        description: "",
        status: "Scheduled",
      });
    } catch (error) {
      const message = error.response?.data?.message || "Operation failed";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card max-w-2xl">
      <h3 className="text-2xl font-bold mb-6 text-gray-800">
        {initialData ? "Edit Meeting" : "Create New Meeting"}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">Meeting Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Q4 Planning Session"
            className="input"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="input"
              required
            />
          </div>
          <div>
            <label className="label">Time</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="input"
              required
            />
          </div>
        </div>
         <div>
  <label className="label">Location</label>
  <input
    type="text"
    name="location"
    value={formData.location}
    onChange={handleChange}
    placeholder="e.g., Conference Room A / Zoom link"
    className="input"
  />
</div>

        <div>
          <label className="label">Participants (comma-separated)</label>
          <input
            type="text"
            name="participants"
            value={formData.participants}
            onChange={handleChange}
            placeholder="john@example.com, jane@example.com"
            className="input"
            required
          />
        </div>
       


        <div>
          <label className="label">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Meeting description and agenda..."
            rows="4"
            className="input"
          />
        </div>

        {initialData && (
          <div>
            <label className="label">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="input"
            >
              <option value="Scheduled">Scheduled</option>
              <option value="Rescheduled">Rescheduled</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        )}

        <div className="flex gap-4 pt-4">
          <button type="submit" disabled={loading} className="btn-primary flex-1">
            {loading
              ? "Processing..."
              : initialData
              ? "Update Meeting"
              : "Create Meeting"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
