
import React, { useState } from "react";
import {
  FiCalendar,
  FiClock,
  FiDollarSign,
  FiUsers,
  FiArrowUpRight,
  FiMoreHorizontal,
  FiSearch,
  FiFilter,
  FiChevronDown,
  FiX,
  FiInfo,
  FiCheckCircle,
} from "react-icons/fi";
import "./BookingsDashboard.css";
import UpcomingCalls from "../Components/UpcomingCalls";
import { useNavigate } from "react-router-dom";
import { FiZap, FiArrowRight } from "react-icons/fi";

const initialBookings = [
  {
    id: 1,
    name: "Sarah Johnson",
    username: "@sarahjohnson",
    avatar: "SJ",
    date: "Dec 19, 2026",
    time: "10:00 AM",
    duration: "30 min",
    type: "1:1 Video Call",
    amount: "$45.00",
    status: "Pending",
  },
  {
    id: 2,
    name: "Michael Chen",
    username: "@michaelchen",
    avatar: "MC",
    date: "Dec 19, 2026",
    time: "2:00 PM",
    duration: "45 min",
    type: "1:1 Video Call",
    amount: "$60.00",
    status: "Confirmed",
  },
  {
    id: 3,
    name: "Emily Davis",
    username: "@emilydavis",
    avatar: "ED",
    date: "Dec 20, 2026",
    time: "11:30 AM",
    duration: "30 min",
    type: "1:1 Video Call",
    amount: "$45.00",
    status: "Pending",
  },
];

const BookingsDashboard = () => {
  const [bookings, setBookings] = useState(initialBookings);
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDeclineModal, setShowDeclineModal] = useState(false);
  const [declinedBooking, setDeclinedBooking] = useState(null);
  const [notice, setNotice] = useState("");
  const navigate = useNavigate();
const [showFirstTimeSetup, setShowFirstTimeSetup] = useState(true);
const [declineReason, setDeclineReason] = useState("");
const [declineMessage, setDeclineMessage] = useState("");

  const filteredBookings = bookings.filter((booking) => {
    const matchesTab =
      activeTab === "All" ||
      booking.status === activeTab;

    const matchesSearch =
      booking.name.toLowerCase().includes(search.toLowerCase()) ||
      booking.username.toLowerCase().includes(search.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const handleAccept = (id) => {
    setBookings((previous) =>
      previous.map((booking) =>
        booking.id === id
          ? { ...booking, status: "Confirmed" }
          : booking
      )
    );

    setSelectedBooking(null);
    setNotice("Booking request accepted successfully.");
  };

const handleDecline = () => {
  if (!selectedBooking || !declineReason) return;

  const booking = selectedBooking;

  setBookings((previous) =>
    previous.map((item) =>
      item.id === booking.id
        ? { ...item, status: "Declined" }
        : item
    )
  );

  setDeclinedBooking({
    ...booking,
    declineReason,
    declineMessage,
  });

  setSelectedBooking(null);
  setShowDeclineModal(false);
  setDeclineReason("");
  setDeclineMessage("");
};



  if (showFirstTimeSetup) {
  return (
    <div className="booking-dashboard first-time-bookings">
      <div className="booking-page-heading">
        <div>
          <h1>Bookings</h1>
          <p>Set up your bookings and start connecting with brands.</p>
        </div>
      </div>

      <section className="first-time-banner">
        <div className="first-time-banner-content">
          <span>CREATOR BOOKINGS</span>
          <h1>
            Get paid for your time,
            <br />
            and let brands come to you.
          </h1>
          <p>
            Share your expertise, connect with brands and earn through one-on-one calls.
          </p>
          <button onClick={() => navigate("/dashboard/availability")}>
            Set up bookings <FiArrowRight />
          </button>
        </div>

        <div className="first-time-banner-visual">
          <div className="first-time-visual-icon">
            <FiDollarSign />
          </div>
          <h3>Your time has value.</h3>
          <p>Turn your knowledge into opportunities.</p>
        </div>
      </section>

      <section className="first-time-setup">
        <div className="first-time-setup-heading">
          <div>
            <h2>Get started with bookings</h2>
            <p>Complete these steps to get started.</p>
          </div>
          <span>0 of 2 completed</span>
        </div>

        <div className="first-time-setup-grid">
          <div className="first-time-setup-card">
            <div className="first-time-step-icon">
              <FiCalendar />
            </div>
            <span>STEP 01</span>
            <h3>Set your hours and prices</h3>
            <p>
              Choose your availability and set your pricing for one-on-one calls.
            </p>
            <button onClick={() => navigate("/dashboard/availability")}>
              Set availability <FiArrowRight />
            </button>
          </div>

          <div className="first-time-setup-card">
            <div className="first-time-step-icon ai">
              <FiZap />
            </div>
            <span>STEP 02 · OPTIONAL</span>
            <h3>Let AI take brand calls</h3>
            <p>
              Allow an AI agent to help brands discover your expertise.
            </p>
            <button
              className="ai-setup-button"
              onClick={() => alert("AI agent setup is coming soon.")}
            >
              Explore AI setup <FiArrowRight />
            </button>
          </div>
        </div>

        <button
          className="preview-bookings-button"
          onClick={() => setShowFirstTimeSetup(false)}
        >
          Preview sample bookings
        </button>
      </section>
    </div>
  );
}
  return (
    <div className="booking-dashboard">
      <div className="booking-page-heading">
        <div>
          <h1>Bookings</h1>
          <p>Manage your sessions and connect with your fans.</p>
        </div>

        <button className="booking-calendar-btn">
          <FiCalendar /> Calendar view
        </button>
      </div>

      <div className="booking-stats">
        <div className="booking-stat-card">
          <div className="stat-icon purple"><FiCalendar /></div>
          <p>Total bookings</p>
          <h2>{bookings.length}</h2>
          <span>All booking requests</span>
        </div>

        <div className="booking-stat-card">
          <div className="stat-icon orange"><FiClock /></div>
          <p>Pending requests</p>
          <h2>{bookings.filter((b) => b.status === "Pending").length}</h2>
          <span>Needs your attention</span>
        </div>

        <div className="booking-stat-card">
          <div className="stat-icon green"><FiUsers /></div>
          <p>Confirmed sessions</p>
          <h2>{bookings.filter((b) => b.status === "Confirmed").length}</h2>
          <span>Ready to connect</span>
        </div>

        <div className="booking-stat-card">
          <div className="stat-icon blue"><FiDollarSign /></div>
          <p>Total earnings</p>
          <h2>$1,240</h2>
          <span>Sample earnings</span>
        </div>
      </div>

      <section className="booking-list-panel">
        <div className="booking-list-heading">
          <div>
            <h2>Your bookings</h2>
            <p>View and manage your booking requests.</p>
          </div>

          <button className="booking-filter-btn">
            <FiFilter /> Filter <FiChevronDown />
          </button>
        </div>

      <div className="booking-tabs">
<div className="booking-tabs">
  {["All", "Pending", "Confirmed", "Declined"].map((tab) => {
    const count =
      tab === "All"
        ? bookings.length
        : bookings.filter((booking) => booking.status === tab).length;

    return (
      <button
        key={tab}
        className={activeTab === tab ? "active" : ""}
        onClick={() => setActiveTab(tab)}
      >
        {tab}
        <span className="booking-tab-count">{count}</span>
      </button>
    );
  })}
</div>
</div>

        <div className="booking-search">
          <FiSearch />
          <input
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="booking-table-wrapper">
          <table className="booking-table">
            <thead>
              <tr>
                <th>Fan</th>
                <th>Date & time</th>
                <th>Session</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredBookings.length > 0 ? (
                filteredBookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>
                      <div className="booking-fan">
                        <div className="booking-avatar">{booking.avatar}</div>
                        <div>
                          <strong>{booking.name}</strong>
                          <small>{booking.username}</small>
                        </div>
                      </div>
                    </td>

                    <td>
                      <strong>{booking.date}</strong>
                      <small>{booking.time}</small>
                    </td>

                    <td>
                      {booking.type}
                      <small>{booking.duration}</small>
                    </td>

                    <td><strong>{booking.amount}</strong></td>

                    <td>
                      <span className={`booking-status ${booking.status.toLowerCase()}`}>
                        {booking.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="view-booking-btn"
                        onClick={() => setSelectedBooking(booking)}
                      >
                        View details
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="booking-empty">
                    No bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* BOOKING DETAILS MODAL */}
      {selectedBooking && (
        <div className="booking-modal-overlay">
          <div className="booking-details-modal">
            <div className="booking-modal-heading">
              <h2>Booking details</h2>
              <button onClick={() => setSelectedBooking(null)}>
                <FiX />
              </button>
            </div>

            <div className="booking-detail-user">
              <div className="booking-avatar large">
                {selectedBooking.avatar}
              </div>
              <div>
                <h3>{selectedBooking.name}</h3>
                <p>{selectedBooking.username}</p>
              </div>
            </div>

            <div className="booking-detail-row">
              <span>Date</span>
              <strong>{selectedBooking.date}</strong>
            </div>

            <div className="booking-detail-row">
              <span>Time</span>
              <strong>{selectedBooking.time}</strong>
            </div>

            <div className="booking-detail-row">
              <span>Session</span>
              <strong>{selectedBooking.type}</strong>
            </div>

            <div className="booking-detail-row">
              <span>Duration</span>
              <strong>{selectedBooking.duration}</strong>
            </div>

            <div className="booking-detail-row">
              <span>Payment</span>
              <strong>{selectedBooking.amount}</strong>
            </div>

            {selectedBooking.status === "Pending" ? (
              <div className="booking-detail-actions">
                <button
                  className="decline-booking-btn"
                  onClick={() => setShowDeclineModal(true)}
                >
                  Decline
                </button>

                <button
                  className="accept-booking-btn"
                  onClick={() => handleAccept(selectedBooking.id)}
                >
                  Accept request
                </button>
              </div>
            ) : (
              <p className="booking-already-processed">
                This booking is {selectedBooking.status.toLowerCase()}.
              </p>
            )}
          </div>
        </div>
      )}

      {/* DECLINE CONFIRMATION MODAL */}
    {/* DECLINE CONFIRMATION MODAL */}
{showDeclineModal && (
  <div className="booking-modal-overlay">
    <div className="booking-details-modal decline-confirm-modal">

      <div className="booking-modal-heading">
        <h2>Decline booking request</h2>
        <button
          onClick={() => {
            setShowDeclineModal(false);
            setDeclineReason("");
            setDeclineMessage("");
          }}
        >
          <FiX />
        </button>
      </div>

      <p>
        Please let the fan know why you cannot accept this booking.
        The fan will receive a full refund.
      </p>

      <div className="decline-form-group">
        <label>Reason for declining *</label>

        <select
          value={declineReason}
          onChange={(e) => setDeclineReason(e.target.value)}
        >
          <option value="">Select a reason</option>
          <option value="Schedule conflict">Schedule conflict</option>
          <option value="Not available">Not available</option>
          <option value="Unable to attend">Unable to attend</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="decline-form-group">
        <label>Message to fan (optional)</label>

        <textarea
          rows="4"
          placeholder="Write a message to explain your decision..."
          value={declineMessage}
          onChange={(e) => setDeclineMessage(e.target.value)}
        />
      </div>

      <div className="booking-detail-actions">
        <button
          className="stay-btn"
          onClick={() => {
            setShowDeclineModal(false);
            setDeclineReason("");
            setDeclineMessage("");
          }}
        >
          Cancel
        </button>

        <button
          className="decline-booking-btn"
          disabled={!declineReason}
          onClick={handleDecline}
        >
          Confirm decline
        </button>
      </div>

    </div>
  </div>
)}

      {/* REFUND SUCCESS STATE */}
    {/* REFUND SUCCESS STATE */}
{declinedBooking && (
  <div className="booking-modal-overlay">
    <div className="booking-details-modal refund-success-modal">

      <div className="refund-success-icon">
        <FiCheckCircle />
      </div>

      <h2>Booking declined successfully</h2>

      <p>
        The booking request from <strong>{declinedBooking.name}</strong>
        {" "}has been declined.
      </p>

      <div className="refund-summary">
        <div>
          <span>Refund amount</span>
          <strong>{declinedBooking.amount}</strong>
        </div>

        <div>
          <span>Reason</span>
          <strong>{declinedBooking.declineReason}</strong>
        </div>
      </div>

      {declinedBooking.declineMessage && (
        <div className="refund-message">
          <span>Message sent to fan</span>
          <p>{declinedBooking.declineMessage}</p>
        </div>
      )}

      <p className="refund-note">
        A full refund will be initiated for this booking.
      </p>

      <button
        className="accept-booking-btn"
        onClick={() => setDeclinedBooking(null)}
      >
        Done
      </button>

    </div>
  </div>
)}
      {notice && (
        <div className="booking-notice">
          <span>{notice}</span>
          <button onClick={() => setNotice("")}><FiX /></button>
        </div>
      )}


      <UpcomingCalls />
    </div>
  );
};

export default BookingsDashboard;
