
function Card({rasm,nom,narx,izoh}) {
  return (
    <div className="card">
    <img src={rasm}/>
    <h3>{nom}</h3>
    <span id="price">{narx}</span>
    <p className="description">{izoh}</p>4
    <button>Add to cart</button>
    </div>
  )
}

export default Card