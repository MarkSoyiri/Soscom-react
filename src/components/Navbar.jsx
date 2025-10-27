
function Navbar () {

    return (
        <div className="nav" >
  <a href="/"><img className="logo" src="/static/logonobg.png" width="90px" height="70px" /></a>
  <div className="search">
    <img id="mag" src="/static/searchg.png" alt="search" width="30px" height="30px" />
    <input type="search" id="searcbar" name="searchbar" placeholder="Search products, brands and categories" />
  </div>
  <input type="button" id="search-button" name="search-button" defaultValue="Search" />
  <div className="account-box" id="account-button">
    <img id="prev" src="/static/profile.png" alt="account" width="25px" height="25px" />
    <img id="replace" src="/static/profileblue.png" width="25px" height="25px" />
    <p>Account</p>
    <img id="prev" src="/static/dropdownblack.png" style={{marginLeft: 5, marginRight: 5, position: 'relative', top: 2}} width="10px" height="10px" />
    <img id="replace" src="/static/dropdownblue.png" style={{marginLeft: 5, marginRight: 5, position: 'relative', top: 2}} width="10px" height="10px" />
  </div>
  <div className="account-box" id="help-button">
    <img id="prev" src="/static/helpblack.png" alt="account" width="25px" height="25px" />
    <img id="replace" src="/static/helpblue.png" width="25px" height="25px" />
    <p>Help</p>
    <img id="prev" src="/static/dropdownblack.png" style={{marginLeft: 5, marginRight: 5, position: 'relative', top: 2}} width="10px" height="10px" />
    <img id="replace" src="/static/dropdownblue.png" style={{marginLeft: 5, marginRight: 5, position: 'relative', top: 2}} width="10px" height="10px" />
  </div>
  <a style={{color: 'black', textDecoration: 'none'}} href="/cartpage">
    <div className="account-box">
      <img id="prev" src="/static/cartblack.png" alt="account" width="25px" height="25px" />
      <img id="replace" src="/static/cartblue.png" width="25px" height="25px" />
      <p>Cart</p>
    </div>
  </a>
  {/*ACCOUNT DROPDOWN-MENU */}
  <div className="account-dropdown" id="account-menu">
    <a href="/html/loginpage.html">
      <div className="sign-in-box">
        <h4>Sign In</h4>
      </div>
    </a>
    <a href="/html/myaccountpage.html">
      <div className="in-box">
        <img src="/static/userc.png" alt="user" width="25px" height="25px" />
        <p>My Account</p>
      </div>
    </a>
    <a href="/html/myorderpage.html">
      <div className="in-box">
        <img src="/static/orderc.png" alt="user" width="25px" height="25px" />
        <p>Order</p>
      </div>
    </a>
    <a href="/html/myorderpage.html">
      <div className="in-box">
        <img src="/static/wishlistc.png" alt="user" width="25px" height="25px" />
        <p>Wishlist</p>
      </div>
    </a>
  </div>
  <div className="help-dropdown help-dropdown2" id="help-menu">
    <a href="/html/helpcenter.html">
      <div className="in-box">
        <p>Help Center</p>
      </div>
    </a>
    <a href="/html/helpcenter.html">
      <div className="in-box">
        <p>Place an Order</p>
      </div>
    </a>
    <a href="/html/helpcenter.html">
      <div className="in-box">
        <p>Pay for your Order</p>
      </div>
    </a>
    <a href="/html/helpcenter.html">
      <div className="in-box">
        <p>Track your Order</p>
      </div>
    </a>
    <a href="/html/helpcenter.html">
      <div className="in-box">
        <p>Cancel an Order</p>
      </div>
    </a>
    <a href="html/helpcenter.html">
      <div className="in-box">
        <p>Create a Refund</p>
      </div>
    </a>
    <a href="/html/helpcenter.html">
      <div className="sign-in-box" style={{borderBottom: 'none', borderTop: '1px solid rgb(201, 201, 201)'}}>
        <h4><img src="/static/support.png" alt width="25px" height="25px" style={{marginRight: 10}} />Live Chat</h4>
      </div>
    </a>
  </div>
</div>

    );
}

export default Navbar