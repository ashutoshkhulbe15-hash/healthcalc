const fs=require("fs"),path=require("path");
const {contentDateISO}=require("./src/lib/content-date.js");
const articles=require("./src/lib/article-directory.json");
function lastmod(route){
 const entry=articles.find(a=>a.route===route);
 if(!entry)return undefined;
 const text=fs.readFileSync(path.join(process.cwd(),"content",entry.file),"utf8");
 return contentDateISO(text.match(/<!--\s*last-updated:\s*([^>]+?)\s*-->/)?.[1]);
}
module.exports={siteUrl:"https://prohealthit.com",generateRobotsTxt:true,generateIndexSitemap:false,autoLastmod:false,sitemapSize:7000,robotsTxtOptions:{policies:[{userAgent:"*",allow:"/"}]},transform:async(_,route)=>({loc:route,...(lastmod(route)?{lastmod:lastmod(route)}:{})})};
