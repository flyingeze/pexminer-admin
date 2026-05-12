import {AxiosService} from "../../app/servicies/axios-service";

export function getCurrentUrl(pathname: string) {
  return AxiosService.getValidBaseUrl(pathname.split(/[?#]/)[0])
}

export function checkIsActive(pathname: string, url: string, subMenus:any=[], depth:number=0) {
  const current = getCurrentUrl(pathname)
  // pathname = AxiosService.getValidBaseUrl(pathname)
  pathname = pathname.replace('/apps/', '')
  pathname = pathname.replace('apps/', '')

  let hasChild = false
  if (typeof subMenus == 'object') {
    subMenus.forEach((x: any) => {
      const isActive = checkIsActive(pathname, x.slug, x.children, depth+1)
      if (isActive) {
        hasChild = true;
      }
    })
  }
  if (!current || !url) {
    return hasChild
  }
  let urls = url?url.split('/'):[];
  let paths = pathname.split('/')
  hasChild =true;
  urls.forEach(((url:any)=>{
    if (paths.indexOf(url) < 0){
      hasChild = false
    }
  }))
  return hasChild && urls.length <= paths.length && paths[0]==urls[0];
}
