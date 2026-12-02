import Square from "./GenerateSquare";
import "../base.css";

function Board ({squares, size, onClick}) {
  return (
    <div className="board" style={{ // Sets a size of the grid dependendt on the level
      gridTemplateColumns:"repeat(" + size + ", 1fr)", 
      gridTemplateRows: "repeat(" + size + ", 1fr)",
      width: size * 80 + "px",
      height: size * 80 + "px"
      }}>
      {squares.map((square, i) => { // Rendering a square with the key i, value square and onClick i
        return(
        <Square key={i} value={square} onClick={() => onClick(i)}/>
          )
      })}
    </div>
  )
}

export default Board;
