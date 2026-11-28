import type { NextConfig } from 'next';
const config: NextConfig = {
  async redirects() { return [
    {source:'/index.html',destination:'/',permanent:true},
    ...['films','about','awards','contact'].map(p=>({source:`/${p}.html`,destination:`/${p}`,permanent:true})),
    {source:'/streams.html',destination:'/watch',permanent:true},
    {source:'/about-us-film-making',destination:'/about',permanent:true},
    {source:'/home-copy-uhlagozovjylabduy79l3-collaborations',destination:'/contact',permanent:true},
    ...['diplopiia','after-the-sunset','sunderkand','vaasta','loop','anita-i','the-tin-of-biscuits','main-tum-aur-hum'].map(p=>({source:`/${p}.html`,destination:`/films/${p}`,permanent:true}))
  ]; },
};
export default config;
