
function CartPage () {

    return(

        <div className="alt_wrap">
            <section className="section1">
  <div className="box-container width-holder" id="pp-first-container" style={{width: '71.5%', marginTop: 30, marginBottom: 50}}>
    <div className="box-container orderPageStyle cartStyle-l" id="items-box" style={{justifyContent:"start",marginTop:0}}>
      <div className="head">
        <h1>Cart(3)</h1>
      </div>
      <div className="filler" id="parent-box"> 
        <div className="envelope">
          <span>
            <div className="tie">
              <img src="/static/shirt.jpg" alt />
              <div className="topDown">
                <p>TOUPHY Sports Short Sleeve T-Shirt &amp; Shorts Set - 2 Piece - Black </p>
                <h3>Seller: <b>Touphy</b></h3>
                <h3>In stock</h3>
                <div className="remove">
                  <img src="/static/remove.png" alt />
                  <p>Remove</p>
                </div>
              </div>
            </div>
            <div className="topDown">
              <h4>GH₵ 60.50</h4>
              <div className="dis">
                <s>GH₵ 69.19</s>
                <p className="discount">20%</p>
              </div>
              <form action>
                <input className="reduce-item" id="reduce" type="button" defaultValue="-" />
                <p id="counter">1</p>
                <input className="increase-item" id="increase" type="button" defaultValue="+" />
              </form>
            </div>
          </span>
        </div>
      </div>
    </div>
    <div className="box-container" id="right-info-straight" style={{width: 'auto', flexDirection: 'column', justifyContent: 'unset', rowGap: 20}}>
      <div className="box-container try cartStyle-r" id="pp-DandV" style={{flexDirection: 'column', width: 'auto',marginBottom:"0px"}}>
        <div className="head">
          <h1>CART SUMMARY</h1>
        </div>
        <div className="envelope" style={{width: 300}}>
          <div className="topDown">
            <div className="subTotal">
              <p>subtotal</p>
              <h4>GH₵ 234.00</h4>
            </div>
            <h3>Delivery fees not included yet.</h3>
          </div>
        </div>
        <div className="horizontal-line" />
        <div className="envelope border-set" style={{width: 300, padding: 0}}>
          <div className="head">
            <p>Free Delivery</p>
          </div>
          <div className="topDown">
            <h1>SOSCOM EXPRESS</h1>
            <h3>Soscom Express items are eligible for free delivery.</h3>
          </div>
        </div>
        <div className="horizontal-line" />
        <a className="checkout-btn" href="/checkoutpage">
          checkout(GH₵ 234.00)
        </a>
      </div>
      <div className="box-container try cartStyle-r" id="pp-DandV" style={{flexDirection: 'column', width: 'auto'}}>
        <div className="topDown" style={{margin: 10}}>
          <h3 style={{fontWeight: 500, fontSize: 16}}>Returns are easy</h3>
          <p style={{fontSize: 14}}>Free 7 days return if eligible Details</p>
        </div>
      </div>
    </div>
  </div>
  <div className="box-container" id="items-box">
    <div className="header">
      <div className="image-n-text">
        <h3>Recently Viewed</h3>
      </div>
      <a href="/html/allproductspage.html">
        <div className="image-n-text">
          <p style={{fontSize: 15, marginRight: 5}}>See All</p>
          <p style={{fontSize: 13}}>❯</p>
        </div>
      </a>
    </div>
    <div className="product-box">
      <a href="/productdetail">
        <div className="box" id="box6">
          <p>-32%</p>
          <img src="/static/shirt.jpg" alt="gear up" />
          <div className="prod-info-box">
            <span>TOUPHY 2 PCS Short Sl...</span>
            <h5>GHC 60.50</h5>
            <s>GH₵ 69.19 - GH₵ 71.94</s>
          </div>
        </div> 
      </a>
      <a href="/html//productdetail">
        <div className="box" id="box6">
          <p>-32%</p>
          <img src="/static/shirt.jpg" alt="gear up" />
          <div className="prod-info-box">
            <span>TOUPHY 2 PCS Short Sl...</span>
            <h5>GHC 60.50</h5>
            <s>GH₵ 69.19 - GH₵ 71.94</s>
          </div>
        </div> 
      </a> 
      <a href="/productdetail">
        <div className="box" id="box6">
          <p>-32%</p>
          <img src="/static/shirt.jpg" />
          <div className="prod-info-box">
            <span>TOUPHY 2 PCS Short Sl...</span>
            <h5>GHC 60.50</h5>
            <s>GH₵ 69.19 - GH₵ 71.94</s>
          </div>
        </div> 
      </a>
      <a href="/productdetail">
        <div className="box" id="box6">
          <p>-32%</p>
          <img src="/static/shirt.jpg" />
          <div className="prod-info-box">
            <span>TOUPHY 2 PCS Short Sl...</span>
            <h5>GHC 60.50</h5>
            <s>GH₵ 69.19 - GH₵ 71.94</s>
          </div>
        </div> 
      </a> 
      <a href="/productdetail">
        <div className="box" id="box6">
          <p>-32%</p>
          <img src="/static/shirt.jpg" />
          <div className="prod-info-box">
            <span>TOUPHY 2 PCS Short Sl...</span>
            <h5>GHC 60.50</h5>
            <s>GH₵ 69.19 - GH₵ 71.94</s>
          </div>
        </div> 
      </a> 
      <a href="/productdetail">
        <div className="box" id="box6">
          <p>-32%</p>
          <img src="/static/shirt.jpg" />
          <div className="prod-info-box">
            <span>TOUPHY 2 PCS Short Sl...</span>
            <h5>GHC 60.50</h5>
            <s>GH₵ 69.19 - GH₵ 71.94</s>
          </div>
        </div> 
      </a>
      <a href="/productdetail">
        <div className="box" id="box6">
          <p>-32%</p>
          <img src="/static/shirt.jpg" />
          <div className="prod-info-box">
            <span>TOUPHY 2 PCS Short Sl...</span>
            <h5>GHC 60.50</h5>
            <s>GH₵ 69.19 - GH₵ 71.94</s>
          </div>
        </div> 
      </a>
      <a href="/productdetail">
        <div className="box" id="box6">
          <p>-32%</p>
          <img src="/static/shirt.jpg" />
          <div className="prod-info-box">
            <span>TOUPHY 2 PCS Short Sl...</span>
            <h5>GHC 60.50</h5>
            <s>GH₵ 69.19 - GH₵ 71.94</s>
          </div>
        </div> 
      </a>
      <a href="/productdetail">
        <div className="box" id="box6">
          <p>-32%</p>
          <img src="/static/shirt.jpg" />
          <div className="prod-info-box">
            <span>TOUPHY 2 PCS Short Sl...</span>
            <h5>GHC 60.50</h5>
            <s>GH₵ 69.19 - GH₵ 71.94</s>
          </div>
        </div> 
      </a>
      <a href="/productdetail">
        <div className="box" id="box6">
          <p>-32%</p>
          <img src="/static/shirt.jpg" />
          <div className="prod-info-box">
            <span>TOUPHY 2 PCS Short Sl...</span>
            <h5>GHC 60.50</h5>
            <s>GH₵ 69.19 - GH₵ 71.94</s>
          </div>
        </div> 
      </a>
      <a href="/productdetail">
        <div className="box" id="box6">
          <p>-32%</p>
          <img src="/static/shirt.jpg" />
          <div className="prod-info-box">
            <span>TOUPHY 2 PCS Short Sl...</span>
            <h5>GHC 60.50</h5>
            <s>GH₵ 69.19 - GH₵ 71.94</s>
          </div>
        </div> 
      </a>
      <a href="/productdetail">
        <div className="box" id="box6">
          <p>-32%</p>
          <img src="/static/shirt.jpg" />
          <div className="prod-info-box">
            <span>TOUPHY 2 PCS Short Sl...</span>
            <h5>GHC 60.50</h5>
            <s>GH₵ 69.19 - GH₵ 71.94</s>
          </div>
        </div> 
      </a>
      <a href="/productdetail">
        <div className="box" id="box6">
          <p>-32%</p>
          <img src="/static/shirt.jpg" />
          <div className="prod-info-box">
            <span>TOUPHY 2 PCS Short Sl...</span>
            <h5>GHC 60.50</h5>
            <s>GH₵ 69.19 - GH₵ 71.94</s>
          </div>
        </div> 
      </a>
      <a href="/productdetail">
        <div className="box" id="box6">
          <p>-32%</p>
          <img src="/static/shirt.jpg" />
          <div className="prod-info-box">
            <span>TOUPHY 2 PCS Short Sl...</span>
            <h5>GHC 60.50</h5>
            <s>GH₵ 69.19 - GH₵ 71.94</s>
          </div>
        </div> 
      </a>
      <a href="/productdetail">
        <div className="box" id="box6">
          <p>-32%</p>
          <img src="/static/shirt.jpg" />
          <div className="prod-info-box">
            <span>TOUPHY 2 PCS Short Sl...</span>
            <h5>GHC 60.50</h5>
            <s>GH₵ 69.19 - GH₵ 71.94</s>
          </div>
        </div> 
      </a>
      <a href="/productdetail">
        <div className="box" id="box6">
          <p>-32%</p>
          <img src="/static/shirt.jpg" />
          <div className="prod-info-box">
            <span>TOUPHY 2 PCS Short Sl...</span>
            <h5>GHC 60.50</h5>
            <s>GH₵ 69.19 - GH₵ 71.94</s>
          </div>
        </div> 
      </a>
    </div>
    <button className="previous-btn">❮</button>
    <button className="next-btn">❯</button>
  </div>
</section>

        </div>
    );
}

export default CartPage