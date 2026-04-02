import { useMemo, useState } from "react";
import data from "./scpData.json";
import Sidebar from "./Sidebar";
import Content from "./Content";
import "./App.css";
 
function App() {

  const [selected, setSelected] = useState(data[0]);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");
  const filteredData = useMemo(() => {

    return data.filter((item) => {

      const matchesSearch =

        item.title.toLowerCase().includes(search.toLowerCase()) ||

        item.type.toLowerCase().includes(search.toLowerCase()) ||

        item.info.toLowerCase().includes(search.toLowerCase());
 
      const matchesType = filterType === "All" || item.type === filterType;
 
      return matchesSearch && matchesType;

    });

  }, [search, filterType]);
 
  return (
<div>
<header className="top-hero">
<div className="top-hero-overlay">
<h1>SCP Archive System</h1>
</div>
</header>
 
      <section className="home-panel">
        <div className="stats-box">
<div className="stat-card">
<h3>{data.length}</h3>
<p>Total SCP Records</p>
</div>
<div className="stat-card">
<h3>{data.filter((x) => x.type === "Safe").length}</h3>
<p>Safe Class</p>
</div>
<div className="stat-card">
<h3>{data.filter((x) => x.type === "Euclid").length}</h3>
<p>Euclid Class</p>
</div>
<div className="stat-card">
<h3>{data.filter((x) => x.type === "Keter").length}</h3>
<p>Keter Class</p>
</div>
</div>
 
        <div className="controls-area">
<input

            type="text"

            placeholder="Search SCP title, class, or details..."

            value={search}

            onChange={(e) => setSearch(e.target.value)}

          />
 
          <select

            value={filterType}

            onChange={(e) => setFilterType(e.target.value)}
>
<option value="All">All Classes</option>
<option value="Safe">Safe</option>
<option value="Euclid">Euclid</option>
<option value="Keter">Keter</option>
</select>
</div>
</section>
 
      <div className="layout">
<Sidebar data={filteredData} onSelect={setSelected} />
<Content scp={selected} />
</div>
 
      <footer className="footer">
<p>SCP Archive System</p>
</footer>
</div>

  );

}
 
export default App;
 