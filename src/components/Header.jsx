function Header({ darkMode, toggleDarkMode }) {
  return (
    <header>
      <h1>User Dashboard</h1>
      <button onClick={toggleDarkMode}>Toggle Dark Mode</button>
    </header>
  );
}

export default Header;

//  Receives props
//  No business logic
//  Pure UI component
