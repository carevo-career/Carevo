const questions = [
  {category:"YOUR INTERESTS", text:"Which kind of activity would you enjoy most?", options:[
    ["Solving puzzles or difficult problems",["analytical"]],
    ["Creating designs, stories or new ideas",["creative"]],
    ["Helping, teaching or supporting people",["helping"]],
    ["Organising a team or leading a project",["leadership"]],
    ["Building, repairing or working hands-on",["practical"]]
  ]},
  {category:"HOW YOU THINK", text:"When you face a new challenge, what do you usually do first?", options:[
    ["Research the facts and find a logical solution",["analytical"]],
    ["Imagine different possibilities",["creative"]],
    ["Ask people and understand their needs",["helping"]],
    ["Make a plan and bring people together",["leadership"]],
    ["Try a practical approach and learn by doing",["practical"]]
  ]},
  {category:"YOUR PREFERRED SUBJECTS", text:"Which subject area attracts you most?", options:[
    ["Mathematics, science or technology",["analytical"]],
    ["Art, literature or media",["creative"]],
    ["Biology, psychology or social studies",["helping"]],
    ["Business, economics or civics",["leadership"]],
    ["Engineering, sports or applied subjects",["practical"]]
  ]},
  {category:"YOUR WORK STYLE", text:"Which working environment sounds most appealing?", options:[
    ["A place focused on research and problem-solving",["analytical"]],
    ["A flexible space where I can create things",["creative"]],
    ["A place where I interact with and help people",["helping"]],
    ["A team or organisation where I can coordinate work",["leadership"]],
    ["A workshop, field, lab or active worksite",["practical"]]
  ]},
  {category:"YOUR STRENGTHS", text:"What do people most often appreciate about you?", options:[
    ["I notice details and think carefully",["analytical"]],
    ["I come up with original ideas",["creative"]],
    ["I listen well and understand others",["helping"]],
    ["I take initiative and organise things",["leadership"]],
    ["I am good at making or fixing things",["practical"]]
  ]},
  {category:"WHAT MOTIVATES YOU", text:"Which achievement would make you feel most fulfilled?", options:[
    ["Solving an important technical problem",["analytical"]],
    ["Making something original that people value",["creative"]],
    ["Improving someone's life or wellbeing",["helping"]],
    ["Building an organisation or leading change",["leadership"]],
    ["Creating something useful with my own hands",["practical"]]
  ]},
  {category:"YOUR PREFERENCES", text:"Which task would you choose for a free afternoon?", options:[
    ["Learning how a complex system works",["analytical"]],
    ["Designing, writing, filming or composing",["creative"]],
    ["Volunteering, mentoring or helping someone",["helping"]],
    ["Planning an event or starting a small project",["leadership"]],
    ["Making, assembling or experimenting with something",["practical"]]
  ]},
  {category:"YOUR FUTURE", text:"What would you most like your future work to include?", options:[
    ["Learning, discovery and solving problems",["analytical"]],
    ["Freedom to imagine and express ideas",["creative"]],
    ["Meaningful contact and positive impact on people",["helping"]],
    ["Responsibility, decision-making and growth",["leadership"]],
    ["Practical tasks and visible results",["practical"]]
  ]}
];

const dimensions = {
  analytical:{label:"Analytical",careers:[
    ["Software Developer","Designs, builds and tests software and digital tools.","You showed interest in logic, systems and solving problems.","Explore programming basics and build a small project."],
    ["Data Analyst","Uses data to find patterns and support decisions.","Your answers suggest curiosity about facts and structured thinking.","Try spreadsheets, statistics and beginner data projects."],
    ["Research Scientist","Investigates questions through experiments and evidence.","You may enjoy careful investigation and learning how things work.","Explore science subjects and research methods."]
  ]},
  creative:{label:"Creative",careers:[
    ["Graphic / UX Designer","Creates visual communication and improves digital experiences.","Your choices point toward imagination and making original things.","Build a small portfolio and learn design fundamentals."],
    ["Writer / Content Creator","Communicates ideas through writing, video or other media.","You seem drawn to expression, storytelling and fresh ideas.","Practise writing or making short pieces of content."],
    ["Architect","Combines design, planning, creativity and technical knowledge.","You may enjoy imagining spaces and turning ideas into plans.","Explore drawing, geometry and architecture study routes."]
  ]},
  helping:{label:"People-focused",careers:[
    ["Teacher / Educator","Helps people learn and develop knowledge or skills.","Your answers show interest in supporting and explaining things to others.","Try tutoring, mentoring or explaining a topic."],
    ["Healthcare Professional","Supports health through clinical, technical or care-based roles.","You may find purpose in work that supports people's wellbeing.","Research different health professions and their qualifications."],
    ["Counsellor / Psychologist","Studies behaviour and supports people through challenges.","Your responses suggest interest in listening and understanding people.","Explore psychology and the required accredited study pathway."]
  ]},
  leadership:{label:"Leadership",careers:[
    ["Entrepreneur","Builds a venture by identifying needs and organising resources.","You appear interested in initiative, planning and bringing ideas to life.","Try a small project and learn basic business skills."],
    ["Business Manager","Coordinates people, resources and goals in an organisation.","Your answers suggest interest in organising and decision-making.","Explore business, communication and project planning."],
    ["Lawyer","Uses legal knowledge, reasoning and advocacy to address disputes and rights.","You may enjoy responsibility, structured arguments and social systems.","Explore law subjects and the qualification route in your region."]
  ]},
  practical:{label:"Hands-on",careers:[
    ["Mechanical / Civil Engineer","Applies science and maths to design and improve real-world systems.","Your answers point toward practical problem-solving and building things.","Explore physics, mathematics and beginner engineering projects."],
    ["Technician / Skilled Specialist","Installs, maintains or repairs equipment and technical systems.","You may enjoy practical work and seeing direct results.","Explore vocational courses and hands-on training options."],
    ["Environmental / Field Specialist","Works with natural systems, surveys or environmental projects.","You may enjoy active work and practical investigation.","Explore environmental science and local field activities."]
  ]}
};

const labels = Object.keys(dimensions);
let current = 0;
let answers = [];

const $ = id => document.getElementById(id);
const screens = ["home","assessment","results"];
function showScreen(id){screens.forEach(s=>$(s).classList.toggle("hidden",s!==id));window.scrollTo({top:0,behavior:"smooth"});}
function start(){current=0;answers=Array(questions.length).fill(null);renderQuestion();showScreen("assessment");}
function renderQuestion(){
  const q=questions[current];
  $("stepLabel").textContent=`QUESTION ${current+1} OF ${questions.length}`;
  $("percentLabel").textContent=`${Math.round(((current+1)/questions.length)*100)}%`;
  $("progressBar").style.width=`${((current+1)/questions.length)*100}%`;
  $("questionCategory").textContent=q.category;
  $("questionText").textContent=q.text;
  $("options").innerHTML="";
  q.options.forEach((option,index)=>{
    const button=document.createElement("button");
    button.className="option"+(answers[current]===index?" selected":"");
    button.type="button";
    button.innerHTML=`<span class="option-mark"></span><span></span>`;
    button.querySelector("span:last-child").textContent=option[0];
    button.addEventListener("click",()=>{answers[current]=index;renderQuestion();});
    $("options").appendChild(button);
  });
  $("backBtn").disabled=current===0;
  $("nextBtn").disabled=answers[current]===null;
  $("nextBtn").innerHTML=current===questions.length-1?"See my results →":"Continue →";
}
function calculateScores(){
  const scores={analytical:0,creative:0,helping:0,leadership:0,practical:0};
  answers.forEach((answer,i)=>{if(answer!==null)questions[i].options[answer][1].forEach(key=>scores[key]++);});
  return scores;
}
function showResults(){
  const scores=calculateScores();
  const ranked=Object.keys(scores).sort((a,b)=>scores[b]-scores[a]);
  const top=ranked.slice(0,3);
  $("profileSummary").textContent=`Your strongest themes are ${dimensions[top[0]].label.toLowerCase()}, ${dimensions[top[1]].label.toLowerCase()} and ${dimensions[top[2]].label.toLowerCase()}.`;
  $("scoreBars").innerHTML="";
  ranked.forEach(key=>{
    const row=document.createElement("div");row.className="score-row";
    const name=document.createElement("span");name.textContent=dimensions[key].label;
    const track=document.createElement("div");track.className="bar-track";
    const fill=document.createElement("div");fill.className="bar-fill";fill.style.width=`${scores[key]/questions.length*100}%`;track.appendChild(fill);
    const value=document.createElement("span");value.textContent=`${scores[key]}/${questions.length}`;
    row.append(name,track,value);$("scoreBars").appendChild(row);
  });
  $("careerResults").innerHTML="";
  top.forEach((key,index)=>{
    const cardData=dimensions[key].careers[0];
    const card=document.createElement("article");card.className="career-card";
    const match=document.createElement("div");match.className="match";match.textContent=`MATCH THEME ${index+1} · ${scores[key]}/${questions.length}`;
    const title=document.createElement("h3");title.textContent=cardData[0];
    const desc=document.createElement("p");desc.textContent=cardData[1];
    const why=document.createElement("p");why.className="why";why.textContent=cardData[2];
    const next=document.createElement("p");next.textContent="Try next: "+cardData[3];
    card.append(match,title,desc,why,next);$("careerResults").appendChild(card);
  });
  showScreen("results");
}
$("startBtn").addEventListener("click",start);
$("exitBtn").addEventListener("click",()=>showScreen("home"));
$("backBtn").addEventListener("click",()=>{if(current>0){current--;renderQuestion();}});
$("nextBtn").addEventListener("click",()=>{if(answers[current]===null)return;if(current<questions.length-1){current++;renderQuestion();}else showResults();});
$("restartBtn").addEventListener("click",start);
$("printBtn").addEventListener("click",()=>window.print());
