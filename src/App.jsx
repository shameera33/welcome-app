import photo from "./assets/photo.jpg";

function App() {
  const userName = "Stella";
  const headingStyle = { color: "darkblue", fontFamily: "Georgia" };

  console.log("React app started");

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow text-center p-4" style={{ maxWidth: "450px" }}>
        <h2 style={headingStyle}>
          Welcome to React Learning, {userName}
        </h2>

        <img
          src={photo}
          alt="Local"
          className="img-fluid d-block mx-auto my-3"
          style={{ width: "200px" }}
        />

        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7AZY4ZmEBVkuIZhEKk27-m5EjCM8IAMe5P8Bum8OGjA&s=10"
          style={{ width: "200px" }}
          alt="Online"
          className="img-fluid d-block mx-auto mb-3"
        />

        <p className="text-muted fs-5">
          This is your first card with images and styles!
        </p>
      </div>
    </div>
  );
}

export default App;