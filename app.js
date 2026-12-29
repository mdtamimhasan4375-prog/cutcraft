"use strict";
/* CutCraft Studio — video editing service (original fictional brand, Dhaka).
   All state lives in the browser via localStorage (cc_ prefix). Passwords are
   kept only as per-user salted SHA-256 hashes, never in plain text. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const taka=n=>"৳"+Math.round(n).toLocaleString("en-IN");
const store={get(k,d){try{const v=localStorage.getItem("cc_"+k);return v?JSON.parse(v):d}catch(e){return d}},
 set(k,v){localStorage.setItem("cc_"+k,JSON.stringify(v))}};
const img=f=>"images/"+f+".jpg";

/* ---------------- catalogue data ---------------- */
const CATS=["YouTube","Wedding","Corporate","Ads & Social","Music Video","Documentary"];
const EDITORS=[
 {id:"rafid",name:"Rafidul Islam",role:"Lead Editor & Founder",spec:"YouTube & Documentary",exp:9,projects:640,rating:4.9,followers:8210,color:"#ff4d3d",photo:"editor-rafid",skills:["Premiere Pro","DaVinci Resolve","Story structure","Sound design"],bio:"Rafid founded CutCraft in a Mirpur spare room in 2018 after editing travel vlogs for three of Bangladesh's biggest creators. He still cuts every flagship documentary himself and reviews each delivery before it leaves the studio."},
 {id:"nabila",name:"Nabila Chowdhury",role:"Senior Editor, Weddings",spec:"Wedding Films",exp:7,projects:412,rating:5.0,followers:6930,color:"#e84393",photo:"editor-nabila",skills:["Wedding films","Colour grading","Same-day edits","Multi-cam sync"],bio:"Nabila has cut more than 400 wedding films across Dhaka, Chattogram and Sylhet. Couples book her a season ahead for her quiet, emotional pacing and the teaser she delivers before the walima ends."},
 {id:"tanmoy",name:"Tanmoy Sarker",role:"Motion Graphics Artist",spec:"Ads & Social",exp:6,projects:530,rating:4.8,followers:5415,color:"#6c5ce7",skills:["After Effects","Animated titles","Product ads","Reels & Shorts"],bio:"Tanmoy builds the scroll-stopping first three seconds. His animated product ads for local fashion and food brands regularly outperform the brands' own boosted posts."},
 {id:"farhana",name:"Farhana Rahman",role:"Colourist",spec:"Colour Grading",exp:8,projects:390,rating:4.9,followers:4780,color:"#00b894",skills:["DaVinci Resolve","HDR finishing","Skin-tone matching","Film emulation"],bio:"Farhana trained in Mumbai and grades everything from wedding films to streaming series. Her signature warm-teal look is the most requested grade in the studio."},
 {id:"sakib",name:"Sakib Hasan",role:"YouTube Editor",spec:"YouTube & Podcasts",exp:5,projects:720,rating:4.8,followers:6120,color:"#0984e3",skills:["Retention editing","Podcasts","Subtitles (Bangla/English)","Thumbnails"],bio:"Sakib edits 20+ videos a week for creators in tech, finance and comedy. He reads retention graphs the way traders read charts and cuts every dip before it happens."},
 {id:"priya",name:"Priya Das",role:"Corporate Editor",spec:"Corporate & Events",exp:6,projects:305,rating:4.9,followers:3980,color:"#e17055",skills:["Brand films","Event highlights","Interviews","Annual reports"],bio:"Priya turns boardroom footage into films people actually finish. Banks, NGOs and garment exporters trust her with launch films and leadership interviews."},
 {id:"ariful",name:"Ariful Karim",role:"Music Video Editor",spec:"Music Video",exp:7,projects:260,rating:4.7,followers:5340,color:"#d63031",skills:["Beat cutting","VFX clean-up","Lyric videos","Live sessions"],bio:"Ariful cuts on the kick drum. From indie lyric videos to arena concert films, his edits move exactly the way the track feels."},
 {id:"mim",name:"Mim Akter",role:"Social Content Editor",spec:"Ads & Social",exp:4,projects:890,rating:4.8,followers:7260,color:"#00cec9",skills:["Reels & TikTok","UGC-style ads","Captions","Trend formats"],bio:"Mim delivers 40+ vertical cuts a week for restaurants, boutiques and delivery brands. If it trends on a Tuesday, her clients are posting it by Wednesday."}];
const editorById=id=>EDITORS.find(e=>e.id===id);
/* id,title,cat,format,client,img,duration,turnaround,views,rating,editor,tags,brief,deliverables,results[3] */
const PR=(id,title,cat,format,client,im,dur,turn,views,rating,editor,tags,brief,deliv,results)=>({id,title,cat,format,client,img:im,dur,turn,views,rating,editor,tags,brief,deliv,results});
const PROJECTS=[
PR("dhaka-food-tour","Dhaka Street Food Tour — 12 Stops in One Night","YouTube","16:9 · 4K","Food vlog channel, 890K subscribers","food-spread","18:42","48 hours",2400000,4.9,"sakib",["food","vlog","dhaka","retention"],"A creator filmed nine hours across Old Dhaka and needed a tight, funny cut that kept viewers past the mid-roll. We rebuilt the route order around the strongest reactions and captioned every price in Bangla and English.",["18:42 main video (4K)","3 vertical Shorts","Bangla + English subtitles","Thumbnail frame pack"],[["2.4M","views in 30 days"],["61%","average retention"],["+38K","new subscribers"]]),
PR("tech-review-series","Smartphone Review Series — 6 Episodes","YouTube","16:9 · 4K","Tech channel, 1.2M subscribers","edit-desk","11:08 avg","24 hours each",5100000,4.8,"sakib",["tech","review","series","b-roll"],"Six phone reviews shot back-to-back needed one consistent look, spec graphics and chapters. We built a reusable graphics kit so every episode shipped within a day of filming.",["6 episodes (4K)","Spec comparison graphics","Chapters + pinned comment copy","Shorts cutdowns ×12"],[["5.1M","series views"],["24h","average turnaround"],["9.2%","click-through rate"]]),
PR("podcast-season","Founder Stories Podcast — Season 2","YouTube","16:9 · HD","Business podcast, Dhaka","podcast-mic","52:10 avg","3 days",860000,4.9,"sakib",["podcast","multi-cam","interview"],"Three-camera podcast recordings with uneven audio and long pauses. We cleaned the sound, cut to the active speaker, and pulled two quotable clips from every episode.",["12 episodes (HD)","24 vertical clips","Audiogram templates","Episode transcripts"],[["860K","season views"],["2×","clip shares vs S1"],["4.9★","listener rating"]]),
PR("ayesha-rahim-wedding","Ayesha & Rahim — Gulshan Wedding Film","Wedding","16:9 · 4K","Private couple, Gulshan","wedding-couple","6:24","10 days",0,5.0,"nabila",["wedding","highlight","teaser"],"Two days of holud, nikah and reception footage from four cameras. The couple wanted a film that felt like memory, not a slideshow — natural sound, family speeches and one quiet rooftop moment.",["6:24 highlight film (4K)","60-second teaser","Full ceremony edit","Family reaction cut"],[["5.0★","couple rating"],["48h","teaser delivery"],["3","family referrals"]]),
PR("seaside-walima","Nusrat & Tanvir — Cox's Bazar Walima","Wedding","16:9 · 4K","Private couple, Chattogram","wedding-seaside","5:48","12 days",0,5.0,"nabila",["wedding","destination","drone"],"A beachside walima with drone footage, sea wind on every microphone and a golden-hour portrait session. We rebuilt the vows from three audio sources and graded for the sunset.",["5:48 highlight film (4K)","Drone opening sequence","90-second reel","Print-ready still frames"],[["5.0★","couple rating"],["12 days","full delivery"],["1.1M","reel views"]]),
PR("reception-story","The Reception — A Family Story","Wedding","16:9 · HD","Private family, Sylhet","wedding-reception","8:15","14 days",0,4.9,"nabila",["wedding","family","speeches"],"Grandparents who could not travel needed to feel present. We wove speeches, table visits and the couple's first dance into an eight-minute film the family now screens every Eid.",["8:15 story film (HD)","Speeches-only cut","60-second teaser","USB + private link delivery"],[["4.9★","family rating"],["14 days","delivery"],["40+","family screenings"]]),
PR("bank-brand-film","Trust Bank — Brand Film 2026","Corporate","16:9 · 4K","Private bank, Dhaka HQ","office-tower","2:30","2 weeks",340000,4.9,"priya",["brand film","bank","launch"],"A launch film for a rebrand, shot across six branches. The brief: modern without losing trust. We cut real staff and customers over a calm score and a restrained grade.",["2:30 brand film (4K)","30s TV cutdown","Branch lobby loop","Social versions ×4"],[["340K","launch-week views"],["6","branches featured"],["2 weeks","script to screen"]]),
PR("garment-export-film","Stitched in Bangladesh — Export Showcase","Corporate","16:9 · 4K","Garment exporter, Gazipur","office-team","3:45","10 days",120000,4.8,"priya",["factory","export","b2b"],"European buyers needed proof of scale and compliance in under four minutes. Factory floors, quality labs and worker interviews, cut to a confident industrial rhythm.",["3:45 showcase film (4K)","1-minute buyer cut","English subtitles","Trade-fair loop version"],[["120K","buyer views"],["3","new buyer meetings"],["10 days","delivery"]]),
PR("ngo-annual-film","Pathways Annual Film — Education NGO","Corporate","16:9 · HD","Education NGO, Rajshahi","corporate-presentation","4:20","1 week",95000,5.0,"priya",["ngo","education","donor"],"A donor film built from field footage shot on phones across 14 schools. We stabilised, colour-matched and subtitled everything so the children's own words carried the story.",["4:20 annual film (HD)","60s donor cut","Bangla + English subtitles","Still frames for print report"],[["95K","donor views"],["+22%","donations YoY"],["14","schools featured"]]),
PR("burger-reel-series","Burger Launch — 15 Reels in 15 Days","Ads & Social","9:16 · HD","Burger chain, 9 outlets","food-bowl","0:28 avg","Same day",3900000,4.9,"mim",["reels","food","launch"],"A new menu needed daily vertical content for two weeks. One shoot day became fifteen hooks, each opening on the cheese pull and ending on the nearest outlet.",["15 vertical reels","Hook variants ×30","Captions burned in","Posting calendar"],[["3.9M","total views"],["15 days","daily posting"],["+41%","delivery orders"]]),
PR("fashion-drop","Eid Drop — Fashion Lookbook Film","Ads & Social","9:16 · 4K","Fashion label, Banani","wedding-table","0:45","4 days",1750000,4.8,"tanmoy",["fashion","lookbook","eid"],"Forty outfits, one studio day, a 45-second hero film and a cut for every look. Beat-matched transitions and price cards that matched the label's print identity.",["45s hero film (4K)","40 look cutdowns","Price-card graphics","Story versions ×40"],[["1.75M","hero views"],["40","looks delivered"],["4 days","turnaround"]]),
PR("delivery-app-ad","30-Second App Ad — Grocery Delivery","Ads & Social","9:16 + 16:9","Delivery startup, Dhaka","city-aerial","0:30","5 days",6200000,4.9,"tanmoy",["app ad","motion graphics","ua"],"A user-acquisition ad that had to explain the app in five seconds and prove speed in thirty. Animated UI, a drone sweep over the city and three ending variants for testing.",["30s master ad","3 ending variants","9:16, 16:9, 1:1 versions","Animated UI kit"],[["6.2M","ad impressions"],["-31%","cost per install"],["3","variants tested"]]),
PR("indie-lyric-video","'Brishti Bheja' — Indie Lyric Video","Music Video","16:9 · 4K","Independent artist, Dhaka","river-town-dusk","4:06","1 week",980000,4.9,"ariful",["lyric video","indie","monsoon"],"A monsoon love song with no performance footage — just river-town B-roll and typography. Hand-timed Bangla lyric animation over a dusk grade carried the whole video.",["4:06 lyric video (4K)","Animated Bangla lyrics","15s teaser","Canvas loop for streaming"],[["980K","views"],["4.9★","fan rating"],["1 week","delivery"]]),
PR("concert-film","Winter Fest — Live Concert Film","Music Video","16:9 · 4K","Music festival, Dhaka","concert-lights","58:30","2 weeks",1500000,4.8,"ariful",["concert","live","multi-cam"],"Eight cameras, two stages, one night. We synced the full show to the board mix, cut crowd energy into every chorus and delivered a film plus a clip per artist.",["58:30 concert film (4K)","14 artist clips","Crowd-reaction reel","Audio-synced masters"],[["1.5M","film views"],["14","artist clips"],["8","cameras synced"]]),
PR("stage-session","Acoustic Sessions — Live Studio Series","Music Video","16:9 · HD","Streaming platform","stage-pink","3:52 avg","3 days each",720000,4.8,"ariful",["live session","acoustic","series"],"A monthly live-session series needing one recognisable look. We built the grade and title package once, then cut each session to the performance's own dynamics.",["8 session films (HD)","Title + grade package","Vertical chorus clips","Behind-the-scenes cut"],[["720K","series views"],["8","sessions delivered"],["3 days","per episode"]]),
PR("river-documentary","The Last Ferrymen — River Documentary","Documentary","16:9 · 4K","Independent production","hiker-summit","24:18","6 weeks",2100000,5.0,"rafid",["documentary","river","festival"],"Forty hours of footage from the Jamuna chars shaped into a 24-minute festival cut. Structure first, then sound design built from the river itself.",["24:18 festival cut (4K)","52-minute broadcast cut","English subtitles","Trailer + poster frames"],[["2.1M","online views"],["3","festival selections"],["6 weeks","edit"]]),
PR("marathon-film","Dhaka Marathon — Official Film","Documentary","16:9 · 4K","Sports event organiser","marathon","7:40","1 week",640000,4.9,"rafid",["sports","event","drone"],"Drone, bike-cam and finish-line cameras across a 42km route. The film had to honour elite runners and first-timers in the same seven minutes.",["7:40 official film (4K)","60s sponsor cut","Finisher highlight reel","Photo-finish frames"],[["640K","views"],["12K","runners featured"],["1 week","delivery"]]),
PR("realestate-tour","Skyline Residences — Property Film","Corporate","16:9 · 4K","Real-estate developer, Uttara","house-exterior","2:12","6 days",280000,4.8,"priya",["real estate","property","drone"],"A launch film for a residential project: drone approach, model-flat walkthrough and neighbourhood life, cut so buyers feel the morning light before they visit.",["2:12 property film (4K)","60s social cut","Floor-plan overlays","Agent talking-head version"],[["280K","views"],["+35%","site visits"],["6 days","delivery"]]),
PR("creator-challenge","100 Days Challenge — Finale Episode","YouTube","16:9 · HD","Lifestyle channel, 2.1M subscribers","camera-operator","21:36","72 hours",4800000,4.9,"sakib",["challenge","finale","vlog"],"A hundred days of phone footage, one finale. We logged every day, built a callback structure and cut a 21-minute episode that rewarded loyal viewers.",["21:36 finale (HD)","100-day recap montage","3 Shorts","Community-post frames"],[["4.8M","views"],["68%","retention"],["72h","turnaround"]]),
PR("wedding-teaser-reel","Holud Night — Teaser Reel","Wedding","9:16 · 4K","Private couple, Dhanmondi","wedding-hands","0:58","24 hours",890000,5.0,"nabila",["holud","teaser","reel"],"The couple wanted a holud teaser online before the wedding day itself. Overnight edit: colour, dhol, laughter — posted by breakfast.",["58s vertical teaser (4K)","16:9 version","Cover frame","Story cutdowns ×3"],[["890K","views"],["24h","delivery"],["5.0★","couple rating"]]),
PR("startup-pitch-film","Pitch Film — Fintech Seed Round","Corporate","16:9 · HD","Fintech startup, Gulshan","corporate-meeting","1:58","4 days",45000,4.9,"priya",["pitch","fintech","investor"],"Investors give a pitch film ninety seconds. Founder to camera, product in hand, numbers on screen — cut tight enough to hold a room.",["1:58 pitch film (HD)","60s teaser","Deck still frames","Subtitled version"],[["45K","investor views"],["4 days","delivery"],["Seed","round closed"]]),
PR("street-style-doc","Old Dhaka After Dark — Short Doc","Documentary","16:9 · 4K","Culture magazine","city-skyline","12:44","3 weeks",1300000,4.9,"rafid",["city","night","culture"],"Night markets, rickshaw bells and the last tea stalls. A twelve-minute portrait of the old city after midnight, graded for neon and sodium light.",["12:44 short doc (4K)","Trailer","Vertical clips ×5","English subtitles"],[["1.3M","views"],["3 weeks","edit"],["4.9★","audience rating"]])];
const projectById=id=>PROJECTS.find(p=>p.id===id);
const SERVICES=[
 {id:"youtube",name:"YouTube Editing",cat:"YouTube",img:"edit-desk",from:2500,per:"per finished minute",turn:"24–72 hours",desc:"Retention-first edits for vlogs, reviews, podcasts and challenges — hooks in the first 15 seconds, pattern interrupts, chapters and Shorts from the same footage.",features:["Hook + retention structure","B-roll, zooms & sound effects","Bangla / English subtitles","2 Shorts included per video","Thumbnail frame suggestions"]},
 {id:"wedding",name:"Wedding Films",cat:"Wedding",img:"wedding-couple",from:18000,per:"per highlight film",turn:"7–14 days",desc:"Highlight films, teasers and full ceremony edits that feel like memory. Multi-camera sync, family speeches and a grade that flatters every skin tone.",features:["4–8 minute highlight film","60-second teaser in 48 hours","Full ceremony edit","Licensed music included","Private delivery link + USB"]},
 {id:"corporate",name:"Corporate & Brand Films",cat:"Corporate",img:"corporate-meeting",from:35000,per:"per film",turn:"1–2 weeks",desc:"Brand films, launch videos, factory showcases and leadership interviews — boardroom-safe, investor-ready and cut for every screen you own.",features:["Script-to-screen editing","Motion graphics & lower thirds","Subtitles in Bangla + English","TV, lobby & social versions","Invoice + VAT documents"]},
 {id:"social",name:"Ads, Reels & Shorts",cat:"Ads & Social",img:"food-spread",from:1500,per:"per vertical cut",turn:"Same day – 4 days",desc:"Scroll-stopping vertical content for restaurants, fashion labels and apps. One shoot day becomes a month of hooks, captions and offers.",features:["Hook-first 3-second openings","Burned-in captions","Trend formats & sounds","Bulk packs of 10–30 cuts","Posting calendar included"]},
 {id:"grading",name:"Colour Grading",cat:"Music Video",img:"timeline-waveform",from:1200,per:"per finished minute",turn:"2–5 days",desc:"DaVinci Resolve finishing by a dedicated colourist — skin-tone matching across cameras, film emulation and HDR delivery for streaming.",features:["Shot matching across cameras","Signature warm-teal look","HDR + SDR masters","Before/after stills","Revision round included"]},
 {id:"motion",name:"Motion Graphics & Titles",cat:"Ads & Social",img:"concert-fireworks",from:8000,per:"per package",turn:"3–7 days",desc:"Animated titles, logo stings, explainer graphics and lyric animation that match your brand — built once, reused across every video.",features:["Animated logo sting","Lower thirds & title kit","Lyric video animation","Explainer scenes","Source project files"]},
 {id:"music",name:"Music Videos & Live Sessions",cat:"Music Video",img:"concert-lights",from:22000,per:"per video",turn:"1–2 weeks",desc:"Beat-cut performance edits, lyric videos and multi-camera concert films synced to the board mix — energy preserved, mistakes invisible.",features:["Beat-accurate cutting","Multi-cam sync to board mix","VFX clean-up","Vertical chorus clips","Festival-ready masters"]},
 {id:"documentary",name:"Documentary Editing",cat:"Documentary",img:"river-town-dusk",from:45000,per:"per project",turn:"3–6 weeks",desc:"Structure editing for long-form stories: logging, paper edit, sound design and festival/broadcast masters with subtitles.",features:["Footage logging & paper edit","Story structure consulting","Sound design & mix","Festival + broadcast cuts","English subtitles"]}];
const serviceById=id=>SERVICES.find(s=>s.id===id);
const PLANS=[
 {id:"creator",name:"Creator",price:14900,per:"per month",features:["4 YouTube videos (up to 15 min)","8 Shorts / Reels","Subtitles Bangla or English","48-hour turnaround","1 revision round per video"]},
 {id:"studio",name:"Studio",price:34900,per:"per month",pop:true,features:["10 videos or 30 vertical cuts","Dedicated editor + colourist","24-hour priority turnaround","Motion graphics kit included","2 revision rounds per video","Monthly performance review"]},
 {id:"brand",name:"Brand & Agency",price:74900,per:"per month",features:["Unlimited requests, 2 at a time","Brand film + social content","Same-day social cuts","Account manager on call","Invoice, VAT & NDA support"]}];
const POSTS=[
 {id:"retention-cuts",title:"The 15-Second Rule: Editing YouTube Videos People Finish",cat:"YouTube",date:"22 Dec 2026",read:"5 min read",img:"edit-desk",author:"Sakib Hasan",body:["Most viewers decide in the first fifteen seconds. Our rule: state the payoff, show the best moment early, then earn the right to slow down. Every CutCraft YouTube edit opens with a hook cut from later in the video.","After the hook, retention is rhythm. A pattern interrupt every 20–40 seconds — a zoom, a cutaway, a sound cue — resets attention without feeling frantic. We read the retention graph of your last video before cutting the next one.","Chapters, pinned comments and two Shorts from the same footage turn one upload into three discovery surfaces. That is why our Creator plan bundles them together."]},
 {id:"wedding-teaser",title:"Why Your Wedding Teaser Should Land Within 48 Hours",cat:"Weddings",date:"14 Dec 2026",read:"4 min read",img:"wedding-couple",author:"Nabila Chowdhury",body:["The week after the wedding is when everyone is still talking about it. A 60-second teaser delivered in 48 hours rides that wave; the full highlight film can take its time.","We edit the teaser from the strongest twelve shots — the entrance, the vows, the first dance, one family reaction. Natural sound under licensed music does the emotional work.","Couples tell us the teaser is the file they actually share. The highlight film is the one they keep. You need both, in that order."]},
 {id:"colour-look",title:"Building a Signature Colour Look for Your Brand",cat:"Colour",date:"5 Dec 2026",read:"6 min read",img:"timeline-waveform",author:"Farhana Rahman",body:["A signature look is not a filter. It is a repeatable set of decisions: how skin tones sit, where highlights roll off, how deep the blacks go. We build it once, then apply it to every video you publish.","Start with matched cameras. Half of grading is simply making a phone, a mirrorless and a drone agree with each other before any style is added.","Our warm-teal look became the studio's most requested grade because it flatters South Asian skin tones under mixed lighting — the exact conditions most Dhaka footage is shot in."]},
 {id:"reels-hooks",title:"40 Reels a Week: How Restaurants Win the Feed",cat:"Social",date:"27 Nov 2026",read:"4 min read",img:"food-spread",author:"Mim Akter",body:["Restaurants do not need better cameras; they need more hooks. One shoot day — steam, sizzle, cheese pull, the chef's hands — becomes fifteen vertical cuts with different first three seconds.","Captions are not optional. Most viewers watch muted, so every reel carries burned-in Bangla or English captions and the price on screen before the end card.","Post daily for two weeks, then read the numbers. The two best-performing hooks become your next shoot's shot list."]},
 {id:"corporate-film",title:"Corporate Films People Actually Finish",cat:"Corporate",date:"18 Nov 2026",read:"5 min read",img:"corporate-meeting",author:"Priya Das",body:["The average corporate film loses half its audience by minute one. The fix is structure: a human problem in the first twenty seconds, proof in the middle, one clear ask at the end.","Real staff beat stock footage. A factory floor in Gazipur, a branch team in Chattogram — authenticity is the production value buyers and investors respond to.","Cut every film three ways from the start: the full version, a 60-second cut and verticals. Re-editing later costs more than planning now."]},
 {id:"documentary-structure",title:"From 40 Hours to 24 Minutes: Documentary Structure",cat:"Documentary",date:"9 Nov 2026",read:"7 min read",img:"river-town-dusk",author:"Rafidul Islam",body:["Documentary editing is writing with other people's sentences. We log every hour, mark the moments that change something, and build a paper edit before touching the timeline.","The ferrymen film worked because we let the river set the pace — long crossings, short interviews, sound design built from water and rope.","If your footage feels like a pile instead of a story, the answer is rarely more footage. It is a stricter structure."]}];
const TESTIMONIALS=[
 {name:"Arman Hossain",role:"Food vlogger, 890K subscribers",text:"CutCraft rebuilt my Dhaka food tour and retention jumped from 38% to 61%. They understand YouTube better than most channels do.",stars:5},
 {name:"Ayesha & Rahim",role:"Wedding film, Gulshan",text:"The teaser arrived before our walima and the highlight film made my mother cry — in the good way. Worth every taka.",stars:5},
 {name:"Sharmin Akter",role:"Marketing Lead, delivery startup",text:"One shoot day became fifteen reels and a 41% lift in delivery orders. Same-day turnaround is real — I have tested it.",stars:5},
 {name:"Imran Chowdhury",role:"Founder, fintech startup",text:"Our pitch film held the room. Investors quoted lines from it back to us in the meeting. Closed our seed round that quarter.",stars:5}];
const FAQS=[
 ["How do I send you my footage?","Share a Google Drive, Dropbox or WeTransfer link in the booking brief — no file-size limit on our side. For very large projects (over 200GB) we can collect a hard drive within Dhaka or receive one by courier."],
 ["How fast is delivery, really?","Reels and Shorts: same day to 4 days. YouTube videos: 24–72 hours. Wedding highlights: 7–14 days with a teaser in 48 hours. Corporate films: 1–2 weeks. Rush options are in the quote calculator on the Pricing page."],
 ["What do revisions include?","Every project includes revision rounds (1–2 depending on plan or package) covering pacing, music, titles and colour tweaks. Structural re-edits after approval are quoted separately — we will always tell you before charging."],
 ["How do I pay?","bKash, Nagad or any Bangladeshi bank card at checkout, in taka with no hidden fees. Monthly plans are invoiced with VAT documents for businesses. Use promo code CUT15 for 15% off your first order."],
 ["Who owns the final video?","You do — full ownership of the delivered masters, forever. We keep project files for 12 months so re-cuts and new versions stay cheap, and we only show work in our portfolio with your permission."],
 ["Can you match my channel's existing style?","Yes. Send two or three reference videos in your brief and we will match pacing, graphics, captions and colour. Most creator clients move to a monthly plan once the style is locked."],
 ["Do you shoot as well, or only edit?","Editing is our craft; we partner with trusted Dhaka camera crews for weddings and corporate shoots and can coordinate the full production on request."],
 ["What if I am not happy with the edit?","Tell us within the revision window and we re-cut. If we still miss the brief after the included revisions, you can cancel the remaining work and pay only for what was delivered."]];

/* ---------------- state helpers ---------------- */
const users=()=>store.get("users",[]);
const session=()=>store.get("session",null);
const currentUser=()=>users().find(u=>u.email===session())||null;
const orders=()=>store.get("orders",[]);
const myOrders=()=>{const u=currentUser();return u?orders().filter(o=>o.email===u.email):[]};
const saved=()=>store.get("saved",[]);
const follows=()=>store.get("follows",[]);
const quotes=()=>store.get("quotes",[]);
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}
 t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3400)}
async function hashPassword(password,salt){
 const text=salt+"::"+password;
 if(crypto&&crypto.subtle){const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}
 let h1=0x811c9dc5,h2=0x01000193;for(let r=0;r<5000;r++)for(let i=0;i<text.length;i++){h1=Math.imul(h1^text.charCodeAt(i),0x01000193);h2=Math.imul(h2+text.charCodeAt(i)+r,0x85ebca6b)}
 return (h1>>>0).toString(16)+(h2>>>0).toString(16)}
const newSalt=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,"0")).join("");
const refCode=p=>p+"-"+Math.random().toString(36).slice(2,8).toUpperCase();
const initials=n=>n.split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase();
const stars=n=>"★".repeat(n)+"☆".repeat(5-n);
const fmtViews=v=>v>=1e6?(v/1e6).toFixed(1).replace(/\.0$/,"")+"M":v>=1e3?Math.round(v/1e3)+"K":String(v);
const qs=k=>new URLSearchParams(location.search).get(k);
function toggleSave(id,btn){let s=saved();const on=s.includes(id);
 s=on?s.filter(x=>x!==id):[...s,id];store.set("saved",s);
 $$("[data-save]").forEach(b=>{if(b.dataset.save===id){b.classList.toggle("saved",!on);b.textContent=!on?"♥":"♡"}});
 toast(on?"Removed from saved projects":"Saved — find it in your dashboard")}
function toggleFollow(id){let f=follows();const on=f.includes(id);
 f=on?f.filter(x=>x!==id):[...f,id];store.set("follows",f);
 toast(on?"Unfollowed "+editorById(id).name:"Following "+editorById(id).name+" — new work will surface first");
 return !on}
function applyTheme(){document.documentElement.dataset.theme=store.get("theme","dark")}

/* ---------------- chrome ---------------- */
const NAV=[["work.html","Work"],["services.html","Services"],["pricing.html","Pricing"],["editors.html","Editors"],["blog.html","Blog"],["about.html","About"],["contact.html","Contact"]];
function header(page){const u=currentUser();
 return `<header><div class="wrap nav">
 <a class="logo" href="index.html"><span class="mark">✂</span>Cut<em>Craft</em></a>
 <nav class="nav-links">${NAV.map(([h,l])=>`<a href="${h}" class="${page===h?"on":""}">${l}</a>`).join("")}</nav>
 <div class="nav-actions">
  <button class="icon-btn" id="themeBtn" title="Toggle dark / light theme">${store.get("theme","dark")==="dark"?"☀":"☾"}</button>
  ${u?`<a class="btn ghost small" href="dashboard.html">Dashboard</a>`:`<a class="btn ghost small" href="login.html">Log in</a>`}
  <a class="btn small" href="book.html">Book a Project</a>
  <button class="icon-btn burger" id="burgerBtn" aria-label="Menu">☰</button>
 </div></div>
 <div class="mobile-menu" id="mobileMenu">${NAV.map(([h,l])=>`<a href="${h}">${l}</a>`).join("")}
 <a href="${u?"dashboard.html":"login.html"}">${u?"Dashboard":"Log in"}</a><a href="book.html">Book a Project</a></div></header>`}
function footer(){return `<footer><div class="wrap">
 <div class="foot-grid">
  <div><a class="logo" href="index.html"><span class="mark">✂</span>Cut<em>Craft</em></a>
   <p style="color:var(--muted);margin-top:14px;max-width:320px">Dhaka's video editing studio for creators, couples and brands. You shoot it — we make people watch it to the end.</p>
   <p class="mono" style="margin-top:14px;color:var(--accent)">TC 00:00:00:00 — EST. 2018</p></div>
  <div><h4>Studio</h4><a href="work.html">Our Work</a><a href="services.html">Services</a><a href="pricing.html">Pricing & Quotes</a><a href="editors.html">Meet the Editors</a><a href="about.html">About CutCraft</a></div>
  <div><h4>Clients</h4><a href="book.html">Book a Project</a><a href="dashboard.html">Client Dashboard</a><a href="login.html">Log in</a><a href="signup.html">Create Account</a><a href="faq.html">FAQ</a></div>
  <div><h4>Editing tips, monthly</h4><p style="color:var(--muted);font-size:14.5px;margin-bottom:12px">One practical email a month — hooks, pacing and colour. No noise.</p>
   <form id="newsForm" novalidate><div style="display:flex;gap:9px"><input type="email" id="newsEmail" aria-label="Email address" style="flex:1"><button class="btn small" type="submit">Join</button></div>
   <div class="err" id="newsErr">Enter a valid email address.</div></form>
   <p style="color:var(--muted);font-size:14px;margin-top:16px">House 12, Road 5, Dhanmondi, Dhaka 1205<br>hello@cutcraft.studio · +880 1700-000000</p></div>
 </div>
 <div class="foot-bottom"><span>© 2026 CutCraft Studio, Dhaka. All edits delivered with full ownership.</span>
 <span class="mono">bKash · Nagad · Card — prices in ৳</span></div>
</div></footer>`}
function mountChrome(page,html){applyTheme();$("#app").innerHTML=header(page)+html+footer();
 $("#themeBtn").onclick=()=>{const t=store.get("theme","dark")==="dark"?"light":"dark";store.set("theme",t);applyTheme();$("#themeBtn").textContent=t==="dark"?"☀":"☾"};
 $("#burgerBtn").onclick=()=>$("#mobileMenu").classList.toggle("open");
 $("#newsForm").onsubmit=e=>{e.preventDefault();const v=$("#newsEmail").value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){$("#newsErr").style.display="block";return}
  $("#newsErr").style.display="none";$("#newsEmail").value="";toast("Subscribed — first editing-tips email lands next month")};
 bindSaveButtons()}
function bindSaveButtons(root=document){root.querySelectorAll("[data-save]").forEach(b=>{
 const on=saved().includes(b.dataset.save);b.classList.toggle("saved",on);b.textContent=on?"♥":"♡";
 b.onclick=e=>{e.preventDefault();toggleSave(b.dataset.save,b)}})}
function projectCard(p){return `<article class="film">
 <div class="thumb"><a href="project.html?id=${p.id}"><img src="${img(p.img)}" alt="${esc(p.title)}" loading="lazy"></a>
 <span class="fmt">${esc(p.format)}</span><span class="tc mono">▶ ${p.dur}</span>
 <button class="save-btn" data-save="${p.id}" title="Save project" aria-label="Save project">♡</button></div>
 <div class="film-body"><span class="tag">${p.cat}</span>
 <h3><a href="project.html?id=${p.id}">${esc(p.title)}</a></h3>
 <p>${esc(p.client)}</p>
 <div class="meta-row"><span>⏱ ${p.turn}</span>${p.views?`<span>👁 ${fmtViews(p.views)} views</span>`:""}<span class="stars">${stars(Math.round(p.rating))}</span><span>${p.rating.toFixed(1)}</span></div>
 </div></article>`}
function editorCard(e){const on=follows().includes(e.id);
 return `<article class="person">
 ${e.photo?`<img class="avatar" src="${img(e.photo)}" alt="${esc(e.name)}">`:`<div class="avatar" style="background:${e.color}">${initials(e.name)}</div>`}
 <h3><a href="editor.html?id=${e.id}">${esc(e.name)}</a></h3>
 <p><b style="color:var(--accent)">${esc(e.role)}</b></p>
 <p style="margin:8px 0">${esc(e.spec)} · ${e.exp} yrs · ${e.projects} projects</p>
 <p class="stars">${stars(Math.round(e.rating))} <span style="color:var(--muted)">${e.rating.toFixed(1)}</span></p>
 <div style="display:flex;gap:9px;justify-content:center;margin-top:16px">
 <a class="btn ghost small" href="editor.html?id=${e.id}">Profile</a>
 <button class="btn small ${on?"ghost":""}" data-follow="${e.id}">${on?"Following":"Follow"}</button></div></article>`}
function bindFollows(root=document){root.querySelectorAll("[data-follow]").forEach(b=>{
 b.onclick=()=>{const on=toggleFollow(b.dataset.follow);b.textContent=on?"Following":"Follow";b.classList.toggle("ghost",on)}})}
function ctaBand(title,sub){return `<section class="sec" style="padding-top:10px"><div class="wrap"><div class="cta-band">
 <div><h2>${title}</h2><p style="margin-top:8px">${sub}</p></div>
 <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="book.html">Book a Project</a>
 <a class="btn ghost" href="pricing.html" style="color:#fff;border-color:rgba(255,255,255,.4)">Get an Instant Quote</a></div>
</div></div></section>`}

/* ---------------- pages: home / work / project ---------------- */
function pageIndex(){
 const featured=["dhaka-food-tour","ayesha-rahim-wedding","delivery-app-ad","concert-film","river-documentary","burger-reel-series"].map(projectById);
 mountChrome("index.html",`
 <section class="hero"><div class="hero-bg"><img src="${img("hero-studio")}" alt="CutCraft editing studio in Dhaka"></div>
 <div class="wrap hero-in">
  <p class="kicker mono">● REC — Dhaka Video Editing Studio</p>
  <h1>You shoot it.<br>We make them <span style="color:var(--accent)">watch<br>to the end.</span></h1>
  <p class="lead" style="margin-top:18px">YouTube videos, wedding films, ads and documentaries — edited in Dhanmondi by specialists in each craft, delivered in taka with bKash, Nagad or card.</p>
  <div class="hero-cta"><a class="btn" href="book.html">Book a Project →</a>
  <button class="play-btn" id="showreelBtn"><span class="tri">▶</span> Watch the showreel <span class="mono" style="opacity:.75">01:24</span></button></div>
  <div class="timeline"><div class="tl-ruler mono"><span>00:00</span><span>00:15</span><span>00:30</span><span>00:45</span><span>01:00</span><span>01:15</span><span>01:24</span></div>
   <div class="tl-track">
    <span class="tl-clip" style="left:1%;width:21%;background:#ff4d3d">HOOK</span>
    <span class="tl-clip" style="left:23%;width:30%;background:#ffb03a">STORY</span>
    <span class="tl-clip" style="left:54%;width:24%;background:#c6f24e">PAYOFF</span>
    <span class="tl-clip" style="left:79%;width:19%;background:#7ee3c8">END CARD</span>
    <span class="tl-playhead"></span></div></div>
  <div class="stats" style="margin-top:26px">
   <div class="stat"><b data-count="4200">0</b><span>videos delivered</span></div>
   <div class="stat"><b data-count="640">0</b><span>happy clients</span></div>
   <div class="stat"><b data-count="180">0</b><span>million views edited</span></div>
   <div class="stat"><b>4.9★</b><span>average client rating</span></div></div>
 </div></section>
 <section class="sec"><div class="wrap">
  <div class="sec-head"><div><p class="kicker">Selected Work</p><h2>Recent cuts that performed</h2></div>
  <a class="btn ghost" href="work.html">Browse all ${PROJECTS.length} projects →</a></div>
  <div class="grid">${featured.map(projectCard).join("")}</div></div></section>
 <section class="sec" style="background:var(--bg2);border-block:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><div><p class="kicker">Services</p><h2>One studio, every format</h2></div>
  <a class="btn ghost" href="services.html">All services →</a></div>
  <div class="grid4">${SERVICES.slice(0,4).map(s=>`<article class="svc"><img src="${img(s.img)}" alt="${esc(s.name)}" loading="lazy">
   <div class="svc-body"><h3>${s.name}</h3><p>${s.desc}</p>
   <div class="svc-foot"><span class="price">${taka(s.from)}<br><small>${s.per}</small></span>
   <a class="btn small" href="book.html?service=${s.id}">Book</a></div></div></article>`).join("")}</div></div></section>
 <section class="sec"><div class="wrap">
  <div class="sec-head"><div><p class="kicker">Process</p><h2>From raw footage to final cut</h2></div></div>
  <div class="process">
   ${[["TC 00:00","Send your brief","Tell us the goal, share your footage link and pick a turnaround. You get a fixed quote before we start."],
      ["TC 00:20","First cut","Your editor builds the structure — hook, story, payoff — and shares a private review link."],
      ["TC 00:45","Revisions","Comment with timecodes; we refine pacing, music, titles and colour until it feels right."],
      ["TC 01:10","Delivery","Final masters in every format you need, plus project files archived for 12 months."]]
     .map(([tc,t,d])=>`<div class="step"><span class="tc-label mono">${tc}</span><h3>${t}</h3><p>${d}</p></div>`).join("")}
  </div></div></section>
 <section class="sec" style="background:var(--bg2);border-block:1px solid var(--line)"><div class="wrap">
  <div class="sec-head"><div><p class="kicker">The Editors</p><h2>Specialists, not generalists</h2></div>
  <a class="btn ghost" href="editors.html">Meet all ${EDITORS.length} editors →</a></div>
  <div class="grid4">${EDITORS.slice(0,4).map(editorCard).join("")}</div></div></section>
 <section class="sec"><div class="wrap">
  <div class="sec-head"><div><p class="kicker">Client Words</p><h2>Rated 4.9 by the people who pay us</h2></div></div>
  <div class="grid2">${TESTIMONIALS.map(t=>`<div class="quote"><span class="stars">${stars(t.stars)}</span>
   <p>“${t.text}”</p><p class="who">${t.name} — ${t.role}</p></div>`).join("")}</div></div></section>
 ${ctaBand("Got footage sitting on a hard drive?","Send the brief today — first cut back within your chosen turnaround, fixed price in taka.")}
 <div class="modal-bg" id="reelModal"><div class="modal">
  <div class="screen"><img id="reelImg" src="${img(featured[0].img)}" alt="Showreel frame">
  <div class="cap" id="reelCap">${esc(featured[0].title)}</div></div>
  <div class="modal-bar"><button class="btn small" id="reelPlay">⏸ Pause</button>
  <div class="bar"><i id="reelBar"></i></div><span class="mono" id="reelTc">00:00 / 01:24</span>
  <button class="btn ghost small" id="reelClose" style="color:#fff">Close ✕</button></div></div></div>`);
 bindFollows();
 $$("[data-count]").forEach(el=>{const target=+el.dataset.count;let n=0;const step=Math.max(1,Math.round(target/45));
  const iv=setInterval(()=>{n+=step;if(n>=target){n=target;clearInterval(iv)}el.textContent=n.toLocaleString("en-IN")+"+"},28)});
 /* showreel slideshow */
 let ri=0,playing=false,timer=null,sec=0;
 const show=()=>{const p=featured[ri];$("#reelImg").src=img(p.img);$("#reelCap").textContent=p.title+" — "+p.cat};
 const tick=()=>{sec+=2;if(sec>=84){sec=0;ri=0}else if(sec%14===0){ri=(ri+1)%featured.length}
  show();$("#reelBar").style.width=(sec/84*100)+"%";
  $("#reelTc").textContent="00:"+String(sec).padStart(2,"0")+" / 01:24"};
 $("#showreelBtn").onclick=()=>{$("#reelModal").classList.add("open");playing=true;$("#reelPlay").textContent="⏸ Pause";
  clearInterval(timer);timer=setInterval(tick,1000)};
 const close=()=>{$("#reelModal").classList.remove("open");clearInterval(timer);playing=false};
 $("#reelClose").onclick=close;
 $("#reelModal").onclick=e=>{if(e.target.id==="reelModal")close()};
 $("#reelPlay").onclick=()=>{playing=!playing;$("#reelPlay").textContent=playing?"⏸ Pause":"▶ Play";
  clearInterval(timer);if(playing)timer=setInterval(tick,1000)};
}
function pageWork(){
 mountChrome("work.html",`
 <section class="page-hero"><div class="wrap"><p class="kicker mono">● Portfolio</p>
 <h1>Work that earned its views</h1>
 <p class="lead" style="margin-top:12px">${PROJECTS.length} selected projects across YouTube, weddings, corporate, social, music and documentary. Open any project for the brief, deliverables and results.</p></div></section>
 <section class="sec" style="padding-top:38px"><div class="wrap">
 <div class="cat-chips" id="catChips">${["All",...CATS].map((c,i)=>`<button data-cat="${c}" class="${i===0?"on":""}">${c}</button>`).join("")}</div>
 <div class="toolbar">
  <div class="grow"><input id="q" type="search" aria-label="Search projects"></div>
  <select id="fmtSel" style="width:auto" aria-label="Format filter"><option value="">All formats</option>
   <option>16:9</option><option>9:16</option><option>4K</option><option>HD</option></select>
  <select id="sortSel" style="width:auto" aria-label="Sort projects">
   <option value="featured">Sort: Featured</option><option value="views">Most views</option>
   <option value="rating">Highest rated</option><option value="duration">Longest first</option>
   <option value="title">Title A–Z</option></select>
  <button class="btn ghost small" id="viewBtn">☰ List view</button></div>
 <p id="resultCount" style="color:var(--muted);font-weight:700;margin-bottom:18px"></p>
 <div class="grid" id="workGrid"></div>
 <div class="empty" id="workEmpty" style="display:none"><div class="big">🎬</div>
 <h3>No projects match that search</h3><p>Try a different keyword or category.</p>
 <button class="btn" id="clearFilters" style="margin-top:16px">Clear filters</button></div>
 </div></section>
 ${ctaBand("Want results like these?","Tell us about your footage — fixed quote, specialist editor, delivery in taka.")}`);
 let cat="All",list=false;
 const durSec=d=>d.split(":").reduce((a,x)=>a*60+ +x,0);
 function render(){const q=$("#q").value.trim().toLowerCase(),fmt=$("#fmtSel").value,sort=$("#sortSel").value;
  let listP=PROJECTS.filter(p=>(cat==="All"||p.cat===cat)&&(!fmt||p.format.includes(fmt))&&
   (!q||(p.title+" "+p.client+" "+p.cat+" "+p.tags.join(" ")).toLowerCase().includes(q)));
  if(sort==="views")listP.sort((a,b)=>b.views-a.views);
  if(sort==="rating")listP.sort((a,b)=>b.rating-a.rating);
  if(sort==="duration")listP.sort((a,b)=>durSec(b.dur)-durSec(a.dur));
  if(sort==="title")listP.sort((a,b)=>a.title.localeCompare(b.title));
  $("#workGrid").innerHTML=listP.map(projectCard).join("");
  $("#workGrid").classList.toggle("list-view",list);
  $("#workEmpty").style.display=listP.length?"none":"block";
  $("#resultCount").textContent=listP.length+" project"+(listP.length===1?"":"s")+(cat!=="All"?" in "+cat:"");
  bindSaveButtons($("#workGrid"))}
 $("#catChips").onclick=e=>{const b=e.target.closest("[data-cat]");if(!b)return;cat=b.dataset.cat;
  $$("#catChips button").forEach(x=>x.classList.toggle("on",x===b));render()};
 ["q","fmtSel","sortSel"].forEach(id=>$("#"+id).addEventListener("input",render));
 $("#viewBtn").onclick=()=>{list=!list;$("#viewBtn").textContent=list?"▦ Grid view":"☰ List view";render()};
 $("#clearFilters").onclick=()=>{cat="All";$("#q").value="";$("#fmtSel").value="";$("#sortSel").value="featured";
  $$("#catChips button").forEach(x=>x.classList.toggle("on",x.dataset.cat==="All"));render()};
 const preCat=qs("cat");if(preCat&&CATS.includes(preCat)){cat=preCat;
  $$("#catChips button").forEach(x=>x.classList.toggle("on",x.dataset.cat===cat))}
 render();
}
function pageProject(){
 const p=projectById(qs("id"))||PROJECTS[0],e=editorById(p.editor);
 const related=PROJECTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,3);
 const svc=SERVICES.find(s=>s.cat===p.cat)||SERVICES[0];
 mountChrome("work.html",`
 <section class="sec" style="padding-top:36px"><div class="wrap">
 <p style="margin-bottom:18px"><a href="work.html" style="color:var(--accent);font-weight:800">← All work</a>
 <span style="color:var(--muted)"> / ${p.cat}</span></p>
 <div class="split"><div>
  <div class="detail-hero"><img src="${img(p.img)}" alt="${esc(p.title)}">
   <span class="fmt">${esc(p.format)}</span><span class="tc mono">▶ ${p.dur}</span></div>
  <h1 style="font-size:clamp(28px,4vw,42px);margin:26px 0 8px">${esc(p.title)}</h1>
  <p class="lead">${esc(p.client)}</p>
  <div class="result-grid">${p.results.map(([v,l])=>`<div class="result"><b>${v}</b><span>${l}</span></div>`).join("")}</div>
  <h2 style="margin:26px 0 12px">The brief</h2><p style="color:var(--muted);font-size:16.5px">${p.brief}</p>
  <h2 style="margin:30px 0 12px">What we delivered</h2>
  <ul style="list-style:none">${p.deliv.map(d=>`<li style="padding:7px 0 7px 28px;position:relative;color:var(--muted)"><span style="position:absolute;left:2px;color:var(--ok);font-weight:900">✓</span>${d}</li>`).join("")}</ul>
  <div style="margin-top:22px;display:flex;gap:9px;flex-wrap:wrap">${p.tags.map(t=>`<span class="chip">#${t}</span>`).join("")}</div>
 </div>
 <aside>
  <div class="card"><h3 style="margin-bottom:8px">Project facts</h3>
   <div class="kv"><span>Category</span><b>${p.cat}</b></div>
   <div class="kv"><span>Format</span><b>${p.format}</b></div>
   <div class="kv"><span>Runtime</span><b class="mono">${p.dur}</b></div>
   <div class="kv"><span>Turnaround</span><b>${p.turn}</b></div>
   ${p.views?`<div class="kv"><span>Views</span><b>${p.views.toLocaleString("en-IN")}</b></div>`:""}
   <div class="kv"><span>Client rating</span><b>${p.rating.toFixed(1)} / 5</b></div>
   <div class="kv"><span>Lead editor</span><b><a href="editor.html?id=${e.id}" style="color:var(--accent)">${e.name}</a></b></div>
   <button class="btn" id="bookSimilar" style="width:100%;justify-content:center;margin-top:20px">Book a similar project</button>
   <button class="btn ghost" id="saveProject" style="width:100%;justify-content:center;margin-top:11px">${saved().includes(p.id)?"♥ Saved":"♡ Save project"}</button>
   <p style="color:var(--muted);font-size:13px;margin-top:14px;text-align:center">Fixed quote in taka · bKash / Nagad / card</p></div>
  <div class="card" style="margin-top:20px;text-align:center">
   ${e.photo?`<img class="avatar" src="${img(e.photo)}" alt="${esc(e.name)}">`:`<div class="avatar" style="background:${e.color}">${initials(e.name)}</div>`}
   <h3>${e.name}</h3><p style="color:var(--accent);font-weight:700">${e.role}</p>
   <p style="color:var(--muted);font-size:14px;margin:10px 0">${e.projects} projects · ${e.rating.toFixed(1)}★ average</p>
   <a class="btn ghost small" href="editor.html?id=${e.id}">View editor profile</a></div>
 </aside></div>
 ${related.length?`<div class="sec-head" style="margin-top:56px"><div><p class="kicker">More ${p.cat}</p><h2>Related projects</h2></div></div>
 <div class="grid">${related.map(projectCard).join("")}</div>`:""}
 </div></section>
 ${ctaBand("Your project could be next","Same specialist team, same fixed-price promise — start with a two-minute brief.")}`);
 bindSaveButtons();
 $("#bookSimilar").onclick=()=>{store.set("briefPreset",{service:svc.id,note:"Similar to: "+p.title});location.href="book.html?service="+svc.id};
 $("#saveProject").onclick=()=>{toggleSave(p.id);$("#saveProject").textContent=saved().includes(p.id)?"♥ Saved":"♡ Save project"};
}

/* ---------------- services / pricing ---------------- */
function pageServices(){
 mountChrome("services.html",`
 <section class="page-hero"><div class="wrap"><p class="kicker mono">● Services</p>
 <h1>Editing for every screen you own</h1>
 <p class="lead" style="margin-top:12px">Eight specialist services, fixed prices in taka, and a named editor on every project. Pick a service to start a brief, or build an instant quote on the Pricing page.</p></div></section>
 <section class="sec" style="padding-top:42px"><div class="wrap">
 <div class="grid2">${SERVICES.map(s=>`<article class="svc"><img src="${img(s.img)}" alt="${esc(s.name)}" loading="lazy">
  <div class="svc-body"><div style="display:flex;justify-content:space-between;gap:10px;align-items:center">
  <h3>${s.name}</h3><span class="chip">⏱ ${s.turn}</span></div>
  <p>${s.desc}</p><ul>${s.features.map(f=>`<li>${f}</li>`).join("")}</ul>
  <div class="svc-foot"><span class="price">from ${taka(s.from)}<br><small>${s.per}</small></span>
  <span style="display:flex;gap:9px"><a class="btn ghost small" href="work.html?cat=${encodeURIComponent(s.cat)}">See work</a>
  <a class="btn small" href="book.html?service=${s.id}">Book this</a></span></div></div></article>`).join("")}</div>
 <div class="card" style="margin-top:34px"><h2 style="margin-bottom:14px">Every project includes</h2>
 <div class="grid4">${[["Named specialist editor","You know exactly who is cutting your video, and can follow them for future projects."],
 ["Private review link","Watch the first cut and comment with timecodes from your phone."],
 ["Licensed music","Royalty-free tracks cleared for YouTube, social and broadcast — no copyright strikes."],
 ["12-month archive","Project files kept for a year, so re-cuts and new versions stay fast and cheap."]]
 .map(([t,d])=>`<div><h3 style="color:var(--accent)">${t}</h3><p style="color:var(--muted);font-size:14.5px;margin-top:6px">${d}</p></div>`).join("")}</div></div>
 </div></section>
 ${ctaBand("Not sure which service fits?","Send the brief anyway — we will route it to the right editor and quote a fixed price.")}`);
}
const QUOTE_TYPES=[["youtube","YouTube video",2500],["reels","Reels / Shorts pack",1500],["wedding","Wedding highlight film",18000],["corporate","Corporate film",35000],["music","Music video",22000],["documentary","Documentary",45000]];
const ADDONS=[["subs","Bangla + English subtitles",1800],["grade","Premium colour grade",3500],["motion","Animated titles & graphics",5000],["shorts","3 extra Shorts / Reels",4000],["thumb","Thumbnail design pack",1200],["raw","Project files handover",2500]];
function calcQuote(typeId,minutes,turn,addonIds){
 const base=(QUOTE_TYPES.find(t=>t[0]===typeId)||QUOTE_TYPES[0])[2];
 const perMinute=["youtube","reels"].includes(typeId);
 let subtotal=perMinute?base*Math.max(1,minutes):base+Math.max(0,minutes-5)*900;
 const mult=turn==="rush"?1.5:turn==="priority"?1.25:1;
 const addons=ADDONS.filter(a=>addonIds.includes(a[0])).reduce((s,a)=>s+a[2],0);
 return Math.round((subtotal*mult+addons)/100)*100}
function pagePricing(){
 mountChrome("pricing.html",`
 <section class="page-hero"><div class="wrap"><p class="kicker mono">● Pricing</p>
 <h1>Honest prices, in taka</h1>
 <p class="lead" style="margin-top:12px">Monthly plans for creators and brands, or a one-off project quote in ten seconds. First order? Promo code <b style="color:var(--accent)">CUT15</b> takes 15% off at checkout.</p></div></section>
 <section class="sec" style="padding-top:46px"><div class="wrap">
 <div class="grid" style="align-items:stretch">${PLANS.map(pl=>`<div class="plan ${pl.pop?"pop":""}">
  ${pl.pop?`<span class="pop-tag">Most popular</span>`:""}
  <h3>${pl.name}</h3><div class="big-price" style="margin-top:12px">${taka(pl.price)}</div>
  <p style="color:var(--muted);font-weight:600">${pl.per} · cancel anytime</p>
  <ul>${pl.features.map(f=>`<li>${f}</li>`).join("")}</ul>
  <button class="btn ${pl.pop?"":"ghost"}" data-plan="${pl.id}" style="width:100%;justify-content:center">Start ${pl.name} plan</button></div>`).join("")}</div>
 <div class="split" style="margin-top:54px">
  <div class="card"><p class="kicker">Instant Quote Calculator</p>
  <h2 style="margin-bottom:20px">Price a one-off project</h2>
  <div class="field"><label for="qType">Video type</label>
   <select id="qType">${QUOTE_TYPES.map(([id,l])=>`<option value="${id}">${l}</option>`).join("")}</select></div>
  <div class="field"><label for="qMin">Finished length: <span id="qMinLabel" class="mono" style="color:var(--accent)">10 min</span></label>
   <input type="range" id="qMin" min="1" max="60" value="10"></div>
  <div class="field"><label for="qTurn">Turnaround</label>
   <select id="qTurn"><option value="standard">Standard (included)</option>
   <option value="priority">Priority — 48 hours (+25%)</option>
   <option value="rush">Rush — 24 hours (+50%)</option></select></div>
  <label style="margin-bottom:11px">Add-ons</label>
  ${ADDONS.map(([id,l,p])=>`<label class="check"><input type="checkbox" class="qAddon" value="${id}">
   <span><b style="color:var(--text)">${l}</b></span><span class="price">+${taka(p)}</span></label>`).join("")}
  </div>
  <aside class="card" style="position:sticky;top:92px"><h3>Your estimate</h3>
   <div class="big-price" id="qTotal" style="color:var(--accent);margin:14px 0 4px">৳0</div>
   <p id="qBreakdown" style="color:var(--muted);font-size:14px;margin-bottom:20px"></p>
   <button class="btn" id="qBook" style="width:100%;justify-content:center">Book with this estimate</button>
   <button class="btn ghost" id="qSave" style="width:100%;justify-content:center;margin-top:11px">Save quote to dashboard</button>
   <p style="color:var(--muted);font-size:13px;margin-top:16px">Estimate includes editing, licensed music, one revision round and delivery in your formats. Final fixed price is confirmed in your brief before work starts.</p>
   <div class="kv" style="margin-top:8px"><span>Payment</span><b>bKash · Nagad · Card</b></div>
   <div class="kv"><span>First-order promo</span><b style="color:var(--accent)">CUT15 = 15% off</b></div>
  </aside></div>
 </div></section>
 ${ctaBand("Need a custom arrangement?","Agencies and channels with weekly volume get a dedicated editor and one monthly invoice.")}`);
 const update=()=>{const type=$("#qType").value,min=+$("#qMin").value,turn=$("#qTurn").value;
  const addons=$$(".qAddon:checked").map(c=>c.value);
  const total=calcQuote(type,min,turn,addons);
  $("#qMinLabel").textContent=min+" min";$("#qTotal").textContent=taka(total);
  const label=QUOTE_TYPES.find(t=>t[0]===type)[1];
  $("#qBreakdown").textContent=`${label} · ${min} finished minute${min===1?"":"s"} · ${turn} turnaround${addons.length?" · "+addons.length+" add-on"+(addons.length===1?"":"s"):""}`;
  return {type,label,minutes:min,turn,addons,total}};
 ["qType","qMin","qTurn"].forEach(id=>$("#"+id).addEventListener("input",update));
 $$(".qAddon").forEach(c=>c.addEventListener("change",update));update();
 $("#qSave").onclick=()=>{const q=update();const all=quotes();
  all.unshift({...q,id:refCode("QT"),date:new Date().toISOString().slice(0,10)});store.set("quotes",all);
  toast("Quote saved — see it in your dashboard")};
 $("#qBook").onclick=()=>{const q=update();
  const svc={youtube:"youtube",reels:"social",wedding:"wedding",corporate:"corporate",music:"music",documentary:"documentary"}[q.type];
  store.set("briefPreset",{service:svc,minutes:q.minutes,turn:q.turn,addons:q.addons,estimate:q.total});
  location.href="book.html?service="+svc};
 $$("[data-plan]").forEach(b=>b.onclick=()=>{const pl=PLANS.find(x=>x.id===b.dataset.plan);
  store.set("briefPreset",{plan:pl.id,estimate:pl.price,note:pl.name+" monthly plan"});
  location.href="book.html?plan="+pl.id});
}

/* ---------------- book + checkout ---------------- */
function fieldErr(id,bad){const f=$("#f-"+id);if(f)f.classList.toggle("bad",bad);return !bad}
function pageBook(){
 const preset=store.get("briefPreset",{});
 const planId=qs("plan")||preset.plan||"";
 const plan=PLANS.find(p=>p.id===planId);
 const svcId=qs("service")||preset.service||"youtube";
 const u=currentUser();
 mountChrome("book.html",`
 <section class="page-hero"><div class="wrap"><p class="kicker mono">● Book a Project</p>
 <h1>Tell us about your footage</h1>
 <p class="lead" style="margin-top:12px">Two minutes of brief now saves two days of revisions later. You will review the fixed price before paying anything.</p></div></section>
 <section class="sec" style="padding-top:40px"><div class="wrap"><div class="split">
 <form id="bookForm" class="card" novalidate>
  ${plan?`<div class="chip hot" style="margin-bottom:18px">${plan.name} plan — ${taka(plan.price)}/month</div>`:""}
  <div class="field" id="f-service"><label for="bkService">Service</label>
   <select id="bkService">${SERVICES.map(s=>`<option value="${s.id}" ${s.id===svcId?"selected":""}>${s.name} — from ${taka(s.from)} ${s.per}</option>`).join("")}</select></div>
  <div class="grid2" style="gap:16px">
   <div class="field" id="f-minutes"><label for="bkMinutes">Finished length (minutes)</label>
    <input id="bkMinutes" type="number" min="1" max="240" value="${preset.minutes||10}">
    <div class="err">Enter a length between 1 and 240 minutes.</div></div>
   <div class="field" id="f-turn"><label for="bkTurn">Turnaround</label>
    <select id="bkTurn"><option value="standard">Standard</option>
    <option value="priority" ${preset.turn==="priority"?"selected":""}>Priority — 48 hours (+25%)</option>
    <option value="rush" ${preset.turn==="rush"?"selected":""}>Rush — 24 hours (+50%)</option></select></div>
  </div>
  <div class="field" id="f-editor"><label for="bkEditor">Preferred editor (optional)</label>
   <select id="bkEditor"><option value="">Best available specialist</option>
   ${EDITORS.map(e=>`<option value="${e.id}">${e.name} — ${e.spec}</option>`).join("")}</select></div>
  <label style="margin-bottom:11px">Add-ons</label>
  ${ADDONS.map(([id,l,p])=>`<label class="check"><input type="checkbox" class="bkAddon" value="${id}" ${(preset.addons||[]).includes(id)?"checked":""}>
   <span><b style="color:var(--text)">${l}</b></span><span class="price">+${taka(p)}</span></label>`).join("")}
  <div class="grid2" style="gap:16px;margin-top:8px">
   <div class="field" id="f-name"><label for="bkName">Your name</label>
    <input id="bkName" value="${u?esc(u.name):""}" autocomplete="name"><div class="err">Please enter your name.</div></div>
   <div class="field" id="f-email"><label for="bkEmail">Email</label>
    <input id="bkEmail" type="email" value="${u?esc(u.email):""}" autocomplete="email"><div class="err">Enter a valid email address.</div></div>
  </div>
  <div class="grid2" style="gap:16px">
   <div class="field" id="f-phone"><label for="bkPhone">Mobile (WhatsApp)</label>
    <input id="bkPhone" inputmode="tel" autocomplete="tel"><div class="err">Enter an 11-digit Bangladeshi mobile number starting 01.</div></div>
   <div class="field" id="f-deadline"><label for="bkDeadline">Deadline (optional)</label>
    <input id="bkDeadline" type="date"></div>
  </div>
  <div class="field" id="f-footage"><label for="bkFootage">Footage link (Drive / Dropbox / WeTransfer)</label>
   <input id="bkFootage" type="url"><div class="err">Paste a valid link starting with http — or write “courier” if sending a drive.</div></div>
  <div class="field" id="f-notes"><label for="bkNotes">Brief — goal, references, must-keep moments</label>
   <textarea id="bkNotes" rows="4">${esc(preset.note||"")}</textarea>
   <div class="err">Give us at least a sentence about the video (20+ characters).</div></div>
  <button class="btn" type="submit" style="width:100%;justify-content:center">Continue to checkout →</button>
  <p style="color:var(--muted);font-size:13px;text-align:center;margin-top:13px">No payment yet — review the fixed price on the next step.</p>
 </form>
 <aside class="card" style="position:sticky;top:92px"><h3>Estimate</h3>
  <div class="big-price" id="bkTotal" style="color:var(--accent);margin:14px 0 4px">৳0</div>
  <p id="bkBreakdown" style="color:var(--muted);font-size:14px"></p>
  <div style="margin-top:18px">
   <div class="kv"><span>First cut</span><b id="bkWhen">Standard schedule</b></div>
   <div class="kv"><span>Revisions</span><b>1 round included</b></div>
   <div class="kv"><span>Promo</span><b style="color:var(--accent)">CUT15 = 15% off</b></div>
   <div class="kv"><span>Payment</span><b>bKash · Nagad · Card</b></div></div>
  <p style="color:var(--muted);font-size:13.5px;margin-top:18px">Prefer to talk first? Call <a href="tel:+8801700000000" style="color:var(--accent);font-weight:800">+880 1700-000000</a> (Sat–Thu, 10am–8pm) or use the <a href="contact.html" style="color:var(--accent);font-weight:800">contact form</a>.</p>
 </aside></div></div></section>`);
 const svcToType={youtube:"youtube",social:"reels",wedding:"wedding",corporate:"corporate",music:"music",documentary:"documentary",grading:"youtube",motion:"reels"};
 const estimate=()=>{if(plan)return plan.price;
  return calcQuote(svcToType[$("#bkService").value],+$("#bkMinutes").value||1,$("#bkTurn").value,$$(".bkAddon:checked").map(c=>c.value))};
 const update=()=>{const total=estimate(),s=serviceById($("#bkService").value);
  $("#bkTotal").textContent=taka(total);
  $("#bkBreakdown").textContent=plan?plan.name+" monthly plan — first month due at checkout":
   `${s.name} · ${$("#bkMinutes").value||1} finished min · ${$("#bkTurn").value} turnaround`;
  $("#bkWhen").textContent=$("#bkTurn").value==="rush"?"Within 24 hours":$("#bkTurn").value==="priority"?"Within 48 hours":s.turn};
 ["bkService","bkMinutes","bkTurn"].forEach(id=>$("#"+id).addEventListener("input",update));
 $$(".bkAddon").forEach(c=>c.addEventListener("change",update));update();
 $("#bookForm").onsubmit=e=>{e.preventDefault();
  const name=$("#bkName").value.trim(),email=$("#bkEmail").value.trim(),phone=$("#bkPhone").value.replace(/[\s-]/g,""),
   footage=$("#bkFootage").value.trim(),notes=$("#bkNotes").value.trim(),minutes=+$("#bkMinutes").value;
  let ok=true;
  ok=fieldErr("name",name.length<2)&&ok;
  ok=fieldErr("email",!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))&&ok;
  ok=fieldErr("phone",!/^01[3-9]\d{8}$/.test(phone))&&ok;
  ok=fieldErr("minutes",!(minutes>=1&&minutes<=240))&&ok;
  ok=fieldErr("footage",!(/^https?:\/\/.+\..+/.test(footage)||footage.toLowerCase()==="courier"))&&ok;
  ok=fieldErr("notes",notes.length<20)&&ok;
  if(!ok){toast("Please fix the highlighted fields");$(".field.bad input,.field.bad textarea")?.focus();return}
  const s=serviceById($("#bkService").value);
  store.set("brief",{service:s.id,serviceName:plan?plan.name+" plan":s.name,plan:plan?plan.id:null,
   minutes,turn:$("#bkTurn").value,editor:$("#bkEditor").value,
   addons:$$(".bkAddon:checked").map(c=>c.value),name,email,phone,
   deadline:$("#bkDeadline").value,footage,notes,estimate:estimate()});
  store.set("briefPreset",{});location.href="checkout.html"};
}
function pageCheckout(){
 const brief=store.get("brief",null);
 if(!brief){mountChrome("checkout.html",`<section class="sec"><div class="wrap"><div class="empty">
  <div class="big">🎬</div><h2>No project brief yet</h2>
  <p style="margin:12px 0 20px">Start with a two-minute brief and we will price it instantly.</p>
  <a class="btn" href="book.html">Book a Project</a></div></div></section>`);return}
 let method="bkash",promoApplied=false;
 const addonLines=ADDONS.filter(a=>brief.addons.includes(a[0]));
 mountChrome("checkout.html",`
 <section class="page-hero"><div class="wrap"><p class="kicker mono">● Checkout</p>
 <h1>Review & pay</h1><p class="lead" style="margin-top:10px">${esc(brief.serviceName)} for ${esc(brief.name)} — pay in taka, first cut on the ${brief.turn} schedule.</p></div></section>
 <section class="sec" style="padding-top:40px"><div class="wrap"><div class="split">
 <div class="card"><h3 style="margin-bottom:16px">Payment method</h3>
  <div class="pay-tabs" id="payTabs">
   <button data-method="bkash" class="on">bKash</button>
   <button data-method="nagad">Nagad</button>
   <button data-method="card">Bank Card</button></div>
  <form id="payForm" novalidate>
   <div id="mobileFields">
    <div class="field" id="f-payphone"><label for="payPhone" id="payPhoneLabel">bKash account number</label>
     <input id="payPhone" inputmode="tel"><div class="err">Enter an 11-digit number starting 01.</div></div>
    <div class="field" id="f-trx"><label for="payTrx">Transaction ID (TrxID)</label>
     <input id="payTrx"><div class="err">Enter the TrxID from your payment confirmation (8+ characters).</div></div>
    <p style="color:var(--muted);font-size:13.5px;margin-bottom:16px" id="payHint">Send the total to our merchant bKash <b>01700-000000</b>, then enter your number and TrxID here.</p>
   </div>
   <div id="cardFields" style="display:none">
    <div class="field" id="f-cardname"><label for="cardName">Name on card</label>
     <input id="cardName" autocomplete="cc-name"><div class="err">Enter the name on the card.</div></div>
    <div class="field" id="f-cardnum"><label for="cardNum">Card number</label>
     <input id="cardNum" inputmode="numeric" autocomplete="cc-number"><div class="err">Enter a valid 16-digit card number.</div></div>
    <div class="grid2" style="gap:16px">
     <div class="field" id="f-cardexp"><label for="cardExp">Expiry (MM/YY)</label>
      <input id="cardExp" autocomplete="cc-exp"><div class="err">Enter a future expiry as MM/YY.</div></div>
     <div class="field" id="f-cardcvv"><label for="cardCvv">CVV</label>
      <input id="cardCvv" inputmode="numeric" autocomplete="cc-csc"><div class="err">Enter the 3-digit CVV.</div></div>
    </div>
   </div>
   <button class="btn" type="submit" id="payBtn" style="width:100%;justify-content:center">Pay & confirm project</button>
   <p style="color:var(--muted);font-size:13px;text-align:center;margin-top:13px">Your editor is assigned as soon as payment is confirmed. Full refund before the first cut starts.</p>
  </form></div>
 <aside class="card" style="position:sticky;top:92px"><h3 style="margin-bottom:12px">Order summary</h3>
  <div class="summary-line"><span>${esc(brief.serviceName)}</span><b>${taka(brief.estimate)}</b></div>
  <div class="summary-line"><span>Finished length</span><span>${brief.minutes} min</span></div>
  <div class="summary-line"><span>Turnaround</span><span style="text-transform:capitalize">${brief.turn}</span></div>
  ${brief.editor?`<div class="summary-line"><span>Editor</span><span>${editorById(brief.editor).name}</span></div>`:""}
  ${addonLines.map(a=>`<div class="summary-line"><span>${a[1]}</span><span>included</span></div>`).join("")}
  <div class="summary-line" id="promoLine" style="display:none;color:var(--ok)"><span>Promo CUT15 (−15%)</span><b id="promoAmt"></b></div>
  <div class="summary-line total"><span>Total due</span><span id="grandTotal">${taka(brief.estimate)}</span></div>
  <form id="promoForm" style="display:flex;gap:9px;margin-top:18px" novalidate>
   <input id="promoInput" aria-label="Promo code" style="flex:1;text-transform:uppercase">
   <button class="btn ghost small" type="submit">Apply</button></form>
  <div class="err" id="promoErr">That code is not valid. Try CUT15.</div>
  <p style="margin-top:18px"><a href="book.html" style="color:var(--accent);font-weight:800">← Edit brief</a></p>
 </aside></div></div></section>`);
 const total=()=>promoApplied?Math.round(brief.estimate*.85):brief.estimate;
 $("#promoForm").onsubmit=e=>{e.preventDefault();
  if($("#promoInput").value.trim().toUpperCase()==="CUT15"){promoApplied=true;
   $("#promoErr").style.display="none";$("#promoLine").style.display="flex";
   $("#promoAmt").textContent="−"+taka(brief.estimate-total());
   $("#grandTotal").textContent=taka(total());toast("CUT15 applied — 15% off")}
  else{$("#promoErr").style.display="block"}};
 $("#payTabs").onclick=e=>{const b=e.target.closest("[data-method]");if(!b)return;method=b.dataset.method;
  $$("#payTabs button").forEach(x=>x.classList.toggle("on",x===b));
  const card=method==="card";
  $("#mobileFields").style.display=card?"none":"block";
  $("#cardFields").style.display=card?"block":"none";
  if(!card){const label=method==="bkash"?"bKash":"Nagad";
   $("#payPhoneLabel").textContent=label+" account number";
   $("#payHint").innerHTML=`Send the total to our merchant ${label} <b>01700-000000</b>, then enter your number and TrxID here.`}};
 $("#payForm").onsubmit=e=>{e.preventDefault();let ok=true,payRef="";
  if(method==="card"){
   const num=$("#cardNum").value.replace(/[\s-]/g,""),exp=$("#cardExp").value.trim();
   let luhn=0;for(let i=0;i<num.length;i++){let d=+num[num.length-1-i];if(i%2===1){d*=2;if(d>9)d-=9}luhn+=d}
   const m=exp.match(/^(\d{2})\/(\d{2})$/);
   const expOk=m&&+m[1]>=1&&+m[1]<=12&&(2000+ +m[2])*12+ +m[1]>new Date().getFullYear()*12+new Date().getMonth()+1;
   ok=fieldErr("cardname",$("#cardName").value.trim().length<2)&&ok;
   ok=fieldErr("cardnum",!(/^\d{16}$/.test(num)&&luhn%10===0))&&ok;
   ok=fieldErr("cardexp",!expOk)&&ok;
   ok=fieldErr("cardcvv",!/^\d{3}$/.test($("#cardCvv").value.trim()))&&ok;
   payRef="Card •••• "+num.slice(-4);
  }else{
   const phone=$("#payPhone").value.replace(/[\s-]/g,""),trx=$("#payTrx").value.trim();
   ok=fieldErr("payphone",!/^01[3-9]\d{8}$/.test(phone))&&ok;
   ok=fieldErr("trx",trx.length<8)&&ok;
   payRef=(method==="bkash"?"bKash ":"Nagad ")+phone+" · TrxID "+trx.toUpperCase();
  }
  if(!ok){toast("Please fix the highlighted payment fields");return}
  const btn=$("#payBtn");btn.disabled=true;btn.textContent="Confirming payment…";
  setTimeout(()=>{const order={id:refCode("CC"),email:brief.email,name:brief.name,
    service:brief.serviceName,minutes:brief.minutes,turn:brief.turn,
    editor:brief.editor?editorById(brief.editor).name:"Best available specialist",
    addons:addonLines.map(a=>a[1]),total:total(),method,payRef,
    date:new Date().toISOString().slice(0,10),stage:1,revisions:0,notes:brief.notes};
   const all=orders();all.unshift(order);store.set("orders",all);store.set("brief",null);
   mountChrome("checkout.html",`<section class="sec"><div class="wrap" style="max-width:720px">
    <div class="card" style="text-align:center;padding:44px 32px">
     <div style="font-size:56px">🎉</div>
     <h1 style="font-size:34px;margin:14px 0 8px">Project confirmed!</h1>
     <p class="lead" style="margin:0 auto">Order <b class="mono" style="color:var(--accent)">${order.id}</b> · ${esc(order.service)} · ${taka(order.total)} paid via ${esc(payRef)}</p>
     <div class="status-track" style="text-align:left">
      ${["Brief received","Editing","Review","Delivered"].map((s,i)=>`<div class="st ${i<1?"done":i===1?"now":""}">${s}</div>`).join("")}</div>
     <p style="color:var(--muted);margin:18px 0 26px">Your editor (${esc(order.editor)}) starts on the ${order.turn} schedule. We will email the private review link to <b>${esc(order.email)}</b>. Track progress, request revisions and export receipts from your dashboard.</p>
     <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
      <a class="btn" href="${currentUser()?"dashboard.html":"signup.html"}">${currentUser()?"Open dashboard":"Create account to track"}</a>
      <a class="btn ghost" href="work.html">Browse more work</a></div>
    </div></div></section>`);
   toast("Payment confirmed — order "+order.id)},900)};
}

/* ---------------- editors / blog / info pages ---------------- */
function pageEditors(){
 mountChrome("editors.html",`
 <section class="page-hero"><div class="wrap"><p class="kicker mono">● The Editors</p>
 <h1>Specialists, not generalists</h1>
 <p class="lead" style="margin-top:12px">Eight editors, each owning one craft. Follow your favourites, open a profile to see their work, or request a specific editor in your brief.</p></div></section>
 <section class="sec" style="padding-top:40px"><div class="wrap">
 <div class="toolbar"><div class="grow"><input id="eq" type="search" aria-label="Search editors"></div>
 <select id="esort" style="width:auto" aria-label="Sort editors">
  <option value="projects">Sort: Most projects</option><option value="rating">Highest rated</option>
  <option value="exp">Most experienced</option><option value="name">Name A–Z</option></select></div>
 <div class="grid4" id="editorGrid"></div>
 <div class="empty" id="editorEmpty" style="display:none"><div class="big">✂️</div><h3>No editors match that search</h3></div>
 </div></section>
 ${ctaBand("Want a specific editor on your project?","Name them in the booking brief — we will confirm their schedule before you pay.")}`);
 const render=()=>{const q=$("#eq").value.trim().toLowerCase(),sort=$("#esort").value;
  let list=EDITORS.filter(e=>!q||(e.name+" "+e.role+" "+e.spec+" "+e.skills.join(" ")).toLowerCase().includes(q));
  list.sort((a,b)=>sort==="name"?a.name.localeCompare(b.name):b[sort]-a[sort]);
  $("#editorGrid").innerHTML=list.map(editorCard).join("");
  $("#editorEmpty").style.display=list.length?"none":"block";bindFollows($("#editorGrid"))};
 $("#eq").addEventListener("input",render);$("#esort").addEventListener("change",render);render();
}
function pageEditor(){
 const e=editorById(qs("id"))||EDITORS[0];
 const work=PROJECTS.filter(p=>p.editor===e.id);
 const on=follows().includes(e.id);
 mountChrome("editors.html",`
 <section class="sec" style="padding-top:36px"><div class="wrap">
 <p style="margin-bottom:20px"><a href="editors.html" style="color:var(--accent);font-weight:800">← All editors</a></p>
 <div class="split"><div>
  <div style="display:flex;gap:22px;align-items:center;flex-wrap:wrap">
   ${e.photo?`<img class="avatar" style="width:118px;height:118px;margin:0" src="${img(e.photo)}" alt="${esc(e.name)}">`:`<div class="avatar" style="width:118px;height:118px;margin:0;font-size:38px;background:${e.color}">${initials(e.name)}</div>`}
   <div><h1 style="font-size:clamp(30px,4.4vw,44px)">${e.name}</h1>
   <p style="color:var(--accent);font-weight:800;font-size:17px">${e.role}</p>
   <p class="stars" style="margin-top:6px">${stars(Math.round(e.rating))} <span style="color:var(--muted)">${e.rating.toFixed(1)} · ${e.followers.toLocaleString("en-IN")} followers</span></p></div></div>
  <p style="color:var(--muted);font-size:16.5px;margin:26px 0">${e.bio}</p>
  <h2 style="margin-bottom:14px">Skills</h2>
  <div style="display:flex;gap:9px;flex-wrap:wrap">${e.skills.map(s=>`<span class="chip">${s}</span>`).join("")}</div>
  <h2 style="margin:36px 0 18px">Work by ${e.name.split(" ")[0]}</h2>
  ${work.length?`<div class="grid2">${work.map(projectCard).join("")}</div>`:`<p style="color:var(--muted)">Portfolio pieces are being added — book a project to see current work.</p>`}
 </div>
 <aside class="card" style="position:sticky;top:92px">
  <div class="kv"><span>Speciality</span><b>${e.spec}</b></div>
  <div class="kv"><span>Experience</span><b>${e.exp} years</b></div>
  <div class="kv"><span>Projects delivered</span><b>${e.projects}</b></div>
  <div class="kv"><span>Average rating</span><b>${e.rating.toFixed(1)} / 5</b></div>
  <div class="kv"><span>Followers</span><b id="followerCount">${(e.followers+(on?1:0)).toLocaleString("en-IN")}</b></div>
  <button class="btn" id="bookEditor" style="width:100%;justify-content:center;margin-top:20px">Book ${e.name.split(" ")[0]} for a project</button>
  <button class="btn ${on?"":"ghost"}" id="followEditor" style="width:100%;justify-content:center;margin-top:11px">${on?"Following":"Follow editor"}</button>
 </aside></div></div></section>
 ${ctaBand("Not sure who fits your video?","Send the brief and we will match you with the right specialist.")}`);
 bindSaveButtons();
 $("#followEditor").onclick=()=>{const now=toggleFollow(e.id);
  $("#followEditor").textContent=now?"Following":"Follow editor";
  $("#followEditor").classList.toggle("ghost",!now);
  $("#followerCount").textContent=(e.followers+(now?1:0)).toLocaleString("en-IN")};
 $("#bookEditor").onclick=()=>{store.set("briefPreset",{note:"Preferred editor: "+e.name});
  location.href="book.html"};
}
function pageBlog(){
 mountChrome("blog.html",`
 <section class="page-hero"><div class="wrap"><p class="kicker mono">● Studio Notes</p>
 <h1>Editing craft, shared freely</h1>
 <p class="lead" style="margin-top:12px">Hooks, pacing, colour and the business of video — written by the editors who cut your work.</p></div></section>
 <section class="sec" style="padding-top:42px"><div class="wrap">
 <div class="cat-chips" id="blogCats">${["All",...new Set(POSTS.map(p=>p.cat))].map((c,i)=>`<button data-cat="${c}" class="${i===0?"on":""}">${c}</button>`).join("")}</div>
 <div class="grid" id="blogGrid"></div></div></section>`);
 const render=cat=>{$("#blogGrid").innerHTML=POSTS.filter(p=>cat==="All"||p.cat===cat).map(p=>`
  <article class="film"><div class="thumb"><a href="article.html?id=${p.id}"><img src="${img(p.img)}" alt="${esc(p.title)}" loading="lazy"></a>
  <span class="fmt">${p.cat}</span></div>
  <div class="film-body"><p class="mono" style="font-size:12.5px">${p.date} · ${p.read}</p>
  <h3><a href="article.html?id=${p.id}">${p.title}</a></h3>
  <p>By ${p.author}</p>
  <p style="margin-top:12px"><a href="article.html?id=${p.id}" style="color:var(--accent);font-weight:800">Read article →</a></p></div></article>`).join("")};
 $("#blogCats").onclick=e=>{const b=e.target.closest("[data-cat]");if(!b)return;
  $$("#blogCats button").forEach(x=>x.classList.toggle("on",x===b));render(b.dataset.cat)};
 render("All");
}
function pageArticle(){
 const p=POSTS.find(x=>x.id===qs("id"))||POSTS[0];
 const more=POSTS.filter(x=>x.id!==p.id).slice(0,3);
 mountChrome("blog.html",`
 <section class="sec" style="padding-top:38px"><div class="wrap" style="max-width:820px">
 <p><a href="blog.html" style="color:var(--accent);font-weight:800">← Studio Notes</a></p>
 <span class="tag" style="margin-top:18px">${p.cat}</span>
 <h1 style="font-size:clamp(30px,4.6vw,46px);margin:14px 0 12px">${p.title}</h1>
 <p style="color:var(--muted);font-weight:600">By ${p.author} · ${p.date} · ${p.read}</p>
 <div class="detail-hero" style="margin:28px 0"><img src="${img(p.img)}" alt="${esc(p.title)}"></div>
 <div class="article-body">${p.body.map(par=>`<p>${par}</p>`).join("")}</div>
 <div class="card" style="margin-top:34px;display:flex;justify-content:space-between;gap:18px;align-items:center;flex-wrap:wrap">
  <div><h3>Want this applied to your footage?</h3><p style="color:var(--muted)">Fixed quote in taka, specialist editor, review link included.</p></div>
  <a class="btn" href="book.html">Book a Project</a></div>
 <h2 style="margin:44px 0 20px">Keep reading</h2>
 <div class="grid">${more.map(m=>`<article class="film"><div class="thumb"><a href="article.html?id=${m.id}"><img src="${img(m.img)}" alt="${esc(m.title)}" loading="lazy"></a>
 <span class="fmt">${m.cat}</span></div><div class="film-body"><h3><a href="article.html?id=${m.id}">${m.title}</a></h3>
 <p>${m.date} · ${m.read}</p></div></article>`).join("")}</div>
 </div></section>`);
}
function pageAbout(){
 mountChrome("about.html",`
 <section class="page-hero"><div class="wrap"><p class="kicker mono">● About CutCraft</p>
 <h1>A Dhanmondi spare room,<br>now Dhaka's editing floor</h1>
 <p class="lead" style="margin-top:14px">CutCraft started in 2018 cutting travel vlogs at a kitchen table in Mirpur. Today eight specialist editors in Dhanmondi deliver 4,200+ videos for creators, couples and brands across Bangladesh and beyond.</p></div></section>
 <section class="sec" style="padding-top:44px"><div class="wrap">
 <div class="split-eq"><img src="${img("film-crew")}" alt="CutCraft crew on a film set" style="border-radius:20px;aspect-ratio:4/3;object-fit:cover;width:100%">
 <div><p class="kicker">How we work</p><h2>Structure first, effects last</h2>
 <p style="color:var(--muted);margin:16px 0">Anyone can add transitions. We start with the story: the hook, the payoff, the moment a viewer decides to stay. Only then do colour, sound and graphics earn their place.</p>
 <p style="color:var(--muted)">Every project has a named editor, a fixed price in taka and a private review link. No hourly meters, no surprise invoices, no footage held hostage — masters and ownership are yours.</p>
 <div class="stats" style="grid-template-columns:1fr 1fr;margin-top:26px">
  <div class="stat"><b>4,200+</b><span>videos delivered</span></div>
  <div class="stat"><b>180M+</b><span>views edited</span></div>
  <div class="stat"><b>640+</b><span>clients served</span></div>
  <div class="stat"><b>4.9★</b><span>average rating</span></div></div></div></div>
 <div class="sec-head" style="margin-top:60px"><div><p class="kicker">Studio Values</p><h2>What we will not compromise</h2></div></div>
 <div class="grid4">${[["Fixed prices","Quoted before work starts, in taka, with VAT documents for businesses."],
 ["Named editors","You always know who is cutting your video — and can request them again."],
 ["Licensed everything","Music, fonts and stock cleared for commercial use. No copyright strikes, ever."],
 ["Your footage, your rights","Full ownership of masters; project files archived for 12 months."]]
 .map(([t,d])=>`<div class="step"><h3 style="color:var(--accent)">${t}</h3><p>${d}</p></div>`).join("")}</div>
 <div class="split-eq" style="margin-top:60px">
 <div><p class="kicker">Visit the studio</p><h2>House 12, Road 5, Dhanmondi</h2>
 <p style="color:var(--muted);margin:16px 0">Sat–Thu, 10am–8pm. Drop a hard drive, review a cut on the big screen, or plan a wedding film over cha. Clients outside Dhaka work with us entirely online.</p>
 <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="contact.html">Contact the studio</a>
 <a class="btn ghost" href="editors.html">Meet the editors</a></div></div>
 <img src="${img("cinema-camera")}" alt="Professional cinema camera" style="border-radius:20px;aspect-ratio:4/3;object-fit:cover;width:100%"></div>
 <div class="sec-head" style="margin-top:60px"><div><p class="kicker">From Recent Shoots</p><h2>Inside the work</h2></div>
 <a class="btn ghost" href="work.html">See finished projects →</a></div>
 <div class="grid4">${[["set-monitor","Checking the monitor on set"],["podcast-desk","Podcast recording desk"],
 ["drone-sunset","Drone unit at golden hour"],["office-planning","Corporate planning session"],
 ["office-handshake","Signing a brand film"],["wedding-walk","The walk after the vows"],
 ["concert-night","Festival night, main stage"],["concert-red","Crowd energy, red wash"],
 ["cinema-screen","Premiere screening night"],["cinema-audience","Audience in the dark"]]
 .map(([f,cap])=>`<figure class="film"><div class="thumb"><img src="${img(f)}" alt="${cap}" loading="lazy"></div>
 <figcaption class="film-body" style="padding:13px 16px"><b style="font-size:14.5px">${cap}</b></figcaption></figure>`).join("")}</div>
 </div></section>
 ${ctaBand("Ready when your footage is","Start with a brief — we reply with a fixed quote and an editor's name.")}`);
}
function pageContact(){
 mountChrome("contact.html",`
 <section class="page-hero"><div class="wrap"><p class="kicker mono">● Contact</p>
 <h1>Talk to the studio</h1>
 <p class="lead" style="margin-top:12px">Questions about a project, a wedding date or a monthly plan — we reply within one working day.</p></div></section>
 <section class="sec" style="padding-top:42px"><div class="wrap"><div class="split">
 <form id="contactForm" class="card" novalidate>
  <div class="grid2" style="gap:16px">
   <div class="field" id="f-cname"><label for="cName">Your name</label><input id="cName" autocomplete="name">
    <div class="err">Please enter your name.</div></div>
   <div class="field" id="f-cemail"><label for="cEmail">Email</label><input id="cEmail" type="email" autocomplete="email">
    <div class="err">Enter a valid email address.</div></div></div>
  <div class="field" id="f-ctopic"><label for="cTopic">Topic</label>
   <select id="cTopic"><option>New project</option><option>Wedding date check</option>
   <option>Monthly plan</option><option>Existing order</option><option>Something else</option></select></div>
  <div class="field" id="f-cmsg"><label for="cMsg">Message</label><textarea id="cMsg" rows="6"></textarea>
   <div class="err">Write at least 20 characters so we can help properly.</div></div>
  <button class="btn" type="submit" style="width:100%;justify-content:center">Send message</button>
  <div id="contactDone"></div>
 </form>
 <aside>
  <div class="card"><h3 style="margin-bottom:10px">Studio</h3>
   <div class="kv"><span>Address</span><b>House 12, Road 5, Dhanmondi, Dhaka 1205</b></div>
   <div class="kv"><span>Hours</span><b>Sat–Thu, 10am–8pm</b></div>
   <div class="kv"><span>Phone / WhatsApp</span><b><a href="tel:+8801700000000" style="color:var(--accent)">+880 1700-000000</a></b></div>
   <div class="kv"><span>Email</span><b>hello@cutcraft.studio</b></div></div>
  <img src="${img("cafe-shoot")}" alt="Filming in a cafe" style="border-radius:18px;margin-top:20px;aspect-ratio:16/10;object-fit:cover;width:100%">
  <div class="card" style="margin-top:20px"><h3>Booking a project instead?</h3>
  <p style="color:var(--muted);margin:10px 0 16px">The brief form prices your project instantly and assigns an editor.</p>
  <a class="btn" href="book.html">Book a Project →</a></div>
 </aside></div></div></section>`);
 $("#contactForm").onsubmit=e=>{e.preventDefault();let ok=true;
  ok=fieldErr("cname",$("#cName").value.trim().length<2)&&ok;
  ok=fieldErr("cemail",!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#cEmail").value.trim()))&&ok;
  ok=fieldErr("cmsg",$("#cMsg").value.trim().length<20)&&ok;
  if(!ok){toast("Please fix the highlighted fields");return}
  const ref=refCode("MSG");
  const msgs=store.get("messages",[]);msgs.unshift({ref,name:$("#cName").value.trim(),
   email:$("#cEmail").value.trim(),topic:$("#cTopic").value,msg:$("#cMsg").value.trim(),
   date:new Date().toISOString().slice(0,10)});store.set("messages",msgs);
  $("#contactDone").innerHTML=`<div class="card" style="margin-top:20px;border-color:var(--ok)">
   <h3>✅ Message received</h3><p style="color:var(--muted);margin-top:8px">Reference <b class="mono" style="color:var(--accent)">${ref}</b> — we will reply to ${esc($("#cEmail").value.trim())} within one working day.</p></div>`;
  e.target.querySelectorAll("input,textarea").forEach(i=>i.value="");
  toast("Message sent — reference "+ref)};
}
function pageFaq(){
 mountChrome("faq.html",`
 <section class="page-hero"><div class="wrap"><p class="kicker mono">● FAQ</p>
 <h1>Questions, answered straight</h1>
 <p class="lead" style="margin-top:12px">Footage, turnaround, revisions, payment and ownership — the things clients ask before the first project.</p></div></section>
 <section class="sec" style="padding-top:42px"><div class="wrap" style="max-width:860px">
 ${FAQS.map(([q,a],i)=>`<div class="faq-item ${i===0?"open":""}">
  <button class="faq-q">${q}<span>${i===0?"−":"+"}</span></button>
  <div class="faq-a">${a}</div></div>`).join("")}
 <div class="card" style="margin-top:28px;text-align:center"><h3>Still deciding?</h3>
 <p style="color:var(--muted);margin:10px 0 18px">Send a brief and get a fixed quote — no obligation, no payment until you approve the price.</p>
 <a class="btn" href="book.html">Get my quote</a></div>
 </div></section>`);
 $$(".faq-q").forEach(b=>b.onclick=()=>{const item=b.parentElement,open=item.classList.contains("open");
  $$(".faq-item").forEach(x=>{x.classList.remove("open");x.querySelector(".faq-q span").textContent="+"});
  if(!open){item.classList.add("open");b.querySelector("span").textContent="−"}});
}

/* ---------------- auth / dashboard / 404 ---------------- */
function authShell(title,sub,inner){return `
 <section class="sec" style="padding-top:48px"><div class="wrap"><div class="auth-wrap">
 <div class="card" style="padding:36px 32px">
 <div style="text-align:center;margin-bottom:24px">
 <a class="logo" href="index.html" style="justify-content:center"><span class="mark">✂</span>Cut<em>Craft</em></a>
 <h1 style="font-size:29px;margin-top:18px">${title}</h1>
 <p style="color:var(--muted);margin-top:8px">${sub}</p></div>${inner}</div></div></div></section>`}
function pageLogin(){
 if(currentUser()){location.href="dashboard.html";return}
 mountChrome("login.html",authShell("Welcome back","Log in to track projects, revisions and quotes.",`
 <form id="loginForm" novalidate>
  <div class="field" id="f-lemail"><label for="lEmail">Email</label><input id="lEmail" type="email" autocomplete="email">
   <div class="err">Enter a valid email address.</div></div>
  <div class="field" id="f-lpass"><label for="lPass">Password</label><input id="lPass" type="password" autocomplete="current-password">
   <div class="err">Enter your password.</div></div>
  <div class="err" id="loginErr" style="margin-bottom:14px"></div>
  <button class="btn" type="submit" style="width:100%;justify-content:center">Log in</button>
  <p style="text-align:center;margin-top:18px;color:var(--muted)">New to CutCraft?
   <a href="signup.html" style="color:var(--accent);font-weight:800">Create an account</a></p>
  <p style="text-align:center;margin-top:8px"><a href="forgot.html" style="color:var(--muted);font-weight:700">Forgot your password?</a></p>
 </form>`));
 $("#loginForm").onsubmit=async e=>{e.preventDefault();
  const email=$("#lEmail").value.trim().toLowerCase(),pass=$("#lPass").value;let ok=true;
  ok=fieldErr("lemail",!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))&&ok;
  ok=fieldErr("lpass",!pass)&&ok;if(!ok)return;
  const u=users().find(x=>x.email===email);
  const err=$("#loginErr");
  if(!u){err.textContent="No account found for that email — create one below.";err.style.display="block";return}
  if(await hashPassword(pass,u.salt)!==u.hash){err.textContent="That password does not match this account.";err.style.display="block";return}
  store.set("session",email);toast("Welcome back, "+u.name.split(" ")[0]);
  setTimeout(()=>location.href="dashboard.html",450)};
}
function pageSignup(){
 if(currentUser()){location.href="dashboard.html";return}
 mountChrome("signup.html",authShell("Create your account","Track projects, save work and store quotes in one place.",`
 <form id="signupForm" novalidate>
  <div class="field" id="f-sname"><label for="sName">Full name</label><input id="sName" autocomplete="name">
   <div class="err">Please enter your name.</div></div>
  <div class="field" id="f-semail"><label for="sEmail">Email</label><input id="sEmail" type="email" autocomplete="email">
   <div class="err">Enter a valid email address.</div></div>
  <div class="field" id="f-spass"><label for="sPass">Password (8+ characters)</label>
   <input id="sPass" type="password" autocomplete="new-password">
   <div class="err">Use at least 8 characters.</div></div>
  <div class="field" id="f-spass2"><label for="sPass2">Confirm password</label>
   <input id="sPass2" type="password" autocomplete="new-password">
   <div class="err">Passwords do not match.</div></div>
  <div class="err" id="signupErr" style="margin-bottom:14px"></div>
  <button class="btn" type="submit" style="width:100%;justify-content:center">Create account</button>
  <p style="text-align:center;margin-top:18px;color:var(--muted)">Already have an account?
   <a href="login.html" style="color:var(--accent);font-weight:800">Log in</a></p>
 </form>`));
 $("#signupForm").onsubmit=async e=>{e.preventDefault();
  const name=$("#sName").value.trim(),email=$("#sEmail").value.trim().toLowerCase(),
   pass=$("#sPass").value,pass2=$("#sPass2").value;let ok=true;
  ok=fieldErr("sname",name.length<2)&&ok;
  ok=fieldErr("semail",!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))&&ok;
  ok=fieldErr("spass",pass.length<8)&&ok;
  ok=fieldErr("spass2",pass!==pass2)&&ok;if(!ok)return;
  const all=users();
  if(all.some(x=>x.email===email)){const err=$("#signupErr");
   err.textContent="An account already exists for that email — log in instead.";err.style.display="block";return}
  const salt=newSalt();
  all.push({name,email,salt,hash:await hashPassword(pass,salt),joined:new Date().toISOString().slice(0,10)});
  store.set("users",all);store.set("session",email);
  toast("Account created — welcome to CutCraft, "+name.split(" ")[0]);
  setTimeout(()=>location.href="dashboard.html",450)};
}
function pageForgot(){
 mountChrome("forgot.html",authShell("Reset your password","We will generate a reset code for your account.",`
 <form id="forgotForm" novalidate>
  <div class="field" id="f-femail"><label for="fEmail">Account email</label><input id="fEmail" type="email" autocomplete="email">
   <div class="err">Enter a valid email address.</div></div>
  <button class="btn" type="submit" style="width:100%;justify-content:center">Send reset code</button>
  <div id="resetArea"></div>
  <p style="text-align:center;margin-top:18px"><a href="login.html" style="color:var(--accent);font-weight:800">Back to log in</a></p>
 </form>`));
 $("#forgotForm").onsubmit=e=>{e.preventDefault();
  const email=$("#fEmail").value.trim().toLowerCase();
  if(!fieldErr("femail",!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))return;
  const u=users().find(x=>x.email===email);
  if(!u){$("#resetArea").innerHTML=`<div class="card" style="margin-top:20px;border-color:var(--accent)">
   <p>No account found for that email. <a href="signup.html" style="color:var(--accent);font-weight:800">Create one</a> instead.</p></div>`;return}
  const code=String(Math.floor(100000+Math.random()*900000));
  store.set("reset",{email,code,exp:Date.now()+15*60*1000});
  $("#resetArea").innerHTML=`
   <div class="card" style="margin-top:20px;border-color:var(--ok)">
    <p>Your reset code is <b class="mono" style="color:var(--accent);font-size:20px">${code}</b></p>
    <p style="color:var(--muted);font-size:13.5px;margin-top:6px">Valid for 15 minutes. Enter it below with a new password.</p></div>
   <div class="field" id="f-rcode" style="margin-top:18px"><label for="rCode">Reset code</label>
    <input id="rCode" inputmode="numeric"><div class="err">Enter the 6-digit code shown above.</div></div>
   <div class="field" id="f-rpass"><label for="rPass">New password (8+ characters)</label>
    <input id="rPass" type="password" autocomplete="new-password"><div class="err">Use at least 8 characters.</div></div>
   <button class="btn" type="button" id="resetBtn" style="width:100%;justify-content:center">Set new password</button>`;
  $("#resetBtn").onclick=async()=>{const reset=store.get("reset",null);let ok=true;
   ok=fieldErr("rcode",!reset||reset.email!==email||$("#rCode").value.trim()!==reset.code||Date.now()>reset.exp)&&ok;
   ok=fieldErr("rpass",$("#rPass").value.length<8)&&ok;if(!ok)return;
   const all=users(),user=all.find(x=>x.email===email);
   user.salt=newSalt();user.hash=await hashPassword($("#rPass").value,user.salt);
   store.set("users",all);store.set("reset",null);
   toast("Password updated — log in with your new password");
   setTimeout(()=>location.href="login.html",600)}};
}
const STAGES=["Brief received","Editing","Review","Delivered"];
function pageDashboard(){
 const u=currentUser();
 if(!u){location.href="login.html";return}
 let tab=qs("tab")||"projects";
 mountChrome("dashboard.html",`
 <section class="page-hero"><div class="wrap">
 <p class="kicker mono">● Client Dashboard</p>
 <h1 style="font-size:clamp(30px,4.4vw,44px)">Assalamu alaikum, ${esc(u.name.split(" ")[0])}</h1>
 <p class="lead" style="margin-top:10px">${esc(u.email)} · client since ${u.joined}</p></div></section>
 <section class="sec" style="padding-top:36px"><div class="wrap">
 <div class="stats" style="margin-bottom:30px">
  <div class="stat"><b id="stOrders">0</b><span>projects booked</span></div>
  <div class="stat"><b id="stActive">0</b><span>in production</span></div>
  <div class="stat"><b id="stSaved">0</b><span>saved projects</span></div>
  <div class="stat"><b id="stQuotes">0</b><span>saved quotes</span></div></div>
 <div class="tabs" id="dashTabs">
  ${[["projects","My Projects"],["saved","Saved Work"],["quotes","Quotes"],["settings","Settings"]]
   .map(([id,l])=>`<button data-tab="${id}">${l}</button>`).join("")}
  <button id="logoutBtn" style="margin-left:auto">Log out</button></div>
 <div id="dashBody"></div>
 </div></section>`);
 const stats=()=>{const mine=myOrders();
  $("#stOrders").textContent=mine.length;
  $("#stActive").textContent=mine.filter(o=>o.stage<3).length;
  $("#stSaved").textContent=saved().length;
  $("#stQuotes").textContent=quotes().length};
 function renderProjects(){const mine=myOrders();
  if(!mine.length)return `<div class="empty"><div class="big">🎬</div><h3>No projects yet</h3>
   <p style="margin:10px 0 20px">Book your first edit and track it here from brief to delivery.</p>
   <a class="btn" href="book.html">Book a Project</a></div>`;
  return `<div style="display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:20px">
   <h2>Your projects</h2><button class="btn ghost small" id="csvBtn">⬇ Export CSV</button></div>`+
  mine.map(o=>`<div class="order">
   <div style="display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap">
    <div><h3>${esc(o.service)}</h3>
    <p style="color:var(--muted);font-size:14px">Order <b class="mono">${o.id}</b> · ${o.date} · ${o.minutes} min · ${o.turn} turnaround</p></div>
    <div style="text-align:right"><div class="price">${taka(o.total)}</div>
    <p style="color:var(--muted);font-size:13px">${esc(o.payRef)}</p></div></div>
   <div class="status-track">${STAGES.map((s,i)=>`<div class="st ${i<o.stage?"done":i===o.stage?"now":""}">${s}</div>`).join("")}</div>
   <p style="color:var(--muted);font-size:14px">Editor: <b style="color:var(--text)">${esc(o.editor)}</b>
   ${o.addons.length?" · Add-ons: "+o.addons.map(esc).join(", "):""}
   ${o.revisions?" · Revisions requested: "+o.revisions:""}</p>
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
    ${o.stage<3?`<button class="btn ghost small" data-advance="${o.id}">Mark next stage (studio update)</button>`:""}
    <button class="btn ghost small" data-revision="${o.id}">Request revision</button>
    <a class="btn ghost small" href="book.html">Book another</a></div></div>`).join("")}
 function renderSaved(){const list=saved().map(projectById).filter(Boolean);
  const followed=follows().map(editorById).filter(Boolean);
  return (list.length?`<h2 style="margin-bottom:20px">Saved projects</h2><div class="grid">${list.map(projectCard).join("")}</div>`
   :`<div class="empty"><div class="big">♡</div><h3>Nothing saved yet</h3>
     <p style="margin:10px 0 20px">Tap the heart on any project to keep it here for reference.</p>
     <a class="btn" href="work.html">Browse work</a></div>`)+
  (followed.length?`<h2 style="margin:40px 0 20px">Editors you follow</h2><div class="grid4">${followed.map(editorCard).join("")}</div>`:"")}
 function renderQuotes(){const list=quotes();
  if(!list.length)return `<div class="empty"><div class="big">🧮</div><h3>No saved quotes</h3>
   <p style="margin:10px 0 20px">Build an estimate on the Pricing page and save it here.</p>
   <a class="btn" href="pricing.html">Open quote calculator</a></div>`;
  return `<h2 style="margin-bottom:20px">Saved quotes</h2><div class="card" style="overflow-x:auto">
  <table><thead><tr><th>Quote</th><th>Video</th><th>Length</th><th>Turnaround</th><th>Estimate</th><th></th></tr></thead>
  <tbody>${list.map(q=>`<tr><td class="mono">${q.id}<br><span style="color:var(--muted)">${q.date}</span></td>
   <td>${esc(q.label)}</td><td>${q.minutes} min</td><td style="text-transform:capitalize">${q.turn}</td>
   <td><b>${taka(q.total)}</b></td>
   <td style="white-space:nowrap"><button class="btn small" data-bookquote="${q.id}">Book</button>
   <button class="btn ghost small" data-delquote="${q.id}">Delete</button></td></tr>`).join("")}</tbody></table></div>`}
 function renderSettings(){return `<div class="split">
  <form id="profileForm" class="card" novalidate><h3 style="margin-bottom:18px">Profile</h3>
   <div class="field" id="f-pname"><label for="pName">Full name</label>
    <input id="pName" value="${esc(u.name)}"><div class="err">Please enter your name.</div></div>
   <div class="field"><label>Email</label><input value="${esc(u.email)}" disabled></div>
   <button class="btn" type="submit">Save profile</button></form>
  <form id="passForm" class="card" novalidate><h3 style="margin-bottom:18px">Change password</h3>
   <div class="field" id="f-curpass"><label for="curPass">Current password</label>
    <input id="curPass" type="password" autocomplete="current-password"><div class="err">Current password is incorrect.</div></div>
   <div class="field" id="f-newpass"><label for="newPass">New password (8+ characters)</label>
    <input id="newPass" type="password" autocomplete="new-password"><div class="err">Use at least 8 characters.</div></div>
   <button class="btn" type="submit">Update password</button></form></div>`}
 function render(){stats();
  $$("#dashTabs [data-tab]").forEach(b=>b.classList.toggle("on",b.dataset.tab===tab));
  $("#dashBody").innerHTML=tab==="projects"?renderProjects():tab==="saved"?renderSaved():
   tab==="quotes"?renderQuotes():renderSettings();
  bindSaveButtons($("#dashBody"));bindFollows($("#dashBody"));
  const csv=$("#csvBtn");if(csv)csv.onclick=()=>{
   const rows=[["Order ID","Date","Service","Minutes","Turnaround","Editor","Total (BDT)","Payment","Status"],
    ...myOrders().map(o=>[o.id,o.date,o.service,o.minutes,o.turn,o.editor,o.total,o.payRef,STAGES[o.stage]])];
   const blob=new Blob([rows.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(",")).join("\n")],{type:"text/csv"});
   const a=document.createElement("a");a.href=URL.createObjectURL(blob);
   a.download="cutcraft-orders.csv";a.click();URL.revokeObjectURL(a.href);
   toast("Orders exported as CSV")};
  $$("[data-advance]").forEach(b=>b.onclick=()=>{const all=orders();
   const o=all.find(x=>x.id===b.dataset.advance);if(o&&o.stage<3)o.stage++;
   store.set("orders",all);toast("Studio update: "+STAGES[o.stage]);render()});
  $$("[data-revision]").forEach(b=>b.onclick=()=>{const all=orders();
   const o=all.find(x=>x.id===b.dataset.revision);if(o)o.revisions=(o.revisions||0)+1;
   store.set("orders",all);toast("Revision requested — your editor will reply with a new cut");render()});
  $$("[data-bookquote]").forEach(b=>b.onclick=()=>{const q=quotes().find(x=>x.id===b.dataset.bookquote);
   const svc={youtube:"youtube",reels:"social",wedding:"wedding",corporate:"corporate",music:"music",documentary:"documentary"}[q.type];
   store.set("briefPreset",{service:svc,minutes:q.minutes,turn:q.turn,addons:q.addons,estimate:q.total});
   location.href="book.html?service="+svc});
  $$("[data-delquote]").forEach(b=>b.onclick=()=>{
   store.set("quotes",quotes().filter(x=>x.id!==b.dataset.delquote));toast("Quote deleted");render()});
  const pf=$("#profileForm");if(pf)pf.onsubmit=e=>{e.preventDefault();
   const name=$("#pName").value.trim();
   if(!fieldErr("pname",name.length<2))return;
   const all=users(),me=all.find(x=>x.email===u.email);me.name=name;u.name=name;
   store.set("users",all);toast("Profile saved")};
  const pw=$("#passForm");if(pw)pw.onsubmit=async e=>{e.preventDefault();
   const curOk=await hashPassword($("#curPass").value,u.salt)===u.hash;let ok=true;
   ok=fieldErr("curpass",!curOk)&&ok;
   ok=fieldErr("newpass",$("#newPass").value.length<8)&&ok;if(!ok)return;
   const all=users(),me=all.find(x=>x.email===u.email);
   me.salt=newSalt();me.hash=await hashPassword($("#newPass").value,me.salt);
   u.salt=me.salt;u.hash=me.hash;store.set("users",all);
   $("#curPass").value="";$("#newPass").value="";toast("Password updated")};
 }
 $("#dashTabs").onclick=e=>{const b=e.target.closest("[data-tab]");if(!b)return;tab=b.dataset.tab;render()};
 $("#logoutBtn").onclick=()=>{store.set("session",null);toast("Logged out — see you at the next cut");
  setTimeout(()=>location.href="index.html",450)};
 render();
}
function page404(){
 mountChrome("404.html",`<section class="sec"><div class="wrap"><div class="empty" style="padding:80px 20px">
 <p class="mono" style="color:var(--accent);font-weight:800">TC 00:00:00:00 — FRAME NOT FOUND</p>
 <h1 style="margin:16px 0 12px">This cut does not exist</h1>
 <p class="lead" style="margin:0 auto 28px">The page you are looking for was left on the cutting-room floor. Head back to the work, or book a project and we will make something new.</p>
 <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
 <a class="btn" href="index.html">Back to home</a><a class="btn ghost" href="work.html">Browse work</a></div>
 </div></div></section>`);
}

/* ---------------- router ---------------- */
const PAGES={"index.html":pageIndex,"work.html":pageWork,"project.html":pageProject,
 "services.html":pageServices,"pricing.html":pagePricing,"book.html":pageBook,
 "checkout.html":pageCheckout,"editors.html":pageEditors,"editor.html":pageEditor,
 "blog.html":pageBlog,"article.html":pageArticle,"about.html":pageAbout,
 "contact.html":pageContact,"faq.html":pageFaq,"login.html":pageLogin,
 "signup.html":pageSignup,"forgot.html":pageForgot,"dashboard.html":pageDashboard,
 "404.html":page404};
const currentPage=location.pathname.split("/").pop()||"index.html";
(PAGES[currentPage]||page404)();
