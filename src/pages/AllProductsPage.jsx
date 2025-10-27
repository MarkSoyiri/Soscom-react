import '/static/css/allproductspage.css'
import '/static/css/indexstyling.css'
import '/static/css/productstyling.css'

function AllProductsPage () {

    return(
        <>
            <div className="alt_wrap" style={{marginTop:""}}>
                <section className="section1 margin-class">
  <div className="box-container pad-correct no-total-box " id="pp-first-container" style={{width: '71.5%', marginTop: "40px"}}>
    <div className="box-container pad-correct" id="right-info-straight" style={{width: 220}}>
      <div className="box-container" id="pp-DandV" style={{flexDirection: 'column'}}>
        <h2 style={{marginLeft: 5, fontWeight: 600, fontSize: 16}}>CATEGORIES</h2>
        <ul>
          <a href><li>Computing</li></a>
          <a href><li>Electronics</li></a>
          <a href><li>Sporting Goods</li></a>
          <a href><li>Garden &amp; Outdoors</li></a>
          <a href><li>Phones &amp; Tablets</li></a>
          <a href><li>Toys &amp; Games</li></a>
          <a href><li>Fashion</li></a>
          <a href><li>Home &amp; Office</li></a>
          <a href><li>Grocery</li></a>
          <a href><li>Automobile</li></a>
          <a href><li>Health &amp; Beauty</li></a>
          <a href><li>Baby Products</li></a>
          <a href><li>Industrial &amp; Scientific</li></a>
          <a href><li>Books, Movies and Music</li></a>
        </ul>
        <h2 style={{marginLeft: 20, fontWeight: 500, fontSize: 15, marginTop: 10}}>INSTANT DELIVERY</h2>
        <div className="cover">
          <label htmlFor="soscomSwift">
            <input type="checkbox" id="soscomSwift" />
            SOSCOM SWIFT  
          </label>
          <img src="/static/info.png" alt />
        </div>
        <h2 style={{marginLeft: 20, fontWeight: 500, fontSize: 15, marginTop: 10}}>SHIPPED FROM </h2>
        <div className="cover">
          <label htmlFor="shippedFrom">
            <input type="checkbox" id="shippedFrom" />
            Shipped from Ghana
          </label>
        </div>
        <h2 style={{marginLeft: 20, fontWeight: 500, fontSize: 15, marginTop: 10}}>BRAND</h2>
        <div className="search-brand">
          <img src="/static/searchg.png" alt />
          <input type="search" placeholder="Search Brands Here..." />
        </div>
        <div className="checkList">
          <label htmlFor="Apple">
            <input type="checkbox" id="Apple" />
            Apple
          </label>
          <label htmlFor="Binatone">
            <input type="checkbox" id="Binatone" />
            Binatone
          </label>
          <label htmlFor="Bruhm">
            <input type="checkbox" id="Bruhm" />
            Bruhm
          </label>
          <label htmlFor="Dell">
            <input type="checkbox" id="Dell" />
            Dell
          </label>
          <label htmlFor="Delron">
            <input type="checkbox" id="Delron" />
            Delron
          </label>
          <label htmlFor="Fragrance World">
            <input type="checkbox" id="Fragrance World" />
            Fragrance World
          </label>
          <label htmlFor="Hikers">
            <input type="checkbox" id="Hikers" />
            Hikers
          </label>
          <label htmlFor="Hp">
            <input type="checkbox" id="Hp" />
            Hp
          </label>
          <label htmlFor="Huawei">
            <input type="checkbox" id="Huawei" />
            Huawei
          </label>
          <label htmlFor="Infinix">
            <input type="checkbox" id="Infinix" />
            Infinix
          </label>
          <label htmlFor="Ingco">
            <input type="checkbox" id="Ingco" />
            Ingco
          </label>
          <label htmlFor="Itel">
            <input type="checkbox" id="Itel" />
            Itel
          </label>
          <label htmlFor="JBL">
            <input type="checkbox" id="JBL" />
            JBL
          </label>
          <label htmlFor="Lenovo">
            <input type="checkbox" id="Lenovo" />
            Lenovo
          </label>
          <label htmlFor="LG">
            <input type="checkbox" id="LG" />
            LG
          </label>
          <label htmlFor="Lindy">
            <input type="checkbox" id="Lindy" />
            Lindy
          </label>
          <label htmlFor="Mitsui">
            <input type="checkbox" id="Mitsui" />
            Mitsui
          </label>
          <label htmlFor="MTN">
            <input type="checkbox" id="MTN" />
            MTN
          </label>
          <label htmlFor="Nasco">
            <input type="checkbox" id="Nasco" />
            Nasco
          </label>
          <label htmlFor="NIVIA">
            <input type="checkbox" id="NIVIA" />
            NIVIA
          </label>
          <label htmlFor="Nokia">
            <input type="checkbox" id="Nokia" />
            Nokia
          </label>
          <label htmlFor="Oraimo">
            <input type="checkbox" id="Oraimo" />
            Oraimo
          </label>
          <label htmlFor="Roch">
            <input type="checkbox" id="Roch" />
            Roch
          </label>
          <label htmlFor="Samsung">
            <input type="checkbox" id="Samsung" />
            Samsung
          </label>
          <label htmlFor="SILVER CREST">
            <input type="checkbox" id="SILVER CREST" />
            SILVER CREST
          </label>
          <label htmlFor="Sony">
            <input type="checkbox" id="Sony" />
            Sony
          </label>
          <label htmlFor="TECNO">
            <input type="checkbox" id="TECNO" />
            TECNO
          </label>
          <label htmlFor="Toshiba">
            <input type="checkbox" id="Toshiba" />
            Toshiba
          </label>
        </div>
        <h2 style={{marginLeft: 20, fontWeight: 500, fontSize: 15, marginTop: 10}}>GENDER</h2>
        <div className="checkList">
          <label htmlFor="Boys">
            <input type="checkbox" id="Boys" />
            Boys
          </label>
          <label htmlFor="Female">
            <input type="checkbox" id="Female" />
            Female
          </label>
          <label htmlFor="Girls">
            <input type="checkbox" id="Girls" />
            Girls
          </label>
          <label htmlFor="Male">
            <input type="checkbox" id="Male" />
            Male
          </label>
          <label htmlFor="Men">
            <input type="checkbox" id="Men" />
            Men
          </label>
          <label htmlFor="Teen">
            <input type="checkbox" id="Teen" />
            Teen
          </label>
          <label htmlFor="Unisex">
            <input type="checkbox" id="Unisex" />
            Unisex
          </label>
          <label htmlFor="Women">
            <input type="checkbox" id="Women" />
            Women
          </label>
        </div>
        <h2 style={{marginLeft: 20, fontWeight: 500, fontSize: 15, marginTop: 10}}>SELLER SCORE</h2>
        <div className="checkList" style={{height: 'auto', overflowY: 'hidden'}}>
          <label htmlFor="80ormore">
            <input type="radio" id="80ormore" name="sellerScore" />
            80% or more
          </label>
          <label htmlFor="60ormore">
            <input type="radio" id="60ormore" name="sellerScore" />
            60% or more
          </label>
          <label htmlFor="40ormore">
            <input type="radio" id="40ormore" name="sellerScore" />
            40% or more
          </label>
          <label htmlFor="20ormore">
            <input type="radio" id="20ormore" name="sellerScore" />
            20% or more
          </label>
        </div>
        <h2 style={{marginLeft: 20, fontWeight: 500, fontSize: 15, marginTop: ''}}>OFFICIAL STORE</h2>
        <div className="checkList" style={{height: 'auto', overflowY: 'hidden'}}>
          <label htmlFor="officialStore">
            <input type="checkbox" id="officialStore" />
            Only Official Store
          </label>
        </div>
      </div>
    </div>
    <div className="box-container" id="items-box" style={{maxWidth: 'none', marginTop: 0}}>
      <div className="header" id="bunch-products-header" style={{background:"rgb(65, 168, 241)"}}>
        <div className="image-n-text">
          <img src="/static/flashsales.png" alt="flashsales" style={{marginLeft: 10, marginRight: 5}} width="30px" height="30px" />
          <h3 style={{color: 'white'}}>Deals You Don't Want To Miss | Gear Up</h3>
        </div>
      </div>
      <div className="control">
        <div className="product-box" id="bunch-products">
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a> 
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a> 
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a> 
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
          <a href="/productdetail">
            <div className="box" id="box6">
              <p>-32%</p>
              <img src="/static/shirt.jpg" alt="gear up" />
              <div className="prod-info-box">
                <span>TOUPHY 2 PCS Short Sl...</span>
                <h5>GHC 60.50</h5>
                <s>GH₵ 69.19 - GH₵ 71.94</s>
                <div className="add-button">
                  <input type="button" defaultValue="add to cart" />
                </div>
              </div>
            </div> 
          </a>
        </div>
        {/* <button class="previous-btn">&#10094</button>
              <button class="next-btn">&#10095</button> */}
      </div>
    </div>     
  </div>
  <div className="box-container" id="items-box">
    <div className="header" id="normal-header" style={{backgroundColor: 'white'}}>
      <div className="image-n-text">
        {/* <img src="/static/flashsales.png" alt="flashsales" style="margin-left: 10px; margin-right: 5px;" width="30px" height="30px"> */}
        <h3 style={{marginLeft: 5}}>Recently Viewed</h3>
      </div>
      <a href="#">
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
    {/* <button class="previous-btn">&#10094</button>
      <button class="next-btn">&#10095</button> */}
  </div>   
</section>

            </div>
        </>
    );
}

export default AllProductsPage