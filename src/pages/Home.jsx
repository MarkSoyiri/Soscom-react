
function Home () {

    return (
        <>
        
         <div className="alt_wrap" >   
            <div className="box-container" id="first-container" style={{marginTop: 30}}>
              <div className="box">
                <a href="/helpcenterpage">
                  <div className="account-box">
                    <img id="prev" src="/static/fruitblack.png" alt="supermarket" width="17px" height="17px" />
                    <img id="replace" src="/static/fruitblue.png" width="17px" height="17px" />
                    <p style={{fontSize: 13}}>Supermarket</p>
                  </div>
                </a>
                <a href="//allproductspagepage">
                  <div className="account-box">
                    <img id="prev" src="/static/phoneblack.png" alt="supermarket" width="17px" height="17px" />
                    <img id="replace" src="/static/phoneblue.png" width="17px" height="17px" />
                    <p style={{fontSize: 13}}>Phones &amp; Tablets</p>
                  </div>
                </a>
                <a href="page">
                  <div className="account-box">
                    <img id="prev" src="/static/beautyblack.png" alt="supermarket" width="17px" height="17px" />
                    <img id="replace" src="/static/beautyblue.png" width="17px" height="17px" />
                    <p style={{fontSize: 13}}>Health &amp; Beauty</p>
                  </div>
                </a>
                <a href="page">
                  <div className="account-box">
                    <img id="prev" src="/static/homeofficeblack.png" alt="supermarket" width="17px" height="17px" />
                    <img id="replace" src="/static/homeofficeblue.png" width="17px" height="17px" />
                    <p style={{fontSize: 13}}>Home &amp; Office</p>
                  </div>
                </a>
                <a href="page">
                  <div className="account-box">
                    <img id="prev" src="/static/applianceblack.png" alt="supermarket" width="17px" height="17px" />
                    <img id="replace" src="/static/applianceblue.png" width="17px" height="17px" />
                    <p style={{fontSize: 13}}>Appliances</p>
                  </div>
                </a>
                <a href="page">
                  <div className="account-box">
                    <img id="prev" src="/static/electronicsblack.png" alt="supermarket" width="17px" height="17px" />
                    <img id="replace" src="/static/electronicsblue.png" width="17px" height="17px" />
                    <p style={{fontSize: 13}}>Electronics</p>
                  </div>
                </a>
                <a href="page">
                  <div className="account-box">
                    <img id="prev" src="/static/computingblack.png" alt="supermarket" width="17px" height="17px" />
                    <img id="replace" src="/static/computerblue.png" width="17px" height="17px" />
                    <p style={{fontSize: 13}}>Computing</p>
                  </div>
                </a>
                <a href="page">
                  <div className="account-box">
                    <img id="prev" src="/static/dressblack.png" alt="supermarket" width="17px" height="17px" />
                    <img id="replace" src="/static/dressblue.png" width="17px" height="17px" />
                    <p style={{fontSize: 13}}>Fashion</p>
                  </div>
                </a>
                <a href="page">
                  <div className="account-box">
                    <img id="prev" src="/static/gymblack.png" alt="supermarket" width="17px" height="17px" />
                    <img id="replace" src="/static/gymblue.png" width="17px" height="17px" />
                    <p style={{fontSize: 13}}>Sporting</p>
                  </div>
                </a>
                <a href="page">
                  <div className="account-box">
                    <img id="prev" src="/static/babyblack.png" alt="supermarket" width="17px" height="17px" />
                    <img id="replace" src="/static/babyblue.png" width="17px" height="17px" />
                    <p style={{fontSize: 13}}>Baby Products</p>
                  </div>
                </a>
                <a href="page">
                  <div className="account-box">
                    <img id="prev" src="/static/gamingblack.png" alt="supermarket" width="17px" height="17px" />
                    <img id="replace" src="/static/gamingblue.png" width="17px" height="17px" />
                    <p style={{fontSize: 13}}>Gaming</p>
                  </div>
                </a>
                <a href="page">
                  <div className="account-box">
                    <img id="prev" src="/static/othersblack.png" alt="supermarket" width="17px" height="17px" />
                    <img id="replace" src="/static/otherblue.png" width="17px" height="17px" />
                    <p style={{fontSize: 13}}>Other Products</p>
                  </div>
                </a>
              </div>
              {/* END OF LEFT MENU */}
              {/* MIDDLE SLIDER */}
              <div className="slider">
                <div className="slides">
                  <a href="/productdetailspage"><img className="slide" src="/static/sliderpic1.png" alt /></a>
                  <a href="/productdetailspage"><img className="slide" src="/static/sliderpic2.jpg" alt /></a>
                  <a href="/productdetailspage"><img className="slide" src="/static/sliderpic3.png" alt /></a>
                  <a href="/productdetailspage"><img className="slide" src="/static/sliderpic4.jpg" alt /></a>
                  <a href="/productdetailspage"><img className="slide" src="/static/sliderpic5.png" alt /></a>
                </div>
                <div className="button-space" id="left">
                  <button className="prev" onclick="prevSlide()">❮</button>
                </div>
                <div className="button-space" id="right">
                  <button className="next" onclick="nextSlide()">❯</button>
                </div>
              </div>
              {/* END OF SLIDER */}
              {/* RIGHT MENU */}
              <div className="right-box">
                <div className="box" id="mini-box">
                  <a href="/html/helpcenter.html">
                    <div className="contact-box">
                      <img src="/static/whatsapplogo.png" alt="whatsapplogo" width="40px" height="40px" />
                      <div className="number-box">
                        <h3 style={{fontWeight: 500, fontSize: 15}}>CALL/WHATSAPP</h3> 
                        <p style={{fontSize: 14}}>050 747 8237</p> 
                      </div>
                    </div>
                  </a>
                  <a href="/html/brandshoppage.html">
                    <div className="contact-box">
                      <img src="/static/shop.png" alt="shop" width="40px" height="40px" />
                      <div className="number-box">
                        <h3 style={{fontWeight: 500, fontSize: 15}}>OFFICIAL STORE</h3> 
                        <p style={{fontSize: 14}}>Buy from Official Brands</p> 
                      </div>
                    </div>
                  </a>
                  <a href="/cartpage">
                    <div id="last" className="contact-box">
                      <img src="/static/track.png" alt="track order" width="40px" height="40px" />
                      <div className="number-box">
                        <h3 style={{fontWeight: 500, fontSize: 15}}>TRACK YOUR ORDER</h3> 
                        <p style={{fontSize: 14}}>Stay up to date</p> 
                      </div>
                    </div>
                  </a>
                </div>
                <a href="page">
                  <div className="box" id="mini-box">
                    <img src="/static/gear up.gif" alt="gear up" style={{borderRadius: 5}} height="100%" />
                  </div>
                </a>
              </div>
            </div>
            {/* END OF RIGHT MENU */}
            {/* QUICK LINK BOXES */}
            <div className="box-container lb-white-bg" id="second-container">
              <div className="box" id="box1">
                <a href="/allproductspage">
                  <img src="/static/gear up.gif" alt="gear up" style={{borderRadius: 5}} width="190px" height="100%" />
                </a>
              </div>
              <div className="box" id="box2">
                <a href="/allproductspage">
                  <img src="/static/savebignow.png" alt="gear up" style={{borderRadius: 5}} width="160px" height="100%" />
                </a>
              </div>
              <div className="box" id="box3">
                <a href="/allproductspage">
                  <img src="/static/donkomi.png" alt="gear up" style={{borderRadius: 5}} width="160px" height="100%" />
                </a>
              </div>
              <div className="box" id="box4">
                <a href="/allproductspage">
                  <img src="/static/trendingnow.png" alt="gear up" style={{borderRadius: 5}} width="160px" height="100%" />
                </a>
              </div>
              <div className="box" id="box5">
                <a href="/allproductspage">
                  <img src="/static/calltoorder.png" alt="gear up" style={{borderRadius: 5}} width="160px" height="100%" />
                </a>
              </div>
              <div className="box" id="box6">
                <a href="/allproductspage">
                  <img src="/static/jumpforce.gif" alt="gear up" style={{borderRadius: 5}} width="160px" height="100%" />
                </a>
              </div>  
            </div>
            {/* END OF QUICK LINK BOXES */}
            {/* PRODUCTS BOX 1(FLASH SALES) */}
            <div className="box-container" id="items-box">
              <div className="header" style={{background:"rgb(251, 48, 48)"}}>
                <div className="image-n-text">
                  <img src="/static/flashsales.png" alt="flashsales" />
                  <h3>Flash Sales</h3>
                </div>
                <div className="image-n-text" id="timer">
                  <h4 style={{fontWeight: 500}}>Time left: 00h:00m:00s</h4>
                </div>
                <a href="/allproductspage">
                  <div className="image-n-text">
                    <p style={{fontSize: 15, marginRight: 5}}>See All</p>
                    <p style={{fontSize: 13}}>❯</p>
                  </div>
                </a>
              </div>
              <div className="product-box">
                <a href="/productdetailspage">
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
                <a href="/productdetialspage">
                  <div className="box" id="box6">
                    <p>-32%</p>
                    <img src="/static/bruhm.jpg" alt="gear up" />
                    <div className="prod-info-box">
                      <span>TOUPHY 2 PCS Short Sl...</span>
                      <h5>GHC 60.50</h5>
                      <s>GH₵ 69.19 - GH₵ 71.94</s>
                    </div>
                  </div> 
                </a> 
                <a href="/productdetailspage">
                  <div className="box" id="box6">
                    <p>-32%</p>
                    <img src="/static/westpoolfan.jpg" />
                    <div className="prod-info-box">
                      <span>TOUPHY 2 PCS Short Sl...</span>
                      <h5>GHC 60.50</h5>
                      <s>GH₵ 69.19 - GH₵ 71.94</s>
                    </div>
                  </div> 
                </a>
                <a href="/productdetailspage">
                  <div className="box" id="box6">
                    <p>-32%</p>
                    <img src="/static/wptv.jpg" />
                    <div className="prod-info-box">
                      <span>TOUPHY 2 PCS Short Sl...</span>
                      <h5>GHC 60.50</h5>
                      <s>GH₵ 69.19 - GH₵ 71.94</s>
                    </div>
                  </div> 
                </a> 
                <a href="/productdetailspage">
                  <div className="box" id="box6">
                    <p>-32%</p>
                    <img src="/static/microwave.jpg" />
                    <div className="prod-info-box">
                      <span>TOUPHY 2 PCS Short Sl...</span>
                      <h5>GHC 60.50</h5>
                      <s>GH₵ 69.19 - GH₵ 71.94</s>
                    </div>
                  </div> 
                </a> 
                <a href="/productdetailspage">
                  <div className="box" id="box6">
                    <p>-32%</p>
                    <img src="/static/steelbottle.jpg" />
                    <div className="prod-info-box">
                      <span>TOUPHY 2 PCS Short Sl...</span>
                      <h5>GHC 60.50</h5>
                      <s>GH₵ 69.19 - GH₵ 71.94</s>
                    </div>
                  </div> 
                </a>
                <a href="/productdetailspage">
                  <div className="box" id="box6">
                    <p>-32%</p>
                    <img src="/static/nasco.jpg" />
                    <div className="prod-info-box">
                      <span>TOUPHY 2 PCS Short Sl...</span>
                      <h5>GHC 60.50</h5>
                      <s>GH₵ 69.19 - GH₵ 71.94</s>
                    </div>
                  </div> 
                </a>
                <a href="/productdetailspage">
                  <div className="box" id="box6">
                    <p>-32%</p>
                    <img src="/static/nascobl.jpg" />
                    <div className="prod-info-box">
                      <span>TOUPHY 2 PCS Short Sl...</span>
                      <h5>GHC 60.50</h5>
                      <s>GH₵ 69.19 - GH₵ 71.94</s>
                    </div>
                  </div> 
                </a>
                <a href="/productdetailspage">
                  <div className="box" id="box6">
                    <p>-32%</p>
                    <img src="/static/wptv.jpg" />
                    <div className="prod-info-box">
                      <span>TOUPHY 2 PCS Short Sl...</span>
                      <h5>GHC 60.50</h5>
                      <s>GH₵ 69.19 - GH₵ 71.94</s>
                    </div>
                  </div> 
                </a>
                <a href="/productdetailspage">
                  <div className="box" id="box6">
                    <p>-32%</p>
                    <img src="/static/bruhm.jpg" />
                    <div className="prod-info-box">
                      <span>TOUPHY 2 PCS Short Sl...</span>
                      <h5>GHC 60.50</h5>
                      <s>GH₵ 69.19 - GH₵ 71.94</s>
                    </div>
                  </div> 
                </a>
                <a href="/productdetailspage">
                  <div className="box" id="box6">
                    <p>-32%</p>
                    <img src="/static/carwash.jpg" />
                    <div className="prod-info-box">
                      <span>TOUPHY 2 PCS Short Sl...</span>
                      <h5>GHC 60.50</h5>
                      <s>GH₵ 69.19 - GH₵ 71.94</s>
                    </div>
                  </div> 
                </a>
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
            {/* END OF PRODUCTS BOX 1(FLASH SALES) */}
            {/* PRODUCTS BOX 2(BRAND STORE ) */}
            <div className="box-container" id="items-box">
              <div className="header" id="normal-header" style={{background:"rgb(4, 172, 210)"}}>
                <div className="image-n-text">
                  {/* <img src="/static/flashsales.png" alt="flashsales"> */}
                  <h3 style={{marginLeft: 10}}>Brand Store</h3>
                </div>
                <a href="/html/brandshoppage.html" style={{}}>
                  <div className="image-n-text">
                    <p style={{fontSize: 15, marginRight: 5}}>See All</p>
                    <p style={{fontSize: 13}}>❯</p>
                  </div>
                </a>
              </div>
              <div className="product-box">
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
            {/* END OF PRODUCTS BOX 2(BRAND STORE ) */}
            {/* QUICK LINK BOXES 2(12X BOXES) */}
            <div className="box-container lb-white-bg" id="flex-container">
              <div className="box" id="box1">
                <a href="page">
                  <img src="/static/gear up.gif" alt="gear up" style={{borderRadius: 5}} width="180px" height="106%" />
                </a>
              </div>
              <div className="box" id="box2">
                <a href="page">
                  <img src="/static/savebignow.png" alt="gear up" style={{borderRadius: 5}} width="160px" height="100%" />
                </a>
              </div>
              <div className="box" id="box3">
                <a href="page">
                  <img src="/static/donkomi.png" alt="gear up" style={{borderRadius: 5}} width="160px" height="100%" />
                </a>
              </div>
              <div className="box" id="box4">
                <a href="page">
                  <img src="/static/trendingnow.png" alt="gear up" style={{borderRadius: 5}} width="160px" height="100%" />
                </a>
              </div>
              <div className="box" id="box5">
                <a href="page">
                  <img src="/static/calltoorder.png" alt="gear up" style={{borderRadius: 5}} width="160px" height="100%" />
                </a>
              </div>
              <div className="box" id="box6">
                <a href="page">
                  <img src="/static/jumpforce.gif" alt="gear up" style={{borderRadius: 5}} width="160px" height="100%" />
                </a>
              </div>
              <div className="box" id="box1">
                <a href="page">
                  <img src="/static/gear up.gif" alt="gear up" style={{borderRadius: 5}} width="180px" height="106%" />
                </a>
              </div>
              <div className="box" id="box2">
                <a href="page">
                  <img src="/static/savebignow.png" alt="gear up" style={{borderRadius: 5}} width="160px" height="100%" />
                </a>
              </div>
              <div className="box" id="box3">
                <a href="page">
                  <img src="/static/donkomi.png" alt="gear up" style={{borderRadius: 5}} width="160px" height="100%" />
                </a>
              </div>
              <div className="box" id="box4">
                <a href="page">
                  <img src="/static/trendingnow.png" alt="gear up" style={{borderRadius: 5}} width="160px" height="100%" />
                </a>
              </div>
              <div className="box" id="box5">
                <a href="page">
                  <img src="/static/calltoorder.png" alt="gear up" style={{borderRadius: 5}} width="160px" height="100%" />
                </a>
              </div>
              <div className="box" id="box6">
                <a href="page">
                  <img src="/static/jumpforce.gif" alt="gear up" style={{borderRadius: 5}} width="160px" height="100%" />
                </a>
              </div>
            </div>
            {/* END OF QUICK LINK BOXES 2(12X BOXES) */}
            {/* PRODUCTS BOX 3(DEALS | GEAR UP ) */}
            <div className="box-container" id="items-box">
              <div className="header" id="bunch-products-header" style={{background:"rgba(255, 128, 0, 1)"}}>
                <div className="image-n-text">
                  <img src="/static/flashsales.png" alt="flashsales" />
                  <h3 style={{color: 'white'}}>Deals You Don't Want To Miss | Gear Up</h3>
                </div>
                <a href="page">
                  <div className="image-n-text">
                    <p style={{fontSize: 15, marginRight: 5}}>See All</p>
                    <p style={{fontSize: 13}}>❯</p>
                  </div>
                </a>
              </div>
              <div className="product-box" id="bunch-products" style={{columnGap:"5px",rowGap:"10px"}}>
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
            </div>
            {/* END OF PRODUCTS BOX 3(DEALS | GEAR UP ) */}
            {/* PRODUCTS BOX 4(RECOMMENDED FOR YOU) */}
            <div className="box-container" id="items-box">
              <div className="header" id="normal-header">
                <div className="image-n-text">
                  {/* <img src="/static/flashsales.png" alt="flashsales" > */}
                  <h3 style={{marginLeft: 10}}>Recommended for you</h3>
                </div>
                <a href="page">
                  <div className="image-n-text">
                    <p style={{fontSize: 15, marginRight: 5}}>See All</p>
                    <p style={{fontSize: 13}}>❯</p>
                  </div>
                </a>
              </div>
              <div className="product-box">
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
                <a href="/productdetailspage">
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
            </div>
            {/* END OF PRODUCTS BOX 4(RECOMMENDED FOR YOU) */}
            {/* ABOUT US */}
            <div className="box-container" id="general-info">
              <h1>The Best Online Shopping Site in Ghana</h1>
              <p>Welcome to Soscom Ghana, the leading online shopping platform where you can find everything you need, from electronics, fashion, and beauty products to groceries, home appliances, and more. Whether
                you're looking for the latest smartphones, affordable fashion, or must-have home electronics, Soscom offers unbeatable deals with convenient delivery, competitive prices, and a trusted platform that makes online 
                shopping easy and secure for Ghanaians. Download our online shopping app to enjoy the best online store experience in Ghana, or visit our shopping site to find exclusive deals and discounts during campains 
                such as Black Friday or Soscom Anniversary.</p>
              <p>Discover the convenience of shopping from the comfort of your home and explore our wide range of products. Start saving today with exclusive discounts, daily flash sales, and more.
                Ready to dive into the best deals? Let’s get started!</p>
              <h1>Get Phones and Tablets at Unbeatable Prices</h1>
              <p>Looking for the latest smartphones or tablets at unbeatable prices? Soscom Ghana has got you covered! Whether you're shopping for a sleek iPhone, a powerful Android, or budget-friendly tablets,
                we have everything you need in our phones and tablets section.</p>
              <p>Explore top-of-the-line devices like the iPhone 15, the stylish Samsung phones, and affordable Android phones and prices in Ghana. Don’t miss out on the Google Pixel for cutting-edge technology, or check out previous hits like the iPhone 12 and iPhone 6.
                If you're into value deals, the Infinix Hot 10 is a perfect match!</p>
              <p>Not only can you find the best mobile phones, but we also offer a wide selection of phone accessories and tablet accessories to complete your purchase.
                Take advantage of our deals today and upgrade your tech!</p>
              <h1>Find the Best Laptops and Computer Accessories</h1>
              <p>Need a new laptop or computer accessories for work or play? Explore Soscom Ghana’s laptops section and find the best devices to suit your needs. We offer a wide selection of top brands like HP laptops, Lenovo laptops, and Acer laptops. Whether you need a high-performance desktop for gaming or office use,
                or just accessories to enhance your setup, we have what you need in our computing section.</p>
              <p>Looking for a complete workstation? Don’t miss out on deals for desktop computers and must-have computer accessories.
                Upgrade your work and leisure space with Soscom!</p>
              <h1>Get the Best Deals on TVs and Home Electronics</h1>
              <p>From watching your favorite shows to upgrading your home entertainment system, Soscom Ghana offers fantastic deals on TVs and electronics.
                Dive into our range of top-selling brands like LG TVs and the ever-popular Nasco TV. Looking for something more compact? Check out our 32-inch TV options.</p>
              <p>For the best home cinema experience, we also offer a wide variety of home electronics, including sound systems and gadgets.
                Don't miss out on great deals—shop now!</p>
              <h1>Fridges, Washing Machines, and Home Appliances</h1>
              <p>Soscom Ghana makes it easier than ever to equip your home with the latest home appliances.
                From energy-efficient fridges to powerful washing machines, we have everything you need to keep your household running smoothly.</p>
              <p>Check out our fridges and washing machines for reliable, high-quality products that meet your needs.
                Explore our wide range of home and kitchen appliances and get them delivered right to your door.</p>
              <h1>Perfumes and Beauty Products for Cheap</h1>
              <p>Looking and feeling good doesn’t have to break the bank! Soscom Ghana’s health &amp; beauty section offers affordable and luxurious products from well-known brands. Whether you’re after high-end fragrances like Matelot Perfume,
                the delightful Suave Perfume, or the enchanting Ophylia Eau de Parfum, we’ve got you covered.</p>
              <p>Want more? Check out our wide variety of Barakat Perfume and other personal care essentials. Elevate your beauty routine with the best deals today!</p>
              <div style={{width: 'auto', height: 1, backgroundColor: 'rgb(167, 167, 167)', marginBottom: 10, marginTop: 10}} />
              <h1>FAQs</h1>
              <h2>How Can I Place an Order?</h2>
              <p>Placing an order is easy! Simply browse our website, select the products you want, add them to your cart, and proceed to checkout.
                Follow the on-screen instructions to complete your purchase.</p>
              <h2>What Payment Methods Do You Accept?</h2>
              <p>We accept a variety of payment methods, including credit cards and cash on delivery. Choose the one that suits you best during the checkout process.</p>
              <h2>How Long Does Delivery Take?</h2>
              <p>Delivery times vary depending on your location and the product. We strive to deliver your orders as quickly as possible,
                and you can check the estimated delivery time during the checkout process.</p>
              <h2>Do You Offer Refunds or Returns?</h2>
              <p>Yes, we have a hassle-free return and refund policy. If you're not satisfied with your purchase, you can initiate a return request,
                and we'll guide you through the process.</p>
              <h2>Is My Personal Information Safe?</h2>
              <p>Absolutely. We take data security seriously and have robust measures in place to protect your personal information. Your data is safe with us.</p>
            </div>
            {/* END OF ABOUT US */}
            {/* END OF SECTION 2 */}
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
                      <a href="/productdetailspage">I accept the legal terms</a>
                    </div>
                  </div>
                </div>
                <div className="innerbox" id="socials">
                  <div className="terms">
                    {/* <img sty src="/static/logonobg.png" alt="soscomlogo" width="50px" height="50px"> */}
                    <h1>Follow Us:</h1>
                  </div>
                  <div className="email-box" id="socials-logo">
                    <a href="/productdetailspage"><img src="/static/facebooklogo.png" /></a>
                    <a href="/productdetailspage"><img src="/static/x.png" /></a>
                    <a href="/productdetailspage"><img src="/static/tiktoklogo.png" /></a>
                    <a href="/productdetailspage"><img src="/static/instagram.png" /></a>
                  </div>
                </div>
              </div>
            </section>
  </div>


        </>
    );
}

export default Home