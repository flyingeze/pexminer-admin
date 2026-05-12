import React, {useEffect, useState} from 'react'
import {DynamicModalHeader} from './DynamicModalHeader'
import {ListLoading} from "../components/loading/ListLoading";
import {createItem, editItem, useQueryResponseXPanel, viewItem} from "../core/QueryResponseProvider";
import {useListView} from "../core/ListViewProvider";
import {useQuery} from "react-query";
import {isNotEmpty} from "../../../../../_metronic/helpers";
import {DynamicForm} from "../components/forms/DynamicForm";
import {ErrorsHandler} from "../../../errors/ErrorsPage";
import {FormLoader} from "../../../../../partials/loaders";
import {MenuComponent} from "../../../../../_metronic/assets/ts/components";
import {ButtonGroup, Dropdown, SplitButton} from "react-bootstrap";
import {AppSpinner} from "../../../../../partials/content/AppSpinner.tsx";

type Props = {
    queryName:any
}

const DynamicViewModal = ({queryName}:Props) => {
    const xPanel = useQueryResponseXPanel();
    const [hasError, setHasError] = useState('');
    const {itemIdForPreview, setItemIdForPreview} = useListView();
    const {isLoading, data} = useQuery(
        `${queryName}`,
        () => {
            return viewItem(xPanel.route+'/'+itemIdForPreview)
        },
        {
            cacheTime: 0,
            enabled: true,
            onError: (err:any) => {
                setItemIdForPreview(undefined)
            },
        }
    );

    useEffect(() => {
        document.body.classList.add('modal-open');
        return () => {
            document.body.classList.remove('modal-open')
        }
    }, []);

    useEffect(() => {
        if (data?.status){
            setHasError(data?.status)
        }else{
            setHasError('')
        }
    }, [data]);

    useEffect(()=>{
        MenuComponent.reinitialization()
    }, [isLoading]);

    return (
        <>
            <div className='modal fade show d-block'
                 id='kt_modal_add_user'
                 role='dialog'
                 tabIndex={-1}
                 aria-modal='true'>
                {/* begin::Modal dialog */}
                <div className='modal-dialog modal-dialog-centered mw-650px'>
                    {/* begin::Modal content */}
                    <div className='modal-content'>
                        <DynamicModalHeader title={data?.title} handleClose={()=>setItemIdForPreview(undefined)}/>
                        {/* begin::Modal body */}
                        <div className='modal-body'>
                            <div className="scroll-y" id='kt_modal_add_user_scroll'
                                data-kt-scroll='true'
                                data-kt-scroll-max-height='auto'
                                data-kt-scroll-dependencies='#kt_modal_add_user_header'
                                data-kt-scroll-wrappers='#kt_modal_add_user_scroll'
                                data-kt-scroll-offset='300px'>
                                {(isNotEmpty(data) && !hasError) && <div dangerouslySetInnerHTML={{__html:data.render}} />}
                                {hasError && <ErrorsHandler errorCode={hasError} showButton={false}/>}
                                {isLoading && <ListLoading />}
                            </div>

                            {/* begin::Actions */}
                            <div className={'text-center pt-15'}>
                                <button type='button' className='btn btn-primary btn-block'
                                        onClick={()=>setItemIdForPreview(undefined)}>
                                    Close
                                </button>
                            </div>
                            {/* end::Actions */}
                        </div>
                        {/* end::Modal body */}
                    </div>
                    {/* end::Modal content */}
                </div>
                {/* end::Modal dialog */}
            </div>
            {/* begin::Modal Backdrop */}
            <div className='modal-backdrop fade show' />
            {/* end::Modal Backdrop */}
        </>
    )
};

export {DynamicViewModal}
