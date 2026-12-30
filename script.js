:root { --bg:#f2f4fb; --ink:#1d2145; --card:#fff; --mood:#8c9cf5; }
:root.dark { --bg:#171a35; --ink:#eef0ff; --card:#252950; }
* { box-sizing:border-box; }
body { margin:0 auto; max-width:36rem; padding:1rem; line-height:1.5; font-family:"Trebuchet MS",system-ui,sans-serif; color:var(--ink); background:var(--bg); }
[hidden] { display:none !important; }
header { display:flex; justify-content:space-between; align-items:center; }
nav, #moods { display:flex; flex-wrap:wrap; gap:.5rem; }
section { text-align:center; padding-top:1.5rem; }
button, input, textarea, select { font:inherit; color:inherit; background:var(--card); border:2px solid var(--ink); border-radius:.7rem; padding:.6rem 1rem; }
button { cursor:pointer; }
button[aria-pressed="true"] { background:var(--ink); color:var(--bg); }
#moods button { flex:1 1 9rem; border-color:var(--c); border-width:3px; }
#moods button[aria-pressed="true"] { background:var(--c); color:#1d2145; }
#surprise { margin:1rem 0; }
input, textarea, select { display:block; width:100%; margin:.4rem 0 .8rem; }
iframe { width:100%; height:352px; border:0; margin-bottom:1rem; }
#record { width:11rem; height:11rem; margin:auto; border-radius:50%; background:radial-gradient(circle,var(--card) 0 5%,var(--mood) 6% 32%,transparent 33%), repeating-radial-gradient(circle,#111 0 3px,#333 4px 5px); }
#record::after { content:""; display:block; width:.6rem; height:2rem; margin:auto; background:var(--card); border-radius:1rem; position:relative; top:.8rem; }
#record.spin { animation:spin 4s linear infinite; }
@keyframes spin { to { transform:rotate(360deg); } }
#circle { width:9rem; height:9rem; margin:3rem auto; border-radius:50%; background:var(--mood); transition:transform 4s ease-in-out; }
#circle.in { transform:scale(1.5); }
#history { list-style:none; padding:0; text-align:left; }
#history li, .result { background:var(--card); padding:.8rem 1rem; border-radius:.7rem; margin-top:.6rem; overflow-wrap:anywhere; }
.result { text-align:left; }
a { color:inherit; }
footer { font-size:.85rem; margin-top:2rem; }
:focus-visible { outline:3px solid var(--mood); outline-offset:2px; }
@media (prefers-reduced-motion:reduce) { #record.spin { animation:none; } #circle { transition:none; } }
