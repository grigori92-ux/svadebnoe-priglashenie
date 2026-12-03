import io

h = io.open('index.html', encoding='utf-8').read()
h = h.replace('12 сентября 2026 · суббота', '12 сентября 2027 · воскресенье')
h = h.replace('Анна и Михаил — 12 сентября 2026', 'Анна и Михаил — 12 сентября 2027')
h = h.replace('12 сентября 2026', '12 сентября 2027')
h = h.replace('12 · 09 · 2026', '12 · 09 · 2027')
io.open('index.html', 'w', encoding='utf-8', newline='').write(h)

a = io.open('app.js', encoding='utf-8').read()
a = a.replace("2026-09-12T16:00:00", "2027-09-12T16:00:00")
a = a.replace('12 сентября', '12 сентября 2027')
io.open('app.js', 'w', encoding='utf-8', newline='').write(a)

print('дата: 2027')
