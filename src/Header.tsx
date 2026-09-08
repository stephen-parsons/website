export default function Header() {
  return (
    <header className="header">
      <div className="logo-container">
        <p className="font-x-large">SP</p>
      </div>
      <Badges />
    </header>
  );
}

function Badges() {
  return (
    <div className="badges">
      <a
        href="https://www.linkedin.com/in/stephen-john-parsons"
        target="_blank"
      >
        <img className="badge-logo" src="/linked-in-white.png" />
      </a>
      <a href="https://github.com/stephen-parsons" target="_blank">
        <img className="badge-logo" src="/github-mark-white.png" />
      </a>
    </div>
  );
}
