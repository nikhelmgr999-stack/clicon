import Link from "next/link";
export default function Nav() {
    return (
        <>
            <div className="top-icon">
                <p className="m-0 text-light">Welcome to Clicon online eCommerce store. </p>
                <div className="icons">
                    <div>
                        <p className="m-0 me-2 text-light">Follow us:</p>
                    </div>
                    <div>
                        <img
                            src="icon.png"
                            alt=""
                        />
                    </div>

                </div>
            </div>
            <div className="nav">
                <div>
                    <h3><Link 
                    style={{
                        textDecoration:"none",
                        color:"white"
                    }}
                    href="/">
                        CLICON</Link></h3>
                </div>

                <input
                    type="text"
                    className="search"
                    placeholder="search anything"
                />
                <ul className="p-0 m-0"
                    style={{
                        display: "flex",
                        listStyleType: "none",
                        fontSize: "18px",
                        lineHeight: "1.8",
                        fontWeight:"bold",
                        alignItems:"center"
                    }}
                >
                    <li style={{
                        marginRight: "20px"
                    }}>
                        <Link
                         style={{
                            textDecoration:"none",
                            color:"white",
                        }} 
                        href="/Shop">
                        Shop</Link>
                    </li>
                    <li
                        style={{
                            marginRight: "20px"
                        }}>
                        <Link 
                         style={{
                            textDecoration:"none",
                            color:"white",
                        }}
                        href="/Signin">
                        Sing in</Link>
                    </li>
                    <li
                        style={{
                            marginRight: "20px"
                        }}>
                        <Link
                        style={{
                            textDecoration:"none",
                            color:"white",
                        }}
                         href="/About">
                            About us
                            </Link>
                    </li>
                </ul>

                <div className="icon">
                    <img src="cart.png"
                        alt=""
                    />
                    <img src="heart.png"
                        alt=""
                    />
                    <img src="User.png"
                        alt=""
                    />
                </div>

            </div>
        </>
    );
}