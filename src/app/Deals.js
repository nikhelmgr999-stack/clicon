export default function Deals() {
    return (
        <>
            <div className="container">

                <div className="row mt-3 mb-5 ">
                    <div className="col-12 p-0">
                        <h3 className="fs-4 fw-bold mt-5 mb-4 ">Best Deals</h3>
                    </div>
                    <div className="col-4 p-0 border border-1">
                        <div className="p-3">
                            <img className="img-fluid w-100" src="ps5.png" alt="" />
                            <div className="mt-3">
                                <i className="bi bi-star-fill text-warning me-1 "></i>
                                <i className="bi bi-star-fill text-warning me-1"></i>
                                <i className="bi bi-star-fill text-warning me-1"></i>
                                <i className="bi bi-star-fill text-warning me-1"></i>
                                <span className="ms-2">4.5</span>
                            </div>
                            <p className="mb-2">Xbox Series S - 512GB SSD Console with Wireless Controller - EU Versio...</p>
                            <span className="text-decoration-line-through mb-2">$865.99</span>
                            <span className="mb-2 fs-5 ms-2 text-info">$465.99</span>
                            <p className="text mt-2">Games built using the Xbox Series X|S development kit showcase unparalleled load times, visuals.</p>

                            <div className="d-flex align-items-center gap-3">
                                <button className="btn icon-btn rounded-1 text-dark">
                                    <i className="bi bi-heart"></i>
                                </button>
                                <button className="btn cart-btn text-white flex-grow-1 rounded-1">
                                    <i className="bi bi-cart3 me-3"></i>
                                    ADD TO CART
                                </button>
                                <button className="btn icon-btn rounded-1 text-dark ">
                                    <i className="bi bi-eye"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="col-2">
                        <div className="row h-100">
                            <div className="col-12 p-2 border border-1 d-flex justify-content-between flex-column">
                                <img className="img-fluid w-100 " src="drone.png" alt="" />
                                <div>
                                    <p className="drone mb-2">Bose Sport Earbuds - Wireless Earphones - Bluetooth In Ear...</p>
                                    <span className="text-info">$2,300</span>
                                </div>
                            </div>
                            <div className="col-12 p-2 border border-1 d-flex justify-content-between flex-column">
                                <img className="img-fluid w-100 " src="phone1.png" alt="" />
                                <div>
                                    <p className="drone mb-2">Bose Sport Earbuds - Wireless Earphones - Bluetooth In Ear...</p>
                                    <span className="text-info">$2,300</span>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div className="col-2">
                        <div className="row h-100">
                            <div className="col-12 p-2 border border-1 d-flex justify-content-between flex-column">
                                <img className="img-fluid w-100 " src="phone2.png" alt="" />
                                <div>
                                    <p className="drone mb-2">Bose Sport Earbuds - Wireless Earphones - Bluetooth In Ear...</p>
                                    <span className="text-info">$2,300</span>
                                </div>
                            </div>
                            <div className="col-12 p-2 border border-1 d-flex justify-content-between flex-column">
                                <img className="img-fluid w-100 " src="drone1.png" alt="" />
                                <div>
                                    <p className="drone mb-2">Bose Sport Earbuds - Wireless Earphones - Bluetooth In Ear...</p>
                                    <span className="text-info">$2,300</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-2">
                        <div className="row h-100">
                            <div className="col-12 p-2 border border-1 d-flex justify-content-between flex-column">
                                <img className="img-fluid w-100 " src="gaming.png" alt="" />
                                <div>
                                    <p className="drone mb-2">Bose Sport Earbuds - Wireless Earphones - Bluetooth In Ear...</p>
                                    <span className="text-info">$2,300</span>
                                </div>
                            </div>
                            <div className="col-12 p-2 border border-1 d-flex justify-content-between flex-column">
                                <img className="img-fluid w-100 " src="monitor.png" alt="" />
                                <div>
                                    <p className="drone mb-2">Bose Sport Earbuds - Wireless Earphones - Bluetooth In Ear...</p>
                                    <span className="text-info">$2,300</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-2">
                        <div className="row h-100">
                            <div className="col-12 p-2 border border-1 d-flex justify-content-between flex-column">
                                <img className="img-fluid w-100" src="headphone.png" alt="" />
                                <div>
                                    <p className="drone mb-2">Bose Sport Earbuds - Wireless Earphones - Bluetooth In Ear...</p>
                                    <span className="text-info">$2,300</span>
                                </div>
                            </div>
                            <div className="col-12 p-2 border border-1 d-flex justify-content-between flex-column">
                                <img className="img-fluid w-100 " src="joy.png" alt="" />
                                <div>
                                    <p className="drone mb-2">Bose Sport Earbuds - Wireless Earphones - Bluetooth In Ear...</p>
                                    <span className="text-info">$2,300</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div >
        </>
    );
}