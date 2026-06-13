import './die.css'
function Die(props) {

    const styles = { backgroundColor:props.isHeld ? "green" : "white" }

    return (
        <button className="buttons"
            onClick={props.hold}
            style={styles}>
            {props.value}
        </button>
    )
}
export default Die