// Fixture data only. Production ingestion would supply normalized events and real source URLs.
const sources = {
 school:{kind:'Gmail',title:'Oak Street School · Week of November 30',from:'office@oakstreet.example',date:'November 27, 2026',body:'Kindergarten: Monday–Friday, 8:30 AM–2:45 PM. Friday December 4 is storybook costume day: wear a favorite character costume and bring the matching book. School closes December 24 through January 3; classes resume January 4. Winter concert: December 15, 10–11 AM, school hall.'},
 nursery:{kind:'Parent portal',title:'Little Pines · December update',from:'Little Pines parent portal (sample)',date:'November 28, 2026',body:'Sam attends Monday–Friday, 9 AM–3 PM. Please bring spare clothes each day. Nursery closes December 24 through January 3. Photo day is December 10, 9:30 AM.'},
 swim:{kind:'Gmail',title:'Alex · Swim lesson confirmation',from:'lessons@communitypool.example',date:'November 20, 2026',body:'Alex: Tuesdays December 1 and 8, 4–4:30 PM. Community Pool. Bring a swimsuit, towel and goggles. Please arrive 10 minutes early.'},
 music:{kind:'Google Calendar',title:'Sam · Music with a grown-up',from:'Family calendar · recurring invite',date:'November 22, 2026',body:'Wednesdays December 2 and 9, 3:30–4:15 PM. Little Notes Studio. A parent or caregiver must stay for the class.'},
 art:{kind:'Google Calendar',title:'Alex · Art club',from:'Oak Street activities calendar',date:'November 23, 2026',body:'Wednesdays December 2 and 9, 3:30–4:30 PM at Oak Street School. Pickup at the art room. Bring an old T-shirt.'},
 party:{kind:'Calendar invite',title:'Maya’s 5th birthday',from:'Maya’s family · sample invitation',date:'November 25, 2026',body:'Alex is invited Saturday December 5, 2–4 PM at Maple Playroom. RSVP by December 2 at 6 PM. Please bring indoor socks. Gift idea: picture books.'},
 play:{kind:'Parent-added note',title:'Sam · Sunday playdate',from:'Jamie · copied from a text message',date:'November 30, 2026',body:'December 6, 10–11 AM. Meet Leo and a parent at Elm Park playground. Rain plan: confirm by text on the morning.'},
 winter:{kind:'Gmail',title:'Winter swim registration opens December 3',from:'registration@communitypool.example',date:'November 29, 2026',body:'Registration opens Thursday December 3 at 9 AM Eastern and closes December 10 at 5 PM, unless full earlier. Alex is eligible for ages 5–6. Saturday January 9–February 27: choose 9–9:30 AM or 10–10:30 AM. Eight lessons, $160. This is an offer, not a confirmed booking.'},
 camp:{kind:'Gmail attachment',title:'Summer day camp · 2027 registration notice',from:'Summer program PDF attached to school email',date:'November 30, 2026',body:'Alex: ages 5–6 day camp. Registration opens January 12, 2027 at 10 AM Eastern. Session: June 21–25, 9 AM–3 PM. Fee $420. Signup closes May 1 unless full sooner.'}
};
const events=[];
function add(id,date,start,end,child,category,title,location,source,requirement=''){events.push({id,date,start,end,child,category,title,location,source,requirement});}
['2026-11-30','2026-12-01','2026-12-02','2026-12-03','2026-12-04','2026-12-07','2026-12-08','2026-12-09','2026-12-10','2026-12-11'].forEach(date=>{
 add('school-'+date,date,'08:30','14:45','Alex','School','Kindergarten','Oak Street School','school',date==='2026-12-04'?'Wear a storybook costume; bring the matching book.':'');
 add('nursery-'+date,date,'09:00','15:00','Sam','School','Nursery','Little Pines','nursery','Spare clothes in backpack.');
});
['2026-12-01','2026-12-08'].forEach(date=>add('swim-'+date,date,'16:00','16:30','Alex','Activity','Swim lesson','Community Pool','swim','Pack swimsuit, towel and goggles; arrive 10 minutes early.'));
['2026-12-02','2026-12-09'].forEach(date=>{
 add('art-'+date,date,'15:30','16:30','Alex','Activity','Art club','Oak Street School','art','Bring an old T-shirt. Overlaps Sam’s music: arrange separate pickups.');
 add('music-'+date,date,'15:30','16:15','Sam','Activity','Music with a grown-up','Little Notes Studio','music','Caregiver stays. Overlaps Alex’s art club.');
});
add('birthday','2026-12-05','14:00','16:00','Alex','Social','Maya’s birthday party','Maple Playroom','party','Buy a gift before Saturday; bring indoor socks.');
add('playdate','2026-12-06','10:00','11:00','Sam','Social','Playdate with Leo','Elm Park playground','play','Confirm rain plan that morning.');
add('reg-open','2026-12-03','09:00','','Alex','Registration','Winter swim registration opens','Online · place not reserved','winter','Pick 9 AM or 10 AM; $160. Reminder planned for 8:45 AM in the real version.');
add('reg-close','2026-12-10','17:00','','Alex','Deadline','Winter swim registration closes','Online · may fill earlier','winter','Opening-day reminder is more useful than waiting for this deadline.');
add('photo','2026-12-10','09:30','','Sam','School','Nursery photo day','Little Pines','nursery');
add('concert','2026-12-15','10:00','11:00','Alex','School','Winter concert','Oak Street School hall','school');
add('closed-alex','2026-12-24','','','Alex','School','School winter break','December 24–January 3','school','Arrange childcare. School resumes January 4.');
add('closed-sam','2026-12-24','','','Sam','School','Nursery winter break','December 24–January 3','nursery','Arrange childcare. Nursery resumes January 4.');
add('camp-open','2027-01-12','10:00','','Alex','Registration','Summer camp registration opens','June 21–25 · $420','camp','Make a decision before opening day; this is not a booking.');
const tasks=[
 {id:'rsvp',child:'Alex',due:'Today · Dec 2, 6 PM',title:'Reply to Maya’s invitation',detail:'Birthday party Saturday, 2–4 PM. Decide whether Alex can go.',source:'party',action:'Review RSVP'},
 {id:'winter',child:'Alex',due:'Opens tomorrow · Dec 3, 9 AM',title:'Choose a winter swim time',detail:'Saturday lessons from January 9 · 9 AM or 10 AM · $160.',source:'winter',action:'Compare times'},
 {id:'costume',child:'Alex',due:'Prepare by Thursday · Dec 3',title:'Get Friday’s costume ready',detail:'Storybook character + matching book for kindergarten.',source:'school',action:'Mark ready'},
 {id:'gift',child:'Alex',due:'Before Saturday · Dec 5',title:'Buy Maya’s birthday gift',detail:'Picture book suggested in the invitation.',source:'party',action:'Mark ready'}
];
