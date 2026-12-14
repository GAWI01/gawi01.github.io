export function classify({support,policy,channel,event}) {
 if(support!=="yes") return ["UNKNOWN","Unsupported or unresolved rule or platform."];
 if(policy==="disabled"||channel==="disabled") return ["BLIND","A required logging capability is explicitly disabled; older events do not override current configuration."];
 if(policy!=="enabled"||channel!=="enabled") return ["UNKNOWN","Core configuration evidence is unresolved."];
 if(event==="observed") return ["READY","Required configuration and usable recent evidence are present."];
 return ["PARTIAL","Logging and channel are enabled, but usable recent evidence is unverified."];
}
export const metrics={mae:[1.256,1.350,"Model v4 has 7.0% lower MAE on the inspected evaluation.",3],rmse:[2.230,2.650,"Model v4 has 15.8% lower RMSE on the inspected evaluation.",3],spearman:[0.618,0.667,"The baseline has higher overall rank correlation.",3],top:[6.06,3.46,"The model's top ten had higher average actual points in this historical evaluation.",2]};
// Frozen ATLAS v1.3 Sharpe values from the public case study. No new backtest.
export const atlasRules={btcSma:[.650,.586],ethSma:[.327,.286],btcMom:[.430,.305],ethMom:[.119,.035]};
export const atlasReferences={btc:[.449,.449],mix:[.281,.280]};
export function compareAtlas(rule,cost,reference){const i=cost==="stress"?1:0;const strategy=atlasRules[rule][i],baseline=atlasReferences[reference][i];return {strategy,baseline,delta:strategy-baseline};}
export function orderExample(actor,action,input){if(action==="queue")return actor==="staff"?["AUTHORIZED IN MODEL","A staff actor can inspect a synthetic order queue in this conceptual model. No real data is accessed."]:["ACCESS DENIED","A customer cannot inspect the staff-only queue in this model."];if(input==="invalid")return ["VALIDATION FAILED","Sample checkout input is rejected before payment processing."];return ["PAYMENT NOT INITIATED","Synthetic input passes this illustrative check. Stripe is inactive in production; no payment or order is created."];}
