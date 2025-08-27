import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div id="home-img">
        <img
          src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=320&h=200"
          className="logo-img"
        />
      </div>
      <div>
        <h1 style={{ color: "#2f725aff" }}>Product site</h1>
        <h2>Welcome to our website</h2>
        <h3>Here you will find different and interesting products</h3>
        <button>Learn More</button>
      </div>
    </div>
  );
};

export default Home;
