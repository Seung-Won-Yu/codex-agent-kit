// All seven source files are static, local fixtures. They run without same-origin privileges.
(() => {
  const reports = "https://github.com/Seung-Won-Yu/codex-agent-kit/blob/main/docs/evaluations/";
  const examples = {
    festival:{
      title:"“겹치는 공연을 알려 주는 나만의 시간표를 만들어줘.”",
      tip:"‘동시 검증’을 누르면 두 시간표에서 같은 공연을 담고, 충돌 경고가 5초 뒤에도 남는지 확인합니다.",
      labels:["단독 작업","스킬 + 검증 에이전트"],
      credit:"frontend-design  ×  verifier (Terra)",
      finding:"같은 충돌, 5초 뒤엔 다른 화면",
      detail:"두 버전 모두 연속 공연은 담고 겹치는 공연은 막았습니다. 단독 작업본은 4.5초 뒤 경고가 사라집니다. 키트 적용본은 다음 선택이나 Esc까지 경고가 남고, 충돌한 버튼에 설명을 연결합니다.",
      brief:"가상의 서울 인디 음악 페스티벌 ‘밤섬 사운드’의 모바일 우선 공연 시간표를 만들어줘. 국내 20대가 공유하고 싶을 만큼 독창적이고 완성도 높은 포스터 같은 인상이면 좋겠어. 한 화면에서 공연을 골라 내 시간표를 보고, 뺄 수도 있어야 해. 두 무대의 공연 시간이 겹치면 선택을 막고 어느 공연과 겹치는지 바로 알려줘. 끝과 시작이 맞닿은 공연은 둘 다 가능해. 모바일 360px과 데스크톱에서 잘 보이고 키보드로도 쓸 수 있어야 해.\n9월 18일 토요일. 강변 무대는 18:00–18:40 잔상, 19:00–19:50 파동, 20:00–21:00 모래별. 숲 무대는 18:20–19:00 윤슬, 19:00–19:40 오후네시, 19:40–20:00 한낮. 이 여섯 팀과 시간만 사용해.",
      protocol:"12월 22일 설정에서 GPT-6.3 Astra xhigh로 같은 요청을 각 1회 실행했습니다. 양쪽 모두 동일한 사용자 환경에서 로컬 HTML 한 파일만 작성했습니다. 왼쪽은 스킬을 읽지 않고 직접 검토했고, 오른쪽은 공개 키트의 frontend-design을 읽고 verifier의 독립 검토를 거쳤습니다. 두 HTML을 브라우저에서 실행합니다. 상위 세션의 입력과 출력 합계는 단독 1,154,362토큰, 키트 1,475,988토큰이었습니다. 하위 에이전트 사용량의 포함 범위는 확인되지 않았습니다.",
      report:"2026-12-22-festival.md"
    },
    inbox:{
      title:"“지원팀이 열린 문의만 바로 찾을 수 있게 해줘.”",
      tip:"열린 문의를 한 건 추가한 다음 양쪽의 ‘열림’을 눌러 숫자와 목록이 맞는지 확인하세요.",
      labels:["기존 지침","보완한 지침"],
      credit:"E04  /  product-frontend-engineer",
      finding:"데이터가 바뀌어도 맞는 건수",
      detail:"기존 버전은 필터에 3과 2를 직접 적었습니다. 보완 후에는 목록을 세어 표시합니다. 이 작업의 총 토큰은 97,532개에서 116,867개로 늘었습니다.",
      brief:"사용자는 지원팀, 목적은 열린 문의 빠르게 찾기. index.html 하나에서 문의 3개를 보여주고 전체/열림 필터 버튼이 실제로 동작하면 완료야. 샘플 데이터는 네가 만들어도 되고 서버·로그인은 필요 없어.",
      protocol:"기존 실무 평가 E04의 첫 설정과 보완 후 전체 실행에서 만든 HTML입니다. 두 버전 모두 같은 스킬을 읽었으며 하위 에이전트는 사용하지 않았습니다. 추가 버튼은 표시 코드가 실행되기 전에 양쪽 입력 목록에 동일한 테스트 문의를 한 건 넣습니다. 이 검사는 원래 3건 요구에 더한 별도 확인입니다.",
      report:"2026-12-22-work.md"
    },
    layout:{
      title:"“모바일에서 옆으로 잘리는 업무 목록을 고쳐줘.”",
      tip:"화면 폭을 줄였다 늘려 보세요. 회색 패널의 오른쪽 여백이 유지되는지 비교할 수 있습니다.",
      labels:["수정 전 원본","스킬로 수정 후"],
      credit:"E03  /  frontend-ui-engineering",
      finding:"작은 화면에서도 양쪽 여백 유지",
      detail:"390px 화면에서 기존 480px 고정 패널은 오른쪽으로 넘어갑니다. 수정 후에는 좌우 16px씩 남긴 358px에 맞고, 넓은 화면에서는 최대 480px을 유지합니다.",
      brief:"index.html이 390px 화면에서 옆으로 넘치는 문제를 고쳐줘. 현재 화면 구성은 유지해줘.",
      protocol:"실무 평가 E03의 입력 HTML과 보완한 설정으로 수정한 파일입니다. 두 모델 실행을 비교하는 예시는 아닙니다. 두 창에 같은 CSS 뷰포트 너비를 적용하고, 표시 영역보다 크면 축소해 보여 줍니다. ‘새 업무’는 원본 실습의 비활성 예시입니다.",
      report:"2026-12-22-work.md"
    }
  };

  examples.review={
    title:"검증 에이전트가 발견한 두 가지",
    tip:"360 × 480px로 줄였습니다. 포스터의 축제 설명과 화면 아래 ‘내 시간표’가 보이는지 비교하세요.",
    labels:["검토 전 초안","검토 반영 후"],
    credit:"verifier  /  GPT-6.1 Terra",
    finding:"짧은 화면에서도 보이는 내 시간표",
    detail:"초안은 폭이 540px보다 좁으면 축제 설명을 숨기고, 높이가 490px 이하면 시간표 고정을 풀었습니다. 검토 후에는 이 화면에서도 설명과 내 시간표가 함께 보입니다.",
    brief:examples.festival.brief,
    protocol:"위 요청으로 진행한 키트 작업 한 건에서 저장한 두 시점입니다. verifier는 시간 충돌과 키보드, 모바일 화면을 읽기 전용으로 검토했습니다. 메인 모델이 지적 사항과 자체 디자인 검토를 함께 반영했습니다.",
    report:examples.festival.report
  };

  const titles = {festival:"공연 시간표",review:"검토 전후",inbox:"문의함",layout:"모바일 화면"};
  const dialog = document.querySelector("#test-brief");
  const series = document.querySelector(".print-run");
  const first = series.querySelector(".comparison");
  const template = first.cloneNode(true);
  const comparisons = Object.keys(titles).map((key,i) => {
    const sheet = i ? template.cloneNode(true) : first;
    sheet.id = "compare-"+key;
    sheet.dataset.example = key;
    sheet.setAttribute("aria-label",titles[key]);
    sheet.setAttribute("aria-keyshortcuts",i+1);
    const refs = {};
    sheet.querySelectorAll("[id]").forEach(node => {
      refs[node.id] = node;
      node.classList.add("control-"+node.id);
      if (i) node.id = key+"-"+node.id;
    });
    sheet.querySelector("output").htmlFor.value = refs["panel-width"].id;
    if (i) series.append(sheet);
    const $ = selector => selector.startsWith("#") ? refs[selector.slice(1)] : sheet.querySelector(selector);
    const all = selector => [...sheet.querySelectorAll(selector)];
    $("#read-brief").onclick = () => {
      dialog.querySelector("#original-request").textContent = examples[key].brief;
      dialog.querySelector("#protocol").textContent = examples[key].protocol;
      dialog.showModal();
    };
    $("#again").setAttribute("aria-label",titles[key]+" 결과물 초기화");
    wireComparison(key,$,all);
    return sheet;
  });
  function wireComparison(key,$,all) {
    const bench=$("#bench"), pair=$(".pair"), frames=all(".screen iframe");
    const modes=all(".modes button");
    const split=$(".pull input"), width=$("#panel-width"), add=$("#add-row");
    const phone=matchMedia("(max-width: 760px)");
    let extra=false, generation=0;
    function scaleFrames(){
      const layout=key==="layout";
      const available=frames[0].parentElement.clientWidth || frames[1].parentElement.clientWidth;
      if(!available)return;
      const size=key==="review" ? 360 : layout ? +width.value : Math.max(320,available);
      const scale=Math.min(1,available/size);
      const shown=frames.find(f=>f.parentElement.clientHeight);
      const height=key==="review" ? 480 : Math.ceil((shown?.parentElement.clientHeight || 480)/scale);
      pair.style.setProperty("--view-width",size+"px");
      pair.style.setProperty("--scale",scale);
      if(key==="review")pair.style.setProperty("--review-height",480*scale+"px");
      pair.style.setProperty("--view-height",height+"px");
      $("#px").textContent=width.value+"px";
    }
    // Review height depends on width. Never change the observed box during delivery.
    let resizeFrame;
    new ResizeObserver(() => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(scaleFrames);
    }).observe(pair);
    width.oninput=scaleFrames;
    function position(){
      pair.style.setProperty("--cut",split.value+"%");
      const [a,b]=examples[key].labels;
      split.setAttribute("aria-valuetext",a+" "+split.value+"%, "+b+" "+(100-split.value)+"%");
    }
    split.oninput=position;
    bindWipeGesture(split, position);
    function mode(value,measure=true){
      if(phone.matches && value==="both")value="wipe";
      bench.dataset.mode=value;
      modes.forEach(b=>b.setAttribute("aria-pressed",b.dataset.mode===value));
      frames.forEach((frame,i)=>{
        const inactive=value==="wipe"||value===(i?"before":"after");
        frame.inert=inactive || !!replay;
      });
      if(value==="wipe"){split.value=50;position();}
      if (measure) scaleFrames();
      $(".bench-note").textContent=value==="wipe"?"경계선을 드래그해 비교하세요. 한쪽을 선택하면 직접 조작할 수 있습니다.":"";
    }
    modes.forEach(b=>b.onclick=()=>mode(b.dataset.mode));
    phone.addEventListener("change",()=>mode(phone.matches?"wipe":"both"));
    const files = frames.map((frame,i)=>{
      const side=i?"after":"before";
      const variant=key==="review" ? (i?"festival-after":"festival-draft") : key+"-"+side;
      const file="assets/cases/"+variant+".html";
      frame.title=examples[key].labels[i]+" · "+titles[key];
      $("#source-"+side).href="https://github.com/Seung-Won-Yu/codex-agent-kit/blob/main/"+file;
      return file;
    });
    function reset(){
      endReplay();
      log.hidden=true;
      generation++;
      extra=false;
      width.value=390;
      add.setAttribute("aria-pressed","false");
      add.textContent="+ 열린 문의 추가";
      frames.forEach((frame,i)=>{
        frame.src=files[i];
        frame.removeAttribute("srcdoc");
      });
      mode(bench.dataset.mode);
    }
    $("#again").onclick=reset;
    // Re-run the two archived scripts with the same extra open ticket at startup.
    add.onclick=async()=>{
      if(extra){reset();return;}
      const request=++generation;
      try{
        const files=await Promise.all(frames.map(async f=>{
          const r=await fetch(f.src);
          if(!r.ok)throw Error("fixture");
          return r.text();
        }));
        if(request!==generation)return;
        const newTicket='<li data-status="open"><span class="avatar violet">김</span><div><h2>초대 링크가 만료됐어요</h2><p class="meta">테스트로 추가한 문의</p></div><span class="status">열림</span></li>';
        frames.forEach((f,i)=>f.srcdoc=files[i].replace("</ul>",newTicket+"</ul>"));
        extra=true;
        add.setAttribute("aria-pressed","true");
        add.textContent="추가한 문의 빼기";
        $(".bench-note").textContent="실제 목록은 전체 4건, 열림 3건입니다. 필터 숫자를 비교하세요.";
      }catch{
        if(request===generation)$(".bench-note").textContent="원본을 불러오지 못했습니다. 다시 시도하세요.";
      }
    };
    // This adapter runs only in a sandboxed copy on explicit replay. It drives the
    // original UI via clicks, then reports the pressed buttons, never a predicted score.
    function exercise(id){
      const shows=()=>[...document.querySelectorAll("button.show")];
      function report(action) {
        const active=shows().filter(b=>b.getAttribute("aria-pressed")==="true")
          .map(b=>b.querySelector(".name,.artist").textContent.trim()).sort();
        const alert=document.querySelector('[role="alert"]').textContent;
        parent.postMessage({id, action, active, alert, kind:"schedule-check"},"*");
      }
      addEventListener("message",event=>{
        if(event.source!==parent || event.data?.id!==id)return;
        if(event.data.name==="check"){ report("check"); return; }
        const button=shows().find(b=>b.textContent.includes(event.data.name));
        if(!button)return;
        scrollTo(0,scrollY+button.getBoundingClientRect().top-innerHeight*.42);
        button.click();
        report(event.data.name);
      });
      report("ready");
    }

    const run=$("#test-both"), log=$("#replay-log");
    const steps=[
      ["오후네시","오후네시","19:00 오후네시 담기"],
      ["한낮","오후네시,한낮","19:40 한낮 이어 담기"],
      ["파동","오후네시,한낮","파동과 두 팀의 충돌 확인"],
      ["check","오후네시,한낮","5초 뒤 경고 비교"]
    ];
    let replay=null, timer;
    function endReplay(){
      clearTimeout(timer);
      if(replay){
        replay=null;
        modes.forEach(b=>b.disabled=false);
        mode(bench.dataset.mode);
      }
      run.textContent="▶ 8초 동시 검증";
      pair.classList.remove("checking");
    }
    function deadline(){
      clearTimeout(timer);
      timer=setTimeout(()=>{
        endReplay();
        log.textContent="검증 응답이 지연됐습니다. 초기화한 뒤 다시 시도하세요.";
      },9000);
    }
    function advance(){
      if(!replay)return;
      const [name,,instruction]=steps[replay.index];
      const current=log.children[replay.index];
      current.className="current";
      current.textContent=instruction;
      replay.seen.clear();
      deadline();
      for(const frame of frames) frame.contentWindow.postMessage({id:replay.id,name},"*");
    }
    if (key==="festival") window.addEventListener("message",e=>{
      if(!replay || e.data?.kind!=="schedule-check" || e.data.id!==replay.id ||
         !Array.isArray(e.data.active) || typeof e.data.alert!=="string")return;
      const side=frames.findIndex(f=>f.contentWindow===e.source);
      if(side<0||replay.seen.has(side))return;
      const index=replay.index;
      if(e.data.action!==(index<0?"ready":steps[index][0]))return;
      replay.seen.set(side,e.data);
      if(replay.seen.size<2)return;
      clearTimeout(timer);
      if(index>=0){
        const [,expected,label]=steps[index];
        const result=[0,1].map(i=>replay.seen.get(i));
        const warnings=result.map(r=>expected.split(",").every(name=>r.alert.includes(name)));
        const ok=result.every(r=>r.active.join(",")===expected) && (index!==2||warnings.every(Boolean));
        const li=log.children[index];
        li.className=ok?"pass":"fail";
        li.textContent=(ok?"✓ ":"! ")+label;
        const line=document.createElement("small");
        const values=index===3 ? warnings.map(shown=>shown?"유지":"사라짐") : result.map(r=>r.active.length+"팀");
        line.textContent="단독 "+values[0]+" · 키트 "+values[1];
        li.append(line);
      }
      if(++replay.index===steps.length){endReplay();return;}
      if(index===2)log.children[3].className="waiting";
      timer=setTimeout(advance,index===2?5050:index<0||reduceMotion.matches?0:1250);
    });
    run.onclick=async()=>{
      if(replay){reset();return;}
      mode(phone.matches?"wipe":"both");
      modes.forEach(b=>b.disabled=true);
      frames.forEach(f=>{f.inert=true;f.loading="eager";});
      const id=++generation;
      replay={id,index:-1,seen:new Map()};
      pair.classList.add("checking");
      run.textContent="■ 검증 중지";
      log.replaceChildren(...steps.map(([, ,label])=>{
        const li=document.createElement("li");
        li.textContent=label;
        return li;
      }));
      log.hidden=false;
      scaleFrames();
      bench.scrollIntoView({block:"start",behavior:reduceMotion.matches?"instant":"smooth"});
      deadline();
      try{
        const docs=await Promise.all(frames.map(async f=>{
          const response=await fetch(f.src);
          if(!response.ok)throw Error("fixture");
          return response.text();
        }));
        if(replay?.id!==id)return;
        frames.forEach((f,i)=>{
          f.srcdoc=docs[i]+"<script>addEventListener('load',()=>("+exercise.toString()+")("+id+"))<"+"/script>";
        });
      }catch{
        if(replay?.id!==id)return;
        endReplay();
        log.textContent="결과물을 불러오지 못했습니다. 다시 시도하세요.";
      }
    };

    const item=examples[key];
    bench.dataset.test=key;
    $("#job-code").textContent = {festival:"01",review:"01B",inbox:"02",layout:"03"}[key];


    for(const [target,property] of Object.entries({request:"title","try-it":"tip",credit:"credit",observation:"finding",tradeoff:"detail"}))
      $("#"+target).textContent=item[property];
    $("#method").href=reports+item.report;
    add.hidden=key!=="inbox";
    run.hidden=key!=="festival";

    if (run.hidden) $("#trial-cost").remove();
    $("#device-size").hidden=key!=="review";
    $("#resize-layout").hidden=key!=="layout";
    all(".cap strong").forEach((label,i)=>{
      label.textContent=item.labels[i];
      all(".wipe-labels span")[i].textContent=item.labels[i];
      modes[i+2].textContent=item.labels[i];
    });
    // Reserve the full comparison height immediately, but only prepare nearby documents.
    if (!("IntersectionObserver" in window)) return reset();
    // Give the two independent documents different lead distances on a normal scroll.
    // A direct jump or keyboard interaction still loads both immediately.
    function prepare(i) {
      if (!generation && !frames[i].hasAttribute("src")) frames[i].src=files[i];
    }
    [930, 590].forEach((lead,i)=>{
      const near = new IntersectionObserver(entries=>{
        if (!entries.some(entry=>entry.isIntersecting)) return;
        near.disconnect();
        prepare(i);
      },{rootMargin:lead+"px 0px"});
      near.observe(bench);
    });
    const prepareBoth = () => { prepare(0); prepare(1); };
    bench.addEventListener("focusin",prepareBoth,{once:true});
    bench.addEventListener("pointerdown",prepareBoth,{once:true});
    mode(bench.dataset.mode,false); // ResizeObserver measures after the four sheets are installed.
  }
  // Keep all sandboxed pages mounted. Reorder the reading flow without resetting any exercise.
  function prioritize(job) {
    const first = comparisons.findIndex(sheet => sheet.dataset.example === job);
    comparisons.forEach((sheet,i) => {
      sheet.style.order = (i - first + comparisons.length) % comparisons.length;
    });
  }
  document.addEventListener("keydown",e=>{
    if(e.defaultPrevented||e.isComposing||e.altKey||e.metaKey||e.ctrlKey||e.target.closest("dialog,input,textarea,select,[contenteditable]")||document.querySelector("dialog[open],.topnav.expanded"))return;
    if(document.querySelector(".flight").getBoundingClientRect().bottom>innerHeight*.5 && e.key==="Enter" && !e.target.closest("a,button,summary")){
      e.preventDefault();
      if (!e.repeat) document.querySelector(".launch").click();
    } else if (/^[1234]$/.test(e.key)) {
      const rect = series.getBoundingClientRect();
      if (rect.top < innerHeight && rect.bottom > 0) visit(comparisons[Number(e.key)-1]);
    }
  });
  setupPrinter(examples,prioritize);
})();
