


function CheckoutPage (){

    return(
        <>
            
                <div>
  <section className="section1">
    <div className="nav" style={{marginBottom: 0}}>
      <div className="box-container check-custom" id="top-box-container">
        <div>
          <a href="/"><img className="logo" src="/static/logonobg.png" width="90px" height="70px" /></a>
        </div>
        <div className="mid">
          <h3>Select Payment</h3>
        </div>
        <div className="end">
          <div className="end-inside">
            <img src="/static/callsupport.png" alt />
            <div className="topDown">
              <h3>Select Payment</h3>
              <a href="/html/helpcenter.html">Contact us</a>
            </div>
          </div>
          <div className="end-inside">
            <img src="/static/return.png" alt />
            <div className="topDown">
              <h3>Easy</h3>
              <h3>Returns</h3>
            </div>
          </div>
          <div className="end-inside">
            <img src="/static/securepay.png" alt />
            <div className="topDown">
              <h3>Secure</h3>
              <h3>Payments</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* END OF NAV */}
  <section className="section1">
    {/* PAYMENT AND DELIVERY DETAILS */}
    <div className="box-container" id="pp-first-container" style={{width: '71.5%', marginTop: 110, marginBottom: 50}}>
      <div className="seal">
        <div className="box-container orderPageStyle cartStyle-l checkout-box" id="items-box" style={{width: 'auto', maxWidth: 'unset', flexDirection: 'column', padding: 0, margin: 0, height: 'fit-content'}}>
          {/* 1.CUSTOMER ADDRESS */}
          <div className="head checkout-head">
            <img src="/static/checkmark.png " alt />
            <h1>1.CUSTOMER ADDRESS</h1>
            <a href>
              <p>change ❯</p>
            </a>
          </div>
          <div className="envelope">
            <span>
              <div className="topDown">
                <p>Mark Soyiri</p>
                <h3>Tuobodom Magazine , P.O. box 21 | Bono East - Techiman | +233 507478237</h3>
              </div>
            </span>
          </div>
        </div>
        {/* 2.DELIVERY ADDRESS AND DETAILS */}
        <div className="box-container orderPageStyle cartStyle-l checkout-box" id="items-box" style={{width: 'auto', maxWidth: 'unset', flexDirection: 'column', padding: 0, margin: 0, height: 'fit-content'}}>
          <div className="head checkout-head">
            <img src="/static/checkmark.png " alt />
            <h1>2.DELIVERY DETAILS</h1>
            <a href>
              <p>change ❯</p>
            </a>
          </div>
          <div className="Checkoutenvelope">
            <span style={{rowGap: 20,padding:"10px"}}>
              <div className="topDown">
                <p>Pick-up Station</p>
                <h3>Delivery between <b>21 August</b> and <b>28 August.</b></h3>
              </div>
              <span style={{border: '1px solid rgb(208, 208, 208)', borderRadius: 5, paddingLeft: 0}}>
                <div className="pickup-heading">
                  <p style={{paddingLeft: 5}}>Pick-up Station</p>
                </div>
                <div className="horizontal-line" />
                <div className="topDown">
                  <h3>Soscom Pickup Station Techiman Holy Family <br />
                    Mortuary road Techiman(Family hospital), Opposite Techiman Holy Family Hospital Mortuary gate | Bono East - Techiman</h3>
                </div>
              </span>
              <span style={{border: '1px solid rgb(208, 208, 208)', borderRadius: 5, paddingLeft: 0}}>
                <div className="pickup-heading">
                  <div className="topDown">
                    <p>Pick-up Station</p>
                    <h3>Delivery between <b>21 August</b> and <b>28 August.</b></h3>
                  </div>
                </div>
                <div className="horizontal-line" />
                <div className="pickup-heading">
                  <img src="/static/shirt.jpg" alt />
                  <div className="topDown">
                    <h3>TOUPHY Sports Short Sleeve T-Shirt &amp; Shorts Set - 2 Piece - Black</h3>
                    <h3>GH₵ 75.90</h3>
                  </div>
                </div>
              </span>
            </span>
          </div>
        </div>
        {/* 3.PAYMENT METHOD */}
        <div className="box-container orderPageStyle cartStyle-l checkout-box" id="items-box" style={{width: 'auto', maxWidth: 'unset', flexDirection: 'column', padding: 0, margin: 0, height: 'fit-content'}}>
          <div className="head checkout-head">
            <img src="/static/checkmark.png " alt />
            <h1>3.PAYMENT METHOD</h1>
            <a href>
              <p>change ❯</p>
            </a>
          </div>
          <div className="envelope border">
            <span>
              <p>Payment on delivery</p>
              <div className="pay-opt">
                <input type="radio" />
                <div className="topDown">
                  <p>Pay on delivery/Pick Up</p>
                  <h3>Pay by Mobile Money, Card, or Cash at the point of Delivery or Pickup</h3>
                </div>
              </div>
            </span>
          </div>
          <div className="horizontal-line" />
          <div className="envelope border">
            <span>
              <p>Pre-Pay Now</p>
              <div className="pay-opt">
                <input type="radio" />
                <div className="topDown">
                  <p>Pay with card</p>
                </div>
              </div>
            </span>
          </div>
          <div className="envelope img-reset">
            <span style={{border: '1px solid rgb(208, 208, 208)', borderRadius: 5, paddingLeft: 0}}>
              <div className="balance">
                <img src="/static/wallet.png" alt />
                <p>Soscom store credit balance:GH₵ 0.00</p>
              </div>
              <div className="horizontal-line" />
              <div className="topDown">
                <h3>Payment method may not be available based on your issuing bank</h3>
                <h3>You will be redirected to our payment platform to complete your purchase.</h3>
              </div>
              <div className="horizontal-line" />
              <div className="card-type">
                <p>We accept:</p>
                <img src="/static/visa.png" alt />
              </div>
            </span>
            <div className="horizontal-line" />
          </div>
          <div className="envelope border">
            <span>
              <div className="pay-opt">
                <input type="radio" />
                <div className="topDown">
                  <p>Bank Deposit/Transfer</p>
                  <h3>Pay by Mobile Money, Card, or Cash at the point of Delivery or Pickup</h3>
                </div>
              </div>
            </span>
          </div>
          <div className="horizontal-line" />
          {/* MOBILE MONEY SELECTION */}
          <div className="envelope border">
            <span>
              <p>Mobile Money</p>
              <div className="pay-opt">
                <input type="radio" name="payment-mtd" id="mtn" />
                <label htmlFor="mtn">
                  <div className="topDown">
                    <p>Mtn Mobile Money <img src="/static/mtnlogo.png" alt /></p>
                  </div>
                </label>
              </div>
              <div className="horizontal-line" />
              <div className="pay-opt">
                <input type="radio" name="payment-mtd" id="airteltigo" />
                <label htmlFor="airteltigo">
                  <div className="topDown">
                    <p>AirtelTigo Mobile Money <img src="/static/airteltigo.png" alt /></p>
                  </div>
                </label>
              </div>
              <div className="horizontal-line" />
              <div className="pay-opt">
                <input type="radio" name="payment-mtd" id="telecel" />
                <label htmlFor="telecel">
                  <div className="topDown">
                    <p>Telecel Mobile Money <img src="/static/telecel.png" alt /></p>
                  </div>
                </label>
              </div>
              <div className="confirm-payment">
                confirm payment
              </div>
            </span>
          </div>
          {/* MMS END */}
        </div>
        {/* PM END */}
        {/* HOMEPAGE LINK */}
        <a className="continue-shopping" href="/">❮ Go back &amp; continue shopping</a>
      </div>
      <div className="box-container" id="right-info-straight" style={{width: 'auto'}}>
        <div className="box-container try cartStyle-r" id="pp-DandV" style={{flexDirection: 'column', width: 'auto'}}>
          <div className="head">
            <h1>Order Summary</h1>
          </div>
          <div className="envelope" style={{width: 300}}>
            <div className="topDown">
              <div className="subTotal">
                <p>Item's total(3)</p>
                <h4>GH₵ 234.00</h4>
              </div>
              <div className="subTotal">
                <p>Delivery fee</p>
                <h4>GH₵ 34.00</h4>
              </div>
              <div className="subTotal">
                <p>Free Delivery</p>
                <h4>-GH₵ 24.00</h4>
              </div>
              <div className="horizontal-line" />
              <div className="subTotal">
                <p>Total</p>
                <h4>GH₵ 234.00</h4>
              </div>
            </div>
          </div>
          <div className="horizontal-line" />
          <div className="voucher">
            <div className="voucher-entry">
              <img src="/static/voucher.png" alt />
              <input type="text" placeholder="Enter code here" />
            </div>
            <p>APPLY</p>
          </div>
          <div className="horizontal-line" />
          <a className="checkout-confirm" href>
            Confirm Order
          </a>
          <div className="terms-n-condition">
            <p>(Proceeding means concent to our<a href> Terms &amp; conditions</a>)</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>

            
        </>
    );
}

export default CheckoutPage