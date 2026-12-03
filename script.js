var b = document.getElementById('burger'), n = document.getElementById('nav');
b.onclick = function () { var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); b.textContent = o ? '✕' : '☰' };
n.addEventListener('click', function (e) { if (e.target.tagName === 'A') { n.classList.remove('open'); b.textContent = '☰' } });
var P = {
    0: [['Apprentice', 'Monthly', '₹800', '/ month', ['Off-peak floor access', 'Community Discord']], ['Journeyman', 'Quarterly', '₹2,100', '/ 3 months', ['Full floor access', 'Monthly check-in', 'Discord'], 1], ['Adept', 'Half-yearly', '₹3,900', '/ 6 months', ['Full floor access', 'Quarterly check-in', '1 private session / month', 'Discord']], ['Master', 'Yearly', '₹7,200', '/ year', ['Full floor access', 'Unlimited group classes', '2 private coaches', 'Personal programming']]],
    1: [['Apprentice', 'Monthly', '₹900', '/ month', ['Off-peak floor access', 'Cardio zone', 'Discord']], ['Journeyman', 'Quarterly', '₹2,400', '/ 3 months', ['Full floor access', 'Cardio zone', 'Monthly check-in', 'Discord'], 1], ['Adept', 'Half-yearly', '₹4,600', '/ 6 months', ['Full floor access', 'Cardio zone', 'Quarterly check-in', '1 private session / month']], ['Master', 'Yearly', '₹8,400', '/ year', ['Full floor access', 'Cardio zone', 'Unlimited group classes', '2 private coaches', 'Personal programming']]]
};
var M = { 'month': 1, '3 months': 3, '6 months': 6, 'year': 12 };
function info(p) { var n = parseInt(p[2].replace(/\D/g, ''), 10), m = M[p[3].replace('/ ', '')] || 1; return { pm: Math.round(n / m) } }
function wa(msg) { return 'https://wa.me/917757988950?text=' + encodeURIComponent(msg) }
function extra(p, k) { var i = info(p), b = info(P[k][0]), s = Math.round((1 - i.pm / b.pm) * 100); return '<p class="per">≈ ₹' + i.pm + ' / month' + (s > 0 ? ' · save ' + s + '%' : '') + '</p>' }
function draw(k) {
    document.getElementById('plans').innerHTML = P[k].map(function (p) { return '<div class="card' + (p[5] ? ' featured' : '') + '">' + (p[5] ? '<small>Most chosen</small>' : '<small>' + p[1] + '</small>') + '<h3>' + p[0] + '</h3><div class="price">' + p[2] + ' <span style="font:.9rem Work Sans,sans-serif;color:var(--muted)">' + p[3] + '</span></div>' + extra(p, k) + '<ul>' + p[4].map(function (x) { return '<li>' + x + '</li>' }).join('') + '</ul><a class="btn" target="_blank" rel="noopener" href="' + wa('Hi AV Fitness, I want to join the ' + p[0] + ' plan (' + p[1] + ', ' + p[2] + ' ' + p[3] + ')' + (k ? ' with cardio' : ' without cardio') + '. Please share the next steps.') + '">Start ' + p[0] + '</a></div>' }).join('');
    document.getElementById('t0').setAttribute('aria-pressed', k == 0); document.getElementById('t1').setAttribute('aria-pressed', k == 1)
}
document.getElementById('t0').onclick = function () { draw(0) }; document.getElementById('t1').onclick = function () { draw(1) }; draw(0);
(function () {
    var el = document.getElementById('status'), S = [[5, 13], [15, 22]];
    function fmt(h) { return (h % 12 || 12) + ':00 ' + (h >= 12 ? 'PM' : 'AM') }
    function tick() {
        var d = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })), day = d.getDay(), t = d.getHours() + d.getMinutes() / 60, open = false, msg;
        if (day === 0) { msg = 'Closed today · opens Monday ' + fmt(5) } else {
            for (var i = 0; i < S.length; i++) { if (t >= S[i][0] && t < S[i][1]) { open = true; msg = 'Open now · closes ' + fmt(S[i][1]); break } }
            if (!open) { var nx = S.filter(function (s) { return t < s[0] })[0]; msg = nx ? 'Closed · opens ' + fmt(nx[0]) : 'Closed · opens ' + (day === 6 ? 'Monday ' : 'tomorrow ') + fmt(5) }
        }
        el.className = 'status ' + (open ? 'on' : 'off'); el.textContent = msg
    }
    tick(); setInterval(tick, 60000)
})();
document.getElementById('calc').onclick = function () {
    var h = parseFloat(document.getElementById('h').value), w = parseFloat(document.getElementById('w').value), o = document.getElementById('bmiOut');
    if (!(h > 100 && h < 230 && w > 25 && w < 300)) { o.textContent = 'Enter your height in cm and your weight in kg.'; return }
    var v = w / Math.pow(h / 100, 2), c = v < 18.5 ? 'underweight' : v < 25 ? 'in the healthy range' : v < 30 ? 'overweight' : 'in the obese range';
    o.textContent = 'Your BMI is ' + v.toFixed(1) + ', ' + c + '. BMI ignores muscle mass, so treat it as a rough guide.'
};
document.getElementById('visitForm').onsubmit = function (e) {
    e.preventDefault(); var f = e.target;
    window.open(wa('Hi AV Fitness, I’m ' + f.n.value + '. My goal: ' + f.g.value + '. I’d like to visit in the ' + f.t.value + '.'), '_blank', 'noopener')
};
