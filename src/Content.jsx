function Content({ scp }) {

  return (
<div className="content">
<div className="content-card">
<h1>{scp.title}</h1>
<img src={scp.img} alt={scp.title} />
<p><strong>Class:</strong> {scp.type}</p>
<p><strong>Description:</strong> {scp.info}</p>
<p><strong>Containment:</strong> {scp.containment}</p>
</div>
</div>

  );

}
 
export default Content;
 