var settings = {"regions":["VIC"],"prices":[["Diesel",175]],"to":"YOUR_EMAIL_ADDRESS","subject":"🔔 11-Seven Price Alert"};

function myFunction() {
  // Reset data if the settings changed.
  var props = PropertiesService.getScriptProperties();
  var last_settings = props.getProperty("LAST_SETTINGS");
  if (last_settings == null || last_settings != JSON.stringify(settings)) {
    props.setProperty("LAST_PRICES", "[]");
  }
  props.setProperty("LAST_SETTINGS", JSON.stringify(settings));
  
  // Get the current timestamp in seconds and add to end of URL (this forces Google to not use an old copy of the prices)
  var ts = Math.round((new Date()).getTime() / 1000);
  var resp = JSON.parse(UrlFetchApp.fetch("https://projectzerothree.info/api.php?format=json&t=" + ts).getContentText());
  notifyPrices(resp, settings.regions, settings.prices, settings.to, settings.subject);
}

function notifyPrices(obj, regions, prices, to, subject) {
  var best_prices = [];
  
  // Scan the response from the server for the matching regions and price points.
  for (var i = 0; i < obj.regions.length; i++) {
    for (var x = 0; x < regions.length; x++) {
      if (regions[x] == obj.regions[i].region) {
        for (var y = 0; y < obj.regions[i].prices.length; y++) {
          var price = obj.regions[i].prices[y];
          for (var z = 0; z < prices.length; z++) {
            if (prices[z][0] == price.type && price.price <= prices[z][1]) {
              best_prices.push([regions[x], price]);
              break;
            }
          }
        }
        break;
      }
    }
  }
  
  // Check that the found prices are actually new.
  var email = "";
  var props = PropertiesService.getScriptProperties();
  var last_prices = props.getProperty("LAST_PRICES");
  last_prices = last_prices == null ? [] : JSON.parse(last_prices);
  for (var i = 0; i < best_prices.length; i++) {
    best_prices[i][1].updated = obj.updated;
    
    var is_new = true;
    var old_price = null;
    // Search the old prices for a matching store
    for (var x = 0; x < last_prices.length; x++) {
      if (last_prices[x][0] == best_prices[i][0] &&
          last_prices[x][1].type == best_prices[i][1].type) {
        var same_info = last_prices[x][1].name == best_prices[i][1].name &&
            last_prices[x][1].suburb == best_prices[i][1].suburb &&
            last_prices[i][1].state == best_prices[i][1].state;
        if (last_prices[i][1].price != best_prices[i][1].price) {
          old_price = last_prices[i][1];
        } else if (same_info) {
          is_new = false;
        }
      }
    }
    if (!is_new) continue;
    email += '<h2 style="box-sizing: border-box;margin-top: 0;margin-bottom: .5rem;font-family: inherit;font-weight: 500;line-height: 1.2;color: inherit;font-size: 2rem;orphans: 3;widows: 3;page-break-after: avoid;">';
    // If there is an old price, add an emoji to specify the trend
    if (old_price) {
      email += old_price.price < best_prices[i][1].price ? "\u2B06\uFE0F " : "\u2B07\uFE0F ";
    }
    // Write the store information
    email += best_prices[i][0] + " - " + best_prices[i][1].type + " - " + best_prices[i][1].price + "</h2>";
    email += best_prices[i][1].name + ", " + best_prices[i][1].suburb + ", " + best_prices[i][1].state;
    // Note the previous price and how old it is
    if (old_price) {
      email += '<br><small style="box-sizing: border-box;font-size: 80%;font-weight: 400;">';
      email += "Previously was " + old_price.price + " @ " + old_price.name + " (" + timeSince(new Date(old_price.updated * 1000)) + " ago)</small>";
    }
    email += "<br><br>";
  }
  
  // Save the current prices.
  props.setProperty("LAST_PRICES", JSON.stringify(best_prices));
  
  // Check there is anything to send.
  if (email.length > 0) {
    email = '<!doctype html><html><body style="box-sizing: border-box;margin: 0;font-family: -apple-system,BlinkMacSystemFont,&quot;Segoe UI&quot;,Roboto,&quot;Helvetica Neue&quot;,Arial,sans-serif,&quot;Apple Color Emoji&quot;,&quot;Segoe UI Emoji&quot;,&quot;Segoe UI Symbol&quot;;font-size: 1rem;font-weight: 400;line-height: 1.5;color: #212529;text-align: left;background-color: #fff;min-width: 992px!important;">' + email;
    email += "Prices are correct as of " + new Date(obj.updated * 1000);
    email += "</body></html>";
    MailApp.sendEmail({
      to: to,
      subject: subject,
      htmlBody: email
    });
  }
}
  
function timeSince(date) {
  var seconds = Math.floor((new Date() - date) / 1000);
  var interval = Math.floor(seconds / 31536000);

  if (interval > 1) {
    return interval + " years";
  }
  interval = Math.floor(seconds / 2592000);
  if (interval > 1) {
    return interval + " months";
  }
  interval = Math.floor(seconds / 86400);
  if (interval > 1) {
    return interval + " days";
  }
  interval = Math.floor(seconds / 3600);
  if (interval > 1) {
    return interval + " hours";
  }
  interval = Math.floor(seconds / 60);
  if (interval > 1) {
    return interval + " minutes";
  }
  return Math.floor(seconds) + " seconds";
}