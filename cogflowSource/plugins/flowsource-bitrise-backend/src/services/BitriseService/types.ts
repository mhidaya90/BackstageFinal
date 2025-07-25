export interface BitriseServiceType{
    getBuild(appSlug:string):Promise<any>;
    getApps():Promise<any>;
}