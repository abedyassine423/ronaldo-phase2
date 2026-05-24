import ronaldo1 from "../images/ronaldo1.jpg";

function Home() {
  return (
    <div className="home">
      <h1>Welcome to Cristiano Ronaldo Website</h1>

      <img
        src={ronaldo1}
        alt="Ronaldo"
        className="home-image"
      />

      <p>
        Cristiano Ronaldo is one of the greatest football players in history.
      </p>

      <button>Learn More</button>
    </div>
  );
}

export default Home;