import React, { useEffect, useState } from "react";
import {
  FiClock,
  FiPlus,
  FiCopy,
  FiX,
  FiCalendar,
  FiInfo,
  FiChevronDown,
  FiEye,
  FiSave,
} from "react-icons/fi";
import "./Availability.css";
import { useNavigate } from "react-router-dom";

const initialDays = [
  {
    name: "Monday",
    enabled: true,
    slots: [
      { start: "09:00", end: "12:00" },
      { start: "14:00", end: "18:00" },
    ],
  },
  {
    name: "Tuesday",
    enabled: true,
    slots: [
      { start: "09:00", end: "12:00" },
      { start: "14:00", end: "18:00" },
    ],
  },
  {
    name: "Wednesday",
    enabled: true,
    slots: [{ start: "09:00", end: "12:00" }],
  },
  {
    name: "Thursday",
    enabled: true,
    slots: [
      { start: "10:00", end: "13:00" },
      { start: "15:00", end: "18:00" },
    ],
  },
  { name: "Friday", enabled: true, slots: [{ start: "09:00", end: "12:00" }] },
  {
    name: "Saturday",
    enabled: true,
    slots: [{ start: "10:00", end: "12:00" }],
  },
  { name: "Sunday", enabled: false, slots: [] },
];

function Availability() {



  const [originalDays, setOriginalDays] = useState(
  JSON.parse(JSON.stringify(initialDays))
);
  const [days, setDays] = useState(initialDays);
  const [timezone, setTimezone] = useState("Asia/Kolkata");
  const [unavailableDate, setUnavailableDate] = useState("");
  const [unavailableDates, setUnavailableDates] = useState([]);
  const [copySource, setCopySource] = useState(null);
  const [selectedDays, setSelectedDays] = useState([]);
  const navigate = useNavigate();
const [pendingNavigation, setPendingNavigation] = useState(null);

  const [bookingRules, setBookingRules] = useState({
    minimumNotice: "12 hours",
    bookingWindow: "30 days",
    bufferTime: "15 minutes",
    rescheduling: "24 hours",
  });

  const [collaborationsEnabled, setCollaborationsEnabled] = useState(true);

  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [showUnsavedModal, setShowUnsavedModal] = useState(false);

  const handleDayToggle = (dayIndex) => {
    setDays((previous) =>
      previous.map((day, index) =>
        index === dayIndex ? { ...day, enabled: !day.enabled } : day,
      ),
    );
  };
useEffect(() => {
  console.log("isDirty state updated:", isDirty);
}, [isDirty]);

const handleTimeChange = (dayIndex, slotIndex, field, value) => {
  console.log("Time changed:", dayIndex, slotIndex, field, value);

  setIsDirty(true);

  setDays((previous) =>
    previous.map((day, index) => {
      if (index !== dayIndex) return day;

      return {
        ...day,
        slots: day.slots.map((slot, currentIndex) =>
          currentIndex === slotIndex
            ? { ...slot, [field]: value }
            : slot
        ),
      };
    })
  );
};
  const handleAddHours = (dayIndex) => {
    setDays((previous) =>
      previous.map((day, index) =>
        index === dayIndex
          ? {
              ...day,
              enabled: true,
              slots: [...day.slots, { start: "09:00", end: "17:00" }],
            }
          : day,
      ),
    );
  };

  const handleRemoveHours = (dayIndex, slotIndex) => {
    setDays((previous) =>
      previous.map((day, index) =>
        index === dayIndex
          ? {
              ...day,
              slots: day.slots.filter((_, i) => i !== slotIndex),
            }
          : day,
      ),
    );
  };

  const openCopyHours = (dayIndex) => {
    setCopySource(dayIndex);
    setSelectedDays([]);
  };

  const handleSelectDay = (dayIndex) => {
    setSelectedDays((previous) =>
      previous.includes(dayIndex)
        ? previous.filter((index) => index !== dayIndex)
        : [...previous, dayIndex],
    );
  };

  const handleCopyHours = () => {
    if (selectedDays.length === 0) {
      alert("Please select at least one day.");
      return;
    }

    const sourceSlots = days[copySource].slots.map((slot) => ({ ...slot }));

    setDays((previous) =>
      previous.map((day, index) =>
        selectedDays.includes(index)
          ? {
              ...day,
              enabled: true,
              slots: sourceSlots.map((slot) => ({ ...slot })),
            }
          : day,
      ),
    );

    setCopySource(null);
    setSelectedDays([]);
  };

  const handleAddUnavailableDate = () => {
    if (!unavailableDate) {
      alert("Please select a date.");
      return;
    }

    if (unavailableDates.includes(unavailableDate)) {
      alert("This date is already added.");
      return;
    }

    setUnavailableDates((previous) => [...previous, unavailableDate].sort());
    setUnavailableDate("");
  };

  const handleRemoveUnavailableDate = (date) => {
    setUnavailableDates((previous) => previous.filter((item) => item !== date));
  };

  const handleRuleChange = (field, value) => {
    setBookingRules((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSave = () => {
    if (isSaving) return;

    setIsSaving(true);
    setShowToast(false);

    const availabilityData = {
      timezone,
      days,
      unavailableDates,
      bookingRules,
      collaborationsEnabled,
    };

    console.log("Availability settings:", availabilityData);
    setOriginalDays(JSON.parse(JSON.stringify(days)));
setIsDirty(false);

    setTimeout(() => {
      setIsSaving(false);
      setIsDirty(false);
      if (pendingNavigation) {
  navigate(pendingNavigation);
  setPendingNavigation(null);
}
      setShowToast(true);

      setTimeout(() => {
        setShowToast(false);
      }, 3000);
    }, 1000);
  };
const handleDiscardChanges = () => {
  setShowUnsavedModal(false);
  setIsDirty(false);

  if (pendingNavigation) {
    navigate(pendingNavigation);
    setPendingNavigation(null);
  }
};

const handleStayOnPage = () => {
  setShowUnsavedModal(false);
  setPendingNavigation(null);
};

useEffect(() => {
  const handleNavigationRequest = (event) => {
    const targetPath = event.detail;

    console.log("Navigation requested:", targetPath);
    console.log("Is dirty:", isDirty);

    if (isDirty) {
      setPendingNavigation(targetPath);
      setShowUnsavedModal(true);
    } else {
      navigate(targetPath);
    }
  };

  window.addEventListener(
    "availability:request-navigation",
    handleNavigationRequest
  );

  return () => {
    window.removeEventListener(
      "availability:request-navigation",
      handleNavigationRequest
    );
  };
}, [isDirty, navigate]);


useEffect(() => {
  const hasChanges =
    JSON.stringify(days) !== JSON.stringify(originalDays);

  setIsDirty(hasChanges);
}, [days, originalDays]);
  return (
    <div className="availability-page">
      <div className="availability-topbar">
        <div>
          <div className="breadcrumb">Settings / Availability</div>
          <h2>Availability</h2>
          <p>
            Set your weekly hours and manage when people can book sessions with
            you.
          </p>
        </div>

        <div className="availability-top-actions">
          <select
            className="timezone-select"
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
          >
            <option value="Asia/Kolkata">IST (Asia/Kolkata)</option>
            <option value="Europe/London">GMT (Europe/London)</option>
            <option value="America/New_York">EST (New York)</option>
            <option value="America/Los_Angeles">PST (Los Angeles)</option>
          </select>

          <button
            className="top-save-btn"
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? "Saving..." : "Save Availability"}
          </button>
        </div>
      </div>

      <div className="availability-grid">
        {/* LEFT: WEEKLY HOURS */}
        <section className="availability-panel weekly-panel">
          <div className="panel-heading">
            <div>
              <h3>Weekly hours</h3>
              <p>
                Set the hours when you are available for bookings. People can
                only book within these time slots.
              </p>
            </div>
          </div>

          <div className="weekly-list">
            {days.map((day, dayIndex) => (
              <div className="weekly-day" key={day.name}>
                <div className="weekly-day-name">
                  <input
                    type="checkbox"
                    checked={day.enabled}
                    onChange={() => handleDayToggle(dayIndex)}
                  />
                  <strong>{day.name}</strong>
                </div>

                <div className="weekly-day-content">
                  {day.enabled ? (
                    <>
                      {day.slots.length > 0 ? (
                        day.slots.map((slot, slotIndex) => (
                          <div className="weekly-time-slot" key={slotIndex}>
                            <input
  type="time"
  value={slot.start}
  onChange={(e) =>
    handleTimeChange(dayIndex, slotIndex, "start", e.target.value)
  }
/>

<input
  type="time"
  value={slot.end}
  onChange={(e) =>
    handleTimeChange(dayIndex, slotIndex, "end", e.target.value)
  }
/>

                            <button
                              className="icon-action"
                              title="Remove time slot"
                              onClick={() =>
                                handleRemoveHours(dayIndex, slotIndex)
                              }
                            >
                              <FiX />
                            </button>
                          </div>
                        ))
                      ) : (
                        <span className="no-hours">No hours added</span>
                      )}

                      <div className="weekly-row-actions">
                        <button
                          className="small-text-action"
                          onClick={() => handleAddHours(dayIndex)}
                        >
                          <FiPlus /> Add hours
                        </button>

                        <button
                          className="small-text-action"
                          onClick={() => openCopyHours(dayIndex)}
                        >
                          <FiCopy /> Copy
                        </button>
                      </div>

                      {copySource === dayIndex && (
                        <div className="copy-hours-popover">
                          <div className="copy-popover-header">
                            <strong>Copy hours to</strong>
                            <button onClick={() => setCopySource(null)}>
                              <FiX />
                            </button>
                          </div>

                          {days.map((copyDay, index) =>
                            index !== copySource ? (
                              <label key={copyDay.name}>
                                <input
                                  type="checkbox"
                                  checked={selectedDays.includes(index)}
                                  onChange={() => handleSelectDay(index)}
                                />
                                {copyDay.name}
                              </label>
                            ) : null,
                          )}

                          <div className="copy-popover-actions">
                            <button onClick={() => setCopySource(null)}>
                              Cancel
                            </button>
                            <button onClick={handleCopyHours}>Apply</button>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <span className="unavailable-text">Unavailable</span>
                  )}
                </div>

                <span className="day-status">
                  {day.enabled ? "Open" : "Closed"}
                </span>
              </div>
            ))}
          </div>

          <div className="weekly-info">
            <FiInfo />
            <p>
              Your availability is shown in your selected timezone. Changes will
              apply to future booking slots.
            </p>
          </div>
        </section>

        {/* RIGHT COLUMN */}
        <div className="availability-side-column">
          {/* UNAVAILABLE DAYS */}
          <section className="availability-panel side-panel">
            <div className="panel-heading">
              <div>
                <h3>Unavailable days</h3>
                <p>
                  Block specific dates when you don't want to receive bookings.
                </p>
              </div>
            </div>

            <div className="date-add-row">
              <input
                type="date"
                value={unavailableDate}
                onChange={(e) => setUnavailableDate(e.target.value)}
              />
              <button onClick={handleAddUnavailableDate}>
                <FiPlus /> Add
              </button>
            </div>

            <div className="unavailable-date-list">
              {unavailableDates.length === 0 ? (
                <p className="empty-date-message">No unavailable days added.</p>
              ) : (
                unavailableDates.map((date) => (
                  <div className="unavailable-date-item" key={date}>
                    <div>
                      <FiCalendar />
                      <span>
                        {new Date(date + "T00:00:00").toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          },
                        )}
                      </span>
                    </div>
                    <button
                      onClick={() => handleRemoveUnavailableDate(date)}
                      title="Remove date"
                    >
                      <FiX />
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* BOOKING RULES */}
          <section className="availability-panel side-panel">
            <div className="panel-heading">
              <div>
                <h3>Booking rules</h3>
                <p>Set requirements for how people can book your time.</p>
              </div>
            </div>

            <div className="booking-rule-row">
              <label>Minimum notice</label>
              <select
                value={bookingRules.minimumNotice}
                onChange={(e) =>
                  handleRuleChange("minimumNotice", e.target.value)
                }
              >
                <option>1 hour</option>
                <option>6 hours</option>
                <option>12 hours</option>
                <option>24 hours</option>
                <option>48 hours</option>
              </select>
            </div>

            <div className="booking-rule-row">
              <label>Booking window</label>
              <select
                value={bookingRules.bookingWindow}
                onChange={(e) =>
                  handleRuleChange("bookingWindow", e.target.value)
                }
              >
                <option>7 days</option>
                <option>14 days</option>
                <option>30 days</option>
                <option>60 days</option>
                <option>90 days</option>
              </select>
            </div>

            <div className="booking-rule-row">
              <label>Buffer time</label>
              <select
                value={bookingRules.bufferTime}
                onChange={(e) => handleRuleChange("bufferTime", e.target.value)}
              >
                <option>No buffer</option>
                <option>5 minutes</option>
                <option>10 minutes</option>
                <option>15 minutes</option>
                <option>30 minutes</option>
              </select>
            </div>

            <div className="booking-rule-row">
              <label>Reschedule notice</label>
              <select
                value={bookingRules.rescheduling}
                onChange={(e) =>
                  handleRuleChange("rescheduling", e.target.value)
                }
              >
                <option>12 hours</option>
                <option>24 hours</option>
                <option>48 hours</option>
              </select>
            </div>
          </section>

          {/* CREATOR COLLABORATIONS */}
          <section className="availability-panel side-panel collaboration-panel">
            <div className="panel-heading">
              <div>
                <h3>Creator collaborations</h3>
                <p>Allow people to request collaborative sessions with you.</p>
              </div>
            </div>

            <label className="collaboration-toggle">
              <span>
                <strong>Enable collaborations</strong>
                <small>Let other creators request a joint session.</small>
              </span>

              <input
                type="checkbox"
                checked={collaborationsEnabled}
                onChange={(e) => setCollaborationsEnabled(e.target.checked)}
              />
            </label>
          </section>
        </div>
      </div>

      {/* BOTTOM ACTION BAR */}
      <div className="availability-bottom-bar">
        <button className="preview-btn">
          <FiEye /> Preview booking page
        </button>

        <div>
          <button
            className="bottom-save-btn"
            onClick={handleSave}
            disabled={isSaving}
          >
            <FiSave />
            {isSaving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
   
   
   
   {showToast && (
  <div className="success-toast">
    <span className="toast-check">✓</span>
    <div>
      <strong>Changes saved successfully!</strong>
      <p>Your availability has been updated.</p>
    </div>
    <button onClick={() => setShowToast(false)}>
      <FiX />
    </button>
  </div>
)}


{showUnsavedModal && (
  <div className="unsaved-modal-overlay">
    <div className="unsaved-modal">
      <div className="unsaved-modal-icon">
        <FiInfo />
      </div>

      <h3>You have unsaved changes</h3>

      <p>
        You have made changes to your availability.
        Do you want to save them before leaving this page?
      </p>

      <div className="unsaved-modal-actions">
        <button
          className="stay-btn"
          onClick={handleStayOnPage}
        >
          Stay
        </button>

        <button
          className="discard-btn"
          onClick={handleDiscardChanges}
        >
          Discard changes
        </button>

        <button
          className="modal-save-btn"
          onClick={handleSave}
          disabled={isSaving}
        >
          {isSaving ? "Saving..." : "Save changes"}
        </button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}

export default Availability;
