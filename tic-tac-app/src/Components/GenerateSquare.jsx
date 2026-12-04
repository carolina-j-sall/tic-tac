import "../base.css";

function Square ({value, onClick}) {

  return ( // Create one square, which is a button to click on
    <div>
      <button onClick = {onClick} className="square">
        {value}
      </button>
    </div>

  )
}

export default Square;
