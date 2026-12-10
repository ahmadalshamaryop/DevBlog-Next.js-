import "./about.css";

export default function Page() {
  return (
    <>
      <h1>
        Hello, <span className="headerColor">About</span>
      </h1>
      <p>here is my DB key as a gift {process.env.DATABASE_URL}</p>
    </>
  );
}
