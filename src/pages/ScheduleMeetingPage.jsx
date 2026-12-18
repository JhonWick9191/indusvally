import { useMemo, useState } from 'react'
import Footer from '../components/Footer/Footer'
import './ScheduleMeetingPage.css'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:30 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
]

const MEETING_MODES = ['Video Call', 'Site Visit', 'Phone Call']

const REVIEWS = [
  {
    id: 1,
    name: 'Rajeshwar Patel',
    rating: 5,
    message:
      'The AcreStone advisory team walked us through the entire Dholera TP scheme layout and plot documentation with complete transparency. Booking our plot felt effortless.',
  },
  {
    id: 2,
    name: 'Ananya Sharma',
    rating: 5,
    message:
      'We scheduled a guided site visit near Pipli-Fedara Highway and were impressed by the road width, proximity to the airport corridor, and clear master planning.',
  },
  {
    id: 3,
    name: 'Vikramaditya Mehta',
    rating: 5,
    message:
      'Very structured consultation. They explained the Activation Area timeline, semiconductor corridor growth, and legal due diligence without any sales pressure.',
  },
  {
    id: 4,
    name: 'Priya Deshmukh',
    rating: 5,
    message:
      'From our first video call to inspecting the final plot papers, every commitment was honoured on time. Truly a dependable team for long-term land investment.',
  },
  {
    id: 5,
    name: 'Siddharth Kulkarni',
    rating: 5,
    message:
      'Clear communication, prompt follow-ups, and a well-thought-out plotted community. Indus Valley – The Rise stands out in Dholera for its planning.',
  },
]

function getMonthDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay()
  const totalDays = new Date(year, month + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < firstDay; i += 1) {
    cells.push(null)
  }
  for (let d = 1; d <= totalDays; d += 1) {
    cells.push(new Date(year, month, d))
  }
  return cells
}

function isSameDay(a, b) {
  return (
    a &&
    b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function formatDateLabel(date) {
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function StarRating({ count }) {
  return (
    <div className="review-card__stars" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, idx) => (
        <svg
          key={idx}
          viewBox="0 0 20 20"
          width="16"
          height="16"
          fill={idx < count ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M10 1.8l2.47 5.01 5.53.8-4 3.9.94 5.51L10 14.42l-4.94 2.6.94-5.51-4-3.9 5.53-.8L10 1.8z" />
        </svg>
      ))}
    </div>
  )
}

/**
 * Schedule Meeting page (/schedule-meeting) with an interactive date & time
 * calendar picker and a client reviews carousel below.
 */
export function ScheduleMeetingPage({ onNavigate }) {
  const today = useMemo(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), now.getDate())
  }, [])

  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [selectedDate, setSelectedDate] = useState(today)
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[0])
  const [meetingMode, setMeetingMode] = useState(MEETING_MODES[0])
  const [guestName, setGuestName] = useState('')
  const [guestPhone, setGuestPhone] = useState('')
  const [guestEmail, setGuestEmail] = useState('')
  const [confirmedBooking, setConfirmedBooking] = useState(null)

  const [reviewIndex, setReviewIndex] = useState(0)

  const monthCells = useMemo(
    () => getMonthDays(viewYear, viewMonth),
    [viewYear, viewMonth]
  )

  const monthTitle = useMemo(
    () =>
      new Date(viewYear, viewMonth, 1).toLocaleDateString('en-IN', {
        month: 'long',
        year: 'numeric',
      }),
    [viewYear, viewMonth]
  )

  const isPrevMonthDisabled =
    viewYear < today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth <= today.getMonth())

  const handlePrevMonth = () => {
    if (isPrevMonthDisabled) return
    if (viewMonth === 0) {
      setViewYear((y) => y - 1)
      setViewMonth(11)
    } else {
      setViewMonth((m) => m - 1)
    }
  }

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1)
      setViewMonth(0)
    } else {
      setViewMonth((m) => m + 1)
    }
  }

  const handleConfirm = (e) => {
    e.preventDefault()
    if (!guestName.trim() || !guestPhone.trim() || !guestEmail.trim()) return
    setConfirmedBooking({
      date: formatDateLabel(selectedDate),
      time: selectedTime,
      mode: meetingMode,
      name: guestName.trim(),
    })
    setGuestName('')
    setGuestPhone('')
    setGuestEmail('')
  }

  const handlePrevReview = () => {
    setReviewIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length)
  }

  const handleNextReview = () => {
    setReviewIndex((prev) => (prev + 1) % REVIEWS.length)
  }

  const visibleReviews = [0, 1, 2].map(
    (offset) => REVIEWS[(reviewIndex + offset) % REVIEWS.length]
  )

  return (
    <main className="schedule-page">
      {/* 1. Hero */}
      <section className="schedule-hero" aria-labelledby="schedule-hero-heading">
        <div className="schedule-hero__glow-bg" aria-hidden="true">
          <div className="schedule-hero__blob schedule-hero__blob--purple" />
          <div className="schedule-hero__blob schedule-hero__blob--white" />
        </div>

        <div className="schedule-hero__inner">
          <p className="schedule-hero__eyebrow">SCHEDULE MEETING</p>
          <h1 id="schedule-hero-heading" className="schedule-hero__title">
            Book Your Consultation
          </h1>
          <p className="schedule-hero__subtitle">
            Pick a convenient date and time to meet with our Indus Valley – The
            Rise advisory team for a personalized walkthrough or site visit.
          </p>
        </div>
      </section>

      {/* 2. Calendar & Time Picker Section */}
      <section
        className="schedule-booking"
        aria-label="Meeting date and time selection"
      >
        <div className="schedule-container">
          <div className="schedule-grid">
            {/* LEFT: Interactive Calendar */}
            <div className="schedule-calendar-card" data-reveal="left">
              <div className="schedule-calendar__header">
                <div>
                  <p className="schedule-card__eyebrow">STEP 1</p>
                  <h2 className="schedule-card__heading">Select a Date</h2>
                </div>
                <div className="schedule-calendar__nav">
                  <button
                    type="button"
                    className="schedule-calendar__nav-btn"
                    onClick={handlePrevMonth}
                    disabled={isPrevMonthDisabled}
                    aria-label="Previous month"
                  >
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M10 3L5 8l5 5" />
                    </svg>
                  </button>
                  <span className="schedule-calendar__month">{monthTitle}</span>
                  <button
                    type="button"
                    className="schedule-calendar__nav-btn"
                    onClick={handleNextMonth}
                    aria-label="Next month"
                  >
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 3l5 5-5 5" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="schedule-calendar__weekdays" aria-hidden="true">
                {WEEKDAYS.map((day) => (
                  <span key={day} className="schedule-calendar__weekday">
                    {day}
                  </span>
                ))}
              </div>

              <div className="schedule-calendar__days" role="grid">
                {monthCells.map((cellDate, idx) => {
                  if (!cellDate) {
                    return (
                      <span
                        key={`empty-${idx}`}
                        className="schedule-calendar__empty"
                        aria-hidden="true"
                      />
                    )
                  }
                  const isPast = cellDate < today
                  const isSelected = isSameDay(cellDate, selectedDate)
                  const isToday = isSameDay(cellDate, today)
                  return (
                    <button
                      key={cellDate.toISOString()}
                      type="button"
                      disabled={isPast}
                      onClick={() => {
                        setSelectedDate(cellDate)
                        setConfirmedBooking(null)
                      }}
                      className={`schedule-calendar__day${
                        isSelected ? ' is-selected' : ''
                      }${isToday ? ' is-today' : ''}`}
                      aria-label={formatDateLabel(cellDate)}
                      aria-pressed={isSelected}
                    >
                      {cellDate.getDate()}
                    </button>
                  )
                })}
              </div>

              <div className="schedule-selection-pill">
                <span className="schedule-selection-pill__label">
                  Selected Slot
                </span>
                <strong className="schedule-selection-pill__value">
                  {formatDateLabel(selectedDate)} · {selectedTime}
                </strong>
              </div>
            </div>

            {/* RIGHT: Time Slots + Mode + Details */}
            <form
              className="schedule-form-card"
              data-reveal="right"
              onSubmit={handleConfirm}
            >
              <p className="schedule-card__eyebrow">STEP 2</p>
              <h2 className="schedule-card__heading">Choose Time &amp; Details</h2>

              <div className="schedule-block">
                <span className="schedule-block__label">Available Time</span>
                <div className="schedule-times">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setSelectedTime(slot)
                        setConfirmedBooking(null)
                      }}
                      className={`schedule-chip${
                        selectedTime === slot ? ' is-active' : ''
                      }`}
                      aria-pressed={selectedTime === slot}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="schedule-block">
                <span className="schedule-block__label">Meeting Format</span>
                <div className="schedule-modes">
                  {MEETING_MODES.map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setMeetingMode(mode)
                        setConfirmedBooking(null)
                      }}
                      className={`schedule-chip${
                        meetingMode === mode ? ' is-active' : ''
                      }`}
                      aria-pressed={meetingMode === mode}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="schedule-inputs">
                <div className="schedule-field">
                  <label htmlFor="meeting-name" className="schedule-field__label">
                    Full Name
                  </label>
                  <input
                    id="meeting-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="schedule-field__input"
                  />
                </div>

                <div className="schedule-field">
                  <label htmlFor="meeting-phone" className="schedule-field__label">
                    Phone Number
                  </label>
                  <input
                    id="meeting-phone"
                    type="tel"
                    required
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="schedule-field__input"
                  />
                </div>
              </div>

              <div className="schedule-field">
                <label htmlFor="meeting-email" className="schedule-field__label">
                  Email Address
                </label>
                <input
                  id="meeting-email"
                  type="email"
                  required
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  className="schedule-field__input"
                />
              </div>

              <button type="submit" className="schedule-submit-btn">
                <span>Confirm Meeting</span>
                <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </button>

              {confirmedBooking && (
                <p className="schedule-status" role="status">
                  Meeting confirmed for {confirmedBooking.name} on{' '}
                  {confirmedBooking.date} at {confirmedBooking.time} (
                  {confirmedBooking.mode}). Our team will send the invite
                  shortly.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* 3. Client Reviews Section with Left & Right Buttons */}
      <section
        className="schedule-reviews"
        aria-labelledby="schedule-reviews-heading"
      >
        <div className="schedule-container">
          <div className="schedule-reviews__head">
            <p className="schedule-reviews__eyebrow">TESTIMONIALS</p>
            <h2 id="schedule-reviews-heading" className="schedule-reviews__heading">
              Client &amp; Investor Reviews
            </h2>
          </div>

          <div className="schedule-reviews__carousel">
            <button
              type="button"
              className="schedule-reviews__arrow"
              onClick={handlePrevReview}
              aria-label="Previous review"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <div className="schedule-reviews__track">
              {visibleReviews.map((review) => (
                <article key={review.id} className="review-card">
                  <h3 className="review-card__name">{review.name}</h3>
                  <StarRating count={review.rating} />
                  <p className="review-card__message">{review.message}</p>
                </article>
              ))}
            </div>

            <button
              type="button"
              className="schedule-reviews__arrow"
              onClick={handleNextReview}
              aria-label="Next review"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </main>
  )
}

export default ScheduleMeetingPage
