
import React, { useEffect, useState } from "react";
import {
  FiCalendar,
  FiClock,
  FiVideo,
  FiMoreHorizontal,
  FiBell,
  FiX,
  FiTrash2,
  FiAlertCircle,
} from "react-icons/fi";
import "./UpcomingCalls.css";

const initialCalls = [
  {
    id: 1,
    name: "Sarah Johnson",
    date: "December 19, 2026",
    time: "10:00 AM",
    duration: "30 minutes",
  },
  {
    id: 2,
    name: "Michael Chen",
    date: "December 19, 2026",
    time: "2:00 PM",
    duration: "45 minutes",
  },
];

// Calculate the call status using its scheduled date and time
const getCallState = (call, currentTime) => {
  const startTime = new Date(
    `${call.date} ${call.time}`
  ).getTime();

  const durationMinutes = parseInt(call.duration, 10) || 30;
  const endTime = startTime + durationMinutes * 60 * 1000;
  const joinAvailableTime = startTime - 10 * 60 * 1000;

  if (currentTime < joinAvailableTime) {
    return "upcoming";
  }

  if (currentTime < startTime) {
    return "starting";
  }

  if (currentTime < endTime) {
    return "started";
  }

  return "completed";
};

const UpcomingCalls = () => {
  const [calls, setCalls] = useState(initialCalls);
  const [activeMenu, setActiveMenu] = useState(null);
  const [notification, setNotification] = useState("");
  const [cancelTarget, setCancelTarget] = useState(null);
  const [currentTime, setCurrentTime] = useState(Date.now());

  // Refresh call status every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(""), 3000);
  };

  const handleJoinCall = (call, callState) => {
    if (callState === "starting") {
      handleNotification(
        `You're ready! Your call with ${call.name} will start shortly.`
      );
    } else if (callState === "started") {
      handleNotification(
        `Joining your call with ${call.name}...`
      );
    }
  };

  const handleCancelCall = () => {
    if (cancelTarget === "all") {
      setCalls([]);
      handleNotification("All upcoming calls have been cancelled.");
    } else if (cancelTarget) {
      setCalls((previousCalls) =>
        previousCalls.filter(
          (call) => call.id !== cancelTarget.id
        )
      );

      handleNotification(
        `Call with ${cancelTarget.name} has been cancelled.`
      );
    }

    setCancelTarget(null);
    setActiveMenu(null);
  };

  return (
    <section className="upcoming-calls-section">

      <div className="upcoming-calls-header">
        <div>
          <h2>Upcoming Calls</h2>
          <p>Manage your scheduled calls with fans.</p>
        </div>

        <div className="upcoming-header-actions">
          <span className="upcoming-count">
            {calls.length} Calls
          </span>

          {calls.length > 0 && (
            <button
              className="cancel-all-calls-btn"
              onClick={() => setCancelTarget("all")}
            >
              <FiTrash2 /> Cancel all
            </button>
          )}
        </div>
      </div>

      <div className="upcoming-calls-list">
        {calls.length > 0 ? (
          calls.map((call) => {
            const callState = getCallState(call, currentTime);

            const statusLabels = {
              upcoming: "Upcoming",
              starting: "Starting soon",
              started: "In progress",
              completed: "Call Completed",
            };

            return (
              <div className="upcoming-call-card" key={call.id}>

                <div className="call-user">
                  <div className="call-avatar">
                    {call.name.charAt(0)}
                  </div>

                  <div>
                    <h3>{call.name}</h3>
                    <span>{call.duration}</span>
                  </div>
                </div>

                <div className="call-date-time">
                  <div>
                    <FiCalendar />
                    <span>{call.date}</span>
                  </div>

                  <div>
                    <FiClock />
                    <span>{call.time}</span>
                  </div>
                </div>

                <div className="call-actions">

                  <span
                    className={`call-status ${callState}`}
                  >
                    {statusLabels[callState]}
                  </span>

                  {callState !== "completed" ? (
                    <button
                      className="join-call-btn"
                      disabled={callState === "upcoming"}
                      onClick={() =>
                        handleJoinCall(call, callState)
                      }
                    >
                      <FiVideo />

                      {callState === "started"
                        ? "Join Now"
                        : "Join Call"}
                    </button>
                  ) : (
                    <span className="call-completed-message">
                      Completed
                    </span>
                  )}

                  <div className="call-menu-wrapper">
                    <button
                      className="call-more-btn"
                      onClick={() =>
                        setActiveMenu(
                          activeMenu === call.id ? null : call.id
                        )
                      }
                    >
                      <FiMoreHorizontal />
                    </button>

                    {activeMenu === call.id && (
                      <div className="call-more-menu">

                        <button
                          onClick={() => {
                            handleNotification(
                              `Reminder set for ${call.name}'s call.`
                            );
                            setActiveMenu(null);
                          }}
                        >
                          <FiBell /> Remind me
                        </button>

                        {callState !== "completed" && (
                          <button
                            onClick={() => {
                              setCancelTarget(call);
                              setActiveMenu(null);
                            }}
                          >
                            <FiTrash2 /> Cancel booking
                          </button>
                        )}

                        <button
                          onClick={() => setActiveMenu(null)}
                        >
                          <FiX /> Close menu
                        </button>

                      </div>
                    )}
                  </div>

                </div>
              </div>
            );
          })
        ) : (
          <div className="no-upcoming-calls">
            <FiCalendar />
            <h3>No upcoming calls</h3>
            <p>You don't have any scheduled calls right now.</p>
          </div>
        )}
      </div>

      {/* CANCELLATION CONFIRMATION MODAL */}
      {cancelTarget && (
        <div className="booking-modal-overlay">
          <div className="booking-details-modal cancel-call-modal">

            <div className="cancel-call-icon">
              <FiAlertCircle />
            </div>

            <h2>
              {cancelTarget === "all"
                ? "Cancel all upcoming calls?"
                : "Cancel this booking?"}
            </h2>

            <p>
              {cancelTarget === "all"
                ? "Are you sure you want to cancel all your upcoming calls? This action cannot be undone."
                : `Are you sure you want to cancel your call with ${cancelTarget.name} on ${cancelTarget.date} at ${cancelTarget.time}?`}
            </p>

            <div className="booking-detail-actions">
              <button
                className="stay-btn"
                onClick={() => setCancelTarget(null)}
              >
                Keep booking
              </button>

              <button
                className="decline-booking-btn"
                onClick={handleCancelCall}
              >
                Yes, cancel
              </button>
            </div>

          </div>
        </div>
      )}

      {/* NOTIFICATION */}
      {notification && (
        <div className="call-notification">
          {notification}

          <button onClick={() => setNotification("")}>
            <FiX />
          </button>
        </div>
      )}

    </section>
  );
};

export default UpcomingCalls;
