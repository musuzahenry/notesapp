import react from "react"
import { Link } from "react-router-dom"


const MainMenu = () =>{
    return (
        <nav className="unabutton">
            <Link to="/" >Home</Link>
            <Link to ="logout">Log out</Link>
        </nav>
    )

}


export default MainMenu