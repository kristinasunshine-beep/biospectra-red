/* FC26 public concept gallery: Natural White Ash, white packaging. */
(()=>{
"use strict";
function refreshGallery(){
 const approved=window.bsApprovedRenders;
 if(!approved||!window.imageAssets)return;
 const paths={
  '/assets/v4-form.webp':approved.concept,
  '/assets/v4-hero.webp':approved.concept,
  '/assets/v4-detail.webp':approved.concept,
  '/assets/v4-packaging.webp':approved.packaging,
  '/assets/fc26-rear.webp':approved.airflow,
  '/assets/fc26-booklet.webp':approved.booklet,
  '/assets/r46-airflow.webp':approved.airflow
 };
 Object.assign(window.imageAssets,paths);
 for(const [path,url] of Object.entries(paths)){
  document.querySelectorAll('[data-image="'+path+'"]').forEach(img=>{img.src=url;});
 }
}
window.addEventListener('biospectra:edition-change',refreshGallery);
refreshGallery();
})();
