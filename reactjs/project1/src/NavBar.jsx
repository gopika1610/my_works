import React from 'react'
import { Link } from "react-router-dom"
function NavBar() {
    return (
        <div>
            <nav className="navbar navbar-expand-lg 
            bg-black 
            text-white
             border-bottom 
             py-2 
              px-3 
              position-relative">
                <Link className="navbar-brand" to="/">
                    <img src="/almond-sticks.webp" height="60" />
                </Link>
                <ul className="list-unstyled mt-2 d-flex gap-5 mx-5 px-5 fs-5">
                    <li> hello</li>
                    <li>vanakam</li>
                    <li>namstea</li>
                </ul>

            </nav>

        </div>
    )
}

export default NavBar
