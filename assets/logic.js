export function classify({support,policy,channel,event}) {
 if(support!=="yes") return ["UNKNOWN","Unsupported or unresolved rule or platform."];
 if(policy==="disabled"||channel==="disabled") return ["BLIND","A required logging capability is explicitly disabled; older events do not override current configuration."];
 if(policy!=="enabled"||channel!=="enabled") return ["UNKNOWN","Core configuration evidence is unresolved."];
 if(event==="observed") return ["READY","Required configuration and usable recent evidence are present."];
 return ["PARTIAL","Logging and channel are enabled, but usable recent evidence is unverified."];
}
export const metrics={mae:[1.256,1.350,"Model v4 has 7.0% lower MAE on the inspected evaluation.",3],rmse:[2.230,2.650,"Model v4 has 15.8% lower RMSE on the inspected evaluation.",3],spearman:[0.618,0.667,"The baseline has higher overall rank correlation.",3],top:[6.06,3.46,"The model's top ten had higher average actual points in this historical evaluation.",2]};