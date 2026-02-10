import { useEffect, useState } from "react";
import domtoimage from "dom-to-image";

const App = () => {
  const [userName, setUserName] = useState("");
  const [query, setQuery] = useState("");
  const [userData, setUserData] = useState({});
  const [error, setError] = useState("");

  const downloadCard = () => {
    const node = document.getElementById("git-card");
    if (!node) return;

    domtoimage.toPng(node).then((dataUrl) => {
      const link = document.createElement("a");
      link.download = "profile_card.png";
      link.href = dataUrl;
      link.click();
    });
  };

  const openGit = () => {
    if (userData.html_url) {
      window.open(userData.html_url, "_blank");
    }
  };

  useEffect(() => {
    if (!query) return;

    const fetchData = async () => {
      const res = await fetch(`https://api.github.com/users/${query}`);
      if (!res.ok) {
        setUserData({});
        setError("GitHub user not found.");
        return;
      }
      const data = await res.json();
      setUserData(data);
      setError("");
    };

    fetchData();
  }, [query]);

  return (
    <div className="app-wrapper">
      <div className="profile-container">
        <h1 className="app-title">GitHub Profile</h1>

        <div className="search-row">
          <input
            id="git-input"
            className="search-input"
            placeholder="Enter GitHub username"
            onChange={(e) => setUserName(e.target.value)}
          />

          <button
            className="primary-btn"
            onClick={() => {
              const name = userName.trim();
              if (!name) return setError("Enter a username");
              if (name.toLowerCase() === query.toLowerCase())
                return setError("User already shown");

              setQuery(name);
              setUserName("");
              setError("");
              document.getElementById("git-input").value = "";
            }}
          >
            Search
          </button>
        </div>

        {error && <p className="error-text">{error}</p>}

        {userData.login && (
          <>
            <div id="git-card" className="profile-card">
              <img
                src={userData.avatar_url}
                alt={userData.login}
                className="profile-avatar"
              />

              <h2>{userData.name || userData.login}</h2>

              {userData.bio && <p>"{userData.bio}"</p>}

              <hr />

              <div className="stats-row">
                <div>
                  <h5>{userData.followers}</h5>
                  Followers
                </div>
                <div>
                  <h5>{userData.following}</h5>
                  Following
                </div>
                <div>
                  <h5>{userData.public_repos}</h5>
                  Repos
                </div>
              </div>
            </div>

            <div className="action-row">
              <button className="primary-btn" onClick={downloadCard}>
                Download Card 📥
              </button>

              <button className="secondary-btn" onClick={openGit}>
                Open GitHub
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default App;
