import {CAREER_TOURS,collectionCards,tourProgress,cleanTours,tourById} from "./career-tour.mjs";
import {townOverview} from "./town-stations.mjs";
// Read-only view; no additional saved data.
export function passportOverview(state){
 const town=townOverview(state),cards=collectionCards(state),saved=cleanTours(state?.careerTour).results;
 return {town,experienced:cards.filter(c=>c.completed>0).length,occupations:cards.length,tours:CAREER_TOURS.map(t=>({tour:t,progress:tourProgress(state,t.id),saved:!!saved[t.id]})),recordedTours:Object.keys(saved).length};
}
export function savedTourReport(state,id){
 const tour=tourById(id);if(!tour)return null;
 const result=cleanTours(state?.careerTour).results[id];if(!result)return null;
 // Saved cooperation answers are independent of current experience progress.
 return {tour,result,questions:tour.questions.map((q,i)=>({label:q.label,chosen:q.options.find(o=>o[0]===result.answers[i])?.[1]||"",example:q.options.find(o=>o[0]===q.answer)?.[1]||"",reason:q.reason}))};
}
