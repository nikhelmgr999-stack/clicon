export default function Hero() {
    return (
        <>
            <div className="container">
                <div className="row mt-4 bg-light">

                    <div className="col-8 p-0">

                        <div className="row">
                            <div className="col-6 hero p-0">
                                <div className="child p-5">
                                    <p className="text-primary m-2">THE BEST TO PLAY</p>
                                    <h2>Xbox Consoles</h2>
                                    <p>Save up to 50% on select Xbox games. Get 3 months of PC Game Pass for $2 USD.</p>
                                    <p className="btn">Shop Now</p>
                                </div>
                            </div>
                            <div className="col-6 p-0">
                                <img src="remote.png" alt="" className="img-fluid" />
                            </div>
                        </div>
                    </div>


                    <div className="col-4 pixel">
                        <div>
                            <div className="row">
                                <div className="col-12 p-0">
                                    <img src="mobile.png" alt="" className="img-fluid" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="row">
                                <div className="col-12 p-0">
                                    <img src="airbud.png" alt="" className="img-fluid" />
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="row mt-4 border border-info border-1 p-3 ">
                   <div className=" col-3 bg-sucess">
                     <img className="img-fluid" src="deliv.png" alt=""/>
                    </div>
                       <div className=" col-3 bg-sucess border-start p-0">
                      <img className="img-fluid" src="cup.png" alt=""/>
                    </div>
                       <div className=" col-3 bg-sucess border-start p-0">
                      <img className="img-fluid" src="pay.png" alt="" />

                    </div>
                       <div className=" col-3 bg-sucess border-start p-0">
                      <img className="img-fluid" src="supp.png" alt="" />
                    </div>
                </div>
            </div>
        </>
    );
}