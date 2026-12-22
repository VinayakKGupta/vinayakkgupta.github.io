const projects=[
['telemetry','Factory telemetry','Microsoft Fabric · Power BI · Spark SQL','Where do machine failures cause the most downtime?','For the Deloitte virtual job simulation, I built a Microsoft Fabric pipeline for over 100,000 Daikibo sensor records. Python and Spark SQL transformed raw events into clean tables and reporting aggregates.','Laser welders showed a 6.7× higher failure rate in the analysis. I used the dashboard to highlight equipment for maintenance review.','Delloite-Telemetric-Data-Analysis-using-Microsoft-Fabric',6,'#ae91ff'],
['mining','Coal mining operations','Power BI · DAX · Star schema','How could maintenance timing affect revenue?','I modelled equipment, site output and customer payments in Power BI. DAX measures let me compare production across sites and examine the relationship between maintenance intervals and performance.','The model suggested a one to two year maintenance window with a potential $10.76M revenue uplift. This was a scenario estimate.','Coal-Mining-Dataset-Analysis',5,'#51ceca'],
['finance','Consultancy financials','Azure SQL · Power BI','Which categories explain the largest budget differences?','I created reusable SQL views in Azure SQL to organise income, expenses and budgets. In Power BI, I compared actuals against the budget by category.','The report lets a reviewer trace a budget variance back to the income or expense categories driving it.','Financial-Analysis-of-Consultancy-Firm',4,'#ffac70'],
['logistics','Distribution & logistics','Tableau · Excel','Where could a wire distributor reduce delivery costs?','I compared transport costs in New South Wales and Western Australia, then examined state-level product demand and customer concentration.','The analysis projected $8.5M in potential logistics savings. It also flagged reliance on three large customers for further review.','Sales-Analysis---Global-Wire-Distribution-Company',2,'#75adfa'],
['customers','Customer segmentation','Excel · Power Query · DAX','Who drives sales across regions and services?','I cleaned order data in Power Query and used Excel pivot tables and lookups to group customers by state, month, service and segment.','The dashboard highlights leading clients and agents and shows when demand peaks for different services.','Customer-Segmentation-Analysis---MS-Excel',3,'#f392bb'],
['crashes','Australian road crashes','PostgreSQL · Power BI · ETL','How can analysts explore the 2021 Australian crash dataset?','I transformed crash records into a star schema in PostgreSQL. I used SQL to aggregate records and connected the warehouse to Power BI.','The report makes comparisons across groups possible without repeatedly querying the raw records.','Crash-dataset-analysis-official-dataset-from-australian-government-',0,'#75d599'],
['coffee','Coffee sales & margins','Power BI · Power Query · DAX','Do the best-selling products also deliver strong margins?','I used Power Query and M to transform sales records, then built DAX measures for sales, profitability and performance against budget.','The report shows regional leaders and lets a reviewer compare product profitability with sales volume.','Analyzing-Coffee-Sales-using-Power-BI',1,'#efb773']]
const jobs=[
['Jun 2026 – Present','Austere Systems','Data Analyst','Remote','Power BI · PostgreSQL · KPI validation',[
'Built a live Power BI dashboard for the Municipal Corporation of Faridabad to verify payroll for 6,500 employees, covering $4.24 million in payroll.',
'Checked KPI calculations against PostgreSQL records across payroll, inventory, inspections, pensions, vehicles, payments and complaints.',
'Worked with business analysts and senior executives to define which measures administrators needed in their reports.',
'I’m now prototyping a construction and demolition waste dashboard using data from vendors, contractors and processing plants.']],
['Oct 2025 – Mar 2026','Grad Careers','Data Analyst','Perth, WA','Excel · Power Query · Azure SQL · Power BI · DAX',[
'Analysed 543 mentoring orders using Excel pivot tables and monthly trends. A 10% growth scenario projected an additional $16,800 in annual profit.',
'Compared actuals with budgets in Azure SQL and Power BI. I identified the income and expense categories that accounted for about 65% of financial activity.',
'Used Power Query to investigate outliers, correct data types and resolve missing values before reporting.',
'Built DAX measures for attrition, customer rankings, regional sales and profit margins for more than 200 users.']],
['Jul 2024 – Oct 2024','Path of Hope Foundation','Data Analyst','Perth, WA','Excel · Power Query M · Tableau',[
'Prepared legislative data from more than 190 countries in Excel and Power Query M to compare four aspects of corporal punishment law.',
'Used Tableau to show that legislation covering schools and penal settings was more common than legislation covering the home.',
'Presented the methods, findings and recommendations to more than 60 non-technical stakeholders. The foundation awarded me a certificate for my work.']],
['Aug 2021 – Jul 2023','Study Group','Data Entry / Assessment Coordinator','Delhi, India','Salesforce · Pega · Excel',[
'Tracked more than 3,000 international student applications in Salesforce and Pega and achieved 98% accuracy when handling refunds and deferrals.',
'Applied consistent validation checks in Excel to keep university application reports accurate during peak intake periods.',
'Identified bottlenecks in the application workflow and simplified data entry to reduce processing time.']],
['Jan 2021 – Aug 2021','Addverb Technologies','Solutions Designer','Delhi, India','AutoCAD · BricsCAD · Warehouse automation',[
'Designed warehouse automation solutions worth approximately $2.7 million for more than 20 enterprise clients.',
'Worked with clients, executives and business analysts to establish storage needs, throughput targets and budget constraints.',
'Translated those requirements into layouts in AutoCAD and BricsCAD and selected robotic systems to fit each warehouse.']]]
const git='https://github.com/VinayakKGupta',mail='kguptavinayak@gmail.com',linked='https://www.linkedin.com/in/vinnyconnects/'
const icon=(d)=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>'
const sun=icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>')
const arrow=icon('<path d="M4 12h16m-6-6 6 6-6 6"/>')
const tags=s=>s.split(' · ').map(t=>'<small>'+t+'</small>').join('')
const shots={"telemetry": ["telemetry0.jpeg", "telemetry1.jpeg", "telemetry2.jpeg"], "mining": ["mining0.png", "mining1.png", "mining2.png", "mining3.png"], "finance": ["finance0.png", "finance1.png", "finance2.png"], "logistics": ["logistics0.png", "logistics1.png", "logistics2.png", "logistics3.png", "logistics4.png", "logistics5.png"], "customers": ["customers0.png", "customers1.png", "customers2.png", "customers3.png", "customers4.png", "customers5.png", "customers6.png", "customers7.png", "customers8.png"], "crashes": ["crashes0.png", "crashes1.png", "crashes2.png", "crashes3.png"], "coffee": ["coffee0.png", "coffee1.png", "coffee2.png", "coffee3.png", "coffee4.png"]}
const studies=[
[
['Power BI downtime report','Fabric pipeline and run history','Gold layer date dimension'],
['Ingest machine events','For the Deloitte virtual job simulation, I copied over 100,000 Daikibo readings into the bronze layer of a Fabric lakehouse. Keeping the original readings separate meant I could revisit a factory or machine when investigating a spike in downtime.'],
['Transform the readings','A notebook prepared the silver layer using Python and Spark SQL. I then organised the reporting tables in the gold layer, including a date dimension so the same calendar filters could apply across sites.'],
['Refresh the dashboard','I linked the copy activity, notebooks and semantic model refresh in a single pipeline. In Power BI, I compared downtime by factory and equipment type to narrow down where a maintenance team should investigate first.']],
[
['Maintenance scenarios','Ore extraction by site','Client revenue and payments','Employee performance'],
['Connect the operating records','I modelled shifts, ore volumes and invoices alongside equipment, sites, dates, clients and employees. Separate report pages let me explore equipment performance, site output, customer accounts and staff activity.'],
['Estimate lost production','I grouped machines by days since maintenance. For each group I compared tonnes per extraction with the one to two year group, then multiplied the gap by average monthly extractions and unit price.'],
['Separate sales from collections','I reviewed overdue invoices alongside client revenue. A 15% assumption represented the cost of delayed cash flow, so the resulting figure is sensitive to the financing assumptions.']],
[
['Budget and actuals','Monthly net results in Azure SQL','Subcategory variance view'],
['Prepare the ledger','I cleaned the source data in Excel and staged it in Azure SQL. I organised transactions by type, category and subcategory so income and expenses could be analysed separately.'],
['Build reusable calculations','I used SQL views and stored procedures to prepare the reporting layer. One view compared monthly net results against budget. Another exposed actual and budgeted amounts for individual subcategories such as broadband and fuel.'],
['Trace the variance','I connected Power BI to the SQL views. Starting with the net result, I compared months, cities and services to see whether a gap came from revenue or spending.']],
[
['Product margins across states','Branding purchases','Formonix purchases','Medicing purchases','Distribution routes','Transport cost per tonne'],
['Compare products across states','In this team project, I used Excel and Tableau to compare the five leading product groups. B207 2.5mm performed strongly in NSW, WA and Queensland but much less strongly in several smaller markets.'],
['Check customer concentration','I broke down purchases by product and state for Medicing, Formonix and Branding. This showed which regional margins depended on just a few accounts.'],
['Model a change in distribution','I compared freight cost per tonne from Victoria to NSW and WA. I applied the rate difference to selected product volumes to model shifting sales towards WA. The scenario depends on demand and delivery capacity in that market.']],
[
['Sales by agent','Monthly service orders','Profit by service','Monthly order patterns','Customer segments','Order statistics','Customer summary','Sales breakdown','Customer mix'],
['Prepare the orders','I used Excel Power Query to rename fields, remove duplicates and nulls, and separate address information. I derived month labels from order dates and sorted them in calendar order.'],
['Segment the customers','I grouped customers by service use, then built separate customer and sales worksheets. Pivot tables and conditional formatting helped compare customer counts with sales by state and segment.'],
['Compare volume and profit','I used the Analysis ToolPak for exploratory checks and DAX for profit percentages. Filtering by month, agent and service let me compare high order volumes with actual profit contributions.']],
[
['Fatalities by age and road user','Holiday fatalities by hour','Local government area map','Regional comparisons'],
['Bring the sources together','Our team combined Australian government crash and fatality records with population estimates. We used the data dictionary to interpret the codes and distinguished individual fatalities from crash events.'],
['Build a reporting model','We used a notebook for extraction and transformation, then organised the records in a PostgreSQL star schema. SQL summaries supported comparisons by age, road user, location and time.'],
['Compare counts with rates','In Power BI we compared Christmas and Easter by hour and mapped local government areas. We calculated fatalities per 100,000 residents to put raw counts in context. Small populations can produce large rate swings.']],
[
['City sales and monthly trends','Customer budget performance','Budget comparison','Product mix decomposition','Customer and product sales'],
['Prepare the sales model','In this guided project based on Wyn Hopkins’ Power BI book, I used Power Query and M to prepare sales and budget data. I modelled the data so year, city and customer group filters could be applied to the report.'],
['Measure budget attainment','I used DAX to compare actual sales against budget, then examined each customer group separately. In 2020 restaurants reached 127% of budget, with sales of $4,624 against a $3,630 target.'],
['Explore the product mix','I used a decomposition tree to split order quantity by coffee strength, customer group and type. Medium strength accounted for 5,526 of 12,474 units, about 44% of the total.']]]
const findings=[
[
['Machine health','Laser welders were 6.87 times as likely to report an unhealthy signal as other devices. Laser cutters followed at 5.72 times, making both good candidates for a maintenance review.',0],
['Downtime','The report recorded 103 issues across a fleet of 36 devices and 17 hours of downtime. Two factory sections accounted for roughly 15 of those hours.',0],
['Daily peaks','The chart shows 48 failures on 5 May and 40 on 2 May. Those two dates accounted for 88 of the 103 recorded issues.',0]],
[
['Maintenance timing','Using equipment serviced one to two years earlier as the benchmark, the model estimated a potential $10.76M revenue uplift. This is a scenario estimate.',0],
['Where to start','Equipment last serviced at least three years earlier accounted for $8.05M of the estimated uplift, nearly three quarters of the total.',0],
['Payment delays','The report showed $355.97M in overdue revenue. Applying the model’s 15% cost assumption gives an estimated $53.4M cost of delayed payment.',2],
['Industry exposure','Construction generated 43.5% of revenue and marine clients another 25.74%. Together they accounted for more than two thirds of revenue.',2]],
[
['Budget performance','In 2024, income beat budget by $646.34 while expenses exceeded budget by $228.05. The net result was $418.29 ahead of plan.',0],
['Revenue mix','Student services generated 70.90% of income. Mentoring alone accounted for 22.82% of total income, making it the largest individual service.',0],
['Cost drivers','Salaries accounted for 65.66% of spending. Motor vehicles were the next largest category at 11.56%.',0],
['Seasonality','Net income dipped to about $9,100 in June and recovered to about $10,100 in December. The annual result masks that midyear dip.',0]],
[
['Regional demand','B207 2.5mm contributed strongly to margins in NSW, WA and Queensland. Its weaker performance in SA, ACT and NT supports planning inventory by state.',0],
['Customer concentration','Medicing contributed $8.65M in commercial margin, followed by Formonix at $5.18M and Branding at $5.06M. Together these three accounts contributed $18.89M.',3],
['Freight costs','Shipping from Victoria to NSW cost $487.40 per tonne. Applying the lower WA rate to selected volumes suggested potential savings of $8.5M, subject to WA demand and capacity.',5]],
[
['Service profitability','Mentoring contributed 24.63% of total profit. Interview preparation contributed another 18.84%, bringing the two services to 43.47% combined.',2],
['Order size','The dataset contained 2,063 units across 1,000 records. The median order was two units, with quantities ranging from one to three.',5],
['Monthly demand','March led with 201 units ordered, including 63 mentoring units. April dropped to 143 units, the lowest monthly total.',1]],
[
['Driver fatalities','Drivers aged 40–64 had the highest recorded fatality count. The 17–25 group followed, just ahead of drivers aged 26–39.',0],
['Pedestrian fatalities','People aged 75 and over had the second-highest pedestrian fatality count, behind the 40–64 group. This pattern differs from the driver rankings.',0],
['Holiday timing','The team counted more fatalities over Christmas than Easter. Comparing risk per trip would also require travel volumes and the length of each holiday period.',1]],
[
['Regional sales','Perth sold 1,451 units in 2020 compared with 88 in Darwin. Perth also ranked first and Darwin last in 2019 and 2021.',0],
['Budget attainment','Restaurants reached 127% of their 2020 target, selling $4,624 against a $3,630 budget. Independent cafés reached 91% of their target.',1],
['Year-on-year change','Restaurants were the only customer group to beat budget in 2020. In 2021 every group finished below target.',1],
['Product demand','Medium strength led with 5,526 of 12,474 units. That was 1,229 more than strong coffee and more than twice the volume of decaf.',3]]]
projects.push(
['diagnosis','Breast cancer classification','Python · Machine Learning · scikit-learn','How does changing a classifier’s threshold affect missed cases and false alarms?','University coursework using the Wisconsin breast cancer dataset.','','Diagnosis-of-Wisconsin-Breast-Cancer-Dataset-using-Machine-Learning-Techniques'],
['cuisines','World cuisine preferences','Power BI · Survey analysis','Which cuisines and US regions should a restaurant franchise explore first?','A team project using the Food World Cup survey.','','Analysis-of-different-cuisines-in-the-world-using-Power-BI-Team-Project-'],
['research','Statistical research in R','R · Statistical Analysis · Regression','How do you choose a model for complaint counts versus survival outcomes?','Two statistical reports on emergency department complaints and sparrow survival.','','Research-and-Report-Writing-'])
Object.assign(shots,{diagnosis:['diagnosis0.png','diagnosis1.png','diagnosis2.png'],cuisines:['cuisines0.png','cuisines1.png'],research:['research0.png','research1.png','research2.png']})
studies.push(
[['High-recall confusion matrix','Threshold comparison','Precision–recall curve'],
['Prepare the Wisconsin dataset','For this university project, I removed the record identifier and encoded malignant and benign labels as 1 and 0. About 35% of records were malignant, so I used stratified splits to preserve that balance.'],
['Tune a support vector machine','I explored correlations between radius, perimeter and area. I then used GridSearchCV to test nine combinations of C and gamma for an RBF support vector machine across five stratified folds.'],
['Evaluate the trade-off','I chose a high-recall threshold on the validation precision–recall curve and compared it with the default threshold on 114 held-out records. These results describe a coursework experiment only.']],
[['Cuisine ratings and knowledge','Interest by age group'],
['Define the expansion question','Our team used the Food World Cup survey to explore where a restaurant franchise might test a new menu. We separated respondents’ interest in world cuisines from their self-reported knowledge.'],
['Compare audiences','In Power BI, we compared ratings by cuisine, then examined regional participation, age and household income. Percentage breakdowns made it easier to compare groups of different sizes.'],
['Design a menu test','We used the highest-rated cuisines to propose a smaller pilot menu. A local trial would help check whether stated preferences translate into purchases before a wider rollout.']],
[['Observed and fitted complaint counts','Complaint model estimates','Sparrow measurements and survival'],
['Frame two research questions','I wrote two reports in R Markdown. One explored variation in complaints recorded for emergency department doctors. The other investigated which measurements were associated with survival in the Bumpus sparrow dataset.'],
['Model counts with many zeros','I compared count models and selected a zero-inflated Poisson model for complaints. Its two components allow zeros to arise both from the count process and from a separate excess-zero process.'],
['Model a binary outcome','For the sparrows, I fitted logistic regression and used drop-in-deviance tests to compare nested models. I interpreted the coefficients as changes in odds while holding the other predictors fixed.']])
findings.push(
[['Model selection','The best combination, C = 1 and gamma = 0.1, achieved about 95.9% mean recall in cross-validation. I then evaluated different thresholds on the test set.',2],
['Missed cases','At the default threshold the model identified 39 of 42 malignant records. The high-recall setting identified 41 of 42, reducing missed cases from three to one.',0],
['False alarms','False positives rose from 5 to 14 at the high-recall setting. Lowering the threshold further produced 20 false positives without identifying another malignant record.',1]],
[['Menu shortlist','More than 60% of respondents rated Italian cuisine highly. Mexican and American cuisines also ranked in the top three, making them candidates for the pilot menu.',0],
['Regional opportunity','The Pacific region had the most survey participation. Around 45% of respondents there reported medium knowledge and 16% reported high knowledge. Participation alone cannot establish market demand.',0],
['Audience strategy','Younger respondents aged 18–44 showed strong interest. Our team proposed tasting events for that audience and family promotions for diners aged 45–60.',1]],
[['Complaint patterns','Zero complaints was the most common observation. The fitted model captured the sharp drop in frequency between zero and one complaint.',0],
['Workload and complaints','The count component estimated a small positive association between visits and complaints. The observational data cannot establish that more visits caused complaints.',1],
['Sparrow survival','The fitted model estimated survival odds about 5.4 times as high for male sparrows as for females with comparable measurements. Greater length and weight were associated with lower survival odds.',2]])
projects.forEach((p,i)=>p[5]=findings[i].map(f=>f[1]).join(' '))
function art(i){let p=projects[i];return '<img class="thumb" loading="lazy" src="'+shots[p[0]][0]+'" alt="'+studies[i][0][0]+'">'}
const idx=projects.findIndex(p=>location.pathname.split('/').pop().replace('.html','')===p[0])
const header=`<header><nav><a class="brand" href="./"><b>VG</b></a><div class="links"><a href="./#projects">Projects</a><a href="./#experience">Experience</a><a href="./#community">Community</a><a href="./#about">About</a></div><button id="theme" aria-label="Switch colour theme">${sun}</button><a class="contact" href="./#contact">Get in touch ↗</a></nav></header>`
const albums=[
['Data Science Toastmasters','Secretary · Since Dec 2025','For my Icebreaker speech, I used examples from data science and rocket science to show how to explain technical ideas to an audience outside the field.',[
['Icebreaker_2.webp','Using a visual aid during my Icebreaker speech'],
['Icebreaker.webp','Speaking to the club at the lectern'],
['charter.webp','Club members with their Toastmasters charter certificates'],
['toastmasters.webp','Data Science Toastmasters meeting']]],
['Data Science Club of UWA','Committee member · Jan 2024 – Jan 2025','I helped organise Data Science Industry Insights, where students met industry professionals and explored how teams use data at work.',[
['01026571.webp','The UWA Data Science Club team at Data Science Industry Insights'],
['01026471.JPG','Talking with a Rio Tinto representative'],
['01026333.JPG','Committee members listening to a presentation'],
['01026553.webp','A discussion among club members']]],
['Industry Inner Join','Professional networking','I joined conversations with people working in data and analytics at Industry Inner Join. Photos by Rift Photography.',[
['RiftPhotography-RiftPhotography-IndustryInnerJoinv7-19.webp','Networking at Industry Inner Join'],
['RiftPhotography-RiftPhotography-IndustryInnerJoinv7-44.webp','Audience discussion at Industry Inner Join']]],
['Perth NRM','Coastal conservation','I joined a beach clean-up with Perth NRM. I also worked with Friends of Mosman Park to remove weeds and plant native species.',[
['Beach-cleanup.webp','Collecting litter along the beach with Perth NRM'],
['Beach_Cleanup.JPG','The Perth NRM beach clean-up team']]],
['Kanyana Wildlife','Animal care · UWA Guild Volunteering','I helped prepare food for rescued birds and monitored their behaviour during rehabilitation at Kanyana Wildlife Rehabilitation Centre.',[
['Kanaya_Volunteer.webp','Preparing food at the wildlife centre'],
['kanyana.webp','UWA Guild volunteers at Kanyana Wildlife Rehabilitation Centre']]],
['UWA Student Guild & McCusker Centre','Student wellbeing & education','I supported the Guild’s Fit for Study programme and joined the McCusker alumni committee. At a panel on higher education, we discussed how paid work, mental health and belonging affect students.',[
['../graduation.jpg','Graduating from UWA with my Master of Data Science in 2025']]]]
function communityCards(){return albums.map(([title,role,story,pics],i)=>`<article class="event">
<button class="cover" data-event="${i}" aria-label="Open ${title} gallery"><img loading="lazy" src="events/${pics[0][0]}" alt="${pics[0][1]}"><span>${pics.length>1?pics.length+' photos':'Graduation photo'} ↗</span></button>
<div><span>${role}</span><h2>${title}</h2><p>${story}</p>${i===5?'<a href="https://www.linkedin.com/posts/vinnyconnects_graduated-last-week-i-officially-graduated-activity-7357058196286459907-IFUx">Read my graduation post ↗</a>':''}</div></article>`).join('')}
function home(){return `<section class="hero"><div><label><i></i>Available for opportunities across Australia</label>
<h1>Vinayak <em>(Vinny)</em><br>Gupta</h1>
<h2>Data Analyst <span>&</span> BI Developer</h2>
<p>I’m a data analyst with a mechanical engineering background. I’ve designed automated warehouses, coordinated student applications and analysed data for nonprofits, consultancies and local government. Today I use SQL and Power BI to help municipal teams verify payroll for 6,500 employees.</p>
<div class="actions"><a class="btn primary" href="#projects">View projects ${arrow}</a></div>
</div><div class="portrait"><div class="orbit"></div><div class="crop"><img src="vinny.webp" alt="Vinayak Gupta"></div><strong>✦</strong><aside>${[12,22,17,32,25,40].map(h=>'<u style="height:'+h+'px"></u>').join('')}</aside></div></section>
<section id="projects"><div class="heading"><h3>Projects</h3><div id="filters">${['All','Power BI','Excel','Tableau','Machine Learning','Statistical Analysis'].map((f,i)=>'<button class="'+(i?'':'active')+'">'+f+'</button>').join('')}</div></div>
<div class="cards">${projects.map(([slug,title,s,q],i)=>`<a class="card" href="${slug}.html">${art(i)}<article><h2>${title} ↗</h2><p>${q}</p>${tags(s)}</article></a>`).join('')}</div></section>
<section id="experience"><h3>Experience</h3>${jobs.map(([date,name,role,place,tools,points])=>`<div class="job"><time>${date}<span>${place}</span></time><div><h2>${name}</h2><span>${role}</span><section class="tools" aria-label="Tools and skills">${tags(tools)}</section><ul>${points.map(point=>`<li>${point}</li>`).join('')}</ul></div></div>`).join('')}</section>
<section id="community"><h3>Leadership & volunteering</h3>
<div class="events">${communityCards()}</div>
<a class="btn" href="${linked}details/volunteering-experiences/">Volunteering on LinkedIn ↗</a></section>
<section id="about"><h3>About me</h3><p>My first design problems involved warehouse floors. At Addverb, I worked out how much stock a facility could hold and how quickly goods had to move through it. That experience still shapes how I approach analytics. Before I build a report, I want to understand the decision someone needs to make.</p>
<p>At Study Group, I handled more than 3,000 student applications. A small error in a record could affect a refund or deferral. Today, when I build payroll dashboards at Austere Systems, I check the underlying figures in PostgreSQL before sharing them with the team.</p>
<p>During my Master of Data Science at UWA, I worked with the Path of Hope Foundation to compare legislation across more than 190 countries. Presenting our findings to over 60 people taught me to explain what a chart means before describing how I built it. I still practise that skill at Data Science Toastmasters.</p>
<p>I’m based in Perth and open to roles across Australia. I especially enjoy projects where I can follow a question all the way from the first SQL query to a conversation with the people who use the dashboard.</p><h2>Education</h2><p>Master of Data Science · University of Western Australia, 2025<br>BTech in Mechanical Engineering · Manipal University Jaipur, 2021</p><h2>Training & credentials</h2><p>Microsoft Fabric Analytics Engineer (DP-600) · Google Data Analytics course · Deloitte virtual job simulation</p></section>`}

function detail(i){
const [slug,title,s,q,a,b,r]=projects[i], [labels,...steps]=studies[i], photos=shots[slug]
document.title=title+' | Vinayak Gupta'
return `<section class="detail"><a href="./#projects">← All projects</a><h1>${title}</h1>${tags(s)}
<p>${q}</p>
<figure><a id="full" href="${photos[0]}" target="_blank" rel="noopener"><img src="${photos[0]}" alt="${labels[0]}"></a>
<figcaption><span id="caption">1 / ${photos.length} · ${labels[0]}</span><a id="enlarge" target="_blank" rel="noopener" href="${photos[0]}">Full size ↗</a></figcaption>
<div class="strip">${photos.map((f,j)=>`<button aria-pressed="${!j}" aria-label="${labels[j]}" title="${labels[j]}"><img src="${f}" alt=""></button>`).join('')}</div></figure>
<h2>How ${i===5||i===8?'we':'I'} approached the analysis</h2>
${steps.map(([heading,body],j)=>`<div class="step"><span>0${j+1}</span><div><h4>${heading}</h4><p>${body}</p></div></div>`).join('')}
<h2>What the analysis showed</h2><ul class="results">${findings[i].map(([label,body,index])=>`<li><h4>${label}</h4><p>${body}</p><button data-chart="${index}">View ${labels[index].toLowerCase()} ↑</button></li>`).join('')}</ul>
<div class="actions"><a class="btn primary" href="${git}/${r}">GitHub repository ↗</a><a href="${projects[(i+1)%projects.length][0]}.html">Next project →</a></div></section>`}
document.body.innerHTML=header+'<main>'+(idx<0?home():detail(idx))+`<section id="contact"><h3>Get in touch</h3><div class="actions"><a href="mailto:${mail}">${mail} ↗</a><a href="${linked}">LinkedIn ↗</a><a href="${git}">GitHub ↗</a></div></section></main>
<button id="ask">${icon('<path d="M11 3Q11 12 2 12Q11 12 11 21Q11 12 20 12Q11 12 11 3ZM19 2v5m-2.5-2.5h5"/>')} Ask about me</button>
<dialog id="chat" aria-label="Ask about Vinny"><button id="closeChat" aria-label="Close">×</button><h2>Ask about Vinny</h2><p id="mode">Portfolio assistant</p><div id="log" aria-live="polite"></div><div id="quick"><button>Current role</button><button>Fabric project</button><button>Education</button></div><form><input required maxlength="300" placeholder="Ask a question…" aria-label="Question"><button>Send</button></form></dialog>`
const $=x=>document.querySelector(x)
function theme(v){document.documentElement.className=v;$('#theme').innerHTML=v?icon('<path d="M20 15A9 9 0 019 3a9 9 0 1011 12Z"/>'):sun;localStorage.mode=v}
theme(localStorage.mode||'')
$('#theme').onclick=()=>theme(localStorage.mode?'':'light')
document.querySelectorAll('#filters button').forEach(b=>b.onclick=()=>{$('.active').className='';b.className='active';document.querySelectorAll('.card').forEach((a,i)=>a.hidden=b.innerText!='All'&&!projects[i][2].split(' · ').includes(b.innerText==='Statistical Analysis'?'R':b.innerText))})
const topics=[
[/telemetr|daikibo|fabric|deloitte|factory|pipeline|spark/,'A factory manager might know that production stopped for 17 hours. The harder question is where to send a maintenance team first. Vinny used machine signals to narrow that down.','He set up a Fabric pipeline that keeps the raw readings, cleans them with Python and Spark SQL, then refreshes a Power BI report. That lets someone start with a factory and drill down to a machine type.','Two factory sections accounted for about 15 of the 17 hours. Laser welders were nearly seven times as likely to report an unhealthy signal as other devices, making them a sensible place to investigate.'],
[/mining|coal|maintenance/,'Vinny wanted to know which mining equipment would be worth servicing first. He compared how much ore each machine extracted with how long it had been since its last service.','He grouped equipment by maintenance interval in Power BI. Using machines serviced one to two years earlier as a benchmark, he converted production gaps into a revenue estimate using extraction frequency and price.','About $8.05M of the $10.76M estimated opportunity came from equipment last serviced at least three years earlier. That’s a reason to investigate those machines first, not a claim that the company earned that money.'],
[/financ|consultancy|azure|ledger/,'The consultancy finished ahead of budget, but why? Vinny separated income from spending so a manager could see whether the team had earned more or spent less.','He cleaned the ledger in Excel and created reusable Azure SQL views. Power BI then let him trace a monthly difference down to a service or expense category.','Income beat the plan by $646.34 and spending ran $228.05 over budget. That left a favourable difference of $418.29, driven by income.'],
[/logistic|wire|freight|distribution|tableau/,'A wire distributor was paying more per tonne to ship from Victoria to NSW than to WA. Vinny’s team explored how much that difference mattered across products and customers.','He used Tableau and Excel to compare margins by state, then applied the freight rate difference to selected sales volumes.','The team estimated $8.5M in potential savings. The key question before acting is whether WA customers could absorb that volume.'],
[/segment|customer|excel|mentoring/,'Vinny looked at which services customers ordered most and which ones contributed the most profit. Those two rankings can tell different stories.','He cleaned orders in Power Query, grouped customers in Excel and used pivot tables and DAX to compare monthly demand with each service’s share of profit.','Mentoring and interview preparation accounted for just over 43% of profit together. Orders also fell from 201 units in March to 143 in April, a useful clue for planning staffing.'],
[/road|crash|fatalit|pedestrian/,'Vinny’s team explored Australian road fatalities. One important distinction was that a place with more deaths might simply have more residents.','They combined crash records with population data in PostgreSQL. In Power BI, they compared counts with rates per 100,000 residents and split the results by age and road user.','Drivers aged 40–64 had the largest fatality count. Among pedestrians, people aged 75 and over ranked second. These are counts, so they don’t tell us the risk per trip.'],
[/coffee|café/,'Vinny compared coffee demand across cities and checked how different types of customers performed against their sales targets.','He prepared sales and budget tables in Power Query, calculated budget attainment in DAX and used a Power BI decomposition tree to break down orders by coffee strength and customer type.','Perth sold 1,451 units in 2020 compared with 88 in Darwin. Restaurants were the only group to beat budget that year, but even they fell short in 2021.'],
[/\bml\b|mach?ine learn|mchine|machinelearning|cancer|diagnos|wisconsin|svm|classif|python|scikit|recall|malignant/,'Vinny’s machine learning project asked a practical question. What happens if a model is too cautious about flagging a potentially malignant sample?\n\nUsing the Wisconsin breast cancer dataset, he adjusted the point at which the model flags a sample. It caught two more malignant cases, but it also raised more false alarms.','He used Python and scikit-learn to train a support vector machine. He tested nine settings across five splits that preserved the original class proportions.\n\nHe then used validation data to choose a threshold and checked it on 114 separate test records.','At the original setting, the model missed 3 of 42 malignant samples. After the adjustment, it missed just 1.\n\nThe trade-off was that false alarms rose from 5 to 14. Lowering the threshold even further produced six more false alarms without catching another case. This was a university experiment.'],
[/cuisine|restaurant|food/,'Vinny’s team used a survey to explore where a restaurant franchise might test a new menu and what to put on it.','They compared cuisine ratings in Power BI with respondents’ ages, regions and self-reported knowledge. They kept interest separate from familiarity.','Italian food earned high ratings from over 60% of respondents. The Pacific region looked promising for a trial, although survey enthusiasm alone can’t predict sales.'],
[/statist|\br\b|research|sparrow|bumpus|poisson|complaints|regression/,'Vinny wrote two research reports in R. One counted complaints received by doctors. The other asked whether individual sparrows survived. The difference between a count and a yes-or-no outcome shaped his choice of model.','Many doctors received zero complaints, so he used a zero-inflated Poisson model. For the sparrows, he used logistic regression and compared models to see which measurements helped explain survival.','The complaints study found a small positive association with visits. In the sparrow data, greater length and weight were associated with lower survival odds. Neither study established causation.']]
const dlg=$('dialog'),input=$('input'),log=$('#log')
let topic=idx,previous=0,model,busy=false
const starters=['Machine learning project','Statistical analysis','Current role']
function suggest(labels){$('#quick').replaceChildren(...labels.map(label=>{let b=document.createElement('button');b.textContent=label;b.onclick=()=>{input.value=label;$('form').requestSubmit()};return b}))}
function say(t,user=false,link){
const box=document.createElement('div');box.className=user?'question':'reply'
for(const part of t.trim().split(/\n+/)){let p=document.createElement('p');p.textContent=part.trim();box.append(p)}
if(link){let a=document.createElement('a');a.href=link[0];a.textContent=link[1]+' ↗';a.onclick=()=>dlg.close();box.append(a)}
log.append(box);log.scrollTop=Math.min(box.offsetTop,log.scrollHeight-log.clientHeight)
}
say('Hi! I’m Vinny’s portfolio assistant. Ask me about his work or pick a project to explore.')
suggest(starters)
$('#ask').onclick=async()=>{dlg.showModal();input.focus();try{if(!model&&await LanguageModel.availability()==='available')model=await LanguageModel.create()}catch{}}
$('#closeChat').onclick=()=>dlg.close()
async function answer(q){
const x=q.toLowerCase().replace(/[’']/g,'')
// Keep Azure Data Factory distinct from the Microsoft Fabric telemetry project.
if(/\b(?:azure[\s-]*data[\s-]*factory|data[\s-]*factory|adf)\b/.test(x)){
topic=-1;previous=0
suggest(['Fabric project','Azure SQL project','Current role'])
return ['Vinny’s portfolio shows a Microsoft Fabric telemetry pipeline and Azure SQL reporting. It doesn’t currently show a completed Azure Data Factory (ADF) project. Fabric Data Factory and Azure Data Factory are related, but they are separate services.']
}
const employer=jobs.find(j=>x.includes(j[1]==='Grad Careers'?'grad careers':j[1].toLowerCase().split(' ')[0])&&j[1]!=='Study Group'&&j[1]!=='Path of Hope Foundation'||j[1]==='Study Group'&&x.includes('study group')||j[1]==='Path of Hope Foundation'&&x.includes('path of hope'))
if(employer){const [,company,role,,stack,points]=employer;return [company+' · '+role+'\n\n'+points.slice(0,2).join(' ')+'\n\nTools and skills · '+stack,['./#experience','See his experience']]}
let i=topics.findIndex(t=>t[0].test(x))
if(/\b(dp-600|certifications?|certified|credentials)\b/.test(x))return ['Vinny earned the Microsoft Fabric Analytics Engineer Associate certification (DP-600). He’s also completed Google Data Analytics coursework and the Deloitte virtual simulation.']
if(/current role|austere|payroll|current job|currently|where does he work/.test(x))return ['Vinny works as a data analyst at Austere Systems. He built a Power BI dashboard for a municipal payroll covering 6,500 employees.\n\nPart of his job is checking the numbers in PostgreSQL so the team can rely on what the dashboard shows.',['./#experience','See his experience']]
if(/contact|email|reach him|location|based|relocat|available/.test(x))return ['Vinny is based in Perth and open to opportunities across Australia. You can reach him at '+mail+'.',['mailto:'+mail,'Email Vinny']]
if(/education|university|degree|studied|qualifications/.test(x)&&i<0)return ['He studied mechanical engineering at Manipal University Jaipur, then completed a Master of Data Science at the University of Western Australia in 2025.']
if(/volunteer|community|toastmaster|leadership|speaking|club/.test(x))return ['Vinny has served as secretary at Data Science Toastmasters and helped organise an industry event with the UWA Data Science Club. He’s also volunteered on beach clean-ups and helped care for rescued birds.',['./#community','Explore his activities']]
if(/skills|tech stack|what tools does/.test(x)&&i<0)return ['For reporting, Vinny uses SQL to check the numbers and Power BI to explain them. He also works with Fabric for pipelines, Python for machine learning and R for statistical modelling.']
if(/experience|background|about (vinny|him|yourself)|who is|why hire|career/.test(x)&&i<0)return ['Vinny started out designing automated warehouses. Today he builds reports for municipal teams, with experience in education, consulting and nonprofit research along the way.\n\nA good example is his payroll dashboard. He paired a report for 6,500 employees with SQL checks on the figures behind it.',['./#about','Read his story']]
if(i<0&&/projects|portfolio|power bi|show me another/.test(x)){suggest(['Fabric project','Mining project','Coffee sales']);return ['There are ten projects to explore. For data engineering I’d start with factory telemetry. For a business case, the mining project shows how Vinny estimated the value of maintenance.',['./#projects','Browse projects']]}
if(i<0&&/\b(it|this|that|more|how|model|thresholds|accuracy|explanation|tools|results?|method|findings|accuracy|precision|approach|data|challenges?|outcome|why|explain|threshold|impact|detail|used|learn)\b/.test(x))i=topic
if(i>=0){
let step=/results?|findings?|outcome|trade.off|impact|achieve|perform|false|accuracy|missed/.test(x)?3:/how|tools|method|approach|built|algorithm|model|steps|used|technical|process/.test(x)?2:1
if(i===topic&&step===1&&/more|detail|explain further|continue/.test(x))step=previous===2?3:2
topic=i;previous=step
let response=topics[i][step]
if(i===7&&/accuracy/.test(x))response='Test accuracy went from 93.0% to 86.8% when Vinny lowered the threshold. Why accept that drop? The model caught 41 of 42 malignant samples instead of 39, although it also flagged more benign samples.'
else if(i===7&&/why|what is recall|whats recall/.test(x))response='Recall asks how many of the genuinely malignant samples the model caught. Vinny focused on it because a model that always guessed “benign” would still get about 65% right in this dataset while missing every malignant sample.'
else if(i===7&&/threshold/.test(x))response='The threshold is the cut-off for flagging a sample. Vinny moved it from 0 to −0.703. That caught two extra malignant samples but also flagged nine more benign ones.'
else if(model&&!/^(machine learning project|statistical analysis|how did he do it\??|what were the results\??)$/.test(x))try{
const m=await model.clone()
const result=await Promise.race([m.prompt('Answer the question about Vinny in friendly third person, in two short paragraphs of plain text. Use only the supplied project facts. Never add claims. If unknown reply UNKNOWN. Facts: '+JSON.stringify([topics[i].slice(1),studies[i],findings[i]])+' Question: '+q),new Promise((_,reject)=>setTimeout(reject,6500))]);m.destroy()
if(result.trim()&&!result.includes('UNKNOWN')&&result.length<650)response=result
}catch{}
suggest([step===2?'What were the results?':'How did he do it?',i===7?'Why recall?':'More details','Other projects'])
return [response,[projects[i][0]+'.html',projects[i][1]]]
}
suggest(starters)
if(/^(hi|hello|hey)\b/.test(x))return ['Hello! Would you like a quick introduction to Vinny or a walkthrough of one of his projects?']
if(/thanks|thank you/.test(x))return ['You’re welcome! Is there another project you’d like to explore?']
return ['I don’t have a reliable answer for that. I can explain Vinny’s projects, education or current role, or you can ask him directly.',['mailto:'+mail,'Ask Vinny']]
}
$('form').onsubmit=async e=>{
e.preventDefault();const q=input.value.trim();if(!q||busy)return
busy=true;input.value='';say(q,true);$('#mode').textContent='Preparing a reply…'
try{const [reply,link]=await answer(q);say(reply,false,link)}finally{busy=false;$('#mode').textContent='Portfolio assistant';input.focus()}
}
document.querySelectorAll('.strip button').forEach((btn,j)=>btn.onclick=()=>{
$('.strip [aria-pressed=true]').setAttribute('aria-pressed','false')
btn.setAttribute('aria-pressed','true')
const files=shots[projects[idx][0]],desc=studies[idx][0][j]
$('#full img').src=$('#full').href=$('#enlarge').href=files[j]
$('#full img').alt=desc
$('#caption').textContent=(j+1)+' / '+files.length+' · '+desc
})

document.querySelectorAll('[data-chart]').forEach(button=>button.onclick=()=>{
document.querySelectorAll('.strip button')[button.dataset.chart].click()
document.querySelector('#full').focus({preventScroll:true})
document.querySelector('figure').scrollIntoView({block:'start'})
})
if(idx<0){
const viewer=document.createElement('dialog')
viewer.id='viewer'
viewer.setAttribute('aria-labelledby','albumTitle')
viewer.innerHTML='<div><h2 id="albumTitle"></h2><button aria-label="Close gallery">×</button></div><img alt=""><div><button aria-label="Previous photo">←</button><output aria-live="polite"></output><button aria-label="Next photo">→</button></div>'
document.body.append(viewer)
let group,pos
const [dismiss,back,forward]=viewer.querySelectorAll('button')
function show(n){
const [name,,,pics]=albums[group]
pos=(n+pics.length)%pics.length
const [file,caption]=pics[pos]
viewer.querySelector('img').src='events/'+file
viewer.querySelector('img').alt=caption
viewer.querySelector('h2').textContent=name
viewer.querySelector('output').textContent=(pos+1)+' / '+pics.length+' · '+caption
back.hidden=forward.hidden=pics.length===1
}
document.querySelectorAll('.cover').forEach(b=>b.onclick=()=>{group=b.dataset.event;show(0);viewer.showModal()})
dismiss.onclick=()=>viewer.close()
back.onclick=()=>show(pos-1)
forward.onclick=()=>show(pos+1)
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')back.click();if(e.key==='ArrowRight')forward.click()}
}
