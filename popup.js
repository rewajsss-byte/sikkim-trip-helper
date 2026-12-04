/* Nathula is closed to tourists on Mondays (1) and Tuesdays (2), India time. */
(function () {
  var CLOSED = [1, 2];
  var names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var now = new Date(Date.now() + (330 + new Date().getTimezoneOffset()) * 60000); // IST
  var list = document.getElementById('days');
  for (var i = 0; i < 7; i++) {
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    var shut = CLOSED.indexOf(d.getDay()) !== -1;
    var label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : names[d.getDay()];
    var li = document.createElement('li');
    var a = document.createElement('span'); a.textContent = label + ', ' + d.getDate() + ' ' + d.toLocaleString('en-IN', { month: 'short' });
    var b = document.createElement('span'); b.className = shut ? 'closed' : 'open'; b.textContent = shut ? 'Closed' : 'Open day';
    li.appendChild(a); li.appendChild(b); list.appendChild(li);
  }
})();
