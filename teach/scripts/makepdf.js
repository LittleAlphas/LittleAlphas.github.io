const { chromium } = require('playwright'); const fs=require('fs');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage();
  await pg.goto('file:///home/claude/la-hub/index.html'); await pg.waitForTimeout(500);
  const data = await pg.evaluate(()=>({P:P.map(p=>({...p,codes:codesFor(p),why:Object.fromEntries(codesFor(p).map(c=>[c,whyCode(c,p)])),rubric:rubric(p),evidence:evidence(p),exit:exitTicket(p),off:officialLink(p)})),AC,UNITS,KITS,LEVELS}));
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const css=`@page{size:A4 landscape;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Montserrat,Arial,sans-serif;color:#1E2430}
  .pg{width:297mm;height:210mm;padding:14mm 16mm 12mm;page-break-after:always;position:relative;display:flex;flex-direction:column}
  .cover{background:#3EB1A6;color:#fff;justify-content:flex-end}
  .cover h1{font-family:Anton,Impact,sans-serif;font-weight:400;font-size:72px;line-height:.92;margin:0;color:#fff}
  .cover .k{font-weight:800;letter-spacing:3px;font-size:13px;color:#0C2A27}
  .cover p{font-family:Quicksand,Arial,sans-serif;font-weight:700;font-size:16px;max-width:620px;color:#0C2A27}
  .bar{background:#223A5E;color:#fff;margin:-14mm -16mm 8mm;padding:10px 16mm;display:flex;align-items:center;gap:14px}
  .bar b{font-family:Anton,Impact,sans-serif;font-weight:400;font-size:26px}
  .bar span{font-size:10px;letter-spacing:2px;color:#BFE6E1;font-weight:800}
  .bar .r{margin-left:auto;font-size:10px;font-weight:700;color:#BFE6E1}
  h2{font-family:Anton,Impact,sans-serif;font-weight:400;font-size:20px;margin:0 0 4px;color:#223A5E}
  h3{font-size:10px;letter-spacing:1.8px;color:#1F7A71;margin:0 0 6px}
  .lead{font-family:Quicksand,Arial,sans-serif;font-weight:700;font-size:12px;margin:0 0 8px}
  .two{display:grid;grid-template-columns:1.05fr 1fr;gap:14px;flex:1;min-height:0}
  .box{border:1.5px solid #D9E2EC;border-radius:8px;padding:9px 11px;margin-bottom:8px}
  .ac{display:flex;gap:8px;padding:5px 0;border-top:1px solid #E6EBF1;font-size:9.5px;line-height:1.35}
  .ac:first-of-type{border-top:none}
  .ac code{flex:none;background:#223A5E;color:#fff;border-radius:4px;padding:2px 6px;font-size:9px;font-weight:700;height:fit-content}
  .ac .w{color:#5B6472}
  table{width:100%;border-collapse:collapse;font-size:8.8px;line-height:1.3}
  th,td{text-align:left;vertical-align:top;padding:4px 6px;border-top:1px solid #E6EBF1}
  th{font-size:8px;letter-spacing:1.2px;color:#5B6472;border-top:none}
  td:first-child{font-weight:700;width:18%}
  .chips{display:flex;gap:5px;flex-wrap:wrap;margin:0 0 8px}
  .chip{font-size:8.5px;font-weight:800;letter-spacing:.5px;padding:2px 6px;border-radius:4px;background:#EAF7F5;color:#1F7A71}
  .chip.y{background:#FFF4E0;color:#8A5A00}.chip.o{background:#FDEDE8;color:#B8432A}
  ul,ol{margin:0;padding-left:16px;font-family:Quicksand,Arial,sans-serif;font-weight:600;font-size:9.5px;line-height:1.35}
  .foot{position:absolute;left:16mm;right:16mm;bottom:7mm;display:flex;justify-content:space-between;font-size:8px;color:#8A94A3;font-weight:600}
  .promise{background:#EAF7F5;border-left:5px solid #3EB1A6;padding:7px 10px;font-family:Quicksand,Arial,sans-serif;font-weight:600;font-size:10px;margin-bottom:8px}
  .idx td{font-size:9px}.idx code{background:#223A5E;color:#fff;border-radius:3px;padding:1px 5px;font-size:8.5px}
  .unitlist{columns:2;column-gap:20px;font-family:Quicksand,Arial,sans-serif;font-weight:600;font-size:10px;line-height:1.5}`;
  const names={essential:"SPIKE™ Essential",prime:"SPIKE™ Prime",vexiq:"VEX IQ (2nd gen)"};
  for(const kit of ["essential","prime","vexiq"]){
    const ps=data.P.filter(p=>p.kit===kit); const k=data.KITS[kit];
    const units=[...new Set(ps.map(p=>p.unit))];
    const usedCodes=[...new Set(ps.flatMap(p=>p.codes))].sort();
    let h=`<!DOCTYPE html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Anton&family=Montserrat:wght@600;700;800&family=Quicksand:wght@600;700&display=swap" rel="stylesheet"><style>${css}</style></head><body>`;
    let pn=1;
    h+=`<div class="pg cover"><div class="k">LITTLE ALPHAS TEACHER HUB · CURRICULUM &amp; ASSESSMENT PACK</div><h1>${esc(names[kit])}<br>Australian Curriculum v9.0<br>&amp; Rubrics</h1><p>Every official ${esc(names[kit])} project mapped to Australian Curriculum v9.0 Digital Technologies, with a unit-specific 4×4 rubric, the evidence to collect and an exit ticket — one page per project. ${ps.length} projects · ${units.length} units · ${usedCodes.length} content descriptions.</p><p style="font-size:11px">Little Alphas Robotics Club · Gold Coast · teach.littlealphas.com.au · Dec 2026 · LEGO®, SPIKE™ and VEX® are trademarks of their owners; this is an independent teacher resource.</p></div>`;
    // how to use + unit overview
    h+=`<div class="pg"><div class="bar"><b>HOW TO USE THIS PACK</b><span>${esc(names[kit]).toUpperCase()}</span><div class="r">Page ${++pn}</div></div>
      <div class="two"><div>
      <div class="box"><h3>WHAT'S ON EACH PROJECT PAGE</h3><ul><li><b>Curriculum</b> — the AC v9.0 Digital Technologies content descriptions this project gives evidence for, with <em>what counts as evidence</em> in plain words.</li><li><b>Rubric</b> — four criteria written for the unit's learning promise, four levels (Beginning · Developing · Achieving · Extending). "Achieving" is the year-level expectation.</li><li><b>Evidence to collect</b> — what to photograph, screenshot or keep, in a 45-minute lesson, without stopping teaching.</li><li><b>Exit ticket</b> — two questions on paper; collect it, it's your written evidence.</li></ul></div>
      <div class="box"><h3>HOW THE MAPPING WAS DONE</h3><ul><li>Codes are assigned per <b>unit</b> from the publisher's learning promise, then checked against each lesson's task.</li><li>Only Digital Technologies codes are listed by number; links to Design &amp; Technologies, Science, Mathematics and English are named under "Also links to".</li><li>LEGO's Australian lesson pages still cite v8.4 codes (ACTDIP0xx). This pack uses v9.0 throughout.</li><li>Codes are current as of December 2026 — check against v9.australiancurriculum.edu.au before reporting.</li></ul></div>
      </div><div>
      <div class="box"><h3>UNITS IN THIS PACK</h3><div class="unitlist">${units.map(u=>{const U=data.UNITS[u];return `<div><b>${esc(u)}</b> — Years ${esc(U?U.band:"")} · ${ps.filter(p=>p.unit===u).length} projects</div>`}).join("")}</div></div>
      <div class="box"><h3>CONTENT DESCRIPTIONS USED</h3><table class="idx">${usedCodes.map(c=>`<tr><td><code>${c}</code></td><td>${esc(data.AC[c])}</td></tr>`).join("")}</table></div>
      </div></div><div class="foot"><span>Little Alphas Teacher Hub · ${esc(names[kit])} · Curriculum &amp; Rubrics · AC v9.0</span><span>${pn}</span></div></div>`;
    for(const u of units){
      const U=data.UNITS[u]; const ups=ps.filter(p=>p.unit===u);
      h+=`<div class="pg"><div class="bar"><b>${esc(u.toUpperCase())}</b><span>UNIT OVERVIEW · YEARS ${esc(U?U.band:"")}</span><div class="r">Page ${++pn}</div></div>
        ${U?`<div class="promise"><b>Learning promise.</b> ${esc(U.promise)}</div>`:""}
        <div class="two"><div><div class="box"><h3>PROJECTS IN THIS UNIT</h3><table>${ups.map(p=>`<tr><td style="width:40%">${esc(p.name)}</td><td>${esc(p.time)}${p.level?" · "+esc(p.level):""}${p.unplugged?" · unplugged":""}</td></tr>`).join("")}</table></div>
        ${U&&U.other?`<div class="box"><h3>ALSO LINKS TO</h3><ul>${U.other.map(o=>`<li>${esc(o)}</li>`).join("")}</ul></div>`:""}</div>
        <div><div class="box"><h3>AC v9.0 DIGITAL TECHNOLOGIES — THIS UNIT</h3>${(U?Object.keys(U.codes):ups[0].codes).map(c=>`<div class="ac"><code>${c}</code><div>${esc(data.AC[c])}<div class="w">${esc(U?U.codes[c]:ups[0].why[c])}</div></div></div>`).join("")}</div></div></div>
        <div class="foot"><span>Little Alphas Teacher Hub · ${esc(names[kit])} · Curriculum &amp; Rubrics · AC v9.0</span><span>${pn}</span></div></div>`;
      for(const p of ups){
        h+=`<div class="pg"><div class="bar"><b>${esc(p.name.toUpperCase())}</b><span>${esc(u.toUpperCase())} · YEARS ${esc(p.band)} · ${esc(p.time).toUpperCase()}${p.level?" · "+esc(p.level).toUpperCase():""}</span><div class="r">Page ${++pn}</div></div>
          <p class="lead">${esc(p.blurb)}</p>
          <div class="two"><div>
            <div class="box"><h3>AUSTRALIAN CURRICULUM v9.0 · DIGITAL TECHNOLOGIES</h3>${p.codes.map(c=>`<div class="ac"><code>${c}</code><div>${esc(data.AC[c])}<div class="w">Evidence: ${esc(p.why[c])}</div></div></div>`).join("")}</div>
            <div class="box"><h3>EVIDENCE TO COLLECT</h3><ul>${p.evidence.map(e=>`<li>${esc(e)}</li>`).join("")}</ul></div>
            <div class="box"><h3>EXIT TICKET</h3><ol>${p.exit.map(e=>`<li>${esc(e)}</li>`).join("")}</ol></div>
          </div><div>
            <div class="box"><h3>RUBRIC · ACHIEVING = YEAR-LEVEL EXPECTATION</h3><table><tr><th>Criterion</th>${data.LEVELS.map(l=>`<th>${l}</th>`).join("")}</tr>${p.rubric.map(r=>`<tr><td>${esc(r[0])}</td>${r[1].map(x=>`<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</table></div>
            <div class="box" style="font-size:9px;color:#5B6472;font-weight:600">Official lesson: ${p.off?esc(p.off):"—"}<br>Teacher page, explainer, run sheet and troubleshooting: teach.littlealphas.com.au/#${esc(p.id)}</div>
          </div></div>
          <div class="foot"><span>Little Alphas Teacher Hub · ${esc(names[kit])} · Curriculum &amp; Rubrics · AC v9.0</span><span>${pn}</span></div></div>`;
      }
    }
    h+="</body></html>";
    const f=`/home/claude/la-hub/pack-${kit}.html`; fs.writeFileSync(f,h);
    const p2=await b.newPage(); await p2.goto('file://'+f); await p2.waitForTimeout(1200);
    const out=`/home/claude/la-hub/Little-Alphas-Curriculum-Rubrics-${{essential:"SPIKE-Essential",prime:"SPIKE-Prime",vexiq:"VEX-IQ"}[kit]}.pdf`;
    await p2.pdf({path:out,format:"A4",landscape:true,printBackground:true,preferCSSPageSize:true});
    console.log(out, pn, "pages"); await p2.close();
  }
  await b.close();
})();
