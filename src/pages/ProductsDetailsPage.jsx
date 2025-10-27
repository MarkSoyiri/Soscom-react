

function ProductDetailsPage () {

    return (
        <>
       
  
  <section className="section1"style={{paddingTop:"100px"}}>
    <div className="box-container"  style={{display:"flex",padding:0,boxShadow:"none"}}>
      <div className="box-container" id="left-info-straight" style={{flexDirection:"column",width:"auto",padding:"0px",rowGap:"20px",boxShadow:"none"}}>
        <div className="box-container" id="pp-products-info" style={{width:"100%",padding:0}}>
          {/* PRODUCT PREVIEW SIDE */}
          <div className="product-preview" style={{padding:"5px"}}>
            <div className="product-pic-box">
              <img src="/static/shirt.jpg" alt="gear up" />
            </div>
            <div className="product-info-column" style={{border: 'none'}}>
              <h2 style={{fontSize: 16, fontWeight: 400}}>SHARE THIS PRODUCT</h2>
              <div className="product-info-row" style={{display:"flex",columnGap:"10px"}}>
                <a href>
                  <div className="star">
                    <img className="bef" src="/static/facebooklogo.png" alt width="30px" height="30px" />
                  </div>
                </a>
                <a href>
                  <div className="star">
                    <img className="bef" src="/static/x.png" alt width="30px" height="30px" />
                  </div>
                </a>
                <a href>
                  <div className="star">
                    <img className="bef" src="/static/whatsapplogo.png" alt width="30px" height="30px" />
                  </div>
                </a>
              </div>
            </div>
          </div>
          {/* MAIN PRODUCT DETAILS */}
          <div className="inside-product-info" style={{padding:"5px"}}>
            <div className="product-info-row" style={{display:"flex",width:"100%"}}>
              <div className="product-info-column" style={{border: 'none', marginBottom: 0, paddingBottom: 0,display:"flex",flexDirection:"column",}}>
                <div className="product-info-row">
                  <a id="store-link" href="/html/brandshoppage.html">Official Store</a>
                  {/* <a id="store-link" href="/html/brandshoppage.html">Call to order</a> */}
                </div>
                <h3>TOUPHY Sports Short Sleeve T-Shirt &amp; Shorts Set - 2 Piece - Black</h3>
                <div className="product-info-row border-bottom" style={{paddingBottom: 5}}>
                  <h3>Brand: <a id="direct-link" href="/html/brandshoppage.html"> TOUPHY</a> | <a id="direct-link" href="/html/brandshoppage.html">Similar products from brand</a></h3>
                </div>
                <div className="product-info-row">
                  <h2>GH₵ 75.90</h2>
                  <s>GH₵ 107.91</s>
                  <p>-32%</p>
                </div>
                <p style={{backgroundColor: 'transparent', color: 'rgb(149, 145, 145)'}}>In stock</p>
                <span style={{fontSize: 13}}>+ delivery from GH₵ 11.00 (free delivery if order above GH₵ 150.00) to Tema</span>
                <div className="product-info-row border-bottom">
                  <div className="star">
                    <img className="bef" src="/static/hollowstar.png" alt width="20px" height="20px" />
                    <img className="aft" src="/static/filledstar.png" alt width="20px" height="20px" />
                  </div>
                  <div className="star">
                    <img className="bef" src="/static/hollowstar.png" alt width="20px" height="20px" />
                    <img className="aft" src="/static/filledstar.png" alt width="20px" height="20px" />
                  </div>
                  <div className="star">
                    <img className="bef" src="/static/hollowstar.png" alt width="20px" height="20px" />
                    <img className="aft" src="/static/filledstar.png" alt width="20px" height="20px" />
                  </div>
                  <div className="star">
                    <img className="bef" src="/static/hollowstar.png" alt width="20px" height="20px" />
                    <img className="aft" src="/static/filledstar.png" alt width="20px" height="20px" />
                  </div>
                  <div className="star">
                    <img className="bef" src="/static/hollowstar.png" alt width="20px" height="20px" />
                    <img className="aft" src="/static/filledstar.png" alt width="20px" height="20px" />
                  </div> 
                </div>
                <div className="product-info-column">
                  <h3>VARIATION AVAILABLE</h3> 
                  <div className="product-info-row">
                    <h4>M</h4>
                    <h4>L</h4>
                    <h4>XL</h4>
                    <h4>XXL</h4>
                    <h4>XXXL</h4>
                    <h4>XXXXL</h4>
                  </div>
                  <a href="/cartpage"><div className="addCart">
                      <img src="/static/addcart.png" alt="cart" />
                      <button>Add to Cart</button>
                    </div></a>
                </div>
                <h3>PROMOTIONS</h3>
                <a href="/cartpage">
                  <div className="product-info-row" style={{paddingBottom: 0}}>
                    <img src="/static/pickup.png" alt="pickup" width="30px" height="30px" />
                    <p>Enjoy cheaper delivery fee when you select a pickup station at checkout</p>
                  </div>
                </a>
                <a href="/cartpage">
                  <div className="product-info-row">
                    <img src="/static/send.png" alt="pickup" width="30px" height="30px" />
                    <p>Free Delivery in Accra and Kumasi for Orders above GHC150. Pick-up stations exclusively!</p>
                  </div>
                </a>
              </div>
              <img className="wish" src="/static/heart.png" alt width="30px" height="30px" />
            </div>
          </div>
        </div>
        <div className="box-container" id="pp-second-container" style={{width:"100%",padding:0}}>
          <div className="product-info-column">
            <div className="head">
              <h2>Product details</h2>
            </div>
            <div className="pic-details">
              <img src="../static/shirt.jpg" alt />
              <img src="../static/shirt.jpg" alt />
              <img src="../static/shirt.jpg" alt />
            </div>
            <div className="text-details">
              <p>
                Enhance your fashion sense with this bold slim fit sports suit tailored to give you that up-to-date casual look.
                It has a drawstring closure, and two side pockets to carry your on-the-go items. 
                It packs a soft, absorbent cotton blend fabric, and a close-fitting at the waist.
              </p> 
              <p>
                Order now on <b>Soscom Ghana</b> at the best price and have it delivered right at your doorstep.
              </p>
              <h4>NOTE:</h4>
              <ul>
                <li>Due to the difference between different monitors, the picture may not reflect the actual color of the item. We guarantee the style is the same as shown in the pictures.</li>
                <li>Due to the manual measurement and different measurement methods, please allow 1-3cm deviation. Thanks.</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="box-container specific" id="pp-second-container" style={{width:"100%",padding:0}}>
          <div className="product-info-column">
            <div className="head">
              <h2>Specifications</h2>
            </div>
            <div className="pic-details" id="spec-container">
              <div className="text-details" id="spec-box">
                <div className="head">
                  <h2>KEY FEATURES</h2>
                </div>
                <ul>
                  <li>Colour: Black</li>
                  <li>Material: cotton</li>
                  <li>Style: Slim-fit</li>
                  <li>No Of Pockets: Two Side Pockets</li>
                  <li>Closure: Slip-on/ Drawstring</li>
                </ul>
              </div>
              <div className="text-details" id="spec-box">
                <div className="head">
                  <h2>KEY FEATURES</h2>
                </div>
                <ul>
                  <li>Colour: Black</li>
                  <li>Material: cotton</li>
                  <li>Style: Slim-fit</li>
                  <li>No Of Pockets: Two Side Pockets</li>
                  <li>Closure: Slip-on/ Drawstring</li>
                </ul>
              </div>
              <div className="text-details" id="spec-box">
                <div className="head">
                  <h2>KEY FEATURES</h2>
                </div>
                <ul>
                  <li><b>SKU:</b> FA114MW2GX7CYNAFAMZ</li>
                  <li><b>Production Country:</b> China</li>
                  <li><b>Weight (kg):</b> 0.5</li>
                  <li><b>Color:</b> Black</li>
                  <li><b>Main Material:</b> cotton</li>
                  <li><b>Shop Type:</b> Soscom Mall</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="box-container" id="right-info-straight" style={{display:"flex",flexDirection:"column",justifyContent:"start",padding:0,width:"auto",rowGap:"10px",boxShadow:"none"}} >
        <div className="box-container" id="pp-DandV" style={{width:"260px"}}>
          <div className="info-column">
            <div className="head">
              <h2>DELIVERY &amp; RETURNS</h2>
            </div>
            <div className="info-column" style={{paddingBottom: 5, borderBottom: '1px solid rgb(225, 225, 225)'}}>
              <img src="/static/logonobg.png" alt width="60px" height="60px" />
              <p style={{marginLeft: 5}}>Instant delivery in main cities. <a href> Details</a></p>
            </div>
            <div className="info-column" style={{rowGap: 10, padding: 5, width: 'auto', marginBottom: 5}}>
              <h2>Choose your location</h2>
              <select name="country" id="country">
                <option value>Greater Accra</option>
                <option value>Eastern Region</option>
                <option value>Ashanti</option>
                <option value>Western Region</option>
                <option value>Central Region</option>
                <option value>Bono Region</option>
                <option value>Bono East</option>
                <option value>Ahafo</option>
                <option value>Northen</option>
                <option value>Oti</option>
              </select>
              <select name="country" id="country">
                <option value>Ablekuma</option>
                <option value>Spintex</option>
                <option value>Cape</option>
                <option value>Circle</option>
                <option value>Kasoa</option>
                <option value>Tech</option>
                <option value>Anloga</option>
                <option value>Taadi</option>
                <option value>Apremdu</option>
                <option value>Anaji</option>
              </select>
            </div>
            <div className="info-row">
              <div className="pic-box">
                <img src="/static/pickup.png" alt width="40px" height="40px" />
              </div>
              <div className="info-column" style={{rowGap: 10, padding: 5, width: 'auto', marginBottom: 5}}>
                <h2>Pickup Station</h2>
                <p>Delivery GH₵ 11.00 (free delivery if order above GH₵ 150.00)</p>
                <p>Ready for pickup between 07 August and 08 August if you place your order within the next 3hrs 28mins</p>
                <a id="details" href>Details</a>
              </div>
            </div>
            <div className="info-row">
              <div className="pic-box">
                <img src="/static/delivery.png" alt width="40px" height="40px" />
              </div>
              <div className="info-column" style={{rowGap: 10, padding: 5, width: 'auto', marginBottom: 5}}>
                <h2>Door Delivery</h2>
                <p>Delivery Fees GH₵ 25.00</p>
                <p>Ready for delivery between 07 August and 08 August if you place your order within the next 3hrs 28mins</p>
                <a id="details" href>Details</a>
              </div>
            </div>
            <div className="info-row">
              <div className="pic-box">
                <img src="/static/return.png" alt width="40px" height="40px" />
              </div>
              <div className="info-column" style={{rowGap: 10, padding: 5, width: 'auto', marginBottom: 5}}>
                <h2>Return Policy</h2>
                <p>Free return within 15 days for all eligible items.<a href>Details</a></p>
              </div>
            </div>
          </div>
        </div>
        <div className="box-container" id="pp-DandV" style={{paddingBottom: 0, height: 'auto'}}>
          <div className="info-column" style={{width: '100%', marginBottom: 0, borderRadius: 5}}>
            <div className="indi" style={{borderTopLeftRadius: 5, borderTopRightRadius: 5}}>
              <img src="/static/products.png" alt />
              <p style={{fontSize: 16}}>Product details</p>
            </div>
            <div className="indi">
              <img src="/static/specs.png" alt />
              <p style={{fontSize: 16}}>Specifications</p>
            </div>
            <div className="indi" style={{borderBottomLeftRadius: 5, borderBottomRightRadius: 5}}>
              <img src="/static/feedback.png" alt />
              <p style={{fontSize: 16}}>Verified Customer Feedback</p>
            </div>
          </div>
        </div>
        <div className="box-container" id="pp-DandV" style={{paddingBottom: 0, height: 'auto',width: '100%'}}>
          <div className="info-column" style={{width: '100%', marginBottom: 0, borderRadius: 5, alignItems: 'center'}}>
            <p style={{fontSize: 16}}>Questions about this product?</p>
            <a href="/html//html/helpcenter.html">
              <div className="indi" style={{width: 'fit-content', justifyContent: 'center', borderRadius: '5PX', padding: 5, marginBottom: 5}}>
                <img src="/static/livechat.png" alt width="15px" style={{marginRight: 5, marginLeft: 0}} />
                <p style={{fontSize: 16, color: 'rgb(21, 101, 192)'}}>Chat</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
    <div className="box-container" id="items-box">
      <div className="header" style={{backgroundColor: 'white'}}>
        <div className="image-n-text" style={{color: 'black'}}>
          <h3>Recently Viewed</h3>
        </div>
        <a href="/allproducts">
          <div className="image-n-text" style={{color: 'black'}}>
            <p style={{fontSize: 15, marginRight: 5}}>See All</p>
            <p style={{fontSize: 13}}>❯</p>
          </div>
        </a>
      </div>
      <div className="product-box">
        <a href="/productdetail">
          <div className="box" id="box6">
            <p>-32%</p>
            <img src="../static/shirt.jpg" alt="gear up" />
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
            <img src="../static/shirt.jpg" alt="gear up" />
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
            <img src="../static/shirt.jpg" />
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
            <img src="../static/shirt.jpg" />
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
            <img src="../static/shirt.jpg" />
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
            <img src="../static/shirt.jpg" />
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
            <img src="../static/shirt.jpg" />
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
            <img src="../static/shirt.jpg" />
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
            <img src="../static/shirt.jpg" />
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
            <img src="../static/shirt.jpg" />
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
            <img src="../static/shirt.jpg" />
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
            <img src="../static/shirt.jpg" />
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
            <img src="../static/shirt.jpg" />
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
            <img src="../static/shirt.jpg" />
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
            <img src="../static/shirt.jpg" />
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
            <img src="../static/shirt.jpg" />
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
  {/* PRE-FOOTER */}
  <section className="section1" id="section2">
    <div className="box-container" id="pre-footer-box">
      <div className="soscom">
        <img src="/static/logonobg.png" alt="soscomlogo" width="150px" height="150px" />
      </div>
      <div className="innerbox">
        <h2>New to Soscom?</h2>
        <p>Subscribe to our newsletter to get updates on our latest offers!</p>
        <div className="email-box">
          <div className="put-email">
            <img id="mail" src="/static/mailgrey.png" alt="search" width="25px" height="25px" />
            <input type="email" id="email" name="email" placeholder="Enter E-mail Here" />   
          </div>
          <button name="subscribe" value="subscribe" id="subscribe">Subscribe</button>
        </div>
        <div className="terms">
          <input type="checkbox" id="checkbox" name="checkbox" />
          <div className="terms-txt">
            <p>I agree to Soscom’s Privacy and Cookie Policy. You can unsubscribe from newsletters at <br /> any time.</p>
            <a href>I accept the legal terms</a>
          </div>
        </div>
      </div>
      <div className="innerbox" id="socials">
        <div className="terms">
          {/* <img sty src="/static/logonobg.png" alt="soscomlogo" width="50px" height="50px"> */}
          <h1>Follow Us:</h1>
        </div>
        <div className="email-box" id="socials-logo">
          <a href><img src="/static/facebooklogo.png" /></a>
          <a href><img src="/static/x.png" /></a>
          <a href><img src="/static/tiktoklogo.png" /></a>
          <a href><img src="/static/instagram.png" /></a>
        </div>
      </div>
    </div>
  </section>


        </>
    );
}

export default ProductDetailsPage