function Sidebar({ data, onSelect }) {
  return (
<div className="sidebar">
<h2>SCP List</h2>
      {data.map((item) => (
<div
          key={item.id}
          className="sidebar-item"
          onClick={() => onSelect(item)}
>
          {item.title}
</div>
      ))}
</div>
  );
}
 
export default Sidebar;