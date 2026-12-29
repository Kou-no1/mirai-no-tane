import {PROJECTS,PROJECT_STAGES,projectById} from "./project-data.mjs";
import {projectLesson} from "./project-state.mjs";
import {interviewById} from "./journey-data.mjs";
export function usageThemes(stage){return PROJECT_STAGES.includes(stage)?PROJECTS.filter(p=>p.stages.includes(stage)):[];}
export function usagePlan(id,stage){
 const p=projectById(id),l=projectLesson(id,stage);if(!p||!l||!p.stages.includes(stage))return null;
 const younger=["p12","p34"].includes(stage),i=interviewById(id);
 const routes=["project/"+id,younger?"interview/"+id:p.route,younger?"project/"+id:"project-audit/"+id,"project/"+id];
 return {project:p,stage,label:l.label,minutes:l.minutes,school:l.activities.map((a,j)=>({...a,route:routes[j]})),family:[{minutes:2,text:"気になる仕事の話を一つ読む",route:"interview/"+id},{minutes:5,text:"仕事を一つ調べる・身近なチャレンジを考える",route:"job/"+p.jobs[0]},{minutes:3,text:"発見と次の問いを話す",route:"roadmap/"+id}],challenge:i.challenge,lessonRoute:"project-lesson/"+id+"/"+stage,sheetRoute:"project-sheet/"+id};
}
