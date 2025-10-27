
// import '/static/css/helpcenter.css'

function HelpCenterPage (){

    return(
        <>
            <div>
  <section className="pre-section">
    <div className="box-container" id="greets">
      <h1>Soscom Help Center</h1>
      <h2>Hi, how can we help you?</h2>
    </div>
    <div className="box-container" id="second-container">
      <span>Place an Order</span>
      <span>Pay for your Order</span>
      <span>Track your Order</span>
      <span>Cancel an Order</span>
      <span>Create a refund</span>
    </div>
  </section>
  <section className="section1">
    <div className="box-container" id="pp-first-container" style={{width: '71.5%'}}>
      <div className="help-search">
        <img src="/static/searchg.png" alt />
        <input type="search" placeholder="Type keywords like 'return'" />
      </div>
    </div>
    <div className="box-container" id="pp-first-container" style={{width: '71.5%', marginTop: 20, marginBottom: 50}}>
      <div className="box-container" id="right-info-straight" style={{width: 300}}>
        <div className="box-container" id="pp-DandV" style={{flexDirection: 'column'}}>
          <div className="envelope">
            <span><img src="/static/payondeliveryblue.png" alt /> Payment <p>❯</p></span>
            <span><img src="/static/voucher.png" alt /> Voucher <p>❯</p></span>
            <span><img src="/static/delivery.png" alt /> Delivery <p>❯</p></span>
            <span><img src="/static/return.png" alt /> Returns &amp; Refunds <p>❯</p></span>
            <span><img src="/static/products.png" alt /> Product <p>❯</p></span>
            <span><img src="/static/account.png " alt /> Account <p>❯</p></span>
            <span style={{borderBottom:"none"}}><img src="/static/send.png" alt /> Express <p>❯</p></span>
            {/* <span style="border-bottom: none;"><img src="/static/shop.png" alt=""> Sell on Soscom <p>&#10095</p></span> */}
          </div>
        </div>
      </div>
      <div className="box-container helpInfoBox" id="items-box" style={{width: '100%', marginTop: 0, flexDirection: 'column', padding: 0, margin: 0}}>
        <div className="envelope">
          <span>
            <div className="topDown"><h4>Payment</h4>What payment methods are accepted on Soscom? </div><p>❯</p>
            <div className="drop-info">
              <h5>We accept a variety of payment methods, including:</h5>
              <ul>
                <li><b>Pay on Delivery</b> allows for payment in cash or with credit/debit cards, or Mobile Money via Soscom Post upon delivery.</li>
                <li><b>SoscomPay</b> accepts payment through Mastercard, Visa, or Mobile Money.</li>
                <li><b>Vouchers</b> allow you to pay using a voucher code.</li>
                <li><b>Bank Deposit/Transfer</b></li>
              </ul>
            </div>
          </span>
          <span>
            <div className="topDown"><h4>Payment</h4>How secured is my payment Information on soscom? </div><p>❯</p>
            <div className="drop-info">
              <h5>SoscomPay is committed to use the best commercially available technology and procedures to protect the security of your online transactions. 
                To secure your transaction, you have 2 levels of control: </h5>
              <ul style={{listStyle: 'decimal'}}>
                <li>Your Soscom password</li>
                <li>Your one-time verification code sent by your bank to your phone.</li>
              </ul>
            </div>
          </span>
          <span>
            <div className="topDown"><h4>Payment</h4>What do i do if my payment is declined?</div><p>❯</p>
            <div className="drop-info">
              <h5>This could have happened because: </h5>
              <ul>
                <li>You attempted to pay via Debit/Credit Card but wrongly entered the Security PIN / Name / Expiry date or your card is not activated for online transactions by your bank. 
                  We suggest you select another payment method next time or call your bank to enable your card for future transactions.</li>
                <li>You did not update OTP sent as an SMS by the Bank. Sometimes the phone number registered with your card or bank account is different than the one you are using at the time of your transaction. 
                  Please call your bank to update to the correct phone number or use the SIM card associated with your bank account to get the OTP.</li>
                <li>You have insufficient funds/credit. In this case, select another payment method or make a transaction after you have sufficient funds/credit on your card/bank account.</li>
                <li>The bank has declined to process this transaction.</li>
              </ul>
              <h5>If any amount was debited from your mobile money/bank account, please Chat With Us and provide us with the details of the transaction.</h5>
              <h5><b>Note:</b> SoscomPay and Soscom will never ask you for your password, PIN, CVV or full card details over the phone or via email.</h5>
            </div>
          </span>
          <span>
            <div className="topDown"><h4>Payment</h4>Can i pay cash on delivery for my orders?</div><p>❯</p>
            <div className="drop-info">
              <h5>Yes, you can pay for your orders in cash upon delivery. You can now also use SoscomPay on delivery for all your pay-on-delivery orders.</h5>
              <h5>Yes, you heard right! You can now pay with your card, Mobile Money or USSD upon delivery via the SoscomPay post.</h5>
            </div>
          </span>
          <span>
            <div className="topDown"><h4>Payment</h4>What should i do if i have been chrged twice for the same order?</div><p>❯</p>
            <div className="drop-info">
              <h5>If you have been charged twice for the same order, kindly check your bank statement to validate if a reversal has been done. 
                If you are yet to see the value in your account, kindly reach out to us via our Live Chat channel.</h5>
              <h5>Please provide the following information to Soscom customer service when reporting a double charge:</h5>
              <ul>
                <li>Your name and email address used to place the order.</li>
                <li>Order number and date of purchase.</li>
                <li>Details of the double charge (amount, date, and transaction number).</li>
              </ul>
              <h5>Our customer service will assist you in resolving the issue and arranging for a refund if applicable.</h5>
            </div>
          </span>
          <span>
            <div className="topDown"><h4>Payment</h4>How long does it take for my payment to be processed? </div><p>❯</p>
            <div className="drop-info">
              <h5>Most payments on Soscom are processed immediately when completed. However, specific processing times may vary depending on the payment method.</h5>
              <h5>To ensure that your payment is processed quickly, we recommend that you double-check all the information before completing the checkout. 
                If you are experiencing an issue with your payment, please contact our customer service team for further assistance.</h5>
            </div>
          </span>
          <span>
            <div className="topDown"><h4>Payment</h4>What is Soscom Store credit?How do I use it? </div><p>❯</p>
            <div className="drop-info">
              <h5>Your Soscom Store Credit can be acquired through refunds due to cancellations or returns or through various rewards and Top-ups. 
                You can use this store credit to pay for your orders on  Soscom and SoscomPay platforms, given that certain conditions are met. 
                To view your existing store credits, go to your Soscom account and click on the 'Account' tab, or log in to SoscomPay to check your balance.</h5>
            </div>
          </span>
          <span>
            <div className="topDown"><h4>Payment</h4>Can i cancel my order and get a refund after payment has been made? </div><p>❯</p>
            <div className="drop-info">
              <h5>SoscomPay Post is an easy, quick method of payment that allows you to pay by card, or USSD at the time of delivery, instead of cash</h5>
            </div>
          </span>
        </div>
      </div>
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
            <a href="/html/productdetailspage.html">I accept the legal terms</a>
          </div>
        </div>
      </div>
      <div className="innerbox" id="socials">
        <div className="terms">
          {/* <img sty src="/static/logonobg.png" alt="soscomlogo" width="50px" height="50px"> */}
          <h1>Follow Us:</h1>
        </div>
        <div className="email-box" id="socials-logo">
          <a href="/html/productdetailspage.html"><img src="/static/facebooklogo.png" /></a>
          <a href="/html/productdetailspage.html"><img src="/static/x.png" /></a>
          <a href="/html/productdetailspage.html"><img src="/static/tiktoklogo.png" /></a>
          <a href="/html/productdetailspage.html"><img src="/static/instagram.png" /></a>
        </div>
      </div>
    </div>
  </section>
  {/* END OF PRE-FOOTER */}
</div>

        </>
    );
}

export default HelpCenterPage