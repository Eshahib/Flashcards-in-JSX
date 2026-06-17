import { useState } from 'react'
import './App.css'

const events = [
  {
    id: 1,
    sport: 'Basketball',
    eventName: '3v3 Blacktop Tournament',
    date: 'June 22, 2026',
    time: '6:00 PM',
    location: 'Bay Shore Courts',
    skillLevel: 'Beginner to Intermediate',
    image: '🏀',
    description: 'A fast-paced 3v3 basketball tournament for players who want a competitive but fun night on the court.'
  },
  {
    id: 2,
    sport: 'Volleyball',
    eventName: 'Sunset Volleyball Classic',
    date: 'June 24, 2026',
    time: '7:00 PM',
    location: 'Smith Point Beach',
    skillLevel: 'All Levels',
    image: '🏐',
    description: 'A beach volleyball event made for teams who want a relaxed summer tournament with a competitive edge.'
  },
  {
    id: 3,
    sport: 'Soccer',
    eventName: 'Friday Night 5v5 Cup',
    date: 'June 26, 2026',
    time: '8:00 PM',
    location: 'Farmingville Sports Complex',
    skillLevel: 'Intermediate',
    image: '⚽',
    description: 'A small-sided soccer tournament focused on quick passes, teamwork, and high-energy games.'
  },
  {
    id: 4,
    sport: 'Baseball',
    eventName: 'Summer Home Run Derby',
    date: 'June 28, 2026',
    time: '4:00 PM',
    location: 'Islip Baseball Field',
    skillLevel: 'All Levels',
    image: '⚾',
    description: 'Step up to the plate and compete to see who can hit the most home runs in this summer derby.'
  },
  {
    id: 5,
    sport: 'Tennis',
    eventName: 'Singles Tennis Showdown',
    date: 'July 1, 2026',
    time: '5:30 PM',
    location: 'Stony Brook Tennis Courts',
    skillLevel: 'Intermediate to Advanced',
    image: '🎾',
    description: 'A singles tournament for players looking to test their consistency, serves, and match strategy.'
  },
  {
    id: 6,
    sport: 'Flag Football',
    eventName: 'Under the Lights Flag Bowl',
    date: 'July 3, 2026',
    time: '9:00 PM',
    location: 'Patchogue Turf Field',
    skillLevel: 'All Levels',
    image: '🏈',
    description: 'A night-time flag football tournament where teams can compete without full-contact tackling.'
  },
  {
    id: 7,
    sport: 'Track',
    eventName: 'Community Sprint Meet',
    date: 'July 6, 2026',
    time: '10:00 AM',
    location: 'Sachem East Track',
    skillLevel: 'Beginner to Advanced',
    image: '👟',
    description: 'A track meet with short-distance races for anyone who wants to compete, improve, or just have fun.'
  },
  {
    id: 8,
    sport: 'Dodgeball',
    eventName: 'Dodgeball Madness',
    date: 'July 8, 2026',
    time: '6:30 PM',
    location: 'Ronkonkoma Recreation Center',
    skillLevel: 'All Levels',
    image: '🔴',
    description: 'A loud, funny, and energetic dodgeball event where teams battle through multiple elimination rounds.'
  },
  {
    id: 9,
    sport: 'Pickleball',
    eventName: 'Pickleball Doubles Mixer',
    date: 'July 10, 2026',
    time: '11:00 AM',
    location: 'Huntington Courts',
    skillLevel: 'Beginner Friendly',
    image: '🏓',
    description: 'A doubles pickleball event where players can sign up with a partner or meet one at the court.'
  },
  {
    id: 10,
    sport: 'Kickball',
    eventName: 'Backyard Kickball League',
    date: 'July 12, 2026',
    time: '3:00 PM',
    location: 'Holbrook Community Park',
    skillLevel: 'Casual',
    image: '🦶',
    description: 'A casual kickball tournament made for friends, families, and anyone who wants a low-pressure sports day.'
  }
]

function Header() {
  return (
    <header className="header">
      <p className="eyebrow">Long Island Summer Sports</p>
      <h1>Local Sports Events Board</h1>
      <p className="subtitle">
        Find a tournament, check the details, and open a registration form for that specific event.
      </p>
    </header>
  )
}

function EventCard({ event, onRegister }) {
  return (
    <article className="event-card">
      <div className="emoji">{event.image}</div>
      <div className="card-content">
        <h2>{event.eventName}</h2>
        <p className="sport-tag">{event.sport}</p>
        <p>{event.description}</p>

        <div className="event-details">
          <p><strong>Date:</strong> {event.date}</p>
          <p><strong>Time:</strong> {event.time}</p>
          <p><strong>Location:</strong> {event.location}</p>
          <p><strong>Level:</strong> {event.skillLevel}</p>
        </div>

        <button onClick={() => onRegister(event)}>
          Register for {event.sport}
        </button>
      </div>
    </article>
  )
}

function RegistrationForm({ selectedEvent, onClose }) {
  if (!selectedEvent) {
    return (
      <section className="form-box empty-form">
        <h2>Select an Event</h2>
        <p>Click a registration button to load that event’s form.</p>
      </section>
    )
  }

  return (
    <section className="form-box">
      <div className="form-header">
        <div>
          <p className="eyebrow">Registration Form</p>
          <h2>{selectedEvent.sport} Sign Up</h2>
        </div>
        <button className="close-button" onClick={onClose}>X</button>
      </div>

      <p className="form-note">
        You are registering for <strong>{selectedEvent.eventName}</strong> at{' '}
        <strong>{selectedEvent.time}</strong> on <strong>{selectedEvent.date}</strong>.
      </p>

      <form>
        <label>
          Full Name
          <input type="text" placeholder="Enter your name" />
        </label>

        <label>
          Email
          <input type="email" placeholder="Enter your email" />
        </label>

        <label>
          Team Name
          <input type="text" placeholder="Optional team name" />
        </label>

        <label>
          Experience Level
          <select defaultValue="">
            <option value="" disabled>Choose your level</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </label>

        <label>
          Notes
          <textarea placeholder={`Anything we should know for ${selectedEvent.sport}?`}></textarea>
        </label>

        <button type="button" className="submit-button">
          Submit Registration
        </button>
      </form>
    </section>
  )
}

function App() {
  const [selectedEvent, setSelectedEvent] = useState(null)

  return (
    <main>
      <Header />

      <section className="layout">
        <div className="events-grid">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onRegister={setSelectedEvent}
            />
          ))}
        </div>

        <RegistrationForm
          selectedEvent={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      </section>
    </main>
  )
}

export default App
