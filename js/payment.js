const urlParams=new URLSearchParams(window.location.search);
const plan=urlParams.get('plan')||'general';
document.getElementById('planSummary').textContent="Selected Plan: "+plan;
document.getElementById('checkoutBtn').onclick=function(){
 const payLinks={
  elite5:"https://buy.stripe.com/test_Elite5",
  elite10:"https://buy.stripe.com/test_Elite10",
  elite15:"https://buy.stripe.com/test_Elite15",
  elite20:"https://buy.stripe.com/test_Elite20",
  online4:"https://buy.stripe.com/test_Online4",
  online8:"https://buy.stripe.com/test_Online8",
  online12:"https://buy.stripe.com/test_Online12",
  oneonone:"https://buy.stripe.com/test_OneOnOne"
 };
 window.location=payLinks[plan]||"https://buy.stripe.com/test_generic";
};