(function() {
  var config = window.paypalBookingConfig;
  var container = document.getElementById('paypal-button-container');
  if (!container || !config || !config.clientId) {
    return;
  }

  var sdkUrl = 'https://www.paypal.com/sdk/js?client-id=' + encodeURIComponent(config.clientId) + '&currency=' + encodeURIComponent(config.currency || 'USDT');
  var script = document.createElement('script');
  script.src = sdkUrl;
  script.async = true;
  script.onload = initPayPal;
  script.onerror = function() {
    container.innerHTML = '<div class="booking-error">Unable to load PayPal checkout. Please try again later or contact the shop directly.</div>';
  };
  document.head.appendChild(script);

  function initPayPal() {
    var depositAmount = container.dataset.amount || config.amount || '200.00';
    var currency = container.dataset.currency || config.currency || 'USDT';

    paypal.Buttons({
      style: {
        layout: 'vertical',
        color: 'gold',
        shape: 'rect',
        label: 'pay',
        tagline: false
      },
      createOrder: function(data, actions) {
        return actions.order.create({
          purchase_units: [{
            amount: {
              currency_code: currency,
              value: depositAmount
            },
            description: (config.descriptionPrefix || 'Appointment deposit')
          }],
          application_context: {
            shipping_preference: 'NO_SHIPPING'
          }
        });
      },
      onApprove: function(data, actions) {
        return actions.order.capture().then(function(details) {
          container.innerHTML = '<div class="booking-confirmation">Thank you, ' +
            (details.payer.name && details.payer.name.given_name ? details.payer.name.given_name : 'guest') +
            '. Your deposit is confirmed.</div>';
        });
      },
      onError: function(err) {
        console.error('PayPal checkout error:', err);
        container.innerHTML = '<div class="booking-error">Unable to load PayPal checkout. Please try again later or contact the shop directly.</div>';
      }
    }).render('#paypal-button-container');
  }
})();
