/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react'
import {toAbsoluteUrl, WithChildren} from '../../../../_metronic/helpers'
import {ListLoading} from "../../../modules/dynamic-module/dynamic-list/components/loading/ListLoading";
import SVG from "react-inlinesvg";
import {Link} from "react-router-dom";

type Props = {
  className: string
  bgColor: string
  textColor?: string
  iconColor?: string
  path?: string
  quickPath?: string
  title: string
  titleClass?: string
  icon?: string
  iconText?: string
  description?: string
  isLoading?: boolean
  onClick?: ()=>void
}

const CardWidget: React.FC<Props & WithChildren> = ({
  className,
  bgColor,
  textColor="text-white",
  iconColor="text-white",
  title,
  titleClass,
  path,
  quickPath,
  icon=null,
  iconText=null,
  onClick,
  description=null,
  isLoading=false,
  children
}) => {
  if (!titleClass){
    if (!path)
      titleClass = 'fw-bolder fs-2 mb-2 mt-5';
    else
      titleClass = 'fw-bolder mb-2 mt-5';
  }

  if (!onClick){
    onClick = () => {}
  }

  let html = <>
    {icon && <span className={"svg-icon "+ iconColor +" svg-icon-3x ms-n1"}>
              <SVG src={toAbsoluteUrl(icon)} />
            </span>}
    {iconText && <span className={"svg-icon "+ iconColor +" svg-icon-1x fs-4 ms-n1"} dangerouslySetInnerHTML={{__html:iconText}} />}
    {/* end::Svg Icon */}
    <div className={textColor+" "+titleClass}>{title}</div>
    {description && <div className={"fw-bold "+textColor} dangerouslySetInnerHTML={{__html: description}} />}
  </>;

  return (
    <div className={`${className}`}>
      {/* begin::Statistics Widget 5 */}
      {path && <Link to={path} className={"card card-flush "+ bgColor +" hoverable card-xl-stretch mb-xl-8"}>
        {/* begin::Body */}
        <div className="card-body">
          <div className='d-flex'>
            {icon && <span className={"svg-icon "+ iconColor +" svg-icon-3x ms-n1"}>
              <SVG src={toAbsoluteUrl(icon)} />
            </span>}
            {iconText && <span className={"svg-icon "+ iconColor +" svg-icon-3x ms-n1"} dangerouslySetInnerHTML={{__html:iconText}} />}
            {/* end::Svg Icon */}
            <h2 style={{display:'contents', fontSize:'35px'}} className={textColor+" "+titleClass}>{title}</h2>
          </div>
          {description && <div className={"fw-bold "+textColor} dangerouslySetInnerHTML={{__html: description}} />}
        </div>
        {/* end::Body */}
        {isLoading && <ListLoading />}
      </Link>}
      {!path && <div onClick={onClick} className={"card card-flush "+ bgColor +" hoverable card-xl-stretch mb-xl-8"}>
        {/* begin::Body */}
        <div className="card-body">
          {quickPath ? <Link to={quickPath ? quickPath : '#'}>
            {html}
          </Link>:html}
          {children}
        </div>

        {/* end::Body */}
        {isLoading && <ListLoading />}
      </div>}
      {/* end::Statistics Widget 5 */}
    </div>
  )
}

export {CardWidget}
