const { categories, courses, trusted } = window;

function Navbar() {
  return (
    <div className="navbar">
      <strong>Udemy</strong>
      <span>Categories</span>
      <span>Plans & Pricing</span>
      <span>Teach on Udemy</span>
    </div>
  );
}

function Hero() {
  return (
    <div className="hero">
      <h1>Learning that hooks you</h1>
      <p>Skills for your present and your future.</p>
    </div>
  );
}

function Categories() {
  return (
    <div className="section">
      <h2>Top Categories</h2>
      <div className="categories">
        {categories.map(c => (
          <div key={c.id} className="card">{c.title}</div>
        ))}
      </div>
    </div>
  );
}

function Courses() {
  return (
    <div className="section">
      <h2>Featured Courses</h2>
      <div className="courses">
        {courses.map(c => (
          <div key={c.id} className="card">
            <h4>{c.title}</h4>
            <p>{c.instructor}</p>
            <p>{c.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Trusted() {
  return (
    <div className="section">
      <h2>Trusted by companies</h2>
      <div className="trusted">
        {trusted.map((t, i) => (
          <div key={i} className="card">{t}</div>
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <Courses />
      <Trusted />
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
