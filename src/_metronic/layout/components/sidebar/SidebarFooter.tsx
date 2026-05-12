
import {ActionButton} from "../../../../partials/buttons/ActionButton";
import {Link} from "react-router-dom";
import {useAuth} from "../../../../app/modules/auth";

const SidebarFooter = () => {
    const {isSuperAdmin} = useAuth()
    return (
        <div className='app-sidebar-footer flex-column-auto pt-2 pb-6 px-6' id='kt_app_sidebar_footer'>
            {isSuperAdmin? <ActionButton endpoint='actions/clear-cache'
                                         label='Clear Cache'
                                         iconPath='/assets/media/icons/duotune/general/gen005.svg'
                                         className='btn btn-custom btn-primary w-100'
                                         title='Clear cache and update'/>: ''}
            <Link to={import.meta.env.VITE_APP_APP_URL} target={'_blank'} className='btn btn-custom btn-primary w-100 mt-2'>
                <span className='btn-label'>Open Link</span>
                <span className='svg-icon btn-icon svg-icon-2'>
            <i className="ki-duotone ki-exit-right-corner fs-2">
                <span className="path1"/>
                <span className="path2"/>
              </i>
          </span>
            </Link>
        </div>
    )
}

export {SidebarFooter}
