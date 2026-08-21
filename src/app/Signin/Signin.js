export default function Signin() {
    return (
        <>
            <div className="container">
                <div className="row signin">
                    <div className="col-4 text-center shadow p-3 mb-5 bg-body rounded">
                        <form className="text-start">
                            <p className="mt-2 text-start text-info">please enter your details</p>
                            <h3 className="mb-4  fw-bold text-start">Welcome Back</h3>
                            <label for="name" className="mb-2">Fullname:</label>
                            <input
                                className="form-control mb-3 "
                                type="text"
                                id="name"
                                required
                            />
                            <label for="password" className="mb-2">Password:</label>
                            <input
                                className="form-control mb-3 "
                                type="password"
                                id="password"
                                required
                            />
                            <label for="confirm" className="mb-2">Confirm Password:</label>
                            <input
                                className="form-control mb-3 "
                                type="password"
                                id="confrim"
                                required
                            />
                            <label for="email" className="mb-2">Email:</label>
                            <input
                                className="form-control mb-3 "
                                type="email"
                                id="email"
                                required
                            />
                            <button className="btn rounded-0 ps-5 pe-5" type="submit">Sign in</button>
                        </form>
                        <div className="mb-2">Login with google</div>
                         <p>or</p>
                         <div className="mb-3">Login with facebook</div>
                    </div>
                </div>
            </div>
        </>
    );
}