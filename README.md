# Long Island Sports Events Board

This is a React/Vite community board project based on local sports events.

## What the project includes

- A header/title section
- 10 unique sports event cards
- Props passed from the parent component into each card
- A reusable registration form component
- The form changes depending on which event is selected
- Responsive CSS styling
- A sports-themed background

## How props are used

The `App` component stores an array of event objects. Each event has details like sport, event name, date, time, location, and description.

The app uses `.map()` to create one `EventCard` for each event:

```jsx
<EventCard
  key={event.id}
  event={event}
  onRegister={setSelectedEvent}
/>
```

The `EventCard` receives the event information through props and displays the details.

When the user clicks the register button, the selected event is passed into the `RegistrationForm` component. This makes the same form reusable for different sports.

## How to run it

```bash
npm install
npm run dev
```

Then open the localhost link that Vite gives you.
