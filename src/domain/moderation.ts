export const moderationTransitions: Record<string, string[]> = {
  open: ['under_review', 'awaiting_information', 'resolved', 'dismissed'],
  under_review: ['awaiting_information', 'resolved', 'dismissed', 'open'],
  awaiting_information: ['under_review', 'resolved', 'dismissed'],
  resolved: ['open'],
  dismissed: ['open']
};
export function canTransitionReport(from:string,to:string){return moderationTransitions[from]?.includes(to)??false;}
export function canBlock(userId:number,targetId:number){return Number.isSafeInteger(userId)&&Number.isSafeInteger(targetId)&&userId>0&&targetId>0&&userId!==targetId;}
